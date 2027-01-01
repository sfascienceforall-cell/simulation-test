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
/* Mathématiques BA1 · chapitre 1 : fonctions réelles et graphes */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
/* MA12 : aides de dessin des chapitres 1 et 2 de maths BA1 (vague 7, 28/12/2026, version 2) : textes avec vrais exposants, formules (fractions, racines, limites), repère, courbes, démo ; même bloc dans sims-01.js et sims-02.js, le premier chargé sert */
window.MA12 = window.MA12 || (function(){
  var M = {}, D = M.D = Object.create(window.LABC), PI = Math.PI, MIN = 12.5;
  M.BL = "#1f4b9e"; M.GR = "#24775a"; M.RD = "#c0321d"; M.AM = "#b45309"; M.VI = "#6236c4"; M.INK = D.INK; M.MUT = D.MUT;
  /* ---- textes : « x^{10} », « f_{0} », « eˣ » et « 10⁻³ » : exposants et indices dessinés avec les vrais chiffres de la police ---- */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.72], KY = [0, 0.27, -0.38], PC = {}, NC = 0;
  function up(s){ return s.replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : c === "ˣ" ? "x" : c === "ⁿ" ? "n" : UP.indexOf(c); }); }
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ˣⁿ]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : m[3] != null ? [up(m[3]), 2] : [m[4].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++NC > 4000){ PC = {}; NC = 0; } return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 14, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo; pass(1); }); if (o.raw) D.raw(ctx, function(){ ctx.fillStyle = o.c; pass(0); }); else { ctx.fillStyle = o.c || D.INK; pass(0); } ctx.restore(); return tw; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 13, o.w || 800) + 16; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = D.tagW(ctx, t, o), h = s + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.95)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.14)"; ctx.lineWidth = 1.2; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  M.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "#ffffff"; };
  /* gris des lignes à venir et des valeurs neutres (en studio, la couleur est traduite : on part d’un gris clair pour obtenir un gris sourd) */
  M.pale = function(ctx){ return D.dk(ctx) ? "#c3ccd8" : "#9aa5b4"; };
  M.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte qui choisit sa version courte d'après la largeur mesurée, puis rétrécit ; renvoie sa largeur */
  M.txt = function(ctx, L, x, y, s, mw, o){ o = o || {}; var w = o.w || 800, t = M.pick(ctx, L, Math.max(MIN, s - 1.5), w, mw); while (s > MIN && D.tw(ctx, t, s, w) > mw) s -= 0.5; return D.T(ctx, t, x, y, {s:s, w:w, c:o.c, a:o.a, halo:o.halo, hw:o.hw}); };
  /* ---- formules : liste de « texte », {t, c} texte coloré, {n, d} fraction, {r, i} racine, {l} limite, {hl, c} encadré teinté ---- */
  function arr(L){ return Array.isArray(L) ? L : [L]; }
  function atom(ctx, it, s, w){
    if (typeof it === "string") it = {t:it};
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * (/\^\{|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]/.test(it.t) ? 0.62 : 0.5), d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p + 2, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; x += 1; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    return {w:0, u:0, d:0, f:function(){}};
  }
  M.lay = function(ctx, L, s, w){ w = w || 800; var A = arr(L).map(function(it){ return atom(ctx, it, s, w); }), o = {w:0, u:0, d:0}; A.forEach(function(a){ o.w += a.w; o.u = Math.max(o.u, a.u); o.d = Math.max(o.d, a.d); }); o.f = function(x, y, c, h){ A.forEach(function(a){ a.f(x, y, c, h); x += a.w; }); }; return o; };
  /* o = {a, c, mw largeur maximale, halo, w} ; renvoie la mise en page (w, u, d) */
  M.F = function(ctx, L, x, y, s, o){ o = o || {}; var q = M.lay(ctx, L, s, o.w); while (o.mw && s > MIN && q.w > o.mw){ s -= 0.5; q = M.lay(ctx, L, s, o.w); } q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); q.s = s; return q; };
  /* ---- nombres ---- */
  M.nf = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  M.n = function(v, d){ var s = M.nf(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };   /* sans zéros inutiles */
  M.ex = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; };   /* l'écriture à d décimales est-elle exacte ? */
  M.eq = function(v, d){ return M.ex(v, d) ? "=" : "≈"; };
  M.ap = function(v, d){ return (M.ex(v, d) ? "" : "≈ ") + M.n(v, d); };   /* valeur à d décimales, précédée de « ≈ » si elle est arrondie */
  M.th = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };
  M.sup = function(n){ return "^{" + String(n).replace("-", "−") + "}"; };
  M.sci = function(x, n){ if (!x) return "0"; var p = Number(x).toExponential(n - 1).split("e"), m = p[0].replace("-", "").replace(".", ","); return (x < 0 ? "−" : "") + (+p[1] === 0 ? m : m + "·10" + M.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale tant qu'elle reste lisible, puissance de dix sinon */
  M.sg = function(x, n, lo, hi){ if (!x) return "0"; var r = +Number(x).toPrecision(n), e = Math.floor(Math.log10(Math.abs(r)) + 1e-12); if (e < (lo == null ? -3 : lo) || e > (hi == null ? 5 : hi)) return M.sci(x, n); return e >= 4 ? M.th(r) : M.nf(r, Math.max(0, n - 1 - e)); };
  M.htm = function(s){ return String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); };
  M.sgn = function(v, d){ return v < 0 ? " − " + M.n(-v, d) : " + " + M.n(v, d); };
  /* ---- temps ---- */
  M.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  M.e = function(t, a, b){ return D.ease(M.u(t, a, b)); };
  M.keys = function(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  M.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démo automatique : A = [{d: durée, f: function(t){ règle tout l'état d'après t }}, …], en boucle ; toute action de l'élève appelle stop() */
  M.demo = function(k, A, start){ var d = {on:true, i:0, t:0}; d.stop = function(){ d.on = false; };
    d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.i = 0; d.t = 0; if (start) start(); A[0].f(0); });
    d.step = function(dt){ if (!d.on) return; d.t += dt; if (d.t > A[d.i].d){ d.i = (d.i + 1) % A.length; d.t = 0; if (start) start(); } A[d.i].f(d.t); }; return d; };
  M.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  /* ---- canevas : sous 340 px, dessiné pour 340 px puis réduit (souris comprise) ---- */
  M.stage = function(k, H){ var c = k.canvas(H, {studio:true}); D.adapt(c, function(w){ return Math.round(H * Math.min(1, w / 340)); }); function s(){ return Math.min(1, c.W / 340); }
    c.go = function(fn){ var q = s(), ctx = c.ctx; M.ob = null; c.clear(); ctx.save(); ctx.scale(q, q); D.bg(ctx, c.W / q, H, 24); fn(ctx, c.W / q, H); ctx.restore(); };
    c.ptr = function(fn){ c.pointer(function(t, p){ var q = s(); fn(t, {x:p.x / q, y:p.y / q}); }); }; return c; };
  /* bandeau du haut : grande réponse (formule), phrase, pastille ; renvoie le y suivant. big ou {alt:[…]} de la plus longue à la plus courte */
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var hh = o.hh || 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && z.n; }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; s = s0; while (s > 15 && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[B.length - 1], s); } }
    var yb = fr ? 10 + hh - 34 - q.d : 10 + hh * 0.37; q.f(23, Math.max(yb, 16 + q.u), o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, fr ? Math.max(yb, 16 + q.u) : 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh - 17, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
  /* ---- obstacles : chaque trait, courbe et point dessiné depuis M.axes est retenu ; M.put pose une étiquette là où rien ne passe ---- */
  M.ob = null; var line0 = window.LABC.line;
  D.line = function(ctx, pts, col, w, dash){ if (M.ob && (w || 2) >= 1.4) M.ob.push({p:pts, w:w || 2}); line0(ctx, pts, col, w, dash); };
  function coupe(p, q, b){ var t0 = 0, t1 = 1, d = [q[0] - p[0], q[1] - p[1]], i, u, v, z; for (i = 0; i < 2; i++){ if (Math.abs(d[i]) < 1e-9){ if (p[i] < b[i] || p[i] > b[i + 2]) return false; } else { u = (b[i] - p[i]) / d[i]; v = (b[i + 2] - p[i]) / d[i]; if (u > v){ z = u; u = v; v = z; } t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false; } } return true; }
  M.libre = function(b, g){ var L = M.ob || [], n = 0, i, j, o; for (i = 0; i < L.length; i++){ o = L[i]; if (o.b){ if (b[0] - g < o.b[2] && b[2] + g > o.b[0] && b[1] - g < o.b[3] && b[3] + g > o.b[1]) n += 2; continue; }
      if (o.r){ var dx = Math.max(b[0] - o.x, 0, o.x - b[2]), dy = Math.max(b[1] - o.y, 0, o.y - b[3]); if (dx * dx + dy * dy < (o.r + g) * (o.r + g)) n += 1; continue; }
      var e = g + o.w / 2, B = [b[0] - e, b[1] - e, b[2] + e, b[3] + e]; for (j = 1; j < o.p.length; j++) if (o.p[j] && o.p[j - 1] && coupe(o.p[j - 1], o.p[j], B)){ n += 1; break; } } return n; };
  /* t : texte ou formule ; C : [[x, y, alignement], …] de la meilleure place à la moins bonne ; o = {s, c, halo, key, box:[g, h, d, b], g} ; renvoie le cadre posé, ou null si o.must est faux et que rien n’est libre */
  var MEM = {}; M.put = function(ctx, t, C, o){ o = o || {}; var s = o.s || 15, f = Array.isArray(t), q = f ? M.lay(ctx, t, s, 800) : null, w = f ? q.w : D.tw(ctx, t, s, o.w || 800), sup = f || /\^\{|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿ]/.test(t), u = f ? q.u : s * (sup ? 0.62 : 0.4), d = f ? q.d : s * (/_\{|[,;()gjpqy]/.test(t) ? 0.42 : 0.38), best = null, bn = 1e9, i, g0 = o.g == null ? 3 : o.g, last = o.key ? MEM[o.key] : -1, bx = o.box;
    for (i = 0; i < C.length; i++){ var a = C[i][2] || o.a, x0 = a === "left" ? C[i][0] : a === "right" ? C[i][0] - w : C[i][0] - w / 2, y = C[i][1]; if (!isFinite(x0) || !isFinite(y)) continue; if (bx){ if (x0 < bx[0] + 3 || x0 + w > bx[2] - 3 || y - u < bx[1] + 3 || y + d > bx[3] - 3){ if (!o.clamp) continue; x0 = D.clamp(x0, bx[0] + 4, bx[2] - 4 - w); y = D.clamp(y, bx[1] + 4 + u, bx[3] - 4 - d); } }
      var b = [x0, y - u, x0 + w, y + d], n = M.libre(b, i === last ? g0 : g0 + 1.5); if (n < bn){ bn = n; best = [x0, y, b, i]; } if (!n) break; }
    if (!best || (bn && !o.must)) { if (o.key) MEM[o.key] = -1; return null; } if (o.key) MEM[o.key] = best[3]; if (M.ob) M.ob.push({b:best[2]});
    if (f) q.f(best[0], best[1], o.c || D.INK, o.halo); else D.T(ctx, t, best[0], best[1], {s:s, w:o.w || 800, c:o.c, a:"left", halo:o.halo, hw:o.hw}); return best[2]; };
  /* places candidates autour d’un point : droite, gauche, dessus, dessous, diagonales, à la distance r */
  M.tour = function(x, y, r, pref){ var P = {d:[x + r, y, "left"], g:[x - r, y, "right"], h:[x, y - r - 8], b:[x, y + r + 8], hd:[x + r * 0.7, y - r * 0.9 - 3, "left"], hg:[x - r * 0.7, y - r * 0.9 - 3, "right"], bd:[x + r * 0.7, y + r * 0.9 + 4, "left"], bg:[x - r * 0.7, y + r * 0.9 + 4, "right"]}, K = (pref || "d g h b hd hg bd bg").split(" "), L = K.map(function(k){ return P[k]; }); K.forEach(function(k){ var p = P[k]; L.push([x + (p[0] - x) * 1.7, y + (p[1] - y) * 1.7, p[2]]); }); return L; };
  M.dotline = function(ctx, x0, y0, x1, y1, col, w, dash){ D.line(ctx, [[x0, y0], [x1, y1]], col, w || 1.6, dash || [5, 4]); };
  /* ---- repère : graduations hors du cadre (jamais sous une courbe), axes par l'origine s'ils sont visibles ---- */
  M.step = function(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  M.ticks = function(a, b, st){ var T = [], i = Math.ceil(a / st - 1e-6), n = 0; for (; i * st <= b + st * 1e-6 && n < 400; i++, n++) T.push(i ? +(i * st).toPrecision(12) : 0); return T; };
  M.tk = function(v, d){ return Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ M.ob = []; var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); if (o.x0 < 0 && o.x1 > 0) D.line(ctx, [[a.X(0), T], [a.X(0), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 10, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0 || t[3]) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3) return; ly = y; D.T(ctx, t[1], L - 6, y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
    if (o.yl) D.T(ctx, o.yl, L - 6, T - 13, {s:s + 1, w:800, c:o.yc || D.INK, a:"right"}); return a; };
  M.clip = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); fn(); ctx.restore(); };
  /* courbe y = f(x) sur des morceaux [[x0, x1], …] (un par intervalle de définition) ; mp(x, y) → point à dessiner, pour les transformations */
  M.curve = function(ctx, a, f, P, col, w, o){ o = o || {}; var H = a.B - a.T, n0 = o.n || Math.max(200, Math.round((a.R - a.L) * 1.3)); M.clip(ctx, a, function(){ ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineJoin = "round"; ctx.lineCap = o.dash ? "butt" : "round"; if (o.dash) ctx.setLineDash(o.dash); if (o.al != null) ctx.globalAlpha *= o.al; var trace = []; if (M.ob) M.ob.push({p:trace, w:w || 3});
      P.forEach(function(q){ if (!(q[1] > q[0])) return; var st = false, i, x, y, z; ctx.beginPath(); for (i = 0; i <= n0; i++){ x = q[0] + (q[1] - q[0]) * i / n0; y = f(x); z = !isFinite(y) ? null : o.mp ? o.mp(x, y) : [x, y]; if (!z || !isFinite(z[0]) || !isFinite(z[1])){ st = false; trace.push(null); continue; } var px = a.X(z[0]), py = D.clamp(a.Y(z[1]), a.T - 3 * H, a.B + 3 * H); if (st) ctx.lineTo(px, py); else ctx.moveTo(px, py); st = true; trace.push([px, py]); } trace.push(null); ctx.stroke(); }); }); };
  M.dot = function(ctx, x, y, col, r){ r = r || 6.5; if (M.ob) M.ob.push({x:x, y:y, r:r + 2.4}); D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#0d1421" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r + 2.4, 0, 7); ctx.fill(); }); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  M.hole = function(ctx, x, y, col, r){ r = r || 6; if (M.ob) M.ob.push({x:x, y:y, r:r + 1.5}); D.raw(ctx, function(){ ctx.fillStyle = M.halo(ctx); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); };
  /* poignée à attraper : point plein, anneau qui respire et flèches (h, v ou les deux) */
  M.grab = function(ctx, x, y, col, T, ax){ var r = 8, i, A = ax === "h" ? [0, PI] : ax === "v" ? [-PI / 2, PI / 2] : ax === "2" ? [0, PI / 2, PI, -PI / 2] : []; ctx.save(); ctx.globalAlpha *= 0.28 + 0.14 * Math.sin((T || 0) * 3); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 7); ctx.fill(); ctx.restore();
    A.forEach(function(g){ var q = r + 12, c = Math.cos(g), s = Math.sin(g); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + c * (q + 6), y + s * (q + 6)); ctx.lineTo(x + c * q - s * 5, y + s * q + c * 5); ctx.lineTo(x + c * q + s * 5, y + s * q - c * 5); ctx.closePath(); ctx.fill(); }); M.dot(ctx, x, y, col, r); };
  /* poignée dont l’anneau et les flèches restent dans le cadre du repère */
  M.grabIn = function(ctx, a, x, y, col, T, ax){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* jeton : pastille pleine avec une valeur */
  M.pillW = function(ctx, t, s){ return Math.max((s || 15) * 2, D.tw(ctx, t, s || 15, 800) + 18); };
  M.pill = function(ctx, t, x, y, col, s, al){ s = s || 15; var w = M.pillW(ctx, t, s), h = s * 1.85, dk = D.dk(ctx), q = dk ? D.nhex(col) : col; if (al != null && al <= 0.01) return w; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q, 0.18)], [1, D.shade(q, -0.08)]]); ctx.fill(); ctx.restore(); }); D.T(ctx, t, x, y + 0.5, {s:s, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); ctx.restore(); return w; };
  /* coche ou croix dessinées */
  M.mark = function(ctx, x, y, r, ok, col){ col = col || (ok ? M.GR : M.RD); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); D.raw(ctx, function(){ var c = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.02], [x - r * 0.12, y + r * 0.38], [x + r * 0.48, y - r * 0.34]], c, r * 0.24); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], c, r * 0.24); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], c, r * 0.24); } }); };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
})();
(function(){
"use strict";
var M = window.MA12, D = M.D;
/* 1 ---- transformations (refonte vague 7, version 2, 28/12/2026) : une courbe qu'on attrape ; chaque paramètre a sa couleur et son mouvement, dans l'ordre b, h, a, k ---- */
var E0 = Math.E, TF = {
  voile: {o:"x(3 − x)² sur [0 ; 3]", nf:"f(x) = x(3 − x)² sur [0 ; 3]", f:function(x){ return x >= -1e-9 && x <= 3 + 1e-9 ? x * (3 - x) * (3 - x) : NaN; }, P:[[0, 3]], kp:[0, 0], ka:[1, 4], kb:[3, 0], m:[0, 1, 2, 3], im:[0, 4], plein:true},
  x2:    {o:"x²", nf:"f(x) = x²", f:function(x){ return x * x; }, P:[[-1e3, 1e3]], kp:[0, 0], ka:[1, 1], kb:[-2, 4], m:[-2, -1, 0, 1, 2], im:[0, 1e9]},
  abs:   {o:"|x|", nf:"f(x) = |x|", f:Math.abs, P:[[-1e3, 1e3]], kp:[0, 0], ka:[1, 1], kb:[-2, 2], m:[-2, -1, 0, 1, 2], im:[0, 1e9]},
  sin:   {o:"sin x", nf:"f(x) = sin x", f:Math.sin, P:[[-1e3, 1e3]], kp:[0, 0], ka:[Math.PI / 2, 1], kb:[Math.PI, 0], m:[-Math.PI / 2, 0, Math.PI / 2, Math.PI], im:[-1, 1]},
  sqrt:  {o:"√x", nf:"f(x) = √x", f:function(x){ return x < -1e-9 ? NaN : Math.sqrt(Math.max(0, x)); }, P:[[0, 1e3]], kp:[0, 0], ka:[1, 1], kb:[4, 2], m:[0, 1, 4], im:[0, 1e9]},
  inv:   {o:"1/x", nf:"f(x) = 1/x", f:function(x){ return x ? 1 / x : NaN; }, P:[[-1e3, -1e-3], [1e-3, 1e3]], kp:[0, 0], ka:[1, 1], kb:[2, 0.5], m:[-2, -1, 1, 2], centre:true, im:null, y0:0},
  exp:   {o:"eˣ", nf:"f(x) = eˣ", f:Math.exp, P:[[-1e3, 1e3]], kp:[0, 1], ka:[1, E0], kb:[-1, 1 / E0], m:[-1, 0, 1], im:[0, 1e9], ouv:true},
  ln:    {o:"ln x", nf:"f(x) = ln x", f:function(x){ return x > 0 ? Math.log(x) : NaN; }, P:[[1e-6, 1e3]], kp:[1, 0], ka:[E0, 1], kb:[4, Math.log(4)], m:[1, E0, 4], im:[-1e9, 1e9]}
};
SFA.sim({
  id: "um-c01-transformations", ch: "c01", tag: "Transformations de graphes",
  titre: "g(x) = a·f(b(x − h)) + k : lire les quatre paramètres sur le graphe",
  resume: "Attrape une courbe, déplace-la, étire-la, retourne-la : chaque paramètre a sa couleur et son mouvement. Et si f(x − 3) allait vers la droite ?",
  but: "Attrape la courbe bleue pour la déplacer (h et k), la poignée rouge pour multiplier les ordonnées (a), la poignée verte pour diviser les abscisses (b). Les flèches montrent où va chaque point quand le dernier paramètre touché agit seul.",
  aRetenir: "g(x) = a·f(b(x − h)) + k, dans cet ordre : b divise les abscisses par b (b < 0 : symétrie par rapport à Oy), h translate de h horizontalement (h > 0 : vers la droite), a multiplie les ordonnées par a (a < 0 : symétrie par rapport à Ox), k translate de k verticalement. Le point (x₀ ; y₀) de f devient (h + x₀/b ; a·y₀ + k).",
  piege: "f(x − 3) va vers la droite : pour retrouver f(0), il faut x = 3. Et f(2x − 6) = f(2(x − 3)) est décalée de 3, pas de 6. Ordre : étirer puis monter donne a·f + k ; monter puis étirer donne a·(f + k), une autre courbe.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), CO = {h:M.VI, k:M.AM, a:M.RD, b:M.GR}, st = {T:0, act:"h", hd:null, gh:null, som:0, win:null, wt:null, drag:null, q:0, ph:0}, G = {}, tick = M.clock();
    var fs = k.select("Fonction de référence f", Object.keys(TF).map(function(q){ return [q, TF[q].o]; }), "voile", function(){ stop(); });
    var as = k.slider("a : ordonnées × a", -3, 3, 0.25, 1, "", function(){ stop(); st.act = "a"; }), bs = k.slider("b : abscisses ÷ b", -3, 3, 0.25, 1, "", function(){ stop(); st.act = "b"; }), hs = k.slider("h : translation horizontale", -4, 4, 0.25, 0, "", function(){ stop(); st.act = "h"; }), ks = k.slider("k : translation verticale", -4, 4, 0.25, 0, "", function(){ stop(); st.act = "k"; });
    var od = k.toggle("Comparer avec l'autre ordre : décaler d'abord, dilater ensuite", false, function(){ stop(); }), gd = k.toggle("Courbe cible : épouse la courbe orange", false, function(){ stop(); });
    var TG = [[2, 1, 0, -1], [-1, 1, 1, 2], [1, 2, 0, 1], [1.5, -1, -1, 0.5], [0.5, 1, 2, -2]], ti = 0;
    k.button("Construire g pas à pas", function(){ stop(); st.film = {t:0, v:[as.value, bs.value, hs.value, ks.value]}; }, true);
    k.button("Nouvelle cible", function(){ stop(); ti = (ti + 1) % TG.length; gd.set(true); });
    k.button("Revenir à f", function(){ stop(); as.set(1); bs.set(1); hs.set(0); ks.set(0); });
    var demo = M.demo(k, [{d:6, f:acte1}, {d:15.6, f:acte2}, {d:10.2, f:acte3}], function(){ st.film = null; });
    var ro = k.readouts(["Domaine de g", "Image de g", "Point repère de f → g"]), note = M.note(k);
    function stop(){ if (st.film){ var v = st.film.v; as.set(v[0]); bs.set(v[1]); hs.set(v[2]); ks.set(v[3]); st.film = null; } if (demo.on){ demo.stop(); st.hd = null; st.gh = null; st.q = 0; st.som = 0; } }
    function pose(a, b, h, kk, act){ if (fs.value !== "voile") fs.set("voile"); od.set(false); gd.set(false); as.set(a); bs.set(b); hs.set(h); ks.set(kk); st.act = act; st.gh = null; st.q = 0; st.som = 0; }
    function sn(v){ return Math.round(v * 4) / 4; }
    /* ---- démo : le signe de h ; les quatre paramètres dans l'ordre ; le piège 2x − 6. La fenêtre suit la scène : [x0, x1, y0, y1] ---- */
    var F_1 = [-3.4, 6.5, -1.4, 5.2], F_2 = [-1.6, 6.3, -1.4, 5.2], F_3 = [-1.6, 6.3, -6.8, 5.2], F_4 = [-0.9, 7.8, -1.4, 5.2]; function fen(A, B, u){ return A.map(function(v, i){ return D.lerp(v, B[i], u); }); }
    function acte1(t){ var h = 3 * M.e(t, 1.5, 3.3); pose(1, 1, h, 0, "h"); st.win = F_1; st.q = t < 1.5 ? 1 : 1 - M.u(t, 1.5, 1.9);
      st.hd = t < 1.5 ? [["f(x − ", {t:"3", c:CO.h}, ") : à gauche ou à droite ?"], ["devine avant de regarder"]] : t < 3.4 ? [["On remplace x par x − ", {t:"3", c:CO.h}], ["la courbe glisse…"]] : [["f(x − ", {t:"3", c:CO.h}, ") : 3 vers la droite"], ["la valeur f(0) est atteinte quand x − 3 = 0, donc en x = 3", "x − 3 = 0 quand x = 3"]]; }
    function acte2(t){ var b = 1 + M.e(t, 2.4, 3.9), h = 3 * M.e(t, 5, 6.4), a = 1 - 2.5 * M.e(t, 7.5, 9.3), kk = M.e(t, 10.2, 11.1), i = t < 5 ? "b" : t < 7.3 ? "h" : t < 10.1 ? "a" : "k"; pose(a, b, h, kk, i); st.som = M.u(t, 12, 12.3);
      st.win = t < 7.3 ? fen(F_1, F_2, M.e(t, 0, 1.4)) : fen(F_2, F_3, M.e(t, 7.3, 8.6));
      st.hd = t < 2.4 ? [[{t:"−1,5", c:CO.a}, "·f(", {t:"2", c:CO.b}, "(x − ", {t:"3", c:CO.h}, ")) + ", {t:"1", c:CO.k}, " ?"], ["quatre gestes, dans l’ordre b, h, a, k"]] : i === "b" ? [[{t:"b = 2", c:CO.b}, " : largeurs ÷ 2"], ["f(2x) : chaque point est deux fois plus près de Oy", "deux fois plus près de Oy"]] : i === "h" ? [[{t:"h = 3", c:CO.h}, " : 3 vers la droite"], ["la largeur ne change plus"]] : i === "a" ? [[{t:"a = −1,5", c:CO.a}, " : ordonnées × (−1,5)"], ["le signe − retourne la courbe"]] : t < 12 ? [[{t:"k = 1", c:CO.k}, " : 1 vers le haut"], ["en dernier : tout monte de 1"]] : [["sommet : (1 ; 4) → (3,5 ; −5)"], ["3 + 1/2 = 3,5 et −1,5 × 4 + 1 = −5"]]; }
    function acte3(t){ var b = 1 + M.e(t, 1.6, 2.9), h = 3 * M.e(t, 6.6, 7.9), g = 6 * M.e(t, 3.3, 4.5); pose(1, b, h, 0, t < 3.2 ? "b" : "h"); st.gh = t < 3.3 ? null : {h:g, ok:t > 4.5}; st.win = fen(F_3, F_4, M.e(t, 0, 1.2));
      st.hd = t < 1.6 ? [["f(2x − 6) : décalée de 6 ?"], ["ou de 3 ?"]] : t < 3.2 ? [["f(2x) : largeurs ÷ 2"], ["d’abord la largeur"]] : t < 4.6 ? [["On essaie : 6 vers la droite"], ["la courbe rouge partirait de x = 6"]] : t < 6.6 ? [[{t:"Décalée de 6 ? Non", c:M.RD}], ["en x = 6 : 2·6 − 6 = 6, et non 0", "2·6 − 6 = 6, pas 0"]] : t < 8 ? [["2x − 6 = 2(x − ", {t:"3", c:CO.h}, ")"], ["on met 2 en évidence"]] : [["f(2x − 6) : décalée de ", {t:"3", c:CO.h}], ["2x − 6 = 0 quand x = 3"]]; }
    function pos(u, v, A, B, h, kk){ return [h + u / B, A * v + kk]; }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var B = bs.value, inn = p.x > a.L && p.x < a.R && p.y > a.T && p.y < a.B, F1 = TF[fs.value], hit = null;
      if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t === "drag"){ var d = st.drag, X = a.ix(p.x), Y = a.iy(p.y);
          if (d.m === "a"){ as.set(sn(D.clamp((Y - ks.value) / F1.ka[1], -3, 3))); st.act = "a"; } else if (d.m === "b"){ var w = X - hs.value, nb = Math.abs(w) < 0.05 ? 3 * (F1.kb[0] * w < 0 ? -1 : 1) : F1.kb[0] / w; nb = sn(D.clamp(nb, -3, 3)); if (!nb) nb = F1.kb[0] / w > 0 ? 0.25 : -0.25; bs.set(nb); st.act = "b"; }
          else { hs.set(sn(d.h + X - d.x)); ks.set(sn(d.k + Y - d.y)); if (Math.abs(X - d.x) > 0.2 || Math.abs(Y - d.y) > 0.2) st.act = Math.abs(X - d.x) >= Math.abs(Y - d.y) ? "h" : "k"; } k.redraw(); } return; }
      if (B !== 0){ if (G.hb && M.near(p, G.hb[0], G.hb[1], 22)) hit = "b"; if (G.ha && M.near(p, G.ha[0], G.ha[1], 22) && (hit !== "b" || M.near(p, G.ha[0], G.ha[1], Math.hypot(p.x - G.hb[0], p.y - G.hb[1])))) hit = "a"; if (!hit && inn){ var gy = as.value * F1.f(B * (a.ix(p.x) - hs.value)) + ks.value, near = M.near(p, G.hp[0], G.hp[1], 26); if (near || isFinite(gy) && (Math.abs(a.Y(gy) - p.y) < 22 || F1.plein && (p.y - a.Y(gy)) * (p.y - a.Y(ks.value)) < 0)) hit = "m"; else if (G.pts.some(function(z){ return M.near(p, z[0], z[1], 20); })) hit = "m"; } }
      if (t === "move"){ c.cv.style.cursor = hit === "a" ? "ns-resize" : hit === "b" ? "ew-resize" : hit ? "move" : "default"; return; }
      if (t === "down" && hit){ stop(); st.drag = {m:hit, x:a.ix(p.x), y:a.iy(p.y), h:hs.value, k:ks.value}; } });
    function cible(F1, A, B, h, kk){ var q = TG[ti], n = 0, bad = 0, x, u, v; for (var i = -240; i <= 240; i++){ x = i / 40 + 0.0013; u = A * F1.f(B * (x - h)) + kk; v = q[0] * F1.f(q[1] * (x - q[2])) + q[3]; if (isFinite(u) && isFinite(v)){ if (Math.abs(u) < 12 && Math.abs(v) < 12){ n++; if (Math.abs(u - v) > 0.06) bad++; } } else if (isFinite(u) !== isFinite(v)) bad++; } return n > 20 && !bad; }
    function render(ctx, W){
      var F1 = TF[fs.value], A = as.value, B = bs.value, h = hs.value, kk = ks.value, HL = M.halo(ctx), dk = D.dk(ctx), act = st.act, val = {a:A, b:B, h:h, k:kk}, i, fr = function(v){ return M.n(v, demo.on || st.film ? 1 : 2); }, okc = gd.value && B !== 0 && cible(F1, A, B, h, kk);
      function eff(p){ var v = val[p], z = Math.abs(v); if (p === "h") return v === 0 ? ["aucun décalage"] : [M.n(z, 2) + (v > 0 ? " vers la droite" : " vers la gauche")]; if (p === "k") return v === 0 ? ["aucun décalage"] : [M.n(z, 2) + (v > 0 ? " vers le haut" : " vers le bas")];
        if (p === "a") return v === 0 ? ["tout est aplati"] : v === 1 ? ["hauteurs inchangées"] : v === -1 ? ["retournée (haut-bas)"] : v < 0 ? ["ordonnées × (" + M.n(v, 2) + ")"] : ["hauteurs × " + M.n(z, 2)]; return v === 0 ? [isFinite(F1.f(0)) ? "fonction constante" : "g non définie"] : v === 1 ? ["largeurs inchangées"] : v === -1 ? ["retournée (gauche-droite)"] : (v < 0 ? ["abscisses ÷ (" + M.n(v, 2) + ")"] : ["largeurs ÷ " + M.n(z, 2)]); }
      var pa = F1.plein || act === "a" ? F1.ka : act === "b" ? F1.kb : F1.centre ? F1.ka : F1.kp, x1 = h + pa[0] / (B || 1), y1 = A * pa[1] + kk, hd = st.hd;
      if (!hd){ var E = eff(act), eP = M.ex(pa[0], 2) && M.ex(pa[1], 2) ? "" : "≈ ", e1 = M.ex(x1, 2) && M.ex(y1, 2) ? "" : "≈ "; hd = okc ? [[{t:"Cible atteinte", c:M.GR}], ["les deux courbes coïncident"]] : [{alt:E.map(function(z){ return [{t:act + " = " + M.n(val[act], 2), c:CO[act]}, " : " + z]; })}, B === 0 ? [isFinite(F1.f(0)) ? "b = 0 : g ne dépend plus de x" : "il faudrait f(0), qui n’existe pas"] : ["le point " + eP + "(" + M.n(pa[0], 2) + " ; " + M.n(pa[1], 2) + ") de f " + "devient " + e1 + "(" + M.n(x1, 2) + " ; " + M.n(y1, 2) + ")", eP + "(" + M.n(pa[0], 2) + " ; " + M.n(pa[1], 2) + ") → " + e1 + "(" + M.n(x1, 2) + " ; " + M.n(y1, 2) + ")"]]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- la formule et les quatre gestes, dans l'ordre ---- */
      var hc = 98; D.card(ctx, 10, y0, W - 20, hc); function pr(v){ return v < 0 ? "(" + fr(v) + ")" : fr(v); }
      var GN = M.pale(ctx); function nul(p){ return p === "a" || p === "b" ? val[p] === 1 : !val[p]; } function hl(p, t){ return {hl:[t], c:nul(p) && act !== p ? GN : CO[p], on:act === p}; }
      M.F(ctx, ["g(x) = ", hl("a", fr(A)), "·f(", hl("b", fr(B)), "(x" + (h < 0 ? " + " : " − "), hl("h", fr(Math.abs(h))), "))" + (kk < 0 ? " − " : " + "), hl("k", fr(Math.abs(kk)))], W / 2, y0 + 24, 22, {mw:W - 44});
      var L4 = [["b", B === 0 ? ["—"] : B < 0 ? ["abscisses ÷ " + pr(B), "absc. ÷ " + pr(B), "÷ " + pr(B)] : ["largeurs ÷ " + pr(B), "larg. ÷ " + pr(B), "÷ " + pr(B)]], ["h", ["décale de " + fr(h), "+ " + pr(h)]], ["a", A < 0 ? ["ordonnées × " + pr(A), "ord. × " + pr(A), "× " + pr(A)] : ["hauteurs × " + pr(A), "haut. × " + pr(A), "× " + pr(A)]], ["k", [(kk < 0 ? "descend de " : "monte de ") + fr(Math.abs(kk)), "+ " + pr(kk)]]], cw = (W - 20 - 16 - 3 * 14) / 4;
      L4.forEach(function(z, i){ var x = 18 + i * (cw + 14), y = y0 + 46, on = act === z[0], gn = nul(z[0]) && !on, col = CO[z[0]]; D.raw(ctx, function(){ D.rr(ctx, x, y, cw, 44, 8); ctx.fillStyle = on ? D.rgba(dk ? D.nhex(col) : col, dk ? 0.24 : 0.12) : dk ? "rgba(150,180,230,.06)" : "rgba(19,35,58,.035)"; ctx.fill(); }); ctx.strokeStyle = on ? col : D.LINE; ctx.lineWidth = on ? 2 : 1; D.rr(ctx, x, y, cw, 44, 8); ctx.stroke();
        D.T(ctx, (i + 1) + " · " + z[0], x + cw / 2, y + 13, {s:14, w:800, c:gn ? GN : col}); M.txt(ctx, z[1], x + cw / 2, y + 31, 13.5, cw - 8, {w:700, c:on ? D.INK : gn ? GN : D.MUT}); if (i) D.raw(ctx, function(){ D.line(ctx, [[x - 9.5, y + 17], [x - 4.5, y + 22], [x - 9.5, y + 27]], dk ? "#8a97aa" : "#8b95a4", 2); }); });
      /* ---- le graphe : dans la démo, la fenêtre est réglée par la scène ; sinon elle contient les points repères et reste figée pendant un glissé ---- */
      var gy = y0 + hc + 8; D.card(ctx, 10, gy, W - 20, H - 10 - gy); var Lx = 44, R = W - 24, T = gy + 24, Bo = H - 10 - 24, za, zb, zp; if (B){ za = pos(F1.ka[0], F1.ka[1], A, B, h, kk); zb = pos(F1.kb[0], F1.kb[1], A, B, h, kk); zp = pos(F1.kp[0], F1.kp[1], A, B, h, kk); }
      if (F1.plein){ var XS = [0, 3], YS = [0, 4, kk, 4 * A + kk], tg = TG[ti]; if (B) XS.push(h, h + 3 / B); if (od.value && B){ XS.push(h / B, (h + 3) / B); YS.push(A * kk, A * (4 + kk)); } if (gd.value){ XS.push(tg[2], tg[2] + 3 / tg[1]); YS.push(tg[3], 4 * tg[0] + tg[3]); }
        st.wt = [Math.min(-3.4, Math.min.apply(0, XS) - 0.7), Math.max(6.5, Math.max.apply(0, XS) + 0.7), Math.min(-1.4, Math.min.apply(0, YS) - 0.9), Math.max(5.2, Math.max.apply(0, YS) + 0.9)]; }
      else { var u0 = Math.min((R - Lx) / 11.8, (Bo - T) / 10.8), cx = D.clamp(h / 2 + 0.6, -2, 2), cy = D.clamp(kk / 2 + (F1.im && F1.im[1] > 1e8 && F1.im[0] > -1 ? (A < 0 ? -2.2 : 2.2) : 0), -3.5, 3.5), zz = [1, 1.25, 1.5, 2, 2.5, 3, 3.6].filter(function(z){ var wx = (R - Lx) / u0 * z / 2 - 0.8 * z, wy = (Bo - T) / u0 * z / 2 - 0.8 * z; return !B || [za, zb, zp].every(function(q){ return Math.abs(q[0] - cx) <= wx + 0.31 && Math.abs(q[1] - cy) <= wy + 0.31; }); })[0] || 3.6, hx = (R - Lx) / u0 * zz / 2, hy = (Bo - T) / u0 * zz / 2; st.wt = [cx - hx, cx + hx, cy - hy, cy + hy]; }
      if (!st.win) st.win = st.wt; var wn = st.win, bx = [Lx, T, R, Bo];
      var a = G.a = M.axes(ctx, {L:Lx, R:R, T:T, B:Bo, x0:wn[0], x1:wn[1], y0:wn[2], y1:wn[3], sx:Math.max(1, M.step((wn[1] - wn[0]) * 25 / (R - Lx))), sy:Math.max(1, M.step((wn[3] - wn[2]) * 24 / (Bo - T))), xl:"x", yl:"y"});
      function pieces(b, d){ return F1.P.map(function(q){ var u = d + q[0] / b, v = d + q[1] / b; return [Math.max(a.x0 - 0.2, Math.min(u, v)), Math.min(a.x1 + 0.2, Math.max(u, v))]; }).filter(function(q){ return q[1] > q[0]; }); }
      function tr(AA, BB, hh, kq, col, w, o){ if (!BB){ var f0 = F1.f(0); if (isFinite(f0)) M.curve(ctx, a, function(){ return AA * f0 + kq; }, [[a.x0, a.x1]], col, w, o); return; } M.curve(ctx, a, function(x){ return AA * F1.f(BB * (x - hh)) + kq; }, pieces(BB, hh), col, w, o); }
      function plein(AA, BB, hh, kq, col, al){ if (!F1.plein || !BB) return; M.clip(ctx, a, function(){ ctx.beginPath(); for (var j = 0; j <= 60; j++){ var u = 3 * j / 60, x = a.X(hh + u / BB), y = a.Y(AA * F1.f(u) + kq); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(col) : col, al); ctx.fill(); }); }); }
      var neu = {a:A, b:B, h:h, k:kk}; neu[act] = act === "a" || act === "b" ? 1 : 0; var same = neu[act] === val[act], isf = neu.a === 1 && neu.b === 1 && !neu.h && !neu.k;
      tr(1, 1, 0, 0, dk ? "#9aa6b8" : "#8a95a3", 2.4, {dash:[7, 5]}); plein(1, 1, 0, 0, "#8a95a3", 0.10);
      if (gd.value) tr(TG[ti][0], TG[ti][1], TG[ti][2], TG[ti][3], "#e07a1f", 6, {al:0.55});
      if (!same && !isf && B) tr(neu.a, neu.b, neu.h, neu.k, CO[act], 2, {dash:[3, 5], al:0.8});
      if (st.q > 0){ var q = st.q * (0.55 + 0.25 * Math.sin(st.T * 5)); [-3, 3].forEach(function(d){ ctx.save(); ctx.globalAlpha = q; tr(1, 1, d, 0, M.VI, 2.4, {dash:[4, 5]}); ctx.restore(); }); }
      if (st.gh){ plein(1, B, st.gh.h, 0, M.RD, 0.10); tr(1, B, st.gh.h, 0, M.RD, 2.8, {dash:[7, 5]}); }
      if (od.value && B){ M.curve(ctx, a, function(x){ return A * (F1.f(B * x - h) + kk); }, pieces(B, h / B), M.RD, 2.8, {dash:[7, 5]}); }
      plein(A, B, h, kk, okc ? M.GR : M.BL, dk ? 0.20 : 0.13); tr(A, B, h, kk, okc ? M.GR : M.BL, 4);
      /* flèches : effet du paramètre actif seul, point par point */
      G.pts = []; M.clip(ctx, a, function(){ if (B) F1.m.forEach(function(u){ var v = F1.f(u), z1 = pos(u, v, A, B, h, kk), z0 = pos(u, v, neu.a, neu.b, neu.h, neu.k), X1 = a.X(z1[0]), Y1 = a.Y(z1[1]), X0 = a.X(z0[0]), Y0 = a.Y(z0[1]); G.pts.push([X1, Y1]); var dl = Math.hypot(X1 - X0, Y1 - Y0); if (dl > 12) M.ob.push({p:[[X0, Y0], [X1, Y1]], w:2.4}); if (dl > 12) D.arrow(ctx, X0, Y0, X1 - (X1 - X0) * 7 / dl, Y1 - (Y1 - Y0) * 7 / dl, CO[act], 2.4, 10); ctx.fillStyle = CO[act]; if (!same){ ctx.beginPath(); ctx.arc(X0, Y0, 3, 0, 7); ctx.fill(); } M.dot(ctx, X1, Y1, M.BL, 4); }); });
      if (F1.centre && B){ var X0 = a.X(h), Y0 = a.Y(kk); M.dotline(ctx, X0, a.T, X0, a.B, D.MUT, 1.4); M.dotline(ctx, a.L, Y0, a.R, Y0, D.MUT, 1.4); }
      G.ha = G.hb = null; if (B){ G.hp = [a.X(zp[0]), a.Y(zp[1])]; G.ha = [a.X(za[0]), a.Y(za[1])]; G.hb = [a.X(zb[0]), a.Y(zb[1])];
        if (!demo.on && !st.film){ M.clip(ctx, a, function(){ M.grab(ctx, G.hp[0], G.hp[1], M.BL, st.T, "2"); M.grab(ctx, G.hb[0], G.hb[1], M.GR, st.T, "h"); M.grab(ctx, G.ha[0], G.ha[1], M.RD, st.T, "v"); }); }
      }
      /* ---- étiquettes, en dernier, à une place où rien ne passe ---- */
      function put(t, C, col, key, o){ o = o || {}; return M.put(ctx, t, C, {s:o.s || 15, c:col, halo:HL, box:bx, key:"tf" + key, must:o.must, g:3.5}); }
      if (st.q > 0.5) [-3, 3].forEach(function(d){ D.T(ctx, "?", a.X(d + 1.05), a.Y(1.7), {s:30, w:800, c:M.VI, halo:HL}); });
      /* le long d’une image de f : points u, d’un côté puis de l’autre */
      function bord(AA, BB, hh, kq, U, r){ var C = []; [1, -1].forEach(function(e){ U.forEach(function(u){ var q = pos(u, F1.f(u), AA, BB, hh, kq); if (!isFinite(q[1])) return; C.push([a.X(q[0]) + e * r, a.Y(q[1]) - (AA < 0 ? -4 : 4), e > 0 ? "left" : "right"]); }); }); return C; }
      if (F1.plein){ var id = A === 1 && B === 1 && !h && !kk;
        if (st.som){ ctx.save(); ctx.globalAlpha = st.som; M.dot(ctx, a.X(1), a.Y(4), dk ? "#9aa6b8" : "#6b7787", 5.5); M.dot(ctx, a.X(3.5), a.Y(-5), M.BL, 6); put("(1 ; 4)", M.tour(a.X(1), a.Y(4), 14, "h hd d hg"), D.INK, "s1", {s:16}); put("(3,5 ; −5)", M.tour(a.X(3.5), a.Y(-5), 13, "bd b d bg g hd"), M.BL, "s2", {s:16}); ctx.restore(); }
        if (!id) put("f", bord(1, 1, 0, 0, [2.2, 1.9, 2.5, 1.6, 0.3, 0.45, 1.3], 11).concat([[a.X(-0.35), a.Y(2.4)], [a.X(-0.35), a.Y(3.4)]]), D.MUT, "f", {s:17});
        if (B) put(id ? "f" : "g", bord(A, B, h, kk, [1.5, 1.8, 2.1, 1.25, 0.4, 0.25, 2.4], 12).concat(bord(A, B, h, kk, [1.5, 0.4, 2, 0.7], 24), bord(A, B, h, kk, [1.5, 1, 2, 0.4], 38), [1.5, 0.6, 2.4].map(function(u){ return [a.X(h + u / B), a.Y(kk) + (A < 0 ? -18 : 18), "center"]; })), M.BL, "g", {s:18}); if (st.gh && st.gh.ok) put("départ en 6", [[a.X(6), a.Y(0) + 17], [a.X(6), a.Y(0) + 30]], M.RD, "h"); }
      /* noms longs : au-dessus du cadre, où ne passe aucune courbe */
      var wd = a.R - a.L - 14, od1 = od.value && B, nf = F1.plein ? "" : M.pick(ctx, ["f(x) = " + F1.o + " (en gris)", "f : " + F1.o + " (gris)", "f : " + F1.o], 14, 800, od1 ? wd * 0.42 : wd); if (nf) D.T(ctx, nf, a.R, a.T - 12, {s:14, w:800, c:D.MUT, a:"right"});
      if (od1) M.txt(ctx, ["l’autre ordre : a·(f(bx − h) + k)", "a·(f(bx − h) + k)"], a.L + 8, a.T - 12, 14, wd - (nf ? D.tw(ctx, nf, 14, 800) + 10 : 0), {a:"left", c:M.RD});
      M.ob = null;
      /* ---- lectures ---- */
      function iv(l, r, ol, or){ return (l <= -1e8 ? "]−∞" : (ol ? "]" : "[") + M.n(l, 2)) + " ; " + (r >= 1e8 ? "+∞[" : M.n(r, 2) + (or ? "[" : "]")); } var f0 = F1.f(0), dm, im;
      if (B === 0){ dm = isFinite(f0) ? "ℝ" : "vide : f(0) n’existe pas"; im = isFinite(f0) ? "{" + M.n(A * f0 + kk, 2) + "}" : "—"; }
      else { dm = fs.value === "voile" ? iv(Math.min(h, h + 3 / B), Math.max(h, h + 3 / B)) : fs.value === "sqrt" || fs.value === "ln" ? (B > 0 ? iv(h, 1e9, fs.value === "ln") : iv(-1e9, h, true, fs.value === "ln")) : fs.value === "inv" ? "ℝ \\ {" + M.n(h, 2) + "}" : "ℝ";
        im = A === 0 ? "{" + M.n(kk, 2) + "}" : fs.value === "inv" ? "ℝ \\ {" + M.n(kk, 2) + "}" : fs.value === "ln" ? "ℝ" : F1.im[1] < 1e8 ? iv(Math.min(A * F1.im[0], A * F1.im[1]) + kk, Math.max(A * F1.im[0], A * F1.im[1]) + kk) : A > 0 ? iv(kk, 1e9, F1.ouv) : iv(-1e9, kk, true, F1.ouv); }
      ro.set(0, dm); ro.set(1, im); ro.set(2, B === 0 ? "—" : (M.ex(pa[0], 2) && M.ex(pa[1], 2) ? "" : "≈ ") + "(" + M.n(pa[0], 2) + " ; " + M.n(pa[1], 2) + ") → " + (M.ex(x1, 2) && M.ex(y1, 2) ? "" : "≈ ") + "(" + M.n(x1, 2) + " ; " + M.n(y1, 2) + ")");
      note(gd.value ? (okc ? "Les deux courbes coïncident. Retiens la méthode : d’abord la forme (a et b), puis la position (h et k)." : "Fais coïncider la courbe bleue avec la courbe orange : règle d’abord la forme (poignées rouge et verte), puis la position (attrape la courbe).")
        : B === 0 ? (isFinite(f0) ? "b = 0 : la formule ne dépend plus de x, g est constante." : "b = 0 : il faudrait f(0), qui n’existe pas ; g n’est définie nulle part.") : A === 0 ? "a = 0 : toutes les ordonnées sont multipliées par 0, g est constante et vaut k." : od.value ? (h === 0 && kk === 0 || A === 1 && B === 1 || (A === 1 || kk === 0) && (B === 1 || h === 0) ? "Ici les deux ordres donnent la même courbe : il faut une dilatation et une translation sur le même axe pour voir la différence." : "En rouge, l’ordre inversé : on décale d’abord, puis on dilate. La translation est dilatée elle aussi : les décalages valent h/b et a·k au lieu de h et k.")
        : "Flèches de couleur : l’effet du dernier paramètre touché, les trois autres restant fixés. Tire la poignée rouge sous la ligne y = k pour retourner la courbe.", gd.value ? (okc ? "ok" : "warn") : A === 0 || B === 0 ? "warn" : "");
    }
    function paint(){ c.go(render); }
    k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt);
      if (st.film){ var f = st.film, v = f.v, t = (f.t += dt); st.act = t < 1.5 ? "b" : t < 3 ? "h" : t < 4.5 ? "a" : "k"; bs.set(1 + (v[1] - 1) * M.e(t, 0.2, 1.3)); hs.set(v[2] * M.e(t, 1.6, 2.7)); as.set(1 + (v[0] - 1) * M.e(t, 3.1, 4.2)); ks.set(v[3] * M.e(t, 4.6, 5.7)); if (t > 5.8){ as.set(v[0]); bs.set(v[1]); hs.set(v[2]); ks.set(v[3]); st.film = null; } }
      if (!demo.on && !st.drag && st.win && st.wt) st.win = fen(st.win, st.wt, Math.min(1, dt * 5)); paint(); }).play();
  }
});

/* 2 ---- réciproque (refonte vague 7, version 2, 28/12/2026) : la machine f, la machine qui refait le chemin à l'envers, et le miroir y = x ---- */
var RC = {
  exp:  {o:"eˣ", f:Math.exp, g:Math.log, nf:["e^{x}"], ng:function(v){ return ["ln " + v]; }, gx:"ln x", lo:-2.6, hi:4.6, a:-2.2, b:1.5, x:1, inj:true, dom:"ℝ", img:"]0 ; +∞["},
  cube: {o:"x³", f:function(x){ return x * x * x; }, g:Math.cbrt, nf:["x^{3}"], ng:function(v){ return [{r:[v], i:"3"}]; }, gx:"∛x", lo:-3, hi:3, a:-1.4, b:1.4, x:1.2, inj:true, dom:"ℝ", img:"ℝ"},
  sq:   {o:"x²", f:function(x){ return x * x; }, g:Math.sqrt, nf:["x^{2}"], ng:function(v){ return [{r:[v]}]; }, gx:"√x", lo:-2.6, hi:4.6, a:-2.1, b:2.1, x:0.9, inj:false, ra:0, rb:2.1, P:[0, 9], rt:"x ≥ 0", dom:"[0 ; +∞[", img:"[0 ; +∞[", all:function(y){ return y > 1e-9 ? [Math.sqrt(y), -Math.sqrt(y)] : [0]; }},
  sin:  {o:"sin x", f:Math.sin, g:Math.asin, nf:["sin x"], ng:function(v){ return ["arcsin " + v]; }, gx:"arcsin x", lo:-3.5, hi:3.5, a:-3.1, b:3.1, x:0.9, inj:false, ra:-1.55, rb:1.55, P:[-Math.PI / 2, Math.PI / 2], rt:"−π/2 ≤ x ≤ π/2", dom:"[−π/2 ; π/2]", img:"[−1 ; 1]", inf:true, all:function(y){ var s = Math.asin(y); return y >= 0 ? [s, Math.PI - s] : [s, -Math.PI - s]; }},
  tan:  {o:"tan x", f:Math.tan, g:Math.atan, nf:["tan x"], ng:function(v){ return ["arctan " + v]; }, gx:"arctan x", lo:-3, hi:3, a:-1.2, b:1.2, x:0.9, inj:true, P:[-Math.PI / 2 + 1e-4, Math.PI / 2 - 1e-4], rt:"−π/2 < x < π/2", dom:"]−π/2 ; π/2[", img:"ℝ"}
};
SFA.sim({
  id: "um-c01-reciproque", ch: "c01", tag: "Fonction réciproque",
  titre: "La réciproque, c'est le graphe vu dans un miroir y = x",
  resume: "Une machine f transforme x en y. Existe-t-il une machine qui refait le chemin à l'envers ? Oui, si chaque y ne vient que d'un seul x : son graphe est celui de f basculé autour de la droite y = x.",
  but: "Suis le jeton : la machine f transforme x en y, la machine f⁻¹ ramène y à x. Sur le graphe, glisse le point bleu ou le point vert. Enlève la restriction : un même y vient alors de plusieurs x, et le retour devient impossible.",
  aRetenir: "Sur un intervalle où elle est injective (par exemple strictement monotone), f admet une réciproque f⁻¹ : f⁻¹(f(x)) = x et f(f⁻¹(y)) = y. Le domaine de f⁻¹ est l'image de f. Dans un repère orthonormé, les graphes de f et f⁻¹ sont symétriques par rapport à la droite y = x.",
  piege: "x² n'a pas de réciproque sur ℝ : 2 et −2 donnent tous les deux 4, et √(x²) = |x|, pas x. Pour sin, on restreint à [−π/2 ; π/2] pour définir arcsin. Et f⁻¹ n'est pas 1/f.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, th:1, r:1, hd:null, up:1, dn:1, ov:null, cy:0, drag:null, sait:true}, G = {}, tick = M.clock();
    var fs = k.select("Fonction f", [["exp", "eˣ"], ["cube", "x³"], ["sq", "x²"], ["sin", "sin x"], ["tan", "tan x"]], "sq", function(v){ stop(); neuf(v); });
    var rs = k.toggle("Restreindre f pour qu'elle soit injective", true, stop), rsE = M.last(k), mi = k.toggle("Montrer la réciproque (miroir y = x)", true, stop);
    var xs = k.slider("Valeur x qui entre dans f", -2.1, 2.1, 0.05, 0.9, "", stop);
    k.button("Basculer dans le miroir", function(){ stop(); mi.set(true); st.th = 0; }, true);
    var demo = M.demo(k, [{d:18.8, f:acte1}, {d:12.4, f:acte2}]);
    var ro = k.readouts(["x", "y = f(x)", "Horizontale à la hauteur f(x) : points communs", "f⁻¹(f(x))"]), note = M.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; st.ov = null; st.up = st.dn = 1; st.cy = 0; st.sait = true; } }
    function neuf(v){ var F1 = RC[v]; rs.set(true); mi.set(true); if (st.th < 0.5) st.th = 0; M.range(xs, rs.value && F1.ra != null ? F1.ra : F1.a, rs.value && F1.rb != null ? F1.rb : F1.b); xs.set(F1.x); st.cy = 0; }
    function cas(v, r, m, x){ if (fs.value !== v){ fs.set(v); } var F1 = RC[v]; rs.set(r); mi.set(m > 0.5); st.r = null; xs.el.min = r && F1.ra != null ? F1.ra : F1.a; xs.el.max = r && F1.rb != null ? F1.rb : F1.b; xs.set(x); st.th = m; }
    /* ---- démo : x² (deux entrées, même sortie : pas de retour ; on restreint ; on bascule), puis eˣ. Un résultat ne s’écrit qu’une fois le jeton arrivé, et l’image reste alors immobile 2 s ---- */
    function acte1(t){ var x = t < 2.5 ? 2 : t < 9 ? -2 : t < 16.4 ? 2 : M.keys(t, [[16.4, 2], [17.4, 0.7], [18.6, 1.7]]); x = Math.round(x * 10) / 10;
      cas("sq", t > 9, M.u(t, 10.6, 12.8), x); st.r = M.u(t, 9, 10); st.sait = t >= 12.8;
      st.up = t < 2.5 ? M.u(t, 0.1, 2.1) : t < 5.3 ? M.u(t, 2.6, 4) : 1; st.dn = t < 5.3 ? 0 : t < 9 ? M.u(t, 5.3, 6.8) : t < 12.9 ? 0 : M.u(t, 12.9, 14.3); st.ov = t < 2.5 ? "a" : t < 9 ? "b" : t < 12.9 ? "c" : null;
      st.hd = t < 2.5 ? [["x^{2} = 4 : que vaut x ?"], ["la machine f élève au carré", "f élève au carré"]] : t < 4 ? [["Et si x = −2 ?"], ["même machine, autre entrée"]] : t < 5.3 ? [["(−2)^{2} = 4 aussi"], ["deux entrées différentes, la même sortie", "deux entrées, la même sortie"]]
        : t < 6.9 ? [["Et le retour ?"], ["on renvoie 4 dans l’autre sens"]] : t < 9 ? [[{t:"4 → 2 ou −2 ?", c:M.RD}], ["impossible de revenir : f n’est pas injective", "f n’est pas injective : pas de retour"], {t:"pas de réciproque", c:M.RD}]
        : t < 10.6 ? [["On ne garde que x ≥ 0"], ["chaque y ne vient plus que d’un seul x"]] : t < 12.9 ? [["On bascule autour de y = x"], ["x et y échangent leurs rôles"]]
        : t < 14.4 ? [["f^{−1}(4) = ", {r:["4"]}, " = ?"], ["la réciproque de x² sur [0 ; +∞[ est √x"], {t:"x ≥ 0", c:M.GR}] : t < 16.4 ? [["f^{−1}(4) = ", {r:["4"]}, " = 2"], ["un seul retour possible : 2"], {t:"x ≥ 0", c:M.GR}] : [["f^{−1}(f(x)) = x"], ["aller puis retour : on retrouve toujours x", "aller puis retour : on retrouve x"], {t:"x ≥ 0", c:M.GR}]; }
    function acte2(t){ var x = t < 9.9 ? 1 : M.keys(t, [[9.9, 1], [10.9, -1.2], [12.1, 1.4]]); x = Math.round(x * 20) / 20; cas("exp", true, M.u(t, 5.9, 8.1), x); st.r = 1; st.sait = t >= 8.1; st.up = M.u(t, 0.1, 1.8); st.dn = t < 8.2 ? 0 : M.u(t, 8.2, 9.8); st.ov = t < 1.9 ? "a" : t < 5.9 ? "h" : t < 8.1 ? "c" : null; st.hy = M.keys(t, [[1.9, 0.3], [3.1, 4.2], [3.9, Math.E]]); st.hx = t >= 3.9 ? 1 : null;
      st.hd = t < 1.9 ? [["Et e^{x} ?"], ["la machine f : x devient e^{x}"]] : t < 3.9 ? [["Combien de x pour un y ?"], ["une horizontale balaie les hauteurs y > 0", "on balaie les hauteurs y > 0"]] : t < 5.9 ? [["e^{x} : un seul x par y"], ["chaque horizontale y > 0 coupe la courbe une fois", "chaque y > 0 est atteint une seule fois"], {t:"injective", c:M.GR}] : t < 8.1 ? [["On bascule autour de y = x"], ["x et y échangent leurs rôles"]]
        : t < 9.9 ? [["f^{−1} = ln"], ["domaine de ln : ]0 ; +∞[, l’image de e^{x}", "domaine de ln : l’image de e^{x}"], {t:"réciproque", c:M.GR}] : [["ln(e^{x}) = x"], ["aller puis retour : on retrouve toujours x", "aller puis retour : on retrouve x"], {t:"réciproque", c:M.GR}]; }
    c.ptr(function(t, p){ var a = G.a, F1 = RC[fs.value]; if (!a) return; var q = G.p, dP = Math.hypot(p.x - q[0], p.y - q[1]), dQ = G.q ? Math.hypot(p.x - G.q[0], p.y - G.q[1]) : 1e9, inn = p.x > a.L && p.x < a.R && p.y > a.T && p.y < a.B;
      if (t === "move"){ c.cv.style.cursor = Math.min(dP, dQ) < 26 ? "grab" : inn ? "pointer" : "default"; return; }
      if (t === "down" && inn){ stop(); st.drag = dQ < dP ? "q" : "p"; } if (t === "up"){ st.drag = null; return; }
      if (st.drag){ xs.set(Math.round((st.drag === "q" ? a.iy(p.y) : a.ix(p.x)) * 20) / 20); st.cy = 0; k.redraw(); } });
    function render(ctx, W){
      /* y à 4 décimales : x va de 0,05 en 0,05, le carré est alors exact et le retour redonne bien le x écrit (dans la démo de eˣ, 2 décimales suffisent) */
      var F1 = RC[fs.value], res = F1.inj || rs.value, x = xs.value, y = F1.f(x), HL = M.halo(ctx), dk = D.dk(ctx), th = st.th, many = !res, ant = many ? F1.all(y) : [x], d2 = demo.on && fs.value === "exp" ? 2 : 4, yt = M.n(y, d2), xt = M.n(x, 2), ye = M.eq(y, d2), ya = M.ap(y, d2), i;
      if (fs.value === "sq" && many) ant = Math.abs(x) < 1e-9 ? [0] : [Math.abs(x), -Math.abs(x)];
      var plus = many && ant.length > 1, hd = st.hd;
      if (!hd) hd = plus ? [[{t:ya + " → " + ant.map(function(v){ return M.ap(v, 2); }).join(" ou ") + (F1.inf ? "…" : "") + " ?", c:M.RD}], ["plusieurs x donnent ce même y : f n’est pas injective", "plusieurs x pour ce y : pas de retour"], {t:"pas de réciproque", c:M.RD}]
        : many ? [["0 ne vient que de 0"], ["mais les autres y viennent de deux x : f n’est pas injective", "mais f n’est pas injective sur ℝ"], {t:"pas de réciproque", c:M.RD}]
        : [["f^{−1}(", {t:yt, c:M.AM}, ") " + ye + " " + xt], ["l’aller donne " + ya + ", le retour redonne " + xt, "aller : " + ya + " ; retour : " + xt], {t:F1.rt || "injective", c:M.GR}];
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- les deux machines ; circuit fermé si le retour est possible, sortie en fourche sinon ---- */
      var hm = 156; D.card(ctx, 10, y0, W - 20, hm); var xL = 52, xR = W - 52, yA = y0 + 38, yB = y0 + 114, cx = W / 2, bw = D.clamp(W * 0.37, 128, 186), bh = 50, ew = 18;
      var U = st.up, V = st.dn, fk = plus ? D.ease(M.u(V, 0.4, 0.56)) : 0, xf = cx - bw / 2 - Math.min(26, (cx - bw / 2 - xL) * 0.35), dy = 21;
      function tuyau(fn, al){ if (al <= 0.01) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = al; ctx.lineCap = "butt"; ctx.lineJoin = "round"; [[ew, dk ? "#33425a" : "#c3ccd8"], [ew - 3, dk ? "#233147" : "#e3e8ef"], [ew * 0.4, dk ? "#2b3b54" : "#f1f4f8"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.beginPath(); fn(); ctx.stroke(); }); ctx.restore(); }); }
      function demi(sx, xx){ ctx.moveTo(cx, yA); ctx.arcTo(xx, yA, xx, yB, 24); ctx.arcTo(xx, yB, cx, yB, 24); ctx.lineTo(cx, yB); }
      tuyau(function(){ demi(1, xR); }, 1); tuyau(function(){ demi(-1, xL); }, 1 - fk);
      tuyau(function(){ ctx.moveTo(xL, yA); ctx.lineTo(cx, yA); }, fk); tuyau(function(){ [-1, 1].forEach(function(z){ ctx.moveTo(cx, yB); ctx.lineTo(xf, yB); ctx.bezierCurveTo(D.lerp(xf, xL, 0.5), yB, D.lerp(xf, xL, 0.45), yB + z * dy, xL, yB + z * dy); }); }, fk);
      var fl = (st.T * 26) % 26, q; function chev(x, y, s){ D.raw(ctx, function(){ D.line(ctx, [[x - 3 * s, y - 4.5], [x + 2 * s, y], [x - 3 * s, y + 4.5]], dk ? "rgba(200,215,240,.6)" : "rgba(19,35,58,.38)", 1.8); }); }
      for (q = xL + 26 + fl; q < xR - 22; q += 26) if (Math.abs(q - cx) > bw / 2 + 5) chev(q, yA, 1); if (!plus && st.ov !== "a") for (q = xR - 26 - fl; q > xL + 22; q -= 26) if (Math.abs(q - cx) > bw / 2 + 5) chev(q, yB, -1);
      /* jeton aller, jeton retour ; un jeton s’efface en entrant dans une machine et reste toujours dans la carte */
      var xe = xL + (xR - xL) * D.ease(U), xb = xR - (xR - xL) * D.ease(V), ink = M.INK, go = U > 0.001 && (U < 1 || V <= 0.001);
      function fond(t, x){ var w = M.pillW(ctx, t, 16) / 2; return D.clamp((Math.abs(x - cx) - bw / 2 - w + 8) / (w * 0.4), 0, 1); }
      function jeton(t, x, y, col, al){ var w = M.pillW(ctx, t, 16) / 2; M.pill(ctx, t, D.clamp(x, 16 + w, W - 16 - w), y, col, 16, al); }
      if (go){ var tg = xe < cx ? xt : ya; jeton(tg, xe, yA, xe < cx ? ink : M.AM, fond(tg, xe)); } else jeton(xt, xL, yA, ink, 0.45);
      if (V > 0.001 && !(plus && xb < cx)){ var tr = xb > cx ? ya : xt; jeton(tr, xb, yB, xb > cx ? M.AM : ink, fond(tr, xb)); }
      if (V > 0.001 && plus && xb < cx){ var g = D.ease(D.clamp((xf - xb) / (xf - xL), 0, 1)); [[-1, ant[1]], [1, ant[0]]].forEach(function(z){ var t0 = M.ap(z[1], 2); jeton(t0, xb, yB + z[0] * dy * g, M.RD, Math.min(fond(t0, xb), M.u(g, 0, 0.35))); }); }
      function boite(y, L, col, bad){ D.box(ctx, cx - bw / 2, y - bh / 2, bw, bh, "#eef2f7", 11); ctx.strokeStyle = col; ctx.lineWidth = 2.4; D.rr(ctx, cx - bw / 2 + 1, y - bh / 2 + 1, bw - 2, bh - 2, 10); if (bad) ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]); M.F(ctx, L, cx, y + 1, 19, {c:col, mw:bw - 16}); }
      boite(yA, ["f(x) = "].concat(F1.nf), M.BL); if (many || (demo.on && !st.sait)) boite(yB, ["f^{−1} ?"], demo.on && fk < 0.5 ? D.MUT : M.RD, true); else boite(yB, ["f^{−1}(y) = "].concat(F1.ng("y")), M.GR);
      if (!F1.inj || F1.rt) M.txt(ctx, res ? F1.rt : "x réel quelconque", cx, (yA + yB) / 2 + 0.5, 13.5, bw + 20, {c:res ? M.GR : D.MUT, w:800});
      if (fk < 0.5) D.T(ctx, "x", xL - 24, (yA + yB) / 2, {s:17, w:800, c:ink}); D.T(ctx, "y", xR + 24, (yA + yB) / 2, {s:17, w:800, c:M.AM});
      /* ---- le graphe et le miroir (même unité sur les deux axes) ---- */
      var gy = y0 + hm + 8; D.card(ctx, 10, gy, W - 20, H - 10 - gy); var L = 44, R = W - 24, T1 = gy + 12, B = H - 10 - 24, sp0 = F1.hi - F1.lo, un = Math.min((R - L) / sp0, (B - T1) / sp0), mx = (F1.lo + F1.hi) / 2, hx = (R - L) / un / 2, hy = (B - T1) / un / 2;
      var a = G.a = M.axes(ctx, {L:L, R:R, T:T1, B:B, x0:mx - hx, x1:mx + hx, y0:mx - hy, y1:mx + hy, sx:1, sy:1}), bx = [a.L, a.T, a.R, a.B];
      var ang = Math.PI * D.ease(th), cs = Math.cos(ang), sn = Math.sin(ang), rr = D.ease(st.r == null ? (res ? 1 : 0) : st.r), lo = F1.lo + 0.1, hi = F1.hi - 0.1;
      /* rotation dans l’espace autour de y = x, avec une légère perspective ; un point trop loin de la droite passerait derrière l’œil : on ne le trace pas */
      function flip(u, v){ var m = (u + v) / 2, d = (u - v) / 2, w = 1 + 0.09 * sn * d; if (w < 0.35) return [NaN, NaN]; m = mx + (m - mx) / w; d *= cs / w; return [m + d, m - d]; }
      M.clip(ctx, a, function(){ if (th > 0.001 && th < 0.999) [[[lo, lo], [hi, hi], [hi, lo]], [[lo, lo], [hi, hi], [lo, hi]]].forEach(function(P, j){ ctx.beginPath(); P.forEach(function(z, i){ var f = flip(z[0], z[1]); if (i) ctx.lineTo(a.X(f[0]), a.Y(f[1])); else ctx.moveTo(a.X(f[0]), a.Y(f[1])); }); ctx.closePath(); ctx.fillStyle = D.rgba(M.GR, dk ? 0.16 : (cs > 0) === (j === 0) ? 0.13 : 0.08); ctx.fill(); ctx.strokeStyle = D.rgba(M.GR, 0.16); ctx.lineWidth = 1; ctx.stroke(); });
        D.line(ctx, [[a.X(a.x0), a.Y(a.x0)], [a.X(a.x1), a.Y(a.x1)]], D.MUT, 1.8, [8, 5]); });
      var all = fs.value === "tan" ? F1.P : [a.x0, a.x1], P1 = res && F1.P ? F1.P : all, cut = !F1.inj;
      if (cut && rr < 1 || cut && res){ M.curve(ctx, a, F1.f, [[a.x0, F1.P[0]], [F1.P[1], a.x1]], M.BL, D.lerp(3.4, 2, rr), {al:D.lerp(1, 0.3, rr), dash:rr > 0.5 ? [4, 5] : null}); M.curve(ctx, a, F1.f, [F1.P], M.BL, 3.6); } else M.curve(ctx, a, F1.f, [P1], M.BL, 3.6);
      var gc = th >= 0.999 && many ? M.RD : M.GR; if (th > 0.001) M.curve(ctx, a, F1.f, [many ? [a.x0, a.x1] : P1], gc, 3.6, {mp:flip, dash:many ? [7, 5] : null, n:500});
      /* chemins : aller en encre puis ambre, retour sur la courbe verte */
      function traj(P, u, col0, col1){ var Q = P.map(function(z){ return [a.X(z[0]), a.Y(z[1])]; }), l1 = Math.hypot(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), l2 = Math.hypot(Q[2][0] - Q[1][0], Q[2][1] - Q[1][1]), z = u * (l1 + l2), e = Math.min(1, z / (l1 || 1)); D.line(ctx, [Q[0], [D.lerp(Q[0][0], Q[1][0], e), D.lerp(Q[0][1], Q[1][1], e)]], col0, 2.4, [6, 4]); if (z > l1){ e = Math.min(1, (z - l1) / (l2 || 1)); D.line(ctx, [Q[1], [D.lerp(Q[1][0], Q[2][0], e), D.lerp(Q[1][1], Q[2][1], e)]], col1, 2.4, [6, 4]); } }
      var fin = th >= 0.999, px = a.X(x), py = a.Y(y), hz = st.ov === "h";
      if (st.ov === "b" && st.up < 1 && V <= 0) M.dot(ctx, a.X(2), a.Y(4), M.BL, 6.5);
      if (th <= 0.001 && !hz || fin){ traj([[x, 0], [x, y], [0, y]], U, ink, M.AM); if (V > 0.001 && fin && !many) traj([[y, 0], [y, x], [0, x]], V, M.AM, ink); else if (V > 0.001 && !fin) ant.forEach(function(v){ traj([[0, y], [v, y], [v, 0]], V, M.AM, many ? M.RD : ink); }); }
      if (hz){ var hh = a.Y(st.hy), xh = F1.g(st.hy); D.line(ctx, [[a.L, hh], [a.R, hh]], M.AM, 2.2, [7, 5]); if (st.hx) D.line(ctx, [[a.X(xh), hh], [a.X(xh), a.Y(0)]], ink, 2.4, [6, 4]); M.dot(ctx, a.X(xh), hh, st.hx ? M.BL : M.AM, st.hx ? 7 : 6); }
      if (many && fin && plus){ D.line(ctx, [[a.X(y), a.T], [a.X(y), a.B]], M.RD, 1.8, [4, 4]); ant.forEach(function(v){ M.dot(ctx, a.X(y), a.Y(v), M.RD, 6); }); }
      if (plus && (th < 0.001 || fin)) { if (V > 0.001 || !demo.on){ D.line(ctx, [[a.L, py], [a.R, py]], M.RD, 1.8, [4, 4]); ant.forEach(function(v){ M.dot(ctx, a.X(v), py, M.RD, 6); }); if (F1.inf) [ant[0] - 2 * Math.PI, ant[1] - 2 * Math.PI, ant[0] + 2 * Math.PI, ant[1] + 2 * Math.PI].forEach(function(v){ if (v > a.x0 && v < a.x1) M.dot(ctx, a.X(v), py, M.RD, 5); }); } }
      G.p = [px, py]; G.q = null; var vis = !hz && (U > 0.42 || !demo.on);
      if (vis && th > 0.001 && !many){ var Q = flip(x, y), qx = a.X(Q[0]), qy = a.Y(Q[1]), m2 = (x + y) / 2; D.line(ctx, [[px, py], [qx, qy]], D.MUT, 1.5, [3, 4]); if (fin && Math.abs(x - y) * un > 34){ [[(x + m2) / 2, (y + m2) / 2], [(y + m2) / 2, (x + m2) / 2]].forEach(function(z){ var X0 = a.X(z[0]), Y0 = a.Y(z[1]); D.line(ctx, [[X0 - 4, Y0 + 4], [X0 + 4, Y0 - 4]], D.MUT, 1.8); }); } M.dot(ctx, qx, qy, M.GR, 7); if (fin) G.q = [qx, qy]; }
      if (vis){ if (!demo.on) M.grab(ctx, px, py, M.BL, st.T); else M.dot(ctx, px, py, M.BL, 7); }
      /* ---- étiquettes, en dernier, chacune à une place où ne passe ni courbe, ni droite, ni point ---- */
      function P2(u, v, ddx, ddy, al){ return [a.X(u) + ddx, a.Y(v) + ddy, al]; } var o0 = {s:15, halo:HL, box:bx};
      function put(t, C, col, key, o){ return M.put(ctx, t, C, {s:(o && o.s) || 15, c:col, halo:HL, box:bx, key:"rc" + key, must:o && o.must, g:3}); }
      if (hz && st.hx){ put("1", [P2(1, 0, 0, 15), P2(1, 0, 14, 15, "left")], ink, "h1"); put("≈ 2,72", [P2(0, Math.E, -9, -14, "right"), P2(0, Math.E, -9, 14, "right")], M.AM, "h2"); }
      if (fin || th <= 0.001){ var av = !hz && (U > 0.02 || !demo.on), sg = y >= 0 ? 1 : -1;
        if (av) put(xt, [P2(x, 0, 0, 15 * sg), P2(x, 0, 14, 15 * sg, "left"), P2(x, 0, -14, 15 * sg, "right"), P2(x, 0, 12, -13 * sg, "left"), P2(x, 0, -12, -13 * sg, "right"), P2(x, 0, 20, 30 * sg, "left"), P2(x, 0, -20, 30 * sg, "right")], ink, "x");
        if (vis && U > 0.95){ var sd = x > 0 ? 1 : -1; put(ya, [P2(0, y, -9 * sd, 0, sd > 0 ? "right" : "left"), P2(0, y, -9 * sd, -14, sd > 0 ? "right" : "left"), P2(0, y, -9 * sd, 14, sd > 0 ? "right" : "left"), P2(0, y, 9 * sd, -14, sd > 0 ? "left" : "right"), P2(0, y, 9 * sd, 14, sd > 0 ? "left" : "right"), P2(0, y, -9 * sd, -30, sd > 0 ? "right" : "left"), P2(0, y, -9 * sd, 30, sd > 0 ? "right" : "left")], M.AM, "y"); } }
      put("y = x", [P2(-1.3, -1.3, 12, 16, "left"), P2(-1.7, -1.7, 12, 16, "left"), P2(-0.9, -0.9, 12, 16, "left"), P2(-1.3, -1.3, -12, -14, "right"), P2(3, 3, 14, 16, "left"), P2(3.4, 3.4, 14, 16, "left"), P2(2.4, 2.4, 14, 16, "left"), P2(-2.1, -2.1, -12, -14, "right"), P2(2.4, 2.4, -12, -14, "right"), P2(3.6, 3.6, -12, -14, "right"), P2(-2.1, -2.1, 12, 16, "left"), P2(1.9, 1.9, 14, 16, "left")], D.MUT, "d", {s:14});
      /* nom d’une courbe : le long de la courbe, dessous puis dessus */
      function nom(t, g, X, col, key, u, w){ var C = []; X.forEach(function(z){ var v = g(z); if (isFinite(v)) C.push(P2(z, v, u, w, u ? (u > 0 ? "left" : "right") : "center")); }); X.forEach(function(z){ var v = g(z); if (isFinite(v)) C.push(P2(z, v, -u, -w - 3, u ? (u > 0 ? "right" : "left") : "center")); }); X.forEach(function(z){ var v = g(z); if (isFinite(v)) C.push(P2(z, v, -u * 1.8, w, u ? (u > 0 ? "right" : "left") : "center")); }); put(t, C, col, key, {s:17}); }
      if (fin && !many) nom(["f^{−1}"], F1.g, fs.value === "sin" ? [0.72, 0.6, -0.7, 0.4, -0.5, 0.85] : fs.value === "cube" || fs.value === "tan" ? [2.4, 2, 1.7, -2, 2.8, -2.4] : [3, 3.4, 2.6, 2.2, 4, 1.8, 4.4], M.GR, "g", 0, 25);
      if (fs.value === "sin") nom("f", F1.f, res ? [1.1, 0.7, -0.8, -1.2] : [2.2, 1.9, -1, 1.2, -2.2, 2.6], M.BL, "f", 14, -12); else { var hz1 = [3.4, 2.9, 3.8, 2.4, 1.9, 1.4, 4.2, 1].filter(function(v){ return v < a.y1 - 0.2; }).concat([-1.6, -2]), C = []; [[-13, 0, "right"], [13, 2, "left"]].forEach(function(z){ hz1.forEach(function(v){ if (v < 0 && fs.value !== "cube" && fs.value !== "tan") return; var u = fs.value === "sq" ? Math.sqrt(v) : F1.g(v); C.push(P2(u, v, z[0], z[1], z[2])); }); }); put("f", C, M.BL, "f", {s:17}); }
      M.ob = null;
      /* ---- lectures ---- */
      var nb = many ? (F1.inf ? "une infinité" : plus ? "2 points" : "1 point") : "1 point"; ro.set(0, xt); ro.set(1, ya); ro.set(2, nb); ro.set(3, many ? "impossible à définir" : xt);
      M.show(rsE, !F1.inj);
      note(many ? (fs.value === "sq" ? "f(−x) = f(x) : 0 ne vient que de 0, mais chaque y > 0 a deux antécédents. Le graphe basculé (rouge) coupe des verticales en deux points : ce n’est pas le graphe d’une fonction." : "Sur ℝ, sin prend chaque valeur de [−1 ; 1] une infinité de fois. Le graphe basculé (rouge) n’est pas le graphe d’une fonction : on se restreint à [−π/2 ; π/2].")
        : "Domaine de f" + (F1.inj && fs.value !== "tan" ? "" : " (restreinte)") + " : " + F1.dom + ". Image de f : " + F1.img + ". Pour f⁻¹, c’est l’inverse : domaine " + F1.img + ", image " + F1.dom + "." + (fs.value === "sq" ? " Sur ]−∞ ; 0], la réciproque serait −√x." : ""), many ? "warn" : "ok");
    }
    function paint(){ c.go(render); }
    k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on) demo.step(dt); else { st.th = mi.value ? Math.min(1, st.th + dt / 1.6) : Math.max(0, st.th - dt / 1.0); st.r = null; var F1 = RC[fs.value]; if (F1.ra != null){ var a0 = rs.value ? F1.ra : F1.a, b0 = rs.value ? F1.rb : F1.b; if (+xs.el.min !== a0 || +xs.el.max !== b0) M.range(xs, a0, b0); }
        if (!st.drag) st.cy += dt; var u = st.cy % 5.2; st.up = st.cy < 0.05 ? 1 : M.u(u, 0.2, 1.9); st.dn = st.cy < 0.05 ? 1 : M.u(u, 2.2, 3.9); if (st.drag){ st.up = st.dn = 1; } } paint(); }).play();
  }
});
})();
(function(){
var P = SFA.draw.palette, F = SFA.fmt, D = SFA.draw, PI = Math.PI;
function simpson(f, a, b, n){ n = n || 600; if (n % 2) n++; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
function dd(f, x, h){ h = h || 1e-5; return (f(x + h) - f(x - h)) / (2 * h); }
function cl(x, a, b){ return Math.max(a, Math.min(b, x)); }
function lab(c, s, x, y, col, size, al, bg){ D.text(c, s, x, y, {color: col || P.ink, size: size || 13, align: al || "center", math: true, weight: 600, bg: bg}); }
function pt(c, ax, x, y, col, r){ var ctx = c.ctx, X = ax.X(x), Y = ax.Y(y); ctx.beginPath(); ctx.arc(X, Y, (r || 5) + 2, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.beginPath(); ctx.arc(X, Y, r || 5, 0, 7); ctx.fillStyle = col; ctx.fill(); }
function vl(c, ax, x, col, dash, w){ D.line(c, ax.X(x), ax.T, ax.X(x), ax.B, col, w || 1.5, dash || [5, 4]); }
function hl(c, ax, y, col, dash, w){ D.line(c, ax.L, ax.Y(y), ax.R, ax.Y(y), col, w || 1.5, dash || [5, 4]); }
function curve(c, ax, fx, fy, t0, t1, col, w, dash, n){ var ctx = c.ctx; n = n || 500; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; if (dash) ctx.setLineDash(dash); ctx.beginPath(); var st = false; for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t); if (!isFinite(x) || !isFinite(y)){ st = false; continue; } if (!st){ ctx.moveTo(ax.X(x), ax.Y(y)); st = true; } else ctx.lineTo(ax.X(x), ax.Y(y)); } ctx.stroke(); ctx.restore(); }
function fillArea(c, ax, f, g, a, b, col){ var ctx = c.ctx, n = 240; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); for (var i = 0; i <= n; i++){ var x = a + (b - a) * i / n; ctx.lineTo(ax.X(x), ax.Y(f(x))); } for (i = n; i >= 0; i--){ x = a + (b - a) * i / n; ctx.lineTo(ax.X(x), ax.Y(g(x))); } ctx.closePath(); ctx.fill(); ctx.restore(); }
/* ---- aides de la refonte (novembre 2026) : dessin et graphe côte à côte (empilés sur téléphone), repère dans une boîte, poignées ---- */
function lay2(c, wide, tall){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? tall : wide; r0(); }; c.resize(); }
function split2(c, f, g){ var W = c.W, H = c.H; if (W < 560){ var h = Math.round(H * (g || f)); return [{x:0, y:0, w:W, h:h}, {x:0, y:h, w:W, h:H - h}]; } var w = Math.round(W * f); return [{x:0, y:0, w:w, h:H}, {x:w, y:0, w:W - w, h:H}]; }
function axIn(c, b, o){ var q = {}, key; for (key in o) q[key] = o[key]; q.l = b.x + (o.l || 46); q.r = c.W - b.x - b.w + (o.r || 14); q.t = b.y + (o.t || 16); q.b = c.H - b.y - b.h + (o.b || 34); return D.axes(c, q); }
function rnd(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hnd(c, x, y, col, txt){ if (!isFinite(x) || !isFinite(y)) return; var ctx = c.ctx; D.glow(c, x, y, 20, col, 0.3); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.stroke(); ctx.restore(); D.dot(c, x, y, 7, col); if (txt) D.text(c, txt, x + 15, y - 15, {size:10.5, color:col, align:"left", weight:700, halo:true}); }
function frame(c, b, title, col){ D.panel(c, b.x + 4, b.y + 4, b.w - 8, b.h - 8, {shadow:false, fill:"rgba(248,250,252,.9)", title:title, titleColor:col}); }
/* repère dans une boîte avec graduations choisies : o.xt / o.yt = [[valeur, "texte"], …] */
function axBox(c, b, o){
  var L = b.x + (o.l || 40), R = b.x + b.w - (o.r || 12), T = b.y + (o.t || 14), B = b.y + b.h - (o.b || 28), ctx = c.ctx;
  var ax = {x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, L: L, R: R, T: T, B: B};
  ax.X = function(x){ return L + (x - o.x0) / (o.x1 - o.x0) * (R - L); }; ax.Y = function(y){ return B - (y - o.y0) / (o.y1 - o.y0) * (B - T); };
  ax.ix = function(px){ return o.x0 + (px - L) / (R - L) * (o.x1 - o.x0); }; ax.iy = function(py){ return o.y0 + (B - py) / (B - T) * (o.y1 - o.y0); };
  var y0p = (!o.xb && o.y0 <= 0 && o.y1 >= 0) ? ax.Y(0) : B, x0p = (o.x0 <= 0 && o.x1 >= 0) ? ax.X(0) : L;
  ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "#eef1f5"; ctx.beginPath();
  (o.xt || []).forEach(function(t){ var p = Math.round(ax.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); });
  (o.yt || []).forEach(function(t){ var p = Math.round(ax.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
  ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(L, y0p); ctx.lineTo(R, y0p); ctx.moveTo(x0p, T); ctx.lineTo(x0p, B); ctx.stroke();
  ctx.font = "600 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#7b8694"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  (o.xt || []).forEach(function(t){ if (t[1]) ctx.fillText(t[1], ax.X(t[0]), Math.min(B, y0p) + 5); });
  ctx.textAlign = "right"; ctx.textBaseline = "middle"; (o.yt || []).forEach(function(t){ if (t[1]) ctx.fillText(t[1], x0p - 5, ax.Y(t[0])); });
  ctx.font = "700 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e";
  if (o.xl){ ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText(o.xl, R, y0p - 4); }
  if (o.yl){ ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(o.yl, x0p + 6, T); }
  ctx.restore(); return ax;
}
/* 3 ---- exp / ln, échelle semi-log ---- */
var DATA3 = [[0, 520], [1, 770], [2, 1190], [3, 1690], [4, 2650], [5, 3790], [6, 5900], [7, 8450], [8, 12600]];
/* <v8 um-c01-exp-ln> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : la boîte de Petri se peuple, la courbe s'envole ; quand l'échelle verticale devient logarithmique, elle se redresse en droite */
var VB = "#a63d74", COMPT = [520, 770, 1190, 1690, 2650, 3790, 5900, 8450, 12600];
function alea(s){ s = s % 2147483647; return function(){ s = s * 16807 % 2147483647; return s / 2147483647; }; }
SFA.sim({
  id: "um-c01-exp-ln", ch: "c01", tag: "Exponentielle et logarithme",
  titre: "Exponentielle, logarithme et papier semi-logarithmique",
  resume: "Une culture de bactéries se divise sous tes yeux. En échelle logarithmique, sa courbe se redresse en droite : sa pente donne le facteur b, puis le temps de doublement.",
  but: "Passe de l'échelle linéaire à l'échelle logarithmique et regarde la courbe se redresser. Glisse ensuite les deux ronds bleus pour poser la droite N = N₀·bᵗ sur les points : tu lis b et le temps de doublement. Glisse ailleurs dans le graphe pour remonter le temps.",
  aRetenir: "bˣ = e<sup>x ln b</sup>. log<sub>b</sub> x = ln x / ln b est la réciproque de bˣ (b > 0, b ≠ 1). Pour x, y > 0 : ln(xy) = ln x + ln y ; ln(xʸ) = y ln x. Une croissance exponentielle N = N₀bᵗ devient une droite sur échelle log : log N = log N₀ + t·log b (ordonnée à l'origine log N₀, pente log b). Temps de doublement = ln 2 / ln b.",
  piege: "ln(x + y) ≠ ln x + ln y. Et sur une échelle logarithmique, des écarts égaux représentent des rapports égaux (×10), pas des différences égales : le zéro n'y existe pas.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 28, G = null, T0 = 0, wake = 3, drag = null, graine = 1;
    var st = {h: 0, m: 0, N0: 300, b: 1.2, run: true}, dd = COMPT.slice();
    var sc = k.seg("Échelle verticale du graphe", [["log", "logarithmique"], ["lin", "linéaire"]], "log", function(){ stop(); });
    var sb = k.slider("Base b (facteur par heure)", 0.5, 2.5, 0.01, 1.2, "", function(){ stop("b"); }), sn = k.slider("Effectif de départ N₀", 50, 1500, 10, 300, "", function(){ stop("n"); });
    k.button("Lancer / arrêter la culture", function(){ var d = demo.on; stop(); if (!d && st.h >= 8){ st.h = 0; st.run = true; } else st.run = !st.run; wake = 2; }, true);
    k.button("Nouvelle culture", function(){ graine++; var r = alea(graine * 7919), q = 1.3 + 0.55 * r(), n = 150 + 650 * r(); stop(); dd = []; for (var t = 0; t <= 8; t++) dd.push(Math.round(n * Math.pow(q, t) * Math.exp(0.1 * (r() - 0.5)))); st.h = 0; st.run = true; sb.set(1.2); sn.set(300); lire(); });
    var demo = D.demo(k, function(){ dd = COMPT.slice(); drive(0); }), ro = k.readouts(["Taux continu k = ln b", "Doublement ln 2 / ln b", "Écart moyen aux points", "Comptage à t"]), nt = D.note(k);
    function lire(){ st.b = +sb.value; st.N0 = +sn.value; }
    function stop(q){ if (demo.on){ if (q !== "b") sb.set(Math.round(st.b * 100) / 100); if (q !== "n") sn.set(Math.round(st.N0 / 10) * 10); st.run = st.h < 8; } demo.stop(); lire(); wake = 3; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ st.h = 8 * D.u(t, 0.2, 6.8); st.m = D.ease(D.u(t, 8, 10.2)); sc.set(t < 9 ? "lin" : "log"); var q = D.ease(D.u(t, 13.2, 15)); st.b = Math.round(D.lerp(120, 149, q)) / 100; st.N0 = Math.round(D.lerp(30, 52, q)) * 10; sb.set(st.b); sn.set(st.N0); }
    var TI = [[0, "Est-ce une exponentielle ?", ""],
      [3.2, [["Chaque heure : ", D.INK], ["× 1,5 environ", VB]], ["la courbe monte de plus en plus vite"]],
      [7.4, "On change l'échelle verticale", ["une même hauteur = une même multiplication", "même hauteur = même multiplication"]],
      [10.6, [["La courbe devient ", D.INK], ["une droite", D.BLUE]], ["× 1,5 environ chaque heure : marches presque égales", "× 1,5 environ : marches presque égales"]],
      [15.3, [["Sa pente donne ", D.INK], ["b ≈ 1,49", D.BLUE]], ["le nombre est multiplié par 1,49 chaque heure", "multiplié par 1,49 chaque heure"]],
      [19.2, [["N double toutes les ", D.INK], ["1 h 44", D.GREEN]], ["ln 2 / ln 1,49 ≈ 1,74 h"]],
      [23.4, [["Oui : une ", D.INK], ["droite en échelle log", D.BLUE]], ["toute exponentielle s'y redresse en droite"]]];
    /* ---- colonies : chaque bâtonnet naît contre un voisin ---- */
    var R0 = alea(4211), CE = [], GR = [[-0.42, -0.34], [0.38, 0.22], [-0.12, 0.5], [0.16, -0.52], [-0.62, 0.24], [0.66, -0.26], [0.02, 0.02], [0.5, 0.62]], i;
    for (i = 0; i < 300; i++){ var px, py, ess = 0, best = null, bd = -1; if (i < GR.length){ px = GR[i][0]; py = GR[i][1]; } else { for (ess = 0; ess < 14; ess++){ var q = CE[Math.floor(R0() * i)], a = R0() * 6.283, r = 0.085 + 0.03 * R0(), x = q.x + Math.cos(a) * r, y = q.y + Math.sin(a) * r, mn = 9; if (Math.hypot(x, y) > 0.88) continue; CE.forEach(function(z){ mn = Math.min(mn, Math.hypot(z.x - x, z.y - y)); }); if (mn > bd){ bd = mn; best = [x, y]; } if (mn > 0.066) break; } if (!best) best = [q.x * 0.95, q.y * 0.95]; px = best[0]; py = best[1]; } CE.push({x: px, y: py, a: R0() * 3.1416}); }
    function vrai(t){ var j = Math.min(7, Math.floor(t)), f = D.clamp(t - j, 0, 1); return dd[j] * Math.pow(dd[j + 1] / dd[j], f); }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), h = null; if (!G) return; wake = 4;
      G.h.forEach(function(z){ if (Math.hypot(z[1] - p.x, z[2] - p.y) < 28) h = z[0]; }); if (!h && p.x > G.L - 10 && p.x < G.R + 14 && p.y > G.T && p.y < G.B + 20) h = "t";
      if (type === "move"){ c.cv.style.cursor = h === "t" ? "ew-resize" : h ? "ns-resize" : "default"; return; }
      if (type === "down" && h){ stop(); drag = h; if (h === "t") st.run = false; }
      if (type === "drag" && drag){ if (drag === "t") st.h = D.clamp(G.ix(p.x), 0, 8); else { var v = Math.max(1, G.iv(p.y)); if (drag === "n") sn.set(D.clamp(Math.round(v / 10) * 10, 50, 1500)); else sb.set(D.clamp(Math.round(Math.pow(v / st.N0, 1 / 8) * 100) / 100, 0.5, 2.5)); lire(); } }
      if (type === "up") drag = null; render(); });
    /* ---- la boîte de Petri, vue de trois quarts ---- */
    function boite(ctx, cx, cy, rx, ry, N, Nmax, actif){ var dk = D.dk(ctx), e = rx * 0.13, k0 = ry / rx;
      D.raw(ctx, function(){ function el(y, r){ ctx.beginPath(); ctx.ellipse(cx, y, r, r * k0, 0, 0, 6.2832); }
        ctx.save(); ctx.filter = "blur(8px)"; ctx.fillStyle = dk ? "rgba(0,0,0,.55)" : "rgba(40,55,85,.26)"; ctx.beginPath(); ctx.ellipse(cx + 5, cy + e + 9, rx * 1.03, ry * 1.03, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        /* paroi de verre */
        ctx.beginPath(); ctx.ellipse(cx, cy + e, rx, ry, 0, 0, 3.1416); ctx.lineTo(cx - rx, cy); ctx.ellipse(cx, cy, rx, ry, 0, 3.1416, 0, true); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - rx, 0, cx + rx, 0, dk ? [[0, "#3c5478"], [0.25, "#6d8ab4"], [0.5, "#2c4265"], [0.85, "#55719a"], [1, "#30476b"]] : [[0, "#b9cadc"], [0.22, "#f3f8fc"], [0.5, "#cad8e6"], [0.85, "#eef4fa"], [1, "#adc0d4"]]); ctx.fill();
        /* gélose : tranche dorée derrière le verre, puis surface */
        ctx.save(); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse(cx, cy + e - 2, rx * 0.975, ry * 0.975, 0, 0, 3.1416); ctx.lineTo(cx - rx * 0.975, cy + e * 0.45); ctx.ellipse(cx, cy + e * 0.45, rx * 0.975, ry * 0.975, 0, 3.1416, 0, true); ctx.closePath(); ctx.fillStyle = dk ? "#a88b43" : "#e3c675"; ctx.fill(); ctx.restore();
        el(cy, rx); ctx.fillStyle = dk ? "#4d678f" : "#e9f0f7"; ctx.fill(); el(cy + 2, rx * 0.95); ctx.fillStyle = D.rad(ctx, cx - rx * 0.3, cy - ry * 0.4, 0, rx * 1.3, dk ? [[0, "#8d7a48"], [1, "#5b4c27"]] : [[0, "#fdf4d6"], [1, "#ecd596"]]); ctx.fill();
        ctx.save(); el(cy + 2, rx * 0.95); ctx.clip(); ctx.lineWidth = 5; ctx.strokeStyle = dk ? "rgba(20,15,0,.35)" : "rgba(150,115,40,.28)"; ctx.beginPath(); ctx.ellipse(cx, cy + 6, rx * 0.955, ry * 0.955, 0, 3.1416, 6.2832); ctx.stroke(); ctx.restore();
        /* bactéries */
        var nb = Math.min(300, N / (Nmax / 300)), n = Math.ceil(nb), s = rx * 0.9, l = 0.030, w = 0.020, C = dk ? ["#5c1b3f", "#e070a8", "#ffc0de"] : ["#6c1f49", "#b5477f", "#e79cc2"], j, z;
        for (var pas = 0; pas < 3; pas++){ ctx.beginPath(); for (j = 0; j < n; j++){ z = CE[j]; var f = j < n - 1 ? 1 : Math.max(0.35, nb - j), ca = Math.cos(z.a), sa = Math.sin(z.a), X = cx + z.x * s, Y = cy + 2 + z.y * s * k0, g = pas === 2 ? 0 : pas ? 0 : 1.5; var ax = ca * l * s * f, ay = sa * l * s * f * k0, vib = actif && j > n - 9 ? Math.sin(T0 * 9 + j) * 0.5 : 0; ctx.moveTo(X - ax + vib, Y - ay + g - (pas === 2 ? w * s * 0.35 : 0)); ctx.lineTo(X + ax + vib, Y + ay + g - (pas === 2 ? w * s * 0.35 : 0)); } ctx.lineCap = "round"; ctx.strokeStyle = C[pas]; ctx.lineWidth = w * s * (pas === 2 ? 0.5 : pas ? 1.75 : 2.05); ctx.stroke(); }
        /* bord et reflet */
        ctx.strokeStyle = dk ? "#a9c1e4" : "#8fa6bf"; ctx.lineWidth = 1.5; el(cy, rx); ctx.stroke(); ctx.lineWidth = 1; el(cy + 1, rx * 0.955); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(cx, cy + 1, rx * 0.89, ry * 0.89, 0, 3.6, 4.25); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, cy + e * 0.55, rx, ry, 0, 2.25, 2.6); ctx.stroke(); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), B = st.b, N0 = st.N0, m = st.m, Nmax = dd[8], Nn = Math.round(vrai(st.h) / 10) * 10, Td = B > 1.0001 ? Math.log(2) / Math.log(B) : NaN, i;
      var fini = st.h >= 7.999, droite = !on || t > 13, err = 0, ne = 0; dd.forEach(function(v, j){ if (j <= st.h + 1e-6){ err += Math.abs(Math.log(N0 * Math.pow(B, j) / v)); ne++; } }); err = (Math.exp(err / ne) - 1) * 100; var bon = fini && err < 5;
      function hm(z){ var mn = Math.round(z * 60); return mn < 60 ? mn + " min" : Math.floor(mn / 60) + " h" + (mn % 60 ? " " + ("0" + mn % 60).slice(-2) : ""); }
      if (on && t < 3.2){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, h[1], 24, 46.5, W - 48, {s: mob ? 25 : 29, w: 800, a: "left"}); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (!fini) D.head(ctx, W, [["Après " + D.nz(st.h, 1) + " h : ", D.INK], [D.fx(Nn, 0), VB]], ["bactéries comptées ; les points s'ajoutent heure par heure", "les points s'ajoutent heure par heure"]);
      else if (bon) D.head(ctx, W, [["N double toutes les ", D.INK], [hm(Td), D.GREEN]], ["la droite suit les points : N ≈ " + D.fx(N0, 0) + " × " + D.nz(B, 2) + "^{t}"]); else D.head(ctx, W, [[m > 0.5 ? "Pose la droite " : "Pose la courbe ", D.BLUE], ["sur les points", VB]], ["glisse les deux ronds bleus ; écart moyen " + D.fx(err, 0) + " %", "glisse les deux ronds bleus"]);
      /* la boîte et le compteur */
      var rx = Math.min(W * 0.335, 168), ry = Math.min(70, rx * 0.56), cx = 20 + rx, cy = 90 + 78; boite(ctx, cx, cy, rx, ry, vrai(st.h), Nmax, on ? st.h < 8 : st.run);
      var bx = cx + rx + (mob ? 12 : 22), bw = W - 12 - bx, by = 104; D.card(ctx, bx, by, bw, 62); D.T(ctx, "temps", bx + bw / 2, by + 16, {s: 13, c: D.MUT}); D.T(ctx, D.fx(st.h, 1) + " h", bx + bw / 2, by + 41, {s: mob ? 20 : 25, w: 800});
      D.card(ctx, bx, by + 72, bw, 62); D.T(ctx, "bactéries", bx + bw / 2, by + 88, {s: 13, c: D.MUT}); D.T(ctx, D.fx(Nn, 0), bx + bw / 2, by + 113, {s: mob ? 17.5 : 25, w: 800, c: VB}); D.fit(ctx, ["1 bâtonnet ≈ " + D.fx(Nmax / 300, 0) + " bactéries"], cx, 274, W - 40, {s: 12.6, w: 600, c: D.MUT});
      /* le graphe */
      var y0 = 288, L = 74, R = W - 34, T = y0 + 42, Bt = VH - 46, lo = 2, hi = Math.log10(Nmax * 1.5), ym = Nmax * 1.12; if (dd[0] < 160) lo = 1.7;
      function X(z){ return L + z / 8 * (R - L); } function yl(v){ return Bt - v / ym * (Bt - T); } function yg(v){ return Bt - (Math.log10(Math.max(v, 1e-6)) - lo) / (hi - lo) * (Bt - T); } function Y(v){ return D.lerp(yl(v), yg(v), m); }
      D.card(ctx, 10, y0, W - 20, VH - y0 - 8); D.T(ctx, "nombre N", 24, y0 + 19, {s: 14, w: 800, c: VB, a: "left"});
      if (!on || t > 15.1) D.T(ctx, "N = " + D.fx(N0, 0) + " × " + D.nz(B, 2) + "^{t}", W - 26, y0 + 19, {s: mob ? 16 : 18, w: 800, c: D.BLUE, a: "right"});
      D.raw(ctx, function(){ var g = dk ? "130,160,210," : "19,35,58,", e, mm, v; for (i = 0; i <= 8; i++) D.line(ctx, [[X(i), T], [X(i), Bt]], "rgba(" + g + (dk ? 0.15 : 0.07) + ")", 1);
        if (m > 0) for (e = Math.floor(lo); e <= 5; e++) for (mm = 1; mm <= 9; mm++){ v = mm * Math.pow(10, e); if (Math.log10(v) < lo - 1e-9 || Math.log10(v) > hi) continue; D.line(ctx, [[L, Y(v)], [R, Y(v)]], "rgba(" + g + (m * (mm === 1 ? (dk ? 0.5 : 0.3) : (dk ? 0.17 : 0.085))) + ")", mm === 1 ? 1.5 : 1); } });
      var pas = D.nice(ym / 4.2), v; ctx.save(); ctx.globalAlpha = 1 - D.u(m, 0, 0.4); if (m < 0.4) for (v = 0; v < ym; v += pas){ D.raw(ctx, function(){ D.line(ctx, [[L, yl(v)], [R, yl(v)]], dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.08)", 1); }); if (on || Math.abs(yl(v) - D.clamp(Y(N0), T - 4, Bt)) > 17) D.T(ctx, D.fx(v, 0), L - 8, yl(v), {s: 12.8, w: 600, c: D.MUT, a: "right"}); } ctx.restore();
      ctx.save(); ctx.globalAlpha = D.u(m, 0.6, 1); if (m > 0.6) for (i = Math.ceil(lo); i <= hi; i++) if (on || Math.abs(Y(Math.pow(10, i)) - D.clamp(Y(N0), T - 4, Bt)) > 17) D.T(ctx, D.fx(Math.pow(10, i), 0), L - 8, Y(Math.pow(10, i)), {s: 13.5, w: 800, c: D.INK, a: "right"}); ctx.restore();
      D.raw(ctx, function(){ D.line(ctx, [[L, T - 6], [L, Bt], [R + 8, Bt]], dk ? "#8a97aa" : "#5f6b7a", 1.5); }); for (i = 0; i <= 8; i++) D.T(ctx, String(i), X(i), Bt + 13, {s: 13, w: 600, c: D.MUT}); D.T(ctx, "temps t (h)", R + 6, Bt + 30, {s: 13, w: 700, c: D.MUT, a: "right"});
      G = {L: L, R: R, T: T, B: Bt, h: [], ix: function(p){ return (p - L) / (R - L) * 8; }, iv: function(p){ return m > 0.5 ? Math.pow(10, lo + (Bt - p) / (Bt - T) * (hi - lo)) : (Bt - p) / (Bt - T) * ym; }};
      /* un cran de dix */
      function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
      if (on) part(D.u(t, 9.9, 10.3) * (1 - D.u(t, 12.8, 13.1)), function(){ var x = R + 1; D.arrow(ctx, x, Y(1000), x, Y(10000) + 2, D.ORANGE, 3, 10); D.T(ctx, "× 10", x - 9, (Y(1000) + Y(10000)) / 2 + 26, {s: 17, w: 800, c: D.OTX, a: "right"}); });
      /* droite réglable */
      ctx.save(); ctx.beginPath(); ctx.rect(L, T - 8, R - L + 10, Bt - T + 8); ctx.clip();
      if (droite) part(on ? D.u(t, 13, 13.4) : 1, function(){ var P = []; for (i = 0; i <= 120; i++) P.push([X(i / 15), D.clamp(Y(N0 * Math.pow(B, i / 15)), T - 900, Bt + 900)]); D.line(ctx, P, D.BLUE, 4); });
      /* doublements */
      if (Td > 0.25 && (on ? t > 19.2 && t < 23.6 : bon)) part(on ? 1 - D.u(t, 23.1, 23.5) : 1, function(){ var z = 0, n = N0, j = 0, q; while (z + Td <= 8.01 && j < 12){ q = on ? D.u(t, 19.3 + j * 0.55, 19.8 + j * 0.55) : 1; if (q > 0){ D.line(ctx, [[X(z), Y(n)], [X(z + Td * Math.min(1, q * 2)), Y(n)]], D.GREEN, 2.6); if (q > 0.5) D.line(ctx, [[X(z + Td), Y(n)], [X(z + Td), D.lerp(Y(n), Y(2 * n), q * 2 - 1)]], D.GREEN, 2.6); } z += Td; n *= 2; j++; } });
      /* marches d'une heure, toutes de même hauteur */
      if (on) part(D.u(t, 10.6, 11) * (1 - D.u(t, 13.6, 14.2)), function(){ for (i = 0; i < 8; i++) if (t > 10.7 + i * 0.22) D.line(ctx, [[X(i), Y(dd[i])], [X(i + 1), Y(dd[i])], [X(i + 1), Y(dd[i + 1])]], VB, 2, [4, 3]); });
      /* trace des comptages */
      var P2 = [], n2 = Math.max(2, Math.round(st.h * 12)); for (i = 0; i <= n2; i++) P2.push([X(st.h * i / n2), Y(vrai(st.h * i / n2))]); ctx.save(); ctx.globalAlpha = droite ? 0.35 : 0.9; D.line(ctx, P2, VB, 3); ctx.restore(); ctx.restore();
      dd.forEach(function(v, j){ if (j > st.h + 1e-6) return; D.raw(ctx, function(){ D.disc(ctx, X(j), Y(v), 7, dk ? "#16243a" : "#ffffff"); }); D.disc(ctx, X(j), Y(v), 5.4, VB); });
      if (!fini){ D.raw(ctx, function(){ D.disc(ctx, X(st.h), Y(vrai(st.h)), 8, dk ? "#16243a" : "#ffffff"); }); D.dot(ctx, X(st.h), Y(vrai(st.h)), VB, 6); }
      if (on) part(D.u(t, 20.4, 20.8) * (1 - D.u(t, 23.1, 23.5)), function(){ var n = N0 * 4, z = Td * 2; D.T(ctx, "× 2", X(z + Td) + 9, (Y(n) + Y(2 * n)) / 2 + 5, {s: 18, w: 800, c: D.GREEN, a: "left"}); D.T(ctx, "1 h 44", X(z + Td / 2), Y(n) + 15, {s: 15, w: 800, c: D.GREEN}); });
      if (on) part(D.u(t, 3.4, 3.8) * (1 - D.u(t, 7.2, 7.6)), function(){ for (i = 4; i < 8; i++) if (st.h >= i + 1) D.T(ctx, "× 1,5", X(i + 0.5) - 23, (Y(dd[i]) + Y(dd[i + 1])) / 2 - 11, {s: 13.5, w: 800, c: VB}); });
      /* poignées */
      if (!on){ [["n", 0, N0], ["b", 8, N0 * Math.pow(B, 8)]].forEach(function(z){ var x = X(z[1]), y = D.clamp(Y(z[2]), T + 6, Bt - 7); G.h.push([z[0], x, y]); D.appel(ctx, x, y, 11, D.BLUE, T0); D.dot(ctx, x, y, D.BLUE, 9); D.raw(ctx, function(){ D.disc(ctx, x, y, 3.6, D.nt(ctx, D.BLUE)); }); }); }
      V.end();
      /* cases et note */
      var vu = !on || t > 15; ro.set(0, vu ? D.fx(Math.log(B), 3) + " h⁻¹" : "?"); ro.set(1, !vu ? "?" : B > 1.0001 ? D.nz(Td, 2) + " h" : B < 0.9999 ? "jamais (b < 1)" : "jamais (b = 1)"); ro.set(2, vu ? D.fx(err, 1) + " %" : "?"); ro.set(3, D.fx(Nn, 0) + " (t = " + D.fx(st.h, 1) + " h)");
      if (Math.abs(B - 1) < 1e-4) nt("b = 1 : la fonction est constante ; le logarithme de base 1 n'existe pas.", "warn");
      else if (on) nt(t < 7.4 ? "Valeurs d'exemple. En échelle linéaire, la croissance paraît lente, puis explosive." : t < 13 ? "En échelle logarithmique, des hauteurs égales représentent des rapports égaux." : t < 19.2 ? "log N = log N₀ + t·log b : c'est l'équation d'une droite. Son ordonnée à l'origine est log N₀, sa pente log b." : "N₀·bᵗ double quand bᵗ = 2, donc pour t = ln 2 / ln b.");
      else if (!fini) nt("Les comptages s'ajoutent heure par heure. Glisse dans le graphe pour avancer ou remonter le temps.");
      else if (bon) nt("b ≈ " + D.nz(B, 2) + " par heure, donc k = ln b ≈ " + D.fx(Math.log(B), 3) + " h⁻¹ : le nombre double toutes les ln 2 / ln b ≈ " + D.nz(Td, 2) + " h.", "ok");
      else nt("Le rond de gauche règle N₀ (ordonnée à l'origine), celui de droite règle b (la pente)." + (m < 0.5 ? " C'est bien plus facile en échelle logarithmique." : ""), "warn"); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; } var z = sc.value === "log" ? 1 : 0; if (st.m !== z){ st.m = z > st.m ? Math.min(z, st.m + dt / 1.2) : Math.max(z, st.m - dt / 1.2); wake = 2; } if (st.run){ st.h = Math.min(8, st.h + dt * 1.1); if (st.h >= 8) st.run = false; wake = 2; } if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c01-exp-ln> */

/* 4 ---- trigonométrie ---- */
/* <v8 um-c01-trigo> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une grande roue en miniature, une mire qui lit la hauteur de la nacelle rouge, et dessous la sinusoïde qui se trace ; A, B, C et D se règlent dans le dessin */
var Q = D.Q, PI = Math.PI, P4 = 4 * Math.PI, CA = "#a85a00", CB = "#0f7a5c", CC = "#6236c4", CD = "#1a5fa8", CR = "#c8372d", DEF = [1.5, 1, 0, 0], VH = 620;
/* courbes à retrouver : [A, B, C, D] */
var CIB = [null, [1, 2, 0, 0], [1.5, 0.5, 1, 0.5], [2, 1, -1, -1], [0.8, 3, 0.5, 0.3], [1.2, 1.5, -2, 0.6]];
SFA.sim({
  id: "um-c01-trigo", ch: "c01", tag: "Fonctions trigonométriques",
  titre: "Du cercle à la sinusoïde : amplitude, période, phase",
  resume: "Une grande roue tourne : la hauteur de sa nacelle rouge trace y = D + A·sin(B(t − C)). Rayon, vitesse, retard, hauteur de l'axe : chaque lettre se voit sur la roue et sur la courbe.",
  but: "Glisse la maquette pour la tourner. Attrape un rond de couleur : sur la courbe, la crête règle A, le bout de la période règle B, le passage à mi-hauteur, en montant, règle C ; sur la roue, l'axe règle D. Tu peux aussi tirer la nacelle rouge.",
  aRetenir: "y = D + A sin(B(t − C)) : amplitude |A| (rayon de la roue), période 2π/|B|, fréquence |B|/2π, décalage dans le temps C (déphasage : B·C), valeur moyenne D (hauteur de l'axe). Applications : rythme circadien, pression artérielle, courant alternatif, oscillations de population.",
  piege: "Dans sin(Bt − φ), le décalage dans le temps est φ/B, pas φ. Et sin(2t) a une période π, pas 4π.",
  build: function(k, S){
    var c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 30, T0 = 0, G = {H: []}, mem = {}, orb = Q.orbite(c), st = {p: DEF.slice(), tau: 0, play: true, gh: 0, q: 0, z: 0, trace: null, fin: 0}, drag = null;
    var PAS = [0.1, 0.25, 0.1, 0.1], MI = [0.5, 0.5, -3, -1], MA = [2, 4, 3, 1];
    var SL = [k.slider("Amplitude A (rayon)", 0.5, 2, 0.1, 1.5, "", function(v){ regle(0, v); }), k.slider("Pulsation B", 0.5, 4, 0.25, 1, "rad/unité", function(v){ regle(1, v); }), k.slider("Décalage C", -3, 3, 0.1, 0, "", function(v){ regle(2, v); }), k.slider("Ligne médiane D", -1, 1, 0.1, 0, "", function(v){ regle(3, v); })];
    var cib = k.select("Courbe à retrouver", [["0", "aucune"], ["1", "courbe 1"], ["2", "courbe 2"], ["3", "courbe 3"], ["4", "courbe 4"], ["5", "courbe 5"]], "0", function(){ stop(); });
    k.button("Lecture / pause", function(){ var o = demo.on; stop(); st.play = o ? false : !st.play; }, true); k.button("Revenir à t = 0", function(){ stop(); st.tau = 0; });
    var demo = D.demo(k, function(){ cib.set("0"); orb.remet(); drive(0); }), ro = k.readouts(["Période 2π/B", "Fréquence B/2π", "Hauteur y(t)", "Crête à crête 2A"]), nt = D.note(k);
    function regle(i, v){ stop(); st.p[i] = +v; }
    function pose(i, v){ v = +D.clamp(Math.round(v / PAS[i]) * PAS[i], MI[i], MA[i]).toFixed(2); st.p[i] = v; SL[i].set(v); }
    function stop(){ if (demo.on){ for (var i = 0; i < 4; i++) pose(i, st.p[i]); st.play = true; } demo.stop(); st.trace = null; st.gh = 0; st.q = 0; }
    function f1(v){ return D.nz(v, 1); } function f2(v){ return D.nz(v, 2); } function yy(p, t){ return p[3] + p[0] * Math.sin(p[1] * (t - p[2])); }
    /* ---- démo : chaque étape change une seule lettre ; tout l'état vient du temps ---- */
    var F = [[0.2, 6.6], [7.9, 11.3], [12.1, 15.7], [16.5, 20], [20.9, 24.5]];
    function drive(t){ function e(a, b){ return D.ease(D.u(t, a, b)); } var p = DEF.slice(), j = 0;
      p[0] = D.lerp(D.lerp(1.5, 0.8, e(6.9, 7.7)), 1.5, e(11.3, 11.9)); p[1] = t > 11.6 && t < 15.9 ? 2 : 1; p[3] = D.lerp(D.lerp(0, 0.5, e(15.8, 16.4)), 0, e(20.1, 20.7)); p[2] = D.lerp(D.lerp(0, 2, e(20.1, 20.7)), 0, e(24.7, 25.3));
      st.p = p; SL.forEach(function(s, i){ s.set(p[i]); }); F.forEach(function(f, n){ if (t >= f[0]) j = n; });
      st.tau = t > 25.3 ? (t - 25.3) * 2 : P4 * D.u(t, F[j][0], F[j][1]); st.trace = t > 24.5 || (t > F[j][1] && j < 4) ? null : st.tau; if (t > 24.5 && t < 25.3) st.tau = P4;
      st.gh = t < 7 ? 0 : t < 24.6 ? 1 : 0; st.q = t < 6.9 ? 0 : t < 11.3 ? 1 : t < 15.8 ? 2 : t < 20.1 ? 4 : t < 24.7 ? 3 : 5; }
    var TI = [[0, "Que dessine une grande roue ?"],
      [3.2, [["La hauteur "], ["ondule", CR]], ["la mire note la hauteur de la nacelle rouge", "on note la hauteur de la nacelle"]],
      [7.7, [["Rayon 0,8 : "], ["amplitude 0,8", CA]], ["la hauteur va de −0,8 à 0,8"]],
      [11.9, [["Deux fois plus vite : "], ["période ÷ 2", CB]], ["un tour dure 3,14 au lieu de 6,28"]],
      [16.4, [["Axe plus haut : "], ["la courbe monte", CD]], ["de 0,5, comme l'axe de la roue"]],
      [20.7, [["Roue en retard : "], ["courbe décalée", CC]], ["elle passe à mi-hauteur, en montant, à t = 2"]],
      [25.2, [["Elle dessine "], ["une sinusoïde", CR]], ["rayon, vitesse, retard, hauteur de l'axe : tout s'y lit", "rayon, vitesse, retard, hauteur d'axe"]]];
    function base(p){ var T = 2 * PI / p[1]; return p[2] >= -1e-9 ? 0 : T * Math.ceil(-p[2] / T - 1e-9); }
    function debut(p){ var T = 2 * PI / p[1], s = base(p) + p[2]; if (s + T > P4 + 1e-6) s = s - T >= -1e-6 ? s - T : 0; return Math.max(0, s); }
    function pareil(q){ for (var i = 0, w = 0; i <= 300; i++) w = Math.max(w, Math.abs(yy(q, P4 * i / 300) - yy(st.p, P4 * i / 300))); return w < 0.05; }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), h = null, bd = 24; if (!G.Y) return; G.H.forEach(function(z){ var d = Math.hypot(z[1] - p.x, z[2] - p.y); if (d < bd){ bd = d; h = z; } });
      if (type === "down" && !h && p.y > G.yc){ c.cv.style.cursor = "default"; return; }
      if (orb.geste(type, p, !!h)) return; if (type === "move"){ c.cv.style.cursor = !h ? (p.y < G.yc ? "grab" : "default") : h[0] === 0 || h[0] === 3 ? "ns-resize" : h[0] === "r" ? "grab" : "ew-resize"; return; }
      if (type === "down" && h){ stop(); drag = {n: h[0], b: base(st.p), s: debut(st.p), dx: h[1] - p.x, dy: h[2] - p.y, a: null}; }
      if (type === "drag" && drag){ var x = p.x + drag.dx, y = p.y + drag.dy; if (drag.n === 0) pose(0, G.iy(y) - st.p[3]); else if (drag.n === 1) pose(1, 2 * PI / Math.max(1.4, G.ix(x) - drag.s)); else if (drag.n === 2) pose(2, G.ix(x) - drag.b); else if (drag.n === 3) pose(3, (G.y0s - y) / (G.u * G.Y.vz));
        else { var O = G.Y.I(0, G.b0, G.hub), A = G.Y.I(1, G.b0, G.hub), ea = [A[0] - O[0], A[1] - O[1]], a = Math.abs(ea[0]) < 1 ? 0 : (x - O[0]) / ea[0], z = -((y - O[1]) - a * ea[1]) / G.Y.vz, an = Math.atan2(z, a); if (drag.a != null){ var da = an - drag.a; da -= 2 * PI * Math.round(da / (2 * PI)); var q = st.tau + da / st.p[1]; st.tau = q < 0 ? q + P4 : q > P4 ? q - P4 : q; } drag.a = an; } }
      if (type === "up") drag = null; });
    function jeton(ctx, L, x, y, col, r){ var dk = D.dk(ctx), q = D.nt(ctx, col); r = r || 10; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, r + 1.8, dk ? "#0d1421" : "#ffffff"); ctx.restore(); D.disc(ctx, x, y, r, q); D.T(ctx, L, x, y + 0.5, {s: 13.5, w: 800, c: dk ? "#0d1421" : "#ffffff"}); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), p = st.p, A = p[0], B = p[1], C = p[2], De = p[3], T = 2 * PI / B, tau = st.tau, th = B * (tau - C), y = yy(p, tau), q = st.q, i;
      G.H = []; Q.fond(ctx, c.W, c.H); function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Amplitude "], [f1(A), CA], [" · période "], ["≈ " + f2(T), CB]], ["y oscille entre " + f1(De - A) + " et " + f1(De + A) + (Math.abs(De) > 0.04 ? ", autour de " + f1(De) : "")]);
      /* vue : la hauteur y = 0 est à c = c0 ; une unité de y vaut u */
      var yc = 422, SS = Math.min(W / 3.16, 138), am = 1.2, bm = 0.42, front = 0.5 * (am + bm) * SS + 0.14 * SS + 12, CY = yc - front, b0 = 0.02, u0 = (CY - 80) / SS / 4.3, z = D.ease(st.z), u = u0 * D.lerp(1, 0.64, z), c0 = u * D.lerp(2.02, 3.42, z), hub = c0 + De * u, R = A * u;
      var Y = Q.cadre(SS, W / 2, CY, dk, orb, [[-am, -bm, -0.2], [am, -bm, -0.2], [am, bm, -0.2], [-am, bm, -0.2], [0, b0, c0 + 2.05 * u0], [am, b0, c0 + 2 * u + 0.4], [-am, -bm, 0.5]], W, 80, yc - 6), I3 = Y.I, amt = mob ? 1.02 : 0.98; G.Y = Y; G.b0 = b0; G.hub = hub; G.u = u; G.yc = yc; G.y0s = I3(0, b0, c0)[1];
      var bl = dk ? "#7fa6e0" : "#2f6fb5", blf = dk ? "#4c6fa8" : "#1f4f8a", gris = dk ? "#8fa5c4" : "#8798ae", n = 10, ep = 0.075;
      function cercle(r, b, col, w){ var P = []; for (var j = 0; j <= 72; j++) P.push(I3(r * Math.cos(j * PI / 36), b, hub + r * Math.sin(j * PI / 36))); D.line(ctx, P, col, w); }
      function jante(b, fr){ var r2 = R * 0.89, P = [], j, m = 60, g; for (j = 0; j < n; j++){ g = th + j * 2 * PI / n; Y.tige(ctx, [0, b, hub], [R * Math.cos(g), b, hub + R * Math.sin(g)], 0.012, fr ? bl : blf); } for (j = 0; j <= m; j++){ g = th + j * 2 * PI / m; P.push(I3((j % 2 ? r2 : R) * Math.cos(g), b, hub + (j % 2 ? r2 : R) * Math.sin(g))); } D.line(ctx, P, fr ? bl : blf, 1); cercle(r2, b, fr ? bl : blf, SS * 0.014); cercle(R, b, fr ? (dk ? "#5580bd" : "#1f5a9e") : blf, SS * 0.036); if (fr) cercle(R, b, dk ? "#b9d3f7" : "#8cb9ea", SS * 0.011); }
      function pied(s){ var b = b0 + s * (ep + 0.05), e = 0.34 + 0.16 * hub; [-1, 1].forEach(function(g){ Y.tige(ctx, [0, b, hub], [g * e, b + s * 0.06, 0], 0.042, dk ? "#9fb4d3" : "#dfe6ee"); Y.boite(ctx, g * e - 0.05, b + s * 0.06 - 0.05, 0, 0.1, 0.1, 0.035, dk ? "#40557a" : "#9aa8ba"); }); var f = 0.66; Y.tige(ctx, [-e * f, b + s * 0.06 * f, hub * (1 - f)], [e * f, b + s * 0.06 * f, hub * (1 - f)], 0.022, dk ? "#9fb4d3" : "#dfe6ee"); }
      function cabine(g, col, k0){ var w = 0.40 * u * k0, d = 0.15, hh = 0.30 * u * k0, pa = R * Math.cos(g), pc = hub + R * Math.sin(g), z1 = pc - 0.07 * u, a1 = pa - w / 2, b1 = b0 - d / 2; Y.tige(ctx, [pa, b0 - ep, pc], [pa, b0 + ep, pc], 0.02, gris); Y.tige(ctx, [pa, b0, pc], [pa, b0, z1], 0.018, gris); Y.boite(ctx, a1, b1, z1 - hh, w, d, hh, col);
        var vi = dk ? "#15243d" : "#e9f4fd", x0 = a1 + w * 0.14, x1 = a1 + w * 0.86, za = z1 - hh * 0.56, zb = z1 - hh * 0.14; Y.poly(ctx, [[x0, b1 + d, za], [x1, b1 + d, za], [x1, b1 + d, zb], [x0, b1 + d, zb]], vi); Y.poly(ctx, [[a1 + w, b1 + d * 0.16, za], [a1 + w, b1 + d * 0.84, za], [a1 + w, b1 + d * 0.84, zb], [a1 + w, b1 + d * 0.16, zb]], D.shade(vi, -0.14)); Y.boite(ctx, a1 - 0.012, b1 - 0.012, z1, w + 0.024, d + 0.024, 0.02, D.shade(D.mix(col, "#000000", 0), 0)); }
      function roue(){ var j; Y.ombre(ctx, 0, b0, 0.3, 0.14); pied(-1); jante(b0 - ep, 0); Y.tige(ctx, [0, b0 - ep - 0.05, hub], [0, b0 + ep + 0.05, hub], 0.08, dk ? "#56709c" : "#3b5c8c"); for (j = 1; j < n; j++) cabine(th + j * 2 * PI / n, dk ? "#6f8fbf" : "#8fb0d6", 1); cabine(th, dk ? "#ff7a6b" : "#d8402f", 1.16); jante(b0 + ep, 1); pied(1); }
      var vm = D.lerp(2, 3, z);
      function mire(){ var e = 0.17, zt = c0 + (vm + 0.12) * u; Y.ombre(ctx, amt + e / 2, b0, 0.12, 0.2); Y.boite(ctx, amt - 0.04, b0 - 0.06, 0, e + 0.08, 0.12, 0.04, dk ? "#40557a" : "#9aa8ba"); Y.boite(ctx, amt, b0 - 0.02, 0.04, e, 0.04, zt - 0.04, dk ? ["#c9d6ea", "#31476b", "#22324c"] : ["#ffffff", "#f6f9fc", "#c9d5e3"]); for (i = -12; i <= 12; i++){ var v = i / 4, zz = c0 + v * u; if (zz < 0.08 || v > vm + 0.01) continue; var l = i % 4 ? (i % 2 ? 0.022 : 0.034) : 0.04; Y.poly(ctx, [[amt, b0 + 0.021, zz - 0.004], [amt + l, b0 + 0.021, zz - 0.004], [amt + l, b0 + 0.021, zz + 0.004], [amt, b0 + 0.021, zz + 0.004]], dk ? "#cfe0f6" : "#35506f"); if (i % 4 === 0){ var P0 = I3(amt + 0.106, b0 + 0.021, zz), P1 = I3(amt + 1.106, b0 + 0.021, zz); ctx.save(); ctx.transform((P1[0] - P0[0]) / SS, (P1[1] - P0[1]) / SS, 0, 1, P0[0], P0[1]); D.T(ctx, D.nz(v, 0), 0, 0, {s: 12.8, w: 800, c: dk ? "#e7eefb" : "#1f3a5c"}); ctx.restore(); } } }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, VH, "d" + Y.CX.toFixed(1) + Y.S.toFixed(1), function(x){ Y.socle(x, -am, am, -bm, bm, {sol: "herbe", ep: 0.14, pas: 0.12}); Y.poly(x, [[-0.72, b0 - 0.24, 0], [0.72, b0 - 0.24, 0], [0.72, b0 + 0.24, 0], [-0.72, b0 + 0.24, 0]], dk ? "#33445f" : "#dcd6c8"); Y.poly(x, [[-0.98, b0 + 0.1, 0], [-0.7, b0 + 0.1, 0], [-0.7, b0 + 0.22, 0], [-0.98, b0 + 0.22, 0]], dk ? "#33445f" : "#dcd6c8"); });
        Y.trie(ctx, [[0, b0, roue], [amt + 0.08, b0, mire], [-1.02, -0.3, function(){ Y.arbre(ctx, -1.02, -0.3, 0.36, T0); }], [0.52, -0.34, function(){ Y.arbre(ctx, 0.52, -0.34, 0.27, T0 + 2); }], [-0.42, -0.35, function(){ Y.arbre(ctx, -0.42, -0.35, 0.24, T0 + 1); }], [-0.98, 0.2, function(){ var a = -1.1, b = 0.1; Y.ombre(ctx, a + 0.12, b + 0.1, 0.16, 0.2); Y.boite(ctx, a, b, 0, 0.22, 0.2, 0.24, dk ? "#8a6428" : "#f0d9a8"); Y.poly(ctx, [[a + 0.03, b + 0.2, 0.1], [a + 0.19, b + 0.2, 0.1], [a + 0.19, b + 0.2, 0.2], [a + 0.03, b + 0.2, 0.2]], dk ? "#ffd75e" : "#35506f"); Y.boite(ctx, a - 0.03, b - 0.03, 0.24, 0.28, 0.27, 0.04, dk ? "#8a3a30" : "#d8603c"); }],
          [0.2, bm - 0.02, function(){ var P = [-0.66, -0.33, 0, 0.33, 0.66, 0.95]; P.forEach(function(a, j){ Y.tige(ctx, [a, bm - 0.05, 0], [a, bm - 0.05, 0.1], 0.016, dk ? "#8fa5c4" : "#ffffff"); if (j) Y.tige(ctx, [P[j - 1], bm - 0.05, 0.085], [a, bm - 0.05, 0.085], 0.011, dk ? "#8fa5c4" : "#ffffff"); }); }]]);
      });
      /* lecture de la hauteur : rayon A, ligne rouge jusqu'à la mire, hauteur D de l'axe */
      var O = I3(0, b0 + ep, hub), N = I3(R * Math.cos(th), b0 + ep, hub + R * Math.sin(th)), M1 = I3(amt - 0.01, b0 + 0.03, hub + R * Math.sin(th)), Z0 = I3(0, b0 + ep, c0), zr = I3(amt, b0 + 0.03, c0);
      if (Math.abs(De) > 0.04){ D.line(ctx, [I3(-0.75, b0 + ep, c0), zr], CD, 1.6, [6, 5]); D.arrow(ctx, Z0[0], Z0[1], O[0], O[1], CD, 4, 11); }
      D.line(ctx, [O, N], "#e08a1e", on && q === 1 ? 6 : 4.5); D.raw(ctx, function(){ D.line(ctx, [N, M1], dk ? "#0d1421" : "#ffffff", 4); }); D.line(ctx, [N, M1], CR, 2.2, [6, 4]);
      D.raw(ctx, function(){ var cr = D.nt(ctx, CR); D.disc(ctx, N[0], N[1], 6.5, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, N[0], N[1], 4.6, cr); ctx.fillStyle = cr; ctx.beginPath(); ctx.moveTo(M1[0] + 3, M1[1]); ctx.lineTo(M1[0] - 10, M1[1] - 7); ctx.lineTo(M1[0] - 10, M1[1] + 7); ctx.closePath(); ctx.fill(); D.disc(ctx, O[0], O[1], 7, dk ? "#c3d3ee" : "#3b5c8c"); });
      var M2 = I3(amt + 0.085, b0, c0 + (vm + 0.15) * u); Q.tag(ctx, M2[0] + (mob ? 6 : 16), Math.max(92, M2[1] - 32), [["y = " + D.fx(Math.abs(y) < 0.005 ? 0 : y, 2), CR, mob ? 14.5 : 16]], M2[0], M2[1], W);
      if (on && q === 1 || on && q === 5) jeton(ctx, "A", (O[0] + N[0]) / 2, (O[1] + N[1]) / 2, CA); if (on && (q === 4 || q === 5)) jeton(ctx, "D", O[0], O[1], CD);
      if (!on){ D.appel(ctx, O[0], O[1], 12, CD, T0); jeton(ctx, "D", O[0], O[1], CD); G.H.push([3, O[0], O[1]]); var cb = I3(R * Math.cos(th), b0, hub + R * Math.sin(th) - 0.2 * u); G.H.push(["r", cb[0], cb[1]]); }
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 20, T0);
      /* ---- carte : formule et courbe ---- */
      Q.carte(ctx, 12, yc, W - 24, VH - yc - 10); var fo = [["y = ", D.INK], [f1(De), CD], [" + ", D.INK], [f1(A), CA], [" sin( ", D.INK], [f2(B), CB], [" (t ", D.INK], [(C < -0.04 ? "+ " : "− ") + f1(Math.abs(C)), CC], [") )", D.INK]], sf = mob ? 18 : 21; if (on && q === 5) fo = [["y = ", D.INK], ["D", CD], [" + ", D.INK], ["A", CA], [" sin( ", D.INK], ["B", CB], [" (t − ", D.INK], ["C", CC], [") )", D.INK]]; while (sf > 14 && D.segW(ctx, fo, sf) > W - 52) sf -= 0.5; D.seg(ctx, fo, W / 2, yc + 21, sf, "center");
      var L = 46, Rr = W - 32, Tt = yc + 44, Bb = yc + 138, X = function(v){ return L + v / P4 * (Rr - L); }, pu = (Bb - Tt) / (2 * vm + 0.3), Y0 = (Tt + Bb) / 2, Yy = function(v){ return Y0 - v * pu; }; G.ix = function(v){ return (v - L) / (Rr - L) * P4; }; G.iy = function(v){ return (Y0 - v) / pu; };
      D.raw(ctx, function(){ var g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; for (i = -3; i <= 3; i++) if (i && Math.abs(i) <= vm) D.line(ctx, [[L, Yy(i)], [Rr, Yy(i)]], g, 1); for (i = 1; i <= 4; i++) D.line(ctx, [[X(i * PI), Tt], [X(i * PI), Bb]], g, 1); D.line(ctx, [[L, Y0], [Rr + 6, Y0]], dk ? "#8a97aa" : "#5f6b7a", 1.3); D.line(ctx, [[L, Tt - 2], [L, Bb]], dk ? "#8a97aa" : "#5f6b7a", 1.3); });
      (z > 0.5 ? [-3, 0, 3] : [-2, -1, 0, 1, 2]).forEach(function(v){ D.T(ctx, D.nz(v, 0), L - 13, Yy(v), {s: 12.8, w: 600, c: D.MUT, a: "right"}); }); ["0", "π", "2π", "3π", "4π"].forEach(function(s, j){ D.T(ctx, s, X(j * PI), Bb + 11, {s: 13, w: 600, c: D.MUT}); }); D.T(ctx, "t", Rr + 13, Y0 - 11, {s: 14, w: 800, c: D.MUT});
      function courbe(pp, t1, col, w, dash, al){ var P = [], m = Math.max(2, Math.round(t1 / P4 * 420)); for (var j = 0; j <= m; j++) P.push([X(t1 * j / m), Yy(yy(pp, t1 * j / m))]); ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; D.line(ctx, P, col, w, dash); ctx.restore(); }
      var ci = on ? null : CIB[+cib.value]; if (ci) courbe(ci, P4, dk ? "#9db2d6" : "#8a9ab0", 8, null, 0.5); if (st.gh) courbe(DEF, P4, D.MUT, 1.8, [4, 4], 0.75); if (st.trace != null && t < 6.9) 0; else if (st.trace != null) courbe(p, P4, CR, 2, null, 0.22); courbe(p, st.trace == null ? P4 : st.trace, CR, 3.4);
      if (Math.abs(De) > 0.04) D.line(ctx, [[L, Yy(De)], [Rr, Yy(De)]], CD, 1.6, [6, 4]);
      /* période */
      var s0 = debut(p), x1 = X(s0), x2 = X(s0 + T), yb = Bb + 33, lb = "période ≈ " + f2(T), wl = D.tw(ctx, lb, 14, 800), ins = wl < x2 - x1 - 26; part(on && q !== 2 && q !== 5 && t > 3.2 ? 0.55 : on && t < 3.2 ? 0 : 1, function(){ var xm = (x1 + x2) / 2; if (ins){ D.line(ctx, [[x1, yb], [xm - wl / 2 - 6, yb]], CB, 2.6); D.line(ctx, [[xm + wl / 2 + 6, yb], [x2, yb]], CB, 2.6); D.T(ctx, lb, xm, yb, {s: 14, w: 800, c: CB}); } else { D.line(ctx, [[x1, yb], [x2, yb]], CB, 2.6); if (x2 + 20 + wl < W - 20) D.T(ctx, lb, x2 + 20, yb, {s: 14, w: 800, c: CB, a: "left"}); else D.T(ctx, lb, x1 - 10, yb, {s: 14, w: 800, c: CB, a: "right"}); } [x1, x2].forEach(function(v){ D.line(ctx, [[v, yb - 6], [v, yb + 6]], CB, 2.6); }); });
      /* amplitude, décalage */
      var xc = base(p) + C + T / 4; if (xc > P4) xc -= T; if (xc < 0) xc += T; var oa = !on || q === 5 ? 1 : q === 1 ? D.u(tau, xc, xc + 0.5) : 0; part(oa, function(){ D.arrow(ctx, X(xc), Yy(De), X(xc), Yy(De + A) + 2, "#e08a1e", 3, 9); if (on && Math.abs(X(tau) - X(xc)) > 19) jeton(ctx, "A", X(xc), Yy(De + A), CA, 9); });
      var bb = base(p); if (Math.abs(C) > 0.04 && (!on || q === 3)) D.arrow(ctx, X(bb), Yy(De), X(bb + C), Yy(De), CC, 4, 10); if (on && q === 3) jeton(ctx, "C", X(bb + C), Yy(De), CC, 9);
      var px = X(tau), py = Yy(y); D.raw(ctx, function(){ D.disc(ctx, px, py, 8, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, px, py, 6, D.nt(ctx, CR)); });
      if (!on){ [[0, X(xc), Yy(De + A), CA, "A"], [1, x2, yb, CB, "B"], [2, X(bb + C), Yy(De), CC, "C"]].forEach(function(g, j){ if (!drag && Math.floor(T0 / 1.2) % 4 === j) D.appel(ctx, g[1], g[2], 11, g[3], T0); jeton(ctx, g[4], g[1], g[2], g[3], 9); G.H.push([g[0], g[1], g[2]]); }); }
      V.end();
      ro.set(0, "≈ " + f2(T)); ro.set(1, "≈ " + D.nz(B / (2 * PI), 3)); ro.set(2, D.fx(y, 2)); ro.set(3, f1(2 * A));
      if (on) nt(q === 0 ? "La ligne rouge reporte la hauteur de la nacelle sur la mire, et la courbe la note à chaque instant." : q === 1 ? "A est le rayon de la roue. En pointillé gris : la courbe de départ. La période n'a pas changé." : q === 2 ? "B est la vitesse de rotation, en radians par unité de temps. Un tour fait 2π radians : il dure 2π/B = 2π/2 = π ≈ 3,14." : q === 4 ? "D est la hauteur de l'axe : la valeur moyenne du signal. L'amplitude et la période n'ont pas changé." : q === 3 ? "Au départ, la nacelle a un retard de B × C = 2 rad. Elle passe à la hauteur de l'axe, en montant, à t = C." : "y = D + A sin(B(t − C)). Attrape un rond de couleur ou un curseur pour régler toi-même la roue.");
      else if (ci) { if (pareil(ci)) nt("C'est la bonne courbe : y = " + f1(ci[3]) + " + " + f1(ci[0]) + " sin(" + f2(ci[1]) + "(t " + (ci[2] < 0 ? "+ " : "− ") + f1(Math.abs(ci[2])) + ")). Choisis-en une autre.", "ok"); else nt("Courbe à retrouver (large trait gris). Lis d'abord son milieu (D), puis sa demi-hauteur (A), puis la durée d'une période (B = 2π/période). Cale enfin le passage à mi-hauteur, en montant, avec C.", "warn"); }
      else nt(Math.abs(C) > 0.04 && Math.abs(B - 1) > 0.01 ? "En développant : B(t − C) = " + f2(B) + "t " + (B * C < 0 ? "+ " : "− ") + D.nz(Math.abs(B * C), 3) + ". Le décalage dans le temps est C = " + f1(C) + ", pas " + D.nz(B * C, 3) + "." : "Quand C augmente, la courbe glisse vers la droite. Quand B augmente, la roue tourne plus vite et la période diminue."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(), cq = CIB[+cib.value], zc = !demo.on && (st.p[3] + st.p[0] > 2.051 || st.p[3] - st.p[0] < -1.551 || cq && (cq[3] + cq[0] > 2.051 || cq[3] - cq[0] < -2.051)) ? 1 : 0; T0 += dt; orb.pas(dt); if (st.z !== zc) st.z = D.clamp(st.z + (zc > st.z ? 1 : -1) * dt * 2.4, Math.min(zc, st.z), Math.max(zc, st.z)); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.play && !drag){ if (st.tau >= P4){ st.fin += dt; if (st.fin > 0.7){ st.fin = 0; st.tau = 0; } } else st.tau = Math.min(P4, st.tau + dt * 1.6); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c01-trigo> */

/* 5 ---- trigonométriques réciproques ---- */
var C5 = {
  arcsin: {n: "arcsin", f: Math.sin, g: Math.asin, ra: -PI / 2, rb: PI / 2, vmin: -1, vmax: 1, dom: "[−1 ; 1]", img: "[−π/2 ; π/2]"},
  arccos: {n: "arccos", f: Math.cos, g: Math.acos, ra: 0, rb: PI, vmin: -1, vmax: 1, dom: "[−1 ; 1]", img: "[0 ; π]"},
  arctan: {n: "arctan", f: Math.tan, g: Math.atan, ra: -PI / 2, rb: PI / 2, vmin: -6, vmax: 6, dom: "ℝ", img: "]−π/2 ; π/2["}
};
/* <v8 um-c01-cyclometriques> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : le cercle gradué et la sinusoïde ; un point fait deux tours et s'arrête à chaque solution, puis arcsin n'en garde qu'une, dans sa bande */
var PI = Math.PI, R2 = Math.SQRT1_2, R3 = Math.sqrt(3);
var FN = {
  arcsin: {o:"sin", f:Math.sin, g:Math.asin, a:-PI / 2, b:PI / 2, m:1, im:"[−π/2 ; π/2]", dom:"[−1 ; 1]", de:"d'arcsin", ya:-1.28, yb:1.62},
  arccos: {o:"cos", f:Math.cos, g:Math.acos, a:0, b:PI, m:1, im:"[0 ; π]", dom:"[−1 ; 1]", de:"d'arccos", ya:-1.28, yb:1.62},
  arctan: {o:"tan", f:Math.tan, g:Math.atan, a:-PI / 2, b:PI / 2, m:6, im:"]−π/2 ; π/2[", dom:"ℝ", de:"d'arctan", ya:-7, yb:8.6}
};
/* valeurs remarquables : le curseur et la souris s'y accrochent, pour écrire la réponse exacte */
var NICE = {un:[[0, "0"], [0.5, "0,5"], [R2, "√{2}/2"], [R3 / 2, "√{3}/2"], [1, "1"]], tan:[[0, "0"], [R3 / 3, "√{3}/3"], [1, "1"], [R3, "√{3}"]]};
SFA.sim({
  id: "um-c01-cyclometriques", ch: "c01", tag: "arcsin, arccos, arctan",
  titre: "arcsin, arccos, arctan : choisir une seule solution parmi une infinité",
  resume: "Un point tourne sur le cercle et trace la sinusoïde : il passe une infinité de fois à la hauteur v. arcsin ne garde qu'une solution, celle de sa bande ; les autres s'en déduisent.",
  but: "Attrape le point rouge sur le cercle, ou la droite orange sur le graphe, et fais varier v. Clique un point gris du graphe : la note dit comment il se déduit de la solution principale. « Parcourir » fait faire deux tours au point bleu, qui allume chaque solution.",
  aRetenir: "arcsin : [−1 ; 1] → [−π/2 ; π/2] ; arccos : [−1 ; 1] → [0 ; π] ; arctan : ℝ → ]−π/2 ; π/2[. Avec x₀ la solution principale, les solutions de sin x = v sont x₀ + 2kπ et π − x₀ + 2kπ ; de cos x = v : ±x₀ + 2kπ ; de tan x = v : x₀ + kπ (k entier).",
  piege: "arcsin(sin x) = x seulement si x ∈ [−π/2 ; π/2] ; par exemple arcsin(sin(2π/3)) = π/3 et non 2π/3.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 27.6, G = {}, GRI = "#5b6f8c";
    var st = {fn:"arcsin", v:0.5, th:null, band:1, dim:1, mir:0, hop:0, ret:0, ph:0, lig:1, sel:null, T:0, wake:5, drag:0, fl:{}};
    var sg = k.seg("Fonction", [["arcsin", "arcsin"], ["arccos", "arccos"], ["arctan", "arctan"]], "arcsin", function(f){ stop(); choisit(f); });
    var sl = k.slider("Valeur v", -1, 1, 0.01, 0.5, "", function(v){ stop(); pose(v, true); });
    k.button("Parcourir de −2π à 2π", function(){ stop(); st.th = -2 * PI; st.sel = null; st.fl = {}; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Solution principale", "En degrés", "Autres solutions", "Domaine → image"]), nt = D.note(k);
    function choisit(f){ st.fn = f; sl.el.min = -FN[f].m; sl.el.max = FN[f].m; sl.el.step = f === "arctan" ? 0.05 : 0.01; st.sel = null; st.th = null; pose(D.clamp(st.v, -FN[f].m, FN[f].m), true); }
    function pose(v, acc){ var q = st.fn === "arctan" ? NICE.tan : NICE.un, e = st.fn === "arctan" ? 0.024 : 0.0046, m = FN[st.fn].m; v = D.clamp(v, -m, m); if (acc) q.forEach(function(z){ if (Math.abs(Math.abs(v) - z[0]) < e) v = v < 0 ? -z[0] : z[0]; }); st.v = v; st.sel = null; sl.set(v); }
    function stop(){ if (demo.on) pose(Math.round(st.v * 100) / 100, true); demo.stop(); st.th = null; st.band = st.dim = st.lig = 1; st.mir = st.hop = st.ret = st.ph = 0; st.fl = {}; }
    function start(){ sg.set("arcsin"); choisit("arcsin"); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var v = 0.5; if (t > 13.9 && t < 19.5) v = t < 15 ? D.lerp(0.5, 1, D.ease(D.u(t, 13.9, 15))) : t < 18 ? D.lerp(1, -1, D.ease(D.u(t, 15, 18))) : D.lerp(-1, 0.5, D.ease(D.u(t, 18, 19.5)));
      st.v = v; sl.set(v); st.lig = D.ease(D.u(t, 0.1, 0.9)); st.th = t < 9.2 ? D.lerp(-2 * PI, 2 * PI, D.u(t, 1, 8.4)) : null; st.band = D.ease(D.u(t, 9.2, 9.9)); st.dim = st.band; st.sel = null;
      st.mir = t < 23.4 ? D.ease(D.u(t, 20, 21.2)) : 0; st.hop = t < 23.4 ? D.ease(D.u(t, 21.5, 22.6)) : 0; st.ret = t < 23.6 ? 0 : D.ease(D.u(t, 24, 25.6)); st.ph = t < 9.2 ? 1 : t < 13.6 ? 2 : t < 19.6 ? 3 : t < 23.4 ? 4 : 5; }
    function titre(t){ return D.titre(t, [[0, "sin x = 0,5 : quelles solutions ?", ["un point tourne et trace y = sin x", "un point tourne et trace y = sin x"]],
      [1.7, "Chaque tour en donne deux", ["à chaque passage à la hauteur 0,5, une solution", "à la hauteur 0,5 : une solution"]],
      [6.5, "4 solutions en deux tours", ["entre −2π et 2π ; et si on continue, une infinité", "et si on continue, une infinité"]],
      [9.6, [["arcsin n'en garde qu'une : 30°", D.RED]], ["la seule dans la bande de −π/2 à π/2 : x_{0} = π/6", "dans sa bande : x_{0} = π/6"]],
      [13.6, "Pourquoi cette bande-là ?", ["on fait monter et descendre la hauteur v", "on fait varier la hauteur v"]],
      [15.6, "Dans la bande : une seule fois", ["sin x y prend chaque valeur v de −1 à 1, une seule fois", "sin x y prend une fois chaque valeur v"]],
      [19.8, "L'autre : 180° − 30° = 150°", ["par symétrie : π − π/6 = 5π/6 ; puis ± 2π par tour", "π − π/6 = 5π/6 ; puis ± 2π par tour"]],
      [23.5, [["Piège : arcsin(sin 150°) = 30°", D.RED]], ["arcsin revient toujours dans sa bande", "arcsin revient dans sa bande"]]]); }
    /* ---- nombres ---- */
    function nice(v){ var q = st.fn === "arctan" ? NICE.tan : NICE.un, r = null; q.forEach(function(z){ if (Math.abs(Math.abs(v) - z[0]) < 1e-9) r = (v < -1e-9 ? "−" : "") + z[1]; }); return r; }
    function nv(v){ return nice(v) || D.nz(v, 2); }
    function pgcd(a, b){ return b ? pgcd(b, a % b) : a; }
    function ex(x){ var r = Math.round(x / PI * 12); return Math.abs(r * PI / 12 - x) < 1e-6; }
    function pif(x){ var r = Math.round(x / PI * 12); if (!ex(x)) return D.nz(x, 2); if (!r) return "0"; var d = pgcd(Math.abs(r), 12), n = Math.abs(r) / d, e = 12 / d; return (r < 0 ? "−" : "") + (n === 1 ? "" : n) + "π" + (e === 1 ? "" : "/" + e); }
    function deg(x){ return D.nz(x * 180 / PI, 1) + "°"; }
    function htm(s){ return String(s).replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/√\{([^}]*)\}/g, "√$1"); }
    /* solutions dans [−2π ; 2π] : x, famille (0 : x₀ + période, 1 : l'autre), nombre de tours k */
    function sols(){ var F = FN[st.fn], x0 = F.g(st.v), L = [], m; function add(x, f, q){ if (x > -2 * PI - 1e-9 && x < 2 * PI + 1e-9 && !L.some(function(z){ return Math.abs(z.x - x) < 1e-7; })) L.push({x:x, f:f, k:q}); }
      [0, -1, 1, -2, 2, -3, 3].forEach(function(q){ m = q; if (st.fn === "arctan") add(x0 + m * PI, 0, m); else add(x0 + 2 * m * PI, 0, m); }); if (st.fn !== "arctan") [0, -1, 1, -2, 2].forEach(function(q){ add((st.fn === "arcsin" ? PI - x0 : -x0) + 2 * q * PI, 1, q); });
      return L.sort(function(a, b){ return a.x - b.x; }); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 5; var p = V.pt(q), a = G.a, F = FN[st.fn], s = null, bd = 20; if (!a) return;
      var inC = p.y > 90 && p.y < G.yc && p.x > 10 && p.x < G.W - 10, inG = p.y > a.T - 10 && p.y < a.B + 8 && p.x > a.L - 30 && p.x < a.R + 14;
      if (inG) (G.pts || []).forEach(function(z){ var d = Math.hypot(z.px - p.x, z.py - p.y); if (d < bd){ bd = d; s = z; } });
      if (type === "move"){ c.cv.style.cursor = s && !s.prin ? "pointer" : inC ? (st.fn === "arcsin" ? "ns-resize" : st.fn === "arccos" ? "ew-resize" : "grab") : inG ? "ns-resize" : "default"; return; }
      if (type === "down"){ st.drag = 0; if (inC) st.drag = 1; else if (s && !s.prin){ stop(); st.sel = s.x; } else if (inG) st.drag = 2; if (st.drag) stop(); }
      if ((type === "down" || type === "drag") && st.drag){ var v; if (st.drag === 2) v = a.iy(p.y); else if (st.fn === "arcsin") v = (G.cy - p.y) / G.r; else if (st.fn === "arccos") v = (p.x - G.cx) / G.r; else v = Math.tan(D.clamp(Math.atan2(G.cy - p.y, Math.max(4, p.x - G.cx)), -1.4056, 1.4056)); v = D.clamp(v, -F.m, F.m); pose(Math.round(v * 100) / 100, true); var Q = st.fn === "arctan" ? NICE.tan : NICE.un; Q.forEach(function(z){ if (Math.abs(Math.abs(v) - z[0]) < (st.drag === 2 && st.fn === "arctan" ? 0.1 : 0.022)) pose(v < 0 ? -z[0] : z[0], true); }); }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function rayon(ctx, r, a, col, w, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.line(ctx, [[G.cx, G.cy], [G.cx + r * Math.cos(a), G.cy - r * Math.sin(a)]], col, w); ctx.restore(); }
    function arc(ctx, r, a, b, col, w, fl){ ctx.save(); ctx.beginPath(); if (fl) ctx.moveTo(G.cx, G.cy); ctx.arc(G.cx, G.cy, r, -a, -b, b > a); if (fl){ ctx.closePath(); ctx.fillStyle = fl; ctx.fill(); ctx.beginPath(); ctx.arc(G.cx, G.cy, r, -a, -b, b > a); } ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "butt"; ctx.stroke(); ctx.restore(); }
    function bille(ctx, x, y, r, col){ D.raw(ctx, function(){ var q = D.nt(ctx, col), dk = D.dk(ctx); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.32)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r + 2, dk ? "#0d1421" : "#ffffff"); ctx.restore(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(q, 0.45)], [0.55, q], [1, D.shade(q, -0.25)]])); }); }
    /* étiquette d'un angle autour du cercle : deux lignes sur les côtés, une seule en haut et en bas */
    function angle(ctx, x, col, al, dy){ var co = Math.cos(x), si = Math.sin(x), r = G.r + (G.mob ? 16 : 19), px = G.cx + r * co, py = G.cy - r * si + (dy || 0), q = co >= -1e-9 ? "left" : "right", e = ex(x), t = e ? pif(x) : D.nz(x, 2), ap = G.mob ? "≈" : "≈ ", g = (e ? "" : ap) + deg(x); if (!e) t = ap + t; ctx.save(); ctx.globalAlpha *= al;
      if (Math.abs(co) > 0.52){ D.T(ctx, t, px, py - 8, {s:G.mob ? (e ? 17 : 15.5) : 21, w:800, c:col, a:q}); D.T(ctx, g, px, py + 11, {s:G.mob ? (e ? 13.5 : 12.6) : 15, w:800, c:col, a:q}); } else D.T(ctx, t + (e ? " = " : " ") + g, px + (co >= 0 ? 1 : -1) * Math.max(4, 16 - r * Math.abs(co)), py, {s:G.mob ? 14.5 : 17, w:800, c:col, a:q}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), F = FN[st.fn], fn = st.fn, v = st.v, x0 = F.g(v), on = demo.on, t = demo.t, L = sols(), th = st.th, i, e0 = ex(x0), nvv = nv(v), tan = fn === "arctan", ph = st.ph; G.W = W; G.mob = mob;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var eq = e0 ? " = " : " ≈ "; D.head(ctx, W, [[fn + "(" + nvv + ")", D.INK], [eq + pif(x0) + eq + deg(x0), D.RED]], st.sel != null ? [F.o + " x = " + nvv + " aussi pour x " + (ex(st.sel) ? "= " : "≈ ") + pif(st.sel) + " : clique un autre point", "aussi x " + (ex(st.sel) ? "= " : "≈ ") + pif(st.sel)] : th != null ? ["le point bleu allume chaque solution de " + F.o + " x = " + nvv, "le point bleu allume les solutions"] : [F.o + " x = " + nvv + " a " + L.length + " solutions de −2π à 2π ; " + fn + " en garde une", L.length + " solutions de −2π à 2π ; " + fn + " en garde une", L.length + " solutions ; " + fn + " en garde une"]); }
      /* ---- cercle gradué ---- */
      var y0 = 90, hc = 290, cx = W / 2, cy = y0 + hc / 2 + 1, r = (mob ? 87 : 114) * (tan ? 0.66 : 1); G.cx = cx; G.cy = cy; G.r = r; G.yc = y0 + hc; D.card(ctx, 10, y0, W - 20, hc);
      function hg(x){ var q = Math.cos(x); return q < 0.05 && q > -0.56 && Math.sin(x) > 0; } if (tan || !(hg(x0) || fn === "arcsin" && hg(PI - x0))) D.fit(ctx, mob ? ["cercle de rayon 1"] : ["cercle trigonométrique, rayon 1", "cercle de rayon 1"], 22, y0 + 17, W / 2 - 50, {s:13, w:700, a:"left", c:D.MUT});
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.24)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 7; } D.disc(ctx, cx, cy, r + 1, dk ? "#1b2c47" : "#ffffff"); ctx.restore(); D.disc(ctx, cx, cy, r, D.rad(ctx, cx - r * 0.35, cy - r * 0.45, r * 0.1, r * 1.45, dk ? [[0, "#2b3f60"], [1, "#16243a"]] : [[0, "#ffffff"], [1, "#dfe7f1"]])); });
      /* bande de la fonction réciproque : secteur du cercle */
      if (st.band > 0){ var ma = (F.a + F.b) / 2, de = (F.b - F.a) / 2 * st.band; ctx.save(); ctx.globalAlpha = st.band; arc(ctx, r, ma - de, ma + de, D.RED, 0.01, D.rgba(D.RED, dk ? 0.2 : 0.1)); arc(ctx, r, ma - de, ma + de, D.rgba(D.RED, 0.5), 9); ctx.restore(); }
      D.raw(ctx, function(){ for (i = 0; i < 72; i++){ var g = i * PI / 36, lo = i % 18 === 0 ? 13 : i % 3 === 0 ? 9 : 4.5; D.line(ctx, [[cx + (r - 2) * Math.cos(g), cy - (r - 2) * Math.sin(g)], [cx + (r - 2 - lo) * Math.cos(g), cy - (r - 2 - lo) * Math.sin(g)]], dk ? "rgba(190,208,236,.55)" : "rgba(60,80,110,.5)", i % 3 ? 1 : 1.6); }
        D.line(ctx, [[cx - r - 9, cy], [cx + r + 9, cy]], dk ? "#5a6f92" : "#a9b6c6", 1.4); D.line(ctx, [[cx, cy - r - 9], [cx, cy + r + 9]], dk ? "#5a6f92" : "#a9b6c6", 1.4); ctx.strokeStyle = dk ? "#b9c8e0" : "#2f4463"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.stroke(); });
      var xb = fn === "arcsin" ? PI - x0 : fn === "arccos" ? -x0 : x0 + PI, dbl = Math.abs(Math.sin((xb - x0) / 2)) < 1e-4, vu0 = th == null || th >= x0, vu1 = !dbl && (th == null || th >= (tan ? x0 + PI : fn === "arccos" ? 2 * PI - x0 : xb)), a1 = on && ph === 5 ? 1 : ph === 4 ? 1 : 1 - 0.45 * st.dim;
      var Mx = cx + r * Math.cos(x0), My = cy - r * Math.sin(x0), Nx = cx + r * Math.cos(xb), Ny = cy - r * Math.sin(xb), lh = st.lig;
      /* la droite de hauteur v (sinus), d'abscisse v (cosinus), ou l'axe des tangentes */
      var dl = Math.max(26, r * Math.sqrt(Math.max(0, 1 - v * v)) + 4) * lh; if (fn === "arcsin") D.line(ctx, [[cx - dl, cy - v * r], [cx + dl, cy - v * r]], D.ORANGE, 3); else if (fn === "arccos") D.line(ctx, [[cx + v * r, cy - dl], [cx + v * r, cy + dl]], D.ORANGE, 3);
      else { var yt = y0 + 12, yb = y0 + hc - 12, Ty = cy - v * r, cl = Ty < yt + 8 || Ty > yb - 8, Te = D.clamp(Ty, yt, yb), fx = cl ? cx + (cy - Te) / Math.tan(x0) : cx + r; D.raw(ctx, function(){ D.line(ctx, [[cx + r, yt], [cx + r, yb]], dk ? "#7f92b3" : "#8492a6", 2); }); D.line(ctx, [[cx - r * Math.cos(x0), cy + r * Math.sin(x0)], [fx, Te]], D.rgba(D.RED, 0.55), 2, [6, 4]); if (!cl) D.line(ctx, [[cx + r, cy], [cx + r, Ty]], D.ORANGE, 5); else D.arrow(ctx, cx + r, cy, cx + r, Te, D.ORANGE, 5, 13); }
      if (th == null || vu0 || vu1){ if (vu1){ rayon(ctx, r, xb, GRI, 2.4, a1); if (!tan){ ctx.save(); ctx.globalAlpha = a1; arc(ctx, r * 0.42, 0, xb, GRI, 2); ctx.restore(); } } if (vu0){ arc(ctx, r * 0.3, 0, x0, D.RED, 2.6, D.rgba(D.RED, 0.2)); rayon(ctx, r, x0, D.RED, 3.4); } }
      /* symétrie : le point rouge passe de l'autre côté, à la même hauteur */
      if (on && ph === 4 && st.mir > 0 && st.mir < 1){ var am = D.lerp(x0, xb, st.mir); D.disc(ctx, cx + r * Math.cos(am), cy - r * Math.sin(am), 6, D.ORANGE); }
      if (on && ph === 5 && st.ret > 0){ D.arrow(ctx, Nx + 12, Ny, D.lerp(Nx + 20, Mx - 11, st.ret), My, D.RED, 4.5, 13); }
      if (vu1) bille(ctx, Nx, Ny, ph >= 4 ? 7.5 : 6.5, GRI); if (vu0){ bille(ctx, Mx, My, 8.5, D.RED); if (!on && !st.drag) D.appel(ctx, Mx, My, 11, D.RED, st.T); }
      if (tan && !cl) D.dot(ctx, cx + r, Ty, D.ORANGE, 5.5);
      if (th != null){ rayon(ctx, r, th, D.BLUE, 2.6); bille(ctx, cx + r * Math.cos(th), cy - r * Math.sin(th), 8, D.BLUE); }
      /* valeur v sur le cercle */
      if (lh > 0.9 && !tan){ var so = mob ? 13.5 : 15, rv = v * r - (Math.abs(v) > 0.9 ? (v > 0 ? 1 : -1) * (fn === "arcsin" ? 25 : 14 + D.tagW(ctx, nvv, so) / 2) : 0); D.tag(ctx, nvv, fn === "arcsin" ? cx : cx + rv, fn === "arcsin" ? cy - rv : cy, {s:so, c:D.OTX}); }
      /* étiquettes des angles */
      if (tan){ var ly = D.clamp(Ty, y0 + 42, y0 + hc - 30); if (vu0){ D.T(ctx, (e0 ? "" : "≈ ") + pif(x0), cx + r + 18, ly - 8, {s:mob ? 17 : 21, w:800, c:D.RED, a:"left"}); D.T(ctx, (e0 ? "" : "≈ ") + deg(x0), cx + r + 18, ly + 11, {s:mob ? 13.5 : 15, w:800, c:D.RED, a:"left"}); } if (vu1) angle(ctx, x0 + PI, GRI, Math.max(a1, 0.8)); D.fit(ctx, ["axe des tangentes", "axe tan x", "tan x"], cx + r + 9, v > 0 ? y0 + hc - 16 : y0 + 17, W - 24 - cx - r - 9, {s:12.6, w:700, c:D.MUT, a:"left"}); }
      else { var ec = Math.abs(Math.sin(x0)) * (r + 19), nd = fn === "arccos" ? Math.max(0, (Math.abs(Math.cos(x0)) > 0.52 ? 21 : 11) - ec) : 0; if (vu0) angle(ctx, x0, D.RED, 1, dbl ? 0 : -nd); if (vu1) angle(ctx, xb, GRI, Math.max(a1, 0.8), nd); }
      /* ---- graphe ---- */
      var yg = y0 + hc + 8, a = {L:mob ? 60 : 64, R:W - 28, T:yg + 30, B:VH - 32}; D.card(ctx, 10, yg, W - 20, VH - 8 - yg); var gr = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
      a.X = function(q){ return a.L + (q + 2 * PI) / (4 * PI) * (a.R - a.L); }; a.Y = function(q){ return a.B - (q - F.ya) / (F.yb - F.ya) * (a.B - a.T); }; a.iy = function(p){ return F.ya + (a.B - p) / (a.B - a.T) * (F.yb - F.ya); }; G.a = a;
      D.T(ctx, "y = " + F.o + " x", 22, yg + 16, {s:16, w:800, c:D.BLUE, a:"left"});
      if (st.band > 0){ var xa = a.X(F.a), xz = a.X(F.b); ctx.save(); ctx.globalAlpha = st.band; D.raw(ctx, function(){ D.rr(ctx, xa, a.T - 2, xz - xa, a.B - a.T + 2, 5); ctx.fillStyle = D.rgba(D.nt(ctx, D.RED), dk ? 0.17 : 0.1); ctx.fill(); }); D.line(ctx, [[xa, a.T + 20], [xa, a.B]], D.rgba(D.RED, 0.45), 1.4, [4, 4]); D.line(ctx, [[xz, a.T + 20], [xz, a.B]], D.rgba(D.RED, 0.45), 1.4, [4, 4]); D.fit(ctx, ["bande " + F.de + " : " + F.im, "bande : " + F.im], W - 22, yg + 16, W - 130, {s:mob ? 13.5 : 14.5, w:800, c:D.RED, a:"right"}); ctx.restore(); }
      D.raw(ctx, function(){ for (i = -4; i <= 4; i++) D.line(ctx, [[a.X(i * PI / 2), a.T + 20], [a.X(i * PI / 2), a.B]], gr, 1); (tan ? [-5, 5] : [-1, 1]).forEach(function(q){ D.line(ctx, [[a.L, a.Y(q)], [a.R, a.Y(q)]], gr, 1); }); D.line(ctx, [[a.L, a.Y(0)], [a.R + 6, a.Y(0)]], dk ? "#8a97aa" : "#5f6b7a", 1.4); D.line(ctx, [[a.X(0), a.T + 20], [a.X(0), a.B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      ["−2π", "−3π/2", "−π", "−π/2", "0", "π/2", "π", "3π/2", "2π"].forEach(function(z, j){ var bd = st.band > 0.5 && (Math.abs((j - 4) * PI / 2 - F.a) < 0.01 || Math.abs((j - 4) * PI / 2 - F.b) < 0.01); if (mob && (j === 1 || j === 7)) return; D.T(ctx, z, a.X((j - 4) * PI / 2), a.B + 13, {s:bd ? 13.5 : 12.4, w:bd ? 800 : 600, c:bd ? D.RED : D.MUT}); });
      (tan ? [-5, 0, 5] : [-1, 0, 1]).forEach(function(q){ if (Math.abs(a.Y(q) - a.Y(v)) > 17) D.T(ctx, D.nz(q, 0), a.L - 11, a.Y(q), {s:12.4, w:600, c:D.MUT, a:"right"}); });
      /* courbe : tracée par le point bleu pendant le parcours ; branche de la bande en gras */
      function courbe(p, q, col, w){ ctx.save(); ctx.beginPath(); var ht = tan ? a.Y(6.9) : a.T - 2; ctx.rect(a.L - 3, ht, a.R - a.L + 6, a.B + 1 - ht); ctx.clip(); ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = "round"; var n = Math.max(2, Math.round((q - p) * 42)), o = null; for (i = 0; i <= n; i++){ var x = p + (q - p) * i / n, y = F.f(x), cut = tan && o !== null && Math.abs(y - o) > 12 && y * o < 0; y = D.clamp(y, -40, 40); if (i && !cut) ctx.lineTo(a.X(x), a.Y(y)); else ctx.moveTo(a.X(x), a.Y(y)); o = y; } ctx.stroke(); ctx.restore(); }
      var gris = dk ? "rgba(140,165,210,.35)" : "#c3cfde"; if (th != null){ D.raw(ctx, function(){ courbe(-2 * PI, 2 * PI, gris, 2); }); if (th > -2 * PI + 0.02) courbe(-2 * PI, th, D.BLUE, 3.6); } else { courbe(-2 * PI, 2 * PI, D.rgba(D.BLUE, D.lerp(1, 0.36, st.band)), D.lerp(3.6, 2.6, st.band)); if (st.band > 0) { ctx.save(); ctx.globalAlpha = st.band; courbe(F.a + (tan ? 0.02 : 0), F.b - (tan ? 0.02 : 0), D.BLUE, 4.4); ctx.restore(); } }
      var yv = a.Y(v); D.line(ctx, [[a.L, yv], [D.lerp(a.L, a.R + 4, lh), yv]], D.ORANGE, 2.6); if (!on) D.dot(ctx, a.R + 4, yv, D.ORANGE, 6); D.T(ctx, D.tw(ctx, nvv, 14, 800) > 34 ? D.nz(v, 2) : nvv, a.L - 11, yv, {s:mob ? 12.8 : 14, w:800, c:D.OTX, a:"right"});
      /* solutions sur la droite, avec leur abscisse en haut */
      G.pts = []; var pris = [], yl = a.T + 9, ord = L.map(function(z){ z.prin = Math.abs(z.x - x0) < 1e-7; return z; }); function poids(z){ return z.prin ? 0 : st.sel != null && Math.abs(z.x - st.sel) < 1e-6 ? 1 : Math.abs(z.x - xb) < 1e-6 ? 2 : 3; }
      ord.slice().sort(function(p, q){ return poids(p) - poids(q); }).forEach(function(z){ var px = a.X(z.x); if (th != null && z.x > th + 1e-9) return; z.px = px; z.py = yv; G.pts.push(z); var w = poids(z), se = w === 1, col = z.prin ? (st.band > 0.5 ? D.RED : D.INK) : se ? D.OTX : GRI, tx = pif(z.x), s = z.prin || se ? 15 : 13.5, lw = D.tw(ctx, tx, s, 800), al = z.prin || se || ph >= 4 ? 1 : 1 - 0.3 * st.dim, lx = D.clamp(px, 20 + lw / 2, W - 20 - lw / 2);
        var ok = pris.every(function(q){ return lx + lw / 2 + 5 < q[0] || lx - lw / 2 - 5 > q[1]; }); ctx.save(); ctx.globalAlpha = al; if (ok){ pris.push([lx - lw / 2, lx + lw / 2]); D.line(ctx, [[px, yl + 11], [px, yv]], D.rgba(col, 0.55), 1.3, [3, 3]); D.T(ctx, tx, lx, yl, {s:s, w:800, c:col}); } ctx.restore(); });
      /* une période : le point saute de 2π */
      if (on && ph === 4 && st.hop > 0) [[x0, x0 - 2 * PI], [xb, xb - 2 * PI]].forEach(function(z, j){ var A = a.X(z[0]), B = a.X(z[1]), yy = yv + 9, hh = (j ? 46 : 28); ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.beginPath(); for (i = 0; i <= 40 * st.hop; i++){ var u = i / 40, X1 = D.lerp(A, B, u), Y1 = yy + hh * 4 * u * (1 - u); if (i) ctx.lineTo(X1, Y1); else ctx.moveTo(X1, Y1); } ctx.stroke(); ctx.restore(); if (st.hop >= 1) D.arrow(ctx, B + 9, yy + 9, B + 1.5, yv + 8, D.ORANGE, 2.4, 9); });
      if (on && ph === 5 && st.ret > 0){ var A5 = a.X(xb) - 10, B5 = a.X(x0) + 11; D.arrow(ctx, A5, yv, D.lerp(A5 - 8, B5, st.ret), yv, D.RED, 4.5, 12); }
      G.pts.slice().reverse().forEach(function(z){ var se = st.sel != null && Math.abs(z.x - st.sel) < 1e-6, f = th != null ? D.clamp(1 - (th - z.x) / 1.1, 0, 1) : 0; if (f > 0){ ctx.save(); ctx.globalAlpha = 0.45 * f; D.disc(ctx, z.px, z.py, 9 + 15 * (1 - f), D.BLUE); ctx.restore(); } bille(ctx, z.px, z.py, z.prin && th == null ? 7.5 : 6, z.prin && st.band > 0.5 ? D.RED : se ? D.ORANGE : GRI); });
      if (on && ph === 4 && st.mir > 0 && st.mir < 1) D.disc(ctx, a.X(D.lerp(x0, xb, st.mir)), yv, 6, D.ORANGE);
      if (th != null){ var yy = F.f(th); if (yy > F.ya && yy < F.yb){ D.line(ctx, [[a.X(th), a.Y(0)], [a.X(th), a.Y(yy)]], D.rgba(D.BLUE, 0.4), 1.6); bille(ctx, a.X(th), a.Y(yy), 7.5, D.BLUE); } }
      V.end();
      /* ---- cases et note ---- */
      var q0 = on && t < 9.6, oth = fn === "arcsin" ? "π − x₀ + 2kπ" : fn === "arccos" ? "−x₀ + 2kπ" : "x₀ + kπ", va = on && ph === 3, e2 = e0 ? "= " : "≈ ";
      ro.set(0, q0 ? "?" : "x₀ " + e2 + pif(x0)); ro.set(1, q0 ? "?" : (e0 ? "" : "≈ ") + deg(x0)); ro.set(2, on && t < 19.8 ? "?" : oth); ro.set(3, q0 ? "?" : F.dom + " → " + F.im);
      if (on){ if (ph === 1) nt("Le point bleu part de −2π et fait deux tours complets. Chaque fois qu'il passe à la hauteur 0,5 sur le cercle, la sinusoïde coupe la droite orange : x est une solution de sin x = 0,5."); else if (ph === 2) nt("La calculatrice ne peut donner qu'un seul nombre : arcsin renvoie la solution de la bande [−π/2 ; π/2], appelée solution principale et notée x₀."); else if (ph === 3) nt("Dans la bande [−π/2 ; π/2], le sinus monte de −1 à 1 sans jamais redescendre : chaque valeur v y est atteinte une fois et une seule. C'est ce qui permet de définir arcsin."); else if (ph === 4) nt("Sur le cercle, π/6 et π − π/6 = 5π/6 sont à la même hauteur. Un tour de plus ou de moins ramène au même point : on ajoute 2kπ, avec k entier."); else nt("150° n'est pas dans la bande de −90° à 90°. Son sinus vaut 0,5, et arcsin(0,5) = 30° : arcsin(sin x) = x seulement pour x dans la bande.", "warn"); }
      else if (st.sel != null){ var z1 = L.filter(function(z){ return Math.abs(z.x - st.sel) < 1e-6; })[0]; if (z1){ var K = Math.abs(z1.k), si = z1.k < 0 ? " − " : " + ", T0 = tan ? "π" : "2π", kt = K ? si + (K > 1 ? K + " × " : "") + T0 : ""; nt("Cette solution vaut " + (ex(z1.x) ? "" : "environ ") + pif(z1.x) + " (" + deg(z1.x) + ") : c'est " + (z1.f ? (fn === "arcsin" ? "π − x₀" : "−x₀") : "x₀") + kt + ", avec x₀ " + e2 + pif(x0) + ". Vérifie : " + F.o + "(" + deg(z1.x) + ") = " + htm(nvv) + ".", "ok"); } }
      else nt(tan ? "La droite issue du centre coupe l'axe des tangentes à la hauteur v. arctan donne l'angle " + (e0 ? "x₀ = " : "x₀ ≈ ") + pif(x0) + " ; les autres solutions sont x₀ + kπ, un demi-tour à la fois. Clique un point gris du graphe." : (dbl ? "Ici la droite touche le cercle en un seul point : une seule solution par tour. " : "Deux points du cercle conviennent : " + (fn === "arcsin" ? "x₀ et π − x₀, à la même hauteur" : "x₀ et −x₀, à la même abscisse") + ". ") + fn + " garde celui de sa bande " + F.im + " (en rouge). Clique un point gris du graphe pour voir d'où il vient.");
    }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.th != null){ st.th += dt * 2.1; st.wake = 5; if (st.th > 2 * PI) st.th = null; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 um-c01-cyclometriques> */
})();
