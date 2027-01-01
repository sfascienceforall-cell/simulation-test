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
/* aides de dessin (vague 7) */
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
/* MB35 : aides de dessin des chapitres 3, 4 et 5 de maths BA1 (vague 7, 28/12/2026) : textes avec vrais exposants, formules (fractions, racines, limites, intégrales), repère, courbes, démo ; même bloc dans les trois fichiers, le premier chargé sert */
window.MB35 = window.MB35 || (function(){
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
  M.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte qui choisit sa version courte d'après la largeur mesurée, puis rétrécit ; renvoie sa largeur */
  M.txt = function(ctx, L, x, y, s, mw, o){ o = o || {}; var w = o.w || 800, t = M.pick(ctx, L, Math.max(MIN, s - 1.5), w, mw); while (s > MIN && D.tw(ctx, t, s, w) > mw) s -= 0.5; return D.T(ctx, t, x, y, {s:s, w:w, c:o.c, a:o.a, halo:o.halo, hw:o.hw}); };
  /* ---- formules : liste de « texte », {t, c} texte coloré, {n, d} fraction, {r, i} racine, {l} limite, {hl, c} encadré teinté ---- */
  function arr(L){ return Array.isArray(L) ? L : [L]; }
  function atom(ctx, it, s, w){
    if (typeof it === "string") it = {t:it};
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * 0.5, d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    /* intégrale dessinée : {I:1, a:"a", b:"b"} (bornes facultatives) */
    if (it.I){ var sb = Math.max(12, s * 0.62), wb = Math.max(it.a != null ? D.tw(ctx, it.a, sb, w) : 0, it.b != null ? D.tw(ctx, it.b, sb, w) + s * 0.16 : 0), bn = it.a != null || it.b != null; return {w:s * 0.62 + wb + s * 0.12, u:s * (bn ? 0.92 : 0.8), d:s * (bn ? 0.92 : 0.8), f:function(x, y, c, h){ var X0 = x + s * 0.3, z = s * 0.82; function tr(col, lw){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0 + s * 0.3, y - z * 0.86); ctx.bezierCurveTo(X0 + s * 0.24, y - z * 1.06, X0 + s * 0.08, y - z * 1.02, X0 + s * 0.05, y - z * 0.6); ctx.lineTo(X0 - s * 0.05, y + z * 0.6); ctx.bezierCurveTo(X0 - s * 0.08, y + z * 1.02, X0 - s * 0.24, y + z * 1.06, X0 - s * 0.3, y + z * 0.86); ctx.stroke(); ctx.restore(); }
      if (h) D.raw(ctx, function(){ tr(h, 6); }); tr(it.c || c || D.INK, Math.max(1.6, s * 0.1)); if (it.b != null) D.T(ctx, it.b, x + s * 0.66, y - s * 0.62, {s:sb, w:w, a:"left", c:it.bc || it.c || c, halo:h}); if (it.a != null) D.T(ctx, it.a, x + s * 0.48, y + s * 0.66, {s:sb, w:w, a:"left", c:it.ac || it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    return {w:0, u:0, d:0, f:function(){}};
  }
  M.lay = function(ctx, L, s, w){ w = w || 800; var A = arr(L).map(function(it){ return atom(ctx, it, s, w); }), o = {w:0, u:0, d:0}; A.forEach(function(a){ o.w += a.w; o.u = Math.max(o.u, a.u); o.d = Math.max(o.d, a.d); }); o.f = function(x, y, c, h){ A.forEach(function(a){ a.f(x, y, c, h); x += a.w; }); }; return o; };
  /* o = {a, c, mw largeur maximale, halo, w} ; renvoie la mise en page (w, u, d) */
  M.F = function(ctx, L, x, y, s, o){ o = o || {}; var q = M.lay(ctx, L, s, o.w); while (o.mw && s > MIN && q.w > o.mw){ s -= 0.5; q = M.lay(ctx, L, s, o.w); } q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); q.s = s; return q; };
  /* ---- nombres ---- */
  M.nf = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  M.n = function(v, d){ var s = M.nf(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };   /* sans zéros inutiles */
  M.ex = function(v, d){ var r = +v.toFixed(d); return Math.abs(v - r) < (r ? Math.min(1e-9, 1e-3 * Math.pow(10, -d)) : 2e-15); };   /* 1,2·10⁻¹⁴ n’est pas 0 ; cos(π/2) calculé, si */    /* l'écriture à d décimales est-elle exacte ? */
  M.eq = function(v, d){ return M.ex(v, d) ? "=" : "≈"; };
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
    c.go = function(fn){ var q = s(), ctx = c.ctx; c.clear(); ctx.save(); ctx.scale(q, q); D.bg(ctx, c.W / q, H, 24); fn(ctx, c.W / q, H); ctx.restore(); };
    c.ptr = function(fn){ c.pointer(function(t, p){ var q = s(); fn(t, {x:p.x / q, y:p.y / q}); }); }; return c; };
  /* bandeau du haut : grande réponse (formule), phrase, pastille ; renvoie le y suivant. big ou {alt:[…]} de la plus longue à la plus courte */
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var big0 = W >= 420, hh = big0 ? 82 : 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && (z.n || z.I); }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > (i < B.length - 1 ? 19 : 15) && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w <= W - 46) break; } }   /* la pastille saute la première */
    q.f(23, 10 + hh * (big0 ? 0.375 : fr ? 0.35 : 0.37), o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh * 0.785, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
  /* titres d'une démo : L = [[début, grand, petit, pastille], …] : le dernier titre commencé au temps t ; texte fixe, jamais de nombre qui défile */
  M.titre = function(t, L){ var h = null; L.forEach(function(z){ if (t >= z[0]) h = z[1] ? [z[1], z[2], z[3]] : null; }); return h; };
  /* obstacles d'un dessin (courbes, droites, points, textes déjà posés), pour qu'aucune étiquette ne tombe dessus */
  M.obs = function(){ var o = {S:[], B:[]};
    o.l = function(x0, y0, x1, y1, r){ o.S.push([x0, y0, x1, y1, r == null ? 2.5 : r]); return o; };
    o.c = function(a, f, x0, x1, r, n){ x0 = Math.max(x0, a.x0); x1 = Math.min(x1, a.x1); if (!(x1 > x0)) return o; n = n || 130; var i, X, Y, on = false, px, py; for (i = 0; i <= n; i++){ X = x0 + (x1 - x0) * i / n; Y = f(X); if (!isFinite(Y)){ on = false; continue; } X = a.X(X); Y = D.clamp(a.Y(Y), a.T - 60, a.B + 60); if (on && !((py < a.T - 8 && Y < a.T - 8) || (py > a.B + 8 && Y > a.B + 8))) o.l(px, py, X, Y, r); on = true; px = X; py = Y; } return o; };
    o.p = function(x, y, r){ o.B.push([x - r, y - r, x + r, y + r]); return o; }; o.b = function(b){ if (b) o.B.push(b); return o; }; return o; };
  function coupe(s, b){ var r = s[4], x0 = b[0] - r, y0 = b[1] - r, x1 = b[2] + r, y1 = b[3] + r, dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [s[0] - x0, x1 - s[0], s[1] - y0, y1 - s[1]], i, u; for (i = 0; i < 4; i++){ if (Math.abs(P[i]) < 1e-9){ if (Q[i] < 0) return 0; } else { u = Q[i] / P[i]; if (P[i] < 0) t0 = Math.max(t0, u); else t1 = Math.min(t1, u); if (t0 > t1) return 0; } } return (t1 - t0) * Math.hypot(dx, dy) + 0.5; }
  M.cout = function(b, o){ var c = 0; o.S.forEach(function(s){ c += coupe(s, b); }); o.B.forEach(function(z){ var ox = Math.min(b[2], z[2]) - Math.max(b[0], z[0]), oy = Math.min(b[3], z[3]) - Math.max(b[1], z[1]); if (ox > 0 && oy > 0) c += 8 + ox * oy / 4; }); return c; };
  /* étiquette posée à la première place libre ; C = [[x, y, alignement, texte?], …] de la meilleure à la moins bonne ; q.pt = [x, y] : point nommé, q.max : distance maximale à ce point, q.cote = −1 ou 1 : côté imposé (paires a et b) ; mem garde la place d'une image à l'autre ; a = cadre à respecter */
  M.lab = function(ctx, mem, key, t, C, o, a, q){ var s = q.s || 15, w = q.w || 800, best = null, bc = 1e9, i, k, z, tt, L, x0, b, c, ord = [], prev = mem[key]; for (i = 0; i < C.length; i++) ord.push(i); if (prev != null && prev < C.length) ord.unshift(prev);
    for (k = 0; k < ord.length; k++){ z = C[ord[k]]; tt = z[3] || t; L = D.tw(ctx, tt, s, w); x0 = z[2] === "left" ? z[0] : z[2] === "right" ? z[0] - L : z[0] - L / 2; if (q.glisse && a) x0 = D.clamp(x0, a.L + 5, a.R - 5 - L); b = [x0, z[1] - s * 0.46, x0 + L, z[1] + s * 0.4]; if (q.pt){ if (q.cote < 0 && b[2] > q.pt[0] || q.cote > 0 && b[0] < q.pt[0]) continue; if (q.max && Math.hypot(Math.max(b[0] - q.pt[0], 0, q.pt[0] - b[2]), Math.max(b[1] - q.pt[1], 0, q.pt[1] - b[3])) > q.max) continue; } c = M.cout(b, o); if (a) c += 40 * (Math.max(0, a.L + 3 - b[0]) + Math.max(0, b[2] - a.R + 3) + Math.max(0, a.T + 2 - b[1]) + Math.max(0, b[3] - a.B + 2)); if (c < bc - 1e-9){ bc = c; best = [tt, x0, z[1], b, ord[k]]; } if (c === 0) break; }
    if (!best || bc > 0 && q.seul) return null; mem[key] = best[4]; var ga = ctx.globalAlpha; if (q.al != null) ctx.globalAlpha = ga * q.al; if (!q.muet) D.T(ctx, best[0], best[1], best[2], {s:s, w:w, c:q.c, a:"left", halo:q.halo === undefined ? M.halo(ctx) : q.halo, hw:q.hw || 5}); ctx.globalAlpha = ga; var mg = q.marge || 0, m2 = q.mv || 0, bq = best[3]; o.B.push([bq[0] - mg, bq[1] - m2, bq[2] + mg, bq[3] + m2]); return bq; };
  /* places de repli : autour d'un point (de plus en plus loin), ou le long des bords et de l'axe vertical (abscisse xv à l'écran) */
  M.ring = function(X, Y, DX, DY){ var R = []; DY.forEach(function(v){ DX.forEach(function(u){ R.push([X + u, Y + v, u < 0 ? "right" : "left"]); }); }); return R; };
  M.coins = function(a, xv){ var R = []; [a.T + 16, a.B - 14, a.T + 38, a.B - 36, a.T + 60, a.B - 58].forEach(function(y){ R.push([a.L + 10, y, "left"], [a.R - 10, y, "right"]); if (xv > a.L + 20 && xv < a.R - 20) R.push([xv + 9, y, "left"], [xv - 9, y, "right"]); }); return R; };
  M.dotline = function(ctx, x0, y0, x1, y1, col, w, dash){ D.line(ctx, [[x0, y0], [x1, y1]], col, w || 1.6, dash || [5, 4]); };
  /* ---- repère : graduations hors du cadre (jamais sous une courbe), axes par l'origine s'ils sont visibles ---- */
  M.step = function(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  M.ticks = function(a, b, st){ var T = [], i = Math.ceil(a / st - 1e-6), n = 0; for (; i * st <= b + st * 1e-6 && n < 400; i++, n++) T.push(i ? +(i * st).toPrecision(12) : 0); return T; };
  M.tk = function(v, d){ return !v ? "0" : Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); var zx = o.zx || 0; if (o.x0 < zx && o.x1 > zx) D.line(ctx, [[a.X(zx), T], [a.X(zx), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 14, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = o.ke || Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 20)) return; ly = y; D.T(ctx, t[1], L - (o.tg || 6), y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
    if (o.yl) D.T(ctx, o.yl, L - 6, T + 6, {s:s + 1, w:800, c:o.yc || D.INK, a:"right"}); return a; };
  M.clip = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); fn(); ctx.restore(); };
  /* courbe y = f(x) sur des morceaux [[x0, x1], …] (un par intervalle de définition) ; mp(x, y) → point à dessiner, pour les transformations */
  M.curve = function(ctx, a, f, P, col, w, o){ o = o || {}; var H = a.B - a.T, n0 = o.n || Math.max(200, Math.round((a.R - a.L) * 1.3)); M.clip(ctx, a, function(){ ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineJoin = "round"; ctx.lineCap = o.dash ? "butt" : "round"; if (o.dash) ctx.setLineDash(o.dash); if (o.al != null) ctx.globalAlpha *= o.al;
      P.forEach(function(q){ if (!(q[1] > q[0])) return; var st = false, i, x, y, z; ctx.beginPath(); for (i = 0; i <= n0; i++){ x = q[0] + (q[1] - q[0]) * i / n0; y = f(x); if (!isFinite(y)){ st = false; continue; } z = o.mp ? o.mp(x, y) : [x, y]; var px = a.X(z[0]), py = D.clamp(a.Y(z[1]), a.T - 3 * H, a.B + 3 * H); if (st) ctx.lineTo(px, py); else ctx.moveTo(px, py); st = true; } ctx.stroke(); }); }); };
  M.dot = function(ctx, x, y, col, r){ r = r || 6.5; D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#0d1421" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r + 2.4, 0, 7); ctx.fill(); }); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  M.hole = function(ctx, x, y, col, r){ r = r || 6; D.raw(ctx, function(){ ctx.fillStyle = M.halo(ctx); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); };
  /* poignée à attraper : point plein, anneau qui respire et flèches (h, v ou les deux) */
  M.grab = function(ctx, x, y, col, T, ax){ var r = 8, i, A = ax === "h" ? [0, PI] : ax === "v" ? [-PI / 2, PI / 2] : ax === "2" ? [0, PI / 2, PI, -PI / 2] : []; ctx.save(); ctx.globalAlpha *= 0.28 + 0.14 * Math.sin((T || 0) * 3); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 7); ctx.fill(); ctx.restore();
    A.forEach(function(g){ var q = r + 12, c = Math.cos(g), s = Math.sin(g); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + c * (q + 6), y + s * (q + 6)); ctx.lineTo(x + c * q - s * 5, y + s * q + c * 5); ctx.lineTo(x + c * q + s * 5, y + s * q - c * 5); ctx.closePath(); ctx.fill(); }); M.dot(ctx, x, y, col, r); };
  /* jeton : pastille pleine avec une valeur */
  M.pillW = function(ctx, t, s){ return Math.max((s || 15) * 2, D.tw(ctx, t, s || 15, 800) + 18); };
  M.pill = function(ctx, t, x, y, col, s, al){ s = s || 15; var w = M.pillW(ctx, t, s), h = s * 1.85, dk = D.dk(ctx), q = dk ? D.nhex(col) : col; if (al != null && al <= 0.01) return w; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q, 0.18)], [1, D.shade(q, -0.08)]]); ctx.fill(); ctx.restore(); }); D.T(ctx, t, x, y + 0.5, {s:s, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); ctx.restore(); return w; };
  /* coche ou croix dessinées */
  M.mark = function(ctx, x, y, r, ok, col){ col = col || (ok ? M.GR : M.RD); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); D.raw(ctx, function(){ var c = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.02], [x - r * 0.12, y + r * 0.38], [x + r * 0.48, y - r * 0.34]], c, r * 0.24); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], c, r * 0.24); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], c, r * 0.24); } }); };
  /* poignée dont l’anneau et les flèches restent dans le cadre du repère */
  M.grabIn = function(ctx, a, x, y, col, T, ax){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* aire entre y = f(x) et y = g(x) (0 par défaut), de x0 à x1 */
  M.area = function(ctx, a, f, g, x0, x1, fill, n){ if (!(x1 > x0)) return; n = n || Math.max(24, Math.round((a.X(x1) - a.X(x0)) / 2)); var i, x, H = a.B - a.T; function py(v){ return D.clamp(a.Y(v), a.T - 2 * H, a.B + 2 * H); } M.clip(ctx, a, function(){ ctx.fillStyle = fill; ctx.beginPath(); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), py(f(x))); } for (i = n; i >= 0; i--){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), g ? py(g(x)) : a.Y(0)); } ctx.closePath(); ctx.fill(); }); };
  /* arrondis « vers zéro » : une borne annoncée est vraiment tenue */
  M.fl = function(v, d){ var q = Math.pow(10, d); return (v < 0 ? -1 : 1) * Math.floor(Math.abs(v) * q + 1e-9) / q; };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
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
/* Mathématiques BA1 · chapitre 4 : intégrales */
/* 1 ---- Riemann ---- */
var R1 = {
  x2: {n: "f(x) = x² sur [0 ; 3]", f: function(x){ return x * x; }, a: 0, b: 3, I: 9, y1: 10},
  sin: {n: "f(x) = sin x sur [0 ; π]", f: Math.sin, a: 0, b: PI, I: 2, y1: 1.4},
  exp: {n: "f(x) = eˣ sur [0 ; 2]", f: Math.exp, a: 0, b: 2, I: Math.exp(2) - 1, y1: 8},
  inv: {n: "f(x) = 1/x sur [1 ; 5]", f: function(x){ return 1 / x; }, a: 1, b: 5, I: Math.log(5), y1: 1.3},
  sqrt: {n: "f(x) = √x sur [0 ; 4]", f: Math.sqrt, a: 0, b: 4, I: 16 / 3, y1: 2.5}
};
SFA.sim({
  id: "um-c04-riemann", ch: "c04", tag: "Sommes de Riemann",
  titre: "L'intégrale comme limite de sommes de rectangles",
  resume: "Coupe [a ; b] en n bandes et verse l'aire de chaque rectangle dans l'éprouvette : la somme se rapproche du trait « intégrale exacte ». Glisse le point d'échantillonnage et compare les vitesses de convergence.",
  but: "Choisis la fonction, la méthode et n. « Remplir » verse les rectangles un à un dans l'éprouvette de droite. Glisse un point noir à l'intérieur d'un rectangle : tu passes en mode « libre » (point ξ placé à la fraction θ de chaque bande). En bas, l'erreur en fonction de n (échelles log) : la pente révèle 1/n ou 1/n². Défi : en mode libre, trouve θ qui donne l'intégrale à 0,1 % près.",
  aRetenir: "∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>n→∞</sub> Σ f(ξᵢ)Δx avec Δx = (b − a)/n et ξᵢ dans la i-ème bande. Pour une fonction croissante, la somme de gauche sous-estime et celle de droite surestime ; leur erreur décroît comme 1/n, celle du point milieu et des trapèzes comme 1/n² (droite deux fois plus pentue en échelle log).",
  piege: "L'intégrale est une aire algébrique : la partie sous l'axe Ox compte négativement. Une aire (positive) s'obtient avec ∫|f|. Et le θ « parfait » trouvé pour un n ne marche plus pour un autre n.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.9}); lay2(c, 0.9, 1.3);
    var fs = k.select("Fonction", [["x2", "x² sur [0 ; 3]"], ["sin", "sin x sur [0 ; π]"], ["exp", "eˣ sur [0 ; 2]"], ["inv", "1/x sur [1 ; 5]"], ["sqrt", "√x sur [0 ; 4]"]], "x2", function(){ won = false; });
    var md = k.seg("Méthode", [["g", "Gauche"], ["d", "Droite"], ["m", "Milieu"], ["t", "Trapèzes"], ["l", "Libre θ"]], "g"), n = k.slider("Nombre n de bandes", 1, 100, 1, 6, "");
    var th = 0.3, fill = {on: false, p: 1}, won = false;
    var lp = k.loop(function(dt){ fill.p += dt * Math.max(0.6, 6 / n.value) * 0.5; if (fill.p >= 1){ fill.p = 1; lp.pause(); } k.redraw(); });
    k.button("▶ Remplir l'éprouvette", function(){ fill.p = 0; lp.play(); }, true);
    var ro = k.readouts(["Somme Sₙ", "Intégrale exacte I", "Erreur Sₙ − I", "Erreur relative"]), nt = k.note("", "");
    function theta(m){ return m === "g" ? 0 : m === "d" ? 1 : m === "m" ? 0.5 : th; }
    function sum(T, m, N){ var h = (T.b - T.a) / N, s = 0; for (var i = 0; i < N; i++){ var x0 = T.a + i * h; s += m === "t" ? (T.f(x0) + T.f(x0 + h)) / 2 : T.f(x0 + theta(m) * h); } return s * h; }
    var G = null, grab = false; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (!G) return; var T = R1[fs.value], N = n.value, h = (T.b - T.a) / N;
      if (t === "down"){ grab = false; var x = G.ix(p.x); if (x > T.a && x < T.b && p.y > G.T && p.y < G.B){ grab = true; md.set("l"); } }
      if ((t === "down" || t === "drag") && grab){ var x2 = G.ix(p.x), i = cl(Math.floor((x2 - T.a) / h), 0, N - 1); th = Math.round(cl((x2 - T.a - i * h) / h, 0, 1) * 1000) / 1000; md.set("l"); k.redraw(); }
      if (t === "up") grab = false;
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, T = R1[fs.value], N = n.value, h = (T.b - T.a) / N, m = md.value, H = c.H, h1 = Math.round(H * 0.62), gw = 64;
      var ax = axIn(c, {x: 0, y: 0, w: c.W - gw, h: h1}, {x0: T.a - (T.b - T.a) * 0.05, x1: T.b + (T.b - T.a) * 0.05, y0: -T.y1 * 0.06, y1: T.y1, xl: "x", yl: "y", t: 12, b: 26}); G = ax;
      var shown = Math.ceil(fill.p * N - 1e-9), part = 0, s = sum(T, m, N);
      for (var i = 0; i < N; i++){ var x0 = T.a + i * h, x1 = x0 + h, on = i < shown, y, ar;
        ctx.save(); ctx.globalAlpha = on ? 1 : 0.25; ctx.beginPath();
        if (m === "t"){ ctx.moveTo(ax.X(x0), ax.Y(0)); ctx.lineTo(ax.X(x0), ax.Y(T.f(x0))); ctx.lineTo(ax.X(x1), ax.Y(T.f(x1))); ctx.lineTo(ax.X(x1), ax.Y(0)); ctx.closePath(); ar = (T.f(x0) + T.f(x1)) / 2 * h; }
        else { y = T.f(x0 + theta(m) * h); ctx.rect(ax.X(x0), ax.Y(y), ax.X(x1) - ax.X(x0), ax.Y(0) - ax.Y(y)); ar = y * h; }
        ctx.fillStyle = i === shown - 1 && fill.p < 1 ? "rgba(224,122,31,.55)" : "rgba(194,106,12,.25)"; ctx.fill(); ctx.strokeStyle = P.amber; ctx.lineWidth = N > 40 ? 0.6 : 1.3; ctx.stroke(); ctx.restore();
        if (on) part += ar;
        if (m !== "t" && N <= 40){ var xs = x0 + theta(m) * h; D.dot(c, ax.X(xs), ax.Y(T.f(xs)), N > 20 ? 2.5 : 3.5, P.ink); D.line(c, ax.X(xs), ax.Y(0), ax.X(xs), ax.Y(T.f(xs)), "rgba(15,27,45,.25)", 1, [2, 3]); }
      }
      D.fn(c, ax, T.f, P.acc, 3);
      if (m === "l" && N <= 40){ var xh = T.a + th * h; hnd(c, ax.X(xh), ax.Y(T.f(xh)), P.ink, "θ = " + F(th, 2)); }
      /* éprouvette */
      var tx = c.W - gw + 18, tw = 26, tt = ax.T + 10, tb = ax.B, top = Math.max(T.I, s) * 1.2, lv = function(v){ return tb - v / top * (tb - tt); };
      ctx.save(); ctx.fillStyle = "rgba(194,106,12,.55)"; ctx.fillRect(tx, lv(Math.max(0, part)), tw, tb - lv(Math.max(0, part))); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx, tt - 6); ctx.lineTo(tx, tb); ctx.lineTo(tx + tw, tb); ctx.lineTo(tx + tw, tt - 6); ctx.stroke(); ctx.restore();
      D.line(c, tx - 6, lv(T.I), tx + tw + 6, lv(T.I), P.green, 2.4); D.text(c, "I", tx + tw + 9, lv(T.I), {size: 12, color: P.green, align: "left", math: true});
      D.text(c, "Sₙ", tx + tw / 2, tt - 14, {size: 11, color: P.amber, math: true});
      /* erreur relative en fonction de n (log-log) */
      var bb = {x: 0, y: h1, w: c.W, h: H - h1}, xt = [[0, "1"], [Math.log10(2), "2"], [Math.log10(5), "5"], [1, "10"], [Math.log10(20), "20"], [Math.log10(50), "50"], [2, "100"]], yt = [[0, "100 %"], [-2, "1 %"], [-4, "0,01 %"], [-6, "10⁻⁴ %"], [-8, ""]];
      var ax2 = axBox(c, bb, {x0: 0, x1: 2, y0: -8, y1: 0.3, xt: xt, yt: yt, l: 54, t: 22, b: 30, xb: true});
      D.text(c, "n (échelle log)", ax2.R, ax2.B + 22, {size: 10.5, color: "#2c3a4e", align: "right"});
      D.text(c, "Erreur relative |Sₙ − I| / I", 8, h1 + 8, {size: 10.5, color: "#5f6b7a", align: "left", weight: 700});
      var meths = [["g", P.blue, "gauche"], ["m", P.green, "milieu"], ["t", P.violet, "trapèzes"]]; if (m === "d" || m === "l") meths.push([m, P.amber, m === "d" ? "droite" : "libre"]);
      meths.forEach(function(q){ ctx.save(); ctx.beginPath(); ctx.rect(ax2.L, ax2.T, ax2.R - ax2.L, ax2.B - ax2.T); ctx.clip(); ctx.strokeStyle = q[1]; ctx.lineWidth = q[0] === m ? 3 : 1.6; ctx.globalAlpha = q[0] === m ? 1 : 0.55; ctx.beginPath(); var st = false; for (var j = 1; j <= 100; j++){ var e = Math.abs(sum(T, q[0], j) - T.I) / T.I, ly = Math.log10(Math.max(e, 1e-12)); st ? ctx.lineTo(ax2.X(Math.log10(j)), ax2.Y(ly)) : ctx.moveTo(ax2.X(Math.log10(j)), ax2.Y(ly)); st = true; } ctx.stroke(); ctx.restore(); });
      D.legend(c, meths.map(function(q){ return [q[1], q[2]]; }), ax2.L + 6, ax2.B - 6 - meths.length * 17 - 10, {});
      var er = Math.abs(s - T.I) / T.I; D.dot(c, ax2.X(Math.log10(N)), ax2.Y(Math.log10(Math.max(er, 1e-12))), 5.5, P.red);
      ro.set(0, F(s, 5)); ro.set(1, F(T.I, 5)); ro.set(2, S.sci(s - T.I)); ro.set(3, F(er * 100, 3) + " %");
      if (m === "l"){ if (er < 1e-3){ won = true; nt.set("Défi réussi : avec θ = " + F(th, 3) + " et n = " + N + ", Sₙ = " + F(s, 4) + " colle à I = " + F(T.I, 4) + " (erreur " + F(er * 100, 3) + " %). Le théorème des valeurs intermédiaires garantit qu'un tel θ existe entre la somme de gauche et celle de droite. Change n : ce θ ne marche plus exactement !", "ok"); }
        else nt.set("Défi : glisse le point noir dans sa bande (θ entre 0 et 1) jusqu'à ce que Sₙ égale I à 0,1 % près. Actuellement " + (s < T.I ? "trop petit : " : "trop grand : ") + F(er * 100, 2) + " %.", "warn"); }
      else nt.set(m === "g" || m === "d" ? (T.f(T.a) < T.f(T.b) ? (m === "g" ? "f croissante : la somme de gauche sous-estime l'aire ; erreur en 1/n (droite de pente −1 en bas)." : "f croissante : la somme de droite surestime l'aire ; erreur en 1/n.") : (m === "g" ? "f décroissante : la somme de gauche surestime l'aire." : "f décroissante : la somme de droite sous-estime l'aire.")) + " Glisse un point noir pour le mode libre (défi)." : "Le point milieu et les trapèzes compensent en partie les erreurs : leur courbe d'erreur descend deux fois plus vite (pente −2 : erreur en 1/n²).", "");
    });
  }
});

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 2 ---- théorème fondamental (refonte vague 7, 28/12/2026) : l'aire sous f se verse dans une cuve, le niveau trace F ; même échelle verticale : la hauteur de f est la pente de F ---- */
var FT = {
  cos:  {o:"cos x", n:"cos x", f:Math.cos, F:Math.sin, p:"sin x", x1:2 * Math.PI, y:[-1.3, 1.3], Y:[-1.45, 1.6], u:1, a0:Math.PI / 6, b0:Math.PI / 2, xt:[[0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"], [3 * Math.PI / 2, "3π/2"], [2 * Math.PI, "2π"]]},
  quad: {o:"x² − 1", n:"x² − 1", f:function(x){ return x * x - 1; }, F:function(x){ return x * x * x / 3 - x; }, p:"x³/3 − x", x1:2.6, y:[-1.5, 6.2], Y:[-1.6, 4.6], u:2, a0:1, b0:2},
  gauss:{o:"e^(−x²)", n:"e^{−x²}", f:function(x){ return Math.exp(-x * x); }, F:null, p:null, x1:3, y:[-0.15, 1.2], Y:[-0.12, 1.15], u:0.5, a0:0.5, b0:1.5},
  arct: {o:"1/(1 + x²)", n:"1/(1 + x²)", f:function(x){ return 1 / (1 + x * x); }, F:Math.atan, p:"arctan x", x1:5, y:[-0.15, 1.2], Y:[-0.12, 1.6], u:0.5, a0:1, b0:3}
};
SFA.sim({
  id: "um-c04-theoreme-fondamental", ch: "c04", tag: "Théorème fondamental",
  titre: "Aire accumulée et pente : le théorème fondamental du calcul",
  resume: "L'aire algébrique entre f et l'axe se verse dans une cuve : le niveau, c'est F(x). Une tranche de largeur Δx fait monter F d'à peu près f(x)·Δx, d'autant plus juste que Δx est petit : la pente de F vaut f(x). Sous l'axe, l'aire compte en négatif et le niveau descend.",
  but: "Glisse x : l'aire de 0 à x remplit la cuve et F se trace. Compare la hauteur orange de f et la pente orange de F. Réduis Δx : le quotient ΔF/Δx s'approche de f(x). Puis choisis « De a à b » et glisse les deux bornes.",
  aRetenir: "Si F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt avec f continue, alors F′(x) = f(x) : F est une primitive de f. Conséquence : ∫<sub>a</sub><sup>b</sup> f = G(b) − G(a) pour n'importe quelle primitive G de f. Là où f > 0, F croît ; là où f < 0, F décroît.",
  piege: "Les primitives sont définies à une constante près : F(x) = x³/3 − x + C. Et certaines fonctions continues, comme e<sup>−x²</sup>, n'ont pas de primitive exprimable avec les fonctions usuelles : F existe quand même, c'est l'aire.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:null, hd:null, run:false, fl:0, lab:{}}, G = {}, tick = M.clock(), TB = {}, PO = "#1a6fb0", NE = M.RD;
    var fs = k.select("Fonction f", Object.keys(FT).map(function(q){ return [q, FT[q].o]; }), "cos", function(){ stop(); init(); });
    var vu = k.seg("Vue", [["acc", "L'aire de 0 à x"], ["ab", "De a à b"]], "acc", stop);
    var sa = k.slider("Borne a", 0, 6.28, 0.01, 0.52, "", stop), saE = M.last(k), xs = k.slider("Position x", 0, 6.28, 0.01, 1.05, "", stop), xsE = M.last(k), sb = k.slider("Borne b", 0, 6.28, 0.01, 1.57, "", stop), sbE = M.last(k), dx = k.slider("Largeur Δx de la dernière tranche", 0.02, 0.6, 0.01, 0.4, "", stop), dxE = M.last(k);
    k.button("Remplir de 0 à la fin", function(){ stop(); vu.set("acc"); xs.set(0); st.run = true; }, true);
    var demo = M.demo(k, [{d:19.4, f:acte1}, {d:7.8, f:acte2}], function(){ st.run = false; st.lab = {}; });
    var ro = k.readouts(["F(x) = ∫<sub>0</sub><sup>x</sup> f", "f(x)", "ΔF/Δx (dernière tranche)", "Primitive"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; if (dx.value === st.dl && dx.value < 0.2) dx.set(0.4); } }   /* la démo laisse Δx très petit : on rend une tranche visible à l’élève */
    function init(){ var E = FT[fs.value]; [sa, xs, sb].forEach(function(s){ s.el.max = E.x1; }); sa.set(E.a0); sb.set(E.b0); xs.set(+(E.x1 * 0.4).toFixed(2)); dx.el.max = +(E.x1 / 10).toFixed(2); dx.set(E.x1 / 16); }
    /* F de la page : primitive exacte si elle existe, sinon intégrale numérique (Simpson, table) */
    function prim(q, x){ var E = FT[q]; if (E.F) return E.F(x); var n = 600, h = E.x1 / n, t = TB[q], i; if (!t){ t = [0]; for (i = 0; i < n; i++) t.push(t[i] + h / 6 * (E.f(i * h) + 4 * E.f((i + 0.5) * h) + E.f((i + 1) * h))); TB[q] = t; } i = Math.min(n - 1, Math.max(0, Math.floor(x / h))); var r = x - i * h; return t[i] + r / 6 * (E.f(i * h) + 4 * E.f(i * h + r / 2) + E.f(x)); }
    function pose(v, x, d){ if (fs.value !== "cos"){ fs.set("cos"); init(); } vu.set(v); if (v === "acc"){ xs.set(x); dx.set(d); st.dl = dx.value; } else { sa.set(x); sb.set(d); } }
    init(); var P3 = Math.PI / 3;
    /* démo : la tranche s'affine (Δx = 0,45, puis 0,2, puis 0,02) et le quotient n'est écrit qu'une fois la largeur atteinte ; la tangente et sa pente n'arrivent qu'après */
    var QF = [{n:["ΔF"], d:["Δx"]}, " ≈ "];
    var A1 = [[0, ["À quelle vitesse l’aire grandit-elle ?"], ["l’aire se verse dans la cuve"]], [1.5, {alt:[["Le niveau de la cuve, c’est ", {t:"F(x)", c:M.GR}], ["Le niveau, c’est ", {t:"F(x)", c:M.GR}]]}, ["F(x) : aire algébrique entre 0 et x"]], [3.8, QF.concat([{t:"0,675", c:M.AM}]), ["dernière tranche, Δx = 0,45 : ΔF ≈ f(x)·Δx", "tranche Δx = 0,45 : ΔF ≈ f(x)·Δx"]], [5.6, QF.concat([{t:"0,583", c:M.AM}]), ["Δx = 0,2 : le rectangle colle mieux à la tranche", "Δx = 0,2 : le rectangle colle mieux"]], [7, QF.concat([{t:"0,509", c:M.AM}]), ["Δx = 0,02 : vers quel nombre va ce quotient ?", "Δx = 0,02 : vers quel nombre ?"]], [8.2, ["F′(π/3) = f(π/3) = ", {t:"0,5", c:M.AM}], ["quand Δx → 0 : la pente de F est la hauteur de f", "la pente de F, c’est la hauteur de f"]],
      [9.9, ["f > 0 : F monte"], ["de moins en moins vite, car f diminue"]], [11.4, ["f = 0 : F est au plus haut"], ["pente nulle en π/2 ; F(π/2) = 1"]], [12.8, ["f < 0 : F redescend"], ["sous l’axe, l’aire compte en négatif"], {t:"aire négative", c:M.RD}], [15, ["f > 0 : F remonte"], ["au-dessus de l’axe, l’aire compte en positif", "l’aire compte à nouveau en positif"]], [17, ["F′(x) = f(x)"], ["F est une primitive de f : ici F(x) = sin x"], {t:"pour tout x", c:M.GR}]];
    var A2 = [[0, ["Et l’aire de a à b ?"], ["a = π/6, et b avance"]], [1.4, ["Le niveau monte de F(a) à F(b)"], ["l’aire de a à b, c’est cette montée"]], [4.1, [{I:1, a:"a", b:"b"}, "cos x dx = 1 − 0,5 = ", {t:"0,5", c:M.AM}], ["F(b) − F(a) = sin(π/2) − sin(π/6)"]]];
    function acte1(t){ var x = M.keys(t, [[0, 0.02], [1.5, 0.35], [3.5, P3], [9.9, P3], [11.4, Math.PI / 2], [12.5, Math.PI / 2], [15, 3 * Math.PI / 2], [17, 2 * Math.PI]]), d = M.keys(t, [[0, 0.02], [3.3, 0.02], [3.8, 0.45], [5.2, 0.45], [5.6, 0.2], [6.6, 0.2], [7, 0.02], [9.9, 0.02], [10.5, 0.25]]); pose("acc", x, +d.toFixed(2)); st.pente = t >= 8.2; st.hd = M.titre(t, A1); }
    function acte2(t){ pose("ab", Math.PI / 6, M.keys(t, [[0, Math.PI / 6 + 0.02], [0.8, 0.7], [4, Math.PI / 2]])); st.pente = true; st.hd = M.titre(t, A2); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = FT[fs.value], ab = vu.value === "ab", inn = p.x > a.L - 10 && p.x < a.R + 10 && p.y > a.T - 6 && p.y < G.b + 10; if (t === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; } if (t === "up"){ st.drag = null; return; } if (t === "down"){ if (!inn) return; stop(); st.drag = !ab ? "x" : Math.abs(a.X(sa.value) - p.x) <= Math.abs(a.X(sb.value) - p.x) ? "a" : "b"; } if (!st.drag) return;
      var x = D.clamp(a.ix(p.x), 0, E.x1), cr = (E.xt || []).map(function(z){ return z[0]; }); if (fs.value === "quad") cr = [0, 1, 2]; cr.forEach(function(z){ if (Math.abs(a.X(z) - a.X(x)) < 5) x = z; }); (st.drag === "x" ? xs : st.drag === "a" ? sa : sb).set(x); k.redraw(); });
    function nomx(E, x){ var r = null; if (fs.value === "cos") [[0, "0"], [1 / 6, "π/6"], [1 / 4, "π/4"], [1 / 3, "π/3"], [1 / 2, "π/2"], [2 / 3, "2π/3"], [1, "π"], [3 / 2, "3π/2"], [2, "2π"]].forEach(function(z){ if (Math.abs(x - z[0] * Math.PI) < 1e-9) r = z[1]; }); return r || M.n(x, 2); }
    function v4(v, d){ return M.n(v, d == null ? 2 : d); } function sg(v, d){ return M.ex(v, d == null ? 2 : d) ? " = " : " ≈ "; }
    function render(ctx, W){
      var q = fs.value, E = FT[q], ab = vu.value === "ab", HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, i, xa = ab ? sa.value : 0, xb = ab ? sb.value : xs.value, Fx = function(x){ return prim(q, x); }, F1 = Fx(xa), F2 = Fx(xb), fx = E.f(xb), d = Math.min(dx.value, xb), pen = !demo.on || st.pente, dF = F2 - Fx(xb - d), tau = d > 1e-9 ? dF / d : fx, tr = !ab && d > 1e-9;
      M.show(saE, ab); M.show(sbE, ab); M.show(xsE, !ab); M.show(dxE, !ab);
      if (!hd) hd = ab ? [{alt:[[{I:1, a:"a", b:"b"}, "f(x) dx = F(b) − F(a)" + sg(F2 - F1), {t:v4(F2 - F1), c:M.AM}], [{I:1, a:"a", b:"b"}, "f(x) dx" + sg(F2 - F1), {t:v4(F2 - F1), c:M.AM}]]}, ["a = " + nomx(E, xa) + ", b = " + nomx(E, xb) + (xb < xa ? " : b < a, le signe change" : fx < 0 && E.f((xa + xb) / 2) < 0 ? " : sous l’axe, l’aire compte en négatif" : " : la variation du niveau entre a et b"), "a = " + nomx(E, xa) + ", b = " + nomx(E, xb)]] : [["F(x)" + sg(F2), {t:v4(F2), c:F2 < -1e-9 ? NE : PO}], ["aire algébrique de 0 à x = " + nomx(E, xb) + " ; débit f(x)" + sg(fx) + v4(fx), "de 0 à x = " + nomx(E, xb) + " ; f(x)" + sg(fx) + v4(fx)]];
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), h1 = 238, L = 44, cu = W < 420 ? 62 : 76, R = W - 24 - cu, yc = y0 + h1 + 8; D.card(ctx, 10, y0, W - 20, h1); D.card(ctx, 10, yc, W - 20, H - 10 - yc);
      /* même nombre de pixels par unité sur les deux graphes */
      var T1 = y0 + 16, B1 = y0 + h1 - 26, T2 = yc + 18, B2 = H - 38, u = Math.min((B1 - T1) / (E.y[1] - E.y[0]), (B2 - T2) / (E.Y[1] - E.Y[0])), pd = E.x1 * 0.02, tk = E.xt || null, a = G.a = M.axes(ctx, {L:L, R:R, T:T1, B:B1, x0:-pd, x1:E.x1 + pd, y0:E.y[0], y1:E.y[0] + (B1 - T1) / u, sy:E.u, xt:tk, yl:" "}), b = M.axes(ctx, {L:L, R:R, T:T2, B:B2, x0:-pd, x1:E.x1 + pd, y0:E.Y[0], y1:E.Y[0] + (B2 - T2) / u, sy:E.u, xt:tk, yl:" "}); G.b = B2; D.T(ctx, "x", L - 18, B2 + 13, {s:15, w:800}); D.T(ctx, "x", L - 18, B1 + 13, {s:15, w:800});
      D.T(ctx, "f", L - 18, T1 + 9, {s:19, w:800, c:M.BL}); D.T(ctx, "F", L - 18, T2 + 9, {s:19, w:800, c:M.GR});
      var pos = dk ? "rgba(90,170,230,.34)" : "rgba(26,111,176,.24)", neg = dk ? "rgba(240,110,95,.34)" : "rgba(192,50,29,.22)", XA = a.X(xa), XB = a.X(xb), lo = Math.min(xa, xb), hi = Math.max(xa, xb), sgn = xb < xa ? -1 : 1;
      /* aire signée */
      D.raw(ctx, function(){ M.area(ctx, a, function(x){ return Math.max(0, E.f(x)); }, null, lo, hi, sgn > 0 ? pos : neg, 240); M.area(ctx, a, function(x){ return Math.min(0, E.f(x)); }, null, lo, hi, sgn > 0 ? neg : pos, 240); });
      var SGN = []; function signes(){ var s0 = null, d0 = lo, N = 160, j, h9 = tr ? Math.max(lo, hi - d) : hi; for (j = 0; j <= N; j++){ var x = lo + (h9 - lo) * j / N, s = E.f(x) * sgn > 0; if (s0 === null) s0 = s; if (s !== s0 || j === N){ var w = a.X(x) - a.X(d0), m = (d0 + x) / 2, hm = Math.abs(a.Y(E.f(m)) - a.Y(0)); if (w > 40 && hm > 26 && (ab || Math.abs(a.X(m) - XB) > 92)) { D.T(ctx, s0 ? "+" : "−", a.X(m), a.Y(E.f(m) * 0.45), {s:22, w:800, c:s0 ? PO : NE}); SGN.push([a.X(m) - 8, a.Y(E.f(m) * 0.45) - 9, a.X(m) + 8, a.Y(E.f(m) * 0.45) + 9]); } s0 = s; d0 = x; } } } signes();
      /* dernière tranche : sa vraie forme sous la courbe (c'est elle qui est versée), et en contour le rectangle f(x) × Δx qui l'approche */
      if (tr){ D.raw(ctx, function(){ M.area(ctx, a, E.f, null, xb - d, xb, dk ? "rgba(255,190,110,.62)" : "rgba(224,138,30,.6)", 40); }); var g9 = a.X(xb - d), y9 = a.Y(fx), z9 = a.Y(0); if (XB - g9 > 7 && Math.abs(y9 - z9) > 2) D.line(ctx, [[g9, z9], [g9, y9], [XB, y9], [XB, z9]], M.AM, 2); }
      M.curve(ctx, a, E.f, [[-pd, E.x1 + pd]], M.BL, 4, {n:500});
      /* F : tracée jusqu'à x (entière en vue a, b) */
      M.curve(ctx, b, Fx, [[0, E.x1]], M.GR, 2.4, {al:!demo.on ? 0.35 : 0, n:400}); M.curve(ctx, b, Fx, [ab ? [lo, hi] : [0, xb]], M.GR, 4.2, {n:400});
      /* ---- cuve et tuyau ---- */
      var qx = W - 22 - cu + 12, qw = cu - 14, cx = qx + qw / 2, Z0 = b.Y(0), N2 = b.Y(F2), N1 = b.Y(F1), eau = dk ? "rgba(90,150,210,.38)" : "rgba(150,190,226,.55)", eau2 = dk ? "rgba(90,170,230,.75)" : "rgba(26,111,176,.62)", bas = B2 + 4;
      D.raw(ctx, function(){ D.rr(ctx, qx, T2 - 4, qw, bas - T2 + 4, 7); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(215,227,240,.38)"; ctx.fill(); ctx.save(); D.rr(ctx, qx + 2, T2 - 4, qw - 4, bas - T2 + 2, 6); ctx.clip(); var rf = ab ? N1 : Z0; ctx.fillStyle = eau; ctx.fillRect(qx, Math.max(rf, N2), qw, bas);
        if (N2 < rf){ ctx.fillStyle = eau2; ctx.fillRect(qx, N2, qw, rf - N2); } else if (N2 > rf + 0.5){ ctx.fillStyle = dk ? "rgba(240,110,95,.22)" : "rgba(192,50,29,.13)"; ctx.fillRect(qx, rf, qw, N2 - rf); ctx.strokeStyle = dk ? "rgba(240,130,115,.55)" : "rgba(192,50,29,.5)"; ctx.lineWidth = 1.3; ctx.beginPath(); for (var h = rf - qw; h < N2 + qw; h += 9){ ctx.moveTo(qx, h + qw); ctx.lineTo(qx + qw, h); } ctx.save(); ctx.beginPath(); ctx.rect(qx, rf, qw, N2 - rf); ctx.clip(); ctx.beginPath(); for (h = rf - qw; h < N2 + qw; h += 9){ ctx.moveTo(qx, h + qw); ctx.lineTo(qx + qw, h); } ctx.stroke(); ctx.restore(); }
        if (tr && Math.abs(dF) > 1e-6){ var Np = b.Y(F2 - dF); ctx.fillStyle = dk ? "rgba(255,190,110,.75)" : "rgba(224,138,30,.7)"; ctx.fillRect(qx, Math.min(N2, Np), qw, Math.abs(N2 - Np)); }
        ctx.fillStyle = dk ? "rgba(230,240,255,.6)" : "rgba(255,255,255,.95)"; ctx.fillRect(qx, N2 - 0.8, qw, 1.8); ctx.fillStyle = D.lin(ctx, qx, 0, qx + qw, 0, [[0, "rgba(255,255,255,.28)"], [0.25, "rgba(255,255,255,0)"], [0.8, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.22)"]]); ctx.fillRect(qx, T2, qw, bas); ctx.restore();
        ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(qx, T2 - 8); ctx.lineTo(qx, bas - 7); ctx.quadraticCurveTo(qx, bas, qx + 7, bas); ctx.lineTo(qx + qw - 7, bas); ctx.quadraticCurveTo(qx + qw, bas, qx + qw, bas - 7); ctx.lineTo(qx + qw, T2 - 8); ctx.stroke(); });
      if (!ab){ /* débitmètre et tuyau : l'eau descend si f > 0, remonte si f < 0 */
        var my = T1 + 24, pw = 13, py0 = my + 21, py1 = T2 + 16; st.fl += (st.dt || 0) * fx * 46 * Math.min(1, E.x1 / 6.28) * (E.u === 2 ? 0.4 : 1); var fr = Math.min(1, Math.abs(fx) / (E.u === 2 ? 3 : 1));
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, dk ? [[0, "#33415a"], [0.5, "#4a5b78"], [1, "#2a3548"]] : [[0, "#c3cedb"], [0.45, "#f1f5f9"], [1, "#b3c0cf"]]); ctx.fillRect(cx - pw / 2, py0 - 4, pw, py1 - py0 + 4); ctx.save(); ctx.beginPath(); ctx.rect(cx - pw / 2 + 2, py0 - 4, pw - 4, py1 - py0 + 4); ctx.clip(); if (fr > 0.01){ ctx.fillStyle = fx > 0 ? (dk ? "rgba(90,170,230,.9)" : "rgba(26,111,176,.75)") : (dk ? "rgba(240,120,105,.85)" : "rgba(192,50,29,.6)"); var ww = (pw - 4) * Math.max(0.2, fr); ctx.fillRect(cx - ww / 2, py0 - 4, ww, py1 - py0 + 4); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2; ctx.lineCap = "round"; var sp = 17, of = ((st.fl % sp) + sp) % sp, s = fx > 0 ? 1 : -1; for (var yy = py0 - sp + of; yy < py1 + sp; yy += sp){ ctx.beginPath(); ctx.moveTo(cx - 3, yy - 2 * s); ctx.lineTo(cx, yy + 2 * s); ctx.lineTo(cx + 3, yy - 2 * s); ctx.stroke(); } } ctx.restore(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py0 - 4); ctx.lineTo(cx - pw / 2, py1); ctx.moveTo(cx + pw / 2, py0 - 4); ctx.lineTo(cx + pw / 2, py1); ctx.stroke(); });
        if (fx > 0.02 * E.y[1] && N2 > py1) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(90,170,230,.75)" : "rgba(26,111,176,.55)"; var ww = (pw - 4) * Math.max(0.2, fr); ctx.fillRect(cx - ww / 2, py1, ww, N2 - py1); });
        if (fx < 0) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,185,220,.35)" : "rgba(120,145,175,.35)"; ctx.fillRect(cx - pw / 2, py1, pw, Math.max(0, N2 + 14 - py1)); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py1); ctx.lineTo(cx - pw / 2, Math.max(py1, N2 + 14)); ctx.moveTo(cx + pw / 2, py1); ctx.lineTo(cx + pw / 2, Math.max(py1, N2 + 14)); ctx.stroke(); });
        D.box(ctx, qx - 5, my - 21, qw + 10, 44, "#e6eaf0", 8); D.T(ctx, D.tw(ctx, "débit f(x)", 12.5, 800) < qw + 6 ? "débit f(x)" : "débit", cx, my - 11, {s:12.5, w:800, c:D.MUT}); D.lcd(ctx, qx, my - 2, qw, 20, v4(fx), D.tw(ctx, v4(fx), 15, 800) > qw - 15 ? 13 : 15); }
      else { D.box(ctx, qx - 5, T1 + 3, qw + 10, 44, "#e6eaf0", 8); D.T(ctx, "de a à b", cx, T1 + 13, {s:12.5, w:800, c:D.MUT}); D.lcd(ctx, qx, T1 + 22, qw, 20, v4(F2 - F1), D.tw(ctx, v4(F2 - F1), 15, 800) > qw - 15 ? 13 : 15); }
      M.dotline(ctx, qx, Z0, qx + qw, Z0, D.INK, 1.6, [5, 3]); D.raw(ctx, function(){ D.line(ctx, [[R, Z0], [qx, Z0]], dk ? "#8a97aa" : "#7a8696", 1.6); }); if (ab) D.T(ctx, "cuve", cx, bas + 13, {s:13, w:800, c:D.INK}); else D.T(ctx, "F(x)", cx, bas + 13, {s:15, w:800, c:M.GR});
      /* niveau reporté */
      if (!ab) M.dotline(ctx, b.X(xb), N2, qx, N2, M.GR, 1.8, [5, 4]);
      if (ab){ [[xa, F1, "a"], [xb, F2, "b"]].forEach(function(z){ var X = a.X(z[0]); M.clip(ctx, a, function(){ D.line(ctx, [[X, Math.min(a.Y(0), a.Y(E.f(z[0])))], [X, a.B]], D.MUT, 1.3, [4, 4]); }); D.line(ctx, [[X, T2], [X, b.Y(z[1])]], D.MUT, 1.1, [2, 4]); M.dotline(ctx, X, b.Y(z[1]), qx, b.Y(z[1]), M.GR, 1.8, [5, 4]); });
        var bx = R - 12, oa = M.obs(), of = M.obs(), Y00 = a.Y(0); if (Math.abs(N2 - N1) > 8) D.arrow(ctx, bx, N1, bx, N2, M.AM, 4, 12); M.dot(ctx, b.X(xa), N1, M.GR, 6); M.dot(ctx, b.X(xb), N2, M.GR, 6.5);
        oa.c(b, Fx, demo.on ? lo : 0, demo.on ? hi : E.x1, 2.5, 200).l(b.L, Z0, b.R, Z0, 1).l(b.X(0), b.T, b.X(0), b.B, 1).l(b.X(xa), N1, b.R, N1, 1.5).l(b.X(xb), N2, b.R, N2, 1.5).l(b.X(xa), b.T, b.X(xa), N1, 1).l(b.X(xb), b.T, b.X(xb), N2, 1).l(bx, N1, bx, N2, 6).p(b.X(xa), N1, 8).p(b.X(xb), N2, 8);
        var hm = Math.min(N1, N2), bm = Math.max(N1, N2), tg = "F(b) − F(a)" + sg(F2 - F1) + v4(F2 - F1); M.lab(ctx, st.lab, "FF", tg, [[bx - 12, (N1 + N2) / 2, "right"], [bx - 12, hm - 14, "right"], [bx - 12, bm + 14, "right"], [bx - 12, hm - 32, "right"], [bx - 12, bm + 32, "right"], [L + 12, B2 - 14, "left"], [bx - 12, T2 + 14, "right"], [bx - 12, B2 - 14, "right"], [bx - 12, hm - 50, "right"], [bx - 12, bm + 50, "right"], [bx - 12, bm + 68, "right"]], oa, b, {s:16, c:M.AM});
        [[xa, F1, "F(a)"], [xb, F2, "F(b)"]].forEach(function(z, j){ var X = b.X(z[0]), Y = b.Y(z[1]), h9 = j ? (N2 <= N1 ? -1 : 1) : (N1 < N2 ? -1 : 1); M.lab(ctx, st.lab, z[2], z[2] + sg(z[1]) + v4(z[1]), [[X - 9, Y + 15 * h9, "right"], [X + 9, Y + 15 * h9, "left"], [X - 11, Y, "right"], [X + 9, Y - 15 * h9, "left"], [X - 9, Y - 15 * h9, "right"], [X + 9, Y + 31 * h9, "left"], [X - 9, Y + 31 * h9, "right"]].concat(M.ring(X, Y, [10, -10, 26, -26], [15 * h9, -15 * h9, 31 * h9, -31 * h9, 47 * h9, -47 * h9, 63 * h9, -63 * h9, 80 * h9, -80 * h9])), oa, b, {s:14, c:M.GR}); });
        of.c(a, E.f, 0, E.x1, 3, 200).l(a.L, Y00, a.R, Y00, 1).l(a.X(0), a.T, a.X(0), a.B, 1).l(a.X(xa), Math.min(Y00, a.Y(E.f(xa))), a.X(xa), a.B, 1).l(a.X(xb), Math.min(Y00, a.Y(E.f(xb))), a.X(xb), a.B, 1).p(a.X(xa), Y00, 9).p(a.X(xb), Y00, 9);
        [[xa, "a", D.INK], [xb, "b", D.INK]].forEach(function(z){ if (demo.on) M.dot(ctx, a.X(z[0]), Y00, z[2], 7); else M.grabIn(ctx, a, a.X(z[0]), Y00, z[2], st.T, "h"); });
        /* a à gauche de son point, b à droite (l'inverse si b < a) ; points presque confondus : a seul */
        [[xa, "a", D.INK], [xb, "b", D.INK]].forEach(function(z){ var sd = z[1] === (xa <= xb ? "a" : "b") ? -1 : 1, Xz = a.X(z[0]), Ca = []; if (z[1] === "b" && Math.abs(a.X(xb) - a.X(xa)) < 20) return; [17, 14, -16, 24, -24, 31].forEach(function(v9){ Ca.push([Xz + sd * 9, Y00 + v9, sd < 0 ? "right" : "left"]); }); [20, 23, -20, 27].forEach(function(v9){ Ca.push([Xz + sd * 3.5, Y00 + v9, sd < 0 ? "right" : "left"]); }); M.lab(ctx, st.lab, z[1], z[1], Ca, of, null, {s:17, c:z[2], pt:[Xz, Y00], cote:sd, max:34}); }); nomf(of); }
      else { /* hauteur de f = pente de F */
        var Yf = a.Y(fx), Y0 = a.Y(0); D.line(ctx, [[XB, Y0], [XB, Yf]], M.AM, 5.5); M.dot(ctx, XB, Yf, M.AM, 6.5); var X2 = b.X(xb), ux = b.X(1) - b.X(0), uy = -u * fx, nn = Math.hypot(ux, uy), Z0b = b.Y(0), oa = M.obs(), of = M.obs(); D.line(ctx, [[XB, Math.max(Y0, Yf)], [XB, B1]], D.MUT, 1.1, [2, 4]); D.line(ctx, [[XB, T2], [XB, N2]], D.MUT, 1.1, [2, 4]);
        of.c(a, E.f, 0, E.x1, 3, 200).l(a.L, Y0, a.R, Y0, 1).l(a.X(0), a.T, a.X(0), a.B, 1).l(XB, Y0, XB, Yf, 3.5).l(XB, Math.max(Y0, Yf), XB, a.B, 1).p(XB, Yf, 9);
        oa.c(b, Fx, 0, demo.on ? xb : E.x1, 3, 200).l(b.L, Z0b, b.R, Z0b, 1).l(b.X(0), b.T, b.X(0), b.B, 1).l(X2, N2, b.R, N2, 1.5).l(X2, b.T, X2, N2, 1).p(X2, N2, 9);
        if (pen){ /* tangente à F et triangle 1 → f(x), fermé par la tangente */
          var K = null; [1, -1].forEach(function(s){ var xk = X2 + s * ux, yk = N2 + s * uy; if (!K && xk > L + 3 && xk < R - 3 && yk > T2 + 3 && yk < B2 - 3) K = [s, xk, yk]; }); var l1 = Math.min(60, (R - L) * 0.22) / nn, av = Math.max(l1, K && K[0] > 0 ? 1.12 : 0), ar = Math.max(l1, K && K[0] < 0 ? 1.12 : 0);
          M.clip(ctx, b, function(){ D.line(ctx, [[X2 - ux * ar, N2 - uy * ar], [X2 + ux * av, N2 + uy * av]], M.AM, 3.6); }); oa.l(X2 - ux * ar, N2 - uy * ar, X2 + ux * av, N2 + uy * av, 3);
          var c1 = []; if (K && Math.abs(uy) > 7){ D.line(ctx, [[X2, N2], [K[1], N2]], M.AM, 1.8, [4, 3]); D.line(ctx, [[K[1], N2], [K[1], K[2]]], M.AM, 5); oa.l(X2, N2, K[1], N2, 1.5).l(K[1], N2, K[1], K[2], 3); var sv = K[2] < N2 ? 1 : -1; if (ux > 24) M.lab(ctx, st.lab, "un", "1", [[(X2 + K[1]) / 2, N2 + 13 * sv], [(X2 + K[1]) / 2 + 8, N2 + 13 * sv], [(X2 + K[1]) / 2 - 8, N2 + 13 * sv]], oa, b, {s:14, c:M.AM, seul:true}); c1 = [[K[1] + 10 * K[0], (N2 + K[2]) / 2, K[0] > 0 ? "left" : "right"]]; }
          M.lab(ctx, st.lab, "pente", "pente" + sg(fx) + v4(fx), c1.concat([[X2 + 14, N2 + 32, "left"], [X2 - 14, N2 + 32, "right"], [X2 - 14, N2 - 24, "right"], [X2 + 14, N2 - 24, "left"], [X2 + 14, N2 + 48, "left"], [X2 - 14, N2 + 48, "right"], [X2 - 14, N2 - 42, "right"], [X2 + 14, N2 - 42, "left"], [X2 + 30, N2 + 66, "left"], [X2 - 30, N2 - 60, "right"], [R - 12, B2 - 14, "right"], [L + 14, B2 - 14, "left"], [R - 12, T2 + 14, "right"]]), oa, b, {s:16, c:M.AM}); }
        else if (tr){ /* la tranche, vue sur F : Δx à l'horizontale, ΔF à la verticale */
          var Xd = b.X(xb - d), Np9 = b.Y(F2 - dF); if (X2 - Xd > 7){ D.line(ctx, [[Xd, Np9], [X2, Np9]], M.AM, 1.8, [4, 3]); D.line(ctx, [[X2, Np9], [X2, N2]], M.AM, 5); oa.l(Xd, Np9, X2, Np9, 1.5).l(X2, Np9, X2, N2, 3); M.lab(ctx, st.lab, "dF", "ΔF", [[X2 + 10, (Np9 + N2) / 2 + 1, "left"], [X2 + 10, N2 + 11, "left"], [X2 + 10, N2 + 13, "left"], [X2 + 10, N2 + 16, "left"]], oa, b, {s:16, c:M.AM}); if (X2 - Xd > 14) M.lab(ctx, st.lab, "dX", "Δx", [[X2 - 1, Np9 + 19, "right"], [X2 + 2, Np9 + 19, "right"], [X2 + 5, Np9 + 21, "right"], [X2 + 8, Np9 + 23, "right"]], oa, b, {s:15, c:M.AM}); } }
        /* f(x) : du côté extérieur de la courbe */
        nomf(of); var hs = fx >= 0 ? -1 : 1, og = Math.max(13, tr ? XB - a.X(xb - d) + 6 : 0), Cf = [[XB + 11, Yf + 13 * hs, "left"], [XB - og, Yf + 1 * hs, "right"], [XB - og, Yf + 5 * hs, "right"], [XB - og, Yf + 13 * hs, "right"], [XB - 11, Yf + 13 * hs, "right"], [XB + 12, Yf + 5 * hs, "left"], [XB + 15, Yf + 24 * hs, "left"], [XB - 15, Yf + 24 * hs, "right"], [XB + 13, Yf - 2 * hs, "left"], [XB - 13, Yf - 2 * hs, "right"], [XB + 24, Yf + 34 * hs, "left"], [XB - 24, Yf + 34 * hs, "right"], [XB + 13, Yf - 18 * hs, "left"], [XB - 13, Yf - 18 * hs, "right"]].concat(M.ring(XB, Yf, [13, -13, 28, -28], [30 * hs, -30 * hs, 46 * hs, -46 * hs]), M.ring(XB, Yf, [30, -30, 46, -46], [13 * hs, 0, 24 * hs, -14 * hs])); Cf = Cf.concat(Cf.map(function(z){ return z.concat(["f" + sg(fx) + v4(fx)]); })); M.lab(ctx, st.lab, "fx", "f(x)" + sg(fx) + v4(fx), Cf, of, a, {s:16, c:M.AM});
        M.dot(ctx, X2, N2, M.GR, 7); if (!demo.on) M.grabIn(ctx, a, XB, Y0, D.INK, st.T, "h"); }
      function nomf(o){ SGN.forEach(function(z){ o.b(z); }); M.lab(ctx, st.lab, "nom", "f(x) = " + E.n, q === "cos" ? [[(L + R) / 2, T1 + 14], [(L + R) / 2, T1 + 34], [R - 10, B1 - 14, "right"]] : q === "quad" ? [[L + 16, T1 + 14, "left"], [L + 16, T1 + 34, "left"], [R - 10, B1 - 14, "right"]] : [[R - 10, T1 + 14, "right"], [(L + R) / 2, T1 + 14], [R - 10, T1 + 34, "right"], [R - 10, T1 + 54, "right"], [(L + R) / 2, T1 + 54]], o, a, {s:15, c:M.BL, marge:10, mv:7}); }
      var pt9 = ro.el.querySelectorAll("small"), n9 = ab ? "F(b) − F(a) = ∫<sub>a</sub><sup>b</sup> f" : "F(x) = ∫<sub>0</sub><sup>x</sup> f"; if (st.n9 !== n9){ st.n9 = n9; pt9[0].innerHTML = n9; pt9[1].innerHTML = ab ? "f(b)" : "f(x)"; }
      ro.set(0, (M.ex(ab ? F2 - F1 : F2, 4) ? "" : "≈ ") + v4(ab ? F2 - F1 : F2, 4)); ro.set(1, (M.ex(fx, 4) ? "" : "≈ ") + v4(fx, 4)); ro.set(2, ab ? "—" : (M.ex(tau, 4) ? "" : "≈ ") + v4(tau, 4)); ro.set(3, E.p ? "F(x) = " + E.p : "pas de formule usuelle");
      note(ab ? "La même différence s’obtient avec n’importe quelle primitive G : la constante C disparaît dans G(b) − G(a)." : (E.p ? "" : "e<sup>−x²</sup> n’a pas de primitive exprimable avec les fonctions usuelles, mais F existe : c’est l’aire. ") + "Les deux graphes ont la même échelle verticale : pour un pas de 1, la tangente à F monte exactement de la hauteur orange de f. La couche orange versée est l’aire exacte de la dernière tranche ; le rectangle f(x)·Δx ne l’approche bien que si Δx est petit.", "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ var E = FT[fs.value], v = xs.value + dt * E.x1 / 8; if (v >= E.x1){ v = E.x1; st.run = false; } xs.set(v); } paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 3 ---- aire entre deux courbes (refonte vague 7, 28/12/2026) : une bande balaie la zone et sa jumelle pousse sur l'axe du bas ; là où g passe au-dessus, les bandes comptent en négatif, puis on les redresse ---- */
var AC = {
  par: {o:"x + 2 et x²", f:function(x){ return x + 2; }, g:function(x){ return x * x; }, F:"x + 2", G:"x²", w:[-1.9, 2.9, -0.9, 6.3], d:[-1.8, 2.8], a:-1, b:2, I:[-1, 2], lf:[-1.15, -1], lg:[-1.35, 1]},
  cub: {o:"x et x³ (elles se croisent)", f:function(x){ return x; }, g:function(x){ return x * x * x; }, F:"x", G:"x³", w:[-1.35, 1.35, -1.35, 1.35], d:[-1.25, 1.25], a:-1, b:1, I:[-1, 0, 1]},
  sc:  {o:"sin x et cos x", f:Math.sin, g:Math.cos, F:"sin x", G:"cos x", w:[-0.35, 6.55, -1.5, 1.5], d:[0, 2 * Math.PI], a:Math.PI / 4, b:5 * Math.PI / 4, I:[Math.PI / 4, 5 * Math.PI / 4], N:{"0.7854":"π/4", "3.9270":"5π/4", "6.2832":"2π"}},
  rac: {o:"√x et x²", f:function(x){ return Math.sqrt(Math.max(0, x)); }, g:function(x){ return x * x; }, F:"√x", G:"x²", w:[-0.12, 1.5, -0.2, 1.75], d:[0, 1.35], a:0, b:1, I:[0, 1], dom:0}
};
SFA.sim({
  id: "um-c04-aire-entre-courbes", ch: "c04", tag: "Aire entre deux courbes",
  titre: "Aire entre deux courbes : intégrale algébrique contre aire géométrique",
  resume: "Une bande verticale balaie la zone entre deux courbes : sa hauteur est f − g. En dessous, chaque bande a sa jumelle posée sur l'axe, et l'aire se cumule. Quand les courbes se croisent, f − g devient négatif : sans découper, les morceaux se compensent.",
  but: "Glisse les bornes a et b sur l'axe (elles s'aimantent aux intersections) et regarde les bandes se ranger en dessous. Prends x et x³ : l'intégrale vaut 0. Découpe aux intersections pour trouver l'aire. Cherche d'autres bornes où l'intégrale vaut 0 alors que l'aire n'est pas nulle.",
  aRetenir: "Aire = ∫<sub>a</sub><sup>b</sup> |f(x) − g(x)| dx : on cherche les intersections (solutions de f = g), on découpe [a ; b] à ces points et on intègre « haut − bas » sur chaque morceau. Si f ≥ g sur [a ; b], l'aire est ∫<sub>a</sub><sup>b</sup> (f − g) dx. La bande de hauteur f(x) − g(x) et de largeur dx est l'élément d'aire.",
  piege: "∫<sub>−1</sub><sup>1</sup> (x − x³) dx vaut 0, car les deux morceaux se compensent, alors que l'aire vaut 1/2.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:null, hd:null, run:false, sw:1, flip:0, fz:null, lab:{}}, G = {}, tick = M.clock(), CF = M.BL, CG = M.VI, UP = M.GR, DN = M.RD;
    var fs = k.select("Courbes f et g", Object.keys(AC).map(function(q){ return [q, AC[q].o]; }), "par", function(){ stop(); init(); });
    var sa = k.slider("Borne a", -1.8, 2.8, 0.01, -1, "", stop), sb = k.slider("Borne b", -1.8, 2.8, 0.01, 2, "", stop), sn = k.slider("Nombre de bandes", 6, 60, 1, 24, "", stop);
    var mo = k.seg("On calcule", [["int", "l'intégrale de f − g"], ["aire", "l'aire (on découpe)"]], "int", stop);
    k.button("Balayer de a à b", function(){ stop(); st.sw = 0; st.run = true; }, true);
    var demo = M.demo(k, [{d:9, f:acte1}, {d:15.4, f:acte2}], function(){ st.run = false; st.apres = 0; st.lab = {}; });
    var ro = k.readouts(["∫<sub>a</sub><sup>b</sup> (f − g) dx", "Aire entre les courbes", "Intersections f = g", "Hauteur de la bande f − g"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; st.sw = 1; } }
    function bornes(E){ [sa, sb].forEach(function(s){ s.el.min = E.d[0]; s.el.max = E.d[1]; }); }
    function init(){ var E = AC[fs.value]; bornes(E); sa.set(E.a); sb.set(E.b); st.sw = 1; }
    init();
    function pose(q, sw, m){ if (fs.value !== q){ fs.set(q); init(); } sa.set(AC[q].a); sb.set(AC[q].b); sn.set(24); mo.set(m); st.sw = sw; }
    /* intégrale de f − g et de |f − g| de x0 à x1, découpée aux intersections (Simpson) */
    function simp(h, a, b){ var n = 200, u = (b - a) / n, s = h(a) + h(b), i; for (i = 1; i < n; i++) s += h(a + i * u) * (i % 2 ? 4 : 2); return s * u / 3; }
    function integ(E, a, b){ if (b < a){ var r = integ(E, b, a); return [-r[0], r[1]]; } var P = [a], s = 0, g = 0, i, h = E.dom === 0 ? null : function(x){ return E.f(x) - E.g(x); }; E.I.forEach(function(x){ if (x > a + 1e-9 && x < b - 1e-9) P.push(x); }); P.push(b); for (i = 0; i + 1 < P.length; i++){ var v = h ? simp(h, P[i], P[i + 1]) : (2 / 3 * (Math.pow(P[i + 1], 1.5) - Math.pow(P[i], 1.5)) - (Math.pow(P[i + 1], 3) - Math.pow(P[i], 3)) / 3); s += v; g += Math.abs(v); } return [s, g]; }
    var EX = {"par|-1|2":"9/2", "rac|0|1":"1/3", "sc|0.7854|3.927":"2√2", "cub|-1|1":"1/2", "cub|0|1":"1/4", "cub|-1|0":"1/4"};
    function exact(){ return EX[fs.value + "|" + +Math.min(sa.value, sb.value).toFixed(4) + "|" + +Math.max(sa.value, sb.value).toFixed(4)]; }
    /* démo : le balayage dure 5,8 s ; les totaux ne sont écrits qu'à la fin */
    var A1 = [[0, ["Quelle aire entre les deux courbes ?"], ["une bande de hauteur f − g"]], [1.6, {alt:[["On additionne les bandes f − g"], ["On additionne les bandes"]]}, ["aire d’une bande : (f − g)·dx"]], [6, ["Aire = ", {n:["9"], d:["2"]}, " = ", {t:"4,5", c:UP}], ["f est partout au-dessus de g : une seule intégrale suffit", "f au-dessus de g : une seule intégrale"]]];
    var A2 = [[0, ["Et si les courbes se croisent ?"], ["f(x) = x et g(x) = x³"]], [1.5, [{t:"f − g < 0", c:DN}, " : compté en moins"], ["à gauche de 0, c’est g qui est au-dessus"]], [3.1, [{t:"f − g > 0", c:UP}, " : compté en plus"], ["à droite de 0, c’est f qui est au-dessus"]], [6, [{I:1, a:"−1", b:"1"}, "(x − x³) dx = ", {t:"0", c:DN}], ["le rouge a annulé le vert : ce n’est pas l’aire"]], [9, ["On découpe en x = 0"], ["et on prend « haut − bas » sur chaque morceau", "« haut − bas » sur chaque morceau"]], [11.2, ["Aire = ", {n:["1"], d:["4"]}, " + ", {n:["1"], d:["4"]}, " = ", {t:"0,5", c:UP}], ["une intégrale par morceau, entre deux intersections", "une intégrale par morceau"]]];
    function bal(t){ return D.clamp(0.02 + (t - 0.2) / 5.8 * 0.98, 0.02, 1); }
    function acte1(t){ pose("par", t >= 5.999 ? 1 : bal(t), "int"); st.flip = 0; st.hd = M.titre(t, A1); }
    function acte2(t){ pose("cub", t >= 5.999 ? 1 : bal(t), t < 9 ? "int" : "aire"); st.flip = M.e(t, 9.7, 11); st.hd = M.titre(t, A2); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = AC[fs.value], da = Math.abs(a.X(sa.value) - p.x), db = Math.abs(a.X(sb.value) - p.x), hit = p.y > a.T - 6 && p.y < G.b + 14 && Math.min(da, db) < 28 ? (da <= db ? "a" : "b") : null; if (t === "move"){ c.cv.style.cursor = hit ? "ew-resize" : "default"; return; } if (t === "up"){ st.drag = null; st.fz = null; return; } if (t === "down" && hit){ stop(); st.drag = hit; st.sw = 1; st.fz = G.ech; }
      if (st.drag && t !== "down"){ var x = D.clamp(a.ix(p.x), E.d[0], E.d[1]); E.I.forEach(function(z){ if (Math.abs(a.X(z) - a.X(x)) < 8) x = z; }); (st.drag === "a" ? sa : sb).set(x); k.redraw(); } });
    function nom(E, x){ var r = E.N && E.N[x.toFixed(4)]; return r || M.n(x, 2); }
    function render(ctx, W){
      /* sens : de a vers b ; si b < a, dx est négatif et chaque bande change de signe */
      var q = fs.value, E = AC[q], HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, i, A0 = sa.value, B0 = sb.value, inv = A0 > B0, sn1 = inv ? -1 : 1, a0 = Math.min(A0, B0), b0 = Math.max(A0, B0), xc = D.lerp(A0, B0, st.sw), h = function(x){ return E.f(x) - E.g(x); }, hv = function(x){ return sn1 * h(x); }, dec = mo.value === "aire", N = Math.round(sn.value), dx = (b0 - a0) / N, tot = integ(E, A0, xc), all = integ(E, A0, B0), fini = st.sw >= 1, hc = h(xc), fl = st.flip, sI = all[0], Z9 = 1e-9;
      var coupe = E.I.filter(function(x){ return x > a0 + 1e-6 && x < b0 - 1e-6; }), chg = coupe.length > 0, noms = coupe.map(function(x){ return nom(E, x); });
      function sg(v, d){ return M.ex(v, d == null ? 2 : d) ? " = " : " ≈ "; }
      if (!hd){ var ex = exact(), va = sg(all[1], 3).replace("=", "").replace(/ +/g, " ") + M.n(all[1], 3);
        if (!fini) hd = dec ? [["On balaie de a à b"], [hc >= 0 ? "haut − bas = f − g : f est au-dessus" : "haut − bas = g − f : g est au-dessus"]] : inv ? [["On balaie de a à b"], ["b < a : dx est négatif, chaque bande change de signe", "b < a : chaque bande change de signe"]] : [["On balaie de a à b"], [hc >= 0 ? "f est au-dessus : la bande compte en plus" : "g est au-dessus : la bande compte en moins"]];
        else if (b0 - a0 < 1e-9) hd = [["a = b : rien à compter"], ["écarte les deux bornes"]];
        else if (dec) hd = [["Aire" + sg(all[1], 3), {t:M.n(all[1], 3), c:UP}, ex && !M.ex(all[1], 3) ? " (= " + ex + ")" : ""], [chg ? "découpée en x = " + noms.join(" et x = ") + " : « haut − bas » sur chaque morceau" : "pas d’intersection entre a et b : un seul morceau", chg ? "découpée en x = " + noms.join(" ; ") : "un seul morceau"], {t:chg ? coupe.length + 1 + " morceaux" : "1 morceau", c:UP}];
        else hd = [[{I:1, a:"a", b:"b"}, "(f − g) dx" + sg(sI, 3), {t:M.n(sI, 3), c:sI >= -Z9 ? UP : DN}, ex && !chg && !inv && sI > 0 && !M.ex(sI, 3) ? " (= " + ex + ")" : ""], inv ? ["b < a : dx est négatif, l’intégrale change de signe", "b < a : l’intégrale change de signe"] : [chg && all[1] - Math.abs(sI) <= 5e-4 ? "l’aire vaut" + va + " : la partie de signe opposé est infime" : chg ? "attention : l’aire vaut" + va + ", une partie s’est annulée" : sI >= 0 ? "f ≥ g entre a et b : c’est aussi l’aire" : "g ≥ f entre a et b : l’aire est l’opposé", chg ? (all[1] - Math.abs(sI) <= 5e-4 ? "l’aire vaut" : "mais l’aire vaut") + va : sI >= 0 ? "f ≥ g : c’est aussi l’aire" : "g ≥ f : l’aire est l’opposé"]]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), h1 = 288, L = 46, R = W - 24, T1 = y0 + 14, B1 = y0 + h1 - 28, yc = y0 + h1 + 8; D.card(ctx, 10, y0, W - 20, h1); D.card(ctx, 10, yc, W - 20, H - 10 - yc);
      var w = E.w, tk = q === "sc" ? [[0, "0"], [Math.PI / 4, "π/4"], [Math.PI, "π"], [5 * Math.PI / 4, "5π/4"], [2 * Math.PI, "2π"]] : null, a = G.a = M.axes(ctx, {L:L, R:R, T:T1, B:B1, x0:w[0], x1:w[1], y0:w[2], y1:w[3], xt:tk, xl:"x", yl:"y", px:52}), u = (B1 - T1) / (w[3] - w[2]), Y0 = a.Y(0);
      /* bandes jumelles, sur l'axe du bas : même largeur, échelle verticale fixée par la paire de courbes et toujours écrite */
      var T2 = yc + 34, B2 = H - 56, mx = 0, mn = 0; function borne(x){ var v = hv(x); mx = Math.max(mx, v); mn = Math.min(mn, v); } for (i = 0; i <= 80; i++) borne(D.lerp(E.a, E.b, i / 80)); for (i = 0; i <= 60; i++) borne(D.lerp(a0, b0, i / 60));
      if (st.fz){ mx = Math.max(mx, st.fz[0]); mn = Math.min(mn, st.fz[1]); } if (mn > -1e-6) mn = 0; if (mx < 1e-6) mx = 0; G.ech = [mx, mn]; var kz = D.clamp(Math.floor((B2 - T2) / Math.max(1e-6, Math.max(mx, -mn) - mn) / u * 4) / 4, 0.25, 3), um = u * kz; var Z = mn < 0 ? T2 + Math.max(mx, -mn) * um + ((B2 - T2) - (Math.max(mx, -mn) - mn) * um) / 2 : B2; G.b = Z + 10;
      function coul(v, al){ return D.rgba(v >= -Z9 ? UP : DN, al); }
      /* zone entre les courbes, déjà balayée */
      var lo = Math.min(A0, xc), hi = Math.max(A0, xc), P = [a0].concat(coupe, [b0]); for (i = 0; i + 1 < P.length; i++){ var m = (P[i] + P[i + 1]) / 2, p0 = Math.max(lo, P[i]), p1 = Math.min(hi, P[i + 1]); if (p1 > p0) M.area(ctx, a, E.f, E.g, p0, p1, coul(dec && fl > 0.5 ? 1 : hv(m), dk ? 0.24 : 0.14), 160); }
      /* bandes : celle du haut reste en place, sa jumelle pousse depuis l'axe du bas en 0,3 s, reliée par un pointillé le temps de pousser */
      var nb = st.sw * N, crs = 0.3 * N / 5.8, liens = [];   /* la jumelle pousse sous la bande foncée, reliée à elle par le pointillé */
      if (b0 - a0 > 1e-6) for (i = 0; i < N; i++){ var x = A0 + sn1 * (i + 0.5) * dx, v = hv(x), age = nb - i; if (age < 0 && !fini) break; if (fini) age += (st.apres == null ? 1e9 : st.apres) * N / 5.8; var pr = fini && !demo.on && !st.run && st.apres > 0.4 ? 1 : D.ease(age / crs), X0 = a.X(x - dx / 2), X1 = a.X(x + dx / 2), up = v >= 0 ? 1 : D.lerp(-1, 1, fl), Hp = Math.abs(v) * um * pr * Math.abs(up), Yp = up >= 0 ? Z - Hp : Z, cc = v >= 0 || (dec && fl > 0.5) ? UP : DN, yh = a.Y(Math.max(E.f(x), E.g(x))), yb0 = a.Y(Math.min(E.f(x), E.g(x)));
        if (X1 - X0 > 3 && (age >= 1 || fini)){ ctx.fillStyle = D.rgba(cc, dk ? 0.34 : 0.24); var y1 = Math.max(yh, T1), y2 = Math.min(yb0, B1); if (y2 > y1) ctx.fillRect(X0 + 0.7, y1, X1 - X0 - 1.4, y2 - y1); }
        ctx.fillStyle = D.rgba(cc, dk ? 0.62 : 0.55); ctx.fillRect(X0 + 0.6, Yp, Math.max(1, X1 - X0 - 1.2), Math.max(0.6, Hp)); if (X1 - X0 > 7 && Hp > 2){ ctx.strokeStyle = cc; ctx.lineWidth = 1; ctx.strokeRect(X0 + 1, Yp + 0.5, X1 - X0 - 2, Math.max(0.6, Hp - 1)); }
        if (age < 1 && !fini) liens.push([a.X(xc), a.Y(Math.min(E.f(xc), E.g(xc))), up >= 0 ? Yp : Z, cc]); }
      M.curve(ctx, a, E.f, [[E.dom === 0 ? 0 : w[0], w[1]]], CF, 4, {n:500}); M.curve(ctx, a, E.g, [[w[0], w[1]]], CG, 4, {n:500});
      liens.forEach(function(z){ [[z[1], Math.min(B1, z[2])], [yc + 29, z[2]]].forEach(function(s){ if (s[1] > s[0] + 2) D.line(ctx, [[z[0], s[0]], [z[0], s[1]]], z[3], 1.4, [2, 4]); }); });
      /* front : la bande en cours */
      var cf = hv(xc) >= 0 ? UP : DN, Xc = a.X(xc), yf = a.Y(Math.max(E.f(xc), E.g(xc))), hf = Math.abs(hc) * u, wf = Math.max(8, dx * (a.X(1) - a.X(0))); if (dec && fl > 0.5) cf = UP;
      if (!fini) D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.fillStyle = dk ? D.nhex(cf) : cf; var y1 = Math.max(yf, T1), y2 = Math.min(yf + Math.max(1.5, hf), B1); if (y2 > y1) ctx.fillRect(Xc - wf / 2, y1, wf, y2 - y1); ctx.restore(); });
      /* intersections, découpe, bornes */
      var ob = M.obs(); ob.c(a, E.f, E.dom === 0 ? 0 : w[0], w[1], 3, 180).c(a, E.g, w[0], w[1], 3, 180).l(L, Y0, R, Y0, 1).l(a.X(0), T1, a.X(0), B1, 1); liens.forEach(function(z){ ob.l(z[0], z[1], z[0], Math.min(B1, z[2]), 1); });
      if (dec && chg) coupe.forEach(function(x){ var X = a.X(x), t1 = T1 + (q === "sc" ? 28 : 0); D.line(ctx, [[X, t1], [X, B1]], M.AM, 2.2, [7, 5]); D.line(ctx, [[X, T2 - 6], [X, B2 + 4]], M.AM, 2.2, [7, 5]); ob.l(X, t1, X, B1, 1.5); });
      E.I.forEach(function(x){ var X = a.X(x), Y = a.Y(E.f(x)); M.dot(ctx, X, Y, D.INK, 5); ob.p(X, Y, 7); });
      [[A0, "a"], [B0, "b"]].forEach(function(z){ var X = a.X(z[0]), ys = [Y0, D.clamp(a.Y(E.f(z[0])), T1, B1), D.clamp(a.Y(E.g(z[0])), T1, B1)], y1 = Math.min.apply(null, ys), y2 = Math.max.apply(null, ys); D.line(ctx, [[X, y1], [X, y2]], D.MUT, 1.2, [3, 4]); ob.l(X, y1, X, y2, 1).p(X, Y0, 9); if (demo.on) M.dot(ctx, X, Y0, D.INK, 6.5); else M.grabIn(ctx, a, X, Y0, D.INK, st.T, "h"); });
      /* étiquettes : noms des courbes, bornes, hauteur de la bande au-dessus de son sommet */
      var nf = "f(x) = " + E.F, ng = "g(x) = " + E.G, wn = D.tw(ctx, nf, 15, 800), wg = D.tw(ctx, ng, 15, 800), bf = q === "sc" ? M.lab(ctx, st.lab, "nf", nf, [[(L + R) / 2 - (wn + wg + 26) / 2, T1 + 15, "left"]], ob, a, {s:15, c:CF}) : M.lab(ctx, st.lab, "nf", nf, [[L + 12, T1 + 15, "left"], [a.X(0) + 12, T1 + 15, "left"], [R - 10, B1 - 36, "right"]], ob, a, {s:15, c:CF, muet:q === "rac"}); if (q === "rac") M.F(ctx, ["f(x) = ", {r:["x"]}], bf[0], bf[3] - 6, 15, {a:"left", c:CF, halo:HL});
      M.lab(ctx, st.lab, "ng", ng, q === "sc" ? [[bf[2] + 26, T1 + 15, "left"]] : [[bf[0], bf[3] + 15, "left"]], ob, a, {s:15, c:CG});
      if (st.lab.fg > 14) st.lab.fg = null; if (!fini && b0 - a0 > 1e-9){ ob.b([Xc - wf / 2 - 2, yf, Xc + wf / 2 + 2, yf + hf]); M.lab(ctx, st.lab, "fg", "f − g" + sg(hc) + M.nf(hc, 2), (function(){ var C = []; [15, 24, 34, 46, 58, 70, 84].forEach(function(d){ C.push([Xc + wf / 2, yf - d, "right"], [Xc - wf / 2, yf - d, "left"], [Xc, yf - d]); var gx = Xc - a.X(0); C.push([gx > -8 && gx < 95 ? a.X(0) + 6 : -999, yf - d, "left"], [gx < 34 && gx > -95 ? a.X(0) - 6 : -999, yf - d, "right"]); }); var de = wf / 2 + 9, DY = [hf + 16, hf + 28, hf / 2, hf * 0.3, hf * 0.7, 0, -12, hf + 44, -28, -44, hf + 60, -60, -76, -92]; return C.concat(M.ring(Xc, yf, [-de, de, -de - 22, de + 22], DY)); })(), ob, a, {s:16, c:cf, seul:true}); }
      /* a à gauche de sa borne, b à droite (l'inverse si b < a) ; bornes presque confondues : a seul */
      [[A0, "a"], [B0, "b"]].forEach(function(z){ var X = a.X(z[0]), k9 = (z[1] === "a") !== inv ? -1 : 1, Ca = []; if (z[1] === "b" && Math.abs(a.X(B0) - a.X(A0)) < 20) return; [16, 13, -15, 24, -24, 31, -31].forEach(function(v9){ Ca.push([X + 9 * k9, Y0 + v9, k9 < 0 ? "right" : "left"]); }); [18, 26].forEach(function(u9){ [16, -15, 26, -26].forEach(function(v9){ Ca.push([X + u9 * k9, Y0 + v9, k9 < 0 ? "right" : "left"]); }); }); M.lab(ctx, st.lab, z[1], z[1], Ca, ob, {L:12, R:W - 12, T:a.T, B:a.B}, {s:17, c:D.INK, pt:[X, Y0], cote:k9, max:36}); });
      /* bas : axe des bandes, légende avec l'échelle, total qui court pendant le balayage */
      D.line(ctx, [[L, Z], [R, Z]], dk ? "#8a97aa" : "#7a8696", 1.6); var hz = kz === 1 ? "" : " (hauteurs × " + M.n(kz, 2) + ")", vT = dec ? tot[1] : tot[0], tc = "cumul" + sg(vT) + M.nf(vT, 2), LG = !dec || !chg ? ["les mêmes bandes, posées sur l’axe" + hz, "bandes posées sur l’axe" + hz, "bandes" + hz] : fl > 0.98 ? ["bandes redressées, toutes en plus" + hz, "bandes redressées" + hz] : ["on redresse les bandes rouges" + hz, "on redresse" + hz], wc = D.tw(ctx, "cumul ≈ −0,00", 15, 800) + 12; if (D.tw(ctx, LG[LG.length - 1], 14.5, 700) + wc > W - 48){ tc = tc.slice(6); wc = D.tw(ctx, "≈ −0,00", 15, 800) + 10; }
      M.txt(ctx, LG, 24, yc + 17, 14.5, W - 48 - (demo.on || !fini ? wc : 0), {a:"left", c:D.MUT, w:700, halo:HL}); if (!fini) D.T(ctx, tc, W - 24, yc + 17, {s:15, w:800, c:vT >= -Z9 ? UP : DN, a:"right"});
      M.curve(ctx, {X:a.X, Y:function(v){ return Z - v * um; }, L:L, R:R, T:T2 - 4, B:B2 + 6}, function(x){ var v = hv(x); return v < 0 ? v * (1 - 2 * fl) : v; }, [[lo, hi]], D.INK, 1.8, {al:0.5, dash:[5, 4], n:300});
      var yb = H - 31, attA = !fini || (demo.on && chg && (!dec || fl < 0.99)), wi = Math.max((W - 58) / 2, D.tw(ctx, "∫(f − g) dx", 15, 800) + D.tw(ctx, "≈ −0,25", 17, 800) + 27); [["∫(f − g) dx", sI, sI < -Z9 ? DN : UP, !dec, 24, !fini, wi], ["aire", all[1], UP, dec, 34 + wi, attA, W - 58 - wi]].forEach(function(z){ var w3 = z[6]; D.raw(ctx, function(){ D.rr(ctx, z[4], yb - 15, w3, 31, 8); ctx.fillStyle = D.rgba(z[3] ? (dk ? D.nhex(z[2]) : z[2]) : "#5f6b7a", z[3] ? (dk ? 0.24 : 0.13) : (dk ? 0.14 : 0.06)); ctx.fill(); }); var tz = z[5] ? "?" : (M.ex(z[1], 2) ? "" : "≈ ") + M.n(z[1], 2); D.T(ctx, tz, z[4] + w3 - 9, yb + 1, {s:17, w:800, c:z[3] ? z[2] : D.MUT, a:"right"}); M.txt(ctx, z[0] === "aire" ? ["aire"] : ["∫(f − g) dx", "∫(f − g)", "∫"], z[4] + 9, yb + 1, 15, w3 - 24 - Math.max(D.tw(ctx, "≈ −0,25", 17, 800), D.tw(ctx, tz, 17, 800)), {a:"left", c:z[3] ? z[2] : D.MUT}); });
      ro.set(0, !fini ? "?" : (M.ex(sI, 4) ? "" : "≈ ") + M.n(sI, 4)); ro.set(1, attA ? "?" : (M.ex(all[1], 4) ? "" : "≈ ") + M.n(all[1], 4)); ro.set(2, E.I.map(function(x){ return nom(E, x); }).join(" ; ")); ro.set(3, fini ? "—" : (M.ex(hc, 3) ? "" : "≈ ") + M.n(hc, 3));
      note(!fini ? "Chaque bande a pour hauteur f − g et pour largeur dx : son aire est (f − g)·dx. La somme des bandes donne l’intégrale." : inv ? "b < a : on parcourt l’axe vers la gauche, dx est négatif et l’intégrale prend le signe opposé. L’aire, elle, reste positive." : Math.abs(sI) < Z9 && all[1] > 1e-6 ? "L’intégrale est nulle, mais l’aire ne l’est pas : les bandes rouges compensent exactement les vertes." : chg ? "Entre a et b, la courbe du dessus change en x = " + noms.join(" et ") + ". Pour l’aire, on découpe l’intégrale à cet endroit." : "Entre a et b, la même courbe reste au-dessus : l’aire est |∫(f − g) dx|.", chg || inv ? "warn" : "ok");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt); if (!demo.on){ if (st.run){ st.sw += dt / 5.8; if (st.sw >= 1){ st.sw = 1; st.run = false; st.apres = 0; } } var c1 = mo.value === "aire" ? 1 : 0; st.flip += D.clamp(c1 - st.flip, -dt * 1.6, dt * 1.6); } st.apres = st.sw >= 1 ? (st.apres || 0) + dt : 0; paint(); }).play();
  }
});
})();

/* 4 ---- volumes de révolution (3D) ---- */
var S4 = {
  cone: {n: "Cône : f(x) = x sur [0 ; 3]", f: function(x){ return x; }, a: 0, b: 3, V: 9 * PI, nm: "cône", fm: "π∫₀³ x² dx = 9π"},
  sph: {n: "Sphère de rayon 3 : f(x) = √(9 − x²)", f: function(x){ return Math.sqrt(Math.max(0, 9 - x * x)); }, a: -3, b: 3, V: 36 * PI, nm: "sphère", fm: "π∫₋₃³ (9 − x²) dx = 36π = 4πr³/3"},
  par: {n: "Paraboloïde : f(x) = √x sur [0 ; 4]", f: function(x){ return Math.sqrt(x); }, a: 0, b: 4, V: 8 * PI, nm: "paraboloïde", fm: "π∫₀⁴ x dx = 8π"},
  vase: {n: "Vase : f(x) = 1 + 0,6·sin(1,5x) sur [0 ; 4]", f: function(x){ return 1 + 0.6 * Math.sin(1.5 * x); }, a: 0, b: 4, V: null, nm: "vase", fm: "π∫₀⁴ f(x)² dx (intégrale numérique)"}
};
SFA.sim({
  id: "um-c04-volumes-revolution", ch: "c04", tag: "Volumes de révolution (3D)",
  titre: "Volume d'un solide de révolution : empiler des disques",
  resume: "Fais tourner la courbe autour de l'axe Ox : le solide est une pile de disques d'aire πf(x)². Tourne la vue à la souris et fais varier le nombre de disques.",
  but: "Fais glisser la souris sur la vue 3D pour tourner. Choisis le solide, déplace le disque orange et augmente le nombre de disques empilés : le volume approché converge vers π∫f².",
  aRetenir: "V = π ∫<sub>a</sub><sup>b</sup> [f(x)]² dx (méthode des disques). Cône de rayon r et hauteur h : V = πr²h/3. Sphère : V = 4πr³/3. Chaque tranche d'épaisseur dx est un disque de volume πf(x)²dx.",
  piege: "On élève f au carré, pas la primitive : π(∫f)² ≠ π∫f². Et le résultat est en unités de longueur au cube (cm³).",
  build: function(k, S){
    var c = k.canvas(330), c2 = k.canvas(150), st = {az: 0.62, el: 0.38, drag: false, lx: 0, ly: 0}, MAT = [30, 63, 143];
    (function(){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? 0.95 : 0.66; r0(); }; c.resize(); })();
    var fs = k.select("Solide", [["cone", "Cône"], ["sph", "Sphère"], ["par", "Paraboloïde"], ["vase", "Vase"]], "cone", function(v){ var T = S4[v]; sx.el.min = T.a; sx.el.max = T.b; sx.set((T.a + T.b) / 2 + (T.b - T.a) * 0.15); });
    var sx = k.slider("Position du disque x", 0, 4, 0.01, 1.5, ""), nd = k.slider("Nombre de disques empilés", 1, 40, 1, 8, ""), show = k.toggle("Afficher la pile de disques", true), cut = k.toggle("Vue en coupe (demi-solide)", false);
    var ro = k.readouts(["Rayon f(x)", "Aire du disque πf(x)²", "Volume exact", "Volume de la pile", "Erreur de la pile"]), nt = k.note("", "ok");
    var lp = k.loop(function(dt){ if (!st.drag) st.az += dt * 0.2; k.redraw(); }); lp.play();
    k.button("Défi : erreur < 1 %", function(){ nd.set(1); show.set(true); lp.pause(); }, false);
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, p){ if (t === "down"){ st.drag = true; st.lx = p.x; st.ly = p.y; lp.pause(); } else if (t === "drag"){ st.az += (p.x - st.lx) * 0.012; st.el = cl(st.el + (p.y - st.ly) * 0.01, -1.2, 1.2); st.lx = p.x; st.ly = p.y; k.redraw(); } else if (t === "up"){ st.drag = false; } });
    function proj(x, y, z, cx, cy, s){ var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el), X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + s * X, cy - s * (z * ce + Y * se), Y * ce - z * se]; }
    function shade(nx, ny, nz){ var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el), Xn = nx * ca - ny * sa, Yn = nx * sa + ny * ca, tw = nz * se - Yn * ce, up = nz * ce + Yn * se; var v = 0.42 + 0.34 * Math.abs(tw) + 0.2 * up - 0.1 * Xn; return cl(v, 0.12, 1); }
    k.draw(function(){
      c.clear(); c2.clear(); var T = S4[fs.value], ctx = c.ctx, a = T.a, b = T.b, mid = (a + b) / 2, rmax = 0, i, j; for (i = 0; i <= 60; i++) rmax = Math.max(rmax, T.f(a + (b - a) * i / 60));
      var s = Math.min(c.W * 0.86 / (b - a + 0.6), c.H * 0.9 / (2 * rmax + 0.4)), cx = c.W / 2, cy = c.H / 2 + 6, X0 = mid;
      var X = sx.value, n = nd.value, h = (b - a) / n;
      function ring(x, r, col, w, fill, th0, th1){ th0 = th0 == null ? 0 : th0; th1 = th1 == null ? 2 * PI : th1; ctx.beginPath(); for (var q = 0; q <= 56; q++){ var th = th0 + (th1 - th0) * q / 56, p = proj(x - X0, r * Math.cos(th), r * Math.sin(th), cx, cy, s); q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (col){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); } }
      var a0 = proj(a - X0 - 0.5, 0, 0, cx, cy, s), a1 = proj(b - X0 + 0.7, 0, 0, cx, cy, s); D.line(c, a0[0], a0[1], a1[0], a1[1], "#9aa5b4", 1.4, [4, 4]); D.text(c, "x", a1[0] + 9, a1[1], {size:13, color:P.grey, math:true});
      /* surface : facettes triées de l'arrière vers l'avant */
      var NX = 40, NT = 36, quads = [], th0 = cut.value ? PI : 0, th1 = 2 * PI;
      for (i = 0; i < NX; i++){ var xa = a + (b - a) * i / NX, xb = a + (b - a) * (i + 1) / NX, fa = T.f(xa), fb = T.f(xb), fm = (fa + fb) / 2, dfx = (fb - fa) / (xb - xa);
        for (j = 0; j < NT; j++){ var t0 = th0 + (th1 - th0) * j / NT, t1 = th0 + (th1 - th0) * (j + 1) / NT, tm = (t0 + t1) / 2;
          var p1 = proj(xa - X0, fa * Math.cos(t0), fa * Math.sin(t0), cx, cy, s), p2 = proj(xb - X0, fb * Math.cos(t0), fb * Math.sin(t0), cx, cy, s), p3 = proj(xb - X0, fb * Math.cos(t1), fb * Math.sin(t1), cx, cy, s), p4 = proj(xa - X0, fa * Math.cos(t1), fa * Math.sin(t1), cx, cy, s);
          var nl = Math.hypot(dfx, 1), sh = shade(-dfx / nl, Math.cos(tm) / nl, Math.sin(tm) / nl);
          quads.push({p:[p1, p2, p3, p4], d:(p1[2] + p2[2] + p3[2] + p4[2]) / 4, sh:sh}); } }
      quads.sort(function(u, v){ return v.d - u.d; });
      if (cut.value){ /* plan de coupe z = 0 : profil plein */
        ctx.beginPath(); for (i = 0; i <= 40; i++){ var xq = a + (b - a) * i / 40, pq = proj(xq - X0, T.f(xq), 0, cx, cy, s); i ? ctx.lineTo(pq[0], pq[1]) : ctx.moveTo(pq[0], pq[1]); } for (i = 40; i >= 0; i--){ var xq2 = a + (b - a) * i / 40, pq2 = proj(xq2 - X0, -T.f(xq2), 0, cx, cy, s); ctx.lineTo(pq2[0], pq2[1]); } ctx.closePath(); ctx.fillStyle = "rgba(244,197,66,.35)"; ctx.fill(); ctx.strokeStyle = "rgba(194,106,12,.8)"; ctx.lineWidth = 1.4; ctx.stroke(); }
      quads.forEach(function(q){ var v = q.sh, r = Math.round(205 - (205 - MAT[0]) * (1 - v) * 1.05), g = Math.round(220 - (220 - MAT[1]) * (1 - v) * 1.05), bl = Math.round(248 - (248 - MAT[2]) * (1 - v) * 1.05), col = "rgba(" + r + "," + g + "," + bl + ",.94)"; ctx.beginPath(); ctx.moveTo(q.p[0][0], q.p[0][1]); for (var m = 1; m < 4; m++) ctx.lineTo(q.p[m][0], q.p[m][1]); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 0.6; ctx.stroke(); });
      if (cut.value){ ctx.beginPath(); for (i = 0; i <= 40; i++){ var xr = a + (b - a) * i / 40, pr2 = proj(xr - X0, T.f(xr), 0, cx, cy, s); i ? ctx.lineTo(pr2[0], pr2[1]) : ctx.moveTo(pr2[0], pr2[1]); } ctx.strokeStyle = "rgba(194,106,12,.9)"; ctx.lineWidth = 2; ctx.stroke(); }
      if (show.value){ for (i = 0; i < n; i++){ var xl = a + i * h, r = T.f(xl + h / 2); ring(xl, r, "rgba(194,106,12,.85)", 1.3, null, th0, th1); ring(xl + h, r, "rgba(194,106,12,.85)", 1.3, i === n - 1 ? "rgba(244,197,66,.28)" : null, th0, th1); } }
      ring(X, T.f(X), P.red, 2.8, "rgba(192,50,29,.28)", th0, th1); var pr = proj(X - X0, 0, 0, cx, cy, s); D.dot(c, pr[0], pr[1], 4, P.red);
      D.label(c, T.nm, 10, 10, {color:P.mat, align:"left", base:"top", size:13}); D.text(c, "glisse pour tourner", c.W - 10, c.H - 12, {size:10.5, color:P.grey, align:"right"});
      /* profil et rectangles des disques */
      var ax = D.axes(c2, {x0: a - 0.2, x1: b + 0.2, y0: -rmax * 1.2, y1: rmax * 1.2, hideZero: false, yl: "profil", t: 6, b: 24});
      if (show.value){ for (i = 0; i < n; i++){ var xl2 = a + i * h, rm = T.f(xl2 + h / 2); c2.ctx.fillStyle = "rgba(244,197,66,.32)"; c2.ctx.fillRect(ax.X(xl2), ax.Y(rm), ax.X(xl2 + h) - ax.X(xl2), ax.Y(-rm) - ax.Y(rm)); c2.ctx.strokeStyle = "rgba(194,106,12,.7)"; c2.ctx.lineWidth = 1; c2.ctx.strokeRect(ax.X(xl2), ax.Y(rm), ax.X(xl2 + h) - ax.X(xl2), ax.Y(-rm) - ax.Y(rm)); } }
      D.fn(c2, ax, T.f, P.acc, 2.8); D.fn(c2, ax, function(x){ return -T.f(x); }, "rgba(31,75,158,.4)", 1.8, [4, 3]); vl(c2, ax, X, P.red, [4, 3], 1.8);
      var Vex = T.V === null ? PI * simpson(function(x){ var v = T.f(x); return v * v; }, a, b, 600) : T.V, Vs = 0; for (i = 0; i < n; i++){ var rr = T.f(a + (i + 0.5) * h); Vs += PI * rr * rr * h; }
      var err = Math.abs(Vs - Vex) / Vex * 100;
      ro.set(0, F(T.f(X), 3)); ro.set(1, F(PI * T.f(X) * T.f(X), 3)); ro.set(2, F(Vex, 3) + " (" + (T.V === null ? "num." : "exact") + ")"); ro.set(3, show.value ? F(Vs, 3) + " (n = " + n + ")" : "—"); ro.set(4, show.value ? F(err, 2) + " %" : "—");
      nt.set(show.value ? (err < 1 ? "Erreur " + F(err, 2) + " % avec n = " + n + " disques : objectif atteint (moins de 1 %). Plus n est grand, plus la pile épouse le solide." : "Avec n = " + n + " disques l'erreur est " + F(err, 1) + " %. Défi : trouve le plus petit n qui donne moins de 1 %.") : "Active « Afficher la pile de disques » pour comparer la pile au volume exact.", show.value && err < 1 ? "ok" : "");
    });
  }
});

/* 5 ---- AUC pharmacocinétique + valeur moyenne ---- */
/* <v8 um-c04-auc-pharmaco> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : l'aire sous la courbe devient un liquide dans une cuve ; on le laisse se mettre à niveau, sa hauteur est la concentration moyenne ; au-dessus, intestin, sang et reins */
var BL = "#1f4b9e", VI = "#6236c4", RD = "#c0321d", PI2 = 6.2832;
function hz(i, j){ var s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }
SFA.sim({
  id: "um-c04-auc-pharmaco", ch: "c04", tag: "Aire sous la courbe, valeur moyenne",
  titre: "Aire sous la courbe de concentration (AUC) et concentration moyenne",
  resume: "Un comprimé passe de l'intestin au sang, puis les reins l'éliminent. L'aire sous la courbe de concentration mesure l'exposition ; laisse-la se mettre à niveau comme un liquide : sa hauteur est la concentration moyenne.",
  but: "Suis le médicament (1 point ≈ 10 mg) dans l'intestin, le sang et l'urine pendant que C(t) se trace. Glisse la paroi T pour changer l'intervalle, glisse ailleurs sur le graphe pour changer l'heure, et laisse le liquide se mettre à niveau : tu lis la valeur moyenne de C sur [0 ; T]. Compare ensuite deux vitesses d'absorption kₐ : le pic change, l'aire totale non.",
  aRetenir: "C(t) = [D·kₐ/(V(kₐ − kₑ))]·(e<sup>−kₑt</sup> − e<sup>−kₐt</sup>). AUC(0 → T) = ∫₀ᵀ C dt ; AUC(0 → ∞) = D/(V·kₑ) = D/Cl (clairance Cl = V·kₑ). Valeur moyenne de C sur [0 ; T] : (1/T) ∫₀ᵀ C(t) dt = AUC/T : le rectangle de hauteur moyenne a la même aire que la courbe. Intégrale impropre : ∫₀^∞ e<sup>−kt</sup> dt = 1/k.",
  piege: "L'AUC totale dépend de la dose et de la clairance, pas de la vitesse d'absorption : changer kₐ modifie le pic mais pas D/(V·kₑ). Modèle simplifié à un compartiment, absorption complète (biodisponibilité 100 %), valeurs d'exemple.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), Q = D.view(c, 620), tick = D.clock(), G = {}, TF = 27, TM = 24, P = null;
    var st = {t: 0, n: 0, play: false, drag: 0, T: 0, gh: 0};
    var sD = k.slider("Dose D", 100, 1000, 50, 500, "mg", stop), sa = k.slider("Absorption kₐ", 0.3, 3, 0.1, 1.2, "h⁻¹", stop), se = k.slider("Élimination kₑ", 0.05, 0.6, 0.01, 0.2, "h⁻¹", stop), sV = k.slider("Volume de distribution V", 20, 80, 5, 40, "L", stop), sT = k.slider("Horizon T", 1, 24, 0.5, 12, "h", stop);
    var tg = k.toggle("Mettre le liquide à niveau (valeur moyenne)", false, function(){ stop(); });
    k.button("Reprendre un comprimé", function(){ stop(); st.t = 0; st.play = true; tg.set(false); st.n = 0; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Pic C max", "AUC(0 → T)", "AUC(0 → ∞) = D/(V·kₑ)", "Moyenne sur [0 ; T]"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.gh = 0; } demo.stop(); st.t = TM; st.play = false; }
    function start(){ sD.set(500); se.set(0.2); sV.set(40); drive(0); }
    /* ---- modèle à un compartiment ---- */
    function mod(d, a, e, v){ if (Math.abs(a - e) < 1e-9) a += 1e-6; var A = d * a / (v * (a - e)), m = {d: d, a: a, e: e, v: v, inf: d / (v * e), tm: Math.log(a / e) / (a - e)}; m.C = function(t){ return t <= 0 ? 0 : A * (Math.exp(-e * t) - Math.exp(-a * t)); }; m.I = function(t){ return A * ((1 - Math.exp(-e * t)) / e - (1 - Math.exp(-a * t)) / a); }; m.cm = m.C(m.tm); m.gut = function(t){ return d * Math.exp(-a * t); };
      /* chaque point (10 mg) : heure où il passe dans le sang, heure où il est éliminé */
      var N = Math.round(d / 10), i, lo, hi, z, j; m.p = []; for (i = 0; i < N; i++){ var ta = Math.log(d / (d - (i + 0.5) * 10)) / a; lo = ta; hi = 400; for (j = 0; j < 40; j++){ z = (lo + hi) / 2; if (d - m.gut(z) - v * m.C(z) < (i + 0.5) * 10) lo = z; else hi = z; } m.p.push([ta, lo]); } return m; }
    function cur(){ var key = [sD.value, sa.value, se.value, sV.value].join(); if (!P || P.key !== key){ P = mod(sD.value, sa.value, se.value, sV.value); P.key = key; } return P; }
    var REF = mod(500, 1.2, 0.2, 40), LEN = mod(500, 0.6, 0.2, 40);
    /* ---- démo ---- */
    function drive(t){ var lent = t >= 17.4; sa.set(lent ? 0.6 : 1.2); sT.set(t < 17.4 ? 12 : D.lerp(12, 24, D.ease(D.u(t, 17.4, 18)))); st.gh = D.u(t, 17.4, 17.9);
      st.t = t < 8.6 ? (t < 3.9 ? REF.tm * D.u(t, 1, 3.4) : REF.tm + (12 - REF.tm) * Math.pow(D.u(t, 3.9, 8.6), 1.25)) : !lent ? 12 : 24 * Math.pow(D.u(t, 18, 22.3), 1.5); st.n = t < 17.4 ? D.ease(D.u(t, 11.9, 13.4)) : 0; tg.set(st.n > 0.5); }
    var f2 = function(v){ return D.fx(v, 2); }, f1 = function(v){ return D.fx(v, 1); };
    function titre(t){ return D.titre(t, [[0, "Un comprimé de 500 mg", ["quelle concentration moyenne dans le sang ?"]],
      [1.5, "De l'intestin vers le sang", ["l'absorption l'emporte : la concentration monte", "la concentration C monte"]],
      [3.4, [["Pic : " + f2(REF.cm) + " mg/L", RD]], ["à t ≈ " + f1(REF.tm) + " h, puis l'élimination par les reins l'emporte", "à t ≈ " + f1(REF.tm) + " h, puis les reins l'emportent"]],
      [5.9, "L'aire se remplit", ["∫ C dt additionne la concentration, heure après heure", "∫ C dt additionne heure après heure"]],
      [8.6, [["Exposition : " + f1(REF.I(12)) + " mg·h/L", BL]], ["c'est l'aire sous la courbe, l'AUC, de 0 à 12 h", "l'aire sous la courbe de 0 à 12 h"]],
      [11.5, "Et si l'aire était un liquide ?", ["on le laisse se mettre à niveau"]],
      [13.4, [["Moyenne : " + f2(REF.I(12) / 12) + " mg/L", D.OTX]], ["même aire : " + f1(REF.I(12)) + " mg·h/L ÷ 12 h = " + f2(REF.I(12) / 12) + " mg/L", "même aire : " + f1(REF.I(12)) + " ÷ 12 = " + f2(REF.I(12) / 12)]],
      [17.4, "Absorbé deux fois moins vite", ["en pointillé, la courbe d'avant ; kₐ passe de 1,2 à 0,6 h⁻¹", "kₐ passe de 1,2 à 0,6 h⁻¹"]],
      [20, [["Pic plus bas : " + f2(LEN.cm) + " mg/L", RD]], ["au lieu de " + f2(REF.cm) + " mg/L, et il arrive plus tard"]],
      [22.6, [["Aire totale : 62,5 mg·h/L", D.GREEN]], ["la même de 0 à ∞ : D/(V·kₑ), sans kₐ ; pic bas, mais étalé", "la même de 0 à ∞ : D/(V·kₑ), sans kₐ"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = Q.pt(q); if (!G.a) return; var xT = G.a.X(sT.value), nT = Math.abs(p.x - xT) < 18 && p.y > G.a.T - 34 && p.y < G.a.B + 10, in1 = p.x > G.a.L - 10 && p.x < G.a.R + 10 && p.y > G.a.T - 20 && p.y < G.a.B + 20;
      if (type === "move"){ c.cv.style.cursor = nT || in1 ? "ew-resize" : "default"; return; }
      if (type === "down" && (nT || in1)){ stop(); st.drag = nT ? 1 : 2; st.off = nT ? p.x - xT : 0; }
      if (st.drag && type !== "up"){ var z = D.clamp(G.a.ix(p.x - st.off), 0, TM); if (st.drag === 1) sT.set(Math.max(1, Math.round(z * 2) / 2)); else { st.t = z; if (z < sT.value){ tg.set(false); st.n = 0; } } }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- organes ---- */
    function tuyau(ctx, pts, w, dk, C){ function go(){ ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.arcTo(pts[i][0], pts[i][1], (pts[i + 1] || pts[i])[0], (pts[i + 1] || pts[i])[1], pts[i][2] || 0.01); ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); ctx.stroke(); }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; C.forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = w * z[1]; ctx.save(); ctx.translate(0, w * (z[2] || 0)); go(); ctx.restore(); }); ctx.restore(); }
    function serpent(x, y, w, h, u){ /* point du tube à l'abscisse u (0 à 1) : trois étages reliés par deux demi-tours */
      var r = h / 4, L = w - 2 * r, a = Math.PI * r, tot = 3 * L + 2 * a, s = u * tot; if (s < L) return [x + r + s, y]; s -= L; if (s < a) return [x + r + L + r * Math.sin(s / r), y + r - r * Math.cos(s / r)]; s -= a; if (s < L) return [x + r + L - s, y + 2 * r]; s -= L; if (s < a) return [x + r - r * Math.sin(s / r), y + 3 * r - r * Math.cos(s / r)]; s -= a; return [x + r + s, y + 4 * r]; }
    function rein(ctx, x, y, h, dk){ var w = h * 0.62; ctx.save(); ctx.translate(x, y); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } ctx.beginPath(); ctx.moveTo(w * 0.24, -h * 0.2); ctx.bezierCurveTo(w * 0.62, -h * 0.5, w * 0.05, -h * 0.58, -w * 0.18, -h * 0.47); ctx.bezierCurveTo(-w * 0.62, -h * 0.28, -w * 0.62, h * 0.28, -w * 0.18, h * 0.47); ctx.bezierCurveTo(w * 0.05, h * 0.58, w * 0.62, h * 0.5, w * 0.24, h * 0.2); ctx.quadraticCurveTo(w * 0.02, 0, w * 0.24, -h * 0.2); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, -w * 0.5, 0, w * 0.5, 0, dk ? [[0, "#8f4038"], [0.4, "#d0695d"], [1, "#9a473e"]] : [[0, "#9c3d33"], [0.4, "#d27163"], [1, "#a8483c"]]); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y); D.disc(ctx, -w * 0.22, -h * 0.24, h * 0.06, "rgba(255,255,255,.3)"); ctx.restore(); }
    function vessie(ctx, x, y, r, f, dk){ function go(){ ctx.beginPath(); ctx.moveTo(x - r * 0.18, y - r * 1.12); ctx.bezierCurveTo(x - r * 1.5, y - r * 0.9, x - r * 1.25, y + r, x, y + r); ctx.bezierCurveTo(x + r * 1.25, y + r, x + r * 1.5, y - r * 0.9, x + r * 0.18, y - r * 1.12); ctx.closePath(); }
      go(); ctx.fillStyle = dk ? "#2b3a52" : "#f6ecd9"; ctx.fill(); ctx.save(); go(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y - r, 0, y + r, dk ? [[0, "#8f7c2a"], [1, "#6d5d1c"]] : [[0, "#f3dc7c"], [1, "#e2c04a"]]); ctx.fillRect(x - r * 1.5, y + r - 2 * r * 0.92 * f, 3 * r, 2 * r); ctx.restore(); go(); ctx.strokeStyle = dk ? "#b59e57" : "#b08f4a"; ctx.lineWidth = 2; ctx.stroke(); }
    function gelule(ctx, x, y, s, al){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(-0.35); D.rr(ctx, -s, -s * 0.45, 2 * s, s * 0.9, s * 0.45); ctx.fillStyle = D.lin(ctx, 0, -s * 0.45, 0, s * 0.45, [[0, "#ffffff"], [1, "#d9dcec"]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, -s * 0.45, 0, s * 0.45, [[0, "#8a63e0"], [1, "#5a2fb8"]]); ctx.fillRect(-s, -s, s, 2 * s); ctx.restore(); D.rr(ctx, -s, -s * 0.45, 2 * s, s * 0.9, s * 0.45); ctx.strokeStyle = "#4b2a98"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    function haut(cm){ if (demo.on) return 10; var q = cm * 1.1, L = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]; if (q <= 10 && q > 5) return 10; for (var i = 0; i < L.length; i++) if (q <= L[i]) return L[i]; return 80; }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = Q.begin(), mob = W < 420, dk = D.dk(ctx), m = cur(), on = demo.on, dt = demo.t, t = st.t, TT = sT.value, i, moy = m.I(TT) / TT, n = st.n, plein = t >= TT - 1e-9;
      /* bandeau */
      if (on){ var h = titre(dt); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (!plein) D.head(ctx, W, [["C = " + f2(m.C(t)) + " mg/L", BL]], ["à t = " + f1(t) + " h ; aire déjà remplie : " + f1(m.I(t)) + " mg·h/L", "t = " + f1(t) + " h ; aire : " + f1(m.I(t)) + " mg·h/L"]);
      else if (tg.value) D.head(ctx, W, [["Moyenne : " + f2(moy) + " mg/L", D.OTX]], ["sur [0 ; " + D.nz(TT, 1) + " h] : " + f1(m.I(TT)) + " mg·h/L ÷ " + D.nz(TT, 1) + " h, l'aire n'a pas changé", "aire ÷ durée = " + f1(m.I(TT)) + " ÷ " + D.nz(TT, 1)]);
      else D.head(ctx, W, [["AUC(0 → " + D.nz(TT, 1) + " h) ≈ " + f1(m.I(TT)) + " mg·h/L", BL]], ["soit " + D.pc(m.I(TT) / m.inf) + " de l'exposition totale " + D.nz(m.inf, 1) + " mg·h/L", D.pc(m.I(TT) / m.inf) + " de l'aire totale " + D.nz(m.inf, 1)]);
      /* ---- scène : intestin, vaisseau, rein et vessie ---- */
      var y0 = 90, hs = 196; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      var v0 = y0 + 12, vh = 60, bw = mob ? 94 : 150, ix = mob ? 24 : 30, iy = y0 + 106, ih = 44, rx = mob ? W - 100 : W - 138, ry = y0 + 126, bx = W - (mob ? 40 : 52), by = y0 + 130, br = mob ? 20 : 24, tx = m.gut(t), sg = m.v * m.C(t), ur = Math.max(0, m.d - tx - sg);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, v0, 0, v0 + vh, dk ? [[0, "#7c3038"], [0.11, "#9c4148"], [0.12, "#3a2634"], [0.5, "#4a2c39"], [0.88, "#3a2634"], [0.89, "#9c4148"], [1, "#6a2a31"]] : [[0, "#b9483f"], [0.1, "#dd7f74"], [0.11, "#f4cfc8"], [0.5, "#fdeeea"], [0.89, "#f4cfc8"], [0.9, "#dd7f74"], [1, "#a83c34"]]); ctx.fillRect(10, v0, W - 20, vh);
        for (i = 0; i < Math.round(W / 24); i++){ var nx = Math.round(W / 24), x = 10 + ((i / nx * (W + 40) + hz(i, 3) * 20 + st.T * 30) % (W + 40)) - 20, y = v0 + 15 + hz(i, 5) * (vh - 30), a = hz(i, 7) * 3 + st.T * (0.3 + hz(i, 8) * 0.5), q = 0.45 + 0.55 * Math.abs(Math.cos(a)); ctx.save(); ctx.translate(x, y); ctx.rotate(hz(i, 9) * 2 - 1); ctx.scale(1, q); D.disc(ctx, 0, 0, 7.4, dk ? "#c2544b" : "#de6a5e"); D.disc(ctx, 0, 0, 3.4, dk ? "#8f3a36" : "#c34d42"); ctx.restore(); }
        /* intestin */
        var pts = [], u; for (u = 0; u <= 60; u++) pts.push(serpent(ix, iy, bw - 20, ih, u / 60)); [[dk ? "#6e4a33" : "#a5693f", 20], [dk ? "#a8754f" : "#dba275", 17], [dk ? "#3a2c2a" : "#f9e6d2", 10.5]].forEach(function(z){ ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); pts.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); });
        /* rein, uretère, vessie */
        ctx.save(); ctx.strokeStyle = dk ? "#c9a95c" : "#d3ab4f"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(rx + 7, ry + 2); ctx.bezierCurveTo(rx + 24, ry + 6, bx - 6, by - br * 2.1, bx, by - br * 1.1); ctx.stroke(); ctx.restore(); rein(ctx, rx, ry, 56, dk); vessie(ctx, bx, by, br, Math.min(1, ur / m.d) * 0.92, dk); });
      /* flèches d'échange */
      D.arrow(ctx, ix + bw * 0.42, iy - 11, ix + bw * 0.42, v0 + vh - 3, VI, 1.6 + Math.min(3, m.a * tx / 90), 9);
      D.arrow(ctx, rx - 2, v0 + vh - 6, rx - 2, ry - 30, "#8a6a00", 1.6 + Math.min(3, m.e * sg / 30), 9);
      /* gélule et points de 10 mg */
      var fr = tx / m.d; if (fr > 0.03){ var g0 = serpent(ix, iy, bw - 20, ih, 0.1); D.raw(ctx, function(){ gelule(ctx, g0[0], g0[1], (mob ? 11 : 12) * (0.35 + 0.65 * fr), Math.min(1, fr * 5)); }); }
      D.raw(ctx, function(){ var vc = dk ? "#b79bff" : VI, edge = dk ? "#1b1530" : "#ffffff"; m.p.forEach(function(q, j){ var a = D.ease((t - q[0] + 0.25) / 0.5), b = D.clamp((t - q[1] + 0.35) / 0.7, 0, 1), s = serpent(ix, iy, bw - 20, ih, (0.03 + 0.94 * hz(j, 1) + 0.012 * Math.sin(st.T * 1.3 + j)) % 1), L = W + 20, vx = ((hz(j, 11) * L + st.T * 30) % L) - 5, vy = v0 + 13 + hz(j, 12) * (vh - 26) + Math.sin(st.T * 1.7 + j) * 1.5, x, y;
          if (a < 1 && vx > W * 0.6) vx = D.lerp(ix + bw * 0.42, vx, Math.pow(a, 4)); x = D.lerp(s[0] + (hz(j, 2) - 0.5) * 5, vx, a); y = D.lerp(s[1] + (hz(j, 4) - 0.5) * 6, vy, a);
          if (b > 0){ var an = hz(j, 21) * PI2, rr = Math.sqrt(hz(j, 22)) * br * 0.72, ex = bx + Math.cos(an) * rr, ey = by + br * 0.15 + Math.sin(an) * rr * 0.85; if (b < 0.5){ x = D.lerp(vx, rx, D.ease(b * 2)); y = D.lerp(vy, ry, D.ease(b * 2)); } else { x = D.lerp(rx, ex, D.ease(b * 2 - 1)); y = D.lerp(ry, ey, D.ease(b * 2 - 1)); } }
          D.disc(ctx, x, y, 3.6, edge); D.disc(ctx, x, y, 2.7, vc); }); });
      ctx.restore();
      /* masses et concentration */
      D.T(ctx, "k_{a}", ix + bw * 0.42 + 10, v0 + vh + 8, {s: 14, w: 800, c: VI, a: "left", halo: true}); D.T(ctx, "k_{e}", rx - 11, v0 + vh + 9, {s: 14, w: 800, c: "#8a6a00", a: "right", halo: true});
      var yb = y0 + hs - 14; D.T(ctx, "intestin " + D.fx(tx, 0) + " mg", ix + (bw - 20) / 2 + (mob ? 4 : 0), yb, {s: 13.5, w: 800, c: dk ? "#a5693f" : "#8a5426"}); D.T(ctx, "urine " + D.fx(ur, 0) + " mg", (rx + bx) / 2 + (mob ? 2 : 4), yb, {s: 13.5, w: 800, c: "#7a5f00"});
      var xc = (ix + bw - 10 + rx - 18) / 2, lc = rx - ix - bw - 14; D.T(ctx, "sang, t = " + f1(t) + " h", xc, y0 + 97, {s: 13, w: 700, c: D.MUT}); D.fit(ctx, [f2(m.C(t)) + " mg/L"], xc, y0 + 123, lc, {s: mob ? 20 : 25, w: 800, c: BL}); D.fit(ctx, ["≈ " + D.fx(sg, 0) + " mg ÷ " + m.v + " L"], xc, y0 + 149, lc, {s: 14, w: 800, c: D.INK});
      /* ---- la cuve : l'aire est un liquide ---- */
      var yc = y0 + hs + 8, top = haut(m.cm), stp = D.nice(top / 5.01), yt = [], xt = []; D.card(ctx, 10, yc, W - 20, 612 - yc); for (i = 0; i <= top + 1e-9; i += stp) yt.push([i, D.nz(i, 1)]); var x1 = on ? 14 + 10 * D.ease(D.u(dt, 17.4, 18)) : 24; for (i = 0; i <= x1; i += 2) xt.push([i, mob && x1 > 15 && i % 4 ? null : String(i)]);
      var a = D.plot(ctx, {L: 46, R: W - 28, T: yc + 52, B: 612 - 34, x0: 0, x1: x1, y0: 0, y1: top, xt: xt, yt: yt}); G.a = a; D.T(ctx, "C (mg/L)", 20, yc + 19, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "t (h)", a.R + 10, a.B + 25, {s: 13.5, w: 800, a: "right"});
      var tf = Math.min(TT, t), om = n > 0 && n < 1 ? Math.sin(Math.PI * n) : 0, M = 120, hx = function(x){ return D.lerp(m.C(x), moy, n) + om * top * 0.035 * Math.cos(Math.PI * 3 * x / TT + n * 9); };
      function aire(f, x0, x1, fill){ if (x1 <= x0) return; ctx.beginPath(); ctx.moveTo(a.X(x0), a.B); for (var j = 0; j <= M; j++){ var x = x0 + (x1 - x0) * j / M; ctx.lineTo(a.X(x), a.Y(Math.max(0, f(x)))); } ctx.lineTo(a.X(x1), a.B); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      function trait(f, x0, x1, col, w, dash){ var L = []; if (x1 <= x0) return; for (var j = 0; j <= M; j++){ var x = x0 + (x1 - x0) * j / M; L.push([a.X(x), a.Y(f(x))]); } D.line(ctx, L, col, w, dash); }
      D.raw(ctx, function(){ aire(m.C, TT, Math.max(TT, t), dk ? "rgba(110,160,235,.13)" : "rgba(31,75,158,.10)"); aire(hx, 0, tf, D.lin(ctx, 0, a.T, 0, a.B, dk ? [[0, "#5b9af0"], [1, "#274f96"]] : [[0, "#8dbcf0"], [1, "#4a82cf"]])); });
      if (st.gh > 0 && on){ ctx.save(); ctx.globalAlpha = st.gh; trait(REF.C, 0, x1, D.MUT, 2, [5, 4]); ctx.restore(); }
      if (t < 24 && !on) trait(m.C, t, 24, D.rgba(BL, 0.35), 2, [4, 4]);
      if (n < 0.02){ trait(m.C, 0, Math.min(t, x1), BL, 3.4); } else { trait(m.C, 0, Math.min(t, x1), BL, 2.2, [6, 4]); D.raw(ctx, function(){ trait(hx, 0, tf, dk ? "#cfe3ff" : "#ffffff", 2.4); }); }
      if (n >= 0.999){ D.line(ctx, [[a.X(0), a.Y(moy)], [a.X(TT), a.Y(moy)]], D.OTX, 3.2); var lm = "moyenne " + f2(moy); if (TT <= 13 && x1 > 20) D.T(ctx, lm, a.X(TT) + 11, a.Y(moy), {s: mob ? 14 : 16, w: 800, c: D.OTX, a: "left", halo: true}); else D.T(ctx, lm, a.X(TT) - 10, a.Y(moy) - 15, {s: mob ? 14 : 16, w: 800, c: D.OTX, a: "right", halo: true}); }
      /* valeur de l'aire, écrite dans le liquide s'il y a la place */
      var voir = on ? dt >= 8.6 && dt < 17.4 || dt >= 22.3 : plein || t > 0.4, au = voir ? "aire " + f1(m.I(tf)) + " mg·h/L" : "", sA = mob ? 14 : 17, wA = D.tw(ctx, au, sA, 800) / 2 + 8, xA = D.clamp(a.X(Math.min(tf * 0.42, m.tm + 2.2)), a.L + wA, a.R - wA), yA = a.B - 24, ok = false;
      if (voir){ for (i = 0; i < 12 && !ok; i++){ var xq = a.L + wA + (a.X(tf) - a.L - 2 * wA) * (0.15 + i * 0.07), hm = Math.min(a.Y(hx(a.ix(xq - wA))), 1e9), h2 = a.Y(hx(a.ix(xq + wA))); if (xq - wA >= a.L && xq + wA <= a.X(tf) && Math.max(hm, h2) < yA - 15){ ok = true; xA = xq; } }
        if (ok) D.raw(ctx, function(){ D.T(ctx, au, xA, yA, {s: sA, w: 800, c: "#ffffff"}); }); else D.T(ctx, au, a.R, yc + 19, {s: 14, w: 800, c: BL, a: "right"}); }
      /* paroi mobile T */
      var xT = a.X(TT), yk = a.T - 13; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(190,214,255,.55)" : "rgba(70,95,130,.42)"; ctx.fillRect(xT - 2.5, yk, 5, a.B - yk); ctx.fillStyle = dk ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.75)"; ctx.fillRect(xT - 1.2, yk, 1.4, a.B - yk); D.rr(ctx, a.L - 4, a.B, a.R - a.L + 8, 4, 2); ctx.fillStyle = dk ? "#8aa0c4" : "#7d8ea6"; ctx.fill(); ctx.fillRect(a.L - 4, a.T - 6, 4, a.B - a.T + 8); });
      if (!on) D.appel(ctx, xT, yk, 11, D.INK, st.T); D.dot(ctx, xT, yk, D.INK, 9); if (TT < 24) D.arrow(ctx, xT + 12, yk, xT + 21, yk, D.INK, 2, 7); if (TT > 1) D.arrow(ctx, xT - 12, yk, xT - 21, yk, D.INK, 2, 7);
      var tT = "T = " + D.nz(TT, 1) + " h"; if (!(voir && !ok)) { if (xT + 30 + D.tw(ctx, tT, 14, 800) < a.R + 14) D.T(ctx, tT, xT + 27, yk, {s: 14, w: 800, a: "left"}); else D.T(ctx, tT, xT - 27, yk, {s: 14, w: 800, a: "right"}); }
      else D.T(ctx, tT, xT + (xT > a.R - 90 ? -27 : 27), yk, {s: 14, w: 800, a: xT > a.R - 90 ? "right" : "left"});
      /* pic et instant présent */
      if (t > m.tm - 0.02 && m.tm < 24 && !(on && dt >= 11.5 && dt < 18)){ D.dot(ctx, a.X(m.tm), a.Y(m.cm), RD, 5); D.T(ctx, "pic " + f2(m.cm), a.X(m.tm) + 11, a.Y(m.cm) - 9, {s: mob ? 14 : 15.5, w: 800, c: RD, a: "left", halo: true}); }
      if (t < 24 && t > 0.01 && !(on && dt > 9.2 && dt < 18)) D.dot(ctx, a.X(t), a.Y(m.C(t)), BL, 7);
      Q.end();
      /* cases et note */
      function r(j, z, v){ ro.set(j, z ? v : "?"); } r(0, !on || dt >= 3.4 && (dt < 17.4 || dt >= 20), f2(m.cm) + " mg/L à " + f1(m.tm) + " h"); r(1, !on || dt >= 8.6 && (dt < 17.4 || dt >= 22.3), f1(m.I(TT)) + " mg·h/L"); r(2, !on || dt >= 22.6, D.nz(m.inf, 1) + " mg·h/L"); r(3, !on || dt >= 13.4 && (dt < 17.4 || dt >= 22.3), f2(moy) + " mg/L");
      nt(on ? dt < 11.5 ? "Valeurs d'exemple, modèle à un compartiment. 1 point ≈ 10 mg de médicament. La courbe donne C = masse de médicament dans le corps ÷ V. V = 40 L est le volume de distribution : il compte aussi les tissus, le sang seul fait environ 5 L." : dt < 17.4 ? "En se mettant à niveau, le liquide garde son aire : la bosse remplit le creux. La hauteur finie est la valeur moyenne (1/T)·∫₀ᵀ C dt." : "Avec kₐ divisé par deux, le pic baisse et recule. De 0 à 24 h, les aires sont déjà presque égales (" + f1(REF.I(24)) + " et " + f1(LEN.I(24)) + " mg·h/L) ; de 0 à ∞ elles sont égales : D/(V·kₑ) = 62,5 mg·h/L."
        : "AUC(0 → ∞) = D/(V·kₑ) = " + D.fx(m.d, 0) + "/(" + m.v + " × " + D.nz(m.e, 2) + ")" + D.sg(m.inf, 1) + D.nz(m.inf, 1) + " mg·h/L ; sur [0 ; " + D.nz(TT, 1) + " h], " + D.pc(m.I(TT) / m.inf) + " de cette aire. " + (m.I(TT) / m.inf < 0.9 ? "Essaie : éloigne la paroi T, l'aire se rapproche de la valeur totale." : "Essaie : change kₐ, le pic bouge ; l'aire totale, non.") + " Valeurs d'exemple."); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.play){ st.t += dt * 2.2; if (st.t >= TM){ st.t = TM; st.play = false; } } var z = tg.value && st.t >= sT.value - 1e-9 ? 1 : 0; st.n = z > st.n ? Math.min(1, st.n + dt / 1.3) : Math.max(0, st.n - dt / 0.5); } render(); }).play();
  }
});
})();
/* </v8 um-c04-auc-pharmaco> */
})();
