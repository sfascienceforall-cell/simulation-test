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
/* MC69 : aides de dessin des chapitres 6, 8 et 9 de maths BA1 (vague 7, 28/12/2026) : textes avec vrais exposants, formules (fractions, racines, matrices), repère à échelle égale, étiquettes qui évitent les traits, démo ; même bloc dans les trois fichiers, le premier chargé sert */
window.MC69 = window.MC69 || (function(){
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
  /* « √5 » et « √(4² + 3²) » : racines dessinées avec leur barre, partout où un texte en contient */
  M.rad = function(t){ var out = [], i = 0, b = "", q, j, d, m; while (i < t.length){ if (t.charAt(i) !== "√"){ b += t.charAt(i++); continue; } if (b){ out.push(b); b = ""; } i++; if (t.charAt(i) === "("){ d = 1; j = i + 1; while (j < t.length && d > 0){ if (t.charAt(j) === "(") d++; if (t.charAt(j) === ")") d--; j++; } q = t.slice(i + 1, j - 1); i = j; } else { m = /^\d+(,\d+)?|^./.exec(t.slice(i)); q = m ? m[0] : ""; i += q.length; } out.push({r:[q]}); } if (b) out.push(b); return out; };
  M.wd = function(ctx, t, s, w){ return t.indexOf("√") < 0 ? D.tw(ctx, t, s, w) : M.lay(ctx, t, s, w).w; };
  M.txt = function(ctx, L, x, y, s, mw, o){ o = o || {}; var w = o.w || 800, t, i, q; L = Array.isArray(L) ? L : [L]; for (i = 0; i < L.length; i++) if (M.wd(ctx, L[i], Math.max(MIN, s - 1.5), w) <= mw) break; t = L[Math.min(i, L.length - 1)]; while (s > MIN && M.wd(ctx, t, s, w) > mw) s -= 0.5;
    if (t.indexOf("√") < 0) return D.T(ctx, t, x, y, {s:s, w:w, c:o.c, a:o.a, halo:o.halo, hw:o.hw}); q = M.lay(ctx, t, s, w); q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); return q.w; };
  /* ---- formules : liste de « texte », {t, c} texte coloré, {n, d} fraction, {r, i} racine, {l} limite, {hl, c} encadré teinté ---- */
  function arr(L){ return Array.isArray(L) ? L : [L]; }
  function atom(ctx, it, s, w){
    if (typeof it === "string") it = {t:it};
    if (it.t != null && it.t.indexOf("√") >= 0){ var QR = M.lay(ctx, M.rad(it.t).map(function(z){ return typeof z === "string" ? {t:z, k:it.k} : z; }), s, w); return {w:QR.w, u:QR.u, d:QR.d, f:function(x, y, c, h){ QR.f(x, y, it.c || c, h); }}; }
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * (/\^\{|[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/.test(it.t) ? 0.72 : 0.5), d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    /* intégrale dessinée : {I:1, a:"a", b:"b"} (bornes facultatives) */
    if (it.I){ var sb = Math.max(12, s * 0.62), wb = Math.max(it.a != null ? D.tw(ctx, it.a, sb, w) : 0, it.b != null ? D.tw(ctx, it.b, sb, w) + s * 0.16 : 0), bn = it.a != null || it.b != null; return {w:s * 0.62 + wb + s * 0.12, u:s * (bn ? 0.92 : 0.8), d:s * (bn ? 0.92 : 0.8), f:function(x, y, c, h){ var X0 = x + s * 0.3, z = s * 0.82; function tr(col, lw){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0 + s * 0.3, y - z * 0.86); ctx.bezierCurveTo(X0 + s * 0.24, y - z * 1.06, X0 + s * 0.08, y - z * 1.02, X0 + s * 0.05, y - z * 0.6); ctx.lineTo(X0 - s * 0.05, y + z * 0.6); ctx.bezierCurveTo(X0 - s * 0.08, y + z * 1.02, X0 - s * 0.24, y + z * 1.06, X0 - s * 0.3, y + z * 0.86); ctx.stroke(); ctx.restore(); }
      if (h) D.raw(ctx, function(){ tr(h, 6); }); tr(it.c || c || D.INK, Math.max(1.6, s * 0.1)); if (it.b != null) D.T(ctx, it.b, x + s * 0.66, y - s * 0.62, {s:sb, w:w, a:"left", c:it.bc || it.c || c, halo:h}); if (it.a != null) D.T(ctx, it.a, x + s * 0.48, y + s * 0.66, {s:sb, w:w, a:"left", c:it.ac || it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    /* matrice entre crochets : {m:[[…],[…]], sep: colonne avant laquelle on trace la barre du système augmenté} */
    if (it.m){ var Q = it.m.map(function(r){ return r.map(function(z){ return M.lay(ctx, z, s, w); }); }), n = Q[0].length, cw = [], rh = 0, gp = it.g || s * 0.62, br = s * 0.26, pd = s * 0.24, i, j, WT = 0;
      for (j = 0; j < n; j++){ cw[j] = it.cw || 0; for (i = 0; i < Q.length; i++){ cw[j] = Math.max(cw[j], Q[i][j].w); rh = Math.max(rh, Q[i][j].u + Q[i][j].d + s * 0.26); } WT += cw[j] + (j ? gp : 0) + (it.sep === j ? s * 0.4 : 0); } var HT = rh * Q.length;
      return {w:WT + 2 * (br + pd) + s * 0.08, u:HT / 2 + 1, d:HT / 2 + 1, f:function(x, y, c, h){ var cl = it.c || c || D.INK, T = y - HT / 2, B = y + HT / 2, x0 = x + s * 0.04, x1 = x0 + WT + 2 * (br + pd), lw = Math.max(1.5, s * 0.1);
        D.line(ctx, [[x0 + br, T], [x0, T], [x0, B], [x0 + br, B]], cl, lw); D.line(ctx, [[x1 - br, T], [x1, T], [x1, B], [x1 - br, B]], cl, lw); var X = x0 + br + pd; for (j = 0; j < n; j++){ if (j) X += gp; if (it.sep === j){ X += s * 0.4; D.line(ctx, [[X - (gp + s * 0.4) / 2, T + 2], [X - (gp + s * 0.4) / 2, B - 2]], D.MUT, 1.2); } for (i = 0; i < Q.length; i++){ var q = Q[i][j]; q.f(X + (cw[j] - q.w) / 2, T + rh * (i + 0.5) + (q.u - q.d) / 2, cl, h); } X += cw[j]; } }}; }
    /* lettre surmontée d'une barre (conjugué) */
    if (it.b){ var zb = M.lay(ctx, it.b, s, w); return {w:zb.w, u:s * 0.62, d:zb.d, f:function(x, y, c, h){ zb.f(x, y, it.c || c, h); D.line(ctx, [[x + s * 0.06, y - s * 0.45], [x + zb.w - s * 0.06, y - s * 0.45]], it.c || c || D.INK, Math.max(1.4, s * 0.085)); }}; }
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
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var hh = 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && (z.n || z.I); }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; s = s0; while (s > 15 && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[B.length - 1], s); } }
    q.f(23, 10 + hh * 0.37, o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh * 0.77, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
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
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 20)) return; ly = y; D.T(ctx, t[1], L - 6, y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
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
  M.grabIn = function(ctx, a, x, y, col, T, ax){ if (x < a.L - 1 || x > a.R + 1 || y < a.T - 1 || y > a.B + 1) return; ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* aire entre y = f(x) et y = g(x) (0 par défaut), de x0 à x1 */
  M.area = function(ctx, a, f, g, x0, x1, fill, n){ if (!(x1 > x0)) return; n = n || Math.max(24, Math.round((a.X(x1) - a.X(x0)) / 2)); var i, x, H = a.B - a.T; function py(v){ return D.clamp(a.Y(v), a.T - 2 * H, a.B + 2 * H); } M.clip(ctx, a, function(){ ctx.fillStyle = fill; ctx.beginPath(); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), py(f(x))); } for (i = n; i >= 0; i--){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), g ? py(g(x)) : a.Y(0)); } ctx.closePath(); ctx.fill(); }); };
  /* arrondis « vers zéro » : une borne annoncée est vraiment tenue */
  M.fl = function(v, d){ var q = Math.pow(10, d); return (v < 0 ? -1 : 1) * Math.floor(Math.abs(v) * q + 1e-9) / q; };
  M.dans = function(a, x, y){ return x > a.L - 2 && x < a.R + 2 && y > a.T - 2 && y < a.B + 2; };   /* point du repère encore visible */
  /* valeur qui rejoint doucement sa cible (hauteurs de cartes) */
  M.vers = function(st, cle, but, dt, v){ var q = st[cle]; if (q == null) q = but; q += (but - q) * (1 - Math.exp(-(dt || 0.02) * (v || 7))); if (Math.abs(but - q) < 0.3) q = but; return (st[cle] = q); };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  /* ---- lot MC ---- */
  /* formule : la plus longue version qui tient dans mw, puis réduction */
  M.FA = function(ctx, A, x, y, s, o){ o = o || {}; for (var i = 0; i < A.length; i++) if (!o.mw || M.lay(ctx, A[i], i === A.length - 1 ? s : Math.max(MIN + 0.5, s - 2.5), o.w).w <= o.mw) break; return M.F(ctx, A[Math.min(i, A.length - 1)], x, y, s, o); };
  /* repère à échelle égale : centre (cx ; cy) et u pixels par unité */
  M.plane = function(ctx, o){ var hw = (o.R - o.L) / 2 / o.u, hh = (o.B - o.T) / 2 / o.u, s = o.st || (o.u >= 15 && o.u <= 75 ? 1 : M.step(16 / o.u)), q = {L:o.L, R:o.R, T:o.T, B:o.B, x0:o.cx - hw, x1:o.cx + hw, y0:o.cy - hh, y1:o.cy + hh, sx:s, sy:s, xl:o.xl, yl:o.yl, nx:o.nx, ny:o.ny, s:o.s}, a; if (o.pos){ var pf = function(v){ return v >= 0; }, pm = function(v){ return [v, M.tk(v, M.dec(s))]; }; q.xt = M.ticks(q.x0, q.x1, s).filter(pf).map(pm); q.yt = M.ticks(q.y0, q.y1, s).filter(pf).map(pm); } if (o.sans){ var lab = function(k){ return function(v){ return [v, Math.abs(v - o.sans[k]) < 0.45 * Math.max(1, s) ? "" : M.tk(v, M.dec(s))]; }; }; q.xt = M.ticks(q.x0, q.x1, s).map(lab(0)); q.yt = M.ticks(q.y0, q.y1, s).map(lab(1)); } a = M.axes(ctx, q); a.u = o.u; return a; };
  /* vue qui rejoint doucement sa cible {cx, cy, u} */
  M.vue = function(st, g, dt, figee){ var v = st.v; if (!v){ st.v = {cx:g.cx, cy:g.cy, u:g.u}; return st.v; } if (figee) return v; var q = 1 - Math.exp(-(dt || 0.02) * 5); v.cx += (g.cx - v.cx) * q; v.cy += (g.cy - v.cy) * q; v.u *= Math.pow(g.u / v.u, q); if (Math.abs(g.u / v.u - 1) < 0.002){ v.u = g.u; v.cx = g.cx; v.cy = g.cy; } return v; };
  M.poly = function(ctx, P, fill, stroke, w, dash){ ctx.save(); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; if (dash) ctx.setLineDash(dash); ctx.stroke(); } ctx.restore(); };
  /* arc d'angle a0 → a1 (radians, sens trigonométrique), pointe à l'arrivée */
  M.arc = function(ctx, x, y, r, a0, a1, col, w, tip, dash){ if (Math.abs(a1 - a0) < 0.004 || r < 2) return; var z = tip ? Math.min(Math.abs(a1 - a0) * 0.7, 9 / r) * (a1 > a0 ? 1 : -1) : 0; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, -a0, -(a1 - z), a1 > a0); ctx.stroke(); ctx.restore();
    if (tip){ var h = Math.min(11, r * Math.abs(a1 - a0)), sg = a1 > a0 ? 1 : -1, px = x + r * Math.cos(a1), py = y - r * Math.sin(a1), b = a1 - sg * h / r, qx = x + r * Math.cos(b), qy = y - r * Math.sin(b), nx = Math.cos(b), ny = -Math.sin(b); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx + nx * h * 0.5, qy + ny * h * 0.5); ctx.lineTo(qx - nx * h * 0.5, qy - ny * h * 0.5); ctx.closePath(); ctx.fill(); } };
  /* vecteur dont la pointe s'arrête au bord d'un point de rayon e */
  M.vec = function(ctx, x0, y0, x1, y1, col, w, hs, e){ var L = Math.hypot(x1 - x0, y1 - y0), q = L > (e || 0) + 4 ? 1 - (e || 0) / L : 0; if (q > 0) D.arrow(ctx, x0, y0, x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, col, w || 3, hs || 12); };
  M.ring = function(ctx, x, y, r, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.6; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832); ctx.stroke(); ctx.restore(); };
  /* emplacement encore vide */
  M.vide = function(ctx, x, y, w, h){ D.raw(ctx, function(){ D.rr(ctx, x, y - h / 2, w, h, Math.min(5, h / 2)); ctx.fillStyle = D.dk(ctx) ? "rgba(150,180,230,.10)" : "rgba(19,35,58,.06)"; ctx.fill(); }); };
  M.bande = function(ctx, x, y, w, h, col, a){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 7); ctx.fillStyle = col ? D.rgba(D.dk(ctx) ? D.nhex(col) : col, a || (D.dk(ctx) ? 0.2 : 0.1)) : D.dk(ctx) ? "rgba(150,180,230,.07)" : "rgba(19,35,58,.035)"; ctx.fill(); }); };
  /* étiquettes : on déclare les traits (seg, poly) et les objets (box), puis put() cherche autour du point la place la plus libre ; mem garde la place d'une image à l'autre */
  M.placer = function(){ var P = {S:[], B:[], mem:{}, a:null};
    P.start = function(a){ P.S = []; P.B = []; P.a = a; if (a && a.X){ if (a.y0 < 0 && a.y1 > 0) P.seg(a.L, a.Y(0), a.R, a.Y(0), 0.6); if (a.x0 < 0 && a.x1 > 0) P.seg(a.X(0), a.T, a.X(0), a.B, 0.6); } };
    P.seg = function(x0, y0, x1, y1, w){ P.S.push([x0, y0, x1, y1, w || 1]); }; P.line = function(L, w){ for (var i = 1; i < L.length; i++) P.seg(L[i - 1][0], L[i - 1][1], L[i][0], L[i][1], w); };
    P.box = function(x0, y0, x1, y1){ P.B.push([x0, y0, x1, y1]); }; P.disc = function(x, y, r){ P.box(x - r, y - r, x + r, y + r); };
    /* poignée : le point et ses flèches */
    P.grab = function(x, y, ax){ P.disc(x, y, 12); if (ax === "h" || ax === "2"){ P.disc(x - 23, y, 5); P.disc(x + 23, y, 5); } if (ax === "v" || ax === "2"){ P.disc(x, y - 23, 5); P.disc(x, y + 23, 5); } };
    function cut(s, R){ var x0 = s[0], y0 = s[1], dx = s[2] - x0, dy = s[3] - y0, t0 = 0, t1 = 1, E = [[-dx, x0 - R[0]], [dx, R[2] - x0], [-dy, y0 - R[1]], [dy, R[3] - y0]], i, r; for (i = 0; i < 4; i++){ if (Math.abs(E[i][0]) < 1e-9){ if (E[i][1] < 0) return 0; } else { r = E[i][1] / E[i][0]; if (E[i][0] < 0){ if (r > t1) return 0; if (r > t0) t0 = r; } else { if (r < t0) return 0; if (r < t1) t1 = r; } } } return Math.max(1, (t1 - t0) * Math.hypot(dx, dy)); }
    function cost(R, F){ var v = 0, a = F || P.a, o = Math.max(0, a.L + 3 - R[0]) + Math.max(0, R[2] - a.R + 3) + Math.max(0, a.T + 3 - R[1]) + Math.max(0, R[3] - a.B + 3); if (o > 0) v += 60 + 5 * o; P.S.forEach(function(s){ var q = cut(s, [R[0] - 5, R[1] - 4, R[2] + 5, R[3] + 4]); if (q) v += s[4] * (9 + 0.35 * Math.min(60, q)); }); P.B.forEach(function(b){ var ox = Math.min(R[2] + 5, b[2]) - Math.max(R[0] - 5, b[0]), oy = Math.min(R[3] + 3, b[3]) - Math.max(R[1] - 3, b[1]); if (ox > 0 && oy > 0) v += 25 + Math.min(ox, oy); }); return v; }
    /* o = {s, c, r distance minimale, g angle préféré (radians, repère mathématique), f cadre {L, R, T, B}, al} */
    P.put = function(ctx, id, t, x, y, o){ o = o || {}; var fr = o.f || P.a; if (!(x > fr.L - 24 && x < fr.R + 24 && y > fr.T - 24 && y < fr.B + 24)) return; var s = o.s || 15, w = D.tw(ctx, t, s, 800) / 2 + (o.tag ? 8 : 0), h = s * 0.5 + (o.tag ? 5 : 0), r0 = o.r || 11, g = o.g == null ? PI / 4 : o.g, best = null, bv = Infinity, i, j, m = P.mem[id];
      function at(an, r){ var ca = Math.cos(an), sa = -Math.sin(an), q = Math.min(Math.abs(ca) > 1e-6 ? w / Math.abs(ca) : 1e9, Math.abs(sa) > 1e-6 ? h / Math.abs(sa) : 1e9); return [ca * (r + q), sa * (r + q)]; }
      function val(d, an, r){ return cost([x + d[0] - w, y + d[1] - h, x + d[0] + w, y + d[1] + h], o.f) + 4 * (1 - Math.cos(an - g)) + 0.2 * (r - r0); }
      for (j = 0; j < 6; j++) for (i = 0; i < 24; i++){ var an = g + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * PI / 12, r = r0 + j * 7, d = at(an, r), v = val(d, an, r); if (v < bv - 1e-9){ bv = v; best = [an, r, d]; } }
      if (o.max != null && bv > o.max) return; if (m && m.fr > performance.now() - 400){ var dm = at(m.an, m.r); if (val(dm, m.an, m.r) <= bv + 1.6) best = [m.an, m.r, dm]; var vt = cost([x + m.x - w, y + m.y - h, x + m.x + w, y + m.y + h], o.f) > 7 ? 0.6 : 0.3; m.x += (best[2][0] - m.x) * vt; m.y += (best[2][1] - m.y) * vt; if (Math.hypot(best[2][0] - m.x, best[2][1] - m.y) < 0.7){ m.x = best[2][0]; m.y = best[2][1]; } } else m = P.mem[id] = {x:best[2][0], y:best[2][1]};
      m.an = best[0]; m.r = best[1]; m.fr = performance.now(); ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; if (o.tag) D.tag(ctx, t, x + m.x, y + m.y, {s:s, c:o.c}); else D.T(ctx, t, x + m.x, y + m.y, {s:s, w:800, c:o.c, halo:M.halo(ctx), hw:4}); ctx.restore(); P.box(x + m.x - w, y + m.y - h, x + m.x + w, y + m.y + h); };
    return P; };
  /* droite a·x + b·y = c dans le repère r : ses deux extrémités dans le cadre, ou null */
  M.dte = function(r, a, b, c){ var P = [], e = 1e-9; function add(x, y){ if (x < r.x0 - e || x > r.x1 + e || y < r.y0 - e || y > r.y1 + e) return; if (P.every(function(q){ return Math.hypot(q[0] - x, q[1] - y) > 1e-7 * (r.x1 - r.x0); })) P.push([x, y]); } if (Math.abs(b) > 1e-12){ add(r.x0, (c - a * r.x0) / b); add(r.x1, (c - a * r.x1) / b); } if (Math.abs(a) > 1e-12){ add((c - b * r.y0) / a, r.y0); add((c - b * r.y1) / a, r.y1); } return P.length < 2 ? null : [[r.X(P[0][0]), r.Y(P[0][1])], [r.X(P[1][0]), r.Y(P[1][1])]]; };
  /* complexe a + bi écrit sans zéros inutiles ; d décimales */
  M.cx = function(a, b, d){ var A = M.n(a, d), B = M.n(Math.abs(b), d), i = B === "1" ? "i" : B + "i"; if (B === "0") return A; if (A === "0") return (b < 0 ? "−" : "") + i; return A + (b < 0 ? " − " : " + ") + i; };
  M.par = function(v, d){ var s = M.n(v, d); return s.charAt(0) === "−" ? "(" + s + ")" : s; };   /* négatif entre parenthèses */
  /* « x + 2y − z = 3 » ; coefficients déjà écrits */
  M.lin = function(C, N, rhs){ var s = ""; C.forEach(function(q, i){ if (q === "0") return; var neg = q.charAt(0) === "−", v = neg ? q.slice(1) : q; if (v === "1") v = ""; else if (v.indexOf("/") > 0) v = "(" + v + ")"; s += (s ? (neg ? " − " : " + ") : neg ? "−" : "") + v + N[i]; }); return (s || "0") + " = " + rhs; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
})();
/* Mathématiques BA1 · outils communs des simulations (2D, 3D tournable, glisser-déposer) */
(function(){
var D = SFA.draw, F = SFA.fmt;
var C = {blue:"#1e3f8f", red:"#b42318", green:"#2e6b55", violet:"#5B21B6", amber:"#B45309", teal:"#0e7490", grey:"#8a95a3", ink:"#0f1b2d", light:"#e3e7ed", pink:"#be185d"};
function fx(x, d){ return F(x, d == null ? 2 : d); }
function rgba(h, a){ var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
function cstr(a, b, d){ d = d == null ? 2 : d; var sa = fx(a, d), sb = fx(Math.abs(b), d); if (Math.abs(b) < 5e-10) return sa; if (Math.abs(a) < 5e-10) return (b < 0 ? "−" : "") + (Math.abs(Math.abs(b) - 1) < 5e-10 ? "" : sb) + "i"; return sa + (b < 0 ? " − " : " + ") + (Math.abs(Math.abs(b) - 1) < 5e-10 ? "" : sb) + "i"; }
/* panneau carré à échelle égale dans un canvas : {X,Y,ix,iy,k} ; grille et axes ; r = demi-étendue */
function Pane(c, bx, by, bw, bh, rx, ry, o){
  o = o || {}; ry = ry || rx; var ctx = c.ctx, k = Math.min(bw / (2 * rx), bh / (2 * ry)), cx = bx + bw / 2 + (o.dx || 0) * k, cy = by + bh / 2 + (o.dy || 0) * k;
  var p = {k:k, cx:cx, cy:cy, bx:bx, by:by, bw:bw, bh:bh}; var sx = o.step || (rx > 12 ? 5 : rx > 6 ? 2 : 1);
  p.X = function(x){ return cx + x * k; }; p.Y = function(y){ return cy - y * k; }; p.ix = function(px){ return (px - cx) / k; }; p.iy = function(py){ return (cy - py) / k; };
  ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
  if (o.bg !== false && !(c.dark && c.dark())){ ctx.fillStyle = o.bg || "#fff"; ctx.fillRect(bx, by, bw, bh); }   /* palette de nuit : panneau transparent */
  ctx.lineWidth = 1; ctx.strokeStyle = "#edf0f4"; ctx.beginPath();
  var x0 = Math.floor(p.ix(bx) / sx) * sx, x1 = Math.ceil(p.ix(bx + bw) / sx) * sx, y0 = Math.floor(p.iy(by + bh) / sx) * sx, y1 = Math.ceil(p.iy(by) / sx) * sx, v;
  if (o.grid !== false){ for (v = x0; v <= x1 + 1e-9; v += sx){ ctx.moveTo(p.X(v), by); ctx.lineTo(p.X(v), by + bh); } for (v = y0; v <= y1 + 1e-9; v += sx){ ctx.moveTo(bx, p.Y(v)); ctx.lineTo(bx + bw, p.Y(v)); } ctx.stroke(); }
  ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(bx, cy); ctx.lineTo(bx + bw, cy); ctx.moveTo(cx, by); ctx.lineTo(cx, by + bh); ctx.stroke();
  ctx.fillStyle = "#5f6b7a"; ctx.font = "600 11px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  if (o.ticks !== false){ for (v = x0; v <= x1 + 1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; var tx = p.X(v); if (tx > bx + 8 && tx < bx + bw - 8) ctx.fillText(F(v, 0), tx, Math.min(by + bh - 14, Math.max(by + 2, cy + 4))); }
    ctx.textAlign = "right"; ctx.textBaseline = "middle"; for (v = y0; v <= y1 + 1e-9; v += sx){ if (Math.abs(v) < 1e-9) continue; var ty = p.Y(v); if (ty > by + 8 && ty < by + bh - 8) ctx.fillText(F(v, 0), Math.max(bx + 22, Math.min(bx + bw - 4, cx - 5)), ty); } }
  ctx.restore(); if (o.xl){ D.text(c, o.xl, bx + bw - 8, Math.min(by + bh - 10, Math.max(by + 12, cy - 12)), {size:12, align:"right", color:"#2c3a4e"}); } if (o.yl){ D.text(c, o.yl, Math.max(bx + 10, Math.min(bx + bw - 30, cx + 8)), by + 12, {size:12, align:"left", color:"#2c3a4e"}); }
  p.clip = function(){ ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); }; p.unclip = function(){ ctx.restore(); };
  return p;
}
function vec(c, p, x0, y0, x1, y1, col, w, lab){ D.arrow(c, p.X(x0), p.Y(y0), p.X(x1), p.Y(y1), col, w || 2.4); if (lab){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; D.text(c, lab, p.X(x1) + dx / L * 14 * 1 + (dx >= 0 ? 4 : -4), p.Y(y1) - dy / L * 14 - (dy >= 0 ? 4 : -4), {size:13, color:col}); } }
function pt(c, p, x, y, col, lab, r, dx, dy){ D.dot(c, p.X(x), p.Y(y), r || 5, col); if (lab) D.text(c, lab, p.X(x) + (dx == null ? 12 : dx), p.Y(y) + (dy == null ? -12 : dy), {size:13, color:col}); }
function seg(c, p, x0, y0, x1, y1, col, w, dash){ D.line(c, p.X(x0), p.Y(y0), p.X(x1), p.Y(y1), col, w || 1.6, dash); }
function arc(c, p, x, y, r, a0, a1, col, w){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function circ(c, p, x, y, r, col, w, dash){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r * p.k, 0, 7); ctx.stroke(); ctx.restore(); }
/* points déplaçables : pts = [{x,y}] (coordonnées mathématiques), getP() → panneau courant ; on(i) après déplacement */
function dragPts(k, c, getP, pts, on, snap){
  var cur = -1; c.cv.style.touchAction = "none";
  function near(pp){ var P = getP(); if (!P) return -1; var b = 20, r = -1; pts.forEach(function(q, i){ if (q.fixed) return; var d = Math.hypot(P.X(q.x) - pp.x, P.Y(q.y) - pp.y); if (d < b){ b = d; r = i; } }); return r; }
  c.pointer(function(t, pp){
    if (t === "down"){ cur = near(pp); if (cur >= 0) c.cv.style.cursor = "grabbing"; }
    else if (t === "move"){ c.cv.style.cursor = near(pp) >= 0 ? "grab" : "default"; }
    else if (t === "drag" && cur >= 0){ var P = getP(), x = P.ix(pp.x), y = P.iy(pp.y); var s = snap && snap(); if (s){ x = Math.round(x / s) * s; y = Math.round(y / s) * s; } var q = pts[cur]; var lim = q.lim || 1e9; x = Math.max(-lim, Math.min(lim, x)); y = Math.max(-lim, Math.min(lim, y)); q.x = x; q.y = y; if (on) on(cur); k.redraw(); }
    else if (t === "up"){ cur = -1; c.cv.style.cursor = "default"; }
  });
}
/* vue 3D orthographique tournable à la souris (z vers le haut, repère direct) */
function View3(k, c, o){
  o = o || {}; var v = {az:o.az != null ? o.az : 0.75, el:o.el != null ? o.el : 0.5, s:40, ox:o.ox || 0, oy:o.oy || 0, oz:o.oz || 0, range:o.range || 5, yoff:o.yoff || 0, xoff:o.xoff || 0, bx:0, bw:0, handles:[]};
  /* téléphone : le dessin 3D est carré, pour rester lisible */
  var base = c.ratio || 0.72, r0 = c.resize;
  c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? 1 : base; r0(); }; c.resize();
  v.fit = function(){ v.s = Math.min(c.W * 0.5, c.H * 0.6) / v.range; };
  v.p = function(x, y, z){ x -= v.ox; y -= v.oy; z -= v.oz; var ca = Math.cos(v.az), sa = Math.sin(v.az), ce = Math.cos(v.el), se = Math.sin(v.el), X = x * ca - y * sa, Y = x * sa + y * ca; return {x:c.W / 2 + v.xoff + X * v.s, y:c.H / 2 + v.yoff - (z * ce + Y * se) * v.s, d:Y * ce - z * se}; };
  /* écran → point de l'espace à la hauteur z (pour glisser un point dans un plan horizontal) */
  v.inv = function(px, py, z){ var ca = Math.cos(v.az), sa = Math.sin(v.az), ce = Math.cos(v.el), se = Math.max(0.2, Math.sin(v.el)), X = (px - c.W / 2 - v.xoff) / v.s, Y = ((c.H / 2 + v.yoff - py) / v.s - (z - v.oz) * ce) / se; return [X * ca + Y * sa + v.ox, -X * sa + Y * ca + v.oy]; };
  /* poignées : v.handles.push({get:function(){return [x,y,z];}, set:function(x, y){…}, col:"#…"}) ; v.hand() les dessine */
  v.hand = function(){ v.handles.forEach(function(h){ var q = h.get(), A = v.p(q[0], q[1], q[2]), ctx = c.ctx; ctx.save(); ctx.strokeStyle = h.col || "#0f1b2d"; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(A.x, A.y, 11, 0, 7); ctx.stroke(); ctx.restore(); }); };
  function nearH(pp){ var best = null, bd = 20; v.handles.forEach(function(h){ var q = h.get(), A = v.p(q[0], q[1], q[2]), d = Math.hypot(A.x - pp.x, A.y - pp.y); if (d < bd){ bd = d; best = h; } }); return best; }
  v.attach = function(hook){
    var last = null, own = false, hd = null; c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, pp){
      if (t === "down"){ hd = nearH(pp); if (hd){ c.cv.style.cursor = "grabbing"; last = pp; return; } own = !!(hook && hook("down", pp)); last = pp; }
      else if (t === "drag"){ if (hd){ var q = hd.get(), xy = v.inv(pp.x, pp.y, q[2]); hd.set(xy[0], xy[1]); k.redraw(); return; } if (own){ hook("drag", pp); k.redraw(); return; } if (last){ v.az += (pp.x - last.x) * 0.01; v.el = Math.max(0.03, Math.min(1.5, v.el + (pp.y - last.y) * 0.01)); last = pp; k.redraw(); } }
      else if (t === "up"){ if (own && hook) hook("up", pp); own = false; last = null; hd = null; c.cv.style.cursor = "grab"; }
      else if (t === "move"){ c.cv.style.cursor = nearH(pp) ? "pointer" : "grab"; if (hook) hook("move", pp); }
    });
  };
  var HL = "rgba(255,255,255,.9)";
  v.line = function(a, b, col, w, dash){ var A = v.p(a[0], a[1], a[2]), B = v.p(b[0], b[1], b[2]); D.line(c, A.x, A.y, B.x, B.y, col, w || 1.6, dash); };
  v.arrow = function(a, b, col, w, lab){ var A = v.p(a[0], a[1], a[2]), B = v.p(b[0], b[1], b[2]); if (Math.hypot(B.x - A.x, B.y - A.y) < 3) return; D.arrow(c, A.x, A.y, B.x, B.y, col, w || 2.6); if (lab){ var L = Math.hypot(B.x - A.x, B.y - A.y) || 1; D.text(c, lab, B.x + (B.x - A.x) / L * 14, B.y + (B.y - A.y) / L * 14, {size:14, color:col, halo:HL, math:true, weight:700}); } };
  v.dot = function(q, r, col, lab, dx, dy){ var A = v.p(q[0], q[1], q[2]); D.dot(c, A.x, A.y, r || 4.5, col); if (lab) D.text(c, lab, A.x + (dx == null ? 11 : dx), A.y + (dy == null ? -11 : dy), {size:13, color:col, halo:HL, math:true}); return A; };
  v.text = function(q, s, col, size){ var A = v.p(q[0], q[1], q[2]); D.text(c, s, A.x, A.y, {size:size || 13, color:col || C.ink, halo:HL, math:true}); };
  v.poly = function(pts, fill, stroke, w){ var ctx = c.ctx; ctx.beginPath(); pts.forEach(function(q, i){ var A = v.p(q[0], q[1], q[2]); if (i) ctx.lineTo(A.x, A.y); else ctx.moveTo(A.x, A.y); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.2; ctx.stroke(); } };
  v.axes = function(L, names, o2){ o2 = o2 || {}; var nm = names || ["x", "y", "z"]; var Lx = o2.Lx || L, Ly = o2.Ly || L, Lz = o2.Lz || L;
    if (o2.floor !== false){ var st = o2.step || 1; v.poly([[-Lx, -Ly, 0], [Lx, -Ly, 0], [Lx, Ly, 0], [-Lx, Ly, 0]], "rgba(31,75,158,.035)", null);
      for (var g = -Math.floor(Lx / st) * st; g <= Lx + 1e-9; g += st) v.line([g, -Ly, 0], [g, Ly, 0], "#e4e9f0", 1); for (g = -Math.floor(Ly / st) * st; g <= Ly + 1e-9; g += st) v.line([-Lx, g, 0], [Lx, g, 0], "#e4e9f0", 1); }
    v.arrow([-Lx, 0, 0], [Lx, 0, 0], "#5f6b7a", 1.4, nm[0]); v.arrow([0, -Ly, 0], [0, Ly, 0], "#5f6b7a", 1.4, nm[1]); v.arrow([0, 0, -Lz], [0, 0, Lz], "#5f6b7a", 1.4, nm[2]); };
  return v;
}
function dot3(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross3(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function norm3(a){ return Math.sqrt(dot3(a, a)); }
function add3(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function sub3(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function mul3(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
function v3s(a, d){ return "(" + fx(a[0], d) + " ; " + fx(a[1], d) + " ; " + fx(a[2], d) + ")"; }
function rng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function autoRatio(c, wide, tall, thr){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < (thr || 560)) ? tall : wide; r0(); }; c.resize(); }
var UM = {autoRatio:autoRatio, C:C, fx:fx, rgba:rgba, cstr:cstr, Pane:Pane, vec:vec, pt:pt, seg:seg, arc:arc, circ:circ, dragPts:dragPts, View3:View3, dot3:dot3, cross3:cross3, norm3:norm3, add3:add3, sub3:sub3, mul3:mul3, v3s:v3s, rng:rng};
window.UMB = UM;
})();

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 1. plan complexe (refonte vague 7, 28/12/2026) : un nombre qu'on attrape ; module, argument, formes ; à gauche de l'axe Im, l'arctangente montre −z ---------- */
SFA.sim({
  id:"um-c06-plan-complexe", ch:"c06", titre:"Le plan complexe : parties réelle et imaginaire, module, argument", tag:"Nombres complexes",
  resume:"Attrape z et promène-le : partie réelle, partie imaginaire, module, argument, toutes ses écritures suivent. Quand z passe à gauche, l'arctangente de la calculatrice montre la direction opposée.",
  but:"Glisse le point z dans le plan. Suis sa distance à l'origine (le module r) et son angle avec l'axe réel (l'argument θ). Passe ensuite à gauche de l'axe imaginaire : compare l'angle donné par arctan(b/a) et le vrai argument.",
  aRetenir:"z = a + bi = r(cos θ + i sin θ) = r·e<sup>iθ</sup>, avec r = |z| = √(a² + b²), cos θ = a/r et sin θ = b/r. Le conjugué z̄ = a − bi est le symétrique de z par rapport à l'axe réel, et z·z̄ = |z|².",
  piege:"arctan(b/a) donne toujours un angle entre −90° et 90° : c'est l'argument seulement si a > 0. Si a < 0, on ajoute 180° (π). Si a = 0, on lit l'angle sur le dessin : 90° ou −90°. Pour z = 0, l'argument n'est pas défini.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), PI = Math.PI, st = {T:0, hd:null, drag:false, p:0, r:0, th:0, tr:0, hf:0, cj:0, li:0, act:-1, gl:0, r2:0}, G = {}, tick = M.clock(), LB = M.placer(), NB = "\u00a0";
    var sa = k.slider("Partie réelle a", -5, 5, 0.5, 4, "", stop), sb = k.slider("Partie imaginaire b", -4, 4, 0.5, 3, "", stop);
    k.button("Changer de côté : a devient −a", function(){ stop(); sa.set(-sa.value); }, true);
    var demo = M.demo(k, [{d:28, f:acte}]);
    var tp = k.toggle("Angle donné par arctan(b/a)", true, function(v){ stop(); tp.set(v); }), tc = k.toggle("Conjugué z̄", true, function(v){ stop(); tc.set(v); }), to = k.toggle("Opposé −z", false, stop);
    var ro = k.readouts(["Module r", "Argument θ (degrés)", "Argument θ (radians)", "Conjugué z̄", "z·z̄ = r²", "Opposé −z"]), note = M.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; st.sus = false; tp.set(true); tc.set(true); } plein(); }
    function plein(){ st.p = 2; st.r = st.th = st.tr = st.hf = st.cj = 1; st.li = tc.value ? 5 : 4; st.act = -1; st.gl = 0; st.r2 = 0; }
    function dg(v){ return M.nf(v, 1) + "°"; }
    /* li : nombre de lignes déjà calculées ; gl : z est en route, les lignes calculées pour l'ancien z sont grisées */
    function acte(t){ var a = Math.round(M.keys(t, [[0, 4], [12.4, 4], [14.4, -4]]) * 10) / 10; sa.set(a); sb.set(3); st.p = t < 1.5 ? M.e(t, 0.02, 1.3) : 1 + M.e(t, 1.5, 2.6); st.r = M.e(t, 3.4, 4.7); st.th = t > 12.4 && t < 18.2 ? 0 : t < 12.4 ? M.e(t, 6.4, 7.8) : 1; st.tr = M.e(t, 14.7, 15.6); st.hf = M.e(t, 18.2, 19.8); st.cj = M.e(t, 22, 23.2); st.r2 = M.e(t, 25.4, 26.2);
      tp.set(t < 21.8 && t > 14.6); tc.set(t >= 21.8); to.set(false); st.act = t < 3.2 ? 0 : t < 9.4 ? 1 : t < 12.4 ? 3 : t < 14.6 ? 0 : t < 21.8 ? 1 : 4; st.li = t < 2.7 ? 0 : t < 4.7 ? 1 : t < 9.4 ? 2 : t < 10.6 ? 3 : t < 23.2 ? 4 : 5; st.gl = t > 12.4 && t < 14.5 ? 1 : 0; st.sus = t > 12.4 && t < 19.8 || t < 7.8;
      st.hd = t < 3.2 ? [["Où placer z = 4 + 3i ?"], ["a = 4 vers la droite, puis b = 3 vers le haut"]] : t < 4.7 ? [["À quelle distance ?"], ["module : la distance à l’origine"]] : t < 6.2 ? [["r = ", {t:"5", c:M.BL}], ["module : r = √(4² + 3²) = √25"]] :
        t < 7.8 ? [["Dans quelle direction ?"], ["argument : l’angle avec l’axe réel"]] : t < 9.4 ? [["θ ≈ ", {t:"36,9°", c:M.RD}], ["θ = arctan(3/4), car a > 0"]] : t < 12.4 ? [["z = ", {t:"5", c:M.BL}, "·e^{iθ}"], ["le même nombre, écrit avec sa distance et son angle", "le même nombre : distance et angle"], {t:"θ ≈ 36,9°", c:M.RD}] :
        t < 14.6 ? [["Et de l’autre côté ?"], ["z passe à gauche de l’axe imaginaire"]] : t < 18 ? [{alt:[["arctan(b/a) ≈ ", {t:"−36,9°", c:M.AM}, " : ce n’est pas ", {t:"θ", c:M.RD}], ["arctan ≈ ", {t:"−36,9°", c:M.AM}, " ≠ ", {t:"θ", c:M.RD}]]}, ["arctan(b/a) montre −z, la direction opposée"]] :
        t < 19.8 ? [["On ajoute ", {t:"un demi-tour", c:M.AM}], ["a < 0 : θ ≈ −36,9° + 180°"]] : t < 21.8 ? [["θ ≈ ", {t:"143,1°", c:M.RD}], ["a < 0 : arctan(b/a) + 180°"]] : t < 23.2 ? [["Le conjugué : ", {t:"le symétrique", c:M.GR}], ["même partie réelle, partie imaginaire opposée", "partie imaginaire opposée"]] : t < 25.4 ? [[{b:"z", c:M.GR}, " = ", {t:"−4 − 3i", c:M.GR}], ["symétrique de z par rapport à l’axe réel"]] : [["z·", {b:"z"}, " = (−4)² + 3² = ", {t:"25", c:M.GR}], ["toujours réel et positif : c’est r², le carré de la distance", "réel et positif : c’est r²"]]; }
    c.ptr(function(t, p){ var A = G.A; if (!A) return; var hit = p.x > A.L - 4 && p.x < A.R + 4 && p.y > A.T - 4 && p.y < A.B + 4; if (t === "move") c.cv.style.cursor = hit ? "grab" : "default";
      if (t === "down" && hit){ stop(); st.drag = true; } if (t === "up") st.drag = false; if (st.drag && (t === "down" || t === "drag")){ sa.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, -5, 5)); sb.set(D.clamp(Math.round(A.iy(p.y) * 2) / 2, -4, 4)); k.redraw(); } });
    function render(ctx, W){
      var a = sa.value, b = sb.value, r2 = a * a + b * b, r = Math.sqrt(r2), nul = r2 < 1e-9, th = Math.atan2(b, a), dk = D.dk(ctx), hd = st.hd, R2 = M.n(r2, 2), rx = M.ex(r, 2), i;
      /* argument exact quand z est sur un axe ou une bissectrice */
      var EX = !nul && (a === 0 || b === 0 || Math.abs(a) === Math.abs(b)), deg = th * 180 / PI, q4 = Math.round(th / (PI / 4)), RAD = {"-3":"−3π/4", "-2":"−π/2", "-1":"−π/4", "0":"0", "1":"π/4", "2":"π/2", "3":"3π/4", "4":"π"}[q4], tD = EX ? M.n(deg, 0) + "°" : dg(deg), tR = EX ? RAD : M.nf(th, 2), eq = EX ? "= " : "≈ ";
      var at = a !== 0 ? Math.atan(b / a) : null, atD = at === null ? "" : EX ? M.n(at * 180 / PI, 0) + "°" : dg(at * 180 / PI), gauche = a < 0, corr = gauche ? (b >= 0 ? 1 : -1) : 0;
      var Z = M.cx(a, b, 1), ZB = M.cx(a, -b, 1), rt = rx ? M.n(r, 2) : null;
      if (!hd && nul) hd = [["z = 0"], ["module 0 ; l’argument n’est pas défini"], {t:"cas à part", c:M.AM}];
      else if (!hd) hd = [["z = ", {t:Z, c:M.BL}], [gauche && b !== 0 && tp.value ? "arctan(b/a) " + (EX ? "= " : "≈ ") + atD + ", mais θ " + eq + tD : "module r " + (rx ? "= " : "≈ ") + M.n(r, 2) + ", argument θ " + eq + tD], gauche && b !== 0 && tp.value ? {t:corr > 0 ? "+ 180°" : "− 180°", c:M.AM} : null];
      var RH = 29, nl = demo.on ? st.li : tc.value ? 5 : 4, hc = M.vers(st, "hc", nl ? nl * RH + 12 : 0, st.dt, 6), y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), yb = H - 10 - (hc > 1 ? hc + 8 : 0); D.card(ctx, 10, y0, W - 20, yb - y0);
      var L = 42, R = W - 22, T = y0 + 12, B = yb - 26, u = Math.min(B - T, R - L) / 10.8, A = G.A = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:0, cy:0, u:u, xl:"Re", yl:"Im"}), OX = A.X(0), OY = A.Y(0); LB.start(A);
      /* moitié gauche : là où l'arctangente se trompe */
      if (tp.value) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? "#f4c542" : M.AM, dk ? 0.09 : 0.07); ctx.fillRect(L + 1, T + 1, OX - L - 1, B - T - 2); });
      var p1 = Math.min(1, st.p), p2 = D.clamp(st.p - 1, 0, 1), zx = a * p1, zy = b * p2, X = A.X(zx), Y = A.Y(zy);
      if (st.r > 0 && !nul){ M.clip(ctx, A, function(){ ctx.save(); ctx.strokeStyle = D.rgba(M.BL, 0.45); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(OX, OY, r * u, -th, -th - 2 * PI * st.r, true); ctx.stroke(); ctx.restore(); }); for (i = 0; i < 40; i++) LB.seg(OX + r * u * Math.cos(i * PI / 20), OY - r * u * Math.sin(i * PI / 20), OX + r * u * Math.cos((i + 1) * PI / 20), OY - r * u * Math.sin((i + 1) * PI / 20), 0.5); }
      /* conjugué et opposé */
      if (tc.value && b !== 0 && st.cj > 0){ var cy = A.Y(b - 2 * b * st.cj); M.dotline(ctx, X, Y, X, cy, M.GR, 1.5); M.vec(ctx, OX, OY, X, cy, M.GR, 3, 12, 9); LB.seg(OX, OY, X, cy); LB.seg(X, Y, X, cy); M.dot(ctx, X, cy, M.GR, 6); LB.disc(X, cy, 8); }
      if (to.value && !nul){ M.vec(ctx, OX, OY, A.X(-a), A.Y(-b), M.VI, 2.6, 11, 8); LB.seg(OX, OY, A.X(-a), A.Y(-b)); M.dot(ctx, A.X(-a), A.Y(-b), M.VI, 5); LB.disc(A.X(-a), A.Y(-b), 7); }
      /* a puis b */
      var CA = "#0e7490", CB = M.VI; if (Math.abs(zx) > 0.02) D.arrow(ctx, OX, OY, X, OY, CA, 4.4, 11); if (Math.abs(zy) > 0.02) D.arrow(ctx, X, OY, X, Y, CB, 4.4, 11); LB.seg(OX, OY, X, OY, 1.2); LB.seg(X, OY, X, Y, 1.2);
      /* z */
      if (st.p >= 1.99 && !nul){ D.line(ctx, [[OX, OY], [X, Y]], M.BL, 2, st.r > 0 ? null : [5, 5]); if (st.r > 0) M.vec(ctx, OX, OY, OX + (X - OX) * st.r, OY + (Y - OY) * st.r, M.BL, 4, 14, 11); LB.seg(OX, OY, X, Y, 1.4); }
      /* angle de l'arctangente (montre −z si a < 0) puis demi-tour */
      var ra = Math.min(46, Math.max(24, r * u * 0.42)), rb = ra + 16, arc = function(r0, g0, g1){ var P = [], j; for (j = 0; j <= 14; j++) P.push([OX + r0 * Math.cos(g0 + (g1 - g0) * j / 14), OY - r0 * Math.sin(g0 + (g1 - g0) * j / 14)]); LB.line(P); return P[7]; }, mid;
      if (!nul && tp.value && gauche && b !== 0 && st.tr > 0){ var gx = OX + r * u * Math.cos(at) * st.tr, gy = OY - r * u * Math.sin(at) * st.tr; M.dotline(ctx, OX, OY, gx, gy, M.AM, 3, [7, 6]); M.hole(ctx, gx, gy, M.AM, 6); LB.seg(OX, OY, gx, gy); LB.disc(gx, gy, 9); M.arc(ctx, OX, OY, rb, 0, at * st.tr, M.AM, 3, true); mid = arc(rb, 0, at); G.at = mid; if (st.hf > 0){ M.arc(ctx, OX, OY, rb + 16, at, at + corr * PI * st.hf, M.AM, 2, true, [5, 4]); arc(rb + 16, at, at + corr * PI * st.hf); } }
      else mid = null;
      if (!nul && st.th > 0 && st.p >= 1.99 && !(st.sus && st.hf < 0.999)){ M.arc(ctx, OX, OY, ra, 0, th * st.th, M.RD, 3.6, true); var m2 = arc(ra, 0, th * st.th); G.th = m2; } else G.th = null;
      /* étiquettes */
      if (demo.on) M.dot(ctx, X, Y, M.BL, 8); else M.grabIn(ctx, A, X, Y, M.BL, st.T, "2"); if (demo.on) LB.disc(X, Y, 10); else LB.grab(X, Y, "2");
      if (st.p >= 1.99) LB.put(ctx, "z", "z", X, Y, {s:20, c:M.BL, g:nul ? 0.8 : th, r:demo.on ? 13 : 15}); if (tc.value && b !== 0 && st.cj >= 1) LB.put(ctx, "zb", "z̄", X, A.Y(-b), {s:20, c:M.GR, g:-th, r:12}); if (to.value && !nul) LB.put(ctx, "mz", "−z", A.X(-a), A.Y(-b), {s:18, c:M.VI, g:th + PI, r:11});
      if (Math.abs(zx) * u > 26) LB.put(ctx, "a", "a = " + M.n(zx, 1), (OX + X) / 2 + (G.th && Math.abs(th) < 1 && Math.abs(zx) * u < 150 ? 0.62 * ra * st.th : 0), OY, {s:15, c:CA, g:b >= 0 ? -PI / 2 : PI / 2, r:7}); if (Math.abs(zy) * u > 20) LB.put(ctx, "b", "b = " + M.n(zy, 1), X, OY + (Y - OY) * (Math.abs(zx) * u > 90 ? 0.36 : 0.5), {s:15, c:CB, g:(a >= 0) === (Math.abs(zx) * u > 90) ? PI : 0, r:8});
      if (st.r >= 1 && !nul && st.p >= 1.99) LB.put(ctx, "r", rx ? "r = " + rt : "r ≈ " + M.n(r, 2), (OX + X) / 2, (OY + Y) / 2, {s:16, c:M.BL, g:th + (Math.cos(th) >= 0 ? 1 : -1) * PI / 2, r:8});
      if (G.th && st.th >= 0.98 && Math.abs(th) > 0.12) LB.put(ctx, "th", "θ", G.th[0], G.th[1], {s:18, c:M.RD, g:th / 2, r:7});
      /* l’angle de l’arctangente porte son nom, du côté que le demi-tour ne traverse pas */ if (mid && st.tr >= 1){ if (demo.on){ var ax = OX + 0.33 * r * u, ay = OY + 0.66 * r * u; M.txt(ctx, ["arctan"], ax, ay - 8, 14.5, 80, {c:M.AM}); M.txt(ctx, ["≈ " + atD], ax, ay + 9, 14.5, 80, {c:M.AM}); LB.box(ax - 32, ay - 17, ax + 32, ay + 18); } else { var lm = r * u * 0.62, sg = at < 0 ? -1 : 1; LB.put(ctx, "at", (W < 420 ? "" : "arctan " + (EX ? "= " : "≈ ")) + atD, OX + lm * Math.cos(at), OY - lm * Math.sin(at), {s:15, c:M.AM, g:at + sg * PI / 2, r:9}); } }
      /* ---- les écritures de z, une ligne par calcul fait ---- */
      var yc = yb + 8, n, lx = 24, fx = W < 420 ? 104 : 142, fw = W - 24 - fx, fs = 16, ps = M.par(a, 1), pb = M.par(b, 1), RT = rt !== null ? {t:rt === "1" ? "" : rt, c:M.BL} : {r:[R2], c:M.BL}, un = rt === "1", th2 = nul ? "θ non défini" : null, TH = nul ? ["θ non défini"] : ["θ " + eq, {t:tD + (EX && b !== 0 ? " = " + RAD : ""), c:M.RD}], sus = demo.on && st.sus;
      var LIG = [[["algébrique"], [["z = ", {t:Z, c:M.BL}]]],
        [["r et θ"], sus ? [["r = ", {r:[ps + "² + " + pb + "²"]}, " = ", RT.r ? RT : {t:rt, c:M.BL}]] : [["r = ", {r:[ps + "² + " + pb + "²"]}, rx ? " = " : " ≈ ", {t:M.n(r, 2), c:M.BL}, ",   "].concat(TH), ["r " + (rx ? "= " : "≈ "), {t:M.n(r, 2), c:M.BL}, ",   "].concat(TH)]],
        [["trigonométrique", "trigonom."], nul ? [["z = 0"]] : [["z = ", RT, un ? "cos θ + i sin θ" : "(cos θ + i sin θ)"]]],
        [["exponentielle", "exponent."], nul ? [["z = 0"]] : sus && t0gl() ? [["z = ", RT, un ? "e^{iθ}" : "·e^{iθ}"]] : [["z = ", RT, un ? "e^{iθ}" : "·e^{iθ}", {t:"   θ " + eq + tR + " rad", c:M.RD}], ["z = ", RT, un ? "e^{iθ}" : "·e^{iθ}"]]],
        [["conjugué"], demo.on && demo.t < 25.4 ? [[{b:"z"}, " = ", {t:ZB, c:M.GR}]] : [[{b:"z"}, " = ", {t:ZB, c:M.GR}, ",  z·", {b:"z"}, " = " + R2 + " = r²"], [{b:"z"}, " = ", {t:ZB, c:M.GR}, ",  z·", {b:"z"}, " = " + R2]]]], SYM = [null, [["r = |z|,   θ = arg z"]], [["z = r(cos θ + i sin θ)"]], [["z = r·e^{iθ}"]], null];
      function t0gl(){ return demo.t > 12; }
      if (hc > 14){ D.card(ctx, 10, yc, W - 20, hc); ctx.save(); ctx.beginPath(); ctx.rect(10, yc, W - 20, hc); ctx.clip(); for (i = 0; i < nl; i++){ var y = yc + 6 + RH * (i + 0.5), act = demo.on && st.act === i; if (act) M.bande(ctx, 16, y - RH / 2 + 1, W - 32, RH - 2, M.BL); else if (i % 2 === 0) M.bande(ctx, 16, y - RH / 2 + 1, W - 32, RH - 2); ctx.save(); if (st.gl && i) ctx.globalAlpha *= 0.4; M.txt(ctx, LIG[i][0], lx, y, 14, fx - lx - 6, {a:"left", c:act ? M.BL : D.MUT}); M.FA(ctx, st.gl && i ? SYM[i] : LIG[i][1], fx, y, fs, {a:"left", mw:fw}); ctx.restore(); } ctx.restore(); }
      var vo = function(n, t){ return !demo.on || st.li >= n && !(st.sus && n === 3) ? t : "?"; }; ro.set(0, vo(2, (rx ? "" : "≈ ") + M.n(r, 3))); var v3 = function(t){ return !demo.on || st.li >= 2 && !st.sus ? t : "?"; }; ro.set(1, v3(nul ? "non défini" : (EX ? "" : "≈ ") + (EX ? M.n(deg, 0) : M.nf(deg, 1)) + "°")); ro.set(2, v3(nul ? "non défini" : EX ? RAD : "≈ " + M.nf(th, 3))); ro.set(3, vo(5, ZB)); ro.set(4, demo.on && demo.t < 25.4 ? "?" : R2); ro.set(5, M.cx(-a, -b, 1));
      note(nul ? "z = 0 : le module vaut 0 et l'argument n'est pas défini (aucune direction)." : a === 0 ? "a = 0 : b/a n'existe pas, on lit l'angle sur le dessin. z est imaginaire pur." : gauche ? "a < 0 : z et −z ont le même quotient b/a, donc la même arctangente. Elle donne la direction de −z ; un demi-tour (180°, soit π) donne celle de z." + (corr < 0 ? " Ici on retire 180° pour rester dans ]−180° ; 180°] ; ajouter 180° donne le même angle, à un tour près." : "") : "a > 0 : θ = arctan(b/a), sans correction. L'argument est défini à un tour près ; on le donne ici dans ]−180° ; 180°].", nul || gauche ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 2. multiplier = tourner et agrandir (refonte vague 7, 28/12/2026) : une figure entière est multipliée par w, d'abord l'angle, puis la longueur ; × i, puissances successives, quotient ---------- */
SFA.sim({
  id:"um-c06-multiplication-rotation", ch:"c06", titre:"Multiplier, c'est tourner et dilater", tag:"Nombres complexes",
  resume:"Une figure entière est multipliée par un nombre complexe : elle tourne de son argument et s'agrandit de son module. × i est un quart de tour, et deux quarts de tour donnent −1.",
  but:"Choisis par quel nombre w tu multiplies, ou glisse w dans le plan. Glisse aussi la figure, posée en z. Regarde les deux règles du bas : les angles s'ajoutent, les longueurs se multiplient. Essaie ensuite le quotient et les puissances successives de w.",
  aRetenir:"|z·w| = |z|·|w| et arg(z·w) = arg z + arg w ; |z/w| = |z|/|w| et arg(z/w) = arg z − arg w. Multiplier par i, c'est tourner de 90°. Moivre : |wⁿ| = |w|ⁿ et arg(wⁿ) = n·arg w.",
  piege:"Les modules se multiplient, les arguments s'ajoutent : pas l'inverse. Et un argument se donne à un tour près : 135° + 90° = 225°, c'est aussi −135°.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), PI = Math.PI, st = {T:0, hd:null, drag:null, m:1, n:1, run:false, def:null, u0:null, v:null}, G = {}, tick = M.clock(), LB = M.placer(), CIB = [[1, 3], [-3, 1], [-1, -3], [-1, 2], [3, -1]], ci = -1;
    var WP = {i:[0, 1], m:[-1, 0], j:[0, -1], u:[1, 1], d:[2, 0], h:[0.5, 0.5]};
    var md = k.seg("Opération", [["x", "z × w"], ["q", "z ÷ w"], ["p", "z × w^n".replace("^n", "<sup>n</sup>")]], "x", function(){ stop(); lance(); });
    var sw = k.select("Nombre w", [["i", "i : un quart de tour"], ["m", "−1 : un demi-tour"], ["j", "−i : un quart de tour dans l'autre sens"], ["u", "1 + i : tourner de 45° et agrandir"], ["d", "2 : agrandir sans tourner"], ["h", "0,5 + 0,5i : tourner et rétrécir"], ["l", "autre : glisse w dans le plan"]], "u", function(v){ stop(); if (WP[v]){ wa.set(WP[v][0]); wb.set(WP[v][1]); } lance(); });
    var wa = k.slider("Partie réelle de w", -3, 3, 0.5, 1, "", function(){ stop(); lib(); fini(); }), wb = k.slider("Partie imaginaire de w", -3, 3, 0.5, 1, "", function(){ stop(); lib(); fini(); });
    var sn = k.slider("Exposant n (pour w<sup>n</sup>)", 1, 8, 1, 4, "", function(){ stop(); st.def = null; md.set("p"); fini(); });
    k.button("Refaire la multiplication", function(){ stop(); lance(); }, true);
    var demo = M.demo(k, [{d:29.1, f:acte}], function(){ st.run = false; st.def = null; st.v = null; });
    k.button("Défi : vise la cible", function(){ stop(); ci = (ci + 1) % CIB.length; st.def = CIB[ci]; md.set("x"); st.z = [2, 1]; sw.set("l"); wa.set(1); wb.set(0); fini(); });
    var tt = k.toggle("Triangles semblables (0 ; 1 ; z) et (0 ; w ; z·w)", false, stop);
    var ro = k.readouts(["z", "w", "Résultat", "Module du résultat", "Argument du résultat"]), note = M.note(k);
    st.z = [2, 1];
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; fini(); } }
    /* puissances : on garde un résultat qui tient dans le plan */
    function borne(){ var w = Math.hypot(wa.value, wb.value), z = Math.hypot(st.z[0], st.z[1]); while (md.value === "p" && sn.value > 1 && Math.max(1, z) * Math.pow(w, sn.value) > 130) sn.set(sn.value - 1); }
    function fini(){ if (!demo.on) borne(); st.m = ordre(); st.run = false; } function lance(){ borne(); st.m = 0; st.run = true; st.def = null; }
    function ordre(){ return md.value === "p" ? sn.value : 1; }
    function lib(){ var f = "l"; Object.keys(WP).forEach(function(q){ if (WP[q][0] === wa.value && WP[q][1] === wb.value) f = q; }); sw.set(f); }
    function pose(z, w, op, n){ st.z = z; sw.set(w); wa.set(WP[w][0]); wb.set(WP[w][1]); md.set(op); if (n) sn.set(n); }
    /* avancement m : la partie entière compte les multiplications faites. Produit et quotient : l'angle d'abord, puis la longueur ; puissances : les deux ensemble (spirale) */
    function acte(t){ tt.set(false);
      if (t < 9.6){ pose([3, 1], "i", "p", t < 4.5 ? 1 : 2); st.m = t < 4.5 ? M.u(t, 0.3, 2.4) : 1 + M.u(t, 4.8, 6.7); st.hd = t < 2.4 ? [["Multiplier par ", {t:"i", c:M.VI}, " ?"], ["on multiplie chaque point de la figure"]] : t < 4.5 ? [["× i : ", {t:"un quart de tour", c:M.VI}], ["3 + i devient −1 + 3i"]] : t < 6.7 ? [["Encore × ", {t:"i", c:M.VI}], ["un deuxième quart de tour"]] : [["i × i = ", {t:"−1", c:M.RD}], ["deux quarts de tour, c’est un demi-tour : z devient −z", "deux quarts de tour : z devient −z"]]; }
      else if (t < 19.4){ pose([2, 1], "u", "x"); st.m = t < 10.9 ? 0 : t < 13.6 ? 0.5 * M.u(t, 10.9, 12.4) : 0.5 + 0.5 * M.u(t, 13.6, 14.9); st.hd = t < 10.9 ? [["Et par ", {t:"1 + i", c:M.VI}, " ?"], ["argument 45°, module √2"]] : t < 12.4 ? [["Les angles ", {t:"s’ajoutent", c:M.RD}], ["la figure tourne de l’argument de w : 45°", "on tourne de 45°, l’argument de w"]] : t < 13.6 ? [["Les angles ", {t:"s’ajoutent", c:M.RD}], ["26,6° + 45° ≈ 71,6°"]] :
        t < 14.9 ? [["Les longueurs ", {t:"se multiplient", c:M.RD}], ["on multiplie la distance par le module de w : √2", "on multiplie la distance par √2"]] : t < 16.4 ? [["Les longueurs ", {t:"se multiplient", c:M.RD}], ["√5 × √2 = √10 : la figure s’agrandit aussi", "√5 × √2 = √10"]] : [["(2 + i)(1 + i) = ", {t:"1 + 3i", c:M.RD}], ["le calcul et le dessin disent la même chose"]]; }
      else { pose([1, 0], "u", "p", 4); st.m = M.u(t, 19.9, 21.1) + M.u(t, 21.5, 22.7) + M.u(t, 23.1, 24.3) + M.u(t, 24.7, 25.9); var e = [["1 + i", "module √2, argument 45°"], ["2i", "module 2, argument 90°"], ["−2 + 2i", "module 2√2, argument 135°"], ["−4", "module 4, argument 180°"]], q = Math.floor(st.m + 1e-6);
        st.hd = !q ? [["Et ", {t:"(1 + i)", c:M.VI}, {t:"^{4}", c:M.VI}, " ?"], ["on part de 1 : + 45° et × √2 à chaque pas"]] : [[{t:"(1 + i)", c:M.VI}, {t:"^{" + q + "}", c:M.VI}, " = ", {t:e[q - 1][0], c:M.RD}], [e[q - 1][1]]]; } }
    function inter(q){ var a = Math.floor(q), f = q - a; if (md.value === "p"){ f = D.ease(f); return {t:a + f, r:a + f}; } return {t:a + D.ease(Math.min(1, f * 2)), r:a + D.ease(Math.max(0, f * 2 - 1))}; }
    c.ptr(function(t, p){ var A = G.A; if (!A) return; if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t !== "drag") return; var x = D.clamp(Math.round(A.ix(p.x) * 2) / 2, -4, 4), y = D.clamp(Math.round(A.iy(p.y) * 2) / 2, -4, 4); x += 0; y += 0; if (st.drag === "z") st.z = [x, y]; else { wa.set(D.clamp(x, -3, 3)); wb.set(D.clamp(y, -3, 3)); lib(); } fini(); k.redraw(); return; }
      var L = [["w", G.w], ["z", G.z]].filter(function(z){ return z[1]; }).map(function(z){ return [z[0], Math.hypot(z[1][0] - p.x, z[1][1] - p.y)]; }).sort(function(u, v){ return u[1] - v[1]; }), hit = L.length && L[0][1] < 32 ? L[0][0] : null; if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; if (hit === "z") st.def = null; } });
    /* la figure : un avion en papier vu de dessus, dessiné autour de z ; coordonnées complexes */
    var AV = [[0, 1.05], [-0.72, -0.8], [0, -0.42], [0.72, -0.8]];
    function rac(q){ var v = Math.sqrt(q); return M.ex(v, 2) ? M.n(v, 2) : "√" + M.n(q, 4); } function ang(v){ return M.ex(v, 1) ? M.n(v, 1) + "°" : M.nf(v, 1) + "°"; }
    function wr(g){ while (g > 180 + 1e-9) g -= 360; while (g <= -180 + 1e-9) g += 360; return g; }
    function render(ctx, W){
      var z = st.z, w = [wa.value + 0, wb.value + 0], op = md.value, N = ordre(), rz2 = z[0] * z[0] + z[1] * z[1], rw2 = w[0] * w[0] + w[1] * w[1], rz = Math.sqrt(rz2), rw = Math.sqrt(rw2), sens = op === "q" ? -1 : 1, nul = rw2 < 1e-9, nz = rz2 < 1e-9, bad = nul && op === "q", tz = Math.atan2(z[1], z[0]), tw = nul ? 0 : Math.atan2(w[1], w[0]), dk = D.dk(ctx), hd = st.hd, i, j, m = Math.min(st.m, N), done = m >= N - 1e-6, h0 = inter(m), doneT = h0.t >= N - 1e-6, doneR = h0.r >= N - 1e-6;
      /* résultat exact, par produits successifs */
      var R = [z[0], z[1]]; for (i = 0; i < N && !bad; i++) R = op === "q" ? [(R[0] * w[0] + R[1] * w[1]) / rw2, (R[1] * w[0] - R[0] * w[1]) / rw2] : [R[0] * w[0] - R[1] * w[1], R[0] * w[1] + R[1] * w[0]];
      var dW = tw * 180 / PI, dZ = tz * 180 / PI, som = dZ + sens * N * dW, prin = wr(som), Zs = M.cx(z[0], z[1], 1), Ws = M.cx(w[0], w[1], 1), eR = M.ex(R[0], 2) && M.ex(R[1], 2), Rs = M.cx(R[0], R[1], 2), nom = op === "x" || op === "p" && N === 1 ? "z·w" : op === "q" ? "z/w" : "z·w^{" + N + "}", pr = function(s){ return /[+−]/.test(s.slice(1)) || s.charAt(0) === "−" ? "(" + s + ")" : s; };
      var cb = st.def, ok = cb && Math.hypot(R[0] - cb[0], R[1] - cb[1]) < 0.02;
      if (!hd){ if (bad) hd = [["On ne divise pas par 0"], ["éloigne w de l’origine"], {t:"w = 0", c:M.RD}];
        else if (cb) hd = ok ? [[{t:"Réussi : w = ", c:M.GR}, {t:Ws, c:M.VI}], ["module √" + M.n(cb[0] * cb[0] + cb[1] * cb[1], 2) + " ÷ " + rac(rz2) + ", argument " + ang(wr(prin)) + " − " + ang(dZ), "|w| = √" + M.n(cb[0] * cb[0] + cb[1] * cb[1], 2) + " ÷ " + rac(rz2)], {t:"z·w = " + Rs, c:M.GR}] : [["Défi : z·w sur la cible"], ["glisse w : quelle rotation, quel agrandissement ?", "glisse w : quelle rotation, quel module ?"], {t:"z·w = " + Rs, c:M.RD}];
        else if (!done) hd = [[pr(Zs) + (op === "q" ? " ÷ " : " × "), {t:pr(Ws), c:M.VI}, op === "p" && N > 1 ? {t:"^{" + N + "}", c:M.VI} : "", " = ?"], [nz ? "z = 0 : il n’y a rien à tourner" : op === "p" ? "à chaque pas : tourner et changer de longueur" : m % 1 < 0.5 ? "on ajoute les angles : la figure tourne" : Math.abs(rw2 - 1) < 1e-9 ? "|w| = 1 : la longueur ne change pas" : "on multiplie les longueurs : la figure change de taille", "angle, puis longueur"]];
        else hd = [[pr(Zs) + (op === "q" ? " ÷ " : " × "), {t:pr(Ws), c:M.VI}, op === "p" && N > 1 ? {t:"^{" + N + "}", c:M.VI} : "", eR ? " = " : " ≈ ", {t:Rs, c:M.RD}], [nul ? "w = 0 : tout tombe sur 0, et 0 n’a pas d’argument" : nz ? "0 reste 0, et 0 n’a pas d’argument" : (Math.abs(dW) < 1e-9 ? "pas de rotation" : "tourne de " + ang(sens * N * dW)) + (Math.abs(rw2 - 1) < 1e-9 ? ", même taille" : ", longueurs " + (op === "q" ? "÷ " : "× ") + rac(rw2) + (op === "p" && N > 1 ? " à chaque pas" : ""))]]; }
      if (hd && hd[0]) hd[0] = hd[0].filter(function(q){ return q !== ""; });
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), yb = 452; D.card(ctx, 10, y0, W - 20, yb - y0);
      function pos(q){ var h = inter(q), g = tz + sens * h.t * tw, l = rz * Math.pow(nul ? 1e-9 : rw, sens * h.r); return {g:g, l:l, x:l * Math.cos(g), y:l * Math.sin(g), f:sens * h.t * tw, s:Math.pow(nul ? 1e-9 : rw, sens * h.r)}; }
      /* vue : tout le trajet de la figure, w et le cercle unité, au plus grand possible */
      var L = Math.max(rz, rz * Math.pow(rw, sens * N) || 0) > 60 ? 54 : 46, Rg = W - 22, T = y0 + 12, B = yb - 26, t0 = D.clamp(rz * 0.3, 0.28, 0.85), bx = [-1.15, -1.15, 1.15, 1.15]; function dans(x, y, e){ bx = [Math.min(bx[0], x - e), Math.min(bx[1], y - e), Math.max(bx[2], x + e), Math.max(bx[3], y + e)]; }
      dans(w[0], w[1], 0.4); dans(z[0], z[1], t0 * 1.25); if (cb) CIB.forEach(function(q){ dans(q[0], q[1], 0.5); }); var NV = demo.on && op === "p" ? Math.min(N, m + 1.25) : N; if (!bad) for (i = 0; i <= 24 * NV; i++){ var Pq = pos(i / 24); dans(Pq.x, Pq.y, t0 * 1.25 * Pq.s); }
      var v = M.vue(st, {cx:(bx[0] + bx[2]) / 2, cy:(bx[1] + bx[3]) / 2, u:D.clamp(Math.min((B - T) / (bx[3] - bx[1]), (Rg - L) / (bx[2] - bx[0])), 0.02, 75)}, st.dt, !!st.drag), A = G.A = M.plane(ctx, {L:L, R:Rg, T:T, B:B, cx:v.cx, cy:v.cy, u:v.u, xl:"Re", yl:"Im"}), OX = A.X(0), OY = A.Y(0), u = v.u; LB.start(A);
      function avion(q, al, col){ var P = pos(q), cg = Math.cos(P.f), sg = Math.sin(P.f), Q = AV.map(function(a){ var x = z[0] + a[0] * t0, y = z[1] + a[1] * t0; return [A.X(P.s * (x * cg - y * sg)), A.Y(P.s * (x * sg + y * cg))]; }); ctx.save(); ctx.globalAlpha *= al; M.poly(ctx, [Q[0], Q[1], Q[2]], D.dk(ctx) ? D.rgba(D.nhex(col), 0.55) : D.shade(col, 0.42)); M.poly(ctx, [Q[0], Q[2], Q[3]], col); M.poly(ctx, Q, null, col, 1.6); ctx.restore(); LB.line(Q.concat([Q[0]]), 0.9); return [A.X(P.x), A.Y(P.y)]; }
      M.clip(ctx, A, function(){ M.ring(ctx, OX, OY, u, dk ? "#8a97aa" : "#9aa5b3", 1.4, [4, 4]); });
      if (!bad){
        /* chemin suivi par z : arc de cercle, puis rayon */
        var pts = [], q; for (i = 0; i <= 60 * Math.max(1, Math.ceil(m)); i++){ q = m * i / (60 * Math.max(1, Math.ceil(m))); var h = pos(q); pts.push([A.X(h.x), A.Y(h.y)]); } if (m > 0.01) M.clip(ctx, A, function(){ D.line(ctx, pts, M.VI, 2, [6, 5]); }); for (i = 3; i < pts.length; i += 3) LB.seg(pts[i - 3][0], pts[i - 3][1], pts[i][0], pts[i][1], 0.8);
        /* triangles semblables */
        if (tt.value && done && op === "x"){ M.clip(ctx, A, function(){ M.poly(ctx, [[OX, OY], [A.X(1), OY], [A.X(z[0]), A.Y(z[1])]], D.rgba(dk ? "#6aa8ff" : M.BL, 0.16), M.BL, 1.6); M.poly(ctx, [[OX, OY], [A.X(w[0]), A.Y(w[1])], [A.X(R[0]), A.Y(R[1])]], D.rgba(dk ? "#ff7a7a" : M.RD, 0.14), M.RD, 1.6); }); }
        M.clip(ctx, A, function(){ if (m > 0.02) avion(0, 0.45, M.BL); for (i = 1; i < m - 0.02; i++) avion(i, 0.4, M.VI); avion(m, 1, m > 0.02 ? M.RD : M.BL); });
        var Z0 = [A.X(z[0]), A.Y(z[1])], Pm = pos(m), Z1 = [A.X(Pm.x), A.Y(Pm.y)]; D.line(ctx, [[OX, OY], Z0], M.BL, 2.4, m > 0.02 ? [7, 5] : null); LB.seg(OX, OY, Z0[0], Z0[1]); if (m > 0.02){ M.clip(ctx, A, function(){ D.line(ctx, [[OX, OY], Z1], M.RD, 3); }); LB.seg(OX, OY, Z1[0], Z1[1]); }
        /* angles : le secteur de z, puis celui de w posé dessus (un par multiplication) */
        var ra = Math.min(58, Math.max(30, rz * u * 0.42)), gt = pos(m).g, ar1 = function(g0, g1, col, al, r1){ if (Math.abs(g1 - g0) < 0.02) return; if (Math.abs(g1 - g0) > 2 * PI) g1 = g0 + 2 * PI * (g1 > g0 ? 1 : -1); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(col) : col, al); ctx.beginPath(); ctx.moveTo(OX, OY); ctx.arc(OX, OY, r1, -g0, -g1, g1 > g0); ctx.closePath(); ctx.fill(); }); M.arc(ctx, OX, OY, r1, g0, g1, col, 3, true); };
        if (!nz && !nul) M.clip(ctx, A, function(){ ar1(0, tz, M.BL, dk ? 0.42 : 0.26, ra); for (i = 0; i < Math.ceil(m - 1e-6); i++){ var g0 = tz + sens * i * tw, g1 = i + 1 <= h0.t ? tz + sens * (i + 1) * tw : gt; ar1(g0, g1, M.VI, dk ? 0.4 : 0.24, ra + (Math.abs(g1 - tz) > 2 * PI ? 7 : 0)); D.line(ctx, [[OX, OY], [OX + ra * Math.cos(g0), OY - ra * Math.sin(g0)]], M.VI, 1.2); } });
        for (i = 0; i < 12; i++){ var gg = function(q){ return (gt - 0) * q / 12; }; LB.seg(OX + ra * Math.cos(gg(i)), OY - ra * Math.sin(gg(i)), OX + ra * Math.cos(gg(i + 1)), OY - ra * Math.sin(gg(i + 1)), 0.8); }
      }
      /* w et 1 */
      var XW = A.X(w[0]), YW = A.Y(w[1]); var vw = M.dans(A, XW, YW); if (!nul) M.clip(ctx, A, function(){ M.vec(ctx, OX, OY, XW, YW, M.VI, 3.4, 12, demo.on ? 8 : 10); }); LB.seg(OX, OY, XW, YW); G.z = bad ? null : [A.X(z[0]), A.Y(z[1])]; G.w = [XW, YW];
      if (demo.on && vw) M.dot(ctx, XW, YW, M.VI, 6); else if (demo.on) vw = false; else { M.grabIn(ctx, A, XW, YW, M.VI, st.T, ""); if (!bad) M.grabIn(ctx, A, G.z[0], G.z[1], M.BL, st.T + 1, ""); } LB.disc(XW, YW, 9);
      if (Math.hypot(w[0] - 1, w[1]) > 0.3 && Math.hypot(z[0] - 1, z[1]) > 0.3 && M.dans(A, A.X(1), OY)){ M.dot(ctx, A.X(1), OY, D.MUT, 4); LB.disc(A.X(1), OY, 6); LB.put(ctx, "un", "1", A.X(1), OY, {s:14, c:D.MUT, g:-PI / 4, r:7}); }
      if (cb){ var sx = A.X(cb[0]), sy = A.Y(cb[1]); M.ring(ctx, sx, sy, 15, ok ? M.GR : M.AM, 2.8, ok ? null : [6, 4]); M.dot(ctx, sx, sy, ok ? M.GR : M.AM, 3); LB.disc(sx, sy, 16); }
      if (!bad){ var rf = Math.max(12, t0 * u * 0.95); if (!(m > 0.02 && Math.hypot(Pm.x - z[0], Pm.y - z[1]) * u < 26)) LB.put(ctx, "z", "z", Z0[0], Z0[1], {s:18, c:M.BL, g:-0.5, r:Math.min(rf, 34)}); if (m > 0.02 && Z1[0] > L && Z1[0] < Rg && Z1[1] > T && Z1[1] < B){ if (Math.abs(R[0]) + Math.abs(R[1]) > 1e-9 && done) LB.put(ctx, "r", nom, Z1[0], Z1[1], {s:18, c:M.RD, g:Pm.g, r:Math.min(rf * Math.max(0.6, Pm.s), 60)}); } }
      LB.put(ctx, "w", "w", XW, YW, {s:18, c:M.VI, g:tw, r:demo.on ? 10 : 17});
      /* ---- deux règles : angles bout à bout, longueurs multipliées ---- */
      var yc = yb + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var gx = 26, gr = W - 26, y1 = yc + 20, y2 = yc + 92;
      var hp = inter(m), aj = sens * hp.t * dW, F = op === "p" && N > 1;
      if (bad){ M.txt(ctx, ["w = 0 n’a pas d’argument et son module vaut 0 : le quotient n’existe pas", "w = 0 : le quotient n’existe pas"], W / 2, yc + hc / 2, 15, W - 60, {c:M.RD}); }
      else if (nul || nz) M.txt(ctx, [(nul ? "w" : "z") + " = 0 : le résultat vaut 0, et 0 n’a pas d’argument", "0 n’a pas d’argument"], W / 2, yc + hc / 2, 15.5, W - 60, {c:D.MUT});
      else { var fA = ["angles : ", {t:ang(dZ), c:M.BL}, F ? " + " + N + " × " : sens > 0 ? " + " : " − ", {t:dW < 0 ? "(" + ang(dW) + ")" : ang(dW), c:M.VI}], sA = [M.ex(som, 1) && M.ex(dZ, 1) && M.ex(dW, 1) ? " = " : " ≈ ", {t:ang(som), c:M.RD}], sB = Math.abs(prin - som) > 1e-6 ? [", soit ", {t:ang(prin), c:M.RD}] : [];
        M.FA(ctx, doneT ? [fA.concat(sA, sB), fA.concat(sA), fA.slice(1).concat(sA)] : [fA], gx, y1, 16, {a:"left", mw:gr - gx});
        /* règle des angles */
        var lo = Math.min(-180, som, 0), hi = Math.max(180, som, 0); lo = -Math.ceil(-lo / 90 - 1e-9) * 90; hi = Math.ceil(hi / 90 - 1e-9) * 90; var pas = (hi - lo) / 90 > (W < 420 ? 6 : 9) ? 180 : 90; if (hi - lo > 1300) pas = 360; if (hi - lo > 2600) pas = 720; var X = function(g){ return gx + 8 + (g - lo) / (hi - lo) * (gr - gx - 16); }, yr = y1 + 38; D.line(ctx, [[gx, yr], [gr, yr]], dk ? "#8a97aa" : "#9aa5b3", 1.6);
        for (i = Math.ceil(lo / pas) * pas; i <= hi; i += pas){ D.line(ctx, [[X(i), yr - 4], [X(i), yr + 4]], dk ? "#8a97aa" : "#9aa5b3", 1.6); D.T(ctx, (i < 0 ? "−" : "") + Math.abs(i) + "°", X(i), yr + 14, {s:12.5, w:600, c:D.MUT}); }
        if (Math.abs(dZ) > 0.5) D.arrow(ctx, X(0), yr - 7, X(dZ), yr - 7, M.BL, 5, 11); else M.dot(ctx, X(0), yr - 7, M.BL, 4); var pas1 = sens * dW; for (i = 0; i < N && Math.abs(dW) > 0.5; i++){ var f0 = Math.min(1, Math.max(0, hp.t - i)); if (f0 > 0.01) D.arrow(ctx, X(dZ + i * pas1), yr - 14, X(dZ + (i + f0) * pas1), yr - 14, M.VI, 5, 11); } if (doneT) M.dot(ctx, X(som), yr, M.RD, 6);
        /* longueurs */
        var pm = Math.pow(rw2, N), re2 = op === "q" ? rz2 / rw2 : rz2 * pm, le = Math.sqrt(re2), fL = ["longueurs : ", {t:rac(rz2), c:M.BL}, op === "q" ? " ÷ " : " × ", {t:rac(rw2) , c:M.VI}, F ? {t:"^{" + N + "}", c:M.VI} : ""].filter(function(q){ return q !== ""; }), eL = M.ex(re2, 4) ? [" = ", {t:rac(re2), c:M.RD}] : [" ≈ ", {t:M.n(le, 2), c:M.RD}], eL2 = M.ex(re2, 4) && rac(re2).charAt(0) === "√" ? [" ≈ " + M.n(le, 2)] : []; if (demo.on) eL2 = [];
        if (F && rac(rw2).charAt(0) === "√") fL[3] = {t:"(" + rac(rw2) + ")", c:M.VI}; M.FA(ctx, doneR ? [fL.concat(eL, eL2), fL.concat(eL), fL.slice(1).concat(eL)] : [fL], gx, y2, 16, {a:"left", mw:gr - gx});
        var mx = Math.max(rz, le, 1e-6), bw = gr - gx, yl = y2 + 16, cu = pos(m).l; M.bande(ctx, gx, yl, bw, 10); M.bande(ctx, gx, yl + 13, bw, 10); D.raw(ctx, function(){ var cB = dk ? D.nhex(M.BL) : M.BL, cR = dk ? D.nhex(M.RD) : M.RD; D.rr(ctx, gx, yl, Math.max(2, bw * rz / mx), 10, 5); ctx.fillStyle = cB; ctx.fill(); if (m > 0.02){ D.rr(ctx, gx, yl + 13, Math.max(2, bw * Math.min(1, cu / mx)), 10, 5); ctx.fillStyle = cR; ctx.fill(); } }); }
      ro.set(0, Zs); ro.set(1, Ws); ro.set(2, bad ? "—" : !done ? "?" : (eR ? "" : "≈ ") + Rs); ro.set(3, bad ? "—" : !done ? "?" : (M.ex(Math.sqrt(R[0] * R[0] + R[1] * R[1]), 3) ? "" : "≈ ") + M.n(Math.hypot(R[0], R[1]), 3)); ro.set(4, !done && !bad ? "?" : bad || Math.hypot(R[0], R[1]) < 1e-9 ? "0 n’a pas d’argument" : (M.ex(prin, 1) ? "" : "≈ ") + ang(prin));
      note(bad ? "On ne divise pas par 0." : nul || nz ? (nul ? "w" : "z") + " = 0 : le résultat vaut 0, et 0 n'a pas d'argument." : done && Math.abs(prin - som) > 1e-6 ? "La somme des angles vaut " + (M.ex(som, 1) ? "" : "environ ") + ang(som) + ". À un tour près (360°), c'est " + (M.ex(prin, 1) ? "" : "environ ") + ang(prin) + ", l'argument choisi dans ]−180° ; 180°]." : op === "p" ? "Moivre : à chaque multiplication par w, on ajoute " + (M.ex(dW, 1) ? "" : "environ ") + ang(dW) + " et on multiplie la longueur par " + (M.ex(rw, 2) ? "" : "√" + M.n(rw2, 2) + " ≈ ") + M.n(rw, 2) + "." : "Chaque point de la figure est multiplié par " + (op === "q" ? "1/w" : "w") + " : la figure garde sa forme, elle tourne et change de taille.", bad || nul ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ st.m += dt / 1.9; if (st.m >= ordre()){ st.m = ordre(); st.run = false; } } paint(); }).play();
  }
});
})();

/* ---------- 3. racines n-ièmes ---------- */
/* <v8 um-c06-racines-nieme> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : un seul plan complexe ; on multiplie par une racine, n fois de suite : toutes les spirales arrivent sur w ; les n départs forment un polygone régulier */
var PI2 = Math.PI * 2, NOM = {2: "deux points opposés", 3: "un triangle équilatéral", 4: "un carré", 5: "un pentagone régulier", 6: "un hexagone régulier", 7: "un heptagone régulier", 8: "un octogone régulier", 9: "un ennéagone régulier", 10: "un décagone régulier", 11: "un hendécagone régulier", 12: "un dodécagone régulier"};
SFA.sim({
  id: "um-c06-racines-nieme", ch: "c06", tag: "Nombres complexes",
  titre: "Les racines n-ièmes : un polygone régulier",
  resume: "Cinq nombres différents, une seule puissance cinquième : chaque spirale arrive sur w, et les cinq départs forment un pentagone régulier.",
  but: "On cherche tous les z tels que zⁿ = w. Clique une racine : on la multiplie par elle-même, son angle s'ajoute à chaque fois, et on arrive sur w. Glisse w, ou glisse une racine : les n racines tournent ensemble, en polygone régulier.",
  aRetenir: "zₖ = r<sup>1/n</sup>·e<sup>i(φ + 2kπ)/n</sup>, k = 0, 1, …, n − 1 : n racines de même module, espacées de 360°/n. Leur somme est nulle (n ≥ 2) et leur produit vaut (−1)<sup>n+1</sup>·w.",
  piege: "Il y a exactement n racines n-ièmes (pour w ≠ 0), pas une seule. Pour w réel positif, la racine réelle positive n'est que l'une d'elles.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27, DEG = Math.PI / 180;
    var st = {n: 5, r: 2, ph: 60, k: 0, s: 5, poly: 1, faits: null, prev: null, tour: false, spin: false, drag: null, vu: false, al: 1, U: 2, T: 0, wake: 6};
    var sn = k.slider("n", 2, 12, 1, 5, "", function(v){ stop(); st.n = v; if (st.k > v - 1) st.k = v - 1; st.s = v; sync(); });
    var sr = k.slider("Module de w : r", 0.2, 8, 0.1, 2, "", function(v){ stop(); st.r = v; st.s = st.n; }), sp = k.slider("Argument de w : φ", -180, 180, 1, 60, "°", function(v){ stop(); st.spin = false; st.ph = v; st.s = st.n; });
    var sk = k.slider("Racine mise en évidence : k", 0, 11, 1, 0, "", function(v){ stop(); joue(Math.min(v, st.n - 1)); });
    var tg = k.toggle("Montrer les puissances de zₖ, de 1 jusqu'à w", true, function(){ stop(tg.value); st.s = st.n; });
    k.button("▶ Faire tourner w", function(){ var z = st.spin; stop(); st.spin = !z; st.s = st.n; }, true);
    var demo = D.demo(k, function(){ st.spin = false; drive(0); });
    var ro = k.readouts(["Module des racines", "Écart angulaire", "zₖ choisi", "(zₖ)ⁿ calculé", "Somme des racines"]), nt = D.note(k);
    function wr(a){ a = a % 360; if (a > 180) a -= 360; if (a <= -180) a += 360; return a; }
    function sync(){ var p = Math.round(wr(st.ph)); if (sn.value !== st.n) sn.set(st.n); if (sr.value !== st.r) sr.set(st.r); if (sp.value !== p && !(p === 180 && sp.value === -180)) sp.set(p); if (sk.value !== st.k) sk.set(st.k); }
    function stop(t){ if (demo.on){ var a = demo.t < 9.3 || t === true; st.ph = Math.round(wr(st.ph)); st.k = Math.min(Math.max(0, st.k), st.n - 1); st.s = st.n; tg.set(a); sync(); } demo.stop(); st.poly = 1; st.al = 1; st.faits = null; st.prev = null; st.tour = false; }
    function joue(i){ st.k = i; st.s = 0; st.spin = false; st.vu = true; tg.set(true); sync(); }
    /* ---- démo : tout l'état se déduit du temps t ; [racine, début, fin] pour chaque suite de puissances ---- */
    var PU = [[0, 1.5, 3.3], [1, 4.5, 6.6], [2, 7.4, 8.3], [3, 8.3, 9.2], [4, 9.2, 10.1]], NS = [[19.6, 3], [21.4, 6], [23.2, 12]];
    function drive(t){ var i, e = null; st.n = 5; st.r = 2; st.ph = 60; st.U = 2; st.tour = t >= 14 && t < 19.6; st.al = 1;
      PU.forEach(function(z){ if (t >= z[1]) e = z; }); st.k = e && t < 10.5 ? e[0] : 0; st.s = e ? 5 * D.ease(D.u(t, e[1] + 0.15, e[2])) : 0;
      st.faits = PU.map(function(z){ return t >= z[2] ? 1 : t >= z[1] ? 0.5 : 0; }); st.prev = t < 10.5 ? PU.filter(function(z){ return t >= z[2]; }).map(function(z){ return z[0]; }) : null;
      st.poly = D.ease(D.u(t, 10.3, 11.4)); if (st.tour) st.ph = 60 + 360 * D.ease(D.u(t, 14.6, 18.4)); NS.forEach(function(z){ if (t >= z[0]){ st.n = z[1]; st.al = D.u(t, z[0], z[0] + 0.5); st.faits = null; } }); var q = t >= 1.5 && t < 10.5; if (tg.value !== q) tg.set(q); sync(); }
    function titre(t){ return D.titre(t, [[0, "z^{5} = w : combien de solutions ?", ["w est donné ; on cherche tous les z"]],
        [1.5, [["Essayons z_{0}, à 12°", D.VI]], ["on multiplie par z_{0}, cinq fois : 12° de plus à chaque fois", "cinq fois × z_{0} : 12° de plus à chaque fois"]],
        [3.2, [["z_{0}^{5} = w : z_{0} est solution", D.GREEN]], ["5 × 12° = 60°, l'angle de w ; et 1,149^{5} ≈ 2", "5 × 12° = 60° ; 1,149^{5} ≈ 2"]],
        [4.5, [["Et z_{1}, 72° plus loin ?", D.VI]], ["84° de plus à chaque fois : on fait plus d'un tour", "84° de plus à chaque fois"]],
        [6.5, [["z_{1}^{5} = w, elle aussi", D.GREEN]], ["5 × 84° = 420° = 1 tour + 60° : même point", "420° = 1 tour + 60° : même point"]],
        [7.9, [["z_{2}, z_{3}, z_{4} : pareil", D.VI]], ["2, 3, puis 4 tours de plus, et on arrive sur w", "2, 3, 4 tours de plus : encore w"]],
        [10.3, [["5 solutions : un pentagone", D.BLUE]], ["une tous les 360° / 5 = 72°, à la même distance de O", "une tous les 360° / 5 = 72°"]],
        [14, "Et si w fait un tour ?", ["chaque racine tourne cinq fois moins vite que w", "les racines tournent 5 fois moins vite"]],
        [18.3, [["Chaque racine avance d'un cran", D.BLUE]], ["z_{0} a pris la place de z_{1} : 360° / 5 = 72°", "360° / 5 = 72° : z_{0} est à la place de z_{1}"]],
        [19.6, [["z^{3} = w : un triangle", D.BLUE]], ["3 racines, une tous les 120°"]], [21.4, [["z^{6} = w : un hexagone", D.BLUE]], ["6 racines, une tous les 60°"]], [23.2, [["z^{n} = w : toujours n racines", D.BLUE]], ["ici n = 12 : une tous les 360° / 12 = 30°", "n = 12 : une tous les 30°"]]]); }
    /* ---- gestes : w, racines ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i = -1, bd = 20; if (!G.s) return; if (type !== "move") st.wake = 6;
      if (type === "move" || type === "down"){ G.z.forEach(function(z, j){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < bd){ bd = d; i = j; } }); if (Math.hypot(p.x - G.w[0], p.y - G.w[1]) < Math.min(24, bd + 2)) i = "w"; }
      if (type === "move"){ c.cv.style.cursor = i === -1 ? "default" : i === "w" ? "grab" : "pointer"; return; }
      if (type === "down"){ if (i === -1) return; stop(i !== "w" ? true : undefined); st.spin = false; st.drag = {q: i, p: p, go: i === "w"}; if (i === "w"){ st.vu = true; st.s = st.n; } k.redraw(); return; }
      if (!st.drag) return; var m = st.drag;
      if (type === "up"){ st.drag = null; if (!m.go) joue(m.q); k.redraw(); return; }
      if (!m.go && Math.hypot(p.x - m.p.x, p.y - m.p.y) > 5){ m.go = true; st.vu = true; } if (!m.go) return;
      var x = (p.x - G.cx) / G.s, y = (G.cy - p.y) / G.s, R = Math.hypot(x, y), a = Math.atan2(y, x) / DEG;
      if (m.q === "w"){ st.r = D.clamp(Math.round(R * 10) / 10, 0.2, 8); st.ph = Math.round(a); if (st.ph === -180) st.ph = 180; }
      else { st.r = D.clamp(Math.round(Math.pow(R, st.n) * 10) / 10, 0.2, 8); st.ph = wr(Math.round(st.n * a)); var kk = Math.round((st.n * a - st.ph) / 360); st.k = ((kk % st.n) + st.n) % st.n; }
      st.s = st.n; sync(); k.redraw(); });
    /* ---- perle en volume ---- */
    function perle(ctx, x, y, r, col, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, cn); ctx.restore(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.15, [[0, D.shade(cn, 0.62)], [0.45, cn], [1, D.shade(cn, -0.26)]])); }); ctx.restore(); }
    function dg(v){ var w = Math.abs(v - Math.round(v)) < 1e-6 ? 0 : 1; return D.nz(v, w) + "°"; }
    function eg(v){ return Math.abs(v - +v.toFixed(1)) < 1e-6 ? " = " : " ≈ "; }
    function cs(a, b){ var q = function(v){ return D.nz(Math.abs(v), 3); }; if (Math.abs(a) < 5e-10) a = 0; if (Math.abs(b) < 5e-10) b = 0; var ex = Math.abs(a - +a.toFixed(3)) < 1e-9 && Math.abs(b - +b.toFixed(3)) < 1e-9, t = !b ? (a < 0 ? "−" : "") + q(a) : (a ? (a < 0 ? "−" : "") + q(a) + (b < 0 ? " − " : " + ") : b < 0 ? "−" : "") + (q(b) === "1" ? "" : q(b)) + "i"; return (ex ? "" : "≈ ") + t; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n = st.n, r = st.r, rho = Math.pow(r, 1 / n), kk = Math.min(st.k, n - 1), pui = tg.value && !(on && t < 1.5), i, j;
      var ps = on ? st.ph : wr(st.ph), a0 = ps / n, pas = 360 / n, ak = a0 + kk * pas, tot = ps + 360 * kk, fin = st.s >= n - 1e-6;
      function tours(){ var f = Math.round(ps), q = f === 0 ? "" : (f < 0 ? " − " : " + ") + Math.abs(f) + "°"; return kk === 0 ? "c'est l'angle de w" : "= " + kk + (kk > 1 ? " tours" : " tour") + q + " : même point que w"; }
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (pui && !fin) D.head(ctx, W, [["× z_{" + kk + "}, encore et encore", D.VI]], ["+ " + dg(ak) + " à chaque fois, et le module × " + D.nz(rho, 3), dg(ak) + " de plus à chaque fois"]);
      else if (pui) D.head(ctx, W, [["z_{" + kk + "}^{" + n + "} = w", D.VI]], [n + " × " + dg(ak) + eg(ak) + dg(tot) + (kk ? " " + tours() : " : " + tours()), n + " × " + dg(ak) + eg(ak) + dg(tot) + (kk ? " = " + kk + (kk > 1 ? " tours " : " tour ") + (Math.round(ps) ? (ps < 0 ? "− " : "+ ") + Math.abs(Math.round(ps)) + "°" : "") : " : angle de w")]);
      else D.head(ctx, W, [[n + " racines : " + NOM[n].replace(/ régulier$/, ""), D.BLUE]], ["une tous les 360° / " + n + eg(pas) + dg(pas) + " ; |z_{k}| " + (Math.abs(rho - +rho.toFixed(3)) < 1e-9 ? "= " : "≈ ") + D.nz(rho, 3), "une tous les 360° / " + n + eg(pas) + dg(pas)]);
      /* ---- plan complexe : cadran gradué ---- */
      var y0 = 90, hp = Math.min(412, W + 38), cx = W / 2, cy = y0 + hp / 2, Rp = Math.min((W - 20) / 2 - 7, hp / 2 - 7), s = (Rp - 21) / st.U, X = function(z){ return cx + z * s; }, Y = function(z){ return cy - z * s; };
      G.s = s; G.cx = cx; G.cy = cy; D.card(ctx, 10, y0, W - 20, hp); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hp - 2, 12); ctx.clip();
      function P(mo, de){ return [X(mo * Math.cos(de * DEG)), Y(mo * Math.sin(de * DEG))]; }
      D.raw(ctx, function(){ D.disc(ctx, cx, cy, Rp, D.rad(ctx, cx - Rp * 0.25, cy - Rp * 0.3, 0, Rp * 1.35, dk ? [[0, "#22365a"], [1, "#152238"]] : [[0, "#ffffff"], [0.55, "#f4f8fd"], [1, "#dfe9f5"]])); ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "#b9c8db"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, Rp, 0, PI2); ctx.stroke();
        ctx.strokeStyle = dk ? "rgba(150,180,230,.45)" : "#8fa3bd"; for (i = 0; i < 72; i++){ var a = i * 5 * DEG, l = i % 6 ? 4 : 9; ctx.lineWidth = i % 6 ? 1 : 1.8; ctx.beginPath(); ctx.moveTo(cx + Rp * Math.cos(a), cy - Rp * Math.sin(a)); ctx.lineTo(cx + (Rp - l) * Math.cos(a), cy - (Rp - l) * Math.sin(a)); ctx.stroke(); }
        ctx.strokeStyle = dk ? "rgba(150,180,230,.5)" : "#9aabc0"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx - Rp + 11, cy); ctx.lineTo(cx + Rp - 11, cy); ctx.moveTo(cx, cy - Rp + 11); ctx.lineTo(cx, cy + Rp - 11); ctx.stroke(); });
      D.T(ctx, "Re", cx + Rp - 11.5, cy + (pui && s > Rp - 60 && ak >= 0 ? -12 : 13), {s: 13, w: 800, c: D.MUT, halo: true}); D.T(ctx, "Im", cx - 16, cy - Rp + 13, {s: 13, w: 800, c: D.MUT, halo: true});
      function cercle(R, col, w, da){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(da); ctx.beginPath(); ctx.arc(cx, cy, R * s, 0, PI2); ctx.stroke(); ctx.restore(); }
      cercle(r, D.rgba(D.RED, 0.45), 1.6, [5, 5]); if (!(on && t < 1.5)) cercle(rho, D.rgba(D.BLUE, 0.55), 1.6, [5, 5]);
      /* ---- polygone ---- */
      var Z = []; for (i = 0; i < n; i++) Z.push(P(rho, a0 + i * pas)); G.z = Z; var wp = P(r, ps); G.w = wp;
      if (st.poly > 0){ ctx.save(); ctx.globalAlpha = st.al; var m = st.poly * n; if (n > 2){ ctx.save(); ctx.globalAlpha *= D.u(st.poly, 0.6, 1); ctx.beginPath(); Z.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); D.raw(ctx, function(){ var cb = D.nt(ctx, D.BLUE); ctx.fillStyle = D.lin(ctx, cx, cy - rho * s, cx, cy + rho * s, [[0, D.rgba(cb, 0.26)], [1, D.rgba(cb, 0.1)]]); ctx.fill(); }); ctx.restore(); }
        for (i = 0; i < n; i++) if (m > i){ var A = Z[i], B = Z[(i + 1) % n], f = Math.min(1, m - i); D.line(ctx, [A, [D.lerp(A[0], B[0], f), D.lerp(A[1], B[1], f)]], D.BLUE, 3); }
        /* écart angulaire entre z0 et z1 */
        if (!pui && rho * s > 44 && n > 2){ for (i = 0; i < n; i++) D.line(ctx, [[cx, cy], Z[i]], D.rgba(D.BLUE, 0.22), 1.2); var ra = rho * s * (n > 8 ? 0.42 : 0.3), js = Math.floor(n / 2), b9 = -1; if (!st.tour) for (i = 0; i < n; i++){ var e9 = Math.abs(wr(a0 + (i + 0.5) * pas - ps)); if (e9 > b9 + 0.5 && Math.abs(wr(a0 + (i + 0.5) * pas)) > pas * 0.55 + 4){ b9 = e9; js = i; } } var a8 = a0 + js * pas, am = (a8 + pas / 2) * DEG; D.line(ctx, [[cx, cy], Z[js]], D.BLUE, 1.8); D.line(ctx, [[cx, cy], Z[(js + 1) % n]], D.BLUE, 1.8); ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, ra, -a8 * DEG, -(a8 + pas) * DEG, true); ctx.closePath(); ctx.fillStyle = D.rgba(D.ORANGE, 0.28); ctx.fill(); ctx.restore(); ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx, cy, ra, -a8 * DEG, -(a8 + pas) * DEG, true); ctx.stroke(); ctx.restore();
          var rl = Math.max(ra + 17, n > 6 ? rho * s * 0.72 : 0); var av = st.tour ? D.u(Math.abs(wr(am / DEG - ps)), 34, 50) : 1; if (av > 0.3 && rl < rho * s - 8 && (n < 9 || rho * s > 78)) D.T(ctx, (eg(pas) === " = " ? "" : "≈ ") + dg(pas), cx + rl * Math.cos(am), cy - rl * Math.sin(am), {s: 14.5, w: 800, c: D.OTX, halo: true}); }
        ctx.restore(); }
      /* ---- spirale des puissances : z^s = r^(s/n)·e^(i·s·arg z) ---- */
      function spir(q, s1, al, w, pts){ var an = a0 + q * pas, L = [], N = Math.max(8, Math.ceil(Math.abs(an) * s1 / 5)); for (var j = 0; j <= N; j++) L.push(P(Math.pow(rho, s1 * j / N), an * s1 * j / N)); ctx.save(); ctx.globalAlpha = al; D.line(ctx, L, D.VI, w); ctx.restore(); return L[N]; }
      if (pui){ (st.prev || []).forEach(function(q){ if (q !== kk) spir(q, n, 0.2, 2); });
        var bout = spir(kk, st.s, 1, 3.2), lab = []; if (!fin || on && t < 4.5) { D.line(ctx, [[cx, cy], bout], D.rgba(D.VI, 0.55), 2); }
        perle(ctx, X(1), Y(0), 4.5, D.VI); D.T(ctx, "1", X(1) + (rho < 1 ? 4 : -9), Y(0) + (ak < 0 ? -14 : 14), {s: 13.5, w: 800, c: D.VI, halo: true}); var pv = [X(1), Y(0)];
        for (j = 2; j < n; j++) if (st.s >= j){ var pj = P(Math.pow(rho, j), ak * j); lab.push([pj, j, Math.hypot(pj[0] - pv[0], pj[1] - pv[1])]); pv = pj; } }
      /* flèche et perle de w */
      D.arrow(ctx, cx, cy, wp[0], wp[1], D.RED, 3.4, 13);
      if (pui) lab.forEach(function(z){ perle(ctx, z[0][0], z[0][1], 5, D.VI); var e = (ak * z[1]) * DEG, ro2 = 16; var qx = z[0][0] + ro2 * Math.cos(e), qy = z[0][1] - ro2 * Math.sin(e); if (z[2] > 30 && n <= 6 && Z.every(function(h){ return Math.hypot(h[0] - qx, h[1] - qy) > 38; })) D.T(ctx, "z_{" + kk + "}^{" + z[1] + "}", z[0][0] + ro2 * Math.cos(e), z[0][1] - ro2 * Math.sin(e), {s: 13.5, w: 800, c: D.VI, halo: true}); });
      /* racines */
      var rb = rho * s < 34 ? 4 : n > 8 ? 6.5 : 8, tout = rho * s * pas * DEG > 25, lr = rb + 13; ctx.save(); ctx.globalAlpha = st.al;
      if (st.tour){ for (i = 0; i < n; i++){ var g0 = P(rho, 60 / n + i * pas); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(g0[0], g0[1], rb + 3.5, 0, PI2); ctx.stroke(); ctx.restore(); } }
      for (i = 0; i < n; i++){ var fa = st.faits ? st.faits[i] : 1; if (fa <= 0) continue; var me = pui && i === kk, an = (a0 + i * pas) * DEG, q = Z[i], col = me ? D.VI : D.BLUE, di = lr; perle(ctx, q[0], q[1], me ? rb + 1.5 : rb, col);
        if (tout || me){ var lx = q[0] + di * Math.cos(an), ly = q[1] - di * Math.sin(an); if (pui && rho < 1 || rho * s + lr > Rp - 12){ lx = q[0] - di * Math.cos(an); ly = q[1] + di * Math.sin(an); } D.T(ctx, "z_{" + i + "}", lx, ly, {s: me ? 17 : 15, w: 800, c: col, halo: true}); } }
      ctx.restore();
      if (pui && !fin){ perle(ctx, bout[0], bout[1], 7, D.VI); }
      if (on && t < 1.5){ var ac = D.lerp(215, 372, D.ease(D.u(t, 0, 1.5))), pc = P(rho, ac); perle(ctx, pc[0], pc[1], 9, "#7186a3"); D.T(ctx, "z ?", pc[0] + 24 * Math.cos(ac * DEG), pc[1] - 20 * Math.sin(ac * DEG), {s: 17, w: 800, c: D.MUT, halo: true}); }
      /* loupe : quand |w| est grand, les racines sont serrées près de O */
      if (!on && !pui && rho * s < 36){ var rL = Math.min(86, Rp * 0.42), oa = (ps + 180) * DEG, dL = Rp - rL - 10, lx0 = cx + dL * Math.cos(oa), ly0 = cy - dL * Math.sin(oa), gz = (rL - (n < 9 ? 36 : 18)) / rho;
        D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (dk ? 0.6 : 0.28) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; D.disc(ctx, lx0, ly0, rL, dk ? "#1b2c4a" : "#ffffff"); ctx.restore(); }); ctx.save(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(lx0, ly0, rL, 0, PI2); ctx.stroke(); ctx.restore();
        var ZL = []; for (i = 0; i < n; i++) ZL.push([lx0 + rho * gz * Math.cos((a0 + i * pas) * DEG), ly0 - rho * gz * Math.sin((a0 + i * pas) * DEG), a0 + i * pas]); D.line(ctx, [[lx0 - rL + 5, ly0], [lx0 + rL - 5, ly0]], D.rgba("#7186a3", 0.5), 1.2); D.line(ctx, [[lx0, ly0 - rL + 5], [lx0, ly0 + rL - 5]], D.rgba("#7186a3", 0.5), 1.2);
        ctx.beginPath(); ZL.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(D.BLUE, 0.16); ctx.fill(); D.line(ctx, ZL.concat([ZL[0]]), D.BLUE, 2.8);
        ZL.forEach(function(q, j){ perle(ctx, q[0], q[1], n > 8 ? 5 : 6.5, D.BLUE); if (n < 9) D.T(ctx, "z_{" + j + "}", q[0] + 18 * Math.cos(q[2] * DEG), q[1] - 17 * Math.sin(q[2] * DEG), {s: 14, w: 800, c: D.BLUE, halo: true}); }); D.tag(ctx, "loupe × " + D.nz(gz / s, 1), lx0, ly0 + (Math.sin(oa) < 0 ? rL + 3 : -rL - 3), {s: 13, c: D.BLUE}); G.z = ZL; }
      /* w, à glisser */
      perle(ctx, wp[0], wp[1], 9.5, D.RED); if (pui && fin && on){ var u = D.u(t, 0, 1); D.appel(ctx, wp[0], wp[1], 12, D.GREEN, st.T * 1.6); } ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = D.RED; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(wp[0], wp[1], 14.5, 0, PI2); ctx.stroke(); ctx.restore(); if (!on && !st.vu) D.appel(ctx, wp[0], wp[1], 15, D.RED, st.T);
      var aw = ps * DEG, tx = -Math.sin(aw), ty = -Math.cos(aw), dw = 26, sgw = wp[0] + tx * dw < 30 || wp[0] + tx * dw > W - 30 || wp[1] + ty * dw > y0 + hp - 16 || wp[1] + ty * dw < y0 + 14 || Math.abs(ps - 92) < 17 && r * s > Rp - 60 ? -1 : 1; D.T(ctx, "w", wp[0] + sgw * tx * dw, wp[1] + sgw * ty * dw, {s: 19, w: 800, c: D.RED, halo: true});
      D.disc(ctx, cx, cy, 3.4, D.INK); ctx.restore();
      D.T(ctx, "z^{" + n + "} = w", 23, y0 + 18, {s: 16, w: 800, a: "left", c: D.INK}); D.T(ctx, "|w| = " + D.nz(r, 1), W - 23, y0 + 18, {s: 14, w: 800, a: "right", c: D.RED});
      if (!on || t >= 3.2) D.T(ctx, "|z_{k}| " + (Math.abs(rho - +rho.toFixed(3)) < 1e-9 ? "= " : "≈ ") + D.nz(rho, 3), W - 23, y0 + hp - 17, {s: 14, w: 800, a: "right", c: D.BLUE}); D.T(ctx, "arg w = " + D.fx(wr(ps), 0) + "°", 23, y0 + hp - 17, {s: 14, w: 800, a: "left", c: D.RED});
      /* ---- angles déroulés ---- */
      var y1 = y0 + hp + 8, L = 30, R = W - 30, yl = VH - 39, hs = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, hs);
      if (pui){ var b0 = tot < 0 ? -360 : 0, b1 = tot < 0 ? 0 : 360 * Math.max(1, Math.ceil(tot / 360 - 1e-9)), x = function(v){ return L + (v - b0) / (b1 - b0) * (R - L); }, sd = Math.min(Math.abs(x(ak) - x(0)) * 0.5, yl - y1 - 46), nt2 = (b1 - b0) / 360, cour = ak * st.s;
        D.fit(ctx, fin ? [n + " × " + dg(ak) + eg(ak) + dg(tot)] : ["angle parcouru : " + Math.floor(st.s + 1e-6) + " × " + dg(ak)], 23, y1 + 17, W * 0.56, {s: 14, w: 800, a: "left", c: D.VI}); D.T(ctx, "↓ direction de w", W - 23, y1 + 17, {s: 13, w: 800, a: "right", c: D.RED});
        D.raw(ctx, function(){ D.line(ctx, [[L, yl], [R, yl]], dk ? "#8a97aa" : "#8fa0b4", 2); }); for (i = 0; i <= nt2; i++){ D.line(ctx, [[x(b0 + 360 * i), yl - 5], [x(b0 + 360 * i), yl + 5]], D.MUT, 2); var tt = b0 < 0 ? (i ? "0°" : "−360°") : i === 0 ? "0°" : nt2 > (mob ? 3 : 5) ? (i === nt2 ? i + " tours" : i < nt2 - (nt2 > 8 ? 2 : 1) ? "" + i : "") : i + (i > 1 ? " tours" : " tour"); D.T(ctx, tt, x(b0 + 360 * i), yl + 15, {s: 12.5, w: 700, c: D.MUT, a: i === nt2 && i * 1 ? "right" : i ? "center" : "left"}); }
        for (i = 0; i <= nt2; i++){ var vw = b0 + 360 * i + (wr(ps) < 0 ? wr(ps) + 360 : wr(ps)); if (vw <= b1 + 1e-6) D.arrow(ctx, x(vw), yl - 27, x(vw), yl - 3, D.RED, 2.2, 7); }
        for (j = 0; j < n; j++){ var sj = D.clamp(st.s - j, 0, 1); if (sj <= 0) break; var xa = x(ak * j), xb = x(ak * (j + 1)), Q = []; for (i = 0; i <= 12 * sj; i++){ var e = i / 12; Q.push([D.lerp(xa, xb, e), yl - 4 * sd * e * (1 - e)]); } Q.push([D.lerp(xa, xb, sj), yl - 4 * sd * sj * (1 - sj)]); D.line(ctx, Q, D.VI, 2.6); D.disc(ctx, xa, yl, 3.2, D.VI); }
        perle(ctx, x(cour), yl, 5.5, D.VI); }
      else { var xx = function(v){ return L + v / 360 * (R - L); }, N0 = [], rond = Math.abs(a0 - Math.round(a0)) < 1e-6 && Math.abs(pas - Math.round(pas)) < 1e-6; for (i = 0; i < n; i++) N0.push(((a0 + i * pas) % 360 + 360) % 360); var tri = N0.slice().sort(function(a, b){ return a - b; }), cache = on && t < 1.5;
        D.fit(ctx, cache ? ["quels angles pour z ?"] : st.tour ? ["les angles des racines avancent ensemble"] : n < 7 ? ["angles des racines : " + tri.map(dg).join(", "), "angles : " + tri.map(dg).join(", "), "une racine tous les " + dg(pas)] : ["une racine tous les " + (eg(pas) === " = " ? "" : "≈ ") + dg(pas)], 23, y1 + 17, W - 46, {s: 14, w: 800, a: "left", c: cache ? D.INK : D.BLUE});
        D.raw(ctx, function(){ D.line(ctx, [[L, yl], [R, yl]], dk ? "#8a97aa" : "#8fa0b4", 2); }); [0, 90, 180, 270, 360].forEach(function(v, i){ D.line(ctx, [[xx(v), yl - 5], [xx(v), yl + 5]], D.MUT, 2); D.T(ctx, v + "°", xx(v), yl + 15, {s: 12.5, w: 700, c: D.MUT, a: i === 4 ? "right" : i ? "center" : "left"}); });
        if (!cache && n < 13){ ctx.save(); ctx.globalAlpha = st.al; for (i = 0; i < n - 1; i++){ var p0 = xx(tri[i]), p1 = xx(tri[i + 1]), hh = Math.min(yl - y1 - 42, (p1 - p0) * 0.42), Q2 = []; for (j = 0; j <= 14; j++) Q2.push([D.lerp(p0, p1, j / 14), yl - 4 * hh * (j / 14) * (1 - j / 14)]); D.line(ctx, Q2, D.ORANGE, 2.2); } tri.forEach(function(v){ perle(ctx, xx(v), yl, 6, D.BLUE); }); ctx.restore(); } }
      V.end();
      /* cases et note */
      var a1 = ak * DEG, zr = rho * Math.cos(a1), zi = rho * Math.sin(a1), q1 = on && t < 3.2, q2 = on && t < 10.3; ro.set(0, q1 ? "?" : (Math.abs(rho - +rho.toFixed(3)) < 1e-9 ? "" : "≈ ") + D.nz(rho, 3)); ro.set(1, q2 ? "?" : (eg(pas) === " = " ? "" : "≈ ") + dg(pas)); ro.set(2, on && t < 1.5 ? "?" : "z" + "₀₁₂₃₄₅₆₇₈₉".split("").concat(["₁₀", "₁₁"])[kk] + " " + cs(zr, zi).replace(/^(≈ )?/, function(m){ return m || "= "; }));
      ro.set(3, q1 || on && pui && !fin ? "?" : cs(r * Math.cos(ps * DEG), r * Math.sin(ps * DEG)) + " = w"); ro.set(4, q2 ? "?" : "0");
      if (on) nt(t < 1.5 ? "w = 2·e<sup>i·60°</sup> = 1 + √3·i : module 2, argument 60°. On cherche tous les nombres z dont la puissance cinquième vaut w." : t < 10.3 ? "Multiplier par z, c'est multiplier le module par |z| et ajouter l'argument de z. La spirale part de 1 et fait cinq multiplications." : t < 14 ? "Cinq angles possibles : (60° + k·360°)/5, avec k = 0, 1, 2, 3, 4. Pour k = 5 on retrouve z₀. Les cercles pointillés ont pour rayons |w| = 2 et 2<sup>1/5</sup> ≈ 1,149." : t < 19.6 ? "Quand φ augmente de 360°, l'argument de chaque racine augmente de 360° / 5 = 72°. L'ensemble des cinq racines redevient le même. Les ronds pointillés marquent les places de départ." : "Le polygone a toujours n sommets, et sa somme est nulle : il est centré sur O.");
      else if (pui && !fin) nt("On part de 1 et on multiplie " + n + " fois par z<sub>" + kk + "</sub> : l'argument augmente de " + (eg(ak) === " = " ? "" : "≈ ") + dg(ak) + " à chaque fois, le module est multiplié par " + (Math.abs(rho - +rho.toFixed(3)) < 1e-9 ? "" : "≈ ") + D.nz(rho, 3) + ".");
      else nt((st.spin ? "φ va de −180° à 180° : en repassant par 180°, les noms z₀, z₁… sautent d'un cran, mais l'ensemble des racines est le même. " : "") + "Les " + n + " racines : z<sub>k</sub> = " + D.nz(r, 1) + "<sup>1/" + n + "</sup>·e<sup>i(" + D.fx(wr(ps), 0) + "° + k·360°)/" + n + "</sup>, k = 0" + (n === 2 ? " ou 1" : ", …, " + (n - 1)) + ". Somme nulle, produit " + (n % 2 ? "w" : "−w") + ". Clique une racine pour voir ses puissances, ou glisse-la : w tourne " + n + " fois plus vite qu'elle.", "ok");
    }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var U = Math.max(st.r, Math.pow(st.r, 1 / st.n), 1); if (st.drag && st.drag.go) U = Math.max(U, Math.min(st.U, 8)); if (Math.abs(U - st.U) > 0.002){ st.U += (U - st.U) * Math.min(1, dt * 7); st.wake = Math.max(st.wake, 0.5); } else st.U = U;
        if (tg.value && st.s < st.n){ st.s = Math.min(st.n, st.s + dt * Math.max(1.6, st.n / 4)); st.wake = 6; } if (st.spin){ st.ph = wr(st.ph + 40 * dt); sync(); st.wake = 6; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 um-c06-racines-nieme> */

/* ---------- 4. exponentielle complexe et formule d'Euler ---------- */
/* <v8 um-c06-euler-exponentielle> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : e^(iθ) avance en tournant : une hélice ; de face un cercle, de côté sin θ, d'en haut cos θ ; puis la série de Taylor, une ligne brisée qui s'enroule sur e^(iθ) */
var PI = Math.PI, LIM = 6.3;
SFA.sim({
  id: "um-c06-euler-exponentielle", ch: "c06", tag: "Nombres complexes",
  titre: "La formule d'Euler : cercle, cosinus, sinus et série de Taylor",
  resume: "Le point e<sup>iθ</sup> tourne sur le cercle unité ; avec θ en longueur, il dessine une hélice dont les deux ombres sont cos θ et sin θ. La série de Taylor retombe sur le même point.",
  but: "Mode « Cercle et projections » : glisse θ, puis fais tourner la figure. De face, un cercle ; de côté, sin θ ; d'en haut, cos θ. Mode « Série de Taylor » : ajoute les termes (iθ)ᵏ/k! un à un ; la ligne brisée tourne d'un quart de tour à chaque terme et s'enroule sur e<sup>iθ</sup>.",
  aRetenir: "e<sup>iθ</sup> = cos θ + i sin θ (Euler). En particulier e<sup>iπ</sup> = −1, e<sup>iπ/2</sup> = i, |e<sup>iθ</sup>| = 1. Produit : e<sup>iα</sup>e<sup>iβ</sup> = e<sup>i(α+β)</sup>.",
  piege: "e<sup>iθ</sup> est périodique de période 2π : e<sup>iθ</sup> = e<sup>i(θ+2π)</sup>. θ s'exprime en radians (180° = π rad).",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 30, FACE = [0, 0], COTE = [PI / 2, 0], HAUT = [PI / 2, PI / 2], VOL = [0.92, 0.36], VUES = {f: FACE, s: COTE, h: HAUT, v: VOL};
    var st = {md: "c", th: 1, n: 3, nf: 3, a: VOL[0], b: VOL[1], vise: null, tc: PI, run: false, drag: null, vu: false, T: 0, wake: 6, box: null};
    function der(){ return k.ctrl.lastElementChild; }
    var md = k.seg("Mode", [["c", "Cercle et projections"], ["t", "Série de Taylor"]], "c", function(v){ stop(); st.md = v; st.nf = st.n; st.box = null; voir(); });
    var sl = k.slider("Angle θ", -LIM, LIM, 0.01, 1, "rad", function(v){ stop(); st.run = false; st.th = v; }), sn = k.slider("Nombre de termes N", 1, 16, 1, 3, "", function(v){ stop(); st.n = v; }), cN = der();
    var vu = k.seg("Vue", [["v", "En volume"], ["f", "De face"], ["s", "De côté"], ["h", "D'en haut"]], "v", function(v){ stop(); st.vise = VUES[v]; }), cV = der();
    k.button("▶ Animer θ", function(){ var z = st.run; stop(); st.run = !z; }, true); k.button("θ = π", function(){ stop(); st.run = false; st.th = PI; sync(); });
    var demo = D.demo(k, function(){ st.run = false; st.vise = null; drive(0); });
    var ro = k.readouts(["e^(iθ)", "cos θ", "sin θ", "Somme S<sub>N</sub>", "Écart |S<sub>N</sub> − e<sup>iθ</sup>|"]), nt = D.note(k);
    function voir(){ cN.style.display = st.md === "t" ? "" : "none"; cV.style.display = st.md === "c" ? "" : "none"; }
    function sync(){ if (sl.value !== st.th) sl.set(st.th); if (sn.value !== st.n) sn.set(st.n); if (md.value !== st.md){ md.set(st.md); voir(); } }
    function stop(){ if (demo.on){ if (Math.abs(st.th - PI) > 1e-6) st.th = Math.round(st.th * 100) / 100; st.n = D.clamp(Math.round(st.nf) || 1, 1, 16); var q = ""; ["v", "f", "s", "h"].forEach(function(z){ if (Math.abs(st.a - VUES[z][0]) + Math.abs(st.b - VUES[z][1]) < 0.05) q = z; }); if (!q){ q = "v"; st.vise = VOL; } vu.set(q); sync(); } demo.stop(); }
    /* termes (iθ)^k/k! et sommes partielles */
    function serie(th, n){ var P = [[0, 0]], tr = 1, ti = 0, x = 0, y = 0, j, a; for (j = 0; j < n; j++){ x += tr; y += ti; P.push([x, y]); a = -ti * th / (j + 1); ti = tr * th / (j + 1); tr = a; } return P; }
    function ecart(th, n){ var q = serie(th, n)[n]; return Math.hypot(q[0] - Math.cos(th), q[1] - Math.sin(th)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var VT = [[0, FACE], [4, VOL, 5.6], [6.4, COTE, 7.3], [8.7, HAUT, 9.6], [11, VOL, 12], [13.5, FACE, 14.3]], NT = [0, 19.1, 19.9, 20.8, 21.6, 22.3, 23, 23.6, 24.2, 24.7, 25.2, 25.6, 26, 26.4];
    function drive(t){ var i, p = FACE, q = FACE, u = 1; VT.forEach(function(z, j){ if (t >= z[0]){ q = z[1]; p = j ? VT[j - 1][1] : q; u = z[2] ? D.ease(D.u(t, z[0], z[2])) : 1; } }); st.a = D.lerp(p[0], q[0], u); st.b = D.lerp(p[1], q[1], u); st.tc = PI;
      st.md = t < 18.5 ? "c" : "t"; st.th = t < 11 ? 2 * PI * D.clamp(t / 11, 0, 1) : t < 14.3 ? 2 * PI : PI * D.ease(D.u(t, 14.4, 16)); if (t >= 18.5) st.th = PI;
      st.nf = 0; for (i = 1; i < NT.length; i++) st.nf += D.ease(D.u(t, NT[i] - 0.25, NT[i] + 0.3)); if (t < 18.5) st.nf = 3; st.n = D.clamp(Math.floor(st.nf + 0.01), 1, 16); sync(); }
    function titre(t){ return D.titre(t, [[0, "e^{iθ} : où est ce nombre ?", ["θ est un angle, en radians"]], [1.5, [["Sur le cercle, à l'angle θ", D.RED]], ["il tourne, toujours à distance 1 de O : |e^{iθ}| = 1", "il tourne, à distance 1 de O"]],
        [4, [["Avec θ en longueur : une hélice", D.VI]], ["on avance de θ en même temps qu'on tourne", "on avance pendant qu'on tourne"]], [6.5, [["De côté : sin θ", D.GREEN]], ["la partie imaginaire du point, entre −1 et 1"]], [8.8, [["D'en haut : cos θ", D.BLUE]], ["la partie réelle du même point"]],
        [11, [["e^{iθ} = ", D.INK], ["cos θ", D.BLUE], [" + i ", D.INK], ["sin θ", D.GREEN]], ["formule d'Euler : un seul point, deux ombres"]], [14.3, "Et pour θ = π ?", ["π radians : un demi-tour"]], [16, [["e^{iπ} = −1", D.RED]], ["cos π = −1 et sin π = 0"]],
        [18.5, "Et sans dessiner de cercle ?", ["série de Taylor : 1 + iπ + (iπ)^{2}/2! + (iπ)^{3}/3! + …", "on additionne 1 + iπ + (iπ)^{2}/2! + …"]], [20.6, "Un quart de tour par terme", ["× i à chaque fois : à droite, en haut, à gauche, en bas", "× i à chaque fois fait tourner de 90°"]],
        [23.4, "Et les pas raccourcissent", ["en bleu la série de cos π, en vert celle de sin π", "bleu : cos π ; vert : sin π"]], [26.5, [["13 termes : −1, à 0,001 près", D.RED]], ["l'écart passe sous 0,001 : on retombe sur e^{iπ}", "on retombe sur e^{iπ} = −1"]]]); }
    /* ---- gestes ---- */
    function cap(v){ return D.clamp(Math.round(v * 100) / 100, -LIM, LIM); }
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.ax) return; if (type !== "move") st.wake = 6;
      if (type === "move" || type === "down"){ if (G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 24) z = "p"; else if (p.y > G.yb){ z = st.md === "t" ? "n" : "t"; } else if (st.md === "c" && p.y > 90) z = "r"; }
      if (type === "move"){ c.cv.style.cursor = z === "r" || z === "p" ? "grab" : z === "t" ? "ew-resize" : z ? "pointer" : "default"; return; }
      if (type === "down"){ if (!z) return; stop(); st.drag = z; st.p0 = p; st.vise = null; if (z !== "r") st.run = false; if (z === "p") st.da = null; }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return; z = st.drag;
      if (z === "t") st.th = cap(G.ax(p.x)); else if (z === "n") st.n = D.clamp(Math.round(G.ax(p.x)), 1, 16);
      else if (z === "p"){ var a = Math.atan2(G.o[1] - p.y, p.x - G.o[0]); if (st.da !== null){ var d = a - st.da; d -= 2 * PI * Math.round(d / (2 * PI)); st.th = cap(st.th + d); } st.da = a; }
      else if (type === "drag"){ st.a = D.clamp(st.a + (p.x - st.p0.x) * 0.008, 0, PI / 2); st.b = D.clamp(st.b + (p.y - st.p0.y) * 0.008, 0, PI / 2); st.p0 = p; st.vu = true; vu.set(""); }
      sync(); k.redraw(); });
    function perle(ctx, x, y, r, col){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, cn); ctx.restore(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.15, [[0, D.shade(cn, 0.62)], [0.45, cn], [1, D.shade(cn, -0.26)]])); }); }
    function cs(a, b){ var q = function(v){ return D.nz(Math.abs(v), 3); }, A = Math.abs(a) < 5e-10 ? 0 : a, B = Math.abs(b) < 5e-10 ? 0 : b, ex = Math.abs(A - +A.toFixed(3)) < 1e-9 && Math.abs(B - +B.toFixed(3)) < 1e-9; if (Math.abs(A) < 5e-4) A = 0; if (Math.abs(B) < 5e-4) B = 0; var t = !B ? (A < 0 ? "−" : "") + q(A) : (A ? (A < 0 ? "−" : "") + q(A) + (B < 0 ? " − " : " + ") : B < 0 ? "−" : "") + (q(B) === "1" ? "" : q(B)) + "i"; return (ex ? "= " : "≈ ") + t; }
    function sg(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? "= " : "≈ "; }
    function angle(){ return Math.abs(st.th - PI) < 1e-6 ? "θ = π rad = 180°" : Math.abs(st.th - 2 * PI) < 1e-6 ? "θ = 2π rad = 360°" : "θ = " + D.nz(st.th, 2) + " rad " + (st.th === 0 ? "= 0°" : "≈ " + D.nz(st.th * 180 / PI, 1) + "°"); }
    function terme(j){ var x = Math.abs(st.th - PI) < 1e-6 ? "π" : "θ", f = [1, 1, 2, 6, 24, 120, 720, 5040, 40320][j]; return ["", "i", "−", "−i"][j % 4] + (j === 0 ? "1" : j === 1 ? x : x + "^{" + j + "}/" + (f > 999 ? j + "!" : f)); }
    function er(e){ return e < 1e-9 ? "< 10⁻⁹" : e < 0.001 ? "≈ " + D.nz(e / Math.pow(10, Math.floor(Math.log10(e))), 1) + "·10" + String(Math.floor(Math.log10(e))).replace("-", "⁻").replace(/\d/g, function(z){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+z); }) : "≈ " + D.nz(e, 3); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, th = st.th, co = Math.cos(th), si = Math.sin(th), ta = st.md === "t", i, j, N = D.clamp(Math.floor(st.nf + 0.01), 1, 16);
      var hb = ta ? 158 : 92, y0 = 90, hs = VH - 10 - hb - 8 - y0, yb = y0 + hs + 8; G.yb = yb; G.pt = null;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!ta) D.head(ctx, W, [["e^{iθ} " + sg(co, 3).charAt(0) + " ", D.INK]].concat(pieces(co, si)), ["cos θ + i sin θ, avec " + angle(), "avec " + angle()]);
      else { var S0 = serie(th, N)[N], e0 = ecart(th, N), som = []; for (j = 0; j < Math.min(N, 4); j++){ var tj = terme(j); som.push(j ? (tj.charAt(0) === "−" ? " − " + tj.slice(1) : " + " + tj) : tj); } D.head(ctx, W, [["S_{" + N + "} ", D.RED], [cs(S0[0], S0[1]), D.RED]], [(N > 1 ? N + " termes : " : "1 terme : ") + som.join("") + (N > 4 ? " + …" : "") + " ; écart " + er(e0), "écart " + er(e0) + " avec e^{iθ}"]); }
      function pieces(a, b){ var A = Math.abs(a) < 5e-4 ? 0 : a, B = Math.abs(b) < 5e-4 ? 0 : b; if (!B) return [[(A < 0 ? "−" : "") + D.nz(Math.abs(A), 3), D.BLUE]]; var L = A ? [[(A < 0 ? "−" : "") + D.nz(Math.abs(A), 3), D.BLUE], [B < 0 ? " − " : " + ", D.INK]] : B < 0 ? [["−", D.GREEN]] : [], q = D.nz(Math.abs(B), 3); return L.concat([[(q === "1" ? "" : q) + "i", D.GREEN]]); }
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      if (ta) plan(); else helice(); ctx.restore(); if (ta) barres(); else regle(); V.end();

      /* ---- mode cercle : hélice et ses deux ombres. (θ, Re, Im), face : Re à droite, Im en haut, θ vers nous ---- */
      function helice(){ var MUR = 1.36, SOL = -1.36, L = D.clamp((W - 52) / (hs - 78) * 2.42, 2.42, 3.6), la = L / (2 * PI), ca = Math.cos(st.a), sa = Math.sin(st.a), cb = Math.cos(st.b), sb = Math.sin(st.b), w0 = st.tc - PI, w1 = st.tc + PI;
        function P(v, re, im){ var z = -re * sa + (v - st.tc) * la * ca; return [re * ca + (v - st.tc) * la * sa, -(im * cb - z * sb), z * cb + im * sb]; }
        var x0 = 9, x1 = -9, u0 = 9, u1 = -9; [w0, w1].forEach(function(v){ [[-1.1, SOL], [MUR, SOL], [MUR, 1.1], [-1.1, 1.1]].forEach(function(q){ if (q[0] < 0 && q[1] > 0) q = [-0.8, 0.8]; var p = P(v, q[0], q[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); u0 = Math.min(u0, p[1]); u1 = Math.max(u1, p[1]); }); });
        var s = Math.min((W - 52) / (x1 - x0), (hs - 78) / (u1 - u0)), cx = W / 2 - s * (x0 + x1) / 2, cy = y0 + hs / 2 + 1 - s * (u0 + u1) / 2, de = function(p){ return [cx + p[0] * s, cy + p[1] * s, p[2]]; }, E = function(v, re, im){ return de(P(v, re, im)); };
        function quad(Q, col, al){ ctx.beginPath(); Q.forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, col), al); ctx.fill(); }); }
        /* sol et mur, quadrillés */
        quad([E(w0, -1.1, SOL), E(w1, -1.1, SOL), E(w1, MUR, SOL), E(w0, MUR, SOL)], D.BLUE, dk ? 0.16 : 0.09); quad([E(w0, MUR, SOL), E(w1, MUR, SOL), E(w1, MUR, 1.1), E(w0, MUR, 1.1)], D.GREEN, dk ? 0.16 : 0.09);
        [-1, 0, 1].forEach(function(r){ D.line(ctx, [E(w0, r, SOL), E(w1, r, SOL)], D.rgba(D.BLUE, r ? 0.22 : 0.5), 1.2); D.line(ctx, [E(w0, MUR, r), E(w1, MUR, r)], D.rgba(D.GREEN, r ? 0.22 : 0.5), 1.2); });
        for (i = 0; i <= 4; i++){ var v = w0 + i * PI / 2; D.line(ctx, [E(v, -1.1, SOL), E(v, MUR, SOL)], D.rgba(D.BLUE, 0.2), 1); D.line(ctx, [E(v, MUR, SOL), E(v, MUR, 1.1)], D.rgba(D.GREEN, 0.2), 1); }
        D.line(ctx, [E(w0, -1.1, SOL), E(w0, MUR, SOL), E(w1, MUR, SOL)], D.rgba(D.BLUE, 0.55), 1.6); D.line(ctx, [E(w0, MUR, SOL), E(w0, MUR, 1.1)], D.rgba(D.GREEN, 0.55), 1.6);
        /* axe θ et graduations */
        D.line(ctx, [E(w0, 0, 0), E(w1, 0, 0)], D.MUT, 1.6); var gr = D.u(sa, 0.55, 0.85), noms = st.tc > 0 ? ["0", "π/2", "π", "3π/2", "2π"] : ["−2π", "−3π/2", "−π", "−π/2", "0"];
        if (gr > 0.3){ ctx.save(); ctx.globalAlpha = gr; for (i = 0; i <= 4; i++){ var g = E(w0 + i * PI / 2, 0, 0); D.line(ctx, [[g[0], g[1] - 4], [g[0], g[1] + 4]], D.MUT, 1.8); } ctx.restore(); }
        /* ombres, puis hélice triée du fond vers l'avant */
        function courbe(f, v0, v1, col, w, al){ if (Math.abs(v1 - v0) < 1e-4) return; var Q = [], n = Math.max(2, Math.ceil(Math.abs(v1 - v0) * 14)); for (var q = 0; q <= n; q++) Q.push(f(D.lerp(v0, v1, q / n))); ctx.save(); ctx.globalAlpha = al; D.line(ctx, Q, col, w); ctx.restore(); }
        var fs = function(v){ return E(v, Math.cos(v), SOL); }, fm = function(v){ return E(v, MUR, Math.sin(v)); }, fh = function(v){ return E(v, Math.cos(v), Math.sin(v)); }, o = D.clamp(0, w0, w1);
        courbe(fs, w0, w1, D.BLUE, 2.4, 0.3); courbe(fm, w0, w1, D.GREEN, 2.4, 0.3); var tv = D.clamp(th, w0, w1); courbe(fs, o, tv, D.BLUE, 4, 1); courbe(fm, o, tv, D.GREEN, 4, 1);
        var vc = D.VI; vc = D.mix(vc, D.GREEN, D.u(sa * cb, 0.93, 0.995)); vc = D.mix(vc, D.BLUE, D.u(sa * sb, 0.93, 0.995)); var SG = [], n = 96, prof = Math.max(0.2, L / 2 * Math.abs(ca * cb) + Math.abs(sa) + Math.abs(sb)); for (i = 0; i < n; i++){ var va = D.lerp(w0, w1, i / n), vb = D.lerp(w0, w1, (i + 1) / n), fait = tv >= o ? (va >= o - 1e-9 && va < tv) : (vb <= o + 1e-9 && vb > tv); if (fait && vb > tv && tv >= o) vb = tv; if (fait && tv < o && va < tv) va = tv; var A = fh(va), B = fh(vb); SG.push([(A[2] + B[2]) / 2, A, B, fait]); }
        var Oc = E(tv, 0, 0), M = fh(tv), pS = fs(tv), pM = fm(tv), cerc = [], fac = D.u(1 - sa * 0.9 - sb * 0.6, 0.1, 0.6); for (i = 0; i <= 72; i++) cerc.push(E(tv, Math.cos(i * PI / 36), Math.sin(i * PI / 36)));
        function disque(){ quad(cerc, "#7186a3", dk ? 0.2 : 0.13); D.line(ctx, cerc, D.rgba(D.INK, 0.5), 2); }
        SG.sort(function(a, b){ return a[0] - b[0]; }); var avant = ca * cb > 0.05 || sa * cb > 0.02; disque();
        if (st.a < 0.25 && st.b < 0.25){ D.line(ctx, [E(tv, -1.12, 0), E(tv, 1.12, 0)], D.MUT, 1.5); D.line(ctx, [E(tv, 0, -1.12), E(tv, 0, 1.12)], D.MUT, 1.5); }
        SG.forEach(function(g){ var q = D.u(g[0], -prof, prof); D.raw(ctx, function(){ var cn = D.nt(ctx, vc); ctx.save(); ctx.globalAlpha = g[3] ? 1 : 0.2; D.line(ctx, [g[1], g[2]], g[3] ? D.shade(cn, dk ? -0.45 * (1 - q) : 0.5 * (1 - q)) : cn, g[3] ? 3.4 + 2.4 * q : 2.4); ctx.restore(); }); });
        /* point courant : deux composantes et leurs ombres */
        D.line(ctx, [M, pS], D.BLUE, 1.8, [5, 4]); D.line(ctx, [M, pM], D.GREEN, 1.8, [5, 4]); var R0 = E(tv, co, 0); ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * fac; D.line(ctx, [Oc, R0], D.BLUE, 5.5); D.line(ctx, [R0, M], D.GREEN, 5.5); ctx.restore();
        if (fac > 0.5){ ctx.save(); ctx.globalAlpha = D.u(fac, 0.5, 1); var ar = [], m = Math.max(2, Math.ceil(Math.abs(th) * 12)); for (i = 0; i <= m; i++) ar.push(E(tv, (0.24 + 0.012 * Math.abs(th) * i / m) * Math.cos(th * i / m), (0.24 + 0.012 * Math.abs(th) * i / m) * Math.sin(th * i / m))); D.line(ctx, ar, D.OTX, 2.6); var lt = E(tv, 0.43 * Math.cos(th / 2), 0.43 * Math.sin(th / 2)); if (Math.abs(th) > 0.55) D.T(ctx, "θ", lt[0], lt[1], {s: 17, w: 800, c: D.OTX, halo: true}); ctx.restore(); }
        D.arrow(ctx, Oc[0], Oc[1], M[0], M[1], D.INK, 3.2, 13); perle(ctx, pS[0], pS[1], 7, D.BLUE); perle(ctx, pM[0], pM[1], 7, D.GREEN); perle(ctx, M[0], M[1], 9.5, D.RED); D.disc(ctx, Oc[0], Oc[1], 3.4, D.INK);
        if (gr > 0.3){ ctx.save(); ctx.globalAlpha = gr; for (i = 0; i <= 4; i++){ g = E(w0 + i * PI / 2, 0, 0); var vi = w0 + i * PI / 2, va0 = cb > 0.7 ? Math.sin(vi) : Math.cos(vi), pe = cb > 0.7 ? Math.cos(vi) : -Math.sin(vi), gx = sa > 0.97 && Math.abs(va0) < 0.1 ? D.clamp(g[0] + (pe > 0 ? 14 : -14), 22, W - 26) : g[0]; if (Math.abs(g[0] - Oc[0]) > 24) D.T(ctx, noms[i], gx, g[1] + 15, {s: 13.5, w: 800, c: D.MUT, halo: true}); } ctx.restore(); }
        var mx = M[0] - Oc[0], my = M[1] - Oc[1], ml = Math.hypot(mx, my), ux = ml > 25 ? mx / ml : 0, uy = ml > 25 ? my / ml : -1, ex = M[0] + ux * 27, ey = M[1] + uy * 23; if (ex < 30 || ex > W - 34){ ex = D.clamp(ex, 30, W - 34); ey = M[1] - 24; } D.T(ctx, on && t < 1.5 ? "?" : "e^{iθ}", ex, ey, {s: 18, w: 800, c: D.RED, halo: true});
        D.T(ctx, "sur le mur : sin θ", W - 22, y0 + 17, {s: 14.5, w: 800, a: "right", c: D.GREEN, halo: true}); D.T(ctx, "sur le sol : cos θ", 22, y0 + hs - 16, {s: 14.5, w: 800, a: "left", c: D.BLUE, halo: true});
        G.o = Oc; if (st.a < 0.25 && st.b < 0.25) G.pt = M; if (!on && !st.vu && !G.pt) D.T(ctx, "glisse pour tourner", W - 22, y0 + hs - 16, {s: 13, w: 700, a: "right", c: D.MUT, halo: true}); if (G.pt && !on) D.appel(ctx, M[0], M[1], 12, D.RED, st.T); }
      function regle(){ D.card(ctx, 10, yb, W - 20, hb); var L = 32, R = W - 32, yl = yb + 48, X = function(v){ return L + (v + LIM) / (2 * LIM) * (R - L); }; G.ax = function(p){ return (p - L) / (R - L) * 2 * LIM - LIM; };
        D.fit(ctx, [angle()], 23, yb + 18, W - 120, {s: 15, w: 800, a: "left", c: D.OTX}); if (!on) D.T(ctx, "glisse θ", W - 23, yb + 18, {s: 13, w: 700, a: "right", c: D.MUT});
        D.raw(ctx, function(){ D.rr(ctx, L - 4, yl - 4, R - L + 8, 8, 4); ctx.fillStyle = dk ? "#2b3c5a" : "#dbe3ed"; ctx.fill(); var z = X(0), x = X(th); D.rr(ctx, Math.min(z, x), yl - 4, Math.abs(x - z), 8, 2); ctx.fillStyle = D.nt(ctx, D.ORANGE); ctx.fill(); });
        [-2, -1, 0, 1, 2].forEach(function(m){ D.line(ctx, [[X(m * PI), yl + 8], [X(m * PI), yl + 14]], D.MUT, 2); D.T(ctx, m === 0 ? "0" : (m < 0 ? "−" : "") + (Math.abs(m) === 1 ? "" : Math.abs(m)) + "π", X(m * PI), yl + 24, {s: 13, w: 700, c: D.MUT}); }); perle(ctx, X(th), yl, 10, D.ORANGE); if (!on) D.appel(ctx, X(th), yl, 11, D.ORANGE, st.T); }
      /* ---- mode Taylor : ligne brisée des termes ---- */
      function boite(){ var b = [Math.min(0, co), Math.max(1, co), Math.min(0, si), Math.max(0, si)]; serie(th, 16).forEach(function(q){ b[0] = Math.min(b[0], q[0]); b[1] = Math.max(b[1], q[0]); b[2] = Math.min(b[2], q[1]); b[3] = Math.max(b[3], q[1]); }); return b; }
      function plan(){ var B = boite(), s1 = Math.min((W - 110) / (B[1] - B[0]), (hs - 84) / (B[3] - B[2])); s1 = Math.min(s1, (hs - 60) / 2); var T0 = [s1, (B[0] + B[1]) / 2, (B[2] + B[3]) / 2]; if (!st.box || on) st.box = T0; else st.box = st.box.map(function(v, i){ var d = T0[i] - v; return Math.abs(d) < 0.002 * Math.abs(T0[i]) + 1e-4 ? T0[i] : v + d * 0.25; }); if (st.box.some(function(v, i){ return v !== T0[i]; })) st.wake = Math.max(st.wake, 0.5);
        var s = st.box[0], cx = W / 2 - s * st.box[1], cy = y0 + hs / 2 + 4 + s * st.box[2], X = function(v){ return cx + v * s; }, Y = function(v){ return cy - v * s; }, pas = D.nice(46 / s); if (pas < 0.5) pas = 0.5;
        D.raw(ctx, function(){ var gcol = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", v; for (v = Math.ceil((10 - cx) / s / pas) * pas; X(v) < W; v += pas) D.line(ctx, [[X(v), y0], [X(v), y0 + hs]], gcol, 1); for (v = Math.ceil((cy - y0 - hs) / s / pas) * pas; Y(v) > y0; v += pas) D.line(ctx, [[10, Y(v)], [W, Y(v)]], gcol, 1); });
        D.line(ctx, [[10, Y(0)], [W - 10, Y(0)]], D.rgba("#7186a3", 0.75), 1.5); D.line(ctx, [[X(0), y0], [X(0), y0 + hs]], D.rgba("#7186a3", 0.75), 1.5); D.T(ctx, "Re", W - 24, D.clamp(Y(0) + 13, y0 + 30, y0 + hs - 12), {s: 13, w: 800, c: D.MUT, halo: true}); D.T(ctx, "Im", X(0) + (X(0) > W - 60 ? -14 : 14), y0 + 16, {s: 13, w: 800, c: D.MUT, halo: true});
        ctx.save(); ctx.fillStyle = D.rgba("#7186a3", 0.1); ctx.strokeStyle = D.rgba(D.INK, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(0), Y(0), s, 0, 2 * PI); ctx.fill(); ctx.stroke(); ctx.restore(); var C = [X(co), Y(si)]; G.pt = C; G.o = [X(0), Y(0)];
        D.line(ctx, [[X(0), Y(0)], C], D.rgba(D.INK, 0.35), 1.8, [5, 4]); var Q = serie(th, 16), lab = [], fx = Math.min(16, st.nf), nb = Math.max(1, Math.ceil(fx - 1e-6));
        for (j = 0; j < nb; j++){ var f = Math.min(1, fx - j), a = Q[j], b = [D.lerp(a[0], Q[j + 1][0], f), D.lerp(a[1], Q[j + 1][1], f)], col = j % 2 ? D.GREEN : D.BLUE, lg = Math.hypot(b[0] - a[0], b[1] - a[1]) * s; if (lg > 1) D.arrow(ctx, X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), col, lg > 26 ? 4.4 : 2.6, Math.min(13, lg * 0.6)); if (lg > (j % 2 ? 34 : D.tw(ctx, terme(j), 15, 800) + (j ? 12 : 8)) && f > 0.6 && j < 9) lab.push([j, (X(a[0]) + X(b[0])) / 2, (Y(a[1]) + Y(b[1])) / 2, col]); }
        lab.forEach(function(z){ if (z[1] < 18 || z[1] > W - 18 || z[2] < y0 + 8 || z[2] > y0 + hs - 8) return; var tx = terme(z[0]), w = D.tw(ctx, tx, 15, 800), sgn = z[0] % 2 ? (z[1] >= C[0] ? 1 : -1) : (z[2] > C[1] + 4 ? 1 : -1); if (z[0] === 0) sgn = si >= 0 ? 1 : -1; var xl = z[1] + sgn * (w / 2 + 9); if (z[0] % 2 && (xl - w / 2 < 22 || xl + w / 2 > W - 22)) sgn = -sgn; D.T(ctx, tx, z[0] % 2 ? D.clamp(z[1] + sgn * (w / 2 + 9), 22 + w / 2, W - 22 - w / 2) : z[1], z[0] % 2 ? z[2] : D.clamp(z[2] + sgn * 15, y0 + 14, y0 + hs - 14), {s: 15, w: 800, c: z[3], halo: true}); });
        var F = [D.lerp(Q[nb - 1][0], Q[nb][0], Math.min(1, fx - nb + 1)), D.lerp(Q[nb - 1][1], Q[nb][1], Math.min(1, fx - nb + 1))], dx = X(F[0]) - C[0], dy = Y(F[1]) - C[1];
        ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(C[0], C[1], 10.5, 0, 2 * PI); ctx.stroke(); ctx.restore(); perle(ctx, X(F[0]), Y(F[1]), 6.5, D.RED);
        var pr = Math.hypot(dx, dy) < 30, hv = si * (Math.abs(th) > 2.6 ? 1 : 1), et = Math.abs(th - PI) < 1e-6 ? "e^{iπ} = −1" : "e^{iθ}", we = D.tw(ctx, et, 17, 800), ex = C[0] - 16 - we / 2; D.T(ctx, et, D.clamp(ex, 20 + we / 2, W - 20 - we / 2), D.clamp(C[1] + (co < -0.3 || si < 0 ? -17 : 19), y0 + 34, y0 + hs - 14), {s: 17, w: 800, c: D.RED, halo: true});
        if (!pr && fx > 0.98) D.T(ctx, "S_{" + Math.max(1, N) + "}", D.clamp(X(F[0]) + (F[0] < 0 ? -18 : 18), 30, W - 30), D.clamp(Y(F[1]) + (F[1] < 0 ? 17 : -17), y0 + 16, y0 + hs - 16), {s: 15, w: 800, c: D.INK, halo: true}); if (!on) D.appel(ctx, C[0], C[1], 12, D.RED, st.T); }
      /* écart selon N, échelle logarithmique */
      function barres(){ D.card(ctx, 10, yb, W - 20, hb); var L = 52, R = W - 20, T = yb + 34, Bm = yb + hb - 24, lo = -9, hi = 2, pw = (R - L) / 16, Yl = function(v){ return Bm - (D.clamp(v, lo, hi) - lo) / (hi - lo) * (Bm - T); }; G.ax = function(p){ return (p - L) / pw + 0.5; };
        D.fit(ctx, ["écart entre S_{N} et e^{iθ}, selon N (échelle log)", "écart selon N (échelle log)"], 23, yb + 17, W - 46, {s: 14, w: 800, a: "left"}); [[1, "10"], [0, "1"], [-3, "10^{−3}"], [-6, "10^{−6}"], [-9, "10^{−9}"]].forEach(function(g){ if (g[0] === 1) return; D.raw(ctx, function(){ D.line(ctx, [[L, Yl(g[0])], [R, Yl(g[0])]], dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)", 1); }); D.T(ctx, g[1], L - 7, Yl(g[0]), {s: 13.6, w: 700, c: D.MUT, a: "right"}); });
        for (var q = 1; q <= 16; q++){ var e = ecart(th, q), vu2 = !on || q <= N, x = L + (q - 0.5) * pw, yy = Yl(Math.log10(Math.max(e, 1e-16))), me = q === N; if (vu2){ D.raw(ctx, function(){ var cn = D.nt(ctx, me ? D.RED : D.BLUE); D.rr(ctx, x - pw * 0.36, yy, pw * 0.72, Math.max(2, Bm - yy), Math.min(4, (Bm - yy) / 2)); ctx.fillStyle = D.lin(ctx, x - pw * 0.36, 0, x + pw * 0.36, 0, [[0, D.shade(cn, 0.25)], [1, cn]]); ctx.globalAlpha *= me ? 1 : 0.55; ctx.fill(); ctx.globalAlpha /= me ? 1 : 0.55; }); } if (!mob || q % 2 || me && !(q % 2)) { if (!mob || me || Math.abs(q - N) > 1) D.T(ctx, q, x, Bm + 12, {s: me ? 14 : 12.5, w: me ? 800 : 700, c: me ? D.RED : D.MUT}); } } D.raw(ctx, function(){ D.line(ctx, [[L, Bm], [R, Bm]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); }
      /* cases et note */
      var SN = serie(th, N)[N], e1 = ecart(th, N), ca1 = on && (t < 11 || t >= 14.3 && t < 16); ro.set(0, ca1 ? "?" : cs(co, si).replace(/^= /, "")); ro.set(1, (sg(co, 4) + D.nz(Math.abs(co) < 5e-5 ? 0 : co, 4)).replace(/^= /, "")); ro.set(2, (sg(si, 4) + D.nz(Math.abs(si) < 5e-5 ? 0 : si, 4)).replace(/^= /, "")); ro.set(3, ta ? cs(SN[0], SN[1]).replace(/^= /, "") : "—"); ro.set(4, ta ? er(e1) : "—");
      if (on) nt(t < 4 ? "Le point rouge a pour partie réelle cos θ (en bleu) et pour partie imaginaire sin θ (en vert). À droite et en bas, on voit déjà ses deux ombres." : t < 14.3 ? "La même figure, vue de face, de côté puis d'en haut : rien ne change, sauf l'endroit d'où tu regardes." : t < 18.5 ? "π radians = 180° : le point e<sup>iπ</sup> est diamétralement opposé à 1, donc e<sup>iπ</sup> = −1, ou e<sup>iπ</sup> + 1 = 0." : "e<sup>iπ</sup> = Σ (iπ)ᵏ/k!. Multiplier par i tourne de 90° : les termes vont à droite, en haut, à gauche, en bas. Le quotient de deux termes successifs, π/k, finit par être petit : la ligne brisée converge.");
      else if (!ta) nt(Math.abs(th - PI) < 1e-6 ? "e<sup>iπ</sup> = −1 : un demi-tour sur le cercle unité." : "cos θ est l'ombre du point sur le sol, sin θ son ombre sur le mur. De face, on voit le cercle ; de côté, la sinusoïde ; d'en haut, le cosinus. Glisse la figure pour la faire tourner.", "ok");
      else nt("Les termes bleus (k pair) s'additionnent en cos θ = 1 − θ²/2! + θ⁴/4! − …, les verts (k impair) en sin θ = θ − θ³/3! + θ⁵/5! − … " + (Math.abs(th) > 4 ? "Pour un grand θ, les premiers termes sont énormes : il faut plus de termes." : "Ajoute des termes, ou glisse le point rouge sur le cercle."), "ok");
    }
    voir(); drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var q = Math.min(1, dt * 6), tc = st.th < -1e-9 ? -PI : st.th > 1e-9 ? PI : st.tc >= 0 ? PI : -PI; if (Math.abs(tc - st.tc) > 0.01){ st.tc += (tc - st.tc) * Math.min(1, dt * 9); st.wake = Math.max(st.wake, 0.4); } else st.tc = tc;
        if (st.vise){ st.a += (st.vise[0] - st.a) * q; st.b += (st.vise[1] - st.b) * q; st.wake = Math.max(st.wake, 0.4); if (Math.abs(st.vise[0] - st.a) + Math.abs(st.vise[1] - st.b) < 0.004){ st.a = st.vise[0]; st.b = st.vise[1]; st.vise = null; } }
        if (st.nf !== st.n){ var d = st.n - st.nf, m = dt * Math.max(3, Math.abs(d) * 3); st.nf = Math.abs(d) <= m ? st.n : st.nf + (d > 0 ? m : -m); st.wake = Math.max(st.wake, 0.4); }
        if (st.run && !st.drag){ var v = st.th + 0.8 * dt; if (v > LIM) v = -LIM; st.th = Math.round(v * 1000) / 1000; sync(); st.wake = 6; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 um-c06-euler-exponentielle> */

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 5. équation du second degré (refonte vague 7, 28/12/2026) : la parabole au-dessus du plan complexe, même axe des x ; Δ commande la rencontre des racines puis leur départ vers ±i ---------- */
SFA.sim({
  id:"um-c06-equation-second-degre", ch:"c06", titre:"Équation du second degré : quand le discriminant devient négatif", tag:"Nombres complexes",
  resume:"La parabole monte : ses deux racines se rapprochent, se rencontrent quand Δ = 0, puis quittent l'axe réel et partent dans le plan complexe, l'une vers le haut, l'autre vers le bas.",
  but:"Glisse le curseur Δ, le sommet de la parabole ou une racine. Les deux dessins ont le même axe horizontal : ce qui se passe sur la parabole se lit juste en dessous, dans le plan complexe. Retourne ensuite la parabole autour de son sommet pour voir d'où vient la partie imaginaire.",
  aRetenir:"Δ = b² − 4ac. Si Δ > 0 : deux racines réelles z = (−b ± √Δ)/(2a). Si Δ = 0 : une racine double −b/(2a). Si Δ < 0 : deux racines complexes conjuguées z = (−b ± i√(−Δ))/(2a). Dans tous les cas, leur somme vaut −b/a et leur produit c/a.",
  piege:"Δ < 0 ne veut pas dire « pas de solution » : il n'y en a pas dans ℝ, mais il y en a deux dans ℂ. Elles sont conjuguées parce que a, b et c sont réels ; avec des coefficients complexes, ce n'est plus garanti.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, drag:null, oth:0, fl:0, qt:0, yl:-10, yh:18, gr:40, run:false, seen:null, def:null}, G = {}, tick = M.clock(), L1 = M.placer(), L2 = M.placer(), CB = [[2, 1], [-1, 2], [1, 3], [-2, 2]], ci = -1;
    var sa = k.slider("a", -3, 3, 0.5, 1, "", stop), sb = k.slider("b", -8, 8, 0.5, -4, "", stop), sc = k.slider("c", -8, 13, 0.5, -5, "", stop);
    k.button("Faire monter c", function(){ stop(); if (sc.value >= 12.9) sc.set(-8); st.run = true; }, true);
    var demo = M.demo(k, [{d:24.6, f:acte}], function(){ st.run = false; st.def = null; st.seen = null; });
    k.button("Défi : place les racines", function(){ stop(); ci = (ci + 1) % CB.length; st.def = CB[ci]; tf.set(false); sa.set(1); sb.set(0); sc.set(-4); st.seen = null; });
    var tf = k.toggle("Retourner la parabole (d'où vient la partie imaginaire ?)", false, stop);
    var ro = k.readouts(["Discriminant Δ", "Racine z<sub>1</sub>", "Racine z<sub>2</sub>", "Somme = −b/a", "Produit = c/a"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } }
    function r1(v){ return Math.round(v * 10) / 10; } function r5(v){ return Math.round(v * 2) / 2; }
    function acte(t){ sa.set(1); sb.set(-4); sc.set(r1(M.keys(t, [[0, -5], [1.4, -4], [5.4, 4], [7.4, 4], [11.4, 13]]))); tf.set(t > 14.2 && t < 24); st.fl = M.e(t, 14.4, 16); st.qt = M.e(t, 18.9, 20.7); var q = sc.value;
      st.hd = t < 1.6 ? [["Et si Δ devient négatif ?"], ["on fait monter c dans z² − 4z + c = 0"]] : t < 11.4 ? marche(q === 4 ? 0 : q < 4 ? 1 : -1, 2) :
        t < 14.2 ? [["z = ", {t:"2 ± 3i", c:M.RD}], ["deux racines conjuguées, symétriques par rapport à l’axe réel", "deux racines conjuguées"]] :
        t < 16.4 ? [["D’où vient le 3 ?"], ["on retourne la parabole autour de son sommet"]] : t < 18.9 ? [["Elle coupe l’axe en ", {t:"2 ± 3", c:M.VI}], ["l’écart au milieu vaut √(−Δ)/(2a) = 6/2 = 3", "écart √(−Δ)/(2a) = 6/2 = 3"]] :
        t < 21.6 ? [{alt:[["× i : ", {t:"un quart de tour autour de 2", c:M.VI}], ["× i : ", {t:"un quart de tour", c:M.VI}]]}, ["l’écart ± 3 devient ± 3i, donc z = 2 ± 3i", "± 3 devient ± 3i, donc z = 2 ± 3i"]] : [["z = ", {t:"2 ± 3i", c:M.RD}], ["pas de racine réelle, mais deux racines complexes", "deux racines complexes"]]; }
    /* titres fixes pendant que c monte : les nombres se lisent en bas */
    function marche(sg, x0){ return sg > 0 ? [["Les racines ", {t:"se rapprochent", c:M.BL}], ["c augmente, la parabole monte"]] : sg === 0 ? [["Elles se rencontrent : ", {t:"z " + M.eq(x0, 2) + " " + M.n(x0, 2), c:M.VI}], ["racine double : la parabole touche l’axe"]] : [["Elles quittent ", {t:"l’axe réel", c:M.RD}], ["l’une monte, l’autre descend, à la même distance de l’axe", "l’une monte, l’autre descend"]]; }
    function rac(){ var a = sa.value, b = sb.value, q = sc.value, d = b * b - 4 * a * q; if (Math.abs(a) < 1e-9) return null; var x0 = -b / (2 * a), w = Math.sqrt(Math.abs(d)) / (2 * Math.abs(a)); if (Math.abs(d) < 1e-9){ d = 0; w = 0; } return {a:a, b:b, c:q, d:d, x0:x0, w:w, k:q - b * b / (4 * a), z:d >= 0 ? [[x0 + w, 0], [x0 - w, 0]] : [[x0, w], [x0, -w]]}; }
    function pol(a, b, q, v){ var s = M.lin([M.n(a, 2), M.n(b, 2)], [v + "²", v], "").replace(/ = $/, ""); if (s === "0") return M.n(q, 2); return Math.abs(q) < 1e-9 ? s : s + M.sgn(q, 2); }
    function pm(p, q){ var A = M.n(p, 2), B = M.n(q, 2), i = B === "1" ? "i" : B + "i"; return A === "0" ? "±" + i : A + " ± " + i; }
    function poseRac(p, q){ var a = sa.value; if (Math.abs(q) > 0.3){ sb.set(r5(-2 * a * p)); sc.set(r5(a * (p * p + q * q))); st.oth = p; } else { sb.set(r5(-a * (p + st.oth))); sc.set(r5(a * p * st.oth)); } }
    c.ptr(function(t, p){ var A = G.A, B = G.B, R = rac(); if (!A) return;
      if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t !== "drag") return;
        if (st.drag === "V"){ var x = D.clamp(A.ix(p.x), -6, 6), y = D.clamp(A.iy(p.y), -20, 20), b = r5(-2 * R.a * x); sb.set(b); sc.set(r5(y + b * b / (4 * R.a))); }
        else if (st.drag === "K"){ var d = D.clamp((p.x - G.g0) / G.gw, -1, 1) * st.gr; if (Math.abs(d) < st.gr * 0.03) d = 0; if (R) sc.set(d === 0 && Math.abs(R.a) > 0 ? R.b * R.b / (4 * R.a) : r5((R.b * R.b - d) / (4 * R.a))); }
        else poseRac(D.clamp(B.ix(p.x), -7, 7), B.iy(p.y)); k.redraw(); return; }
      var L = [["V", G.V], ["K", G.K], ["z", G.z1], ["y", G.z2]].filter(function(z){ return z[1]; }).map(function(z){ return [z[0], Math.hypot(z[1][0] - p.x, z[1][1] - p.y)]; }).sort(function(u, v){ return u[1] - v[1]; }), hit = L.length && L[0][1] < 32 ? L[0][0] : null;
      if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; tf.set(tf.value && hit === "K"); if (R) st.oth = R.d >= 0 ? R.z[hit === "z" ? 1 : 0][0] : R.x0; } });
    function t0(a, b){ return demo.t >= a && demo.t < b; } var oc = sc.el.parentNode.querySelector("output");
    function render(ctx, W){
      var R = rac(), HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, dt = st.dt || 0.02, a = sa.value, b = sb.value, q = sc.value, xg = 48, xd = W - 24, PW = xd - xg, i;
      if (!demo.on){ var on = tf.value && R && R.d < 0; st.fl = on ? Math.min(1, st.fl + dt / 1.2) : Math.max(0, st.fl - dt / 0.4); st.qt = on && st.fl >= 1 ? Math.min(1, st.qt + dt / 1.6) : on ? 0 : Math.max(0, st.qt - dt / 0.3); }
      if (oc && !M.ex(q, 1)) oc.textContent = (M.ex(q, 2) ? "" : "≈ ") + M.n(q, 2);   /* c calé sur Δ = 0 : la valeur affichée n’est pas arrondie au pas du curseur */
      var bouge = R && R.d !== 0 && (demo.on && t0(0.05, 11.4) && q !== 13 || st.run), ex = R && M.ex(R.x0, 2) && M.ex(R.w, 2) && !bouge, eqc = M.ex(q, 2) ? "= " : "≈ ", eg = ex ? "= " : "≈ ", rr = R ? [R.x0 - R.w, R.x0 + R.w] : [], dl = R ? M.n(R.d, 2) : "";
      var but = st.def, okd = but && R && R.d < 0 && Math.abs(R.x0 - but[0]) < 0.03 && Math.abs(R.w - but[1]) < 0.03;
      function w2(v){ return bouge ? M.nf(v, 2) : M.n(v, 2); }
      /* chaque racine a son propre signe, = ou ≈ */
      function sg1(v){ return !bouge && M.ex(v, 2) ? "= " : "≈ "; } function deux(){ var g = sg1(rr[0]), h = sg1(rr[1]); return [g, {t:w2(rr[0]), c:M.BL}, " ou " + (g === h ? "" : "z " + h), {t:w2(rr[1]), c:M.BL}]; }
      if (!hd){
        if (!R) hd = [["a = 0 : premier degré"], [Math.abs(b) < 1e-9 ? "plus d’inconnue : ce n’est plus une équation du second degré" : "une seule racine : z " + M.eq(-q / b, 2) + " " + M.n(-q / b, 2)], {t:"a ≠ 0 !", c:M.AM}];
        else if (but) hd = okd ? [[{t:"Réussi : ", c:M.GR}, pol(R.a, R.b, R.c, "z") + " = 0"], ["somme des racines −b/a = " + M.n(-R.b / R.a, 2) + ", produit c/a = " + M.n(R.c / R.a, 2), "somme −b/a = " + M.n(-R.b / R.a, 2) + ", produit c/a = " + M.n(R.c / R.a, 2)], {t:"racines " + pm(but[0], but[1]), c:M.GR}] : [["Défi : racines ", {t:pm(but[0], but[1]), c:M.AM}], ["glisse une racine jusqu’à sa cible, ou règle b et c", "glisse une racine jusqu’à sa cible"]];
        else if (st.run) hd = R.a > 0 || R.d === 0 ? marche(R.d > 0 ? 1 : R.d < 0 ? -1 : 0, R.x0) : R.d < 0 ? [["Les racines reviennent vers ", {t:"l’axe réel", c:M.RD}], ["c augmente, la parabole monte"]] : [["Les racines ", {t:"s’écartent", c:M.BL}], ["c augmente, la parabole monte"]];
        else if (R.d > 0) hd = [["z "].concat(deux()), ["Δ > 0 : la parabole coupe l’axe deux fois"]];
        else if (R.d === 0) hd = [["z " + (M.ex(R.x0, 2) ? "= " : "≈ "), {t:M.n(R.x0, 2), c:M.VI}], ["racine double : la parabole touche l’axe sans le traverser", "racine double : la parabole touche l’axe"]];
        else hd = [["z " + eg, {t:bouge ? M.n(R.x0, 2) + " ± " + M.nf(R.w, 2) + "i" : pm(R.x0, R.w), c:M.RD}], ["Δ < 0 : les racines ont quitté l’axe réel"]]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), yb = 500; D.card(ctx, 10, y0, W - 20, yb - y0);
      var CZ = !R ? D.MUT : R.d > 0 ? M.BL : R.d === 0 ? M.VI : M.RD;
      /* vue commune aux deux repères : même échelle horizontale */
      var T1 = y0 + 30, B1 = T1 + 160, T2 = B1 + 12, B2 = yb - 26, hu = [0]; if (R) hu = hu.concat([R.x0 - 3, R.x0 + 3, R.x0 - R.w, R.x0 + R.w]); if (but) hu = [-4, 4]; var lo = Math.min.apply(0, hu), hi = Math.max.apply(0, hu);
      var im = Math.max(3, R && R.d < 0 ? R.w : 0), v = M.vue(st, {cx:(lo + hi) / 2, cy:0, u:D.clamp(Math.min(PW / (hi - lo + 1.6), (B2 - T2) / 2 / (im * 1.14 + 0.2)), 4, 60)}, dt, !!st.drag);
      var bas = R && R.a < 0, kk = R ? R.k * 1.25 : 0, yl = Math.min(bas ? -18 : -10, kk), yh = Math.max(bas ? 10 : 18, kk), qv = 1 - Math.exp(-dt * 5); if (!st.drag){ st.yl += (yl - st.yl) * qv; st.yh += (yh - st.yh) * qv; } var hw = PW / 2 / v.u;
      M.txt(ctx, ["y " + eqc + pol(a, b, q, "x")], xg, y0 + 16, 16, PW * 0.6, {a:"left", c:M.AM}); D.T(ctx, "même axe des x", xd, y0 + 16, {s:13, w:700, c:D.MUT, a:"right"});
      var A = G.A = M.axes(ctx, {L:xg, R:xd, T:T1, B:B1, x0:v.cx - hw, x1:v.cx + hw, y0:st.yl, y1:st.yh, py:26, sx:M.step(16 / v.u), nx:false, yl:"y"}), B = G.B = M.plane(ctx, {L:xg, R:xd, T:T2, B:B2, cx:v.cx, cy:0, u:v.u, xl:"Re", yl:"Im"});
      L1.start(A); L2.start(B); G.V = G.z1 = G.z2 = null;
      if (R){
        var lw3 = null, X0 = A.X(R.x0), f = function(x){ return a * x * x + b * x + q; }, fl = st.fl, cf = Math.cos(Math.PI * D.ease(fl));
        /* chemin déjà parcouru par les racines */
        var s = st.seen; if (!s || s.a !== a || s.b !== b) s = st.seen = {a:a, b:b, lo:R.d, hi:R.d}; s.lo = Math.min(s.lo, R.d); s.hi = Math.max(s.hi, R.d);
        M.clip(ctx, B, function(){ ctx.save(); ctx.globalAlpha *= 0.3; if (s.hi > 0){ var wh = Math.sqrt(s.hi) / 2 / Math.abs(a), wl = s.lo > 0 ? Math.sqrt(s.lo) / 2 / Math.abs(a) : 0; [-1, 1].forEach(function(g){ D.line(ctx, [[B.X(R.x0 + g * wl), B.Y(0)], [B.X(R.x0 + g * wh), B.Y(0)]], M.BL, 6); }); } if (s.lo < 0){ var ih = Math.sqrt(-s.lo) / 2 / Math.abs(a), il = s.hi < 0 ? Math.sqrt(-s.hi) / 2 / Math.abs(a) : 0; [-1, 1].forEach(function(g){ D.line(ctx, [[B.X(R.x0), B.Y(g * il)], [B.X(R.x0), B.Y(g * ih)]], M.RD, 6); }); } ctx.restore(); });
        /* liaisons verticales entre les deux dessins */
        if (R.d > 0) R.z.forEach(function(z){ var x = A.X(z[0]); if (x > xg && x < xd){ M.dotline(ctx, x, A.Y(0), x, B.Y(0), M.BL, 1.6); L2.seg(x, A.Y(0), x, B.Y(0)); } });
        else if (X0 > xg && X0 < xd){ M.dotline(ctx, X0, A.Y(R.k), X0, B.Y(0), fl > 0 ? M.VI : M.AM, 1.6); L2.seg(X0, A.Y(R.k), X0, B.Y(0)); }
        M.curve(ctx, A, f, [[A.x0, A.x1]], M.AM, 3.6, {n:260, al:fl > 0 ? 0.35 : 1});
        if (fl > 0) M.curve(ctx, A, function(x){ return R.k + cf * (f(x) - R.k); }, [[A.x0, A.x1]], M.VI, 3.2, {n:260});
        /* parabole retournée : elle coupe l'axe en x0 ± w ; un quart de tour envoie ces points sur les racines */
        if (fl >= 0.999 && R.d < 0){ var ag = st.qt * Math.PI / 2, rw = R.w * B.u, OX = B.X(R.x0), OY = B.Y(0); [-1, 1].forEach(function(g){ var x = A.X(R.x0 + g * R.w); if (x > xg && x < xd){ M.dotline(ctx, x, A.Y(0), x, B.Y(0), M.VI, 1.5); M.dot(ctx, x, A.Y(0), M.VI, 5.5); } });
          M.clip(ctx, B, function(){ [0, Math.PI].forEach(function(g){ D.arrow(ctx, OX, OY, OX + rw * Math.cos(g + ag), OY - rw * Math.sin(g + ag), M.VI, 3.4, 12); if (st.qt > 0) M.arc(ctx, OX, OY, rw, g, g + ag, M.VI, 2, true, [5, 4]); }); }); [0, Math.PI].forEach(function(g){ L2.seg(OX, OY, OX + rw * Math.cos(g + ag), OY - rw * Math.sin(g + ag)); var P = [], j; for (j = 0; j <= 8; j++) P.push([OX + rw * Math.cos(g + ag * j / 8), OY - rw * Math.sin(g + ag * j / 8)]); if (st.qt > 0) L2.line(P); }); if (st.qt < 1) lw3 = function(){ L2.put(ctx, "e", (M.ex(R.w, 2) ? "" : "≈ ") + M.n(R.w, 2), OX + rw / 2 * Math.cos(ag), OY - rw / 2 * Math.sin(ag), {s:16, c:M.VI, g:ag + Math.PI / 2, r:6}); }; }
        /* sommet et racines sur la parabole */
        var VY = A.Y(R.k); if (R.d >= 0) R.z.forEach(function(z){ var x = A.X(z[0]); if (x > xg && x < xd) M.dot(ctx, x, A.Y(0), CZ, 6); });
        if (X0 > xg - 2 && X0 < xd + 2 && VY > T1 - 2 && VY < B1 + 2){ G.V = [X0, VY]; if (demo.on || R.d === 0) M.dot(ctx, X0, VY, R.d === 0 ? CZ : M.AM, 6); else M.grabIn(ctx, A, X0, VY, M.AM, st.T, "v"); }
        /* racines dans le plan complexe */
        var P = R.z.map(function(z){ return [B.X(z[0]), B.Y(z[1])]; }); if (R.d < 0){ M.dotline(ctx, P[0][0], P[0][1], P[1][0], P[1][1], M.RD, 1.6); L2.seg(P[0][0], P[0][1], P[1][0], P[1][1]); }
        if (but) [1, -1].forEach(function(g){ var x = B.X(but[0]), y = B.Y(g * but[1]); M.ring(ctx, x, y, 14, okd ? M.GR : M.AM, 2.4, okd ? null : [5, 4]); L2.disc(x, y, 14); });
        P.forEach(function(p, j){ if (p[0] < xg - 1 || p[0] > xd + 1) return; if (demo.on || R.d === 0) M.dot(ctx, p[0], p[1], CZ, 8); else M.grabIn(ctx, B, p[0], p[1], CZ, st.T + j, "2"); G[j ? "z2" : "z1"] = p; if (demo.on || R.d === 0) L2.disc(p[0], p[1], 9); else L2.grab(p[0], p[1], "2"); });
        if (R.d === 0) L2.put(ctx, "zd", "z₁ = z₂", P[0][0], P[0][1], {s:17, c:CZ, g:0.42, r:13}); else P.forEach(function(p, j){ if (p[0] > xg && p[0] < xd) L2.put(ctx, "z" + (j + 1), j ? "z₂" : "z₁", p[0], p[1], {s:17, c:CZ, g:R.d > 0 ? (j ? 2.4 : 0.75) : j ? -0.4 : Math.PI, r:15}); }); if (lw3) lw3();
      }
      if (!R && Math.abs(b) > 1e-9){ var zr = -q / b; M.curve(ctx, A, function(x){ return b * x + q; }, [[A.x0, A.x1]], M.AM, 3.6, {n:60}); if (A.X(zr) > xg && A.X(zr) < xd){ M.dotline(ctx, A.X(zr), A.Y(0), A.X(zr), B.Y(0), M.AM, 1.6); M.dot(ctx, A.X(zr), A.Y(0), M.AM, 6); M.dot(ctx, B.X(zr), B.Y(0), M.AM, 8); L2.disc(B.X(zr), B.Y(0), 9); L2.put(ctx, "z0", "z", B.X(zr), B.Y(0), {s:17, c:M.AM, g:0.75, r:13}); } }
      /* ---- le discriminant commande ---- */
      var yc = yb + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var gl = 30, gr = W - 30, gm = G.g0 = W / 2, gw = G.gw = (gr - gl) / 2, gy = yc + 34, tg = !R ? 40 : Math.abs(R.d) <= 40 ? 40 : Math.abs(R.d) <= 100 ? 100 : 250; if (!st.drag) st.gr += (tg - st.gr) * (1 - Math.exp(-dt * 6));
      D.raw(ctx, function(){ D.rr(ctx, gl, gy - 4, gw - 2, 8, 4); ctx.fillStyle = D.rgba(dk ? D.nhex(M.RD) : M.RD, dk ? 0.4 : 0.28); ctx.fill(); D.rr(ctx, gm + 2, gy - 4, gw - 2, 8, 4); ctx.fillStyle = D.rgba(dk ? D.nhex(M.BL) : M.BL, dk ? 0.4 : 0.28); ctx.fill(); }); D.line(ctx, [[gm, gy - 9], [gm, gy + 9]], D.INK, 2);
      if (R){ var gx = gm + D.clamp(R.d / st.gr, -1, 1) * gw, tt = "Δ = " + dl, tw = D.tagW(ctx, tt, {s:15}); D.line(ctx, [[gm, gy], [gx, gy]], CZ, 8); if (demo.on) M.dot(ctx, gx, gy, CZ, 8); else M.grab(ctx, gx, gy, CZ, st.T, "h"); G.K = [gx, gy]; D.tag(ctx, tt, D.clamp(gx, 20 + tw / 2, W - 20 - tw / 2), gy - 20, {s:15, c:CZ, stroke:CZ}); } else { G.K = null; D.T(ctx, "Δ n’a de sens que si a ≠ 0", gm, gy - 19, {s:14, c:D.MUT}); }
      var lw = (gr - gl) / 2 - 34, sg = R ? (R.d > 0 ? 1 : R.d < 0 ? -1 : 0) : 9; M.txt(ctx, ["Δ < 0 : conjuguées", "conjuguées"], gl, gy + 17, 13.5, lw, {a:"left", c:sg === -1 ? M.RD : D.MUT}); D.T(ctx, "double", gm, gy + 17, {s:13.5, w:800, c:sg === 0 ? M.VI : D.MUT}); M.txt(ctx, ["Δ > 0 : deux réelles", "deux réelles"], gr, gy + 17, 13.5, lw, {a:"right", c:sg === 1 ? M.BL : D.MUT});
      if (R){ var ng = R.d < 0, u1 = ng ? "−b ± i" : "−b ± ", u2 = M.n(-b, 1) + (ng ? " ± i" : " ± "), dv = M.n(2 * a, 1), rs = ng ? {t:bouge ? M.n(R.x0, 2) + " ± " + M.nf(R.w, 2) + "i" : pm(R.x0, R.w), c:CZ} : R.d === 0 ? {t:M.n(R.x0, 2), c:CZ} : null, mid = {n:[u2, {r:[M.n(Math.abs(R.d), 2)]}], d:[dv]};
        var fz = rs ? [" " + eg, rs] : sg1(rr[0]) === sg1(rr[1]) ? [" "].concat(deux()) : [",  z "].concat(deux()); M.FA(ctx, [["z = ", {n:[u1, {r:[ng ? "−Δ" : "Δ"]}], d:["2a"]}, " = ", mid].concat(fz), ["z = ", mid].concat(fz)], W / 2, yc + hc - 22, 16.5, {mw:W - 48}); }
      else M.txt(ctx, ["avec a = 0, l’équation est " + pol(0, b, q, "z") + " = 0"], W / 2, yc + hc - 19, 15, W - 48, {c:D.MUT});
      function ez(z){ return !bouge && M.ex(z[0], 3) && M.ex(z[1], 3) ? "" : "≈ "; } function cl(z){ return M.cx(z[0], z[1], 3); }
      ro.set(0, R ? dl : "—"); ro.set(1, R ? ez(R.z[0]) + cl(R.z[0]) : "—"); ro.set(2, R ? ez(R.z[1]) + cl(R.z[1]) : "—"); ro.set(3, R ? (M.ex(-b / a, 3) ? "" : "≈ ") + M.n(-b / a, 3) : "—"); ro.set(4, R ? (M.ex(q / a, 3) ? "" : "≈ ") + M.n(q / a, 3) : "—");
      note(!R ? "Avec a = 0, le terme en z² disparaît : l'équation n'est plus du second degré." : R.d < 0 ? "Partie réelle : " + (M.ex(R.x0, 3) ? "" : "≈ ") + M.n(R.x0, 3) + ", l'abscisse du sommet. Partie imaginaire : ± √(−Δ)/(2|a|)" + (M.ex(R.w, 3) ? " = " : " ≈ ") + M.n(R.w, 3) + ", la moitié de l'écart que la parabole retournée découpe sur l'axe. Pourquoi : pour z = " + M.n(R.x0, 2) + " + iu, " + pol(a, b, q, "z") + " " + (M.ex(R.k, 2) && M.ex(R.x0, 2) && M.ex(q, 2) ? "=" : "≈") + " " + (Math.abs(R.k) < 5e-3 ? "" : M.n(R.k, 2)) + (a > 0 ? " − " : " + ") + (Math.abs(a) === 1 ? "" : M.n(Math.abs(a), 1)) + "u²." : R.d === 0 ? "Δ = 0 : c'est le passage entre les deux cas. Une seule racine, comptée deux fois." : "Δ > 0 : les racines se lisent là où la parabole coupe l'axe. Leur milieu est l'abscisse du sommet, −b/(2a).", !R ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ var v = r1(sc.value + 1e-9), n = (st.rc == null || Math.abs(st.rc - sc.value) > 0.2 ? sc.value : st.rc) + dt * 2.2; if (n >= 13){ n = 13; st.run = false; } st.rc = n; sc.set(r1(n)); } paint(); }).play();
  }
});
})();
