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
  if (o.bg !== false){ ctx.fillStyle = o.bg || "#fff"; ctx.fillRect(bx, by, bw, bh); }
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
function box3(v, a, col){ /* chemin x, y, z vers le point a */
  v.line([0, 0, 0], [a[0], 0, 0], col, 1.2, [4, 3]); v.line([a[0], 0, 0], [a[0], a[1], 0], col, 1.2, [4, 3]); v.line([a[0], a[1], 0], [a[0], a[1], a[2]], col, 1.2, [4, 3]);
}
function patch(v, n, d, L, fill, stroke){ /* morceau de plan n·x = d */
  var nn = U3.dot3(n, n), p0 = U3.mul3(n, d / nn), h = Math.abs(n[2]) > 0.9 * Math.sqrt(nn) ? [1, 0, 0] : [0, 0, 1], e1 = U3.cross3(n, h), l1 = U3.norm3(e1); e1 = U3.mul3(e1, 1 / l1);
  var e2 = U3.cross3(n, e1); e2 = U3.mul3(e2, 1 / U3.norm3(e2));
  function P(a, b){ return U3.add3(p0, U3.add3(U3.mul3(e1, a * L), U3.mul3(e2, b * L))); }
  v.poly([P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], fill, stroke, 1.4);
  for (var g = -0.5; g <= 0.5; g += 0.5){ v.line(P(g * 2, -1), P(g * 2, 1), "rgba(30,63,143,.18)", 1); v.line(P(-1, g * 2), P(1, g * 2), "rgba(30,63,143,.18)", 1); }
}
var U3 = UMB;

/* ---------- 1. vecteurs dans l'espace ---------- */
SFA.sim({
  id:"um-c07-vecteurs-3d", ch:"c07", titre:"Vecteurs de l'espace : composantes, somme et norme", tag:"Vecteurs et droites",
  resume:"Construis u et v dans l'espace, fais tourner la scène à la souris, observe u + v, u − v et λu.",
  but:"Règle les coordonnées de u (bleu) et v (violet). Fais tourner la vue en faisant glisser la souris sur le dessin. La somme est la diagonale du parallélogramme ; la norme est la longueur de la flèche (Pythagore deux fois).",
  aRetenir:"‖u‖ = √(x² + y² + z²). u + v = (x₁+x₂ ; y₁+y₂ ; z₁+z₂) : on additionne composante par composante. λu garde la direction (ou l'inverse si λ < 0) et multiplie la norme par |λ|.",
  piege:"‖u + v‖ ≠ ‖u‖ + ‖v‖ en général : l'égalité n'a lieu que si u et v sont de même sens (inégalité triangulaire).",
  build:function(k, S){
    var U = UMB, C = U.C, fx = U.fx, c = k.canvas(0, {ratio:0.72}), V = U.View3(k, c, {range:5.4, az:0.9, el:0.45}); V.attach();
    function sn(x){ return Math.round(x * 2) / 2; }
    var ux = k.slider("u : x", -4, 4, 0.5, 3, ""), uy = k.slider("u : y", -4, 4, 0.5, 1, ""), uz = k.slider("u : z", -4, 4, 0.5, 2, "");
    var vx = k.slider("v : x", -4, 4, 0.5, -1, ""), vy = k.slider("v : y", -4, 4, 0.5, 3, ""), vz = k.slider("v : z", -4, 4, 0.5, 1, "");
    var sl = k.slider("Facteur λ", -2, 2, 0.1, 1.5, "");
    V.handles.push({col:C.blue, get:function(){ return [ux.value, uy.value, uz.value]; }, set:function(x, y){ ux.set(sn(x)); uy.set(sn(y)); }});
    V.handles.push({col:C.violet, get:function(){ return [vx.value, vy.value, vz.value]; }, set:function(x, y){ vx.set(sn(x)); vy.set(sn(y)); }});
    var TG = [[2, 4, 3], [-1, 3, 2], [3, -2, 4], [0, 4, -2]], ti = 0;
    var df = k.toggle("Défi : atteindre la cible u + v = T", false);
    k.button("Nouvelle cible", function(){ ti = (ti + 1) % TG.length; df.set(true); });
    var ts = k.toggle("Somme u + v", true), td = k.toggle("Différence u − v", false), tl = k.toggle("Multiple λu", false), tc = k.toggle("Composantes de u", true);
    var ro = k.readouts(["‖u‖", "‖v‖", "u + v", "‖u + v‖", "u − v", "λu"]); var nt = k.note("", "ok");
    k.draw(function(){
      c.clear(); V.fit(); var u = [ux.value, uy.value, uz.value], w = [vx.value, vy.value, vz.value], s = U.add3(u, w), df = U.sub3(u, w), lu = U.mul3(u, sl.value), O = [0, 0, 0];
      V.axes(5, null, {step:1});
      if (tc.value) box3(V, u, "rgba(30,63,143,.5)");
      if (ts.value){ V.poly([O, u, s, w], "rgba(91,33,182,.08)", "rgba(91,33,182,.35)", 1); V.line(u, s, "rgba(91,33,182,.5)", 1.2, [4, 3]); V.line(w, s, "rgba(30,63,143,.5)", 1.2, [4, 3]); V.arrow(O, s, C.red, 3, "u+v"); }
      if (td.value) V.arrow(w, u, C.green, 2.4, "u−v");
      if (tl.value) V.arrow(O, lu, C.amber, 2.4, "λu");
      V.arrow(O, u, C.blue, 3, "u"); V.arrow(O, w, C.violet, 3, "v"); V.hand();
      var nu = U.norm3(u), nv = U.norm3(w), ns = U.norm3(s), gdone = false;
      if (df.value){ var T = TG[ti]; gdone = U.norm3(U.sub3(s, T)) < 0.01; V.dot(T, 7, gdone ? C.green : C.amber, "cible T", 12, -12); V.line(s, T, gdone ? C.green : "rgba(180,83,9,.6)", 1.6, [4, 3]); }
      ro.set(0, fx(nu, 3)); ro.set(1, fx(nv, 3)); ro.set(2, U.v3s(s, 1)); ro.set(3, fx(ns, 3)); ro.set(4, U.v3s(df, 1)); ro.set(5, U.v3s(lu, 2));
      if (df.value){ var T2 = TG[ti]; nt.set(gdone ? "Bravo : u + v = " + U.v3s(T2, 0) + ". Remarque qu'une infinité de couples (u ; v) conviennent." : "Cible T = " + U.v3s(T2, 0) + ". Il manque " + U.v3s(U.sub3(T2, s), 1) + " à u + v. Glisse la pointe d'une flèche (ou les curseurs).", gdone ? "ok" : "warn"); }
      else nt.set(nu + nv - ns < 1e-6 && nu > 0 && nv > 0 ? "‖u + v‖ = ‖u‖ + ‖v‖ : u et v ont le même sens." : "Inégalité triangulaire : ‖u + v‖ = " + fx(ns, 2) + " ≤ ‖u‖ + ‖v‖ = " + fx(nu + nv, 2) + ".", "ok");
    });
  }
});

/* ---------- 2. produit scalaire ---------- */
/* <v8 um-c07-produit-scalaire> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux flèches dans l'espace, puis face à leur plan ; u·v = longueur de u × ombre de v = aire (signée) d'un rectangle */
var M = D.M, H = 620, n2 = function(v){ return D.nz(Math.abs(v) < 5e-9 ? 0 : v, 2); };
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; } function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function nor(a){ return Math.sqrt(dot(a, a)); }
function cro(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
/* caméra = matrice [droite, haut, vers l'œil] ; passage d'une vue à l'autre par quaternions */
function m2q(m){ var t = m[0][0] + m[1][1] + m[2][2], s; if (t > 0){ s = Math.sqrt(t + 1) * 2; return [s / 4, (m[2][1] - m[1][2]) / s, (m[0][2] - m[2][0]) / s, (m[1][0] - m[0][1]) / s]; } if (m[0][0] > m[1][1] && m[0][0] > m[2][2]){ s = Math.sqrt(1 + m[0][0] - m[1][1] - m[2][2]) * 2; return [(m[2][1] - m[1][2]) / s, s / 4, (m[0][1] + m[1][0]) / s, (m[0][2] + m[2][0]) / s]; } if (m[1][1] > m[2][2]){ s = Math.sqrt(1 + m[1][1] - m[0][0] - m[2][2]) * 2; return [(m[0][2] - m[2][0]) / s, (m[0][1] + m[1][0]) / s, s / 4, (m[1][2] + m[2][1]) / s]; } s = Math.sqrt(1 + m[2][2] - m[0][0] - m[1][1]) * 2; return [(m[1][0] - m[0][1]) / s, (m[0][2] + m[2][0]) / s, (m[1][2] + m[2][1]) / s, s / 4]; }
function q2m(q){ var w = q[0], x = q[1], y = q[2], z = q[3]; return [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]; }
function slerp(a, b, u){ var d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = d < 0 ? -1 : 1, t = Math.acos(Math.min(1, Math.abs(d))), k0, k1; if (t < 1e-4){ k0 = 1 - u; k1 = u * s; } else { k0 = Math.sin((1 - u) * t) / Math.sin(t); k1 = s * Math.sin(u * t) / Math.sin(t); } return a.map(function(v, i){ return v * k0 + b[i] * k1; }); }
SFA.sim({
  id:"um-c07-produit-scalaire", ch:"c07", titre:"Le produit scalaire : projection et angle", tag:"Vecteurs et droites",
  resume:"u·v est la longueur de u multipliée par l'ombre de v sur u : une aire, positive, nulle ou négative selon l'angle.",
  but:"Attrape la pointe de v et fais-la tourner : son ombre sur u (en vert) change, et l'aire du rectangle aussi. C'est u·v. Dans la vue « Dans l'espace », fais glisser l'image pour tourner autour des deux flèches.",
  aRetenir:"u·v = x₁x₂ + y₁y₂ + z₁z₂ = ‖u‖‖v‖cos θ. Projection de v sur u : (u·v/‖u‖²)·u. u·v = 0 ⇔ u ⟂ v (pour deux vecteurs non nuls, θ = 90°). Signe : positif si θ est aigu, négatif si θ est obtus.",
  piege:"Le produit scalaire est un nombre, pas un vecteur ; u·v = 0 n'implique pas que u ou v soit nul.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, drag = null, wake = 3, az = 0.45, el = 0.35, f = 1, last2 = [0, 0, 1], box = null;
    var vu = k.seg("Vue", [["plan", "Face au plan de u et v"], ["espace", "Dans l'espace"]], "plan", function(){ stop(1); });
    var nom = ["x", "y", "z"], su = nom.map(function(a, i){ return k.slider("u : " + a, -4, 4, 0.5, [3, 1, 0][i], "", stop); }), sv = nom.map(function(a, i){ return k.slider("v : " + a, -4, 4, 0.5, [1, 3, 2][i], "", stop); });
    k.button("Rendre v ⟂ u", function(){ stop(); var n = dot(u, u); if (n < 1e-9) return; var r = add(v, mul(u, -dot(u, v) / n)); if (nor(r) < 1e-6) r = mul(per(mul(u, 1 / Math.sqrt(n))), 3); pose(sv, r); }, true);
    k.button("v ∥ u (v = u)", function(){ stop(); pose(sv, u); });
    var demo = D.demo(k, function(){ vu.set("plan"); drive(0); }), ro = k.readouts(["u·v (coordonnées)", "‖u‖‖v‖cos θ", "Angle θ", "Projection scalaire", "‖u‖", "‖v‖"]), nt = D.note(k), u = [3, 1, 0], v = [1, 3, 2];
    var U0 = [3, 1, 0], V0 = [1, 3, 2], E1 = mul(U0, 1 / nor(U0)), R0 = add(V0, mul(U0, -0.6)), E2 = mul(R0, 1 / nor(R0)), LV = nor(V0), TH0 = Math.acos(dot(U0, V0) / nor(U0) / LV), SP = 0;
    function per(e){ var a = Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], r = add(a, mul(e, -dot(a, e))); return mul(r, 1 / nor(r)); }
    function pose(s, w){ var m = Math.max(Math.abs(w[0]), Math.abs(w[1]), Math.abs(w[2])); if (m > 4) w = mul(w, 4 / m); s.forEach(function(z, i){ z.set(Math.abs(w[i]) < 1e-9 ? 0 : w[i]); }); lire(); wake = 2; }
    function lire(){ u = su.map(function(z){ return z.value; }); v = sv.map(function(z){ return z.value; }); }
    function stop(x){ if (demo.on){ var w = v.map(function(z){ return Math.round(z * 10) / 10; }); demo.stop(); if (x === 1) pose(sv, w); else if (typeof x !== "number") pose(sv, w); else lire(); f = D.clamp(f, 0, 1); box = null; } lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout vient du temps ---- */
    function drive(t){ var th = va(t, [[16.8, TH0], [18.6, Math.PI / 2], [21.8, Math.PI / 2], [23.4, Math.PI - TH0]]); u = U0.slice(); v = t > 16.8 ? add(mul(E1, LV * Math.cos(th)), mul(E2, LV * Math.sin(th))) : V0.slice(); if (t >= 18.6 && t <= 21.8) v = mul(E2, LV); if (t >= 23.4) v = [-2.6, 1.8, 2];
      f = va(t, [[7.6, 0], [9.2, 1]]); az = 0.45 + 0.08 * Math.sin(t * 0.7); el = 0.35; su.forEach(function(z, i){ z.set(u[i]); }); sv.forEach(function(z, i){ z.set(v[i]); }); }
    var TI = [[0, [["Combien vaut "], ["*u* · *v*", "RO"], [" ?"]]],
      [3.2, "On multiplie axe par axe", ["puis on additionne"]],
      [6.4, [["*u* · *v* = 6", "RO"], [" : un nombre"]], ["pas une flèche"]],
      [9.4, [["L'ombre de *v* sur *u*"]]],
      [10.7, [["L'ombre de *v* sur *u* : "], ["1,90", "VE"]], ["sa projection : 3,74 × cos 59,5°"], 1],
      [12.6, [["Ombre × longueur de *u* : "], ["?", "RO"]]],
      [14.2, [["Ombre × longueur de *u* : "], ["6", "RO"]], ["l'aire du rectangle : le même nombre"], 1],
      [16.8, [["Angle droit : "], ["?", "RO"]]],
      [18.6, [["Angle droit : "], ["*u* · *v* = 0", "RO"]], ["plus d'ombre, plus de rectangle"], 1],
      [21.8, [["Angle obtus : "], ["?", "RO"]]],
      [23.4, [["Angle obtus : "], ["*u* · *v* = −6", "RO"]], ["l'ombre est à l'opposé de *u* : l'aire compte en négatif", "l'aire compte en négatif"], 1]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30, g = G; if (!g.U) return; wake = 4;
      if (g.h) g.h.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      var zone = p.y > 180 && p.y < H - 50;
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : !demo.on && f < 0.5 && zone ? "move" : "default"; return; }
      if (type === "down"){ if (demo.on && zone){ stop(); best = null; var t0 = [g.ox + g.U * dot(g.cam[0], v), g.oy - g.U * dot(g.cam[1], v)]; if (f > 0.5 && Math.hypot(p.x - t0[0], p.y - t0[1]) < 34) best = "v"; else if (f <= 0.5) vu.set("espace"); } if (best) drag = {k:best, e1:g.e1, e2:g.e2, U:g.U, ox:g.ox, oy:g.oy}; else if (!demo.on && f < 0.5 && zone) drag = {k:"vue", x:p.x, y:p.y, az:az, el:el}; }
      if (type === "drag" && drag){ if (drag.k === "vue"){ az = drag.az - (p.x - drag.x) * 0.010; el = D.clamp(drag.el + (p.y - drag.y) * 0.008, -0.2, 1.35); }
        else { var x = (p.x - drag.ox) / drag.U, y = Math.max(0, (drag.oy - p.y) / drag.U); if (drag.k === "u"){ var mx = 4 / Math.max(Math.abs(drag.e1[0]), Math.abs(drag.e1[1]), Math.abs(drag.e1[2])); pose(su, mul(drag.e1, D.clamp(x, 0.5, mx))); } else { var droit = Math.abs(x) * drag.U < 9; if (droit) x = 0; var w = add(mul(drag.e1, x), mul(drag.e2, y)); if (nor(w) < 0.4) return; pose(sv, droit ? w : w.map(function(z){ return Math.round(z * 10) / 10; })); } } }
      if (type === "up") drag = null; render(); });
    /* ---- écriture ---- */
    function pn(z){ return z < -5e-9 ? "(" + n2(z) + ")" : n2(z); }
    function eg(z){ return Math.abs(z - Math.round(z * 100) / 100) < 1e-6 ? " = " : " ≈ "; }
    function boxe(a, b, q){ return a.map(function(z, i){ return D.lerp(z, b[i], q); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, nu = nor(u), nv = nor(v), nul = nu < 1e-9 || nv < 1e-9, d = dot(u, v); if (Math.abs(d) < 1e-9) d = 0; var cs = nul ? 0 : D.clamp(d / (nu * nv), -1, 1), th = Math.acos(cs), e1 = nu > 1e-9 ? mul(u, 1 / nu) : nv > 1e-9 ? mul(v, 1 / nv) : [1, 0, 0], p = dot(v, e1), r = add(v, mul(e1, -p)), q = nor(r), e2, i;
      if (q > 1e-6) e2 = last2 = mul(r, 1 / q); else { q = 0; if (!nul){ cs = p < 0 ? -1 : 1; th = p < 0 ? Math.PI : 0; } e2 = add(last2, mul(e1, -dot(last2, e1))); e2 = nor(e2) > 0.05 ? mul(e2, 1 / nor(e2)) : per(e1); } if (Math.abs(p) < 1e-9) p = 0;
      M.page(ctx, W, H); var S1 = ["*u* · *v*" + eg(d) + n2(d), "RO"], deg = D.nz(th * 180 / Math.PI, 1) + "°", ed = Math.abs(th * 1800 / Math.PI - Math.round(th * 1800 / Math.PI)) < 1e-6 ? " = " : " ≈ ";
      if (on) M.head(ctx, W, h[1], h[2], h[3] ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (nul) M.head(ctx, W, [["Un vecteur nul : "], ["*u* · *v* = 0", "RO"]], "l'angle n'est pas défini"); else M.head(ctx, W, [S1, [d === 0 ? " : angle droit" : d > 0 ? (q ? " : angle aigu" : " : même sens") : q ? " : angle obtus" : " : sens opposés"]], ["*θ*" + ed + deg + (d === 0 ? " : *v* n'a pas d'ombre sur *u*" : d > 0 ? " : l'ombre de *v* va dans le sens de *u*" : " : l'ombre de *v* part à l'opposé de *u*"), "*θ*" + ed + deg]);
      /* caméra */
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el), C0 = [[-sa, ca, 0], [-se * ca, -se * sa, ce], [ce * ca, ce * sa, se]], C1 = [e1, e2, cro(e1, e2)], ff = D.ease(f), cam = f >= 1 ? C1 : f <= 0 ? C0 : q2m(slerp(m2q(C0), m2q(C1), ff));
      /* cadrage : boîte fixe pendant la démo, suivie en douceur ensuite, gelée pendant un geste */
      function pr(P){ return [dot(cam[0], P), dot(cam[1], P)]; } var ax = Math.max(3.2, Math.abs(u[0]), Math.abs(u[1]), Math.abs(u[2]), Math.abs(v[0]), Math.abs(v[1]), Math.abs(v[2])) + 0.2, AX = [0, 1, 2].map(function(j){ var P = [0, 0, 0], N = [0, 0, 0]; P[j] = j === 2 ? Math.max(2.6, u[2] + 0.4, v[2] + 0.4) : ax; N[j] = Math.min(0, u[j] - 0.3, v[j] - 0.3); return [N, P]; }), B, Bf = [Math.min(0, p), Math.max(nu, p, 1), Math.max(q, 0.6), Math.abs(p)];
      if (on) B = boxe([-1.74, 3.18, 2.46, 1.1], boxe([0, 3.17, 3.3, 1.9], [-1.9, 3.17, 3.78, 1.9], D.ease(D.u(t, 16.8, 18.6))), ff); else { if (ff >= 1) B = Bf; else { var Q0 = [0, 0, 0, 0]; AX.forEach(function(a){ a.concat([u, v]).forEach(function(P){ var z = pr(P); Q0 = [Math.min(Q0[0], z[0]), Math.max(Q0[1], z[0]), Math.max(Q0[2], z[1]), Math.max(Q0[3], -z[1])]; }); }); B = boxe(Q0, Bf, ff); } if (drag && box) B = box; else if (box) B = box.map(function(z, j){ return (j ? B[j] >= z : B[j] <= z) ? B[j] : D.lerp(z, B[j], 0.16); }); }
      box = B; var mL = on ? D.lerp(22, 14, ff) : 26, mR = on ? D.lerp(26, 54, D.u(ff, 0, 0.35)) : 54, mT = on ? D.lerp(20, 26, ff) : 26, mB = mob ? 38 : on ? D.lerp(26, 34, ff) : 34, y0 = 182, y1 = H - (mob ? 62 : 52), U = Math.min((W - 32 - mL - mR) / (B[1] - B[0]), (y1 - y0 - mT - mB) / (B[2] + B[3]), 105), lw = W - 32 - mL - mR - (B[1] - B[0]) * U, lh = y1 - y0 - mT - mB - (B[2] + B[3]) * U; var ox = 16 + mL - B[0] * U + lw / 2, oy = y0 + mT + B[2] * U + lh / 2;
      if (drag && drag.U){ U = drag.U; ox = drag.ox; oy = drag.oy; } G.U = U; G.ox = ox; G.oy = oy; G.cam = cam; G.e1 = e1; G.e2 = e2; G.h = [];
      function P2(P){ var z = pr(P); return [ox + U * z[0], oy - U * z[1]]; } function PP(x, y){ return [ox + U * x, oy - U * y]; } function part(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fx(); ctx.restore(); } } function ent(a0, a1){ return on ? D.u(t, a0, a1) : 1; }
      var O = P2([0, 0, 0]), pu = P2(u), pv = P2(v), esp = 1 - D.u(ff, 0.1, 0.75), pla = D.u(ff, 0.6, 1), co = on ? (t < 3.4 ? -1 : t < 4.3 ? 0 : t < 5.2 ? 1 : t < 6.1 ? 2 : 3) : 3;
      /* ---- équations ---- */
      var s1 = mob ? 32 : 39, s2 = mob ? 21 : 24, pro = [{v:"u", c:"BL"}, [" · ", "EN"], {v:"v", c:"OR"}], R = [eg(d) + n2(d), "RO"];
      part(on ? D.u(t, 0, 0.3) * (1 - D.u(t, 3.2, 3.4)) : 0, function(){ M.eq(ctx, pro.concat([[" = ", "EN"], ["?", "RO"]]), W / 2, 122, {s:s1, mx:W - 36}); });
      var gE = on ? D.u(t, 8, 8.5) : vu.value === "plan" ? 1 : 0, gC = on ? D.u(t, 3.4, 3.8) * (1 - D.u(t, 7.6, 7.9)) : 1 - gE;
      part(gC, function(){ M.eq(ctx, pro.concat([[" = ", "EN"], ["*x*_{1}", "BL"], ["*x*_{2}", "OR"], [" + ", "EN"], ["*y*_{1}", "BL"], ["*y*_{2}", "OR"], [" + ", "EN"], ["*z*_{1}", "BL"], ["*z*_{2}", "OR"]]), W / 2, 112, {s:s1, mx:W - 36}); });
      part(gE, function(){ M.eq(ctx, pro.concat([[" = ", "EN"], ["‖\u2009", "BL"], {v:"u", c:"BL"}, ["\u200a‖ ", "BL"], ["‖\u2009", "VE"], {v:"v", c:"VE"}, ["\u200a‖ cos *θ*", "VE"]]).concat(on && t < 14.2 ? [] : [R]), W / 2, 112, {s:s1, mx:W - 36}); });
      /* ligne des nombres : coordonnées, ou (démo, face au plan) longueur × ombre */
      var L = [["= ", "EN"]]; for (i = 0; i < 3; i++){ if (on && t < 8 && i > co) break; if (i) L.push([" + ", "EN"]); L.push([pn(u[i]), "BL"], [" × ", "EN"], [pn(v[i]), "OR"]); } if (co > 2) L.push(R);
      part(on ? (co >= 0 ? gC : 0) : 1, function(){ var Lp = L; if (on && co < 3){ var full = [["= ", "EN"]]; for (i = 0; i < 3; i++){ if (i) full.push([" + ", "EN"]); full.push([n2(U0[i]), "BL"], [" × ", "EN"], [n2(V0[i]), "OR"]); } full.push(R); var w = M.eqb(ctx, full, s2).w; M.eq(ctx, Lp, W / 2 - w / 2, 158, {s:s2, a:"left"}); } else M.eq(ctx, Lp, W / 2, 158, {s:s2, mx:W - 36}); });
      if (on) part(gE * D.u(t, 10.7, 11.1), function(){ M.eq(ctx, [[p === 0 ? "= " : "≈ ", "EN"], [D.fx(nu, 2), "BL"], [" × ", "EN"]].concat([[p === 0 ? "0" : p < -0.005 ? "(" + D.fx(p, 2) + ")" : D.fx(Math.abs(p), 2), "VE"]]), W / 2, 158, {s:s2, mx:W - 36}); });
      /* ---- dans l'espace : axes, pieds des coordonnées ---- */
      part(esp, function(){ AX.forEach(function(a, j){ var A = P2(a[0]), Z = P2(a[1]), n = Math.hypot(Z[0] - O[0], Z[1] - O[1]); M.fl(ctx, A[0], A[1], Z[0], Z[1], "EN", 1.3, 9); if (n > 20) M.T(ctx, "*" + nom[j] + "*", Z[0] + (Z[0] - O[0]) / n * 14, Z[1] + (Z[1] - O[1]) / n * 14, {s:19, a:"center"}); });
        [[u, "BL"], [v, "OR"]].forEach(function(w){ var a = w[0], f0 = [a[0], a[1], 0], K = [[a, f0], [f0, [a[0], 0, 0]], [f0, [0, a[1], 0]]]; if (a[2]) K.push([a, [0, 0, a[2]]]); K.forEach(function(z){ var A = P2(z[0]), Z = P2(z[1]); if (Math.hypot(A[0] - Z[0], A[1] - Z[1]) > 2) M.line(ctx, [A, Z], M.pale(ctx, w[1], 0.35), 1.2, [4, 4]); }); });
        /* composantes : trait épais sur l'axe en cours, nombres au pied */
        for (var j = 0; j < 3; j++) if (co >= j || !on){ var fort = on && co === j, E = [0, 0, 0]; E[j] = 1; var dx = pr(E), nn = Math.hypot(dx[0], dx[1]); if (nn < 0.15) continue; var px = [-dx[1] / nn, -dx[0] / nn], sg = px[1] < 0 || (px[1] === 0 && px[0] < 0) ? -1 : 1; px = [px[0] * sg, px[1] * sg]; if (j === 2) px = [-1, 0]; [[u, "BL", 1], [v, "OR", -1]].forEach(function(w){ var a = mul(E, w[0][j]), Z = P2(a), g = w[2] * 3; if (!w[0][j]) return; if (fort) M.line(ctx, [[O[0] + px[0] * g, O[1] + px[1] * g], [Z[0] + px[0] * g, Z[1] + px[1] * g]], w[1], 5); var haut = Math.abs(u[j] - v[j]) < 0.35 ? w[2] : j === 0 && w[2] < 0 ? -1 : 1; M.T(ctx, n2(w[0][j]), Z[0] + px[0] * 18 * haut, Z[1] + px[1] * 18 * haut, {s:mob ? 16 : 18, c:w[1], a:"center", fond:1}); M.pt(ctx, Z[0], Z[1], w[1], 3); }); }
        M.zone(ctx, function(x){ [[0, 0, 0], u, add(u, v), v].forEach(function(P, n){ var z = P2(P); x[n ? "lineTo" : "moveTo"](z[0], z[1]); }); x.closePath(); }, "GR", 0.10 * D.u(ff, 0, 0.2)); });
      /* ---- face au plan : rectangle, ombre, angle ---- */
      if (!nul) part(pla, function(){ var om = ent(9.4, 10.7), re = on ? D.ease(D.u(t, 12.7, 14.2)) : 1, ux = ox + nu * U, yp = oy + Math.abs(p) * U, sg = p < 0 ? -1 : 1, hh = Math.abs(p) * U;
        /* droite portant u */
        var gx0 = Math.max(16, ox + Math.min(0, p) * U - 22), gx1 = Math.min(W - 16, ox + Math.max(nu, p) * U + 30); M.line(ctx, [[gx0, oy], [gx1, oy]], "CL", 1.3);
        /* l'ombre se redresse : le rectangle, sa maille d'une unité, son aire */
        if (re > 0 && hh > 0.5){ var a = re * Math.PI / 2; if (re < 1){ M.zone(ctx, function(x){ x.moveTo(ox, oy); x.arc(ox, oy, hh, 0, a); x.closePath(); }, "VE", 0.14); M.line(ctx, [[ox, oy], [ox + hh * Math.cos(a), oy + hh * Math.sin(a)]], "VE", 5); }
          part(on ? D.u(t, 14, 14.6) : 1, function(){ var ya = Math.min(oy, yp), yb = Math.max(oy, yp), z; M.zone(ctx, function(x){ x.rect(ox, ya, nu * U, yb - ya); }, "RO", 0.13); if (p < 0) M.hach(ctx, function(x){ x.rect(ox, ya, nu * U, yb - ya); }, "RO", 9, [ox, ya, ux, yb]); for (z = 1; z < nu - 0.02; z++) M.line(ctx, [[ox + z * U, ya], [ox + z * U, yb]], M.pale(ctx, "RO", 0.62), 1); for (z = 1; z < Math.abs(p) - 0.02; z++) M.line(ctx, [[ox, oy + z * U], [ux, oy + z * U]], M.pale(ctx, "RO", 0.62), 1); M.line(ctx, [[ox, yp], [ux, yp], [ux, oy]], "RO", 1.6); M.line(ctx, [[ox, oy], [ox, yp]], "VE", 5);
            if (hh > 12){ M.cote(ctx, ux + 13, oy, ux + 13, yp, null, "VE"); if (hh > 24) M.T(ctx, D.fx(Math.abs(p), 2), ux + 20, (oy + yp) / 2, {s:17, c:"VE"}); } var s = D.clamp(hh * 0.62, 0, mob ? 27 : 34), tx = n2(d), w = M.w(ctx, tx, s, "b"); if (s > 13 && w < nu * U * 0.6) M.T(ctx, tx, ox + nu * U * 0.5, (oy + yp) / 2, {s:s, c:"RO", a:"center", st:"b", fond:p < 0 ? 1 : 0}); }); }
        /* rayons qui projettent v sur la droite de u */
        part(om, function(){ var fo = PP(p, 0); if (q > 0.05) for (var z = 1; z < 6; z++){ var A = PP(p * z / 6, q * z / 6), Z = PP(p * z / 6, q * z / 6 * (1 - om)); if (Math.abs(p) > 0.1) M.line(ctx, [A, Z], M.pale(ctx, "VE", 0.62), 1); } if (q > 0.05){ M.line(ctx, [pv, PP(p, q * (1 - om))], "VE", 1.6, [5, 4]); if (om >= 1 && q * U > 22){ var e = 11, k0 = p > 0 ? -1 : 1; if (Math.abs(p) * U > 14) M.line(ctx, [[fo[0] + k0 * e, fo[1]], [fo[0] + k0 * e, fo[1] - e], [fo[0], fo[1] - e]], "EN", 1.3); } } });
        /* cote de u */
        if (on ? t > 14.2 : 1) part(ent(14.2, 14.6), function(){ M.cote(ctx, ox, oy + Math.abs(p) * U * re + 20, ux, oy + Math.abs(p) * U * re + 20, D.fx(nu, 2), "BL", 17); });
        /* angle */
        var ra = Math.min(46, 0.62 * U); if (d === 0) M.line(ctx, [[ox + 15, oy], [ox + 15, oy - 15], [ox, oy - 15]], "EN", 1.6); else if (q > 0) M.angle(ctx, ox, oy, ra, 0, -th, "EN"); if (q > 0 && (!on || t > 9.2)){ var am = d === 0 ? Math.PI / 4 : p < 0 ? Math.min(th * 0.5, 0.82) : th / 2; var rl = ra + (th < 0.5 ? 34 : 25); var ry = Math.sin(am) * rl; M.T(ctx, deg, ox + Math.cos(am) * (rl + 6), oy - ry, {s:mob ? 16 : 17.5, a:"center", fond:1}); } });
      /* ---- les deux flèches ---- */
      if (nu > 1e-9){ M.fl(ctx, O[0], O[1], pu[0], pu[1], "BL", 3.2); }
      if (!nul) part(pla * ent(9.4, 10.7) * (on ? D.u(t, 10, 10.7) : 1), function(){ if (Math.abs(p) * U > 2){ M.fl(ctx, ox, oy, ox + p * U, oy, "VE", 5.5, 15); if (on && t < 13.4) part(1 - D.u(t, 12.6, 12.9), function(){ M.T(ctx, "1,90", ox + p * U / 2, oy + 19, {s:20, c:"VE", a:"center"}); }); } });
      if (nv > 1e-9) M.fl(ctx, O[0], O[1], pv[0], pv[1], "OR", 3.2);
      var co1 = p > 0 && q < 0.5 && Math.abs(p - nu) < 0.6, zn = on ? 19 : 27; function nomme(P, n, col, kx, ky){ var l = Math.hypot(P[0] - O[0], P[1] - O[1]) || 1, a = (P[0] - O[0]) / l, b = (P[1] - O[1]) / l; M.nomvec(ctx, n, null, P[0] + D.lerp(co1 && n === "u" ? a * 17 - 24 : a * 17, kx, pla), P[1] + D.lerp(b * 17, ky, pla) + 3, 22, col, "center"); }
      if (nu > 1e-9) nomme(pu, "u", "BL", co1 ? -18 : on ? 17 : 21, co1 ? -24 : (on ? -17 : -20)); if (nv > 1e-9) nomme(pv, "v", "OR", nv ? p / nv * zn : 0, q ? -q / nv * zn : -zn);
      if (!on && f >= 1 && !nul){ M.poi(ctx, pv[0], pv[1], "OR", 8, T0); M.poi(ctx, pu[0], pu[1], "BL", 7); G.h = [["u", pu[0], pu[1]], ["v", pv[0], pv[1]]]; }
      if (!on && f <= 0.01) M.T(ctx, "fais glisser l'image pour tourner autour", W / 2, H - (mob ? 62 : 52), {s:15, st:"i", c:"GR", a:"center"});
      var nom3 = ff > 0.5 ? [["*u* : longueur ‖*u*‖", "BL"], ["‖*v*‖ cos *θ* : projection de *v* sur *u*", "VE"], ["aire : *u* · *v*", "RO"]] : [["*u* = (" + u.map(n2).join(" ; ") + ")", "BL"], ["*v* = (" + v.map(n2).join(" ; ") + ")", "OR"]]; M.leg(ctx, W, H - 24, nom3, mob ? 14.5 : 16); V.end();
      /* cases et note */
      ro.set(0, n2(d)); ro.set(1, nul ? "0" : D.fx(nu, 2) + " × " + D.fx(nv, 2) + " × " + D.nz(cs, 3)); ro.set(2, nul ? "indéfini" : deg); ro.set(3, nu < 1e-9 ? "—" : n2(p)); ro.set(4, D.nz(nu, 3)); ro.set(5, D.nz(nv, 3));
      nt(nul ? "Un des vecteurs est nul : l'angle n'est pas défini, et le produit scalaire vaut 0." : d === 0 ? "u·v = 0 : les vecteurs sont orthogonaux, la projection de v sur u est nulle." : d > 0 ? "u·v &gt; 0 : angle aigu (θ &lt; 90°), la projection de v sur u va dans le sens de u." : "u·v &lt; 0 : angle obtus (θ &gt; 90°), la projection de v sur u va dans le sens opposé à u.", d === 0 ? "warn" : "ok"); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { var z = vu.value === "plan" ? 1 : 0; if (f !== z){ f = z > f ? Math.min(1, f + dt / 1.1) : Math.max(0, f - dt / 1.1); wake = 2; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 um-c07-produit-scalaire> */

/* ---------- 3. produit vectoriel ---------- */
SFA.sim({
  id:"um-c07-produit-vectoriel", ch:"c07", titre:"Le produit vectoriel : normale et aire du parallélogramme", tag:"Vecteurs et droites",
  resume:"u × v est perpendiculaire aux deux vecteurs, sa norme est l'aire du parallélogramme (règle de la main droite).",
  but:"Modifie u et v, ou fais tourner v autour de l'axe z. La flèche rouge u × v est normale au parallélogramme ; sa longueur vaut l'aire. Quand u et v deviennent parallèles, l'aire s'annule. (Pour que le dessin reste lisible, la flèche est réduite si elle est trop longue.)",
  aRetenir:"u × v = (y₁z₂ − z₁y₂ ; z₁x₂ − x₁z₂ ; x₁y₂ − y₁x₂). ‖u × v‖ = ‖u‖‖v‖ sin θ = aire du parallélogramme. u × v = −(v × u). u × v = 0 ⇔ u ∥ v.",
  piege:"Le produit vectoriel n'est pas commutatif : échanger u et v change le sens de la normale (règle de la main droite).",
  build:function(k, S){
    var U = UMB, C = U.C, fx = U.fx, c = k.canvas(0, {ratio:0.72}), V = U.View3(k, c, {range:4.6, az:0.9, el:0.5}); V.attach();
    function sn(x){ return Math.round(x * 2) / 2; }
    var ux = k.slider("u : x", -4, 4, 0.5, 3, ""), uy = k.slider("u : y", -4, 4, 0.5, 0, ""), uz = k.slider("u : z", -4, 4, 0.5, 0, "");
    var vx = k.slider("v : x", -4, 4, 0.5, 1, ""), vy = k.slider("v : y", -4, 4, 0.5, 3, ""), vz = k.slider("v : z", -4, 4, 0.5, 1, "");
    V.handles.push({col:C.blue, get:function(){ return [ux.value, uy.value, uz.value]; }, set:function(x, y){ ux.set(sn(x)); uy.set(sn(y)); }});
    V.handles.push({col:C.violet, get:function(){ return [vx.value, vy.value, vz.value]; }, set:function(x, y){ vx.set(sn(x)); vy.set(sn(y)); }});
    var gd = k.toggle("Défi : fais une aire de 6 (parallélogramme)", false);
    var sw = k.toggle("Montrer v × u (sens contraire)", false), tr = k.toggle("Angle de 90° avec u et v", true);
    var lp = k.loop(function(dt){ var x = vx.value, y = vy.value, a = 0.9 * dt, nx = x * Math.cos(a) - y * Math.sin(a), ny = x * Math.sin(a) + y * Math.cos(a); vx.set(nx); vy.set(ny); k.redraw(); });
    k.button("▶ Faire tourner v autour de z", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    var ro = k.readouts(["u × v", "Aire = ‖u × v‖", "‖u‖‖v‖ sin θ", "(u × v)·u", "(u × v)·v"]); var nt = k.note("", "ok");
    k.draw(function(){
      c.clear(); V.fit(); var u = [ux.value, uy.value, uz.value], v = [vx.value, vy.value, vz.value], O = [0, 0, 0], w = U.cross3(u, v), nw = U.norm3(w), nu = U.norm3(u), nv = U.norm3(v);
      V.axes(5, null, {step:1}); V.poly([O, u, U.add3(u, v), v], "rgba(180,83,9,.16)", "rgba(180,83,9,.6)", 1.5);
      var f = nw > 4 ? 4 / nw : 1, ws = U.mul3(w, f); V.arrow(O, u, C.blue, 3, "u"); V.arrow(O, v, C.violet, 3, "v"); V.hand();
      if (nw > 1e-9){ V.arrow(O, ws, C.red, 3.4, "u×v"); if (sw.value) V.arrow(O, U.mul3(ws, -1), C.green, 2.4, "v×u"); }
      var sn = nu * nv > 1e-9 ? Math.sqrt(Math.max(0, 1 - Math.pow(U.dot3(u, v) / (nu * nv), 2))) : 0;
      ro.set(0, U.v3s(w, 1)); ro.set(1, fx(nw, 3)); ro.set(2, fx(nu * nv * sn, 3)); ro.set(3, fx(U.dot3(w, u), 6).replace("−0", "0")); ro.set(4, fx(U.dot3(w, v), 6).replace("−0", "0"));
      if (gd.value){ var ok = Math.abs(nw - 6) < 0.25; nt.set(ok ? "Aire = " + fx(nw, 2) + " ≈ 6 : bravo. Beaucoup de couples (u ; v) donnent la même aire : seule compte ‖u‖‖v‖ sin θ." : "Aire = " + fx(nw, 2) + ". Vise 6 (± 0,25) : change l'angle ou les longueurs.", ok ? "ok" : "warn"); return; }
      nt.set(nw < 1e-9 ? "u et v sont parallèles : l'aire est nulle et u × v = 0 (pas de normale unique)." : "Aire du parallélogramme = " + fx(nw, 2) + (f < 1 ? " — flèche réduite d'un facteur " + fx(1 / f, 1) + " pour le dessin." : "."), nw < 1e-9 ? "warn" : "ok");
    });
  }
});

/* ---------- 4. droite de l'espace ---------- */
SFA.sim({
  id:"um-c07-droite-3d", ch:"c07", titre:"Une droite de l'espace : équations paramétriques et distance", tag:"Vecteurs et droites",
  resume:"Un point A, un vecteur directeur d et un paramètre t décrivent toute la droite ; mesure la distance d'un point à la droite.",
  but:"Choisis le point A et la direction d, puis fais varier t : le point M(t) = A + t·d parcourt la droite. Le point fixe P (rouge) est à distance ‖AP × d‖/‖d‖ de la droite ; le pied de la perpendiculaire est indiqué en vert.",
  aRetenir:"M(t) = A + t·d, c'est-à-dire x = x_A + t·d_x, y = y_A + t·d_y, z = z_A + t·d_z. Distance de P à la droite : ‖AP × d‖ / ‖d‖. La droite coupe le plan z = 0 pour t = −z_A/d_z (si d_z ≠ 0).",
  piege:"Une droite a une infinité de représentations paramétriques (autre point, d multiplié par un réel non nul) ; l'équation cartésienne d'une droite de l'espace demande deux équations.",
  build:function(k, S){
    var U = UMB, C = U.C, fx = U.fx, c = k.canvas(0, {ratio:0.72}), V = U.View3(k, c, {range:5, az:0.9, el:0.5}); V.attach();
    var ax = k.slider("A : x", -4, 4, 0.5, 1, ""), ay = k.slider("A : y", -4, 4, 0.5, -1, ""), az = k.slider("A : z", -4, 4, 0.5, 2, "");
    var dx = k.slider("d : x", -3, 3, 0.5, 1, ""), dy = k.slider("d : y", -3, 3, 0.5, 1, ""), dz = k.slider("d : z", -3, 3, 0.5, -1, "");
    var st = k.slider("Paramètre t", -4, 4, 0.1, 1, "");
    var tp = k.toggle("Point P et distance à la droite", true), th = k.toggle("Trace sur le plan z = 0", true);
    var ro = k.readouts(["M(t)", "Équation x(t)", "Équation y(t)", "Équation z(t)", "Distance de P à la droite", "Coupe z = 0 en"]); var nt = k.note("", "ok");
    var P = [-2, 2, 3];
    function sn(x){ return Math.round(x * 2) / 2; }
    V.handles.push({col:C.blue, get:function(){ return [ax.value, ay.value, az.value]; }, set:function(x, y){ ax.set(sn(x)); ay.set(sn(y)); }});
    V.handles.push({col:C.pink, get:function(){ return P; }, set:function(x, y){ P[0] = Math.max(-4, Math.min(4, sn(x))); P[1] = Math.max(-4, Math.min(4, sn(y))); }});
    var lp = k.loop(function(dt){ var t = st.value + 1.2 * dt; if (t > 4) t = -4; st.set(t); k.redraw(); });
    k.button("▶ Faire avancer M", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.draw(function(){
      c.clear(); V.fit(); var A = [ax.value, ay.value, az.value], d = [dx.value, dy.value, dz.value], t = st.value, nd = U.norm3(d), O = [0, 0, 0];
      V.axes(5, null, {step:1});
      if (nd < 1e-9){ V.dot(A, 5, C.blue, "A"); ro.set(0, "d = 0"); for (var q = 1; q < 6; q++) ro.set(q, "—"); nt.set("d = (0 ; 0 ; 0) n'est pas un vecteur directeur : choisis d ≠ 0.", "bad"); return; }
      var L = 12 / nd, a = U.sub3(A, U.mul3(d, L)), b = U.add3(A, U.mul3(d, L)); V.line(a, b, C.blue, 2.4);
      var M = U.add3(A, U.mul3(d, t)); V.arrow(A, U.add3(A, d), C.violet, 3, "d"); V.dot(A, 4.5, C.blue, "A", 10, 12); V.dot(M, 6, C.red, "M(t)"); V.hand();
      var dis = null;
      if (tp.value){ var AP = U.sub3(P, A), cr = U.cross3(AP, d), tt = U.dot3(AP, d) / (nd * nd), Hf = U.add3(A, U.mul3(d, tt)); dis = U.norm3(cr) / nd; V.dot(P, 5, C.pink, "P", 10, -10); V.line(P, Hf, C.green, 2, [5, 3]); V.dot(Hf, 4, C.green, "", 0, 0); }
      var z0 = null; if (Math.abs(d[2]) > 1e-9){ var t0 = -A[2] / d[2]; z0 = U.add3(A, U.mul3(d, t0)); if (th.value && Math.abs(z0[0]) < 7 && Math.abs(z0[1]) < 7) V.dot(z0, 4.5, C.amber, "z = 0", 10, 12); }
      function eq(a0, d0, n){ return n + "(t) = " + fx(a0, 1) + (d0 < 0 ? " − " : " + ") + fx(Math.abs(d0), 1) + "·t"; }
      ro.set(0, U.v3s(M, 2)); ro.set(1, eq(A[0], d[0], "x")); ro.set(2, eq(A[1], d[1], "y")); ro.set(3, eq(A[2], d[2], "z")); ro.set(4, dis == null ? "—" : fx(dis, 3)); ro.set(5, z0 ? "t = " + fx(-A[2] / d[2], 2) + " : " + U.v3s(z0, 2) : "jamais (parallèle à z = 0)");
      nt.set(z0 ? "La droite traverse le plan z = 0 au point " + U.v3s(z0, 2) + "." : "d_z = 0 : la droite reste à la hauteur constante z = " + fx(A[2], 1) + ", parallèle au plan z = 0.", z0 ? "ok" : "warn");
    });
  }
});

/* ---------- 5. plan et droite ---------- */
SFA.sim({
  id:"um-c07-plan-droite", ch:"c07", titre:"Un plan, sa normale et sa rencontre avec une droite", tag:"Vecteurs et droites",
  resume:"Dans ax + by + cz = d, le triplet (a, b, c) est la normale ; calcule la distance à l'origine et le point d'impact d'une droite.",
  but:"Fais varier a, b, c, d : le plan pivote, la normale (verte) change et le plan se déplace. Choisis une droite : son point de rencontre avec le plan est calculé (t = (d − n·A)/(n·d)), ou bien la droite est parallèle au plan.",
  aRetenir:"Plan : ax + by + cz = d, normale n = (a ; b ; c). Distance de l'origine : |d|/‖n‖. Distance d'un point P : |n·P − d|/‖n‖. Droite A + t·v : n·(A + tv) = d donne t = (d − n·A)/(n·v) si n·v ≠ 0.",
  piege:"Si n·v = 0 la droite est parallèle au plan : soit elle ne le coupe jamais, soit elle est entièrement contenue dans le plan (si A est dans le plan).",
  build:function(k, S){
    var U = UMB, C = U.C, fx = U.fx, c = k.canvas(0, {ratio:0.74}), V = U.View3(k, c, {range:4.6, az:0.9, el:0.5}); V.attach();
    var sa = k.slider("a", -3, 3, 0.5, 1, ""), sb = k.slider("b", -3, 3, 0.5, 2, ""), sc = k.slider("c", -3, 3, 0.5, 1, ""), sd = k.slider("d", -8, 8, 0.5, 3, "");
    var ln = k.select("Droite", [["0", "A(−3 ; −2 ; 4), v(1 ; 1 ; −1,5)"], ["1", "A(2 ; −3 ; 0), v(0 ; 1 ; 1)"], ["2", "A(0 ; 0 ; 4), v(2 ; −1 ; 0)"], ["3", "Aucune droite"]], "0");
    var gd = k.toggle("Défi : fais passer le plan par le point Q(1 ; 2 ; 1)", false);
    var ro = k.readouts(["Normale n", "Distance de O au plan", "Valeur t d'impact", "Point d'impact", "n·v"]); var nt = k.note("", "ok");
    var LS = [[[-3, -2, 4], [1, 1, -1.5]], [[2, -3, 0], [0, 1, 1]], [[0, 0, 4], [2, -1, 0]]];
    k.draw(function(){
      c.clear(); V.fit(); var n = [sa.value, sb.value, sc.value], d = sd.value, nn = U.norm3(n), O = [0, 0, 0]; V.axes(5, null, {step:1});
      if (nn < 1e-9){ ro.set(0, "(0 ; 0 ; 0)"); for (var q = 1; q < 5; q++) ro.set(q, "—"); nt.set("n = 0 : l'équation 0 = d ne décrit pas un plan. Choisis (a ; b ; c) ≠ 0.", "bad"); return; }
      var li = ln.value === "3" ? null : LS[+ln.value], t = null, hit = null, dn = null;
      var foot = U.mul3(n, d / (nn * nn));
      if (li){ var A = li[0], v = li[1]; dn = U.dot3(n, v); if (Math.abs(dn) > 1e-9){ t = (d - U.dot3(n, A)) / dn; hit = U.add3(A, U.mul3(v, t)); } }
      /* côté éloigné de la droite d'abord, puis plan, puis côté proche */
      function seg(A, v, t0, t1, col){ V.line(U.add3(A, U.mul3(v, t0)), U.add3(A, U.mul3(v, t1)), col, 2.6); }
      var far = null;
      if (li){ var A2 = li[0], v2 = li[1]; if (t != null){ var pa = V.p.apply(null, U.add3(A2, U.mul3(v2, t - 1))), pb = V.p.apply(null, U.add3(A2, U.mul3(v2, t + 1))); far = pa.d > pb.d ? -1 : 1; seg(A2, v2, far < 0 ? -6 : t, far < 0 ? t : 6, "rgba(30,63,143,.9)"); } else seg(A2, v2, -6, 6, C.blue); }
      patch(V, n, d, 3.6, "rgba(46,107,85,.18)", "rgba(46,107,85,.7)");
      if (li && t != null){ var A3 = li[0], v3 = li[1]; seg(A3, v3, far < 0 ? t : -6, far < 0 ? 6 : t, C.blue); V.dot(hit, 6, C.red, "impact", 10, -12); }
      if (gd.value){ var Q = [1, 2, 1], gap = U.dot3(n, Q) - d, okq = Math.abs(gap) < 0.26; V.dot(Q, 6, okq ? C.green : C.amber, "Q", 10, -12); }
      V.arrow(foot, U.add3(foot, U.mul3(n, 1.5 / nn)), C.green, 3, "n"); V.dot(foot, 4, C.amber, "", 0, 0); V.line(O, foot, C.amber, 1.4, [4, 3]);
      ro.set(0, U.v3s(n, 1)); ro.set(1, fx(Math.abs(d) / nn, 3)); ro.set(2, t == null ? "—" : fx(t, 3)); ro.set(3, hit ? U.v3s(hit, 2) : "—"); ro.set(4, dn == null ? "—" : fx(dn, 3));
      if (gd.value){ var gp = U.dot3(n, [1, 2, 1]) - d; nt.set(Math.abs(gp) < 0.26 ? "Q est dans le plan : n·Q = d, soit " + fx(n[0], 1) + "·1 + " + fx(n[1], 1) + "·2 + " + fx(n[2], 1) + "·1 = " + fx(d, 1) + ". Beaucoup de plans passent par Q : seule la condition n·Q = d compte." : "n·Q − d = " + fx(gp, 1) + " : Q n'est pas dans le plan. Règle d (ou la normale) pour annuler cet écart.", Math.abs(gp) < 0.26 ? "ok" : "warn"); return; }
      nt.set(!li ? "Aucune droite choisie : seul le plan est représenté. Son équation est " + fx(n[0], 1) + "x + " + fx(n[1], 1) + "y + " + fx(n[2], 1) + "z = " + fx(d, 1) + "." : t == null ? (Math.abs(U.dot3(n, li[0]) - d) < 1e-9 ? "n·v = 0 et A est dans le plan : la droite est contenue dans le plan." : "n·v = 0 : la droite est parallèle au plan et ne le coupe pas.") : "La droite perce le plan au point " + U.v3s(hit, 2) + " (t = " + fx(t, 2) + ").", li && t == null ? "warn" : "ok");
    });
  }
});

})();
