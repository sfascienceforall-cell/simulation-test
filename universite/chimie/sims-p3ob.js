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
/* Chimie BA1 · chimie organique (vague P3, lot OB) : substitution nucléophile aromatique (complexe de Meisenheimer),
   liaisons hydrogène des alcools, intermédiaire tétraédrique des dérivés d'acides, polyalkylation des amines,
   chimiosélectivité des réducteurs. Simulations SFA originales ; la 3D est dessinée à la main sur un canevas 2D
   (projection perspective), sans bibliothèque. */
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
var EL = {C:["#4a5568", 0.40], H:["#e8edf3", 0.25], O:["#d6392f", 0.42], N:["#2f5fd0", 0.41], S:["#d9a520", 0.52], B:["#e39a8f", 0.44], Na:["#8a63d2", 0.50], Cl:["#2fa84f", 0.52], I:["#7b3fa0", 0.66], Al:["#a7b3c2", 0.58], Li:["#c58ad6", 0.48]};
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
var MA = {C:12.011, H:1.008, N:14.007, O:15.999, S:32.06, Cl:35.45, I:126.904, B:10.81, Al:26.982, Li:6.94, Na:22.990};
function molM(el){ var m = 0; for (var q in el) m += el[q] * MA[q]; return m; }
function F(x, d){ x += (x < 0 ? -1 : 1) * 1e-9; var s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d); return s.replace("-", "−").replace(".", ","); }
var SUBD = "₀₁₂₃₄₅₆₇₈₉";
function fBrute(el){ var s = ""; ["C", "H", "Cl", "I", "N", "O", "S"].forEach(function(e){ var n = el[e]; if (n) s += e + (n > 1 ? String(n).split("").map(function(d){ return SUBD[+d]; }).join("") : ""); }); return s; }

/* ---------- décor de laboratoire (verrerie en volume) ---------- */
/* ballon à fond rond : centre de la panse (x, y), rayon R ; o : {liq, level, t, bath, bathCol, bubbles, neck} */
function flask(ctx, x, y, R, o){
  o = o || {}; var t = o.t || 0;
  ctx.save();
  if (o.bath){   /* cristallisoir : bain d'eau et de glace (0 °C) */
    var bw = R * 2.9, bh = R * 2.1, bx = x - bw / 2, by = y - R * 0.35;
    var gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, "rgba(150,175,200,.75)"); gb.addColorStop(0.18, "rgba(240,246,252,.85)"); gb.addColorStop(0.5, "rgba(200,215,232,.7)"); gb.addColorStop(0.85, "rgba(244,248,252,.85)"); gb.addColorStop(1, "rgba(140,160,185,.75)");
    ctx.fillStyle = gb; rr(ctx, bx, by, bw, bh, [4, 4, R * 0.5, R * 0.5]); ctx.fill();
    var gw = ctx.createLinearGradient(0, by + 6, 0, by + bh); gw.addColorStop(0, "rgba(186,220,245,.9)"); gw.addColorStop(1, "rgba(120,175,220,.95)");
    ctx.fillStyle = o.bathCol || gw; rr(ctx, bx + 5, by + 6, bw - 10, bh - 12, [3, 3, R * 0.45, R * 0.45]); ctx.fill();
    /* glaçons qui flottent (cubes translucides) */
    for (var f = 0; f < 4; f++){
      var cs = R * (0.32 - 0.04 * (f >> 1)), cx2 = f % 2 ? bx + bw - 7 - cs : bx + 7, cy2 = by + 9 + (f >> 1) * bh * 0.34 + 2 * Math.sin(t * 1.2 + f * 1.7), rot = 0.25 * Math.sin(f * 2.1 + 0.6);
      ctx.save(); ctx.translate(cx2 + cs / 2, cy2 + cs / 2); ctx.rotate(rot);
      var gi = ctx.createLinearGradient(-cs / 2, -cs / 2, cs / 2, cs / 2); gi.addColorStop(0, "rgba(255,255,255,.95)"); gi.addColorStop(1, "rgba(205,230,248,.8)");
      ctx.fillStyle = gi; rr(ctx, -cs / 2, -cs / 2, cs, cs, cs * 0.2); ctx.fill(); ctx.strokeStyle = "rgba(120,160,200,.6)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    }
  }
  /* col */
  var nw = R * 0.36, nh = R * (o.neckH || 1.25);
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

/* ---------- petits formats ---------- */
var SUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
function supN(n){ return String(n).split("").map(function(ch){ return SUP[ch] || ch; }).join(""); }
/* 2,3 × 10⁻⁵ ; d chiffres après la virgule */
function sci(x, d){
  if (!isFinite(x)) return "∞";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(m) >= 9.995 && d < 2){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return F(x, Math.max(0, d - e));
  return F(m, d) + " × 10" + supN(e);
}
function fmtDur(s){
  if (!isFinite(s)) return "infinie";
  if (s < 1) return "< 1 s";
  if (s < 90) return F(s, 0) + " s";
  if (s < 5400) return F(s / 60, s < 600 ? 1 : 0) + " min";
  if (s < 172800) return F(s / 3600, s < 36000 ? 1 : 0) + " h";
  var j = s / 86400;
  if (j < 730) return F(j, j < 10 ? 1 : 0) + " jours";
  var an = s / 3.156e7;
  return (an < 1000 ? F(an, 0) : sci(an, 1)) + " ans";
}
var RGAS = 8.314;

/* ====================================================================== */
/* 1. Substitution nucléophile aromatique : complexe de Meisenheimer       */
/* ====================================================================== */
/* positions des groupes nitro (numérotation : C1 porte le chlore) ; Ea : barrière du modèle (kJ/mol) */
var SN_SUB = {
  "24":{n:"1-chloro-2,4-dinitrobenzène", short:"2,4-dinitro", no2:[2, 4], Ea:75, el:{C:6, H:3, Cl:1, N:2, O:4}, prod:"1-méthoxy-2,4-dinitrobenzène", pel:{C:7, H:6, N:2, O:5}},
  "4":{n:"1-chloro-4-nitrobenzène", short:"4-nitro", no2:[4], Ea:105, el:{C:6, H:4, Cl:1, N:1, O:2}, prod:"1-méthoxy-4-nitrobenzène", pel:{C:7, H:7, N:1, O:3}},
  "3":{n:"1-chloro-3-nitrobenzène", short:"3-nitro (méta)", no2:[3], Ea:140, el:{C:6, H:4, Cl:1, N:1, O:2}, prod:"1-méthoxy-3-nitrobenzène", pel:{C:7, H:7, N:1, O:3}},
  "0":{n:"chlorobenzène", short:"sans nitro", no2:[], Ea:165, el:{C:6, H:5, Cl:1}, prod:"méthoxybenzène (anisole)", pel:{C:7, H:8, O:1}}
};
var SN_A = 1e10;   /* facteur préexponentiel du modèle (s⁻¹, MeO⁻ en excès) */
function snK(Ea, Tc){ return SN_A * Math.exp(-Ea * 1000 / (RGAS * (Tc + 273.15))); }
/* phases du cycle animé (s de 0 à 1) */
var SN_PH = {app:0.26, form:0.42, inter:0.66, leave:0.82};
function snGeom(key, s, fail){
  var S0 = SN_SUB[key], atoms = [], bonds = [], ring = [], info = {};
  function A(el, p, o){ atoms.push(At(el, p, o)); return atoms.length - 1; }
  var Z = [0, 1, 0], X = [0, 0, 1];
  for (var i = 1; i <= 6; i++){ var th = (180 + 60 * (i - 1)) * DEG, u = [Math.cos(th), 0, Math.sin(th)]; ring.push({u:u, p:mul(u, 1.39)}); }
  var iC = ring.map(function(r){ return A("C", r.p); });
  for (i = 0; i < 6; i++) bonds.push({a:iC[i], b:iC[(i + 1) % 6], o:1, w:1});
  /* liaisons du cycle : alternées (Kekulé) dans le réactif et le produit, « aromatiques » rendues par une 2e ligne fine */
  var u1 = ring[0].u, b = 0, l = 0, back = 0;
  if (!fail){ b = ease(seg01(s, SN_PH.app, SN_PH.form)); l = ease(seg01(s, SN_PH.inter, SN_PH.leave)); }
  else { b = 0.28 * Math.sin(PI * seg01(s, SN_PH.app - 0.04, SN_PH.form + 0.08)); back = ease(seg01(s, SN_PH.form + 0.08, SN_PH.inter + 0.1)); }
  var tet = b * (1 - l);   /* caractère sp³ de C1 */
  var h = 54.75 * DEG * tet;
  var dO = nrm(add(mul(u1, Math.cos(h)), mul(Z, Math.sin(h)))), dCl = nrm(add(mul(u1, Math.cos(h)), mul(Z, -Math.sin(h))));
  if (l > 0) dO = nrm(add(mul(u1, Math.cos(h)), mul(Z, Math.sin(h))));
  var C1 = ring[0].p;
  /* chlore */
  var dClPlane = b < 0.02 && l < 0.02 ? u1 : l > 0 ? nrm(add(mul(u1, 0.5774), mul(Z, -0.8165))) : dCl;
  var clL = lerp(1.74, 1.80, tet) + 3.6 * l;
  var iCl = A("Cl", add(C1, mul(dClPlane, clL)), {lab:"Cl", alpha:1 - 0.55 * seg01(s, SN_PH.leave, 1)});
  bonds.push({a:iC[0], b:iCl, o:1, alpha:1 - l, dash:l > 0.05});
  if (l > 0.3){ atoms[iCl].badge = "−"; atoms[iCl].badgeCol = "#1f7a3e"; atoms[iCl].badgeA = seg01(l, 0.3, 0.6); }
  /* nucléophile CH₃O⁻ : arrive d'au-dessus du plan (+z) */
  var far = add(C1, add(mul(u1, 1.2), mul(Z, 4.2))), near = add(C1, mul(nrm(add(mul(u1, 0.5774), mul(Z, 0.8165))), 2.9));
  var oPos;
  if (!fail){
    var ap = ease(seg01(s, 0, SN_PH.app));
    oPos = b > 0 ? add(C1, mul(dO, lerp(2.9, 1.42, b) + lerp(0, -0.06, l))) : lerp3(far, near, ap);
    if (b >= 0.999 && l > 0) oPos = add(C1, mul(dO, lerp(1.42, 1.36, l)));
  } else {
    var ap2 = ease(seg01(s, 0, SN_PH.app));
    var nearF = add(C1, mul(nrm(add(mul(u1, 0.5774), mul(Z, 0.8165))), 2.9 - 0.9 * b / 0.28));
    oPos = back > 0 ? lerp3(nearF, far, back) : (s < SN_PH.app ? lerp3(far, near, ap2) : nearF);
  }
  var dOC = nrm(sub(oPos, C1));
  var dMe = nrm(add(mul(dOC, 0.454), mul(X, 0.891)));
  var iO = A("O", oPos, {lab:"O"});
  var cMe = add(oPos, mul(dMe, 1.42)), iMe = A("C", cMe);
  bonds.push({a:iO, b:iMe, o:1});
  tetra3(mul(dMe, -1), Z, 0.4).forEach(function(e){ bonds.push({a:iMe, b:A("H", add(cMe, mul(e, 1.09))), o:1}); });
  bonds.push({a:iC[0], b:iO, o:1, alpha:b, dash:b < 0.98});
  if (b < 0.5 && l < 0.01){ atoms[iO].badge = "−"; atoms[iO].badgeCol = "#c0392b"; atoms[iO].badgeA = 1 - b * 2; }
  if (!fail && b < 0.98 && s < SN_PH.form) atoms[iO].glow = "rgba(42,111,219,.45)";
  /* substituants des autres carbones */
  var nitro = [];
  for (i = 2; i <= 6; i++){
    var r = ring[i - 1], cp = r.p;
    if (S0.no2.indexOf(i) >= 0){
      var pN = add(cp, mul(r.u, 1.47)), iN = A("N", pN, {lab:"N"});
      bonds.push({a:iC[i - 1], b:iN, o:1});
      var oA = add(pN, mul(rotAx(r.u, Z, 62.5 * DEG), 1.22)), oB = add(pN, mul(rotAx(r.u, Z, -62.5 * DEG), 1.22));
      var ia = A("O", oA, {lab:"O"}), ib = A("O", oB, {lab:"O"});
      bonds.push({a:iN, b:ia, o:2}); bonds.push({a:iN, b:ib, o:1});
      atoms[iN].badge = "+"; atoms[iN].badgeCol = "#2f5fd0"; atoms[ib].badge = "−"; atoms[ib].badgeCol = "#c0392b"; atoms[ib].badgeA = 0.75;
      nitro.push({pos:i, iN:iN, iO:[ia, ib]});
    } else bonds.push({a:iC[i - 1], b:A("H", add(cp, mul(r.u, 1.08))), o:1});
  }
  /* doubles liaisons du cycle (Kekulé) : réactif/produit ; dans le complexe, C1 est sp³ : C2=C3, C5=C6 et la charge sur C4 */
  var arom = 1 - tet;
  [[0, 1], [2, 3], [4, 5]].forEach(function(p){ bonds.push({a:iC[p[0]], b:iC[p[1]], o:1, inner:true, alpha:arom}); });
  info.iC = iC; info.iCl = iCl; info.iO = iO; info.iMe = iMe; info.nitro = nitro; info.b = b; info.l = l; info.tet = tet; info.ring = ring; info.back = back;
  return {atoms:atoms, bonds:bonds, info:info};
}
/* formes limites du complexe : sites de la charge − (indices de carbones du cycle, ou nitro) */
function snSites(key){
  var S0 = SN_SUB[key], out = [];
  [2, 4, 6].forEach(function(pos){
    out.push({kind:"C", pos:pos});
    if (S0.no2.indexOf(pos) >= 0) out.push({kind:"NO2", pos:pos});
  });
  return out;
}

/* <v8 org-snar-meisenheimer> */
(function(){
var D = SFA.LX8;
/* molécule 3D en volume (style labo épuré) : atomes {el, p, alpha, lab, badge, badgeA, teinte}, liaisons {a, b, o, alpha, dash, teinte} ; renvoie les positions à l'écran */
var BI = (function(){
  var RA = {C:0.44, H:0.30, O:0.46, N:0.45, Cl:0.56, Br:0.6};
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  function pr(p, v){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.022); return {x:v.cx + (r[0] - v.mx) * v.sc * s, y:v.cy - (r[1] - v.my) * v.sc * s, z:r[2], s:s}; }
  /* boîte des atomes lourds vus sous (a, b) : [x0, x1, y0, y1] en Å */
  function boite(A, a, b){ var B = [99, -99, 99, -99]; A.forEach(function(q){ if (q.hors) return; var r = rot(q.p, a, b), h = RA[q.el]; B[0] = Math.min(B[0], r[0] - h); B[1] = Math.max(B[1], r[0] + h); B[2] = Math.min(B[2], r[1] - h); B[3] = Math.max(B[3], r[1] + h); }); return B; }
  function boule(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.stroke(); }
  function baton(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, q = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * q, y0 + ny * q, x0 - nx * q, y0 - ny * q); g.addColorStop(0, D.shade(col, -0.1)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.42)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
  function go(ctx, A, B, v, al, extra){ var dk = D.dk(ctx), CO = dk ? {C:"#8794a9", H:"#e6ecf4", O:"#e0574a", N:"#5b86e8", Cl:"#46c069", Br:"#b5483a"} : {C:"#46546a", H:"#eef2f7", O:"#d6392f", N:"#2f5fd0", Cl:"#2fa84f", Br:"#9a2a1c"}, it = [], q = A.map(function(a){ var z = pr(a.p, v); z.r = (a.ra || RA[a.el]) * v.sc * z.s; return z; });
    B.forEach(function(b){ var p = q[b.a], r = q[b.b], o = (b.alpha == null ? 1 : b.alpha) * Math.min(A[b.a].alpha, A[b.b].alpha); if (o < 0.03) return;
      it.push({z:(p.z + r.z) / 2 - 0.05, f:function(){ var dx = r.x - p.x, dy = r.y - p.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, t0 = Math.min(p.r * 0.84, l * 0.46), t1 = Math.min(r.r * 0.84, l * 0.46), w = v.sc * 0.19, db = D.clamp((b.o || 1) - 1, 0, 1), of = w * 0.62 * db, c = b.teinte || (dk ? "#9aa7bb" : "#8f9bab"); ctx.save(); ctx.globalAlpha *= o; (db > 0.03 ? [1, -1] : [0]).forEach(function(k){ baton(ctx, p.x + ux * t0 - uy * of * k, p.y + uy * t0 + ux * of * k, r.x - ux * t1 - uy * of * k, r.y - uy * t1 + ux * of * k, w * (db > 0.03 ? D.lerp(1, 0.66, db) : 1), c, b.dash ? [Math.max(4, w * 0.9), Math.max(3, w * 0.6)] : null); }); ctx.restore(); }}); });
    A.forEach(function(a, i){ if (a.alpha < 0.03) return; var p = q[i]; it.push({z:p.z, f:function(){ ctx.save(); ctx.globalAlpha *= a.alpha; if (a.halo){ ctx.fillStyle = D.rgba(a.halo, a.haloA == null ? 0.26 : a.haloA); ctx.beginPath(); ctx.arc(p.x, p.y, p.r + (a.haloR || 7) + 2 * (a.bat || 0), 0, 6.2832); ctx.fill(); } boule(ctx, p.x, p.y, p.r, a.teinte || CO[a.el]); if (a.lab && p.r > 7) D.T(ctx, a.lab, p.x, p.y + 0.5, {s:D.clamp(p.r * 0.95, 12.4, 19), w:800, c:a.labc || "#ffffff"});
      if (a.badge && (a.badgeA == null ? 1 : a.badgeA) > 0.03){ var R = Math.max(7.5, Math.min(10.5, v.sc * 0.25)), x = p.x + p.r * 0.86 + 1, y = p.y - p.r * 0.86 - 1, m = a.badge === "−", bc = m ? "#c8372d" : "#1a5fa8"; ctx.globalAlpha *= a.badgeA == null ? 1 : a.badgeA; D.disc(ctx, x, y, R, bc); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - R * 0.46, y], [x + R * 0.46, y]], "#ffffff", 2.3); if (!m) D.line(ctx, [[x, y - R * 0.46], [x, y + R * 0.46]], "#ffffff", 2.3); } ctx.restore(); }}); });
    if (extra) it = it.concat(extra(baton)); it.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; it.forEach(function(z){ z.f(); }); ctx.restore(); }); return q; }
  /* carte de scène : fond bleu doux */
  function carte(ctx, x, y, w, h, actif){ var dk = D.dk(ctx); D.card(ctx, x, y, w, h); D.raw(ctx, function(){ D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.fillStyle = D.rad(ctx, x + w / 2, y + h / 2, 20, w * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f4f8fd"], [1, "#c3d6ec"]]); ctx.fill(); if (actif){ D.rr(ctx, x + 1.5, y + 1.5, w - 3, h - 3, 11); ctx.strokeStyle = actif; ctx.lineWidth = 3; ctx.stroke(); } }); }
  /* bandeau : titre seul centré en hauteur, ou titre et phrase */
  function tete(ctx, W, big, small, sc){ if (small) return D.head(ctx, W, big, small, null, 1, sc); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
  return {go:go, pr:pr, rot:rot, boite:boite, carte:carte, tete:tete, RA:RA};
})();
function suite(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
/* refonte vague 11 (01/01/2027), style 1 : la molécule en grand, la charge − qui se promène sur le complexe, et dessous la barrière d'énergie avec les quatre substrats à toucher */
var CS = {"24":"#0f7a5c", "4":"#1a5fa8", "3":"#a85a00", "0":"#c8372d"}, NS = {"24":["NO_{2} en 2 et 4", "en 2 et 4"], "4":["NO_{2} en 4", "en 4"], "3":["NO_{2} en 3", "en 3"], "0":["sans NO_{2}", "sans NO_{2}"]};
/* géométrie de la page : méthanolate et chlorure gardés plus près, nitro dessiné en forme hybride (les deux liaisons N–O pareilles) */
function geoS(key, s, fail){ var g = snGeom(key, s, fail), A = g.atoms, I = g.info, C1 = I.ring[0].p, pr = add(C1, mul(nrm(add(mul(I.ring[0].u, 0.5774), [0, 0.8165, 0])), 2.9)), d, j; if (s < SN_PH.app || I.back > 0){ d = mul(sub(A[I.iO].p, pr), -0.5); for (j = I.iO; j < I.iO + 5; j++) A[j].p = add(A[j].p, d); }
  /* pendant la formation de la liaison, l'oxygène descend tout droit vers C1 : il reste au-dessus du plan */
  if (!fail && s > SN_PH.app && s < SN_PH.form){ var L0 = len(sub(A[I.iO].p, C1)), O2 = add(C1, mul(nrm(add(mul(I.ring[0].u, 0.5774), [0, 0.8165, 0])), L0)), F2g = snGeom(key, SN_PH.form, false), of = F2g.info.iO; for (j = 0; j < 5; j++) A[I.iO + j].p = add(O2, sub(F2g.atoms[of + j].p, F2g.atoms[of].p)); }
  A[I.iCl].alpha = 1; if (I.l > 0) A[I.iCl].p = add(A[I.iCl].p, mul(nrm(sub(A[I.iCl].p, C1)), -1.5 * I.l)); I.nitro.forEach(function(n){ [n.iN].concat(n.iO).forEach(function(q){ A[q].badge = null; }); g.bonds.forEach(function(b){ if (b.a === n.iN && n.iO.indexOf(b.b) >= 0) b.o = 1.5; }); }); return g; }
SFA.sim({
  id:"org-snar-meisenheimer", ch:"c09", tag:"Composés aromatiques",
  titre:"Substitution nucléophile aromatique : le complexe de Meisenheimer",
  resume:"Un 1-chloro-2,4-dinitrobenzène en 3D : l'ion méthanolate attaque le carbone du chlore par-dessus le cycle. La charge négative se répartit sur les carbones 2, 4 et 6, et jusque sur les groupes nitro. Enlève un nitro, déplace-le en méta ou supprime-le : la réaction ralentit énormément et il faut chauffer de plus en plus fort.",
  but:"Regarde le méthanolate CH₃O⁻ attaquer le carbone 1 (celui du chlore) par-dessus le cycle, puis le chlore partir. Pendant la pause sur le complexe de Meisenheimer, suis la pastille rouge : elle montre où se place la charge négative dans chaque forme limite. Touche un des quatre substrats à côté de la courbe, change la température, et compare la demi-vie et la barrière d'énergie. Glisse sur la molécule pour la tourner.",
  aRetenir:"La substitution nucléophile aromatique (SNAr) se fait en deux étapes : addition du nucléophile sur le carbone qui porte le groupe partant (le carbone devient sp³ et le cycle perd son aromaticité), puis départ du groupe partant (l'aromaticité revient). L'intermédiaire, chargé négativement, s'appelle complexe de Meisenheimer. Sa charge se place sur les carbones en ortho et en para du carbone attaqué (2, 4 et 6). Un groupe attracteur par mésomérie (NO₂) placé en ortho ou en para reçoit cette charge sur ses oxygènes : il stabilise l'intermédiaire et abaisse la barrière de la 1re étape, qui est l'étape lente. En méta, il ne peut pas la recevoir et n'aide presque pas. Sans attracteur, le cycle riche en électrons repousse le nucléophile : il faut des conditions extrêmes.",
  piege:"Ce n'est pas une SN2 : le nucléophile ne peut pas arriver par l'arrière de la liaison C–Cl (le cycle est dans le chemin) ; il arrive au-dessus du plan, sur l'orbitale π. Et ce n'est pas l'inverse de la substitution électrophile : ici, les groupes attracteurs activent le cycle au lieu de le désactiver. Les barrières affichées sont celles d'un modèle simple (ordres de grandeur réalistes), pas des mesures.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 28.6, G = {c:[]}, st = {T:0, s:0, da:0, db:0, al:1, play:false}, ROU = D.RED, BLE = D.BLUE, VE = D.GREEN;
    var kSub = k.seg("Groupes nitro sur le cycle", [["24", "2 et 4 (ortho + para)"], ["4", "4 (para)"], ["3", "3 (méta)"], ["0", "aucun"]], "24", function(){ relit(); });
    var kT = k.slider("Température du mélange", 20, 360, 5, 25, "°C", function(){ relit(); });
    var kStep = k.slider("Avancement", 0, 100, 1, 0, "%", function(v){ demo.stop(); st.play = false; st.s = v / 100; });
    k.button("Lire la réaction", function(){ relit(); }, true);
    var demo = D.demo(k, function(){ st.da = st.db = 0; kT.set(25); drive(0); });
    var kRes = k.toggle("Montrer les formes limites du complexe", true);
    var ro = k.readouts(["Charge − du complexe sur", "Barrière Ea (modèle)", "Constante k", "Demi-vie t½", "Converti après 1 h", "Vitesse relative (chlorobenzène = 1)", "Produit"]), nt = D.note(k);
    function relit(){ demo.stop(); st.s = 0; kStep.set(0); st.play = true; }
    function drive(t){ var key = t >= 15 && t < 23.6 ? "0" : "24"; if (kSub.value !== key) kSub.set(key); if (+kT.value !== 25) kT.set(25);
      st.s = key === "0" ? suite(t, [[15, 0], [17.6, 0.26], [19.2, 0.5], [21.6, 0.76], [23.6, 1]]) : t >= 23.6 ? 0.54 : suite(t, [[0, 0.03], [3.2, 0.24], [3.6, 0.26], [6.2, 0.42], [11, 0.66], [13, 0.82], [15, 1]]); kStep.set(Math.round(st.s * 100)); st.al = t < 1 ? 1 : Math.min(D.u(Math.abs(t - 15), 0, 0.35), D.u(Math.abs(t - 23.6), 0, 0.35)); }
    var TI = [[0, "Remplacer Cl sur un benzène ?"], [3.2, [["CH_{3}O^{−}", BLE], [" attaque par-dessus"]]], [6.4, [["La "], ["charge −", ROU], [" va jusqu'aux NO_{2}"]]], [11, [["Cl^{−} s'en va", VE]], ["à 25 °C, la moitié est transformée en 16 min", "à 25 °C : la moitié en 16 min"]], [15, "Et sans les NO_{2} ?"], [19.2, [["Aucune réaction à 25 °C", ROU]], ["personne ne prend la charge − : la barrière est trop haute", "la barrière est trop haute"]], [23.6, [["Oui, avec NO_{2} en 2 ou 4", VE]], ["ses oxygènes prennent la charge −, la barrière baisse", "ses oxygènes prennent la charge −"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), f = null, m = p.y > 90 && p.y < 440; G.c.forEach(function(z){ if (p.x > z[1] && p.x < z[2] && Math.abs(p.y - z[3]) < 14) f = z[0]; });
      if (type === "move"){ c.cv.style.cursor = f ? "pointer" : m ? "grab" : "default"; return; } if (type === "down"){ if (f){ kSub.set(f); relit(); } else if (m){ st.drag = true; st.lx = p.x; st.ly = p.y; } }
      if (type === "drag" && st.drag){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -2, 0.75); st.lx = p.x; st.ly = p.y; } if (type === "up") st.drag = false; render(); });
    /* flèche courbe d'un doublet, avec son liseré */
    function fleche(ctx, x0, y0, qx, qy, x1, y1, col, o){ if (o < 0.03) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= o; ctx.lineCap = "round"; var an = Math.atan2(y1 - qy, x1 - qx), h = 12, ex = x1 - Math.cos(an) * h * 0.8, ey = y1 - Math.sin(an) * h * 0.8; [[D.halo(ctx), 7.5], [D.nt(ctx, col), 3.6]].forEach(function(z){ ctx.strokeStyle = ctx.fillStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(an - 0.45), y1 - h * Math.sin(an - 0.45)); ctx.lineTo(x1 - h * Math.cos(an + 0.45), y1 - h * Math.sin(an + 0.45)); ctx.closePath(); if (z[1] > 5){ ctx.lineWidth = 4; ctx.stroke(); } ctx.fill(); }); ctx.restore(); }); }
    var XK = [0.06, 0.3, 0.5, 0.68, 0.94];
    function prof(K, x){ var Ea = SN_SUB[K].Ea, L = [0, Ea, Ea - 45, Ea - 25, -20]; if (x <= XK[0]) return L[0]; if (x >= XK[4]) return L[4]; for (var q = 0; q < 4; q++) if (x <= XK[q + 1]){ var u = (x - XK[q]) / (XK[q + 1] - XK[q]); return L[q] + (L[q + 1] - L[q]) * (1 - Math.cos(PI * u)) / 2; } return L[4]; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, dk = D.dk(ctx), key = kSub.value, S0 = SN_SUB[key], T = +kT.value, s = st.s, kk = snK(S0.Ea, T), half = Math.LN2 / kk, conv = 1 - Math.exp(-kk * 3600), fail = half > 86400, P0 = SN_PH, h = D.titre(t, TI), fini = s >= P0.leave - 0.01;
      if (on) BI.tete(ctx, W, h[1], h[2]); else if (fail) BI.tete(ctx, W, s < P0.app ? [["CH_{3}O^{−}", BLE], [" s'approche"]] : [["Trop lent à " + F(T, 0) + " °C", ROU]], s < P0.app ? "il vise le carbone 1, celui du chlore" : key === "3" ? ["le NO_{2} en 3 ne reçoit pas la charge − : chauffe", "NO_{2} en 3 : il n'aide presque pas"] : key === "0" ? ["sans NO_{2}, personne ne prend la charge −", "personne ne prend la charge −"] : "un seul NO_{2} : il faut chauffer"); else { var z = s < P0.app ? [[["CH_{3}O^{−}", BLE], [" arrive par-dessus"]], ["il vise le carbone 1, appauvri en électrons", "il vise le carbone 1 (δ+)"]] : s < P0.form ? ["Le carbone 1 devient sp^{3}", "le cycle n'est plus aromatique"] : s < P0.inter ? [[["Complexe de Meisenheimer", ROU]], ["la charge − se partage entre plusieurs atomes", "la charge − se partage"]] : s < P0.leave ? [[["Cl^{−} s'en va", VE]], "le cycle redevient aromatique"] : [[["Cl est remplacé", VE]], S0.prod]; BI.tete(ctx, W, z[0], z[1]); }
      /* ---- scène ---- */
      var yA = 90, hA = 350; BI.carte(ctx, 10, yA, W - 20, hA); var g = geoS(key, s, fail), I = g.info, A = g.atoms, inter = !fail && s >= P0.form - 0.02 && s < P0.inter + 0.02, amp = inter ? D.u(s, P0.form - 0.02, P0.form + 0.03) * (1 - D.u(s, P0.inter - 0.03, P0.inter + 0.02)) : 0, sites = snSites(key), ox = sites.map(function(z, q){ return z.kind === "C" ? -1 : q; }).filter(function(q){ return q >= 0; }), fi = on && t >= 23.6 && ox.length ? ox[Math.floor((t - 23.6) / 2) % ox.length] : Math.floor(st.T / 0.9) % sites.length, rouge = dk ? "#ff6a5c" : "#e0352a";
      I.iC.forEach(function(j, q){ A[j].lab = String(q + 1); }); if (I.b < 0.3 && I.l < 0.01){ var q1 = A[I.iC[0]]; q1.halo = "#e08a1e"; q1.haloA = 0.34; q1.bat = Math.sin(st.T * 4); } if (A[I.iCl].badge){ A[I.iCl].badgeA = D.u(I.l, 0.3, 0.6); }
      if (amp > 0) sites.forEach(function(z, q){ var fort = kRes.value ? (q === fi ? 1 : 0.3) : 0.6, L = z.kind === "C" ? [I.iC[z.pos - 1]] : I.nitro.filter(function(n){ return n.pos === z.pos; })[0].iO; L.forEach(function(j, m){ A[j].halo = rouge; A[j].haloA = 0.62 * fort * amp; A[j].haloR = mob ? 6 : 8; A[j].bat = Math.sin(st.T * 5); if (kRes.value && q === fi && (z.kind === "C" || m === 0)){ A[j].badge = "−"; A[j].badgeA = amp; } }); });
      var a = 2.72 + st.da + 0.14 * Math.sin(st.T * 0.45), b = 0.86 + st.db + 0.05 * Math.sin(st.T * 0.36), B = [99, -99, 99, -99], i, n; for (i = -1; i <= 1; i++){ var C = BI.boite(geoS(key, D.clamp(s + i * 0.03, 0, 1), fail).atoms, a, b); for (n = 0; n < 4; n++) B[n] = Math[n % 2 ? "max" : "min"](B[n], C[n]); }
      var sc = Math.min((W - 34) / (B[1] - B[0] + 0.3), (hA - 94) / (B[3] - B[2] + 0.1), 52), v = {a:a, b:b, sc:sc, cx:W / 2, cy:yA + (mob ? 181 : 171), mx:(B[0] + B[1]) / 2, my:(B[2] + B[3]) / 2}, main = g.bonds.filter(function(z){ return !z.inner; }), inn = g.bonds.filter(function(z){ return z.inner; });
      main.forEach(function(z){ if (z.a === I.iC[0] && z.b === I.iO) z.teinte = dk ? "#6aa9f0" : "#2a78d0"; }); ctx.save(); ctx.beginPath(); ctx.rect(11, yA + 1, W - 22, hA - 2); ctx.clip();
      var Pq = BI.go(ctx, A, main, v, st.al, function(baton){ return inn.map(function(z){ var p = A[z.a].p, q = A[z.b].p, m = mul(add(p, q), 0.4), x0 = BI.pr(lerp3(mul(p, 0.8), m, 0.34), v), x1 = BI.pr(lerp3(mul(q, 0.8), m, 0.34), v); return {z:(x0.z + x1.z) / 2 - 0.06, f:function(){ ctx.save(); ctx.globalAlpha *= z.alpha; baton(ctx, x0.x, x0.y, x1.x, x1.y, sc * 0.11, dk ? "#9aa7bb" : "#8f9bab"); ctx.restore(); }}; }); });
      ctx.save(); ctx.globalAlpha *= st.al; var pO = Pq[I.iO], p1 = Pq[I.iC[0]], pK = Pq[I.iCl], a1 = fail ? 0 : Math.min(D.u(s, 0.13, 0.2), 1 - D.u(s, 0.33, 0.39)), a2 = fail ? 0 : Math.min(D.u(s, 0.57, 0.62), 1 - D.u(s, 0.69, 0.73));
      if (a1 > 0){ var dx = p1.x - pO.x, dy = p1.y - pO.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l; fleche(ctx, pO.x - uy * (pO.r + 3), pO.y + ux * (pO.r + 3), (pO.x + p1.x) / 2 - uy * 42, (pO.y + p1.y) / 2 + ux * 42, p1.x - uy * (p1.r + 3), p1.y + ux * (p1.r + 3), BLE, a1); }
      if (a2 > 0){ var ex = pK.x - p1.x, ey = pK.y - p1.y, l2 = Math.hypot(ex, ey) || 1, vx = ex / l2, vy = ey / l2, oc = BI.pr([0, 0, 0], v), sg = -vy * (pK.x - oc.x) + vx * (pK.y - oc.y) > 0 ? 1 : -1, nx = -vy * sg, ny = vx * sg; fleche(ctx, (pK.x + p1.x) / 2 + nx * 8, (pK.y + p1.y) / 2 + ny * 8, (pK.x * 0.7 + p1.x * 0.3) + nx * (pK.r + 24), (pK.y * 0.7 + p1.y * 0.3) + ny * (pK.r + 24), pK.x + nx * (pK.r + 4), pK.y + ny * (pK.r + 4), VE, a2); }
      var aN = fail ? 1 : 1 - D.u(s, 0.28, 0.36); if (aN > 0.03){ ctx.save(); ctx.globalAlpha *= aN; var hy = 999, hx = 0; for (i = I.iO; i < I.iO + 5; i++){ hy = Math.min(hy, Pq[i].y - Pq[i].r); hx += Pq[i].x / 5; } var haut = hy - 15 > yA + 42; var wn = D.tw(ctx, "CH_{3}O^{−}", 17, 800), cote = pO.x + pO.r + 11 + wn < W - 14; D.T(ctx, "CH_{3}O^{−}", haut ? D.clamp(hx, 46, W - 46) : cote ? pO.x + pO.r + 9 + wn / 2 : Math.min(pO.x + 14, W - 46), haut ? hy - 15 : cote ? pO.y + 3 : pO.y + pO.r + 15, {s:17, w:800, c:BLE, halo:true}); ctx.restore(); }
      if (fini && !fail) D.fit(ctx, [S0.prod, S0.prod], W / 2, yA + hA - 17, W - 44, {s:16, w:800, c:VE, halo:true}); else if (amp > 0.3) D.fit(ctx, ["charge − : " + (kRes.value ? (sites[fi].kind === "C" ? "sur le carbone " + sites[fi].pos : "sur un O du NO_{2} en " + sites[fi].pos) : "partagée")], W / 2, yA + hA - 17, W - 44, {s:16, w:800, c:ROU, halo:true});
      ctx.restore(); ctx.restore(); D.tag(ctx, F(T, 0) + " °C" + (T > 65 ? ", sous pression" : ""), W - 20, yA + 19, {s:13.5, a:"right", c:T > 65 ? D.OTX : BLE}); D.T(ctx, mob ? "glisse : tourne" : "glisse pour tourner la molécule", 22, yA + 19, {s:12.6, w:700, a:"left", c:D.MUT});
      /* ---- énergie et demi-vie ---- */
      var yB = 448, dit = !on || (key === "24" ? t >= 11 : t >= 19.2), tv = dit ? fmtDur(half) : "?"; D.card(ctx, 10, yB, W - 20, 162); D.T(ctx, mob ? "énergie (kJ/mol)" : "énergie (kJ/mol, modèle)", 22, yB + 18, {s:13, w:700, a:"left", c:D.MUT}); D.fit(ctx, ["demi-vie à " + F(T, 0) + " °C : " + tv, "demi-vie : " + tv, "t½ : " + tv], W - 22, yB + 18, W - 44 - (mob ? 112 : 166), {s:15.5, w:800, a:"right", c:dit && fail ? ROU : dit ? VE : D.INK});
      var xl = W - (mob ? 112 : 158), ax = D.plot(ctx, {L:50, R:xl - 14, T:yB + 38, B:yB + 142, x0:0, x1:1, y0:-35, y1:178, xt:[], yt:[[0, "0"], [75, "75"], [150, "150"]]}); G.c = []; D.T(ctx, "avancement", ax.R, yB + 152, {s:12.4, w:700, a:"right", c:D.MUT});
      ["0", "3", "4", "24"].forEach(function(K, q){ var me = K === key, L = [], x; for (x = 0; x <= 1.0001; x += 0.0125) L.push([ax.X(x), ax.Y(prof(K, x))]); ctx.save(); ctx.globalAlpha *= me ? 1 : 0.3; D.line(ctx, L, CS[K], me ? 4 : 2); ctx.restore(); var yy = yB + 47 + q * 26.5, x1 = W - 18; G.c.push([K, xl - 6, x1, yy]); D.raw(ctx, function(){ D.rr(ctx, xl - 6, yy - 12, x1 - xl + 6, 24, 7); ctx.fillStyle = me ? D.nt(ctx, CS[K]) : dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.06)"; ctx.fill(); }); D.raw(ctx, function(){ var k1 = me ? (dk ? "#0d1728" : "#ffffff") : D.nt(ctx, CS[K]); D.T(ctx, NS[K][mob ? 1 : 0], xl + 2, yy + 0.5, {s:mob ? 12.6 : 13.5, w:800, a:"left", c:k1}); D.T(ctx, String(SN_SUB[K].Ea), x1 - 7, yy + 0.5, {s:mob ? 12.6 : 13.5, w:800, a:"right", c:k1}); }); });
      var xs = fail ? (s < P0.app ? D.lerp(0.02, 0.12, s / P0.app) : Math.max(0.02, 0.12 + 0.1 * Math.sin(PI * seg01(s, P0.app, P0.inter + 0.1)) - 0.1 * seg01(s, P0.inter + 0.1, 1))) : s < P0.app ? D.lerp(0.02, 0.14, s / P0.app) : s < P0.form ? D.lerp(0.14, XK[2], seg01(s, P0.app, P0.form)) : s < P0.inter ? XK[2] : s < P0.leave ? D.lerp(XK[2], XK[4], seg01(s, P0.inter, P0.leave)) : 0.97; D.dot(ctx, ax.X(xs), ax.Y(prof(key, xs)), CS[key], 7.5);
      V.end();
      /* ---- cases ---- */
      var no = S0.no2.filter(function(p){ return p !== 3; }), rel = Math.exp((SN_SUB["0"].Ea - S0.Ea) * 1000 / (RGAS * (T + 273.15)));
      ro.set(0, !on || t >= 6.4 ? "C2, C4, C6" + (no.length ? " + NO₂ en " + no.join(" et ") : "") + (S0.no2.indexOf(3) >= 0 ? " (pas le NO₂ en 3)" : "") : "?"); ro.set(1, S0.Ea + " kJ/mol"); ro.set(2, dit ? sci(kk, 1) + " s⁻¹" : "?"); ro.set(3, dit ? fmtDur(half) : "?"); ro.set(4, dit ? F(conv * 100, conv > 0.995 || conv < 0.005 ? 1 : 0) + " %" : "?"); ro.set(5, key === "0" ? "1 (référence)" : dit ? "≈ " + sci(rel, 1) : "?"); ro.set(6, !on || dit ? (fail ? "presque rien ici ; en chauffant : " : "") + S0.prod + " (" + F(molM(S0.pel), 2) + " g/mol)" : "?");
      var msg = "<b>" + S0.n + "</b> (" + fBrute(S0.el) + ", " + F(molM(S0.el), 2) + " g/mol) + CH₃O⁻ dans le méthanol, à " + F(T, 0) + " °C. ";
      msg += !dit ? "Le méthanolate arrive au-dessus du plan du cycle, sur le carbone qui porte le chlore." : key === "24" ? "Les deux nitro (ortho et para) reçoivent la charge du complexe sur leurs oxygènes : la barrière est basse, la réaction marche déjà à température ambiante." : key === "4" ? "Un seul nitro, en para : il reçoit encore la charge, mais il faut chauffer vers 130 °C pour une demi-vie d'environ une heure." : key === "3" ? "Le nitro en méta est sur un carbone qui ne porte jamais la charge (elle va en 2, 4 et 6) : il n'aide que par effet inductif, la barrière reste haute." : "Sans groupe attracteur, l'addition-élimination ne se fait pratiquement pas ; à 350 °C avec une base forte, la substitution passe par un autre mécanisme (élimination-addition, benzyne), hors programme ici.";
      nt(msg + " <i>Modèle : k = A·e<sup>−Ea/RT</sup>, A = 10<sup>10</sup> s<sup>−1</sup> (méthanolate en excès) ; barrières choisies pour retrouver les conditions classiques de laboratoire. NO₂ est dessiné en forme hybride : ses deux liaisons N–O sont pareilles.</i>", "ok"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.al = 1; if (st.play && !st.drag){ st.s = Math.min(1, st.s + dt / 11); kStep.set(Math.round(st.s * 100)); if (st.s >= 1) st.play = false; } } render(); }).play();
  }
});
})();
/* </v8 org-snar-meisenheimer> */

/* ====================================================================== */
/* 2. Liaisons hydrogène : éthanol, méthoxyméthane, propane                */
/* ====================================================================== */
/* squelette en zigzag : liste d'éléments lourds (C ou O), chaîne linéaire ; Hoh : l'O porte un H (alcool) */
function lhBuild(heavy, Hoh){
  var A = [], B = [], i;
  for (i = 0; i < heavy.length; i++){
    var L = 1.47;   /* pas moyen C–C / C–O */
    A.push({el:heavy[i], p:[i * L * 0.8165, (i % 2) * L * 0.5774, 0]});
    if (i) B.push([i - 1, i]);
  }
  var n = heavy.length;
  for (i = 0; i < n; i++){
    var nb = []; if (i > 0) nb.push(nrm(sub(A[i - 1].p, A[i].p))); if (i < n - 1) nb.push(nrm(sub(A[i + 1].p, A[i].p)));
    var el = heavy[i], dirs;
    if (nb.length === 1) dirs = tetra3(nb[0], [0, 0, 1], 0.5);
    else dirs = sp3pair(nb[0], nb[1], [0, 0, 1]);
    var need = el === "C" ? 4 - nb.length : (Hoh ? 1 : 0);
    for (var q = 0; q < need; q++){ A.push({el:"H", p:add(A[i].p, mul(dirs[q], el === "O" ? 0.96 : 1.09)), hO:el === "O"}); B.push([i, A.length - 1]); }
  }
  var c = [0, 0, 0]; A.forEach(function(a){ c = add(c, a.p); }); c = mul(c, 1 / A.length);
  A.forEach(function(a){ a.p = sub(a.p, c); });
  var cnt = {}; A.forEach(function(a){ cnt[a.el] = (cnt[a.el] || 0) + 1; });
  var iO = -1, iHO = -1; A.forEach(function(a, j){ if (a.el === "O") iO = j; if (a.hO) iHO = j; });
  return {atoms:A, bonds:B, el:cnt, iO:iO, iHO:iHO};
}
function lhAlc(n){ var h = []; for (var i = 0; i < n; i++) h.push("C"); h.push("O"); return lhBuild(h, true); }
var LH_ALC = [
  {n:"méthanol", f:"CH₃OH", Teb:64.7, sol:"miscible en toutes proportions"},
  {n:"éthanol", f:"CH₃CH₂OH", Teb:78.4, sol:"miscible en toutes proportions"},
  {n:"propan-1-ol", f:"CH₃(CH₂)₂OH", Teb:97.2, sol:"miscible en toutes proportions"},
  {n:"butan-1-ol", f:"CH₃(CH₂)₃OH", Teb:117.7, sol:"≈ 7 g pour 100 g d'eau"},
  {n:"pentan-1-ol", f:"CH₃(CH₂)₄OH", Teb:138.0, sol:"≈ 2 g pour 100 g d'eau"}
];
var LH_ETH = {n:"méthoxyméthane", f:"CH₃–O–CH₃", Teb:-24.0, sol:"", mol:lhBuild(["C", "O", "C"], false)};
var LH_PRO = {n:"propane", f:"CH₃–CH₂–CH₃", Teb:-42.1, sol:"", mol:lhBuild(["C", "C", "C"], false)};
LH_ALC.forEach(function(a, i){ a.mol = lhAlc(i + 1); });
var LH_N = 9, LH_R = 3.7, LH_H = 20;   /* molécules par tube, rayon et hauteur du tube (Å) */
function lhFrac(T, Teb){ return 1 / (1 + Math.exp(-(T - Teb) / 2.2)); }
function lhSeed(sd){ var s = sd; return function(){ s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function lhTube(seed){
  var rnd = lhSeed(seed), ms = [];
  for (var i = 0; i < LH_N; i++){
    var a = rnd() * 2 * PI, r = rnd() * (LH_R - 1.8);
    var e0 = nrm([rnd() - 0.5, rnd() - 0.5, rnd() - 0.5]), e1 = nrm(cross(e0, perpTo(e0))), e2 = cross(e0, e1);
    ms.push({c:[r * Math.cos(a), 1.8 + (i % 4) * 2.6 + rnd(), r * Math.sin(a)], v:[0, 0, 0], e:[e0, e1, e2], w:[rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], gas:false, rk:rnd()});
  }
  ms.sort(function(x, y){ return x.rk - y.rk; });
  return {ms:ms, rnd:rnd, hb:{}, bub:[]};
}
function lhWorld(m, p){ return add(m.c, add(add(mul(m.e[0], p[0]), mul(m.e[1], p[1])), mul(m.e[2], p[2]))); }
function lhOrtho(m){ var a = nrm(m.e[0]), b = nrm(sub(m.e[1], mul(a, dot(m.e[1], a)))); m.e = [a, b, cross(a, b)]; }
/* un pas de dynamique très simplifiée (unités : Å, s) */
function lhStep(tb, mol, Teb, T, dt, Mm, alc){
  var ms = tb.ms, rnd = tb.rnd, fg = lhFrac(T, Teb), nGas = Math.round(fg * LH_N);
  /* quelques molécules seulement en vapeur sous Téb (pression de vapeur), toutes au-dessus */
  if (T < Teb) nGas = Math.min(nGas, 1);
  var nLiq = LH_N - nGas, hl = nLiq ? 1.9 + nLiq * 0.98 : 0;
  var kT = (T + 273.15) / 300, vth = 9 * Math.sqrt(kT * 46 / Mm);
  ms.forEach(function(m, i){ m.gas = i >= nLiq; });
  ms.forEach(function(m, i){
    var f = [0, 0, 0];
    if (m.gas){
      var sp = len(m.v); if (sp < vth * 0.6) m.v = add(m.v, mul(nrm([rnd() - 0.5, rnd() - 0.5 + (m.c[1] < hl + 1 ? 0.6 : 0), rnd() - 0.5]), vth * 0.5));
      if (sp > vth * 1.4) m.v = mul(m.v, 0.97);
    } else {
      var jig = 7 * Math.sqrt(kT);
      f = add(f, [(rnd() - 0.5) * jig, (rnd() - 0.5) * jig, (rnd() - 0.5) * jig]);
      if (m.c[1] > hl - 1.2) f[1] -= 30 * (m.c[1] - hl + 1.2);
      m.v = mul(m.v, 0.9);
    }
    /* contacts */
    for (var j = 0; j < ms.length; j++){
      if (j === i) continue;
      var o = ms[j], d = sub(m.c, o.c), L = len(d) || 0.01, dm = 3.5;
      if (L < dm) f = add(f, mul(d, 40 * (dm - L) / L));
      if (alc && !m.gas && !o.gas){
        var pO = lhWorld(m, mol.atoms[mol.iO].p), qO = lhWorld(o, mol.atoms[mol.iO].p), dd = sub(qO, pO), LO = len(dd);
        if (LO > 2.9 && LO < 7.5) f = add(f, mul(dd, 9 / LO));
      }
    }
    m.v = add(m.v, mul(f, dt));
    m.c = add(m.c, mul(m.v, dt));
    /* parois : cylindre vertical, fond, haut */
    var rr2 = Math.hypot(m.c[0], m.c[2]), rmax = LH_R - 1.5;
    if (rr2 > rmax){ var nx = m.c[0] / rr2, nz = m.c[2] / rr2; m.c[0] = nx * rmax; m.c[2] = nz * rmax; var vn = m.v[0] * nx + m.v[2] * nz; if (vn > 0){ m.v[0] -= 2 * vn * nx; m.v[2] -= 2 * vn * nz; } }
    if (m.c[1] < 1.5){ m.c[1] = 1.5; if (m.v[1] < 0) m.v[1] = -m.v[1]; }
    if (m.c[1] > LH_H - 1.6){ m.c[1] = LH_H - 1.6; if (m.v[1] > 0) m.v[1] = -m.v[1]; }
    /* rotation */
    var ws = m.gas ? 2.2 * Math.sqrt(kT) : 0.9 * Math.sqrt(kT);
    m.w = add(mul(m.w, 0.96), [(rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6]);
    var wl = len(m.w); if (wl > 1e-6){ var ang = ws * dt * Math.min(wl, 1.2); m.e = m.e.map(function(e){ return rotAx(e, m.w, ang); }); }
    /* l'alcool en liquide oriente son O–H vers l'O voisin le plus proche */
    if (alc && !m.gas){
      var Hp = lhWorld(m, mol.atoms[mol.iHO].p), Op = lhWorld(m, mol.atoms[mol.iO].p), best = null, bd = 4.2;
      ms.forEach(function(o, j){ if (j === i || o.gas) return; var q = lhWorld(o, mol.atoms[mol.iO].p), dq = dist(q, Op); if (dq < bd){ bd = dq; best = q; } });
      if (best){ var h = sub(Hp, Op), tg = sub(best, Op), ax = cross(h, tg); if (len(ax) > 1e-4){ var an = Math.acos(clamp(dot(nrm(h), nrm(tg)), -1, 1)); m.e = m.e.map(function(e){ return rotAx(e, ax, an * Math.min(1, dt * 4)); }); } }
    }
    lhOrtho(m);
  });
  /* bulles d'ébullition près de Téb */
  var boil = Math.abs(T - Teb) < 6 && nLiq > 0;
  if (boil && rnd() < dt * 9) tb.bub.push({x:(rnd() - 0.5) * 1.4 * (LH_R - 1.2), z:(rnd() - 0.5) * 1.4 * (LH_R - 1.2), y:0.6, r:0.25 + rnd() * 0.3});
  tb.bub.forEach(function(b){ b.y += dt * 5; b.r += dt * 0.25; });
  tb.bub = tb.bub.filter(function(b){ return b.y < hl; });
  return {hl:hl, nLiq:nLiq, nGas:nGas, boil:boil};
}
/* ponts H (modèle) : chaque H–O d'alcool donne au plus un pont, vers l'O le plus proche d'une autre molécule (H···O < 2,5 Å et O···O < 3,5 Å) */
function lhHB(tb, mol){
  var out = [];
  tb.ms.forEach(function(m, i){
    if (m.gas) return;
    var H = lhWorld(m, mol.atoms[mol.iHO].p), O = lhWorld(m, mol.atoms[mol.iO].p);
    var best = null, bd = 2.5;
    tb.ms.forEach(function(o, j){
      if (j === i || o.gas) return;
      var Q = lhWorld(o, mol.atoms[mol.iO].p), dHQ = dist(H, Q);
      if (dHQ < bd && dist(O, Q) < 3.5){ bd = dHQ; best = {i:i, j:j, H:H, O:Q}; }
    });
    if (best) out.push(best);
  });
  return out;
}

SFA.sim({
  id:"org-liaison-h-alcools", ch:"c10", tag:"Alcools et éthers",
  titre:"Liaisons hydrogène : éthanol, éther et propane",
  resume:"Trois tubes de molécules de masse voisine (≈ 45 g/mol) : l'éthanol forme des ponts hydrogène qui clignotent, le méthoxyméthane et le propane n'en forment pas. Chauffe : le propane bout à −42 °C, l'éther à −24 °C, l'éthanol seulement à 78 °C. Allonge la chaîne de l'alcool : il bout plus haut et se mélange de moins en moins à l'eau.",
  but:"Laisse la température monter toute seule (ou règle-la) et regarde chaque liquide bouillir : les molécules quittent le liquide et remplissent le tube. Dans le tube de l'alcool, les traits bleus sont les ponts H (O–H···O) ; un trait jaune est un pont qui vient de se former. Change la longueur de chaîne de l'alcool, puis glisse sur la scène pour tourner les tubes.",
  aRetenir:"L'éthanol (46 g/mol), le méthoxyméthane (46 g/mol) et le propane (44 g/mol) ont presque la même masse, donc des forces de London voisines. Seul l'alcool a un H lié à un O : il forme des ponts hydrogène O–H···O avec ses voisines. Pour bouillir, il faut les rompre : l'éthanol bout à 78 °C, contre −24 °C pour l'éther (polaire, mais sans H sur l'oxygène) et −42 °C pour le propane (apolaire). Quand la chaîne s'allonge, les forces de London augmentent et la température d'ébullition monte (méthanol 65 °C → pentan-1-ol 138 °C) ; mais la partie apolaire grandit et l'alcool se mélange de moins en moins à l'eau : miscible jusqu'au propan-1-ol, ≈ 7 g pour 100 g d'eau pour le butan-1-ol, ≈ 2 g pour le pentan-1-ol.",
  piege:"Un éther a bien un oxygène, mais aucun H lié à cet oxygène : entre deux molécules d'éther, il n'y a pas de pont H (il peut en accepter un de l'eau, ce qui le rend un peu soluble). Et un pont hydrogène n'est pas une liaison covalente : c'est une attraction entre molécules, environ 20 fois plus faible que la liaison O–H (≈ 20 contre ≈ 460 kJ/mol), qui se forme et se rompt sans cesse dans le liquide. Les molécules sont dessinées en grand : la densité du liquide n'est pas à l'échelle.",
  build:function(k, S){
    var c = respCanvas(k, 0.9, 1.22);
    var st = {a:0.35, b:0.22, t:0, auto:true, dir:1, T:-55, last:{}};
    var kAlc = k.seg("Alcool du 1er tube", [["0", "C₁"], ["1", "C₂ (éthanol)"], ["2", "C₃"], ["3", "C₄"], ["4", "C₅"]], "1", function(){ tubes[0] = lhTube(11); });
    var kT = k.slider("Température", -60, 150, 1, -55, "°C", function(){ st.auto = false; kAuto.set(false); });
    var kAuto = k.toggle("Chauffer puis refroidir en boucle", true, function(v){ st.auto = v; });
    var kHB = k.toggle("Montrer les ponts H", true);
    var ro = k.readouts(["Alcool", "Méthoxyméthane", "Propane", "Ponts H par molécule d'alcool (liquide)", "Écart de Téb alcool − propane", "Alcool dans l'eau (20 °C)"]);
    var nt = k.note("", "ok");
    var tubes = [lhTube(11), lhTube(23), lhTube(37)], res = [null, null, null], hbAvg = 0, hbN = 0;
    viewCtl(c, st, {});
    st.onview = function(){ st.b = clamp(st.b, -0.05, 0.6); k.redraw(); };
    function specs(){ var A = LH_ALC[+kAlc.value]; return [A, LH_ETH, LH_PRO]; }
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.auto){
        var T = kT.value + st.dir * dt * 11;
        if (T > 148){ T = 148; st.dir = -1; } if (T < -58){ T = -58; st.dir = 1; }
        kT.set(T);
      }
      var sp = specs(), T2 = kT.value;
      for (var q = 0; q < 3; q++){
        var M = molM(sp[q].mol.el);
        for (var n = 0; n < 2; n++) res[q] = lhStep(tubes[q], sp[q].mol, sp[q].Teb, T2, dt / 2, M, q === 0);
      }
      if (!st.drag && st.auto) st.a += dt * 0.08;
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, t = st.t, T = kT.value, sp = specs();
      c.clear();
      var benchY = H * (ph ? 0.9 : 0.89);
      benchBg(ctx, W, H, benchY);
      /* bloc chauffant / refroidissant */
      var hot = clamp(T / 150, 0, 1), cold = clamp(-T / 60, 0, 1);
      var blk = {x:10, y:benchY - (ph ? 22 : 30), w:W - 20, h:ph ? 22 : 30};
      var gb = ctx.createLinearGradient(0, blk.y, 0, blk.y + blk.h); gb.addColorStop(0, "#cfd6df"); gb.addColorStop(1, "#7d8796");
      ctx.fillStyle = gb; rr(ctx, blk.x, blk.y, blk.w, blk.h, 6); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.85 * Math.max(hot, cold); ctx.fillStyle = hot > 0 ? "rgb(" + Math.round(200 + 55 * hot) + "," + Math.round(120 - 70 * hot) + ",40)" : "#6fb3ff";
      rr(ctx, blk.x + 8, blk.y + blk.h * 0.38, blk.w - 16, blk.h * 0.24, 4); ctx.fill(); ctx.restore();
      label(ctx, "T = " + F(T, 0) + " °C", W / 2, benchY + (H - benchY) / 2 + 1, {size:ph ? 11 : 12.5, col:"#ffffff"});
      /* trois tubes (projection à faible perspective, centrée à mi-hauteur du tube) */
      var lab = ph ? 50 : 56, top = 26 + lab;
      var colW = (W - 20) / 3, yLimB = blk.y - 3;
      var sb = Math.sin(Math.abs(st.b)), cb = Math.cos(st.b);
      var sc = Math.min(colW * 0.86 / (2 * LH_R), (yLimB - top) / (LH_H * cb + 2 * LH_R * sb));
      label(ctx, "même masse (≈ 45 g/mol), forces différentes" + (ph ? "" : " · glisse pour tourner"), W / 2, 15, {size:ph ? 10.5 : 12, col:"#5f6b7a", weight:700, maxW:W - 20});
      var allHB = 0, nLiqA = 0;
      for (var q = 0; q < 3; q++){
        var S0 = sp[q], tb = tubes[q], R0 = res[q] || {hl:0, nLiq:LH_N, nGas:0}, mol = S0.mol;
        var cx = 10 + colW * (q + 0.5), cyM = yLimB - (LH_R * sb + LH_H / 2 * cb) * sc;
        var P3 = (function(cx0){ return function(p){ var r = rot3([p[0], p[1] - LH_H / 2, p[2]], st.a, st.b), s = 1 / (1 - r[2] * 0.01); return {x:cx0 + r[0] * sc * s, y:cyM - r[1] * sc * s, z:r[2], s:s}; }; })(cx);
        function arc(y, f0, f1){ var pts = []; for (var j = 0; j <= 24; j++){ var th = st.a + lerp(f0, f1, j / 24); pts.push(P3([LH_R * Math.cos(th), y, LH_R * Math.sin(th)])); } return pts; }
        /* silhouette : arcs avant (θ − a de π à 0) et arrière (de 0 à −π) */
        var botF = arc(0, PI, 0), topB = arc(LH_H, 0, -PI), topF = arc(LH_H, PI, 0);
        var Lt = topF[0], Lb = botF[0], Rt = topF[24], Rb = botF[24];
        var xL = Lb.x, xR = Rb.x, yT = Math.min(Lt.y, Rt.y), yB = Math.max(Lb.y, Rb.y);
        ctx.save();
        var gG = ctx.createLinearGradient(xL, 0, xR, 0); gG.addColorStop(0, "rgba(170,190,215,.35)"); gG.addColorStop(0.5, "rgba(245,249,253,.25)"); gG.addColorStop(1, "rgba(150,170,200,.4)");
        ctx.fillStyle = gG; ctx.beginPath(); ctx.moveTo(Lt.x, Lt.y); botF.forEach(function(p){ ctx.lineTo(p.x, p.y); }); topB.forEach(function(p){ ctx.lineTo(p.x, p.y); }); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(90,110,135,.35)"; ctx.lineWidth = 1.1; ctx.beginPath(); topB.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke();
        /* liquide */
        if (R0.nLiq > 0){
          var liqF = arc(R0.hl, PI, 0), liqB = arc(R0.hl, 0, -PI), liqCol = q === 0 ? "rgba(120,170,235," : q === 1 ? "rgba(150,200,170," : "rgba(225,200,140,";
          var gl = ctx.createLinearGradient(xL, 0, xR, 0); gl.addColorStop(0, liqCol + ".45)"); gl.addColorStop(0.45, liqCol + ".22)"); gl.addColorStop(1, liqCol + ".5)");
          ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(liqF[0].x, liqF[0].y); botF.forEach(function(p){ ctx.lineTo(p.x, p.y); }); liqF.slice().reverse().forEach(function(p){ ctx.lineTo(p.x, p.y); }); ctx.closePath(); ctx.fill();
          ctx.fillStyle = liqCol + ".22)"; ctx.beginPath(); liqF.concat(liqB).forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = liqCol + ".75)"; ctx.lineWidth = 1.2; ctx.stroke();
        }
        ctx.restore();
        /* molécules + ponts H + bulles, triés en profondeur */
        var items = [];
        tb.ms.forEach(function(m){
          var pr = mol.atoms.map(function(a){ return P3(lhWorld(m, a.p)); });
          mol.bonds.forEach(function(b2){ var p = pr[b2[0]], r = pr[b2[1]]; items.push({z:(p.z + r.z) / 2 - 0.05, f:function(){ ctx.strokeStyle = "#8793a3"; ctx.lineWidth = Math.max(1.4, sc * 0.11 * p.s); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.x, r.y); ctx.stroke(); }}); });
          mol.atoms.forEach(function(a, j){ var p = pr[j], col = EL[a.el][0], rad = Math.max(a.el === "H" ? 1.6 : 2.6, EL[a.el][1] * sc * 0.85 * p.s); items.push({z:p.z, f:function(){ ball(ctx, p.x, p.y, rad, col, m.gas ? 0.85 : 1); }}); });
        });
        var hb = [];
        if (q === 0){
          hb = lhHB(tb, mol);
          var nowK = {};
          hb.forEach(function(h){
            var key = h.i + "-" + h.j; nowK[key] = 1; if (!st.last[key]) st.last[key] = t;
            if (!kHB.value) return;
            var p = P3(h.H), r = P3(h.O), fresh = t - st.last[key] < 0.45;
            items.push({z:(p.z + r.z) / 2 + 0.1, f:function(){ ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = fresh ? "#f2c230" : "#2aa7d8"; ctx.lineWidth = fresh ? 2.6 : 2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.x, r.y); ctx.stroke(); ctx.restore(); }});
          });
          for (var kk in st.last) if (!nowK[kk]) delete st.last[kk];
          allHB = hb.length; nLiqA = R0.nLiq;
        }
        tb.bub.forEach(function(b){ var p = P3([b.x, b.y, b.z]); items.push({z:p.z, f:function(){ ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p.x, p.y, b.r * sc, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }}); });
        items.sort(function(x, y){ return x.z - y.z; });
        ctx.save(); ctx.beginPath(); ctx.moveTo(Lt.x, Lt.y); botF.forEach(function(p){ ctx.lineTo(p.x, p.y); }); topB.forEach(function(p){ ctx.lineTo(p.x, p.y); }); ctx.closePath(); ctx.clip();
        items.forEach(function(it){ it.f(); }); ctx.restore();
        /* paroi avant, bord et reflet */
        ctx.save();
        ctx.strokeStyle = "rgba(90,110,135,.75)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(Lt.x, Lt.y); ctx.lineTo(Lb.x, Lb.y); ctx.moveTo(Rt.x, Rt.y); ctx.lineTo(Rb.x, Rb.y); ctx.stroke();
        ctx.beginPath(); botF.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke();
        ctx.beginPath(); topF.forEach(function(p, j){ if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke();
        var hx = lerp(Lb.x, Rb.x, 0.18); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx, yT + 10); ctx.lineTo(hx, yB - 8); ctx.stroke();
        ctx.restore();
        /* étiquettes sous le tube : nom, masse, Téb, état */
        var M = molM(mol.el), state = R0.nGas === LH_N ? "gaz" : R0.boil ? "bout !" : "liquide";
        var stCol = state === "gaz" ? "#c0392b" : state === "bout !" ? "#d9822b" : "#1f6fb2";
        var ly = ph ? 30 : 32;
        label(ctx, S0.n, cx, ly, {size:ph ? 10.5 : 12.5, col:"#13233a", weight:800, maxW:colW - 6});
        label(ctx, F(M, 1) + " g/mol · Téb " + F(S0.Teb, 0) + " °C", cx, ly + (ph ? 15 : 17), {size:ph ? 9.5 : 11, col:"#4a5568", weight:700, maxW:colW - 6});
        label(ctx, state, cx, yT + (ph ? 22 : 26), {size:ph ? 10.5 : 11.5, col:"#ffffff", bg:stCol});
        if (q === 0 && kHB.value && allHB){ label(ctx, allHB + " ponts H", cx, ly + (ph ? 30 : 34), {size:ph ? 9.5 : 11, col:"#1b7fa8", weight:800}); }
        else if (q > 0){ label(ctx, "aucun pont H", cx, ly + (ph ? 30 : 34), {size:ph ? 9.5 : 11, col:"#8a95a3", weight:700}); }
      }
      /* moyenne glissante des ponts H par molécule d'alcool liquide */
      var perM = nLiqA ? 2 * allHB / nLiqA : 0;   /* chaque pont relie deux molécules */ hbAvg = hbN ? lerp(hbAvg, perM, 0.04) : perM; hbN++;
      function stateTxt(q){ var R0 = res[q] || {nGas:0, boil:false}; return R0.nGas === LH_N ? "gaz (Téb " + F(sp[q].Teb, 0) + " °C)" : R0.boil ? "à ébullition" : "liquide"; }
      ro.set(0, sp[0].n + " : " + stateTxt(0));
      ro.set(1, stateTxt(1)); ro.set(2, stateTxt(2));
      ro.set(3, nLiqA ? F(hbAvg, 1) : "— (tout en vapeur)");
      ro.set(4, F(sp[0].Teb - LH_PRO.Teb, 0) + " °C");
      ro.set(5, sp[0].sol);
      var MA0 = molM(sp[0].mol.el);
      var msg = "<b>" + sp[0].n + "</b> (" + fBrute(sp[0].mol.el) + ", " + F(MA0, 2) + " g/mol), <b>méthoxyméthane</b> (" + fBrute(LH_ETH.mol.el) + ", " + F(molM(LH_ETH.mol.el), 2) + " g/mol), <b>propane</b> (" + fBrute(LH_PRO.mol.el) + ", " + F(molM(LH_PRO.mol.el), 2) + " g/mol). ";
      if (kAlc.value === "1") msg += "Masses presque égales : l'écart de " + F(sp[0].Teb - LH_PRO.Teb, 0) + " °C entre les Téb vient des ponts H de l'éthanol, que les deux autres ne peuvent pas former entre eux.";
      else msg += "Avec " + (+kAlc.value + 1) + " carbone" + (kAlc.value === "0" ? "" : "s") + ", l'alcool n'a plus la même masse que les deux autres : sa Téb change aussi par les forces de London (chaîne plus " + (kAlc.value === "0" ? "courte" : "longue") + "). Dans l'eau : " + sp[0].sol + ".";
      nt.set(msg + " <i>Températures d'ébullition sous 1 atm ; ponts H comptés quand H···O &lt; 2,5 Å ; par molécule = 2 × ponts / molécules du liquide (chaque pont touche deux molécules).</i>", "ok");
    });
  }
});

/* ====================================================================== */
/* 3. Addition-élimination sur un dérivé d'acide : intermédiaire tétraédrique */
/* ====================================================================== */
var TI_SUB = {
  cl:{n:"chlorure d'éthanoyle", f:"CH₃COCl", pKa:-7, HX:"HCl", lg:"Cl⁻", el:{C:2, H:3, Cl:1, O:1}, bil:"ion éthanoate + Cl⁻", col:"#1f9d55"},
  anh:{n:"anhydride éthanoïque", f:"(CH₃CO)₂O", pKa:4.76, HX:"CH₃COOH", lg:"CH₃COO⁻", el:{C:4, H:6, O:3}, bil:"2 ions éthanoate", col:"#d9822b"},
  est:{n:"éthanoate de méthyle", f:"CH₃COOCH₃", pKa:15.5, HX:"CH₃OH", lg:"CH₃O⁻", el:{C:3, H:6, O:2}, bil:"ion éthanoate + méthanol", col:"#2a6fdb"},
  ami:{n:"éthanamide", f:"CH₃CONH₂", pKa:38, HX:"NH₃", lg:"NH₂⁻", el:{C:2, H:5, N:1, O:1}, bil:"rien à froid ; à chaud : ion éthanoate + NH₃", col:"#8e44ad"}
};
var TI_ORDER = ["cl", "anh", "est", "ami"];
var TI_PKA_NU = 15.7;   /* pKa de H₂O, acide conjugué de HO⁻ (valeur usuelle en chimie organique) */
function tiEa(key){ return 50 + 0.8 * TI_SUB[key].pKa; }
var TI_PH = {app:0.22, form:0.38, inter:0.6, leave:0.78};
/* groupe rigide : atomes en coordonnées locales (liaison vers le carbone selon −x, atome d'attache en (L,0,0)) */
function tiGroup(kind){
  var A = [], B = [];
  function at(el, p, o){ A.push({el:el, p:p, o:o || {}}); return A.length - 1; }
  function dirAng(fromDir, deg, sz){ return rotAx(fromDir, [0, 1, 0], (sz || 1) * deg * DEG); }
  function methylOn(i, uBack){ tetra3(uBack, [0, 1, 0], 0.5).forEach(function(e){ B.push([i, at("H", add(A[i].p, mul(e, 1.09)))]); }); }
  if (kind === "Me"){ var c = at("C", [1.51, 0, 0]); methylOn(c, [-1, 0, 0]); }
  else if (kind === "cl"){ at("Cl", [1.79, 0, 0], {lab:"Cl"}); }
  else if (kind === "est"){
    var o = at("O", [1.34, 0, 0], {lab:"O"}), v = dirAng([-1, 0, 0], 116), cm = at("C", add(A[o].p, mul(v, 1.44)));
    B.push([o, cm]); methylOn(cm, mul(v, -1));
  } else if (kind === "anh"){
    var o2 = at("O", [1.36, 0, 0], {lab:"O"}), v2 = dirAng([-1, 0, 0], 117), c2 = at("C", add(A[o2].p, mul(v2, 1.36)));
    B.push([o2, c2]);
    var back = mul(v2, -1), dOd = rotAx(back, [0, 1, 0], 122 * DEG), dMe = rotAx(back, [0, 1, 0], -118 * DEG);
    var od = at("O", add(A[c2].p, mul(dOd, 1.20)), {lab:"O"}); B.push([c2, od, 2]);
    var cm2 = at("C", add(A[c2].p, mul(dMe, 1.50))); B.push([c2, cm2]); methylOn(cm2, mul(dMe, -1));
  } else if (kind === "ami"){
    var n = at("N", [1.35, 0, 0], {lab:"N"});
    [120, -120].forEach(function(dg){ B.push([n, at("H", add(A[n].p, mul(dirAng([-1, 0, 0], dg), 1.01)))]); });
  } else if (kind === "OH"){
    var oh = at("O", [1.43, 0, 0], {lab:"O"}); B.push([oh, at("H", add(A[oh].p, mul(dirAng([-1, 0, 0], -105), 0.96)))]);
  }
  return {A:A, B:B};
}
/* place le groupe pour une liaison de direction d (unitaire) et une longueur l (l'atome d'attache est mis à l·d) */
function tiPlace(G, d, l){
  var x = [1, 0, 0], ax = cross(x, d), an = Math.acos(clamp(dot(x, d), -1, 1));
  var L0 = G.A[0].p[0];
  return G.A.map(function(a){ var p = [a.p[0] - L0 + l, a.p[1], a.p[2]]; return len(ax) < 1e-6 ? (an > 3 ? rotAx(p, [0, 1, 0], PI) : p) : rotAx(p, ax, an); });
}
var TI_LEN = {cl:1.79, anh:1.36, est:1.34, ami:1.35};
function tiGeom(key, s, heat){
  var atoms = [], bonds = [], info = {};
  function A(el, p, o){ atoms.push(At(el, p, o)); return atoms.length - 1; }
  var nF = [0, 1, 0], dO0 = [1, 0, 0], dMe0 = nrm([-0.5, 0, 0.866]), dX0 = nrm([-0.5, 0, -0.866]);
  var dBD = nrm([Math.cos(107 * DEG), Math.sin(107 * DEG), 0.12]);
  var b = ease(seg01(s, TI_PH.app, TI_PH.form)), e = ease(seg01(s, TI_PH.inter, TI_PH.leave));
  var Xleaves = key !== "ami" || heat;
  var pr = key === "ami" && heat ? ease(seg01(s, TI_PH.form + 0.04, TI_PH.inter - 0.02)) : 0;
  function tet(d){ return nrm(add(mul(d, lerp(1, Math.sqrt(8) / 3, b)), mul(nF, -b / 3))); }
  var dNuA = b > 0 ? slerpD(dBD, nF, b) : dBD;
  var dirs = {O:tet(dO0), Me:tet(dMe0), X:tet(dX0), Nu:dNuA};
  /* départ : le partant s'éloigne selon sa direction, les trois autres redeviennent coplanaires */
  var lgK = Xleaves ? "X" : "Nu", uL = Xleaves ? tet(dX0) : nF;
  if (e > 0){
    ["O", "Me", "X", "Nu"].forEach(function(kk){
      if (kk === lgK) return;
      var d = dirs[kk], pj = nrm(sub(d, mul(uL, dot(d, uL))));
      dirs[kk] = nrm(lerp3(d, pj, e));
    });
    dirs[lgK] = uL;
  }
  var C0 = A("C", [0, 0, 0]);
  /* O du carbonyle */
  var lCO = e > 0 ? lerp(1.40, Xleaves ? 1.25 : 1.22, e) : lerp(1.22, 1.40, b);
  var iO = A("O", mul(dirs.O, lCO), {lab:"O"});
  bonds.push({a:C0, b:iO, o:(b < 0.5 || e > 0.5) ? 2 : 1});
  if (b >= 0.5 && e < 0.5){ atoms[iO].badge = "−"; atoms[iO].badgeCol = "#c0392b"; }
  /* méthyle */
  var gMe = tiGroup("Me"), pMe = tiPlace(gMe, dirs.Me, 1.51), base = atoms.length;
  gMe.A.forEach(function(a, j){ A(a.el, pMe[j]); }); bonds.push({a:C0, b:base, o:1}); gMe.B.forEach(function(bb){ bonds.push({a:base + bb[0], b:base + bb[1], o:bb[2] || 1}); });
  /* groupe X (et son éventuel départ) */
  var gX = tiGroup(key), lX = TI_LEN[key] * (1 + 0.04 * b) + (Xleaves ? 2.8 * e : 0), pX = tiPlace(gX, dirs.X, lX), bx = atoms.length;
  var fadeX = Xleaves ? 1 - 0.45 * seg01(s, TI_PH.leave, 1) : 1;
  gX.A.forEach(function(a, j){ A(a.el, pX[j], {lab:a.o.lab || "", alpha:fadeX}); });
  gX.B.forEach(function(bb){ bonds.push({a:bx + bb[0], b:bx + bb[1], o:bb[2] || 1}); });
  bonds.push({a:C0, b:bx, o:key === "ami" && b < 0.5 ? 1 : 1, alpha:Xleaves ? 1 - e : 1, dash:Xleaves && e > 0.05});
  info.iX = bx;
  /* amide à chaud : un H⁺ (de l'eau) se fixe sur N avant le départ de NH₃ */
  if (key === "ami" && heat){
    var nP = atoms[bx].p, uOut = nrm(add(dirs.X, [0, -0.6, 0])), hFar = add(nP, mul(uOut, 3.6)), hNear = add(nP, mul(nrm(add(mul(dirs.X, 0.3), [0, -1, 0])), 1.01));
    var iHp = A("H", lerp3(hFar, hNear, pr), {alpha:pr > 0.01 ? 1 : 0, glow:pr > 0.02 && pr < 0.98 ? "rgba(42,111,219,.45)" : null});
    if (e > 0){ var off = mul(dirs.X, 2.8 * e); atoms[iHp].p = add(hNear, off); atoms[iHp].alpha = fadeX; }
    bonds.push({a:bx, b:iHp, o:1, alpha:pr, dash:pr < 0.98});
    if (pr > 0.5 && e < 0.4){ atoms[bx].badge = "+"; atoms[bx].badgeCol = "#2f5fd0"; }
  }
  if (Xleaves && e > 0.4 && !(key === "ami")){ atoms[bx].badge = "−"; atoms[bx].badgeCol = "#c0392b"; atoms[bx].badgeA = seg01(e, 0.4, 0.7); }
  /* nucléophile HO⁻ */
  var lNu;
  if (b <= 0) lNu = lerp(3.9, 2.6, ease(seg01(s, 0, TI_PH.app)));
  else lNu = lerp(2.6, 1.43, b);
  if (e > 0) lNu = Xleaves ? lerp(1.43, 1.33, e) : 1.43 + 2.8 * e;
  var gN = tiGroup("OH"), pN = tiPlace(gN, dirs.Nu, lNu), bn = atoms.length;
  gN.A.forEach(function(a, j){ A(a.el, pN[j], {lab:a.o.lab || ""}); }); gN.B.forEach(function(bb){ bonds.push({a:bn + bb[0], b:bn + bb[1], o:1}); });
  bonds.push({a:C0, b:bn, o:1, alpha:Xleaves ? b : b * (1 - e), dash:b < 0.98 || (!Xleaves && e > 0.05)});
  if (b < 0.5 || (!Xleaves && e > 0.4)){ atoms[bn].badge = "−"; atoms[bn].badgeCol = "#c0392b"; }
  if (b < 0.98 && s < TI_PH.form) atoms[bn].glow = "rgba(42,111,219,.45)";
  if (b < 0.3) atoms[C0].glow = "rgba(240,140,30,.45)";
  info.C0 = C0; info.iO = iO; info.iNu = bn; info.b = b; info.e = e; info.pr = pr; info.Xleaves = Xleaves;
  return {atoms:atoms, bonds:bonds, info:info};
}

/* <v8 org-intermediaire-tetraedrique-3d> */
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
      if (a.badge && (a.badgeA == null ? 1 : a.badgeA) > 0.03){ ctx.save(); ctx.globalAlpha *= a.alpha * (a.badgeA == null ? 1 : a.badgeA); var bx = p.x + R * 0.8 + 6, by = p.y - R * 0.8 - 6; ctx.beginPath(); ctx.arc(bx, by, 8, 0, 6.2832); ctx.fillStyle = FD; ctx.fill(); ctx.strokeStyle = c0; ctx.lineWidth = 1.6; ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 4, by); ctx.lineTo(bx + 4, by); if (a.badge === "+"){ ctx.moveTo(bx, by - 4); ctx.lineTo(bx, by + 4); } ctx.stroke(); ctx.restore(); }
      if (a.lab && R > 7){ ctx.save(); ctx.globalAlpha *= a.alpha; M.T(ctx, a.lab, p.x, p.y, {s:Math.max(12.4, R * (a.lab.length > 1 ? 1.02 : 1.2)), st:"b", c:a.c || "EN", a:"center"}); ctx.restore(); } }}); });
    it.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; it.forEach(function(z){ z.f(); }); ctx.restore(); }); return q; }
  return {pr:pr, rot:rot, go:dessin, RA:RA};
})();
/* refonte vague 11 (01/01/2027), style « page de manuel » : l'équation se complète, la molécule au trait se tourne, et l'axe des pKa dit quel groupe s'en va */
var M = D.M, H = 620;
var XG = {cl:{x:"Cl", xm:"Cl^{−}", ha:"HCl"}, anh:{x:"OCOCH_{3}", xm:"CH_{3}COO^{−}", ha:"CH_{3}COOH"}, est:{x:"OCH_{3}", xm:"CH_{3}O^{−}", ha:"CH_{3}OH"}, ami:{x:"NH_{2}", xm:"NH_{2}^{−}", ha:"NH_{3}"}}, PX = {cl:"−7", anh:"4,8", est:"15,5", ami:"38"};
/* géométrie de la page, groupes libres gardés plus près : la molécule reste grande */
function geoT(key, s, heat){ var g = tiGeom(key, s, heat), A = g.atoms, I = g.info, j, n = A[I.iNu].p, l = len(n), d, x; if (l > 2.6){ d = mul(nrm(n), -(l - 2.6) * 0.6); for (j = I.iNu; j < A.length; j++) A[j].p = add(A[j].p, d); } if (I.Xleaves && I.e > 0){ x = mul(nrm(A[I.iX].p), -0.8 * I.e); for (j = I.iX; j < I.iNu; j++) A[j].p = add(A[j].p, x); } return g; }
SFA.sim({
  id:"org-intermediaire-tetraedrique-3d", ch:"c10", tag:"Dérivés d'acides",
  titre:"Addition-élimination sur un dérivé d'acide",
  resume:"Un chlorure d'acyle, un anhydride, un ester ou un amide en 3D face à l'ion hydroxyde : le nucléophile s'additionne, le carbone devient tétraédrique, puis un groupe s'en va. L'axe des pKa dit lequel : celui dont l'acide conjugué a le plus petit pKa (HCl −7, acide éthanoïque 4,8, méthanol 15,5, NH₃ 38, contre 15,7 pour H₂O).",
  but:"Choisis le dérivé d'acide (ou touche un groupe sur l'axe des pKa) et regarde HO⁻ attaquer le carbone du C=O par-dessus le plan. Sur l'intermédiaire tétraédrique, compare les deux groupes qui pourraient partir : HO⁻ (pKa de H₂O 15,7, valeur usuelle en chimie organique) ou X⁻. Avec l'amide, chauffe à reflux pour voir ce qui change. Glisse sur la molécule pour la tourner.",
  aRetenir:"Les dérivés d'acides R–CO–X réagissent par addition-élimination (substitution nucléophile sur l'acyle) : 1) le nucléophile s'additionne sur le carbone du C=O, qui passe de sp² (plan) à sp³ : c'est l'intermédiaire tétraédrique, qui porte un O⁻ ; 2) le doublet de O⁻ reforme le C=O et chasse un groupe. Celui qui part est le meilleur groupe partant, c'est-à-dire la base la plus faible, dont l'acide conjugué H–X a le plus petit pKa. Ordre de réactivité : chlorure d'acyle (HCl, pKa −7) > anhydride (acide carboxylique, 4,8) > ester (alcool, ≈ 16) > amide (NH₃, 38). On peut toujours descendre cette échelle (chlorure → anhydride → ester → amide), jamais la remonter directement.",
  piege:"Le groupe partant n'est pas « celui qui est attaché le moins fort » au hasard : c'est l'anion le plus stable, donc la base la plus faible. NH₂⁻ est une base très forte (pKa de NH₃ = 38) : à froid, l'intermédiaire de l'amide rejette plutôt HO⁻ et rien ne se passe. À chaud, l'azote est d'abord protoné et part sous forme de NH₃ (pKa de NH₄⁺ = 9,2), bien meilleur partant. Les barrières sont celles d'un modèle linéaire en pKa (Ea = 50 + 0,8·pKa kJ/mol, pour l'étape d'addition), pour comparer, pas des mesures.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 31, G = {m:[]}, st = {T:0, s:0, da:0, db:0, play:false, al:1};
    var kSub = k.seg("Dérivé d'acide", [["cl", "Chlorure d'acyle"], ["anh", "Anhydride"], ["est", "Ester"], ["ami", "Amide"]], "cl", function(){ relit(); });
    var kHeat = k.toggle("Chauffer à reflux (utile pour l'amide)", false, function(){ relit(); });
    var kStep = k.slider("Avancement", 0, 100, 1, 0, "%", function(v){ demo.stop(); st.play = false; st.s = v / 100; });
    k.button("Lire la réaction", function(){ relit(); }, true);
    var demo = D.demo(k, function(){ st.da = st.db = 0; kHeat.set(false); drive(0); });
    var ro = k.readouts(["Groupe partant possible", "pKa de son acide conjugué", "Qui quitte l'intermédiaire ?", "Barrière (modèle)", "Vitesse relative (amide = 1, 25 °C)", "Carbone attaqué", "Bilan avec HO⁻ en excès"]), nt = D.note(k);
    function relit(){ demo.stop(); st.s = 0; kStep.set(0); st.play = true; }
    function suite(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ var b = t >= 15 && t < 25.2, re = t >= 25.2, key = b ? "ami" : "cl"; if (kSub.value !== key) kSub.set(key); if (kHeat.value) kHeat.set(false);
      st.s = b ? suite(t, [[15, 0], [16.8, 0.22], [18.8, 0.38], [21.2, 0.6], [23.2, 0.78], [25, 1]]) : re ? suite(t, [[25.2, 0.42], [26.2, 0.52], [28, 0.78], [29.2, 1]]) : suite(t, [[0, 0], [3.2, 0.2], [3.5, 0.22], [6, 0.38], [10.8, 0.6], [13, 0.78], [14.8, 1]]); kStep.set(Math.round(st.s * 100)); st.al = t < 1 ? 1 : Math.min(D.u(Math.abs(t - 15), 0, 0.35), D.u(Math.abs(t - 25.2), 0, 0.35)); }
    var TI = [[0, [["HO^{−}", "BL"], [" attaque : quel groupe part ?"]]], [3.2, [["Le carbone devient "], ["tétraédrique", "VE"]]], [7, [["Deux candidats : "], ["OH", "BL"], [" ou "], ["Cl", "OR"]]], [10.8, [["Cl^{−}", "OR"], [" part : "], ["plus petit pKa", "RO"]]], [15, [["Et avec un "], ["amide", "OR"], [" ?"]]], [21.2, [["HO^{−}", "BL"], [" repart : "], ["rien ne change", "RO"]]], [25.2, [["Cl^{−}", "OR"], [" part, "], ["NH_{2}^{−}", "OR"], [" reste"]], ["le plus petit pKa s'en va : −7 contre 38", "petit pKa (−7) contre grand pKa (38)"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), f = null, bd = 34, m = p.y > 124 && p.y < 440; if (p.y > 470) G.m.forEach(function(z){ var d = Math.hypot(z[1] - p.x, (z[2] - p.y) * 0.8); if (d < bd){ bd = d; f = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = f ? "pointer" : m ? "grab" : "default"; return; }
      if (type === "down"){ if (f){ kSub.set(f); if (f !== "ami") kHeat.set(false); relit(); } else if (m){ st.drag = true; st.lx = p.x; st.ly = p.y; } }
      if (type === "drag" && st.drag){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -1.8, 0.9); st.lx = p.x; st.ly = p.y; } if (type === "up") st.drag = false; render(); });
    /* flèche courbe d'un doublet */
    function doublet(ctx, x0, y0, x1, y1, bend, col, o, qx, qy){ if (o < 0.03) return; var dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, mx = (x0 + x1) / 2 - dy / l * bend, my = (y0 + y1) / 2 + dx / l * bend, P = [], i, u; if (qx != null){ mx = qx; my = qy; } for (i = 0; i <= 16; i++){ u = i / 16 * 0.86; P.push([(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1]); } ctx.save(); ctx.globalAlpha *= o; M.line(ctx, P, col, 2.4); var q = P[15]; M.fl(ctx, q[0], q[1], x1, y1, col, 2.4, 11); ctx.restore(); }
    function cadre(key, heat, s, a, b){ var B = [99, -99, 99, -99]; geoT(key, s, heat).atoms.forEach(function(q){ if (q.el === "H") return; var r = TR.rot(q.p, a, b); B[0] = Math.min(B[0], r[0]); B[1] = Math.max(B[1], r[0]); B[2] = Math.min(B[2], r[1]); B[3] = Math.max(B[3], r[1]); }); return B; }
    function tri(ctx, x, y, d, col, o){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= o; ctx.fillStyle = M.col(ctx, col); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 12 * d); ctx.lineTo(x + 7, y + 12 * d); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, key = kSub.value, heat = kHeat.value && key === "ami", S0 = TI_SUB[key], X = XG[key], s = st.s, mob = W < 420, P0 = TI_PH, g = geoT(key, s, heat), I = g.info, A = g.atoms, h = D.titre(t, TI), part = I.Xleaves, dit = s >= P0.inter + 0.02, fin = s >= P0.leave - 0.01, xm = heat ? "NH_{3}" : X.xm, pkx = heat ? 9.2 : S0.pKa, px = heat ? "9,2" : PX[key];
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], t < 1 ? 1 : D.u(t, h[0], h[0] + 0.3));
      else { var z = s < P0.app ? [[["HO^{−}", "BL"], [" vise le carbone du C=O"]], ["il arrive par-dessus le plan de la molécule", "il arrive par-dessus le plan"]] : s < P0.form ? [[["Le carbone devient "], ["tétraédrique", "VE"]], ["sp^{2} (plan, 120°) → sp^{3} (≈ 109°)"]] : s < P0.inter ? [[["Deux candidats : "], ["OH", "BL"], [" ou "], [X.x, "OR"]], [heat ? "l'azote prend d'abord un H^{+} à l'eau" : "le plus petit pKa va s'en aller"]] : part ? [[[xm, "OR"], [" s'en va"]], [(heat ? "9,2" : px) + " < 15,7 : c'est le plus petit pKa"]] : [[["HO^{−}", "BL"], [" repart : "], ["rien ne change", "RO"]], ["15,7 < 38 : chauffe pour hydrolyser l'amide", "15,7 < 38 : il faut chauffer"]]; M.head(ctx, W, z[0], z[1]); }
      /* ---- équation qui se complète ---- */
      ctx.save(); ctx.globalAlpha *= st.al; M.eq(ctx, [["CH_{3}CO–"], [X.x, "OR"], [mob ? " + " : "  +  "], ["HO^{−}", "BL"], [mob ? " → " : "  →  "]].map(function(q){ return q.length < 2 ? [q[0], "EN"] : q; }).concat(!fin ? [["?", "RO"]] : !part ? [["rien", "RO"]] : heat ? [["CH_{3}COO^{−}", "EN"], [mob ? " + " : "  +  ", "EN"], ["NH_{3}", "OR"]] : [["CH_{3}CO–", "EN"], ["OH", "BL"], [mob ? " + " : "  +  ", "EN"], [X.xm, "OR"]]), W / 2, 104, {s:mob ? 23 : 26, mx:W - 36}); ctx.restore();
      /* ---- molécule au trait ---- */
      A.forEach(function(a, j){ a.c = j === I.C0 ? "VE" : j >= I.iNu ? "BL" : j >= I.iX ? "OR" : null; if (j === I.C0){ a.lab = "C"; a.ra = 0.33; if (s > P0.form - 0.05 && s < P0.inter){ a.an = 0.5 + 0.5 * Math.sin(st.T * 4); a.anc = "VE"; } } }); g.bonds.forEach(function(b){ var m = Math.max(b.a, b.b), n = Math.min(b.a, b.b); b.c = m >= I.iNu ? "BL" : m >= I.iX && (n >= I.iX || n === 0) ? "OR" : null; });
      if (A[I.iO].badge) A[I.iO].c = null; if (key === "cl" && part) A[I.iX].alpha = Math.max(0.92, A[I.iX].alpha);
      var a = 0.44 + st.da + 0.17 * Math.sin(st.T * 0.5), b = 0.50 + st.db + 0.07 * Math.sin(st.T * 0.37), B = [0, 0, 0, 0], sc = 0, n = 0, i; for (i = -2; i <= 2; i++){ var C = cadre(key, heat, D.clamp(s + i * 0.03, 0, 1), a, b); sc += Math.min((W - 30) / (C[1] - C[0] + 1.5), 282 / (C[3] - C[2] + 2.3), 66); for (n = 0; n < 4; n++) B[n] += C[n] / 5; } sc /= 5;
      var v = {a:a, b:b, sc:sc, cx:W / 2, cy:270, mx:(B[0] + B[1]) / 2, my:(B[2] + B[3]) / 2}, Q = TR.go(ctx, A, g.bonds, v, st.al); ctx.save(); ctx.globalAlpha *= st.al;
      var pN = Q[I.iNu], pC = Q[0], pO = Q[I.iO], pX = Q[I.iX], a1 = Math.min(D.u(s, 0.06, 0.12), 1 - D.u(s, 0.27, 0.33)), a2 = Math.min(D.u(s, 0.52, 0.57), 1 - D.u(s, 0.62, 0.67));
      function bord(p, q, r){ var l = Math.hypot(q.x - p.x, q.y - p.y) || 1; return [p.x + (q.x - p.x) / l * r, p.y + (q.y - p.y) / l * r]; }
      if (a1 > 0){ var u0 = bord(pN, pC, pN.r + 4), u1 = bord(pC, pN, pC.r + 6); doublet(ctx, u0[0], u0[1], u1[0], u1[1], 22, "BL", a1); var lo = Math.hypot(pO.x - pC.x, pO.y - pC.y) || 1, vx = -(pO.y - pC.y) / lo, vy = (pO.x - pC.x) / lo, sg = (pN.x - pC.x) * vx + (pN.y - pC.y) * vy > 0 ? 1 : -1; vx *= sg; vy *= sg; doublet(ctx, (pC.x + pO.x) / 2 + vx * 9, (pC.y + pO.y) / 2 + vy * 9, pO.x + vx * (pO.r + 6), pO.y + vy * (pO.r + 6), null, "EN", a1, (pC.x + 3 * pO.x) / 4 + vx * (pO.r + 16), (pC.y + 3 * pO.y) / 4 + vy * (pO.r + 16)); }
      if (a2 > 0){ var arcD = function(at, vers, col, sortant){ var l = Math.hypot(at.x - pC.x, at.y - pC.y) || 1, ux = (at.x - pC.x) / l, uy = (at.y - pC.y) / l, nx = -uy * vers, ny = ux * vers, mx = (at.x + pC.x) / 2 - ux * (sortant ? 3 : 0) + nx * 11, my = (at.y + pC.y) / 2 - uy * (sortant ? 3 : 0) + ny * 11, ex = at.x + nx * (at.r + 10), ey = at.y + ny * (at.r + 10), qx = (mx + ex) / 2 + nx * (at.r + 14), qy = (my + ey) / 2 + ny * (at.r + 14); if (sortant) doublet(ctx, mx, my, ex, ey, null, col, a2, qx, qy); else doublet(ctx, ex, ey, mx, my, null, col, a2, qx, qy); }; arcD(pO, 1, "EN", false); arcD(part ? pX : pN, 1, part ? "OR" : "BL", true); }
      /* noms posés près des groupes */
      function nom(tx, p, col, al){ if (al < 0.03) return; var w = M.w(ctx, tx, 20, "b"), dx = p.x - pC.x, dy = p.y - pC.y, l = Math.hypot(dx, dy) || 1, x = D.clamp(p.x + dx / l * (p.r + 14 + w / 2), 14 + w / 2, W - 14 - w / 2), y = D.clamp(p.y + dy / l * (p.r + 20) - 4, 138, 428); ctx.save(); ctx.globalAlpha *= al; M.T(ctx, tx, x, y, {s:20, st:"b", c:col, a:"center"}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha *= I.e > 0.5 && !part ? 1 : 1 - D.u(s, 0.24, 0.32); M.T(ctx, "HO^{−}", pN.x + pN.r + 12, pN.y + 9, {s:20, st:"b", c:"BL"}); ctx.restore(); if (part && I.e > 0.5 && key !== "cl") nom(xm, pX, "OR", D.u(I.e, 0.5, 0.8)); ctx.restore();
      var pl = I.b < 0.5 || I.e > 0.5; M.T(ctx, pl ? "carbone plan (sp^{2})" : "carbone tétraédrique (sp^{3})", W - 20, 434, {s:mob ? 15 : 16.5, st:"i", c:"VE", a:"right"}); if (!SFA.studio && !mob) M.T(ctx, "glisse pour tourner", 20, 434, {s:14.5, st:"i", c:"GR"});
      /* ---- axe des pKa ---- */
      var xa = 30, xb = W - 34, ya = 536, XX = function(p){ return xa + (p + 10) / 50 * (xb - xa); }, vif = !on || !(t < 7 || t >= 15 && t < 19); M.line(ctx, [[20, 450], [W - 20, 450]], "CL", 1); M.T(ctx, "pKa de l'acide conjugué de chaque groupe", 20, 466, {s:mob ? 15 : 16, st:"i", c:"GR"});
      M.fl(ctx, xa - 8, ya, xb + 16, ya, "EN", 1.5, 10); [-10, 0, 10, 20, 30, 40].forEach(function(p){ M.line(ctx, [[XX(p), ya - 3], [XX(p), ya + 3]], "EN", 1.2); M.T(ctx, p < 0 ? "−10" : String(p), XX(p), ya + 15, {s:13.5, c:"GR", a:"center"}); });
      G.m = []; TI_ORDER.forEach(function(K){ var me = K === key, hh = me && heat, p = hh ? 9.2 : TI_SUB[K].pKa, x = XX(p), o = 1, tx = me && vif ? "OR" : "GR"; if (heat && !me && (K === "anh" || K === "est")) o = 0.14; ctx.save(); ctx.globalAlpha *= o; if (!(heat && !me && (K === "anh" || K === "est"))) { var go = me && dit && part; M.T(ctx, hh ? "NH_{3}" : XG[K].xm, x, ya - 41, {s:mob && K === "anh" ? 14 : 16, st:"b", c:go ? "RO" : tx, a:"center"}); M.T(ctx, (hh ? "9,2" : PX[K]), x, ya - 23, {s:15, c:go ? "RO" : tx, a:"center"}); } tri(ctx, x, ya - 2, -1, me && dit && part ? "RO" : tx, 1); ctx.restore(); G.m.push([K, x, ya - 30]); });
      var gh = dit && !part, xh = XX(TI_PKA_NU); ctx.save(); tri(ctx, xh, ya + 2, 1, gh ? "RO" : vif ? "BL" : "GR", 1); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); }); M.T(ctx, "HO^{−}  15,7", xh, ya + 34, {s:16, st:"b", c:gh ? "RO" : vif ? "BL" : "GR", a:"center"}); ctx.restore();
      M.fl(ctx, xa + 92, 596, xa - 6, 596, "VE", 1.8, 9); M.T(ctx, mob ? "part facilement" : "part de plus en plus facilement", xa + 100, 596, {s:mob ? 15 : 16, st:"i", c:"VE"}); V.end();
      /* ---- cases ---- */
      var Ea = tiEa(key), RT = RGAS * 298.15 / 1000; ro.set(0, heat ? "NH₃ (après protonation)" : key === "ami" ? "NH₂⁻" : S0.lg); ro.set(1, heat ? "9,2 (NH₄⁺) ; NH₃ : 38" : F(S0.pKa, S0.pKa % 1 ? 1 : 0) + " (" + S0.HX + ")"); ro.set(2, dit ? (part ? (heat ? "NH₃" : S0.lg) : "HO⁻ (retour)") : "?"); ro.set(3, F(Ea, 1) + " kJ/mol");
      ro.set(4, key === "ami" ? "1 (référence)" : "≈ " + sci(Math.exp((tiEa("ami") - Ea) / RT), 1)); ro.set(5, I.b < 0.1 || I.e > 0.95 ? "sp² (plan, 120°)" : I.b > 0.98 && I.e < 0.02 ? "sp³ (tétraédrique)" : "en train de changer"); ro.set(6, fin ? (key === "ami" ? (heat ? "ion éthanoate + NH₃" : "rien à froid") : S0.bil) : "?");
      var msg = "<b>" + S0.n + "</b> (" + S0.f + ", " + fBrute(S0.el) + ", " + F(molM(S0.el), 2) + " g/mol) + HO⁻. ";
      msg += !dit ? "HO⁻ s'additionne sur le carbone δ+ du C=O ; le doublet de la double liaison passe sur l'oxygène, qui devient O⁻." : key === "cl" ? "Cl⁻ est une base extrêmement faible (pKa de HCl ≈ −7) : il part aussitôt. Le chlore attire aussi les électrons et rend le carbone très δ+ : c'est le dérivé le plus réactif." : key === "anh" ? "Le partant est l'ion éthanoate, stabilisé par mésomérie (pKa de l'acide éthanoïque 4,8) : bon partant, réaction rapide." : key === "est" ? "Le partant CH₃O⁻ (pKa du méthanol 15,5) vaut à peu près HO⁻ (15,7) : l'étape est équilibrée, mais l'acide formé est aussitôt transformé en ion éthanoate, ce qui rend la saponification totale." : heat ? "À chaud, l'azote de l'intermédiaire est protoné par l'eau : NH₃ (pKa de NH₄⁺ 9,2) part enfin. C'est pour cela qu'hydrolyser un amide demande des heures à reflux." : "NH₂⁻ serait un partant catastrophique (pKa de NH₃ 38) : l'intermédiaire rejette HO⁻ et revient à l'amide. C'est ce qui rend la liaison peptidique si stable.";
      nt(msg + " <i>Si un acide se forme, HO⁻ le transforme aussitôt en ion éthanoate. Modèle : Ea = 50 + 0,8 × pKa(H–X) kJ/mol ; vitesse relative = e<sup>ΔEa/RT</sup> à 25 °C.</i>", "ok"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.al = 1; if (st.play && !st.drag){ st.s = Math.min(1, st.s + dt / 11); kStep.set(Math.round(st.s * 100)); if (st.s >= 1) st.play = false; } } render(); }).play();
  }
});
})();
/* </v8 org-intermediaire-tetraedrique-3d> */

/* ====================================================================== */
/* 4. NH₃ + CH₃I : polyalkylation des amines                               */
/* ====================================================================== */
var PA_K = [1, 2, 2.5, 1];   /* constantes relatives (modèle) : NH₃, amine I, amine II, amine III face à CH₃I */
var PA_NAME = ["NH₃", "CH₃NH₂", "(CH₃)₂NH", "(CH₃)₃N", "(CH₃)₄N⁺", "CH₃I"];
var PA_COL = ["#5b8def", "#1f9d55", "#d9822b", "#c0392b", "#8e44ad", "#7b3fa0"];
var PA_TOT = 120;
function paInit(R){ var nM = Math.round(PA_TOT / (1 + R)); return {A:PA_TOT - nM, M:nM}; }
/* modèle continu : chaque réaction consomme un CH₃I ; on intègre en fonction de ξ (CH₃I consommé), ce qui élimine [CH₃I] :
   dA₀/dξ = −k₀A₀/Σ, dAₙ/dξ = (kₙ₋₁Aₙ₋₁ − kₙAₙ)/Σ, Σ = Σ kₙAₙ (n = 0 à 3) ; RK4 jusqu'à épuisement du CH₃I ou des amines. y0 = [NH₃, I, II, III, quat., CH₃I] */
function paODEv(y0){
  var cap = 4 * y0[0] + 3 * y0[1] + 2 * y0[2] + y0[3], xiEnd = Math.min(y0[5], cap), N = 2000, h = xiEnd / N, y = y0.slice(0, 5);
  function f(y){ var r = [0, 1, 2, 3].map(function(n){ return PA_K[n] * Math.max(0, y[n]); }), S = r[0] + r[1] + r[2] + r[3]; if (S < 1e-12) return [0, 0, 0, 0, 0]; return [-r[0] / S, (r[0] - r[1]) / S, (r[1] - r[2]) / S, (r[2] - r[3]) / S, r[3] / S]; }
  for (var it = 0; it < N && h > 0; it++){
    var k1 = f(y), y2 = y.map(function(v, i){ return v + h / 2 * k1[i]; }), k2 = f(y2), y3 = y.map(function(v, i){ return v + h / 2 * k2[i]; }), k3 = f(y3), y4 = y.map(function(v, i){ return v + h * k3[i]; }), k4 = f(y4);
    y = y.map(function(v, i){ return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
  }
  return y.map(function(v){ return Math.max(0, v); }).concat([y0[5] - xiEnd]);
}
function paODE(A0, M0){ return paODEv([A0, 0, 0, 0, 0, M0]); }
/* une molécule dessinée en petit relief : n méthyles sur l'azote (n = 4 : ammonium) ou CH₃I (n = −1) */
function paGlyph(ctx, x, y, s, n, rot, al){
  ctx.save(); ctx.globalAlpha = al == null ? 1 : al;
  if (n === -1){
    var dx = Math.cos(rot) * s * 0.95, dy = Math.sin(rot) * s * 0.5;
    ball(ctx, x - dx * 0.6, y - dy * 0.6, s * 0.55, "#4a5568");
    ball(ctx, x + dx * 0.55, y + dy * 0.55, s * 0.95, "#7b3fa0");
    ctx.restore(); return;
  }
  if (n === -2){ ball(ctx, x, y, s * 0.8, "#9b62bf"); ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.round(s * 1.1) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("−", x, y + 0.5); ctx.restore(); return; }
  /* quatre directions d'un tétraèdre vu de biais (la 4e vers l'arrière = doublet si n < 4) */
  var subs = [];
  for (var q = 0; q < 3; q++){ var an = rot + q * 2 * PI / 3; subs.push({x:Math.cos(an) * s * 1.05, y:Math.sin(an) * s * 0.55 + s * 0.32, z:Math.sin(an)}); }
  subs.push({x:0, y:-s * 1.05, z:0.5});
  var order = subs.map(function(p, i){ return [p, i]; }).sort(function(a, b){ return a[0].z - b[0].z; });
  var drawSub = function(p, i){ var isMe = i < n || (n === 4); if (i === 3 && n < 4) return; ball(ctx, x + p.x, y + p.y, isMe ? s * 0.55 : s * 0.33, isMe ? "#4a5568" : "#e8edf3"); };
  order.forEach(function(o){ if (o[0].z < 0) drawSub(o[0], o[1]); });
  ball(ctx, x, y, s * 0.62, "#2f5fd0");
  order.forEach(function(o){ if (o[0].z >= 0) drawSub(o[0], o[1]); });
  if (n === 4){ ctx.fillStyle = "#fff"; ctx.font = "800 " + Math.round(s * 0.9) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("+", x, y + 0.5); }
  ctx.restore();
}

/* <v8 org-polyalkylation-amines> */
(function(){
var D = SFA.LX8;
/* refonte vague 11 (01/01/2027), style « maquette » : un réacteur en verre sur son agitateur, les molécules dedans, la couleur de l'azote dit combien de méthyles il porte ; le tirage est fixé d'avance, tout l'état vient de l'avancement u */
var Q = D.Q, H = 620, GN = "#56718d", PC2 = ["#a7bacd", "#159a5b", "#e08a1e", "#cf3b2e", "#c93a92", "#6a3aa8"];
function hasard(s){ s = s * 7919 % 2147483647 + 1; return function(){ s = s * 16807 % 2147483647; return s / 2147483647; }; }
/* molécules : place au repos dans le réacteur (elles tournent ensuite toutes ensemble, avec le liquide), bien réparties */
function placer(P, types, r){ types.forEach(function(n){ var best = null, bd = -1, i, j; for (i = 0; i < 14; i++){ var ro = Math.sqrt(r()) * 0.69, th = r() * 2 * PI, q = {x:ro * Math.cos(th), y:ro * Math.sin(th), h:0.16 + 0.86 * r()}, d = 9; for (j = 0; j < P.length; j++) d = Math.min(d, Math.hypot(P[j].x - q.x, P[j].y - q.y, P[j].h - q.h)); if (d > bd){ bd = d; best = q; } } best.n0 = n; best.ph = r() * 6.28; best.w = 0.5 + r(); P.push(best); }); return P; }
/* tirage réaction par réaction (méthode de Gillespie) ; chaque réaction prend le CH₃I le plus proche ; u = avancement de 0 à 1 */
function tirage(P, r){ var ty = P.map(function(p){ return p.n0; }), ev = [], t = 0, g; for (g = 0; g < 999; g++){ var cn = [0, 0, 0, 0], m = 0; ty.forEach(function(n){ if (n >= 0 && n < 4) cn[n]++; else if (n === -1) m++; }); var ra = cn.map(function(v, n){ return PA_K[n] * v * m; }), tot = ra[0] + ra[1] + ra[2] + ra[3]; if (tot <= 0) break; t += -Math.log(1 - r()) / tot;
    var z = r() * tot, n = 0; while (n < 3 && z > ra[n]){ z -= ra[n]; n++; } var c = Math.floor(r() * cn[n]), a = -1, i, b = -1, bd = 9; for (i = 0; i < ty.length; i++) if (ty[i] === n && c-- === 0){ a = i; break; } for (i = 0; i < ty.length; i++) if (ty[i] === -1){ var d = Math.hypot(P[i].x - P[a].x, P[i].y - P[a].y, P[i].h - P[a].h); if (d < bd){ bd = d; b = i; } } ty[a] = n + 1; ty[b] = -2; ev.push({t:t, a:a, m:b, n:n + 1}); }
  /* la première réaction a lieu seule, le temps de la regarder ; les autres suivent */
  ev.forEach(function(e, i){ e.u = i ? 0.21 + 0.77 * Math.pow(e.t / t, 0.62) : 0.07; }); return ev; }
function compte(ty){ var c = [0, 0, 0, 0, 0, 0]; ty.forEach(function(n){ if (n >= 0) c[n]++; else if (n === -1) c[5]++; }); return c; }
function etatP(R, u){ var ty = R.P.map(function(p){ return p.n0; }); R.ev.forEach(function(e){ if (e.u <= u){ ty[e.a] = e.n; ty[e.m] = -2; } }); return ty; }
/* 60 molécules (77 quand NH₃ est en grand excès, pour garder quelques CH₃I) */
function depart(ratio){ var T = ratio >= 4 ? 77 : 60, m = Math.round(T / (1 + ratio)); return {A:T - m, M:m}; }
function nouveau(ratio, graine){ var I0 = depart(ratio), r = hasard(graine), t = [], i, n = Math.max(I0.A, I0.M); for (i = 0; i < n; i++){ if (i < I0.A) t.push(0); if (i < I0.M) t.push(-1); } var P = placer([], t, r); return {P:P, ev:tirage(P, r), A0:I0.A, M0:I0.M, plus:0, ode:paODE(I0.A, I0.M)}; }
var GRAINES = {"1":24, "10":33};   /* tirages proches de la moyenne du modèle, pour la démo */
SFA.sim({
  id:"org-polyalkylation-amines", ch:"L18", tag:"Amines",
  titre:"NH₃ + halogénoalcane : on ne s'arrête pas à l'amine primaire",
  resume:"Un réacteur d'ammoniac et d'iodométhane : à chaque collision réussie, un azote attaque CH₃I (SN2) et gagne un méthyle. Mais l'amine formée est elle-même nucléophile, et même plus que NH₃ : elle réagit à son tour. Les barres montrent en direct le mélange d'amines primaire, secondaire, tertiaire et d'ammonium quaternaire selon le rapport NH₃/CH₃I.",
  but:"Règle le rapport NH₃/CH₃I et regarde les méthyles passer un à un sur les azotes : la couleur de l'azote dit combien il en porte. Les barres pleines comptent les molécules du réacteur, les traits pointillés donnent la fin prévue par le modèle. Touche le réacteur pour ajouter 5 CH₃I, glisse pour tourner la maquette. Cherche le rapport qui donne surtout l'amine primaire.",
  aRetenir:"L'ammoniac attaque l'iodométhane par SN2 : NH₃ + CH₃I → CH₃NH₃⁺ I⁻, puis une base reprend H⁺ et libère CH₃NH₂. Mais l'azote de l'amine primaire porte encore un doublet, et le méthyle donneur le rend plus nucléophile que NH₃ : CH₃NH₂ réagit à son tour, puis (CH₃)₂NH, (CH₃)₃N, jusqu'à l'ion ammonium quaternaire (CH₃)₄N⁺, qui n'a plus de doublet. On obtient un mélange. Avec un grand excès de NH₃, chaque CH₃I a beaucoup plus de chances de rencontrer NH₃ que l'amine déjà formée : on obtient surtout l'amine primaire. Avec un excès de CH₃I, on va jusqu'au sel quaternaire. Pour préparer proprement une amine primaire, on préfère d'autres voies (réduction d'un nitrile ou d'un amide, amination réductrice).",
  piege:"« Une mole de NH₃ pour une mole de CH₃I » ne donne pas une mole d'amine primaire : à 1 pour 1, une bonne part du CH₃I est consommée par les amines déjà méthylées. Et le dernier produit n'est pas une amine : (CH₃)₄N⁺ I⁻ est un sel, sans doublet libre, qui ne réagit plus. Les constantes de vitesse relatives (1 ; 2 ; 2,5 ; 1) sont celles d'un modèle ; une base (par exemple K₂CO₃) est supposée reprendre chaque H⁺ formé.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.8, orb = Q.orbite(c), mem = {}, SP = {}, G = {}, g0 = 3, st = {T:0, u:0, fin:0, cle:""}, R = null;
    var kR = k.slider("Rapport NH₃ / CH₃I au départ", 0.25, 10, 0.25, 1, "", function(){ demo.stop(); relance(); });
    k.button("Recommencer", function(){ demo.stop(); relance(); }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); });
    var kSp = k.seg("Vitesse", [["1", "normale"], ["4", "× 4"]], "1"), kM = k.toggle("Montrer la fin prévue par le modèle", true), kAuto = k.toggle("Recommencer seul à la fin", true);
    var ro = k.readouts(["Au départ", "CH₃I restant", "Amine primaire (CH₃NH₂)", "Amine primaire en fin de réaction (modèle)", "Ions (CH₃)₄N⁺", "Rendement en CH₃NH₂ (sur CH₃I)"]), nt = D.note(k);
    function charge(ratio, graine){ var cle = ratio + "|" + graine; if (st.cle !== cle){ st.cle = cle; R = nouveau(ratio, graine); } }
    function relance(){ charge(+kR.value, GRAINES[kR.value] && g0 === 3 ? GRAINES[kR.value] : g0); g0++; st.u = 0; st.fin = 0; }
    function suite(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ var b = t >= 14.6, ra = b ? 10 : 1; if (+kR.value !== ra) kR.set(ra); charge(ra, GRAINES[ra]); st.u = b ? suite(t, [[14.6, 0], [18.8, 1]]) : suite(t, [[0, 0], [3.2, 0.01], [4.5, 0.07], [5.4, 0.145], [10.2, 1]]); st.D = b ? 4.2 : 10.2; }
    var TI = [[0, "NH₃ + CH₃I : une seule amine ?"], [3.2, [["Un CH₃ passe sur l'azote", 0]]], [6, [["L'amine formée "], ["réagit encore", "#a85a00"]]], [10.4, [["À parts égales : "], ["un mélange", "#c8372d"]], "7 amines à un seul CH₃ pour 30 CH₃I"], [14.6, [["Et avec "], ["10 NH₃ pour 1 CH₃I", GN], [" ?"]]], [19, [["5 amines sur 6 : "], ["un seul CH₃", "#0f7a5c"]]], [23.6, [["Presque, avec "], ["un excès de NH₃", "#0f7a5c"]], ["CH₃I rencontre NH₃ bien avant l'amine formée", "CH₃I rencontre surtout NH₃"]]];
    /* ---- gestes : glisser tourne, toucher le réacteur ajoute 5 CH₃I ---- */
    c.pointer(function(type, q){ var p = V.pt(q), dans = G.r && p.x > G.r[0] && p.x < G.r[2] && p.y > G.r[1] && p.y < G.r[3]; if (type === "down"){ st.p0 = dans ? p : null; } if (type === "drag" && st.p0 && Math.hypot(p.x - st.p0.x, p.y - st.p0.y) > 6) st.p0 = null; if (type === "up" && st.p0){ st.p0 = null; ajoute(); }
      if (orb.geste(type, p, p.y > 404)) return; if (type === "move") c.cv.style.cursor = dans ? "pointer" : p.y < 404 ? "grab" : "default"; });
    function ajoute(){ demo.stop(); var r = hasard(97 + g0++), ty = etatP(R, st.u), N = R.P.map(function(p, i){ return {x:p.x, y:p.y, h:p.h, ph:p.ph, w:p.w, n0:ty[i]}; }); placer(N, [-1, -1, -1, -1, -1], r); var cn = compte(N.map(function(p){ return p.n0; })); R = {P:N, ev:tirage(N, r), A0:R.A0, M0:R.M0, plus:R.plus + 5, ode:paODEv(cn)}; st.cle = "ajout" + g0; st.u = 0; st.fin = 0; }
    /* billes préparées une fois par couleur et par taille */
    function bille(ctx, x, y, r, col){ var z = Math.max(1, ctx.getTransform().a), key = col + "|" + r.toFixed(1) + "|" + z.toFixed(2), m = SP[key]; if (!m){ m = SP[key] = document.createElement("canvas"); var w = Math.ceil((r + 1.5) * 2 * z); m.width = m.height = w; var g = m.getContext("2d"); g._raw = true; g.scale(z, z); var o = w / z / 2; g.beginPath(); g.arc(o, o, r, 0, 6.2832); g.fillStyle = D.shade(col, -0.3); g.fill(); g.save(); g.clip(); g.fillStyle = col; g.beginPath(); g.arc(o - r * 0.2, o - r * 0.24, r * 0.98, 0, 6.2832); g.fill(); g.fillStyle = D.shade(col, 0.42); g.beginPath(); g.arc(o - r * 0.34, o - r * 0.42, r * 0.45, 0, 6.2832); g.fill(); g.restore(); m.o = o; m.z = z; } ctx.drawImage(m, x - m.o, y - m.o, m.width / m.z, m.height / m.z); }
    /* une molécule : n méthyles sur l'azote, −1 = CH₃I, −2 = I⁻ ; (x, y) écran, s taille */
    function mol(ctx, x, y, s, n, rot, sansMe){ if (n === -2) return; /* I⁻ formé : pas dessiné */ if (n === -1){ var dx = Math.cos(rot) * s, dy = Math.sin(rot) * s * 0.6, av = dy > 0; if (!sansMe && !av) bille(ctx, x + dx, y + dy, s * 0.62, "#46546a"); bille(ctx, x - dx * 0.25, y - dy * 0.25, s * 0.98, PC2[5]); if (!sansMe && av) bille(ctx, x + dx, y + dy, s * 0.62, "#46546a"); return; }
      var L = [], i; for (i = 0; i < 3; i++){ var a = rot + i * 2.0944; L.push([Math.cos(a) * s * 1.12, Math.sin(a) * s * 0.6 + s * 0.38, Math.sin(a), i]); } if (n === 4) L.push([0, -s * 1.15, -0.1, 3]); L.sort(function(p, q){ return p[2] - q[2]; }); L.forEach(function(z){ if (z[2] < 0) bille(ctx, x + z[0], y + z[1], s * (z[3] < n ? 0.62 : 0.36), z[3] < n ? "#46546a" : "#f4f7fb"); }); bille(ctx, x, y, s * 0.86, PC2[n]); L.forEach(function(z){ if (z[2] >= 0) bille(ctx, x + z[0], y + z[1], s * (z[3] < n ? 0.62 : 0.36), z[3] < n ? "#46546a" : "#f4f7fb"); }); }
    /* ---- dessin ---- */
    var C0 = 0.16, RV = 0.84, HV = 1.28, COIN = 1.0;
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, dk = D.dk(ctx), mob = W < 420, h = D.titre(t, TI), u = st.u, ty = etatP(R, u), cn = compte(ty), fini = u >= 0.985, Mt = R.M0 + R.plus, rdt = cn[1] / Mt * 100, form = cn[1] + cn[2] + cn[3] + cn[4];
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], t < 1 ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (!fini) Q.head(ctx, W, [["Les azotes gagnent "], ["des CH₃", "#a85a00"]], [cn[5] + " CH₃I encore à réagir, " + cn[1] + " amines primaires", cn[5] + " CH₃I encore à réagir"]); else if (cn[4] > form / 2) Q.head(ctx, W, [["Tout finit en "], ["sel quaternaire", "#a82874"]], [cn[4] + " ions (CH₃)₄N⁺ pour " + Mt + " CH₃I"]); else Q.head(ctx, W, [["Amine primaire : "], [F(rdt, 0) + " % du CH₃I", rdt >= 50 ? "#0f7a5c" : "#c8372d"]], [cn[1] + " CH₃NH₂ pour " + Mt + " CH₃I au départ", cn[1] + " CH₃NH₂ pour " + Mt + " CH₃I"]);
      var SS = Math.min((W - 14) / 3.64, 100), co = [-COIN, COIN], PT = []; co.forEach(function(a){ co.forEach(function(b){ PT.push([a, b, -0.2]); PT.push([a * 0.6, b * 0.6, C0 + HV + 0.24]); }); });
      var Y = Q.cadre(SS, W / 2, 284, dk, orb, PT, W, 78, 402), sc = Y.S, om = st.T * 0.22, co2 = Math.cos(om), si2 = Math.sin(om);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "r" + sc.toFixed(2), function(x){ Y.socle(x, -COIN, COIN, -COIN, COIN, {sol:"carrelage", ep:0.14}); });
        function reacteur(){ Y.ombre(ctx, 0, 0, 0.80, 0.25); Y.cyl(ctx, 0, 0, 0, 0.93, C0, dk ? "#50658a" : "#c9d3df", {haut:dk ? "#3a4d6e" : "#e9eef4"}); var v0 = Y.orb ? -Y.orb.a : 0, kx = 0.93 * Math.cos(PI / 4 + v0), ky = 0.93 * Math.sin(PI / 4 + v0), kn = Y.I(kx, ky, C0 * 0.5); D.disc(ctx, kn[0], kn[1], sc * 0.055, dk ? "#22324c" : "#3f4f66"); D.line(ctx, [[kn[0], kn[1]], [kn[0] + sc * 0.03, kn[1] - sc * 0.035]], "#ffffff", 1.8);
          Y.verre(ctx, 0, 0, C0, RV, HV, 1.14, dk ? "#33517c" : "#bcdcf4", function(){ var a = st.T * 7; Y.tige(ctx, [0.2 * Math.cos(a), 0.2 * Math.sin(a), C0 + 0.05], [-0.2 * Math.cos(a), -0.2 * Math.sin(a), C0 + 0.05], 0.07, "#f4f7fb");
            /* arrivée de NH₃ : bulles */
            var L = [], i; for (i = 0; i < 6; i++) (function(i){ var z = (st.T * 0.55 + i / 6) % 1; L.push([-0.50, 0.50, 0.2 + z * 0.9, function(p){ D.disc(ctx, p[0] + 3 * Math.sin(st.T * 5 + i * 2), p[1], sc * (0.018 + 0.012 * z), dk ? "rgba(190,215,245,.6)" : "rgba(255,255,255,.9)"); }]); })(i);
            var ps = R.P.map(function(p){ return [p.x * co2 - p.y * si2, p.x * si2 + p.y * co2, C0 + p.h + 0.025 * Math.sin(st.T * 1.5 * p.w + p.ph)]; }), vol = {}; R.ev.forEach(function(e){ var ag = (e.u - u) * st.D; if (ag > 0 && ag < 0.6) vol[e.m] = [e, 1 - ag / 0.6]; });
            var e0 = R.ev[0], seul = e0 && !R.plus && u < 0.15 && u > 0.008 ? D.u(u, 0.008, 0.02) * (1 - D.u(u, 0.13, 0.15)) : 0; if (seul > 0) [e0.a, e0.m].forEach(function(j, i){ if (i && u >= e0.u) return; L.push([ps[j][0], ps[j][1], ps[j][2], function(q){ ctx.save(); ctx.globalAlpha *= seul; ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(q[0], q[1], sc * 0.20, 0, 6.2832); ctx.stroke(); ctx.restore(); }, 9]); });
            R.P.forEach(function(p, j){ if (ty[j] === -2) return; L.push([ps[j][0], ps[j][1], ps[j][2], function(q){ mol(ctx, q[0], q[1], sc * 0.108, ty[j], p.ph + st.T * 0.9 * p.w, !!vol[j]); }, seul > 0 && (j === e0.a || j === e0.m) ? 8 : 0]); });
            R.ev.forEach(function(e){ var ag = (u - e.u) * st.D; if (ag >= 0 && ag < 0.7 && u < 1){ var p = ps[e.a]; L.push([p[0], p[1], p[2] + 0.001, function(q){ ctx.save(); ctx.globalAlpha *= 1 - ag / 0.7; ctx.strokeStyle = dk ? D.shade(PC2[e.n], 0.3) : PC2[e.n]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q[0], q[1], sc * (0.20 + 0.18 * ag), 0, 6.2832); ctx.stroke(); ctx.restore(); }, seul > 0 ? 9 : 0]); } });
            Object.keys(vol).forEach(function(j){ var e = vol[j][0], w = D.ease(vol[j][1]), p = ps[e.m], q0 = ps[e.a]; L.push([D.lerp(p[0], q0[0], w), D.lerp(p[1], q0[1], w), D.lerp(p[2], q0[2], w) + 0.1 * Math.sin(PI * w), function(q){ bille(ctx, q[0], q[1], sc * 0.068, "#46546a"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(q[0], q[1], sc * 0.078, 0, 6.2832); ctx.stroke(); }, 9]); });
            L.map(function(z){ return [Y.prof(z[0], z[1]) * 0.816 + z[2] * sc * 0.707 + (z[4] || 0) * 1e4, z]; }).sort(function(p, q){ return p[0] - q[0]; }).forEach(function(z){ z[1][3](Y.I(z[1][0], z[1][1], z[1][2])); }); });
          /* tube d'arrivée de NH₃ et goutte de CH₃I */
          Y.tige(ctx, [-0.50, 0.50, 0.34], [-0.50, 0.50, C0 + HV + 0.12], 0.035, dk ? "#9db7d3" : "#8fa5bd"); }
        function tuyau(A, B, col){ var P = [], i, z; for (i = 0; i <= 18; i++){ z = i / 18; P.push(Y.I(D.lerp(A[0], B[0], z), D.lerp(A[1], B[1], z), D.lerp(A[2], B[2], z) + 0.30 * Math.sin(PI * z))); } D.line(ctx, P, D.shade(col, -0.25), sc * 0.05); D.line(ctx, P, D.shade(col, 0.2), sc * 0.022); }
        Y.trie(ctx, [[0, 0, reacteur], [-0.84, 0.84, function(){ Y.ombre(ctx, -0.84, 0.84, 0.15, 0.25); Y.cyl(ctx, -0.84, 0.84, 0, 0.145, 0.62, dk ? "#5d7896" : "#8ea6c0"); Y.cyl(ctx, -0.84, 0.84, 0.62, 0.10, 0.06, dk ? "#5d7896" : "#8ea6c0"); Y.cyl(ctx, -0.84, 0.84, 0.68, 0.045, 0.08, "#c9a13b"); tuyau([-0.84, 0.84, 0.76], [-0.50, 0.50, C0 + HV + 0.12], dk ? "#9db7d3" : "#8fa5bd"); }], [0.84, -0.84, function(){ Y.ombre(ctx, 0.84, -0.84, 0.15, 0.25); Y.cyl(ctx, 0.84, -0.84, 0, 0.15, 0.34, dk ? "#7d4b22" : "#a5622c"); Y.cyl(ctx, 0.84, -0.84, 0.34, 0.07, 0.07, dk ? "#7d4b22" : "#a5622c"); Y.cyl(ctx, 0.84, -0.84, 0.41, 0.085, 0.07, "#2b3648"); }]]); });
      var tl = Y.I(-RV, RV, C0), gx = RV * Y.rx; G.r = [W / 2 - gx, Y.I(0, 0, C0 + HV)[1] - RV * Y.ry, W / 2 + gx, Y.I(0, 0, C0)[1] + RV * Y.ry]; var gc = Y.I(0, 0, 0)[0]; G.r[0] = gc - gx; G.r[2] = gc + gx;
      var b1 = Y.I(-0.84, 0.84, 0.3), b2 = Y.I(0.84, -0.84, 0.48); Q.tag(ctx, b1[0] + 2, b1[1] + sc * 0.58, [["NH₃", GN, 15]], b1[0], b1[1] + sc * 0.28, W); Q.tag(ctx, b2[0], b2[1] - 26, [["CH₃I", "#5b2c86", 15]], b2[0], b2[1] - 6, W);
      if (!SFA.studio){ orb.conseil(ctx, 90, 390, st.T); if (!on) D.raw(ctx, function(){ var s = "touche : +5 CH₃I", w = D.tw(ctx, s, 12.5, 800) + 20; D.rr(ctx, W - 12 - w, 378, w, 24, 12); ctx.fillStyle = dk ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; ctx.fill(); D.T(ctx, s, W - 12 - w / 2, 390.5, {s:12.5, w:800, c:dk ? "#cfe0f6" : "#5b2c86"}); }); }
      /* ---- carte : barres horizontales ---- */
      var x0 = 12, y0 = 408, NM = ["NH_{3}", "CH_{3}NH_{2}", "(CH_{3})_{2}NH", "(CH_{3})_{3}N", "(CH_{3})_{4}N^{+}", "CH_{3}I"], CL2 = ["", ["un seul CH_{3} (primaire)", "un seul CH_{3}"], ["deux CH_{3} (secondaire)", "deux CH_{3}"], ["trois CH_{3} (tertiaire)", "trois CH_{3}"], ["quatre CH_{3} (sel)", "quatre CH_{3}"], ""], xb = x0 + (mob ? 104 : 112), vmax = Math.max(R.A0, R.M0 + R.plus), lb = W - 12 - 46 - xb, mo = kM.value && (!on || fini); Q.carte(ctx, x0, y0, W - 24, 202); D.T(ctx, "molécules dans le réacteur", x0 + 14, y0 + 17, {s:14, w:800, a:"left"}); if (mo) D.T(ctx, mob ? "┆ fin prévue" : "┆ fin prévue par le modèle", W - 26, y0 + 17, {s:13, w:700, a:"right", c:D.MUT});
      NM.forEach(function(nm, i){ var y = y0 + 45 + i * 27.5, v = cn[i], w = lb * v / vmax, co3 = dk ? D.shade(PC2[i], 0.28) : PC2[i]; D.raw(ctx, function(){ mol(ctx, x0 + 22, y - 1, 7, i === 5 ? -1 : i, 0.5); D.rr(ctx, xb, y - 9, lb, 18, 5); ctx.fillStyle = dk ? "rgba(130,160,210,.10)" : "rgba(19,35,58,.05)"; ctx.fill(); if (v > 0){ D.rr(ctx, xb, y - 9, Math.max(5, w), 18, 5); ctx.fillStyle = co3; ctx.fill(); } }); D.T(ctx, nm, x0 + 36, y, {s:mob ? 13 : 14, w:800, a:"left"});
        var xn = xb + Math.max(w, 2, mo && R.ode[i] > 0.3 ? lb * R.ode[i] / vmax : 0) + 9; D.T(ctx, String(v), xn, y + 0.5, {s:15.5, w:800, a:"left"}); var cl = CL2[i] && CL2[i].filter(function(z){ return xn + 30 + D.tw(ctx, z, 13, 700) < W - 22; })[0]; if (cl) D.T(ctx, cl, xn + D.tw(ctx, String(v), 15.5, 800) + 7, y + 0.5, {s:13, w:700, a:"left", c:D.MUT});
        if (mo && R.ode[i] > 0.3){ var xf = xb + lb * R.ode[i] / vmax; D.line(ctx, [[xf, y - 12], [xf, y + 12]], D.INK, 1.8, [3, 2.5]); } });
      V.end();
      /* ---- cases ---- */
      ro.set(0, R.A0 + " NH₃ / " + R.M0 + " CH₃I"); ro.set(1, cn[5] + (cn[5] === 0 ? " (fini)" : "")); ro.set(2, String(cn[1])); ro.set(3, !on || fini ? "≈ " + F(R.ode[1], 1) + " molécules" : "?"); ro.set(4, String(cn[4])); ro.set(5, F(rdt, 0) + " %");
      var R0 = +kR.value, msg = "Rapport NH₃/CH₃I = " + F(R0, 2) + " (" + R.A0 + " NH₃ pour " + R.M0 + " CH₃I). ";
      if (on && !fini) msg += "L'azote attaque CH₃I par SN2 : il gagne un méthyle, et I⁻ s'en va."; else if (R0 >= 6) msg += "Grand excès d'ammoniac : chaque CH₃I rencontre surtout NH₃, l'amine primaire domine nettement."; else if (R0 >= 1.5) msg += "Excès de NH₃ modéré : l'amine primaire est le premier produit, mais une part continue vers la secondaire et au-delà."; else if (R0 >= 0.4) msg += "Proportions voisines : les amines formées, plus nucléophiles que NH₃, captent une bonne part du CH₃I. On obtient un vrai mélange."; else msg += "Excès de CH₃I : la méthylation continue jusqu'au sel d'ammonium quaternaire (CH₃)₄N⁺ I⁻.";
      if (R.plus) msg += " Tu as ajouté " + R.plus + " CH₃I ; le modèle repart des quantités présentes au moment de l'ajout.";
      nt(msg + " <i>Modèle : vitesse = k·[amine]·[CH₃I], k relatifs 1 ; 2 ; 2,5 ; 1 (NH₃, I, II, III) ; tirage au hasard, réaction par réaction. La couleur de l'azote n'est qu'un code : elle compte ses méthyles. Les ions I⁻ formés ne sont pas dessinés.</i>", "ok"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.D = 16 / +kSp.value; if (st.u < 1) st.u = Math.min(1, st.u + dt / st.D); else { st.fin += dt; if (st.fin > 6 && kAuto.value && !R.plus) relance(); } } render(); }).play();
  }
});
})();
/* </v8 org-polyalkylation-amines> */

/* ====================================================================== */
/* 5. Chimiosélectivité : NaBH₄ ou LiAlH₄ sur le 4-oxopentanoate d'éthyle   */
/* ====================================================================== */
var CR_RED = {
  nabh4:{n:"NaBH₄", lab:"NaBH₄", sub:"dans l'éthanol", el:{Na:1, B:1, H:4}, nH:1, prod:"4-hydroxypentanoate d'éthyle", pel:{C:7, H:14, O:3}, side:null},
  lialh4:{n:"LiAlH₄", lab:"LiAlH₄", sub:"éther anhydre", el:{Li:1, Al:1, H:4}, nH:3, prod:"pentane-1,4-diol", pel:{C:5, H:12, O:2}, side:{n:"éthanol", el:{C:2, H:6, O:1}}}
};
var CR_SUB = {C:7, H:12, O:3};
/* squelette fixe : C5 (méthyle), C4 (cétone), C3, C2, C1 (ester), O (ester), Cα, Cβ — zigzag dans le plan xy */
var CR_BASE = (function(){
  var P = [], i;
  for (i = 0; i < 8; i++) P.push([i * 1.27 - 4.45, (i % 2 ? 0.74 : 0) - 0.37, 0]);
  return P;
})();
/* rotation minimale qui envoie a sur b (vecteurs unitaires) */
function crAlign(a, b, v){ var ax = cross(a, b), s = len(ax), cth = clamp(dot(a, b), -1, 1); if (s < 1e-6) return v; return rotAx(v, ax, Math.atan2(s, cth)); }
var CR_PH = {
  nabh4:{k:[0.06, 0.28], kp:[0.62, 0.78], e1:null},
  lialh4:{k:[0.05, 0.22], e1:[0.25, 0.4], e2:[0.42, 0.54], e3:[0.56, 0.68], kp:[0.72, 0.86]}
};
function crGeom(red, s){
  var P = CR_BASE, ph = CR_PH[red], atoms = [], bonds = [], info = {}, Z = [0, 0, 1];
  function A(el, p, o){ atoms.push(At(el, p, o)); return atoms.length - 1; }
  var k1 = ease(seg01(s, ph.k[0], ph.k[1])), pp = ease(seg01(s, ph.kp[0], ph.kp[1]));
  var e1 = ph.e1 ? ease(seg01(s, ph.e1[0], ph.e1[1])) : 0, e2 = ph.e2 ? ease(seg01(s, ph.e2[0], ph.e2[1])) : 0, e3 = ph.e3 ? ease(seg01(s, ph.e3[0], ph.e3[1])) : 0;
  var iC = [0, 1, 2, 3, 4].map(function(j){ return A("C", P[j]); });   /* C5, C4, C3, C2, C1 */
  bonds.push({a:iC[0], b:iC[1], o:1}); bonds.push({a:iC[1], b:iC[2], o:1}); bonds.push({a:iC[2], b:iC[3], o:1}); bonds.push({a:iC[3], b:iC[4], o:1});
  function u(a, b){ return nrm(sub(P[b], P[a])); }
  /* H des carbones sp³ fixes (C5, C3, C2) */
  tetra3(u(0, 1), Z, 0.5).forEach(function(d){ bonds.push({a:iC[0], b:A("H", add(P[0], mul(d, 1.09))), o:1}); });
  [2, 3].forEach(function(j){ sp3pair(u(j, j - 1), u(j, j + 1), Z).forEach(function(d){ bonds.push({a:iC[j], b:A("H", add(P[j], mul(d, 1.09))), o:1}); }); });
  /* ---- C4 : cétone → alcool secondaire ---- */
  var u5 = u(1, 0), u3 = u(1, 2), bis = nrm(mul(add(u5, u3), -1)), pr4 = sp3pair(u5, u3, Z), dHk = pr4[0], dOk = slerpD(bis, pr4[1], k1);
  var pOk = add(P[1], mul(dOk, lerp(1.22, 1.43, k1)));
  var iOk = A("O", pOk, {lab:"O"});
  bonds.push({a:iC[1], b:iOk, o:k1 < 0.5 ? 2 : 1});
  var hkFar = add(P[1], mul(dHk, 4.2)), hkPos = lerp3(hkFar, add(P[1], mul(dHk, 1.09)), k1);
  var iHk = A("H", hkPos, {alpha:s > ph.k[0] - 0.04 ? 1 : 0, glow:k1 > 0 && k1 < 0.98 ? "rgba(42,111,219,.55)" : null});
  bonds.push({a:iC[1], b:iHk, o:1, alpha:k1, dash:k1 < 0.98});
  if (k1 > 0.02 && k1 < 0.6){ atoms[iHk].badge = "−"; atoms[iHk].badgeCol = "#1d4fae"; atoms[iHk].badgeA = 1 - k1 / 0.6; }
  if (k1 > 0.5 && pp < 0.5){ atoms[iOk].badge = "−"; atoms[iOk].badgeCol = "#c0392b"; }
  var dOHk = nrm(rotAx(dOk, cross(dOk, Z), 1.2));
  var hOk = A("H", lerp3(add(pOk, mul(dOHk, 3.5)), add(pOk, mul(dOHk, 0.96)), pp), {alpha:pp > 0.01 ? 1 : 0, glow:pp > 0.02 && pp < 0.98 ? "rgba(214,57,47,.4)" : null});
  bonds.push({a:iOk, b:hOk, o:1, alpha:pp, dash:pp < 0.98});
  /* ---- C1 : ester (→ aldéhyde → alcool primaire avec LiAlH₄) ---- */
  var dC2b = u(4, 3), dOeb = u(4, 5), dOcb = nrm(mul(add(dC2b, dOeb), -1));
  var D = {C2:dC2b, Oc:dOcb, Oe:dOeb, Ha:Z, Hb:mul(Z, -1)};
  var tet1 = function(d, e){ return nrm(add(mul(d, lerp(1, Math.sqrt(8) / 3, e)), mul(Z, -e / 3))); };
  ["C2", "Oc", "Oe"].forEach(function(kk){ D[kk] = tet1(D[kk], e1); });
  var uL = tet1(dOeb, 1);
  if (e2 > 0) ["C2", "Oc", "Ha"].forEach(function(kk){ var d = kk === "Ha" ? Z : D[kk], pj = nrm(sub(d, mul(uL, dot(d, uL)))); D[kk] = nrm(lerp3(d, pj, e2)); });
  var Hb0 = mul(uL, -1);
  if (e3 > 0) ["C2", "Oc", "Ha"].forEach(function(kk){ D[kk] = nrm(add(mul(D[kk], lerp(1, Math.sqrt(8) / 3, e3)), mul(uL, e3 / 3))); });
  /* on garde C1–C2 fixe : tout le reste tourne pour que D.C2 revienne sur la direction de départ */
  var fix = function(d){ return crAlign(D.C2, dC2b, d); };
  var dOc = fix(D.Oc), dOe = e2 > 0 ? fix(uL) : fix(D.Oe), dHa = fix(D.Ha), dHb = fix(Hb0);
  var lOc = e3 > 0 ? lerp(1.22, 1.43, e3) : e2 > 0 ? lerp(1.40, 1.21, e2) : lerp(1.21, 1.40, e1);
  var pOc = add(P[4], mul(dOc, lOc)), iOc = A("O", pOc, {lab:"O"});
  var oC = (e1 < 0.5) ? 2 : (e2 > 0.5 && e3 < 0.5) ? 2 : 1;
  bonds.push({a:iC[4], b:iOc, o:oC});
  if ((e1 > 0.5 && e2 < 0.5) || (e3 > 0.5 && pp < 0.5)){ atoms[iOc].badge = "−"; atoms[iOc].badgeCol = "#c0392b"; }
  /* groupe éthoxy (rigide), qui part avec LiAlH₄ */
  var lv = 2.0 * e2, pOe = add(P[4], mul(dOe, 1.34 + lv)), rotE = function(p){ return add(add(P[4], crAlign(dOeb, dOe, sub(p, P[4]))), mul(dOe, lv)); };
  var iOe = A("O", pOe, {lab:"O"}), iCa = A("C", rotE(P[6])), iCb = A("C", rotE(P[7]));
  bonds.push({a:iC[4], b:iOe, o:1, alpha:1 - e2, dash:e2 > 0.05}); bonds.push({a:iOe, b:iCa, o:1}); bonds.push({a:iCa, b:iCb, o:1});
  sp3pair(u(6, 5), u(6, 7), Z).forEach(function(d){ bonds.push({a:iCa, b:A("H", rotE(add(P[6], mul(d, 1.09)))), o:1}); });
  tetra3(u(7, 6), Z, 0.3).forEach(function(d){ bonds.push({a:iCb, b:A("H", rotE(add(P[7], mul(d, 1.09)))), o:1}); });
  if (e2 > 0.4 && pp < 0.5){ atoms[iOe].badge = "−"; atoms[iOe].badgeCol = "#c0392b"; }
  /* hydrures sur C1 */
  var iHa = -1, iHb = -1;
  if (ph.e1){
    iHa = A("H", lerp3(add(P[4], mul(dHa, 4.2)), add(P[4], mul(dHa, 1.10)), e1), {alpha:s > ph.e1[0] - 0.04 ? 1 : 0, glow:e1 > 0 && e1 < 0.98 ? "rgba(42,111,219,.55)" : null});
    bonds.push({a:iC[4], b:iHa, o:1, alpha:e1, dash:e1 < 0.98});
    iHb = A("H", lerp3(add(P[4], mul(dHb, 4.2)), add(P[4], mul(dHb, 1.10)), e3), {alpha:s > ph.e3[0] - 0.04 ? 1 : 0, glow:e3 > 0 && e3 < 0.98 ? "rgba(42,111,219,.55)" : null});
    bonds.push({a:iC[4], b:iHb, o:1, alpha:e3, dash:e3 < 0.98});
    /* hydrolyse : H sur l'O⁻ de C1 et sur l'éthanolate */
    [[iOc, pOc, dOc], [iOe, pOe, dOe]].forEach(function(q){
      var dH = nrm(rotAx(q[2], cross(q[2], Z), 1.2)), h = A("H", lerp3(add(q[1], mul(dH, 3.5)), add(q[1], mul(dH, 0.96)), pp), {alpha:pp > 0.01 ? 1 : 0, glow:pp > 0.02 && pp < 0.98 ? "rgba(214,57,47,.4)" : null});
      bonds.push({a:q[0], b:h, o:1, alpha:pp, dash:pp < 0.98});
    });
  }
  info = {iC4:iC[1], iC1:iC[4], iOk:iOk, iOc:iOc, iOe:iOe, iHk:iHk, iHa:iHa, iHb:iHb, k1:k1, e1:e1, e2:e2, e3:e3, pp:pp};
  return {atoms:atoms, bonds:bonds, info:info};
}

/* <v8 org-chimioselectivite-reducteurs> */
(function(){
var D = SFA.LX8;
/* molécule 3D en volume (style labo épuré) : atomes {el, p, alpha, lab, badge, badgeA, teinte}, liaisons {a, b, o, alpha, dash, teinte} ; renvoie les positions à l'écran */
var BI = (function(){
  var RA = {C:0.44, H:0.30, O:0.46, N:0.45, Cl:0.56, Br:0.6};
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  function pr(p, v){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.022); return {x:v.cx + (r[0] - v.mx) * v.sc * s, y:v.cy - (r[1] - v.my) * v.sc * s, z:r[2], s:s}; }
  /* boîte des atomes lourds vus sous (a, b) : [x0, x1, y0, y1] en Å */
  function boite(A, a, b){ var B = [99, -99, 99, -99]; A.forEach(function(q){ if (q.el === "H" || q.hors) return; var r = rot(q.p, a, b), h = RA[q.el]; B[0] = Math.min(B[0], r[0] - h); B[1] = Math.max(B[1], r[0] + h); B[2] = Math.min(B[2], r[1] - h); B[3] = Math.max(B[3], r[1] + h); }); A.forEach(function(q){ if (!q.hyd) return; var r = rot(q.p, a, b), h = 0.5; B[2] = Math.min(B[2], D.lerp(B[2], r[1] - h + 0.5, q.alpha)); B[3] = Math.max(B[3], D.lerp(B[3], r[1] + h - 0.3, q.alpha)); }); return B; }
  function boule(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.stroke(); }
  function baton(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, q = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * q, y0 + ny * q, x0 - nx * q, y0 - ny * q); g.addColorStop(0, D.shade(col, -0.1)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.42)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
  function go(ctx, A, B, v, al){ var dk = D.dk(ctx), CO = dk ? {C:"#8794a9", H:"#e6ecf4", O:"#e0574a", N:"#5b86e8", Cl:"#46c069", Br:"#b5483a"} : {C:"#46546a", H:"#eef2f7", O:"#d6392f", N:"#2f5fd0", Cl:"#2fa84f", Br:"#9a2a1c"}, it = [], q = A.map(function(a){ var z = pr(a.p, v); z.r = (a.ra || RA[a.el]) * v.sc * z.s; return z; });
    B.forEach(function(b){ var p = q[b.a], r = q[b.b], o = (b.alpha == null ? 1 : b.alpha) * Math.min(A[b.a].alpha, A[b.b].alpha); if (o < 0.03) return;
      it.push({z:(p.z + r.z) / 2 - 0.05, f:function(){ var dx = r.x - p.x, dy = r.y - p.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, t0 = Math.min(p.r * 0.84, l * 0.46), t1 = Math.min(r.r * 0.84, l * 0.46), w = v.sc * 0.19, db = D.clamp((b.o || 1) - 1, 0, 1), of = w * 0.62 * db, c = b.teinte || (dk ? "#9aa7bb" : "#8f9bab"); ctx.save(); ctx.globalAlpha *= o; (db > 0.03 ? [1, -1] : [0]).forEach(function(k){ baton(ctx, p.x + ux * t0 - uy * of * k, p.y + uy * t0 + ux * of * k, r.x - ux * t1 - uy * of * k, r.y - uy * t1 + ux * of * k, w * (db > 0.03 ? D.lerp(1, 0.66, db) : 1), c, b.dash ? [Math.max(4, w * 0.9), Math.max(3, w * 0.6)] : null); }); ctx.restore(); }}); });
    A.forEach(function(a, i){ if (a.alpha < 0.03) return; var p = q[i]; it.push({z:p.z, f:function(){ ctx.save(); ctx.globalAlpha *= a.alpha; if (a.halo){ ctx.fillStyle = D.rgba(a.halo, 0.26); ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 7 + 2 * (a.bat || 0), 0, 6.2832); ctx.fill(); } boule(ctx, p.x, p.y, p.r, a.teinte || CO[a.el]); if (a.lab && p.r > 7) D.T(ctx, a.lab, p.x, p.y + 0.5, {s:D.clamp(p.r * 0.95, 12.4, 19), w:800, c:a.labc || "#ffffff"});
      if (a.badge && (a.badgeA == null ? 1 : a.badgeA) > 0.03){ var R = Math.max(7.5, Math.min(10.5, v.sc * 0.25)), x = p.x + p.r * 0.86 + 1, y = p.y - p.r * 0.86 - 1, m = a.badge === "−", bc = m ? "#c8372d" : "#1a5fa8"; ctx.globalAlpha *= a.badgeA == null ? 1 : a.badgeA; D.disc(ctx, x, y, R, bc); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - R * 0.46, y], [x + R * 0.46, y]], "#ffffff", 2.3); if (!m) D.line(ctx, [[x, y - R * 0.46], [x, y + R * 0.46]], "#ffffff", 2.3); } ctx.restore(); }}); });
    it.sort(function(a, b){ return a.z - b.z; }); D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; it.forEach(function(z){ z.f(); }); ctx.restore(); }); return q; }
  /* carte de scène : fond bleu doux */
  function carte(ctx, x, y, w, h, actif){ var dk = D.dk(ctx); D.card(ctx, x, y, w, h); D.raw(ctx, function(){ D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.fillStyle = D.rad(ctx, x + w / 2, y + h / 2, 20, w * 0.62, dk ? [[0, "rgba(70,110,170,.30)"], [1, "rgba(70,110,170,.04)"]] : [[0, "#f4f8fd"], [1, "#c3d6ec"]]); ctx.fill(); if (actif){ D.rr(ctx, x + 1.5, y + 1.5, w - 3, h - 3, 11); ctx.strokeStyle = actif; ctx.lineWidth = 3; ctx.stroke(); } }); }
  /* bandeau : titre seul centré en hauteur, ou titre et phrase */
  function tete(ctx, W, big, small, sc){ if (small) return D.head(ctx, W, big, small, null, 1, sc); var L = typeof big === "string" ? [[big]] : big, z = W < 420 ? 24 : 29; D.card(ctx, 10, 10, W - 20, 72); while (z > 15 && D.segW(ctx, L, z) > W - 48) z -= 0.5; D.seg(ctx, L, 24, 46, z, "left"); }
  return {go:go, pr:pr, rot:rot, boite:boite, carte:carte, tete:tete, RA:RA};
})();
function suite(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
/* refonte vague 11 (01/01/2027), style 1 : la même molécule dans les deux réducteurs à la fois, l'une au-dessus de l'autre ; les H apportés restent verts, on les compte */
/* géométrie de la page, l'éthoxy libéré restant dans l'axe de la molécule (elle garde ainsi sa taille) ; hydrures qui partent de plus près, d'un endroit dégagé ; H⁺ de la fin visibles seulement près de leur oxygène */
function geoC(red, s){ var g = crGeom(red, s), I = g.info, A = g.atoms, P4 = CR_BASE[4], d0 = nrm(sub(CR_BASE[5], P4)), n = A.length, i; A[I.iOk + 2].alpha *= D.u(I.pp, 0.35, 0.8);
  [[I.iHk, CR_BASE[1], I.k1, [0.71, 0.57, 0.42]], [I.iHa, P4, I.e1, [0.1, 1, 0.45]], [I.iHb, P4, I.e3, [1, -0.35, 0.5]]].forEach(function(z){ if (z[0] < 0) return; var v = sub(A[z[0]].p, z[1]), l = len(v); A[z[0]].p = add(z[1], mul(slerpD(nrm(z[3]), nrm(v), z[2]), 1.09 + (l - 1.09) * 0.42)); });
  if (I.iHa >= 0){ A[n - 1].alpha *= D.u(I.pp, 0.35, 0.8); A[n - 2].alpha *= D.u(I.pp, 0.35, 0.8);
    if (I.e2 > 0){ var v = sub(A[I.iOe].p, P4), d = nrm(v), lv = len(v) - 1.34, d1 = slerpD(d, d0, I.e2), L = []; for (i = 0; i < 8; i++) L.push(I.iOe + i); L.push(n - 1); L.forEach(function(j){ var b = crAlign(d, d0, sub(sub(A[j].p, P4), mul(d, lv))); A[j].p = add(add(add(P4, crAlign(d0, d1, b)), mul(d1, 1.55 * I.e2)), [1.25 * I.e2, 1.5 * I.e2, 0]); }); } }
  return g; }
SFA.sim({
  id:"org-chimioselectivite-reducteurs", ch:"c10", tag:"Oxydoréduction en organique",
  titre:"Réduire l'une sans réduire l'autre : NaBH₄ ou LiAlH₄",
  resume:"Le 4-oxopentanoate d'éthyle porte deux fonctions : une cétone et un ester. En haut, NaBH₄ ne réduit que la cétone ; en bas, LiAlH₄ réduit aussi l'ester, qui perd son groupe éthoxy. Les hydrures fixés restent en vert : 1 contre 3.",
  but:"Compare les deux réducteurs sur la même molécule : les hydrures H⁻ sont en vert, et ils restent verts une fois fixés. Touche la cétone ou l'ester pour savoir pourquoi ils réagissent différemment, touche une des deux cartes pour faire les calculs avec ce réducteur, glisse pour tourner les molécules. Règle la masse de substrat pour calculer la quantité de réducteur nécessaire et la masse de produit attendue.",
  aRetenir:"NaBH₄ est un donneur d'hydrure doux : il réduit les aldéhydes et les cétones en alcools, mais pas les esters, dont le carbone est moins électrophile (le doublet de l'oxygène de –OR se délocalise vers le C=O). LiAlH₄, beaucoup plus réactif, réduit aussi les esters : un 1er H⁻ s'additionne, l'éthanolate part (on passe par un aldéhyde), un 2e H⁻ s'additionne, et l'hydrolyse donne un alcool primaire plus l'éthanol. Bilan : la cétone consomme 1 H⁻, l'ester 2 H⁻. Choisir un réactif qui transforme une fonction sans toucher l'autre, c'est la chimiosélectivité.",
  piege:"LiAlH₄ ne laisse rien : il réduit la cétone ET l'ester ; si tu veux garder l'ester, il faut NaBH₄. Et l'ester réduit ne donne pas un alcool secondaire : le carbone de l'ester porte déjà un O, il finit en CH₂OH (alcool primaire) et l'éthoxy part sous forme d'éthanol. Dans la réalité, le 4-hydroxypentanoate d'éthyle se cyclise facilement en lactone (γ-valérolactone) ; on ne le montre pas ici. LiAlH₄ réagit violemment avec l'eau : on travaille dans l'éther anhydre et on hydrolyse à la fin.",
  build:function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 26.6, G = {}, KS2 = ["nabh4", "lialh4"];
    var st = {T:0, s:[0, 0], da:0, db:0, play:false, info:null};
    var kRed = k.seg("Réducteur (pour les calculs)", [["nabh4", "NaBH₄ (doux)"], ["lialh4", "LiAlH₄ (fort)"]], "nabh4", function(){ stop(); });
    var kM = k.slider("Masse de 4-oxopentanoate d'éthyle", 0.5, 5, 0.01, 1.44, "g", function(){ stop(); });
    var kS = k.slider("Avancement des deux réactions", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; st.info = null; st.s = [v / 100, v / 100]; });
    k.button("Lire les deux réactions", function(){ stop(); st.info = null; st.s = [0, 0]; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.da = st.db = 0; st.info = null; kM.set(1.44); drive(0); });
    var ro = k.readouts(["Fonctions réduites", "H⁻ consommés par molécule", "Quantité de substrat", "Réducteur nécessaire (théorique)", "Produit", "Masse de produit attendue (100 %)"]), nt = D.note(k);
    function stop(){ if (demo.on){ var m = Math.max(st.s[0], st.s[1]); if (demo.t < 20.3) st.s = [m, m]; } demo.stop(); }
    function drive(t){ st.s = [suite(t, [[0, 0.06], [3.2, 0.14], [6, 0.28], [15, 0.6], [16.6, 0.62], [18.4, 0.78], [20.3, 1]]), suite(t, [[0, 0.05], [3.2, 0.115], [6, 0.22], [7.4, 0.25], [10, 0.40], [10.9, 0.42], [13.4, 0.54], [14.3, 0.56], [16.4, 0.68], [17, 0.72], [18.5, 0.86], [20.3, 1]])]; kS.set(Math.round(st.s[1] * 100)); var r = t >= 7.2 && t < 20.4 ? "lialh4" : "nabh4"; if (r !== kRed.value) kRed.set(r); }
    var OX = "#a85a00", BL = D.BLUE, VE = D.GREEN;
    var TI = [[0, [["Quel réducteur garde l'"], ["ester", BL], [" ?"]]], [3.2, [["Les deux réduisent la "], ["cétone", OX]]], [7.2, [["LiAlH_{4} attaque aussi l'"], ["ester", BL]]], [10.9, [["Un morceau de l'"], ["ester", BL], [" s'en va"]]], [14.3, [["L'"], ["ester", BL], [" devient un alcool"]]], [20.4, [["NaBH_{4} garde l'ester", VE]], ["LiAlH_{4}, plus fort, réduit les deux fonctions", "LiAlH_{4} réduit les deux fonctions"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i = p.y > 90 && p.y < 346 ? 0 : p.y >= 354 && p.y < 612 ? 1 : -1, f = null, bd = 30;
      if (i >= 0 && G[i]) G[i].forEach(function(z){ var d = Math.hypot(z[1] - p.x, z[2] - p.y); if (d < bd){ bd = d; f = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = f ? "pointer" : i >= 0 ? "grab" : "default"; return; }
      if (type === "down" && i >= 0){ st.drag = true; st.lx = st.x0 = p.x; st.ly = st.y0 = p.y; st.mv = false; }
      if (type === "drag" && st.drag){ if (Math.hypot(p.x - st.x0, p.y - st.y0) > 5) st.mv = true; if (st.mv){ st.da += (p.x - st.lx) * 0.012; st.db = D.clamp(st.db + (p.y - st.ly) * 0.012, -1.6, 1.1); } st.lx = p.x; st.ly = p.y; }
      if (type === "up"){ if (st.drag && !st.mv && i >= 0){ stop(); kRed.set(KS2[i]); st.info = f; } st.drag = false; } render(); });
    /* ---- une carte : réducteur, molécule, formule ---- */
    function rang(ctx, W, i, y, h){ var red = KS2[i], R0 = CR_RED[red], s = st.s[i], g = geoC(red, s), I = g.info, mob = W < 420, dk = D.dk(ctx), act = red === kRed.value, ver = dk ? "#3ecf9a" : "#16a877", or = dk ? "#f0a04a" : "#e08a1e", bl = dk ? "#6aa9f0" : "#2a78d0";
      BI.carte(ctx, 10, y, W - 20, h, act ? D.nt(ctx, BL) : null);
      [I.iHk, I.iHa, I.iHb].forEach(function(n){ if (n < 0) return; var a = g.atoms[n]; a.teinte = ver; a.ra = 0.36; a.badge = null; a.hyd = 1; });
      g.bonds.forEach(function(b){ [I.iHk, I.iHa, I.iHb].forEach(function(n){ if (n >= 0 && (b.a === n || b.b === n)) b.teinte = ver; }); });
      /* la fonction encore là est entourée de sa couleur */
      var bt = Math.sin(st.T * 4), fk = I.k1 < 0.5, fe = I.e1 < 0.5; if (fk) [I.iC4, I.iOk].forEach(function(n){ g.atoms[n].halo = or; g.atoms[n].bat = bt; }); if (fe) [I.iC1, I.iOc, I.iOe].forEach(function(n){ g.atoms[n].halo = bl; g.atoms[n].bat = bt; });
      var to = i ? D.ease(D.u(s, 0.2, 0.36)) : 0, a = D.lerp(0.16, -0.72, to) + st.da + D.lerp(0.2, 0.09, to) * Math.sin(st.T * 0.5), b = 0.42 + st.db + 0.08 * Math.sin(st.T * 0.37), B = BI.boite(g.atoms, a, b), x0 = 20, x1 = W - 20, yh = y + 34, yb = y + h - 36, sc = Math.min((x1 - x0) / (B[1] - B[0] + 1.3 + 0.9 * (I.e2 || 0)), (yb - yh - 4) / (B[3] - B[2] + 1.75), 46), v = {a:a, b:b, sc:sc, cx:W / 2, cy:(yh + yb) / 2, mx:(B[0] + B[1]) / 2, my:(B[2] + B[3]) / 2};
      ctx.save(); ctx.beginPath(); ctx.rect(11, y + 1, W - 22, h - 2); ctx.clip(); var P = BI.go(ctx, g.atoms, g.bonds, v);
      /* l'hydrure en route : son nom */
      [[I.iHk, I.k1], [I.iHa, I.e1], [I.iHb, I.e3]].forEach(function(z){ if (z[0] < 0 || g.atoms[z[0]].alpha < 0.1 || z[1] > 0.75) return; var q = P[z[0]]; ctx.save(); ctx.globalAlpha *= 1 - D.u(z[1], 0.5, 0.75); D.T(ctx, "H^{−}", D.clamp(z[0] === I.iHb ? q.x - q.r - 13 : q.x + 3, 30, W - 30), z[0] === I.iHb ? q.y : q.y - q.r - 11, {s:16, w:800, c:VE, halo:true}); ctx.restore(); });
      /* noms des fonctions, à côté de leur oxygène */
      function nom(t, n, col, dir, de){ var q = P[n], w = D.tw(ctx, t, 15, 800), x = q.x + dir * (q.r + 9 + w / 2); var yy = q.y + (dir < 0 ? -4 : 6); if (x - w / 2 < 14){ if (t === "alcool"){ x = q.x + q.r + 9 + w / 2; yy = q.y - 6; } else { x = Math.max(q.x, 16 + w / 2); yy = q.y - q.r - 17; } } if (de != null){ var C = P[de], l = Math.hypot(q.x - C.x, q.y - C.y) || 1, ux = (q.x - C.x) / l, uy = (q.y - C.y) / l; x = D.clamp(q.x + ux * (q.r + 8 + w / 2), 16 + w / 2, W - 16 - w / 2); yy = D.clamp(q.y + uy * (q.r + 16), yh + 6, yb - 6); if (I.e2 >= 0.5){ var ald = I.e3 < 0.5; x = D.clamp(ald ? q.x + q.r + 8 + w / 2 : I.pp > 0.5 ? q.x + 2 : q.x + q.r * 0.6 + w / 2, 16 + w / 2, W - 16 - w / 2); yy = ald ? q.y : q.y + q.r + (I.pp > 0.5 ? 25 : 15); } } D.T(ctx, t, x, yy, {s:15, w:800, c:col, halo:true}); }
      nom(fk ? "cétone" : I.pp > 0.5 ? "alcool" : "alcoolate", I.iOk, OX, -1); nom(i === 0 ? (s > 0.3 ? "ester intact" : "ester") : fe ? "ester" : I.e2 < 0.5 ? "intermédiaire" : I.e3 < 0.5 ? "aldéhyde" : I.pp > 0.5 ? "alcool" : "alcoolate", I.iOc, BL, 1, i === 1 && !fe ? I.iC1 : null);
      if (i === 1 && I.e2 > 0.5){ var qe = P[I.iOe]; D.T(ctx, I.pp > 0.5 ? "éthanol" : "éthanolate", D.clamp(qe.x + 22, 60, W - 62), qe.y - qe.r - 17, {s:14, w:800, c:D.MUT, halo:true}); }
      ctx.restore();
      G[i] = [["k", P[I.iOk].x, P[I.iOk].y], ["k", P[I.iC4].x, P[I.iC4].y], ["e", P[I.iC1].x, P[I.iC1].y], ["e", P[I.iOc].x, P[I.iOc].y], ["e", P[I.iOe].x, P[I.iOe].y]];
      /* en-tête : réducteur, et hydrures fixés */
      var wn = D.T(ctx, R0.n, 24, y + 21, {s:20, w:900, a:"left", halo:true}); D.T(ctx, mob ? (i ? "fort" : "doux") : R0.sub, 32 + wn, y + 22, {s:14, w:700, a:"left", c:D.MUT, halo:true});
      var n = (I.k1 > 0.9 ? 1 : 0) + (I.e1 > 0.9 ? 1 : 0) + (I.e3 > 0.9 ? 1 : 0), mx = i ? 3 : 1, j; D.raw(ctx, function(){ for (j = 0; j < mx; j++){ var x = W - 32 - (mx - 1 - j) * 21; D.disc(ctx, x, y + 21, 8, j < n ? ver : dk ? "#2b3b58" : "#ffffff"); ctx.strokeStyle = ver; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y + 21, 8, 0, 6.2832); ctx.stroke(); } }); D.T(ctx, n + " H^{−}", W - 50 - (mx - 1) * 21, y + 21, {s:17, w:800, a:"right", c:VE, halo:true});
      /* formule : la partie qui change garde sa couleur, les H ajoutés sont verts */
      var CO = fk ? [["CO", OX]] : I.pp > 0.5 ? [["C"], ["H", VE], ["(OH)", OX]] : [["C"], ["H", VE], ["(O^{−})", OX]], Q = [["CH_{3}–"]].concat(CO, [["–CH_{2}–CH_{2}–"]], i === 0 || fe ? [["CO–O–CH_{2}CH_{3}", BL]] : I.e2 < 0.5 ? [["C"], ["H", VE], ["(O^{−})–O–CH_{2}CH_{3}", BL]] : I.e3 < 0.5 ? [["C"], ["H", VE], ["O", BL], ["  +  ^{−}O–CH_{2}CH_{3}", D.MUT]] : I.pp > 0.5 ? [["C"], ["H_{2}", VE], ["OH", BL], ["  +  HO–CH_{2}CH_{3}", D.MUT]] : [["C"], ["H_{2}", VE], ["O^{−}", BL], ["  +  ^{−}O–CH_{2}CH_{3}", D.MUT]]), fs = 19; while (fs > 12.3 && D.segW(ctx, Q, fs) > W - 48) fs -= 0.25; D.raw(ctx, function(){ D.rr(ctx, 16, y + h - 34, W - 32, 28, 8); ctx.fillStyle = dk ? "rgba(16,26,43,.72)" : "rgba(255,255,255,.82)"; ctx.fill(); }); D.seg(ctx, Q, W / 2, y + h - 19.5, fs, "center"); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), red = kRed.value, R0 = CR_RED[red], i = red === "nabh4" ? 0 : 1, s = st.s[i], P0 = CR_PH[red];
      rang(ctx, W, 0, 90, 256); rang(ctx, W, 1, 354, 256);
      if (on) BI.tete(ctx, W, h[1], h[2]);
      else if (st.info === "k") BI.tete(ctx, W, [["Cétone", OX], [" : carbone très δ+"]], ["NaBH_{4} et LiAlH_{4} l'attaquent tous les deux", "les deux réducteurs l'attaquent"]);
      else if (st.info === "e") BI.tete(ctx, W, [["Ester", BL], [" : carbone moins δ+"]], ["un doublet de O–Et l'aide : seul LiAlH_{4} l'attaque", "seul LiAlH_{4} l'attaque"]);
      else { var z = s < P0.k[0] ? ["Deux C=O : lequel réagit ?", "touche la cétone ou l'ester"] : s < P0.k[1] ? [[["H^{−}", VE], [" se fixe sur la "], ["cétone", OX]], ["sur son carbone, le plus δ+", "sur son carbone δ+"]] : i === 0 ? (s < P0.kp[0] ? [[["L'"], ["ester", BL], [" ne réagit pas"]], ["NaBH_{4} est trop doux pour lui"]] : s < P0.kp[1] ? ["L'éthanol donne un H^{+}", "l'alcoolate devient un alcool"] : [[["Cétone réduite, ester gardé", VE]], ["4-hydroxypentanoate d'éthyle"]]) : s < P0.e1[1] ? [[["H^{−}", VE], [" se fixe aussi sur l'"], ["ester", BL]], "LiAlH_{4} est assez fort"] : s < P0.e2[1] ? ["L'éthanolate part", "il reste un aldéhyde"] : s < P0.e3[1] ? [[["3e H^{−}", VE], [" : sur l'aldéhyde"]], "il est réduit à son tour"] : s < P0.kp[1] ? ["On ajoute de l'eau", "chaque O^{−} prend un H^{+}"] : [[["Les deux fonctions sont réduites", VE]], ["pentane-1,4-diol et éthanol"]]; BI.tete(ctx, W, z[0], z[1]); }
      V.end();
      /* ---- cases et calculs ---- */
      var vu = s >= P0.kp[1] - 0.02, Ms = molM(CR_SUB), n = kM.value / Ms, Mr = molM(R0.el), nRed = n * R0.nH / 4, Mp = molM(R0.pel), ok = vu || !on;
      ro.set(0, ok ? (i ? "la cétone et l'ester" : "la cétone seulement") : "?"); ro.set(1, ok ? (i ? "3 (1 cétone + 2 ester)" : "1 (cétone)") : "?"); ro.set(2, F(n * 1000, 2) + " mmol (M = " + F(Ms, 2) + " g/mol)");
      ro.set(3, ok ? F(nRed * 1000, 2) + " mmol = " + F(nRed * Mr * 1000, 0) + " mg de " + R0.n : "?"); ro.set(4, ok ? R0.prod + " (" + fBrute(R0.pel) + ")" + (R0.side ? " + éthanol" : "") : "?"); ro.set(5, ok ? F(n * Mp, 3) + " g" + (R0.side ? " + " + F(n * molM(R0.side.el), 3) + " g d'éthanol" : "") : "?");
      nt("<b>4-oxopentanoate d'éthyle</b> (CH₃–CO–CH₂–CH₂–COO–CH₂CH₃, " + fBrute(CR_SUB) + ") + <b>" + R0.n + "</b> (" + R0.sub + ", " + F(Mr, 2) + " g/mol, 4 H⁻ par formule). " + (!ok ? "Les deux réducteurs donnent un hydrure H⁻ au carbone d'un C=O." : i ? "Les deux fonctions sont réduites : 3 H⁻ par molécule, donc n(LiAlH₄) = 3n / 4. L'éthoxy de l'ester part et devient de l'éthanol après hydrolyse." : "Seule la cétone est réduite : n(NaBH₄) = n / 4. On garde l'ester : c'est une réduction chimiosélective.") + " <i>H⁻ n'est jamais libre : il passe directement de BH₄⁻ ou AlH₄⁻ au carbone. Quantités théoriques (stœchiométrie exacte, rendement 100 %) ; au laboratoire on met un excès de réducteur.</i>", "ok"); }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; } drive(demo.t); } else if (st.play && !st.drag){ var s = Math.min(1, st.s[1] + dt / 14); st.s = [s, s]; kS.set(Math.round(s * 100)); if (s >= 1) st.play = false; } render(); }).play();
  }
});
})();
/* </v8 org-chimioselectivite-reducteurs> */

})();
