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
/* <v8 um-c07-vecteurs-3d> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un drone fait deux vols u et v au-dessus d'un quartier ; u + v mène tout droit du départ à l'arrivée */
var Q = D.Q, H = 620, BL = "#1f5fbf", OR = "#d9650f", VE = "#0f7a4d", RO = "#c22f2f";
function nb(v){ return D.nz(Math.abs(v) < 5e-9 ? 0 : v, 2); } function pn(v){ return v < -5e-9 ? "(" + nb(v) + ")" : nb(v); } function eg(v){ return Math.abs(v - Math.round(v * 100) / 100) < 1e-6 ? " = " : " ≈ "; }
function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; } function nor(a){ return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); } function co(a){ return "(" + a.map(nb).join(" ; ") + ")"; }
SFA.sim({
  id:"um-c07-vecteurs-3d", ch:"c07", titre:"Vecteurs de l'espace : composantes, somme et norme", tag:"Vecteurs et droites",
  resume:"Un drone fait deux vols, u puis v : la somme u + v mène tout droit du départ à l'arrivée, et sa norme est la distance.",
  but:"Le drone décolle de O, vole de u (bleu), puis de v (orange). Tire un anneau au sol pour déplacer la pointe d'une flèche, tire la pointe elle-même vers le haut ou vers le bas pour changer sa hauteur. Glisse à côté pour tourner la maquette. La flèche rouge est le résultat : u + v, u − v ou λu.",
  aRetenir:"‖u‖ = √(x² + y² + z²). u + v = (x₁+x₂ ; y₁+y₂ ; z₁+z₂) : on additionne composante par composante. λu garde la direction (ou l'inverse si λ < 0) et multiplie la norme par |λ|.",
  piege:"‖u + v‖ ≠ ‖u‖ + ‖v‖ en général : l'égalité n'a lieu que si u et v sont de même sens (inégalité triangulaire).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {h:[]}, mem = {}, drag = null, ext = null, orb = Q.orbite(c);
    var md = k.seg("Flèche rouge", [["somme", "Somme u + v"], ["diff", "Différence u − v"], ["mult", "Multiple λu"]], "somme", stop);
    var nom = ["x", "y", "z"], su = nom.map(function(a, i){ return k.slider("u : " + a, -4, 4, 0.5, [3, 1, 2][i], "", stop); }), sv = nom.map(function(a, i){ return k.slider("v : " + a, -4, 4, 0.5, [-1, 3, 1][i], "", stop); });
    var sl = k.slider("Facteur λ", -2, 2, 0.1, 1.5, "", function(){ stop(); md.set("mult"); }), tc = k.toggle("Montrer les composantes de la flèche rouge", true, stop);
    var demo = D.demo(k, function(){ md.set("somme"); sl.set(1.5); tc.set(true); [3, 1, 2].forEach(function(z, i){ su[i].set(z); }); [-1, 3, 1].forEach(function(z, i){ sv[i].set(z); }); orb.remet(); ext = null; }), ro = k.readouts(["‖u‖", "‖v‖", "u + v", "‖u + v‖", "u − v", "λu"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    var TI = [[0, "À quelle distance du départ ?"],
      [3, [["Premier vol : "], ["(3 ; 1 ; 2)", BL]], ["3 selon x, 1 selon y, 2 selon z (la hauteur)", "3 selon x, 1 selon y, 2 selon z"]],
      [6, [["Deuxième vol : "], ["(−1 ; 3 ; 1)", OR]]],
      [8.9, [["Arrivée : "], ["(2 ; 4 ; 3)", RO]], "on additionne axe par axe"],
      [12.2, [["Au sol : "], ["√20 ≈ 4,47", VE]], "2² + 4² = 20 : Pythagore"],
      [15.6, [["Distance : "], ["√29 ≈ 5,39", RO]], "20 + 3² = 29 : Pythagore, avec la hauteur"],
      [19.6, [["Tout droit : "], ["5,39", RO], [", pas 7,06"]], ["3,74 + 3,32 = 7,06 : c'est le trajet avec le détour", "7,06 : le trajet avec le détour"]]];
    /* ---- gestes : anneaux au sol (x, y), pointes (hauteur) ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 26; G.h.forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; best = z; } });
      if (orb.geste(type, p, !!best || p.y > 446)) return; if (type === "move"){ c.cv.style.cursor = best ? "grab" : p.y < 446 ? "move" : "default"; return; }
      if (type === "down" && best){ stop(); render(); drag = {k:best[0], x:p.x, y:p.y, u:lit(su), v:lit(sv), l:sl.value, Y:G.Y}; }
      if (type === "drag" && drag){ var z = drag.k, Y = drag.Y, s = z[0] === "u" ? su : sv, w = z[0] === "u" ? drag.u : drag.v;
        if (z === "l"){ var A = Y.I(0, 0, 0), B = Y.I(-w[1], -w[0], w[2]); w = drag.u; B = Y.I(-w[1], -w[0], w[2]); var bx = B[0] - A[0], by = B[1] - A[1], n2 = bx * bx + by * by; if (n2 > 1) sl.set(D.clamp(Math.round((drag.l + ((p.x - drag.x) * bx + (p.y - drag.y) * by) / n2) * 10) / 10, -2, 2)); }
        else if (z[1] === "z") pose(s[2], w[2] - (p.y - drag.y) / Y.vz); else { var a0 = Y.inv(drag.x, drag.y, 0), a1 = Y.inv(p.x, p.y, 0); pose(s[0], w[0] - (a1[1] - a0[1])); pose(s[1], w[1] - (a1[0] - a0[0])); } render(); }
      if (type === "up") drag = null; });
    function lit(s){ return s.map(function(z){ return +z.value; }); } function pose(s, x){ s.set(D.clamp(Math.round(x * 2) / 2, -4, 4)); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), m = on ? "somme" : md.value, u = lit(su), v = lit(sv), l = +sl.value, O = [0, 0, 0], som = add(u, v), dif = add(u, mul(v, -1)), lu = mul(u, l), R = m === "somme" ? som : m === "diff" ? dif : lu, nu = nor(u), nv = nor(v), nR = nor(R), nm = m === "somme" ? "u + v" : m === "diff" ? "u − v" : D.nz(l, 1).replace(/^−/, "−") + " u";
      var e = function(a, b){ return on ? D.ease(D.u(t, a, b)) : 1; }, pu = e(0.3, 2.7), pv = e(6.3, 8.5), pr = e(9, 10), cy = on ? t : 99;
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (m === "somme") Q.head(ctx, W, [["‖u + v‖" + eg(nR) + nb(nR), RO]], ["u + v = " + co(R) + " et ‖u‖ + ‖v‖" + eg(nu + nv) + nb(nu + nv), "u + v = " + co(R)]); else if (m === "diff") Q.head(ctx, W, [["‖u − v‖" + eg(nR) + nb(nR), RO]], ["u − v = " + co(R) + " : de la pointe de v à celle de u", "u − v = " + co(R)]); else Q.head(ctx, W, [["‖" + nm + "‖" + eg(nR) + nb(nR), RO]], [nm + " = " + co(R) + (l < 0 ? " : sens opposé à u" : l > 0 ? " : même sens que u" : " : le vecteur nul"), nm + " = " + co(R)]);
      /* étendue du quartier (en carreaux), puis vue qui tient toujours dans le cadre */
      var P = m === "somme" ? [u, som] : m === "diff" ? [u, v] : [u, lu], E = on ? [-2, 4, -1, 5, 0, 3] : P.reduce(function(a, p){ return [Math.min(a[0], Math.floor(p[0] - 0.5)), Math.max(a[1], Math.ceil(p[0] + 0.5)), Math.min(a[2], Math.floor(p[1] - 0.5)), Math.max(a[3], Math.ceil(p[1] + 0.5)), Math.min(a[4], p[2]), Math.max(a[5], p[2])]; }, [-2, 4, -1, 5, 0, 3]); if (drag && ext) E = ext; ext = E;
      var h0 = 92, h1 = 440, y1 = Q.vue(1, 0, 0, dk, orb), b = [1e9, -1e9, 1e9, -1e9]; [[E[0], E[2], -0.3], [E[1], E[2], -0.3], [E[0], E[3], -0.3], [E[1], E[3], -0.3], [E[1], E[3], 0.9]].concat(P.concat([O]).map(function(p){ return [p[0], p[1], Math.max(p[2], E[5] > 3 ? 0 : p[2]) + 0.7]; })).concat(on ? [[2, 4, 3.5]] : []).concat([[0, 0, E[4]]]).forEach(function(p){ var q = y1.I(-p[1], -p[0], p[2]); b = [Math.min(b[0], q[0]), Math.max(b[1], q[0]), Math.min(b[2], q[1]), Math.max(b[3], q[1])]; });
      var z = Math.min((W - 18) / (b[1] - b[0]), (h1 - h0) / (b[3] - b[2])), cx = W / 2 - (b[0] + b[1]) / 2 * z, cyy = (h0 + h1) / 2 - (b[2] + b[3]) / 2 * z; if (!on && !drag && G.vu && G.W === W){ var vt = z < G.vu[0] - 0.01 ? 0.7 : 0.18; z = D.lerp(G.vu[0], z, vt); cx = D.lerp(G.vu[1], cx, vt); cyy = D.lerp(G.vu[2], cyy, vt); } else if (drag && G.vu){ z = G.vu[0]; cx = G.vu[1]; cyy = G.vu[2]; } G.vu = [z, cx, cyy]; G.W = W;
      var Y = G.Y = Q.vue(z, cx, cyy, dk, orb); function I(p){ return Y.I(-p[1], -p[0], p[2]); } G.h = [];
      function bat(x, a, d, g, hh, col){ return [-a - g / 2, -x - d / 2, function(q){ Y.ombre(q, -a - g / 2, -x - d / 2, 0.55, 0.16); Y.maison(q, -a - g, -x - d, g, d, hh, col, {lum:dk ? 0.6 : 0, ne:Math.round(hh / 0.3), nf:3}); }]; }
      function arb(x, a, hh){ return [-a, -x, function(q){ Y.arbre(q, -a, -x, hh); }]; }
      function li(p, q, col, w, dash){ var A = I(p), B = I(q); D.line(ctx, [A, B], col, w, dash); }
      /* flèche en volume : tube à trois tons et pointe ; sous le sol, en pointillé ; son ombre reste au sol */
      function fle(p, q, col, w, f){ if (f <= 0) return; q = add(p, mul(add(q, mul(p, -1)), f)); var A = I(p), B = I(q), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 2) return; var a = Math.atan2(B[1] - A[1], B[0] - A[0]), hd = Math.min(L, 9 + w * 2.1), ux = Math.cos(a), uy = Math.sin(a), X0 = [B[0] - ux * hd * 0.8, B[1] - uy * hd * 0.8], cn = dk ? D.nt(ctx, col) : col, sous = Math.min(p[2], q[2]) < -1e-6;
        ctx.save(); ctx.lineCap = "round"; if (sous){ ctx.globalAlpha *= 0.75; ctx.setLineDash([w * 1.4, w * 1.6]); } [[0, -0.22, 1], [-0.12, 0.05, 0.72], [-0.24, 0.42, 0.28]].forEach(function(s){ ctx.strokeStyle = D.shade(cn, s[1]); ctx.lineWidth = w * s[2]; ctx.beginPath(); ctx.moveTo(A[0] + uy * w * s[0] * -1, A[1] + ux * w * s[0]); ctx.lineTo(X0[0] - uy * w * s[0], X0[1] + ux * w * s[0]); ctx.stroke(); }); ctx.setLineDash([]);
        var g = hd * 0.46; ctx.fillStyle = D.shade(cn, -0.22); ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(B[0] - ux * hd - uy * g, B[1] - uy * hd + ux * g); ctx.lineTo(B[0] - ux * hd + uy * g, B[1] - uy * hd - ux * g); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.shade(cn, 0.22); ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(B[0] - ux * hd, B[1] - uy * hd); ctx.lineTo(B[0] - ux * hd + uy * g, B[1] - uy * hd - ux * g); ctx.closePath(); ctx.fill(); ctx.restore(); }
      function omb(p, q, f){ if (f <= 0) return; q = add(p, mul(add(q, mul(p, -1)), f)); li([p[0], p[1], 0], [q[0], q[1], 0], dk ? "rgba(0,8,20,.45)" : "rgba(25,50,20,.26)", 5); }
      var MO = []; function mot(s, p, col, dx, dy, al){ MO.push([s, p, col, dx, dy, al * ctx.globalAlpha]); }
      /* place libre pour une étiquette : l'endroit voulu, sinon juste à côté */
      var BX = SFA.studio ? [] : [[88, 434, 156, 26]]; function libre(x, y, w, hh){ var o = [[0, 0], [0, -20], [0, 20], [22, 0], [-22, 0], [22, -18], [-22, -18], [22, 18], [-22, 18], [0, -38], [0, 38], [44, 0], [-44, 0], [44, -20], [-44, 20]], i, j, a, q, ok; for (i = 0; i <= o.length; i++){ a = o[i] || o[0]; q = [D.clamp(x + a[0], w / 2 + 12, W - w / 2 - 12), D.clamp(y + a[1], 92, 438)]; ok = true; for (j = 0; j < BX.length && ok; j++) ok = Math.abs(q[0] - BX[j][0]) > (w + BX[j][2]) / 2 || Math.abs(q[1] - BX[j][1]) > (hh + BX[j][3]) / 2; if (ok) break; } BX.push([q[0], q[1], w, hh]); return q; }
      function mot2(s, p, col, dx, dy, al){ if (al <= 0) return; var A = I(p); A = libre(A[0] + dx, A[1] + dy, D.tw(ctx, s, mob ? 16 : 18, 900) + 2, 17); ctx.save(); ctx.globalAlpha *= al; D.T(ctx, s, A[0], A[1], {s:mob ? 16 : 18, w:900, c:dk ? D.nt(ctx, col) : col, halo:dk ? "rgba(16,26,43,.92)" : "rgba(255,255,255,.95)", hw:5}); ctx.restore(); }
      /* composantes d'une flèche : le long de x, puis de y, puis la hauteur */
      function pas(p, w, col, f, al){ var a = [p[0] + w[0], p[1], p[2]], b2 = [a[0], a[1] + w[1], p[2]], q = add(p, w), gau = I(q)[0] < I(p)[0], L = [[p, a, w[0], 0, 17], [a, b2, w[1], 15, 11], [b2, q, w[2], gau ? -15 : 14, 0]]; ctx.save(); ctx.globalAlpha *= al; L.forEach(function(s, i){ var g = D.clamp(f * 3 - i, 0, 1); if (g <= 0 || Math.abs(s[2]) < 1e-9) return; var q2 = add(s[0], mul(add(s[1], mul(s[0], -1)), g)); li(s[0], q2, dk ? D.nt(ctx, col) : col, 3, [7, 5]); mot(nb(s[2]), mul(add(s[0], s[1]), 0.5), col, s[3], s[4], g); }); ctx.restore(); }
      function drone(p){ var A = -p[1], B = -p[0], C = p[2] + 0.10, n = [[-1, -1], [1, -1], [-1, 1], [1, 1]], s = 0.30, gr = dk ? "#9fb4d2" : "#2b3a50";
        function rot(o, i){ var q = Y.I(A + o[0] * s, B + o[1] * s, C + 0.10), rx = 0.20 * Y.rx, ry = 0.20 * Y.ry, an = T0 * 22 * (i % 2 ? 1 : -1) + i; ctx.fillStyle = dk ? "rgba(190,215,245,.28)" : "rgba(43,58,80,.20)"; ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, 6.2832); ctx.fill(); D.line(ctx, [[q[0] - Math.cos(an) * rx, q[1] - Math.sin(an) * ry], [q[0] + Math.cos(an) * rx, q[1] + Math.sin(an) * ry]], gr, 1.6); D.disc(ctx, q[0], q[1], 2.2, "#e0452f"); }
        n.forEach(function(o){ Y.tige(ctx, [A, B, C + 0.03], [A + o[0] * s, B + o[1] * s, C + 0.05], 0.055, gr); Y.tige(ctx, [A + o[0] * s, B + o[1] * s, C + 0.03], [A + o[0] * s, B + o[1] * s, C + 0.10], 0.05, gr); }); rot(n[0], 0); rot(n[1], 1); rot(n[2], 2);
        [[-1, 1], [1, 1], [1, -1]].forEach(function(o){ Y.tige(ctx, [A + o[0] * 0.11, B + o[1] * 0.11, C], [A + o[0] * 0.15, B + o[1] * 0.15, C - 0.10], 0.03, gr); }); Y.boite(ctx, A - 0.14, B - 0.14, C - 0.02, 0.28, 0.28, 0.11, dk ? ["#dfe9f6", "#8fa5c4", "#6f86a8"] : ["#ffffff", "#cfd9e6", "#aebccd"]); Y.boite(ctx, A - 0.07, B - 0.07, C + 0.09, 0.14, 0.14, 0.03, "#e0452f"); rot(n[3], 3); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [E.join(), z.toFixed(2), cx.toFixed(1), cyy.toFixed(1)].join("|"), function(x){ Y.socle(x, -E[3], -E[2], -E[1], -E[0], {sol:"herbe", pas:1, ep:0.22}); var i, A, B, g = dk ? "rgba(190,215,245,.20)" : "rgba(255,255,255,.62)"; for (i = E[0]; i <= E[1]; i++){ A = I([i, E[2], 0]); B = I([i, E[3], 0]); D.line(x, [A, B], g, 1); } for (i = E[2]; i <= E[3]; i++){ A = I([E[0], i, 0]); B = I([E[1], i, 0]); D.line(x, [A, B], g, 1); }
          /* axes peints au sol, mât gradué pour z */
          var ax = dk ? "#dbe7f7" : "#24405f"; [[[E[0], 0, 0], [E[1] - 0.1, 0, 0]], [[0, E[2], 0], [0, E[3] - 0.1, 0]]].forEach(function(s){ var p = I(s[0]), q = I(s[1]); D.arrow(x, p[0], p[1], q[0], q[1], ax, 2.2, 11); }); A = I([0, 0, 0]); Y.disque(x, 0, 0, 0, 0.34, dk ? "#d9e5f5" : "#ffffff"); Y.disque(x, 0, 0, 0, 0.27, dk ? "#31496d" : "#3f79b8");
          Y.trie(x, [bat(3.1, 2.9, 0.75, 0.95, 0.9, "#8fb0d6"), bat(3.1, 4.1, 0.75, 0.75, 0.6, "#e8d3ad"), bat(-1.8, 4.0, 0.9, 0.8, 0.9, "#e9a66b"), bat(-0.65, 4.1, 0.85, 0.7, 0.6, "#b9c8dd"), arb(-1.55, 2.5, 0.7), arb(-1.6, -0.6, 0.75), arb(-1.5, 0.75, 0.6), arb(3.6, -0.6, 0.75), arb(2.2, -0.65, 0.55), arb(0.5, 4.55, 0.6)]); });
        /* mât z, avec un trait par carreau de hauteur */
        var zt = Math.max(3.6, E[5] + 0.4), a = I(O), b3 = I([0, 0, zt]), ax = dk ? "#dbe7f7" : "#24405f", i; D.arrow(ctx, a[0], a[1], b3[0], b3[1], ax, 2.2, 11); for (i = 1; i < zt - 0.3; i++){ var q = I([0, 0, i]); D.line(ctx, [[q[0] - 4, q[1]], [q[0] + 4, q[1]]], ax, 1.8); }
        /* ombres au sol, composantes, flèches */
        var dr = m === "somme" ? (pv > 0 ? add(u, mul(v, pv)) : mul(u, pu)) : m === "diff" ? u : lu;
        if (m === "somme"){ omb(O, u, pu); omb(u, som, pv); } else if (m === "diff"){ omb(O, u, 1); omb(O, v, 1); } else { omb(O, u, 1); omb(O, lu, 1); }
        if (on){ if (cy > 3 && cy < 6.2) pas(O, u, BL, D.u(cy, 3.1, 4.8), 1 - D.u(cy, 5.9, 6.2)); if (cy > 6 && cy < 9) pas(u, v, OR, D.u(cy, 6.2, 8.2), 1 - D.u(cy, 8.7, 9)); }
        var gs = on ? D.u(cy, 12.2, 13.8) : 1, gz = on ? D.u(cy, 15.6, 16.4) : 1, sol = [som[0], som[1], 0];
        if (on && gs > 0){ var ge = dk ? D.nt(ctx, VE) : VE, x1 = [som[0], 0, 0]; li(O, mul(x1, D.u(gs, 0, 0.35)), ge, 3, [7, 5]); if (gs > 0.35) li(x1, [som[0], som[1] * D.u(gs, 0.35, 0.7), 0], ge, 3, [7, 5]); if (gs > 0.7) li(O, mul(sol, D.u(gs, 0.7, 1)), ge, 5); if (gz > 0) li(sol, [som[0], som[1], som[2] * gz], ge, 5); mot("2", [1, 0, 0], VE, 4, 17, D.u(gs, 0.2, 0.35)); mot("4", [2, 2, 0], VE, 16, 10, D.u(gs, 0.55, 0.7)); mot("4,47", [1.05, 2.1, 0], VE, -6, 18, D.u(gs, 0.85, 1)); mot("3", [2, 4, 1.35], VE, -14, 0, gz); }
        if (!on && tc.value) pas(m === "diff" ? v : O, R, VE, 1, 1);
        /* fil à plomb et anneaux */
        P.concat(on ? [] : []).forEach(function(p, j){ if (on && (j ? pv < 1 : pu < 1)) return; if (on && j === 1 && gz > 0) return; li(p, [p[0], p[1], 0], dk ? "rgba(219,231,247,.55)" : "rgba(36,64,95,.5)", 1.6, [3, 4]); });
        if (on && (pu < 1 || (pv > 0 && pv < 1))) li(dr, [dr[0], dr[1], 0], dk ? "rgba(219,231,247,.55)" : "rgba(36,64,95,.5)", 1.6, [3, 4]);
        Y.disque(ctx, -dr[1], -dr[0], 0, 0.27, dk ? "#000814" : "#1d3a16", 0.3);
        if (m === "somme"){ fle(O, u, BL, 7, pu); fle(u, som, OR, 7, pv); fle(O, som, RO, 8, pr); } else if (m === "diff"){ fle(O, v, OR, 7, 1); fle(O, u, BL, 7, 1); fle(v, u, RO, 8, 1); } else { fle(O, lu, RO, 10, 1); fle(O, u, BL, 5, 1); }
        if (dr[2] > -1e-6) drone(dr); if (m === "diff" && v[2] > -1e-6) drone(v);
      });
      /* poignées */
      var H2 = m === "somme" ? [["u", u], ["v", som]] : m === "diff" ? [["u", u], ["v", v]] : [["u", u]]; if (!on || t > 9) H2.forEach(function(s){ var p = s[1], col = s[0] === "u" ? BL : OR, f = I([p[0], p[1], 0]), tp = I(p); if (Math.abs(p[2]) > 0.3) G.h.push([s[0] + "z", tp[0], tp[1]]); G.h.push([s[0], f[0], f[1]]); if (!on){ D.raw(ctx, function(){ Y.plan(ctx, [-p[1], -p[0], 0], [1, 0, 0], [0, 1, 0], function(x){ x.beginPath(); x.arc(0, 0, 0.24, 0, 6.2832); x.lineWidth = 0.09; x.strokeStyle = "#ffffff"; x.stroke(); x.lineWidth = 0.05; x.strokeStyle = col; x.stroke(); }); }); D.appel(ctx, f[0], f[1], 9, col, T0); } });
      if (!on && m === "mult" && nR > 0.2){ var tl = I(lu); G.h = G.h.filter(function(g){ return Math.hypot(g[1] - tl[0], g[2] - tl[1]) > 14; }); G.h.push(["l", tl[0], tl[1]]); D.appel(ctx, tl[0], tl[1], 10, RO, T0); }
      /* noms des flèches et des axes, coordonnées de l'arrivée */
      var dp = m === "somme" ? (pv > 0 ? (pv === 1 ? som : null) : pu === 1 ? u : null) : m === "diff" ? null : lu; if (dp && dp[2] > -1e-6 && (on || m === "somme")){ var dA = I(add(dp, [0, 0, 0.35])); var ht = dA[1] - 26 >= 92, dB = I(add(dp, [0, 0, 0.1])), sg = dB[0] > W * 0.3 ? -1 : 1; var tr = ht ? Q.tag(ctx, dA[0], dA[1] - 26, [[co(dp), dp === u ? BL : RO, 15.5]], dA[0], dA[1] - 2, W) : Q.tag(ctx, dB[0] + sg * (mob ? 74 : 88), Math.max(94, dB[1]), [[co(dp), dp === u ? BL : RO, 15.5]], dB[0] + sg * 24, dB[1], W); BX.push([(tr[0] + tr[2]) / 2, (tr[1] + tr[3]) / 2, tr[2] - tr[0], tr[3] - tr[1]]); }
      function nomf(s, p, q, col, dx, dy, al){ if (al <= 0 || nor(add(q, mul(p, -1))) < 0.2) return; var A = I(mul(add(p, q), 0.5)); ctx.save(); A = libre(A[0] + dx, A[1] + dy, D.tagW(ctx, s, 15) + 2, 25); ctx.globalAlpha *= al; D.tag(ctx, s, A[0], A[1], {s:15, bg:col}); ctx.restore(); }
      if (m === "somme"){ nomf("u", O, u, BL, 16, 12, D.u(pu, 0.5, 0.9)); nomf("v", u, som, OR, 12, -14, D.u(pv, 0.5, 0.9)); nomf("u + v", O, som, RO, -30, -8, D.u(pr, 0.5, 1)); } else if (m === "diff"){ nomf("u", O, u, BL, 16, 12, 1); nomf("v", O, v, OR, -16, 12, 1); nomf("u − v", v, u, RO, 0, -20, 1); } else { nomf("u", O, u, BL, 18, 12, 1); nomf(nm, l > 0 ? u : O, lu, RO, -34, -10, Math.abs(l) > 0.05 ? 1 : 0); }
      D.raw(ctx, function(){ MO.forEach(function(q){ mot2.apply(null, q); }); });
      [["x", [E[1] - 0.25, 0, 0], 4, 18], ["y", [0, E[3] - 0.25, 0], -8, 18], ["z", [0, 0, Math.max(3.6, E[5] + 0.4)], -13, 4]].forEach(function(s){ var A = I(s[1]); A = libre(A[0] + s[2], A[1] + s[3], 12, 16); D.T(ctx, s[0], A[0], A[1], {s:16, w:900, c:"#24405f", halo:true}); });
      if (!SFA.studio) orb.conseil(ctx, 88, 434, T0);
      /* ---- carte : chaque axe s'additionne à part ; puis les longueurs ---- */
      var x0 = 14, y0 = 454, w0 = W - 28, hc = H - y0 - 12; Q.carte(ctx, x0, y0, w0, hc); var xl = x0 + 40, xr = x0 + w0 - (mob ? 126 : 150), all = [0]; u.forEach(function(q, j){ all.push(q, m === "mult" ? lu[j] : m === "diff" ? dif[j] : som[j]); }); var lo = Math.min(-1, Math.min.apply(null, all)), hi = Math.max(4, Math.max.apply(null, all)), X = function(q){ return xl + (q - lo) / (hi - lo) * (xr - xl); };
      D.line(ctx, [[X(0), y0 + 12], [X(0), y0 + 92]], dk ? "#5d7aa3" : "#aebccd", 1.4);
      nom.forEach(function(a, j){ var y = y0 + 25 + j * 27, r = m === "somme" ? som[j] : m === "diff" ? dif[j] : lu[j], d2 = m === "diff" ? -v[j] : v[j], f1 = m === "somme" ? pu : 1, f2 = m === "somme" ? pv : 1; D.T(ctx, a, x0 + 18, y, {s:17, w:900, c:"#24405f"});
        function bar(p, q, yy, col){ if (Math.abs(q - p) < 1e-9) return; D.raw(ctx, function(){ D.arrow(ctx, X(p), yy, X(q), yy, dk ? D.nt(ctx, col) : col, 5, 10); }); }
        bar(0, u[j] * f1, y - 5, BL); if (m !== "mult") bar(u[j], u[j] + d2 * f2, y + 5, OR); else bar(0, r, y + 5, RO);
        var rt = on && pr <= 0 ? [] : [[nb(r), RO]], tx; if (m === "mult") tx = [[D.nz(l, 1) + " × ", dk ? "#dbe7f7" : "#24405f"], [pn(u[j]), BL], [" = ", 0]].concat(rt); else tx = on && t < 3 ? [] : on && t < 6.2 ? [[nb(u[j]), BL]] : [[nb(u[j]), BL], [m === "diff" ? " − " : " + ", 0], [pn(v[j]), OR]].concat(rt.length ? [[" = ", 0]] : []).concat(rt); tx.forEach(function(q){ if (!q[1]) q[1] = dk ? "#dbe7f7" : "#24405f"; else if (dk) q[1] = D.nt(ctx, q[1]); }); if (tx.length) D.raw(ctx, function(){ D.seg(ctx, tx, x0 + w0 - 14, y, mob ? 15 : 16.5, "right"); });
        if (!on || pr > 0) if (m !== "mult") D.raw(ctx, function(){ D.disc(ctx, X(r), y, 5.5, "#ffffff"); D.disc(ctx, X(r), y, 4, dk ? D.nt(ctx, RO) : RO); }); });
      var yb = y0 + 104, tot = Math.max(0.5, m === "mult" ? Math.max(nu, nR) : nu + nv), bx = x0 + 14, bw = w0 - 28, kx = bw / tot; function brr(x, y, w, col, s, al){ if (w < 1) return; D.raw(ctx, function(){ D.rr(ctx, x, y, w, 20, 5); ctx.fillStyle = col; ctx.fill(); if (s && al !== 0){ var f = mob ? 13 : 14; while (f > 12 && D.tw(ctx, s, f, 800) > w - 8) f -= 0.5; if (D.tw(ctx, s, f, 800) <= w - 6) D.T(ctx, s, x + w / 2, y + 10.5, {s:f, w:800, c:"#ffffff"}); } }); }
      if (m !== "mult"){ brr(bx, yb - 4, nu * kx * (m === "somme" ? pu : 1) - 1, BL, pu === 1 ? "‖u‖" + eg(nu) + nb(nu) : ""); brr(bx + nu * kx + 1, yb - 4, nv * kx * (m === "somme" ? pv : 1) - 1, OR, pv === 1 ? "‖v‖" + eg(nv) + nb(nv) : ""); } else brr(bx, yb - 4, nu * kx, BL, "‖u‖" + eg(nu) + nb(nu));
      var f3 = on ? D.ease(D.u(t, 15.8, 16.8)) : 1; brr(bx, yb + 20, nR * kx * f3, RO, f3 === 1 ? "‖" + nm + "‖" + eg(nR) + nb(nR) : ""); if (on && f3 === 0 && pr > 0) D.T(ctx, "tout droit : ?", bx + 2, yb + 31, {s:14, w:800, c:RO, a:"left"});
      V.end();
      var q0 = on && t < 2.7, q1 = on && t < 8.5, q2 = on && t < 9, q3 = on && t < 15.6; function ap(z){ return eg(z).replace(/[= ]/g, "").replace("≈", "≈ ") + nb(z); } ro.set(0, q0 ? "?" : ap(nu)); ro.set(1, q1 ? "?" : ap(nv)); ro.set(2, q2 ? "?" : co(som)); ro.set(3, q3 ? "?" : ap(nor(som))); ro.set(4, co(dif)); ro.set(5, co(lu));
      if (on && t < 19.6) nt("Le drone décolle de O. Un carreau au sol vaut 1, un trait du mât aussi."); else if (!on && P.some(function(p){ return p[2] < -1e-6; })) nt("Une hauteur négative mène sous le sol : le drone n'y va pas, mais le calcul reste le même.", "warn"); else if (m === "mult") nt("‖λu‖ = |λ|·‖u‖ = " + D.nz(Math.abs(l), 1) + " × " + nb(nu) + eg(nR) + nb(nR) + (l < 0 ? " ; λ < 0 : le sens est inversé." : ".")); else if (m === "diff") nt("u − v va de la pointe de v à la pointe de u : v + (u − v) = u."); else nt(nu + nv - nR < 1e-6 && nu > 0 && nv > 0 ? "‖u + v‖ = ‖u‖ + ‖v‖ : u et v ont le même sens, aucun détour." : "Inégalité triangulaire : ‖u + v‖" + eg(nR) + nb(nR) + " ≤ ‖u‖ + ‖v‖" + eg(nu + nv) + nb(nu + nv) + "."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } render(); }).play();
  }
});
})();
/* </v8 um-c07-vecteurs-3d> */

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
/* <v8 um-c07-produit-vectoriel> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une vis au coin du parallélogramme ; on tourne de u vers v, elle avance dans le sens de u × v ; la longueur de la flèche est l'aire, en carreaux */
var H = 620, BL = "#1f5fbf", OR = "#d9650f", VE = "#0f7a4d", RO = "#c22f2f", TAU = 6.2831853;
function z0(v){ return Math.abs(v) < 5e-9 ? 0 : v; } function nb(v){ return D.nz(z0(v), 2); } function pn(v){ return v < -5e-9 ? "(" + nb(v) + ")" : nb(v); } function eg(v){ return Math.abs(v - Math.round(v * 100) / 100) < 1e-6 ? " = " : " ≈ "; } function co(a){ return "(" + a.map(nb).join(" ; ") + ")"; }
function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; } function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function nor(a){ return Math.sqrt(dot(a, a)); } function cro(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
SFA.sim({
  id:"um-c07-produit-vectoriel", ch:"c07", titre:"Le produit vectoriel : normale et aire du parallélogramme", tag:"Vecteurs et droites",
  resume:"u × v est perpendiculaire aux deux vecteurs, dans le sens où avance une vis que l'on tourne de u vers v ; sa norme est l'aire du parallélogramme.",
  but:"Tourne de u vers v : la vis avance, et u × v part dans le même sens. Attrape la pointe de u ou de v pour la déplacer à l'horizontale, glisse à côté pour tourner la vue. La longueur de la flèche rouge suit l'aire du parallélogramme, comptée en carreaux. Quand u et v deviennent parallèles, l'aire s'annule. (La flèche rouge est dessinée à l'échelle 0,3 pour rester dans le cadre. Si l'aire dépasse environ 10, l'échelle diminue encore et la flèche garde la même longueur : lis l'échelle sous le dessin.)",
  aRetenir:"u × v = (y₁z₂ − z₁y₂ ; z₁x₂ − x₁z₂ ; x₁y₂ − y₁x₂). ‖u × v‖ = ‖u‖‖v‖ sin θ = aire du parallélogramme. u × v = −(v × u). u × v = 0 ⇔ u ∥ v.",
  piege:"Le produit vectoriel n'est pas commutatif : échanger u et v change le sens de la normale (règle de la main droite, ou de la vis).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, Tc = 0, G = {}, drag = null, az = -1.0, el = 0.44, last = [0, 0, 1], ltir = [1, 0, 0], box = null, tourne = false;
    var nom = ["x", "y", "z"], U0 = [3, 0, 0], V0 = [1, 3, 1], su = nom.map(function(a, i){ return k.slider("u : " + a, -4, 4, 0.5, U0[i], "", stop); }), sv = nom.map(function(a, i){ return k.slider("v : " + a, -4, 4, 0.5, V0[i], "", stop); });
    var od = k.seg("Ordre", [["uv", "u × v"], ["vu", "v × u (sens contraire)"]], "uv", stop), tr = k.toggle("Angles droits avec u et v", true, stop);
    k.button("▶ Faire tourner v autour de z", function(){ var z = !tourne; stop(); tourne = z; }, true);
    var demo = D.demo(k, function(){ tourne = false; od.set("uv"); tr.set(true); box = null; drive(0); }), ro = k.readouts(["u × v", "Aire = ‖u × v‖", "‖u‖‖v‖ sin θ", "Angle θ", "(u × v)·u", "(u × v)·v"]), nt = D.note(k), u = U0.slice(), v = V0.slice(), N0 = cro(U0, V0), E1 = mul(U0, 1 / nor(U0)), E2 = cro(mul(N0, 1 / nor(N0)), E1), LV = nor(V0), TH = Math.acos(dot(U0, V0) / nor(U0) / LV), vis = {h:0, k:1, s:1};
    function pose(s, w){ s.forEach(function(z, i){ z.set(D.clamp(Math.round(w[i] * 2) / 2, -4, 4)); }); } function lire(){ u = su.map(function(z){ return +z.value; }); v = sv.map(function(z){ return +z.value; }); }
    function stop(){ tourne = false; if (demo.on){ var w = v.slice(); demo.stop(); pose(sv, w); Tc = 0; box = null; } lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var g = va(t, [[11.8, 1], [13.6, 0], [16, 0], [17.4, 1]]), th = TH * g; u = U0.slice(); v = g === 1 ? V0.slice() : add(mul(E1, LV * Math.cos(th)), mul(E2, LV * Math.sin(th))); su.forEach(function(z, i){ z.set(u[i]); }); sv.forEach(function(z, i){ z.set(v[i]); });
      vis = {h:va(t, [[0.2, -0.55], [2.8, -0.15], [3.1, -0.15], [6.4, 0.55], [17, 0.55], [20.2, -0.55], [21.9, -0.55], [25, 0.55]]), s:t < 16 || t >= 21.8 ? 1 : -1, k:t < 16 ? va(t, [[3.4, 0], [6.4, 1]]) : t < 21.8 ? va(t, [[17, 0], [20.2, 1], [21.2, 1], [21.8, 0]]) : va(t, [[21.9, 0], [25, 1]])}; az = -1.0 + 0.20 * Math.sin(t * TAU / TF); el = 0.44; }
    var TI = [[0, [["Vers où pointe "], ["u × v", RO], [" ?"]], ""],
      [3, [["De u vers v, "], ["la vis monte", RO]], ["u × v part du même côté, à angle droit avec u et avec v", "u × v part du même côté"]],
      [7.4, [["Sa longueur : "], ["9,49", RO]], ["l'aire du parallélogramme, comptée en carreaux", "l'aire, comptée en carreaux"]],
      [11.6, "On ferme l'angle", ""],
      [13.8, [["Même direction : "], ["u × v = 0", RO]], ["aire nulle, donc flèche nulle"]],
      [17, [["De v vers u, "], ["la vis descend", RO]], ["v × u = −(u × v) : même longueur, sens contraire", "même longueur, sens contraire"]],
      [21.9, [["À angle droit, "], ["sens de la vis", RO]], ["u × v : tourne de u vers v, la vis montre le sens", "tourne de u vers v : la vis montre le sens"]]];
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 28; (G.h || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; best = z[0]; } }); var zo = p.y > 88 && p.y < 446;
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : zo ? "move" : "default"; return; }
      if (type === "down"){ if (best){ stop(); drag = {k:best, x:p.x, y:p.y, u:u.slice(), v:v.slice(), az:az, el:el, s:G.s}; } else if (zo){ if (demo.on) stop(); drag = {k:"vue", x:p.x, y:p.y, az:az, el:el}; } }
      if (type === "drag" && drag){ var dx = p.x - drag.x, dy = p.y - drag.y; if (drag.k === "vue"){ az = drag.az - dx * 0.0095; el = D.clamp(drag.el + dy * 0.0075, -0.5, 1.45); }
        else { var a = dx / drag.s, e = Math.sin(drag.el), b = Math.abs(e) > 0.12 ? dy / drag.s / e : 0, w = drag.k === "u" ? drag.u : drag.v; tourne = false; pose(drag.k === "u" ? su : sv, [w[0] - a * Math.sin(drag.az) + b * Math.cos(drag.az), w[1] + a * Math.cos(drag.az) + b * Math.sin(drag.az), w[2]]); lire(); } render(); }
      if (type === "up") drag = null; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), sens = on ? vis.s : od.value === "uv" ? 1 : -1, w = cro(u, v), nw = nor(w), nu = nor(u), nv = nor(v), nul = nw < 1e-6, th = nu * nv > 1e-9 ? Math.atan2(nw, dot(u, v)) : 0, i;
      if (nul) w = [0, 0, 0]; var n = nul ? last : mul(w, 1 / nw); last = n; var e1 = nu > 1e-9 ? mul(u, 1 / nu) : nv > 1e-9 ? mul(v, 1 / nv) : ltir; if (nul){ n = add(n, mul(e1, -dot(n, e1))); if (nor(n) < 0.05) n = cro(e1, Math.abs(e1[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]); n = last = mul(n, 1 / nor(n)); } ltir = e1; var e2 = cro(n, e1), wp = mul(w, sens), sy = sens > 0 ? "u × v" : "v × u";
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, nul ? [[sy + " = 0", RO]] : [["‖" + sy + "‖" + eg(nw) + nb(nw), RO]], nul ? (nu < 0.01 || nv < 0.01 ? "l'un des deux vecteurs est nul : aucune aire, aucune flèche" : "u et v ont la même direction : aucune aire, aucune flèche") : [sy + " = " + co(wp) + ", perpendiculaire à u et à v", sy + " = " + co(wp)]);
      /* caméra orthographique et cadrage */
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el); function pr(P){ return [-P[0] * sa + P[1] * ca, P[2] * ce - se * (P[0] * ca + P[1] * sa)]; } function prof(P){ return ce * (P[0] * ca + P[1] * sa) + P[2] * se; }
      var f = Math.min(0.30, 3.1 / Math.max(nw, 1e-9)), Lf = nw * f, ref = Math.max(1.5, nu, nv) / 3.2, L = on ? [[0, 0, 0], U0, V0, add(U0, V0), add(u, v), mul(N0, 0.33), mul(N0, -0.33)] : [[0, 0, 0], u, v, add(u, v), mul(n, Math.max(1.9 * ref, Lf + 0.3)), mul(n, -Math.max(1.9 * ref, Lf + 0.3)), mul(e1, 1.2 * ref), mul(e1, -0.5 * ref), mul(e2, 0.9 * ref)], B = [1e9, -1e9, 1e9, -1e9]; L.forEach(function(P){ var q = pr(P); B = [Math.min(B[0], q[0]), Math.max(B[1], q[0]), Math.min(B[2], q[1]), Math.max(B[3], q[1])]; }); if (drag && drag.k !== "vue" && box) B = box; else if (box && !on) B = B.map(function(z, j){ return D.lerp(box[j], z, 0.2); }); box = B;
      var x0 = mob ? 34 : 46, y0 = 100, y1 = 424, s = Math.min((W - 2 * x0) / (B[1] - B[0]), (y1 - y0) / (B[3] - B[2]), 130), ox = W / 2 - (B[0] + B[1]) / 2 * s, oy = (y0 + y1) / 2 + (B[2] + B[3]) / 2 * s; G.s = s; function I(P){ var q = pr(P); return [ox + q[0] * s, oy - q[1] * s]; }
      var haut = prof(n) >= 0, O = [0, 0, 0], enc = dk ? "#9fb0c8" : "#8a95a3", hv = on ? vis.h : (function(){ var z = (Tc % 5.4) / 5.4; return sens > 0 ? va(z, [[0.04, -0.55], [0.72, 0.55]]) : va(z, [[0.04, 0.55], [0.72, -0.55]]); })(), av = on ? 1 : (function(){ var z = (Tc % 5.4) / 5.4; return Math.min(1, z / 0.05, (1 - z) / 0.05); })(); if (!on && Tc < 0.3) av = 1;
      function cn(col){ return dk ? D.nt(ctx, col) : col; } function pt(a, b, z){ return add(add(mul(e1, a), mul(e2, b)), mul(n, z)); }
      /* flèche en volume */
      function fle(p, q, col, ep, al){ var A = I(p), C = I(q), l = Math.hypot(C[0] - A[0], C[1] - A[1]); if (l < 2) return; var an = Math.atan2(C[1] - A[1], C[0] - A[0]), hd = Math.min(l, 10 + ep * 2.1), ux = Math.cos(an), uy = Math.sin(an), X = [C[0] - ux * hd * 0.8, C[1] - uy * hd * 0.8], k0 = cn(col); ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.lineCap = "round"; [[0, -0.24, 1], [-0.12, 0.06, 0.72], [-0.24, 0.45, 0.28]].forEach(function(z){ ctx.strokeStyle = D.shade(k0, z[1]); ctx.lineWidth = ep * z[2]; ctx.beginPath(); ctx.moveTo(A[0] - uy * ep * z[0], A[1] + ux * ep * z[0]); ctx.lineTo(X[0] - uy * ep * z[0], X[1] + ux * ep * z[0]); ctx.stroke(); });
        var g = hd * 0.46; function tri(a, b, cc){ ctx.fillStyle = cc; ctx.beginPath(); ctx.moveTo(C[0], C[1]); ctx.lineTo(C[0] - ux * hd - uy * g * a, C[1] - uy * hd + ux * g * a); ctx.lineTo(C[0] - ux * hd - uy * g * b, C[1] - uy * hd + ux * g * b); ctx.closePath(); ctx.fill(); } tri(1, -1, D.shade(k0, -0.24)); tri(-1, 0.1, D.shade(k0, 0.22)); ctx.restore(); }
      function poly(P, col){ ctx.beginPath(); P.forEach(function(p, j){ var q = I(p); ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); if (col){ ctx.fillStyle = col; ctx.fill(); } }
      /* prisme hexagonal d'axe n (écrou, tête de vis) */
      function hexa(R, a, b, ph, col){ var j, F = []; for (j = 0; j < 6; j++){ var g0 = ph + j * TAU / 6, g1 = g0 + TAU / 6, gm = (g0 + g1) / 2, d = prof(pt(Math.cos(gm), Math.sin(gm), 0)); if (d > 0) F.push([d, g0, g1, gm]); } F.sort(function(x, y){ return x[0] - y[0]; }); F.forEach(function(z){ var q = pr(pt(Math.cos(z[3]), Math.sin(z[3]), 0)); poly([pt(R * Math.cos(z[1]), R * Math.sin(z[1]), a), pt(R * Math.cos(z[2]), R * Math.sin(z[2]), a), pt(R * Math.cos(z[2]), R * Math.sin(z[2]), b), pt(R * Math.cos(z[1]), R * Math.sin(z[1]), b)], D.shade(col, D.clamp(-0.10 - 0.34 * q[0], -0.4, 0.2))); }); var P = [], zz = haut ? b : a; for (j = 0; j < 6; j++) P.push(pt(R * Math.cos(ph + j * TAU / 6), R * Math.sin(ph + j * TAU / 6), zz)); poly(P, D.shade(col, 0.34)); }
      /* tige filetée entre les hauteurs a et b : le filet est une vraie hélice, pas à droite */
      function tige(R, a, b, ph, pas, col){ if (b - a < 0.01) return; var A = I(pt(0, 0, a)), C = I(pt(0, 0, b)), q = pr(n), l = Math.hypot(q[0], q[1]); if (l > 0.03){ var px = -q[1] / l, py = q[0] / l, r = R * s, g = D.lin(ctx, A[0] - px * r, A[1] + py * r, A[0] + px * r, A[1] - py * r, [[0, D.shade(col, -0.34)], [0.34, D.shade(col, -0.05)], [0.62, D.shade(col, 0.5)], [0.82, D.shade(col, 0.05)], [1, D.shade(col, -0.24)]]); if (px < 0){ } ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(A[0] - px * r, A[1] + py * r); ctx.lineTo(A[0] + px * r, A[1] - py * r); ctx.lineTo(C[0] + px * r, C[1] - py * r); ctx.lineTo(C[0] - px * r, C[1] + py * r); ctx.closePath(); ctx.fill(); }
        poly(Array.apply(null, Array(28)).map(function(_, j){ return pt(R * Math.cos(j * TAU / 28), R * Math.sin(j * TAU / 28), haut ? a : b); }), D.shade(col, -0.3));
        ctx.strokeStyle = D.shade(col, -0.5); ctx.lineWidth = 1.7; ctx.lineCap = "round"; var tr0 = false, z; ctx.beginPath(); for (z = a; z <= b; z += pas / 26){ var g1 = (z / pas) * TAU, P = pt(R * Math.cos(g1), R * Math.sin(g1), z); if (prof(pt(Math.cos(g1), Math.sin(g1), 0)) > 0){ var y = I(P); ctx[tr0 ? "lineTo" : "moveTo"](y[0], y[1]); tr0 = true; } else tr0 = false; } ctx.stroke();
        poly(Array.apply(null, Array(28)).map(function(_, j){ return pt(R * Math.cos(j * TAU / 28), R * Math.sin(j * TAU / 28), haut ? b : a); }), D.shade(col, 0.42)); }
      var pas = 0.46, ph = hv / pas * TAU, Rv = 0.20 * ref, hb = hv * ref, bas = hb - 0.85 * ref, hau = hb + 0.48 * ref, acier = dk ? "#9db0c9" : "#aab6c6", lai = dk ? "#c79a45" : "#dda63f"; pas *= ref;
      function partBasse(){ ctx.save(); ctx.globalAlpha *= av; hexaOrdre(-1); ctx.restore(); } function hexaOrdre(cote){ if (cote < 0){ if (haut){ hexa(0.40 * ref, bas - 0.24 * ref, bas, ph, acier); tige(Rv, bas, Math.min(0, hau), ph, pas, acier); } else { tige(Rv, bas, Math.min(0, hau), ph, pas, acier); hexa(0.40 * ref, bas - 0.24 * ref, bas, ph, acier); } } else { if (haut){ hexa(0.38 * ref, 0, 0.2 * ref, 0.3, lai); tige(Rv, Math.max(0.2 * ref, bas), hau, ph, pas, acier); barre(); } else { barre(); tige(Rv, Math.max(0.2 * ref, bas), hau, ph, pas, acier); hexa(0.38 * ref, 0, 0.2 * ref, 0.3, lai); } } }
      /* barre de manœuvre en haut de la vis : on la voit tourner */
      function barre(){ var z = hau - 0.14 * ref, A = pt(0.62 * ref * Math.cos(ph), 0.62 * ref * Math.sin(ph), z), C = pt(-0.62 * ref * Math.cos(ph), -0.62 * ref * Math.sin(ph), z), T = [A, C].sort(function(x, y){ return prof(x) - prof(y); }); function bout(P, c0){ var q = I(P), r = 0.10 * ref * s; D.disc(ctx, q[0], q[1], r, D.shade(c0, -0.2)); D.disc(ctx, q[0] - r * 0.25, q[1] - r * 0.28, r * 0.6, D.shade(c0, 0.35)); } function bras(P){ var q0 = I(pt(0, 0, z)), q = I(P); D.line(ctx, [q0, q], D.shade(acier, -0.3), 0.085 * ref * s); D.line(ctx, [q0, q], D.shade(acier, 0.35), 0.03 * ref * s); } bras(T[0]); bout(T[0], T[0] === A ? "#e0452f" : "#3b4b60"); var M = [pt(0, 0, z - 0.1 * ref), pt(0, 0, z + 0.14 * ref)], q1 = I(M[0]), q2 = I(M[1]); D.line(ctx, [q1, q2], D.shade(acier, 0.1), Rv * 1.9 * s); bras(T[1]); bout(T[1], T[1] === A ? "#e0452f" : "#3b4b60"); }
      function axes(av2){ var o = I(O); [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function(a, j){ var La = Math.max(3, nu, nv) * 1.34 * (j === 2 ? 0.66 : 1), q = I(mul(a, La)), z = 1, m = I(mul(a, -La * 0.15)), d = Math.hypot(q[0] - o[0], q[1] - o[1]), ux = (q[0] - o[0]) / (d || 1), uy = (q[1] - o[1]) / (d || 1), l; if (q[0] > W - 30) z = Math.min(z, (W - 30 - o[0]) / (q[0] - o[0])); if (q[0] < 30) z = Math.min(z, (o[0] - 30) / (o[0] - q[0])); if (q[1] < 112) z = Math.min(z, (o[1] - 112) / (o[1] - q[1])); if (q[1] > 418) z = Math.min(z, (418 - o[1]) / (q[1] - o[1])); if (z * d < 24) return; q = [o[0] + ux * d * z, o[1] + uy * d * z]; if (!av2){ D.arrow(ctx, m[0], m[1], q[0], q[1], enc, 1.5, 9); return; }
          l = [q[0] + ux * 11, q[1] + uy * 11]; [[u, nu], [v, nv]].forEach(function(t){ var p = I(t[0]), e = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1, g = [p[0] + (p[0] - o[0]) / e * 20, p[1] + (p[1] - o[1]) / e * 20]; if (t[1] > 0.1 && (Math.hypot(l[0] - g[0], l[1] - g[1]) < 24 || Math.hypot(l[0] - p[0], l[1] - p[1]) < 20)){ var k2 = (l[0] - g[0]) * -uy + (l[1] - g[1]) * ux > 0 ? 1 : -1; l = [q[0] - uy * 17 * k2, q[1] + ux * 17 * k2]; } }); l = libre(l[0], l[1], 13, 17); D.T(ctx, nom[j], l[0], l[1], {s:15, w:800, c:D.MUT, halo:true}); }); }
      function plaque(){ var P = [O, u, add(u, v), v], ep = mul(n, -0.10 * ref); if (!nul){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= 0.9; P.forEach(function(p, j){ var q = P[(j + 1) % 4]; if (haut) poly([p, q, add(q, ep), add(p, ep)], dk ? "#3c5f4d" : "#7fb59b"); }); poly(P, dk ? "#28503f" : "#cfeadc"); ctx.restore(); });
          /* carreaux d'aire 1, calés sur u */
          ctx.save(); poly(P); ctx.clip(); D.raw(ctx, function(){ var a0 = Math.min(0, dot(v, e1)) - 1, a1 = Math.max(nu, nu + dot(v, e1)) + 1, b1 = dot(v, e2), j, g = dk ? "rgba(150,225,190,.38)" : "rgba(15,122,77,.34)", m; for (j = Math.floor(a0); j <= a1; j++) for (m = 0; m < b1; m++) if ((j + m) % 2 === 0) poly([pt(j, m, 0), pt(j + 1, m, 0), pt(j + 1, m + 1, 0), pt(j, m + 1, 0)], dk ? "rgba(95,211,154,.13)" : "rgba(15,122,77,.11)"); for (j = Math.floor(a0); j <= a1; j++) D.line(ctx, [I(pt(j, 0, 0)), I(pt(j, b1, 0))], g, 1.1); for (j = 0; j <= b1; j++) D.line(ctx, [I(pt(a0, j, 0)), I(pt(a1, j, 0))], g, 1.1); }); ctx.restore(); }
        if (!nul) D.line(ctx, [I(u), I(add(u, v)), I(v)], VE, 2.2); }
      /* angle balayé, de la première flèche vers la seconde */
      function arc(){ if (nu < 0.05 || nv < 0.05 || th < 0.06) return; var R = Math.min(1.15 * ref, nu * 0.62, nv * 0.62), N = 40, P = [], j, g; for (j = 0; j <= N; j++){ g = (sens > 0 ? j / N : 1 - j / N) * th; P.push(I(pt(R * Math.cos(g), R * Math.sin(g), 0.02))); } D.line(ctx, P.slice(0, N - 1), D.INK, 2.6); D.arrow(ctx, P[N - 4][0], P[N - 4][1], P[N][0], P[N][1], D.INK, 2.6, 11);
        var z = (T0 * 0.62) % 1, g2 = (sens > 0 ? D.ease(z / 0.8) : 1 - D.ease(z / 0.8)) * th, A = I(pt(0.5 * ref * Math.cos(g2), 0.5 * ref * Math.sin(g2), 0.02)), C = I(pt(R * 1.5 * Math.cos(g2), R * 1.5 * Math.sin(g2), 0.02)); ctx.save(); ctx.globalAlpha *= 0.6 * Math.min(1, z / 0.1, (1 - z) / 0.15); D.line(ctx, [A, C], D.INK, 2.2, [6, 4]); ctx.restore(); g = th / 2; if (Math.abs(prof(n)) < 0.2) return; var q = I(pt(R * 1.36 * Math.cos(g), R * 1.36 * Math.sin(g), 0)); QT = q; }
      function rouge(){ var kf = on ? vis.k : 1, l = Lf * kf * sens; if (nul || Math.abs(l) < 0.05) return; fle(pt(0, 0, 0), pt(0, 0, l), RO, mob ? 7 : 8.5); }
      function droits(){ if (!tr.value || nul || (on && vis.k < 0.5)) return; var a = 0.33 * ref, z = 0.33 * ref * sens, ev = mul(v, 1 / Math.max(nv, 1e-9)), zz = mul(n, z), dz = mul(n, 0); [e1, ev].forEach(function(e, j){ var d = mul(e, Math.max(a, 0.62 * ref)), d2 = mul(e, 0.62 * ref); D.line(ctx, [I(add(mul(e, a * 1.9), dz)), I(add(mul(e, a * 1.9), mul(zz, 1.9))), I(mul(zz, 1.9))], j ? OR : BL, 2); }); }
      /* place libre pour une étiquette : l'endroit voulu, sinon juste à côté */
      var BX = [[W - 110, 441, 232, 15]], QT = null; function libre(x, y, w1, h1){ var o = [[0, 0], [0, 20], [0, -20], [22, 0], [-22, 0], [20, 17], [-20, 17], [20, -17], [-20, -17], [0, 34], [0, -34], [40, 0], [-40, 0], [34, 24], [-34, 24], [34, -24], [-34, -24]], i, j, q, a1, ok; for (i = 0; i <= o.length; i++){ a1 = o[i] || o[0]; q = [D.clamp(x + a1[0], w1 / 2 + 12, W - w1 / 2 - 12), D.clamp(y + a1[1], 98, 432)]; ok = true; for (j = 0; j < BX.length && ok; j++) ok = Math.abs(q[0] - BX[j][0]) > (w1 + BX[j][2]) / 2 || Math.abs(q[1] - BX[j][1]) > (h1 + BX[j][3]) / 2; if (ok) break; } BX.push([q[0], q[1], w1, h1]); return q; }
      axes(false);
      if (sens < 0 && haut || sens > 0 && !haut) rouge(); if (haut) partBasse(); else { ctx.save(); ctx.globalAlpha *= av; hexaOrdre(1); ctx.restore(); }
      plaque(); arc(); fle(O, u, BL, mob ? 7 : 8.5); fle(O, v, OR, mob ? 7 : 8.5);
      if (haut){ ctx.save(); ctx.globalAlpha *= av; if (sens > 0) rouge(); hexaOrdre(1); ctx.restore(); } else partBasse(); if (sens > 0 && haut || sens < 0 && !haut){ var deb = Math.max(haut ? 0.2 * ref : 0, sens > 0 ? hau : 0.24 * ref - bas), kf = on ? vis.k : 1, l = Lf * kf; if (!nul && l > deb + 0.1){ fle(pt(0, 0, deb * sens), pt(0, 0, l * sens), RO, mob ? 7 : 8.5); } } droits();
      /* noms et valeurs */
      function etq(txt, P, d, col){ var q = I(P), o2 = I(O), dx = q[0] - o2[0], dy = q[1] - o2[1], l = Math.hypot(dx, dy) || 1; q = libre(q[0] + dx / l * d, q[1] + dy / l * d, D.tagW(ctx, txt, 15.5), 25); D.tag(ctx, txt, q[0], q[1], {s:15.5, bg:col}); }
      if (nu > 0.1) etq("u", u, 20, BL); if (nv > 0.1) etq("v", v, 20, OR); var kf2 = on ? vis.k : 1; if (!nul && Lf * kf2 > 0.5) etq(sy, pt(0, 0, Lf * kf2 * sens), 20, RO); else if (on && t < 3.6) etq(sy + " ?", pt(0, 0, 1.75), 0, RO);
      var vu2 = Math.abs(prof(n)) * nw * s * s, mt = !nul && vu2 > 6500 && (on ? D.u(t, 7.4, 7.8) * (1 - D.u(t, 11.4, 11.7)) : 1); if (mt > 0){ ctx.save(); ctx.globalAlpha *= mt; var q3 = I(add(mul(u, 0.56), mul(v, 0.58))), ta = "aire" + eg(nw) + nb(nw); q3 = libre(q3[0], q3[1], D.tw(ctx, ta, mob ? 16 : 18, 900), 20); D.T(ctx, ta, q3[0], q3[1], {s:mob ? 16 : 18, w:900, c:VE, halo:true, hw:5}); ctx.restore(); }
      if (QT){ QT = libre(QT[0], QT[1], 13, 18); D.T(ctx, "θ", QT[0], QT[1], {s:17, w:800, halo:true}); } axes(true);
      G.h = on ? [["u"].concat(I(u)), ["v"].concat(I(v))] : [["u"].concat(I(u)), ["v"].concat(I(v))]; if (!on && !tourne) [[u, BL], [v, OR]].forEach(function(z){ var q = I(z[0]); D.dot(ctx, q[0], q[1], z[1], 7); D.appel(ctx, q[0], q[1], 9, z[1], T0); });
      /* ---- carte : l'aire selon l'angle, et le calcul axe par axe ---- */
      var cx0 = 12, cy0 = 452, cw = W - 24, chh = H - cy0 - 12; D.card(ctx, cx0, cy0, cw, chh); D.T(ctx, "flèche rouge dessinée à l'échelle " + nb(Math.round(f * 100) / 100), W - 18, 440, {s:12.2, w:700, c:D.MUT, a:"right"});
      var gw = mob ? 104 : Math.min(230, cw * 0.44), mx = nu * nv > 1e-9 ? nu * nv : 1, A = D.plot(ctx, {L:cx0 + 40, R:cx0 + 40 + gw, T:cy0 + 34, B:cy0 + chh - 26, x0:0, x1:180, y0:0, y1:mx * 1.08, xt:[[0, "0"], [90, "90°"], [180, "180°"]], yt:[[0, "0"], [mx, D.nz(mx, mx >= 9.95 ? 0 : mx < 1 ? 2 : 1)]]}), C = []; for (i = 0; i <= 90; i++) C.push([A.X(i * 2), A.Y(nu * nv * Math.sin(i * 2 * Math.PI / 180))]); D.line(ctx, C, VE, 2.8); D.T(ctx, mob ? "aire selon θ" : "aire = ‖u‖‖v‖ sin θ", cx0 + 14, cy0 + 16, {s:14, w:800, a:"left", c:VE}); var dg = th * 180 / Math.PI; D.line(ctx, [[A.X(dg), A.B], [A.X(dg), A.Y(nw)]], D.MUT, 1.4, [4, 3]); D.dot(ctx, A.X(dg), A.Y(nw), RO, 6.5);
      var tx = A.R + (mob ? 18 : 30), tw = cx0 + cw - 12 - tx, a = sens > 0 ? u : v, b = sens > 0 ? v : u, ca1 = sens > 0 ? BL : OR, cb = sens > 0 ? OR : BL, sh = on && t < 7.4 ? 0 : 1; D.T(ctx, sy, tx, cy0 + 16, {s:15, w:900, a:"left", c:RO}); var Lg = [[1, 2], [2, 0], [0, 1]].map(function(m, j){ var P = [[nom[j] + " : ", D.MUT], [pn(a[m[0]]), ca1], [" × ", D.INK], [pn(b[m[1]]), cb], [" − ", D.INK], [pn(a[m[1]]), ca1], [" × ", D.INK], [pn(b[m[0]]), cb], [" = ", D.INK], [nb(wp[j]), RO]]; return P; }), sz = 17; if (on && !(t < 11.6 || t > 17.4)) Lg = Lg.map(function(P){ return [P[0], P[9]]; }); function larg(){ return Math.max.apply(null, Lg.map(function(P){ return D.segW(ctx, P, sz); })); } while (sz > 12.3 && larg() > tw) sz -= 0.2; if (larg() > tw){ Lg = Lg.map(function(P){ return [P[0], P[9]]; }); sz = 17; } Lg.forEach(function(P, j){ if (on && t < 3) P = P.slice(0, -1).concat([["?", RO]]); D.seg(ctx, P, tx, cy0 + 48 + j * 33, sz, "left"); });
      V.end();
      var q0 = on && t < 3, q1 = on && t < 7.4, ap = function(z){ return (eg(z) === " ≈ " ? "≈ " : "") + nb(z); }; ro.set(0, q0 ? "?" : co(w)); ro.set(1, q1 ? "?" : ap(nw)); ro.set(2, q1 ? "?" : ap(nu * nv * Math.sin(th))); ro.set(3, nu * nv > 1e-9 ? D.nz(dg, 1) + "°" : "non défini"); ro.set(4, nb(Math.abs(dot(w, u)) < 1e-6 ? 0 : dot(w, u))); ro.set(5, nb(Math.abs(dot(w, v)) < 1e-6 ? 0 : dot(w, v)));
      if (on && t < 7.4) nt("Une vis ordinaire : on la tourne de u vers v, elle avance du côté de u × v."); else if (nul) nt((nu < 0.01 || nv < 0.01 ? "L'un des deux vecteurs est nul" : "u et v sont parallèles") + " : l'aire est nulle et u × v = 0 (pas de normale unique).", "warn"); else nt("‖u‖‖v‖ sin θ" + eg(nw) + nb(nu) + " × " + nb(nv) + " × sin " + D.nz(dg, 1) + "°" + eg(nw) + nb(nw) + " : c'est l'aire du parallélogramme." + (sens < 0 ? " v × u a la même norme, mais le sens contraire." : "")); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; Tc += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (tourne){ var a = 0.8 * dt, x = v[0], y = v[1]; v = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), v[2]]; sv.forEach(function(z, i){ z.set(v[i]); }); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c07-produit-vectoriel> */

/* ---------- 4. droite de l'espace ---------- */
/* <v8 um-c07-droite-3d> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un téléphérique ; le câble est la droite, la cabine est M(t) = A + t·d, le mât porte le point P ; dessous, les trois équations et la distance PM selon t */
var Q = D.Q, VH = 620, BL = "#1a5fa8", OR = "#d9650f", VE = "#0f7a5c", RO = "#c8372d";
function add(a, b, k){ k = k == null ? 1 : k; return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; } function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function nor(a){ return Math.sqrt(dot(a, a)); }
function cro(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function n2(v){ return D.nz(Math.abs(v) < 5e-9 ? 0 : v, 2); } function co(v){ return "(" + v.map(n2).join(" ; ") + ")"; }
SFA.sim({
  id: "um-c07-droite-3d", ch: "c07", tag: "Vecteurs et droites",
  titre: "Une droite de l'espace : équations paramétriques et distance",
  resume: "Un câble de téléphérique est une droite : un point A, un pas d, et la cabine M = A + t·d la parcourt toute. Où touche-t-elle le sol, et à quelle distance passe-t-elle du mât ?",
  but: "Glisse la cabine le long du câble, ou le point du graphe : c'est t qui change. Glisse A ou le sommet du mât P (à hauteur constante), et la maquette elle-même pour la tourner. La distance PM est la plus petite quand PM est perpendiculaire au câble : elle vaut alors ‖AP × d‖/‖d‖.",
  aRetenir: "M(t) = A + t·d, c'est-à-dire x = x_A + t·d_x, y = y_A + t·d_y, z = z_A + t·d_z. Distance de P à la droite : ‖AP × d‖ / ‖d‖. La droite coupe le plan z = 0 pour t = −z_A/d_z (si d_z ≠ 0).",
  piege: "Une droite a une infinité de représentations paramétriques (autre point, d multiplié par un réel non nul) ; l'équation cartésienne d'une droite de l'espace demande deux équations.",
  build: function(k, S){
    var c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 26.5, T0 = 0, G = null, mem = {}, drag = null, orb = Q.orbite(c), A0 = [1, -1, 2], D0 = [1, 1, -1], P0 = [-2, 2, 3], st = {A: A0.slice(), d: D0.slice(), P: P0.slice(), t: 1}, run = false, sens = 1, SA = [], SD = [];
    ["x", "y", "z"].forEach(function(n, i){ SA.push(k.slider("A : " + n, -4, 4, 0.5, A0[i], "", function(v){ stop(); st.A[i] = +v; })); });
    ["x", "y", "z"].forEach(function(n, i){ SD.push(k.slider("d : " + n, -3, 3, 0.5, D0[i], "", function(v){ stop(); st.d[i] = +v; })); });
    var stt = k.slider("Paramètre t", -4, 4, 0.1, 1, "", function(v){ stop(); run = false; st.t = +v; });
    var tp = k.toggle("Point P et distance à la droite", true, function(){ stop(); }), th = k.toggle("Trace sur le plan z = 0", true, function(){ stop(); });
    k.button("▶ Faire avancer M", function(){ var r = run; stop(); run = !r; }, true);
    var demo = D.demo(k, function(){ run = false; st.P = P0.slice(); orb.remet(); drive(0); }), ro = k.readouts(["M(t)", "Équation x(t)", "Équation y(t)", "Équation z(t)", "Distance de P à la droite", "Coupe z = 0 en"]), nt = D.note(k);
    function poset(t){ st.t = t; stt.set(Math.round(t * 10) / 10); }
    function stop(){ if (demo.on){ SA.forEach(function(s, i){ s.set(st.A[i]); }); SD.forEach(function(s, i){ s.set(st.d[i]); }); poset(Math.round(st.t * 10) / 10); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ st.A = A0.slice(); st.d = D0.slice(); poset(va(t, [[0.1, -2], [3, 0], [7, 0], [8.2, 1], [11.4, 1], [12.2, 2], [16.4, 2], [18.8, -2], [21, -2], [24.4, 2], [26.4, -2]])); }
    var TI = [[0, "Comment décrire une droite ?"],
      [3.2, [["Un départ "], ["A", BL], [", un pas "], ["d", OR]]],
      [7, [["t", RO], [" compte les pas"]], ["la cabine M est en A + t × d"]],
      [11.4, [["t = 2 : ", RO], ["le câble touche le sol"]], ["sa hauteur z = 2 − t devient 0"]],
      [16.4, [["t négatif : ", RO], ["on recule"]]],
      [21, [["Un point, une direction : "], ["la droite", BL]], ["M = A + t·d, pour tous les nombres t"]]];
    /* partie de la droite au-dessus du sol, dans la maquette ; repère : x → a, y → −b, z → c */
    function coupe(A, d, z0, z1){ var a = -1e9, b = 1e9, B = [[-4, 4], [-4, 4], [z0, z1]], i; for (i = 0; i < 3; i++){ if (Math.abs(d[i]) < 1e-9){ if (A[i] < B[i][0] - 1e-9 || A[i] > B[i][1] + 1e-9) return null; continue; } var p = (B[i][0] - A[i]) / d[i], q = (B[i][1] - A[i]) / d[i]; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); } return b > a + 1e-6 ? [a, b] : null; }
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), h = null, bd = 26, g = G; if (!g) return; g.h.forEach(function(z){ var q = Math.hypot(z[1] - p.x, z[2] - p.y); if (q < bd){ bd = q; h = z[0]; } }); var gr = g.g, bas = p.y > g.yc; if (!h && gr && p.x > gr.L - 12 && p.x < gr.R + 12 && p.y > gr.T - 14 && p.y < gr.B + 20) h = "g";
      if (type === "down" && !h && bas) return; if (orb.geste(type, p, !!h)) return; if (type === "move"){ c.cv.style.cursor = h === "g" ? "ew-resize" : h || !bas ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); run = false; drag = h; } if (drag && (type === "down" || type === "drag")){ if (drag === "g") poset(D.clamp(Math.round(gr.ix(p.x) * 10) / 10, -4, 4));
        else if (type === "drag" && drag === "M"){ var u = g.e, L2 = u[0] * u[0] + u[1] * u[1]; if (L2 > 9) poset(D.clamp(Math.round(((p.x - g.o[0]) * u[0] + (p.y - g.o[1]) * u[1]) / L2 * 10) / 10, -4, 4)); }
        else if (type === "drag"){ var w = drag === "A" ? st.A : st.P, r = g.Y.inv(p.x, p.y, w[2]); w[0] = D.clamp(Math.round(r[0] * 2) / 2, -4, 4); w[1] = D.clamp(Math.round(-r[1] * 2) / 2, -4, 4); if (drag === "A") SA.forEach(function(s, i){ s.set(w[i]); }); } }
      if (type === "up") drag = null; });
    function jeton(ctx, L, x, y, col, r){ var dk = D.dk(ctx), q = D.nt(ctx, col); r = r || 10; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, r + 1.8, dk ? "#0d1421" : "#ffffff"); ctx.restore(); D.disc(ctx, x, y, r, q); D.T(ctx, L, x, y + 0.5, {s: 13.5, w: 800, c: dk ? "#0d1421" : "#ffffff"}); }); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), A = st.A, d = st.d, P = st.P, nd = nor(d), nul = nd < 1e-9, tt = st.t, Mp = add(A, d, tt), td = on ? Math.round(tt * 10) / 10 : tt, Md = add(A, d, td), i, yc = mob ? 392 : 426;
      var vP = !on && tp.value ? 1 : 0, AP = add(P, A, -1), dis = nul ? 0 : nor(cro(AP, d)) / nd, tH = nul ? 0 : dot(AP, d) / (nd * nd), Hp = add(A, d, tH), PM = nor(add(P, Mp, -1)), z0 = Math.abs(d[2]) > 1e-9 ? -A[2] / d[2] : null, Z = z0 == null ? null : add(A, d, z0), ct = nul ? null : coupe(A, d, 0, 4.6), cs = nul ? null : coupe(A, d, -4, 0);
      Q.fond(ctx, c.W, c.H); function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
      if (on){ ctx.save(); if (!h[2]) ctx.translate(0, 10); Q.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.3)); ctx.restore(); } else if (nul) Q.head(ctx, W, [["d = 0 : ", OR], ["pas de droite"]], "choisis au moins une composante non nulle"); else Q.head(ctx, W, tp.value ? [["Distance de P au câble : "], [(Math.abs(dis - Math.round(dis * 100) / 100) < 1e-9 ? "" : "≈ ") + n2(dis), VE]] : [["t = " + n2(tt) + " : ", RO], ["M " + co(Mp)]], tp.value ? ["‖AP × d‖ / ‖d‖ ; ici M est à " + n2(PM) + " de P", "M est à " + n2(PM) + " de P"] : ["M = A + t·d"]);
      /* ---- cadrage : la maquette tient entre le titre et la carte ---- */
      function w3(v){ return [v[0], -v[1], v[2]]; } var EX = [[-4, -4, -0.5], [4, -4, -0.5], [4, 4, -0.5], [-4, 4, -0.5], [-4, 4, 4.4]], BT = []; EX.push([P[0], -P[1], P[2] + 0.45], [A[0], -A[1], A[2] + 0.4]); if (ct) ct.forEach(function(q){ var v = w3(add(A, d, q)); BT.push(v); EX.push([v[0], v[1], v[2] + 0.2]); });
      var hy = -5, by = 4.5; EX.forEach(function(q){ hy = Math.min(hy, (q[0] + q[1]) / 2 - q[2]); }); var SS = Math.min((W - 14) / 14.1, (yc - 8 - 84) / (by - hy)), CY = yc - 8 - by * SS - Math.max(0, (yc - 92 - (by - hy) * SS) * 0.45), Y = Q.cadre(SS, W / 2, CY, dk, orb, EX, W, 84, yc - 8, 5), I3 = Y.I, pr = function(v){ return I3(v[0], -v[1], v[2]); }; SS = Y.S;
      var QH = 0.09, bet = dk ? "#40557a" : "#9aa8ba", gr = dk ? "#9fb4d3" : "#7d8da3";
      function mont(v){ var a = v[0], b = v[1], z = v[2], e = 0.24, q = [[-e, -e], [e, -e], [e, e], [-e, e]], j, n = Math.max(1, Math.round(z / 0.9)); Y.ombre(ctx, a, b, 0.34, 0.2); if (z < 0.16) return; Y.boite(ctx, a - 0.34, b - 0.34, 0, 0.68, 0.68, 0.1, bet); function f(y){ return 1 - 0.78 * y / z; }
        for (j = 0; j < 4; j++) Y.tige(ctx, [a + q[j][0], b + q[j][1], 0.1], [a + q[j][0] * 0.22, b + q[j][1] * 0.22, z], 0.05, gr); for (j = 0; j < n; j++){ var y0 = z * j / n, y1 = z * (j + 1) / n; [0, 1, 2, 3].forEach(function(i){ var m = q[i], o = q[(i + 1) % 4]; Y.tige(ctx, [a + m[0] * f(y0), b + m[1] * f(y0), y0], [a + o[0] * f(y1), b + o[1] * f(y1), y1], 0.025, gr); }); } Y.boite(ctx, a - 0.14, b - 0.14, z - 0.08, 0.28, 0.28, 0.12, dk ? "#6f8fbf" : "#5f7088"); }
      function mat(){ var a = P[0], b = -P[1], z = P[2]; Y.ombre(ctx, a, b, 0.26, 0.2); Y.boite(ctx, a - 0.24, b - 0.24, 0, 0.48, 0.48, 0.12, bet); for (var j = 0; j < 6; j++) Y.cyl(ctx, a, b, 0.12 + (z - 0.12) * j / 6, 0.075, (z - 0.12) / 6, j % 2 ? "#f4f7fa" : (dk ? "#3fae86" : "#1f9a72")); }
      /* gare du bas : un quai où la cabine se pose quand le câble arrive au sol */
      function quai(x, v, u){ var a0 = v[0] - 0.44 - 0.62 * Math.max(0, -u[0]), a1 = v[0] + 0.44 + 0.62 * Math.max(0, u[0]), b0 = v[1] - 0.44 - 0.62 * Math.max(0, -u[1]), b1 = v[1] + 0.44 + 0.62 * Math.max(0, u[1]), z = QH + 0.004; Y.boite(x, a0, b0, 0, a1 - a0, b1 - b0, QH, dk ? ["#6f86a8", "#40557a", "#33476a"] : ["#e6ebf1", "#b9c4d1", "#a3b0c0"]); [[b0 + 0.04, b0 + 0.12], [b1 - 0.12, b1 - 0.04]].forEach(function(s){ Y.poly(x, [[a0 + 0.04, s[0], z], [a1 - 0.04, s[0], z], [a1 - 0.04, s[1], z], [a0 + 0.04, s[1], z]], "#f0b429"); }); }
      function cabine(){ var a = Mp[0], b = -Mp[1], z = Mp[2], q = D.clamp(z, 1, 1.15), w = 0.78 * q, l = 0.52 * q, hh = 0.52 * q, ho = D.clamp(z - hh - QH, 0.03, 0.42 * q), zt = Math.max(QH + hh, z - ho); if (z < -0.05) return; if (z > zt) Y.tige(ctx, [a, b, z], [a, b, zt], 0.05, dk ? "#9fb4d3" : "#5f7088"); var col = dk ? "#ff7a6b" : "#d8402f", vi = dk ? "#15243d" : "#dff0fc", x0 = a - w / 2, y0 = b - l / 2, zb = zt - hh; Y.boite(ctx, x0, y0, zb, w, l, hh, col); [[0.08, 0.46], [0.54, 0.92]].forEach(function(f){ Y.poly(ctx, [[x0 + w * f[0], y0 + l, zb + hh * 0.42], [x0 + w * f[1], y0 + l, zb + hh * 0.42], [x0 + w * f[1], y0 + l, zb + hh * 0.86], [x0 + w * f[0], y0 + l, zb + hh * 0.86]], vi); }); Y.poly(ctx, [[x0 + w, y0 + l * 0.12, zb + hh * 0.42], [x0 + w, y0 + l * 0.88, zb + hh * 0.42], [x0 + w, y0 + l * 0.88, zb + hh * 0.86], [x0 + w, y0 + l * 0.12, zb + hh * 0.86]], D.shade(vi, -0.14)); Y.boite(ctx, x0 - 0.04, y0 - 0.04, zt, w + 0.08, l + 0.08, 0.06, D.shade(col, -0.2)); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, VH, "d" + SS.toFixed(2) + Y.CX.toFixed(1) + Y.CY.toFixed(1), function(x){ Y.socle(x, -4, 4, -4, 4, {sol: "herbe", ep: 0.42, pas: 1});
          Y.poly(x, [[2.55, 0.9, 0], [2.95, 0.9, 0], [2.95, 3.1, 0], [2.55, 3.1, 0]], dk ? "#4a4a3c" : "#dccfae"); Y.poly(x, [[0.3, 2.68, 0], [2.95, 2.68, 0], [2.95, 3.02, 0], [0.3, 3.02, 0]], dk ? "#4a4a3c" : "#dccfae");
          /* règles x et y peintes au bord du sol, règle z au coin gauche */
          function num(s, a, b, u, v){ var P0 = I3(a, b, 0), P1 = I3(a + u[0], b + u[1], 0), P2 = I3(a + v[0], b + v[1], 0); x.save(); x.transform((P1[0] - P0[0]) / SS, (P1[1] - P0[1]) / SS, (P2[0] - P0[0]) / SS, (P2[1] - P0[1]) / SS, P0[0], P0[1]); D.T(x, s, 0, 0, {s: mob ? 13.5 : 15, w: 800, c: dk ? "#dcebd2" : "#2d5220"}); x.restore(); }
          for (var j = -3; j <= 3; j++){ num(D.nz(j, 0), j, 3.55, [1, 0], [0, 1]); if (j > -3) num(D.nz(j, 0), 3.55, -j, [0, -1], [1, 0]); } num("x", 3.55, 3.55, [1, 0], [0, 1]); num("y", 3.5, -3.6, [0, -1], [1, 0]);
          Y.boite(x, -4, 3.94, 0, 0.06, 0.06, 4.3, dk ? "#9fb4d3" : "#ffffff"); for (j = 0; j <= 4; j++) Y.boite(x, -4, 3.94, j === 0 ? 0 : j - 0.02, 0.2, 0.06, 0.04, dk ? "#9fb4d3" : "#4a5f7a"); });
        /* ombre du câble au sol : sa projection sur z = 0 */
        if (ct && th.value !== false) Y.poly(ctx, (function(){ var p = w3(add(A, d, ct[0])), q = w3(add(A, d, ct[1])), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l * 0.05, ny = (q[0] - p[0]) / l * 0.05; return [[p[0] + nx, p[1] + ny, 0], [q[0] + nx, q[1] + ny, 0], [q[0] - nx, q[1] - ny, 0], [p[0] - nx, p[1] - ny, 0]]; })(), dk ? "#000814" : "#2d4a1c", 0.32);
        if (cs){ D.line(ctx, [pr(add(A, d, cs[0])), pr(add(A, d, cs[1]))], dk ? "#7db2ff" : "#1a5fa8", 2, [5, 5]); } if (Mp[2] > 0.1) Y.disque(ctx, Mp[0], -Mp[1], 0, 0.36, dk ? "#000814" : "#2d4a1c", 0.3);
        var OB = [[-3.2, -3.3, 1.3], [-2.2, -3.5, 1.0], [3.3, -2.4, 1.2], [-3.4, -0.6, 1.1], [1.5, -3.4, 1.0], [-3.3, 1.5, 0.9], [0.1, 2.9, 1.0], [-0.9, 2.3, 0.8], [2.9, 1.2, 0.8]].filter(function(o){ return !(Math.hypot(o[0] - P[0], o[1] + P[1]) < 0.7) && BT.every(function(v){ return Math.hypot(o[0] - v[0], o[1] - v[1]) > 0.7; }); }).map(function(o){ return [o[0], o[1], function(){ Y.arbre(ctx, o[0], o[1], o[2], T0); }]; });
        [[2.05, -3.15, 0.95, 0.8, 0.62, "#f0dcb4"], [1.55, 1.9, 0.85, 0.7, 0.5, "#e9eef4"], [0.55, 1.35, 0.7, 0.65, 0.45, "#f0dcb4"]].forEach(function(m){ var a = m[0] + m[2] / 2, b = m[1] + m[3] / 2; if (BT.every(function(v){ return Math.hypot(a - v[0], b - v[1]) > 1.05; }) && Math.hypot(a - P[0], b + P[1]) > 1) OB.push([a, b, function(){ Y.ombre(ctx, a + 0.08, b + 0.08, 0.66, 0.16); Y.maison(ctx, m[0], m[1], m[2], m[3], m[4], m[5], {toit: "pente", nf: 3, ne: 1}); }]); });
        BT.forEach(function(v){ OB.push([v[0], v[1], function(){ mont(v); }]); }); if (vP > 0.01) OB.push([P[0], -P[1], mat]); BT.forEach(function(v){ if (v[2] < 0.16){ var s = d[2] > 0 ? 1 : -1, l = Math.hypot(d[0], d[1]) || 1; quai(ctx, v, [s * d[0] / l, -s * d[1] / l]); } });
        /* là où la droite traverse le sol : ronds sous la cabine */
        if (Z && (on ? t >= 11.4 && t < 16.4 : th.value) && Math.abs(Z[0]) <= 4.01 && Math.abs(Z[1]) <= 4.01){ var pz = pr(Z); for (i = 0; i < 2; i++){ var ur = (T0 * 0.6 + i / 2) % 1; ctx.save(); ctx.globalAlpha = 1 - ur; ctx.strokeStyle = D.nt(ctx, RO); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(pz[0], pz[1], (0.35 + ur * 0.75) * Y.rx, (0.35 + ur * 0.75) * Y.ry, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); } }
        if (ct) for (i = 0; i < 14; i++) (function(a, b){ var m = w3(add(A, d, (a + b) / 2)); OB.push([m[0], m[1], function(){ Y.tige(ctx, w3(add(A, d, a)), w3(add(A, d, b)), 4.2 / SS, dk ? "#5b95e8" : "#1a5fa8"); }]); })(D.lerp(ct[0], ct[1], i / 14), D.lerp(ct[0], ct[1], (i + 1) / 14));
        if (!nul && Mp[2] > -0.05 && Mp[2] < 4.9 && Math.abs(Mp[0]) < 4.3 && Math.abs(Mp[1]) < 4.3) OB.push([Mp[0], -Mp[1] + 0.02, cabine]);
        Y.trie(ctx, OB);
        /* la droite continue au-delà des appuis */
        if (ct) [[ct[0], -1], [ct[1], 1]].forEach(function(q){ var v = add(A, d, q[0]), e = add(v, d, q[1] * 0.75 / nd); if (v[2] > 0.1) D.line(ctx, [pr(v), pr(e)], dk ? "#7db2ff" : "#1a5fa8", 2.4, [4, 4]); });
      });
      D.raw(ctx, function(){ for (i = 1; i <= 4; i++){ var qz = I3(-3.72, 3.94, i); D.T(ctx, String(i), qz[0] + 6, qz[1], {s: 13, w: 800, c: dk ? "#cfe0f6" : "#1f3a5c"}); } var qq = I3(-4, 3.94, 4.3); D.T(ctx, "z", qq[0] + 12, qq[1] - 7, {s: 15, w: 800, c: dk ? "#cfe0f6" : "#1f3a5c"}); });
      /* ---- pas d, points, distance ---- */
      var pA = pr(A), pM = pr(Mp), pP = pr(P), pH = pr(Hp), dd = on ? D.ease(D.u(t, 4.3, 5.3)) : 1; G = {Y: Y, yc: yc, h: [], o: pA, e: [pr(add(A, d))[0] - pA[0], pr(add(A, d))[1] - pA[1]]};
      var dehors = pM[1] < 82 || pM[1] > yc - 4 || pM[0] < 4 || pM[0] > W - 4; ctx.save(); ctx.beginPath(); ctx.rect(0, 82, W, yc - 84); ctx.clip();
      D.raw(ctx, function(){ if (Mp[2] > 0.15 && !nul){ var s0 = I3(Mp[0], -Mp[1], 0); D.line(ctx, [[pM[0], pM[1]], s0], dk ? "rgba(255,150,140,.65)" : "rgba(200,55,45,.5)", 1.4, [4, 4]); } });
      part(vP, function(){ D.line(ctx, [pP, pM], VE, 3); if (!on && Math.abs(tt - tH) > 0.06 && !nul) D.line(ctx, [pP, pH], VE, 1.8, [5, 4]); if (!nul && !on){ /* angle droit au pied de la perpendiculaire */ var ud = add([0, 0, 0], d, -0.42 / nd), uh = dis > 0.1 ? add([0, 0, 0], add(P, Hp, -1), 0.42 / dis) : null; if (uh && dis > 0.6) D.line(ctx, [pr(add(Hp, ud)), pr(add(add(Hp, ud), uh)), pr(add(Hp, uh))], VE, 2); } });
      if (!nul && dd > 0.02) part(Math.min(1, dd * 3), function(){ var np = on ? Math.max(1, Math.ceil(tt - 0.02)) : 1; if (t >= 16.4) np = 1; for (i = 0; i < np; i++){ var a = pr(add(A, d, i)), b = pr(add(A, d, i + (i === 0 ? dd : 1))); if (on && i > 0 && tt < i + 0.02) break; D.raw(ctx, function(){ D.arrow(ctx, a[0], a[1], b[0], b[1], dk ? "#0d1421" : "#ffffff", 8, 17); D.arrow(ctx, a[0], a[1], b[0], b[1], D.nt(ctx, OR), 5, 14); }); } var m = pr(add(A, d, 0.5)), l = Math.hypot(G.e[0], G.e[1]) || 1; if ((!on || dd > 0.9) && m[1] < yc - 2) D.T(ctx, "d", m[0] + G.e[1] / l * 15, m[1] - Math.abs(G.e[0]) / l * 15, {s: 18, w: 800, c: OR, halo: true}); });
      if (Z && !on && th.value && Math.abs(Z[0]) <= 4.01 && Math.abs(Z[1]) <= 4.01){ var pz = pr(Z); if ( Math.abs(tt - z0) > 0.25) Q.tag(ctx, pz[0], pz[1] + 27, [["z = 0 : t = " + n2(z0), "#10305c", 14]], null, null, W); }
      D.raw(ctx, function(){ D.disc(ctx, pM[0], pM[1], 8, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, pM[0], pM[1], 5.8, D.nt(ctx, RO)); }); ctx.restore(); if (!on || t >= 3.2){ var loin = Math.hypot(pM[0] - pA[0], pM[1] - pA[1]) > 15; if (pA[1] < yc - 10) jeton(ctx, "A", pA[0] - (loin ? 0 : 1), pA[1] - (loin ? 0 : 21), BL); } if (vP > 0.5) jeton(ctx, "P", pP[0], pP[1] - 4, VE);
      if (!on){ G.h.push(["A", pA[0], pA[1]]); if (!dehors){ D.appel(ctx, pM[0], pM[1], 10, RO, T0); G.h.push(["M", pM[0], pM[1]]); } if (tp.value) G.h.push(["P", pP[0], pP[1]]); }
      if (vP > 0.5){ var mx = (pP[0] + pM[0]) / 2, my = D.clamp((pP[1] + pM[1]) / 2, 104, yc - 24); Q.tag(ctx, mx + (pM[0] > pP[0] - 4 ? 46 : 50), my - (pM[0] > pP[0] - 4 ? 6 : -6), [["PM " + (Math.abs(PM * 100 - Math.round(PM * 100)) > 1e-6 ? "≈ " : "= ") + n2(PM), VE, mob ? 14 : 15.5]], null, null, W); }
      if (on ? t >= 7 && t < 21 : !tp.value && !nul) Q.tag(ctx, tt < -0.3 && on ? pM[0] + (mob ? 100 : 112) : Math.max(pM[0] - 52, mob ? 110 : 122), tt < -0.3 && on ? pM[1] - 30 : Math.min(pM[1] + 64, yc - 52), [["t = " + n2(td), RO, 15], ["M " + co(Md), "#10305c", 14]], null, null, W);
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* ---- carte : les trois équations, puis PM selon t ---- */
      Q.carte(ctx, 12, yc, W - 24, VH - yc - 10); var lc = mob ? 148 : 192, xg = 26, ty = yc + 27, pas = mob ? 29 : 27, sq = mob ? 16 : 18, graphe = !on && tp.value; G.g = null;
      function axe(y){ /* règle des t : le point rouge suit la cabine */ var La = 40, Ra = W - 52, X = function(v){ return La + (v + 4) / 8 * (Ra - La); }; D.arrow(ctx, La - 10, y, Ra + 16, y, D.MUT, 1.6, 9); for (i = -4; i <= 4; i++){ D.line(ctx, [[X(i), y - 4], [X(i), y + 4]], D.MUT, 1.5); D.T(ctx, D.nz(i, 0), X(i), y + 18, {s: 14, w: 700, c: D.MUT}); } D.T(ctx, "t", Ra + 26, y, {s: 17, w: 800, c: RO}); D.line(ctx, [[X(0), y], [X(tt), y]], RO, 4); if (!on) D.appel(ctx, X(tt), y, 9, RO, T0); D.dot(ctx, X(tt), y, RO, 7.5); G.g = {L: La, R: Ra, T: y - 8, B: y + 8, ix: function(p){ return (p - La) / (Ra - La) * 8 - 4; }}; }
      if (!graphe){ var yr = ty + (mob ? 46 : 37), pr2 = mob ? 32 : 26, s1 = mob ? 22 : 24, s2 = mob ? 18 : 20;
        if (on && t < 3.2){ D.T(ctx, "M = ?", W / 2, ty + 4, {s: s1, w: 800}); ["x = ?", "y = ?", "z = ?"].forEach(function(s, j){ D.T(ctx, s, W / 2, yr + 6 + j * (pr2 + 4), {s: s2, w: 800, c: D.MUT}); }); }
        else if (on && t < 7){ D.seg(ctx, [["départ ", D.INK], ["A " + co(A), BL]], W / 2, ty + 36, s1, "center"); part(D.u(t, 4.3, 4.7), function(){ D.seg(ctx, [["pas ", D.INK], ["d " + co(d), OR]], W / 2, ty + 84, s1, "center"); }); }
        else { D.seg(ctx, [["M", RO], [" = ", D.INK], ["A", BL], [" + ", D.INK], ["t", RO], ["·", D.INK], ["d", OR]], xg, ty + 2, s1, "left"); D.T(ctx, "t = " + n2(td), W - 30, ty + 2, {s: s1, w: 800, c: RO, a: "right"}); var xe = W / 2 - (mob ? 92 : 104);
          ["x", "y", "z"].forEach(function(n, j){ D.seg(ctx, [[n + " = ", D.INK], [n2(A[j]), BL], [d[j] < 0 ? " − " : " + ", D.INK], [n2(Math.abs(d[j])), OR], ["·t", RO], [" = ", D.INK], [n2(Math.round(Md[j] * 100) / 100), D.INK]], xe, yr + j * pr2, s2, "left"); }); axe(VH - (mob ? 54 : 50)); } }
      else { D.seg(ctx, [["M", RO], [" = ", D.INK], ["A", BL], [" + ", D.INK], ["t", RO], ["·", D.INK], ["d", OR]], xg, ty, mob ? 20 : 22, "left");
      ["x", "y", "z"].forEach(function(n, j){ var L = [[n + " = ", D.INK], [n2(A[j]), BL], [d[j] < 0 ? " − " : " + ", D.INK], [n2(Math.abs(d[j])), OR], ["·t", RO], [" = ", D.INK], [n2(Math.round(Mp[j] * 100) / 100), D.INK]], s = sq; while (s > 12.3 && D.segW(ctx, L, s) > lc - 12) s -= 0.4; D.seg(ctx, L, xg, ty + 36 + j * pas, s, "left"); });
      D.T(ctx, "t = " + n2(Math.round(tt * 100) / 100), xg, ty + 36 + 3 * pas + 4, {s: mob ? 19 : 20, w: 800, c: RO, a: "left"});
      var f = function(u){ return nor(add(P, add(A, d, u), -1)); }, mxm = Math.max(f(-4), f(4)), y0 = Math.max(0, Math.floor(dis - 0.6)), stp = D.nice(Math.max(0.5, (mxm - y0) / 3.01)), y1 = y0 + stp * Math.max(2, Math.ceil((mxm - y0) / stp - 1e-6)), yt = []; for (i = y0; i <= y1 + 1e-6; i += stp) yt.push([i, n2(i)]);
      var g = G.g = D.plot(ctx, {L: lc + 52, R: W - 32, T: yc + 44, B: VH - 48, x0: -4, x1: 4, y0: y0, y1: y1, xt: [-4, -2, 0, 2, 4].map(function(z){ return [z, null]; }), yt: yt.map(function(z){ return [z[0], null]; })}); [-4, -2, 0, 2, 4].forEach(function(z){ D.T(ctx, D.nz(z, 0), g.X(z), g.B + 13, {s: 14, w: 600, c: D.MUT}); }); yt.forEach(function(z){ D.T(ctx, z[1], g.L - 8, g.Y(z[0]), {s: 14, w: 600, c: D.MUT, a: "right"}); }); D.T(ctx, "distance PM", g.L - 26, yc + 22, {s: 14, w: 800, c: VE, a: "left"}); D.T(ctx, "t", g.R + 13, g.B - 3, {s: 15, w: 800, c: RO});
      if (!nul){ var K = [], a0 = -4, a1 = 4; for (i = 0; i <= 90; i++) K.push([g.X(D.lerp(a0, a1, i / 90)), g.Y(f(D.lerp(a0, a1, i / 90)))]); D.line(ctx, K, VE, 3);
        if (Math.abs(tH) <= 4){ D.line(ctx, [[g.L, g.Y(dis)], [g.X(tH), g.Y(dis)], [g.X(tH), g.B]], VE, 1.6, [4, 4]); var tm = "min " + n2(dis), wm = D.tw(ctx, tm, 14, 800), xm = g.X(tH) + 9; if (xm + wm > g.R + 12) xm = g.X(tH) - 9 - wm >= g.L + 3 ? g.X(tH) - 9 - wm : g.R + 12 - wm; if (g.Y(dis) + 24 > g.B) xm = D.clamp(g.X(tH) - wm / 2, g.L + 4, g.R + 12 - wm); D.T(ctx, tm, xm, g.Y(dis) + (g.Y(dis) + 24 > g.B ? -15 : 15), {s: 14, w: 800, c: VE, a: "left", halo: true}); } D.line(ctx, [[g.X(tt), g.B], [g.X(tt), g.Y(f(tt))]], RO, 1.5, [3, 3]); if (!on) D.appel(ctx, g.X(tt), g.Y(f(tt)), 9, RO, T0); D.dot(ctx, g.X(tt), g.Y(f(tt)), RO, 7); }
      } V.end();
      /* cases et note */
      if (nul){ ro.set(0, "d = 0"); for (i = 1; i < 6; i++) ro.set(i, "—"); nt("d = (0 ; 0 ; 0) n'est pas un vecteur directeur : choisis d ≠ 0.", "bad"); return; }
      function eq(a, b, n){ return n + "(t) = " + n2(a) + (b < 0 ? " − " : " + ") + n2(Math.abs(b)) + "·t"; } ro.set(0, co(Mp)); ["x", "y", "z"].forEach(function(n, j){ ro.set(j + 1, eq(A[j], d[j], n)); }); if (on && t < 7) [1, 2, 3].forEach(function(j){ ro.set(j, "?"); }); ro.set(4, on || !tp.value ? "—" : "≈ " + D.nz(dis, 3)); ro.set(5, on && t < 12.4 ? "?" : Z ? "t = " + n2(z0) + " : " + co(Z) : A[2] === 0 ? "toujours (dans z = 0)" : "jamais (parallèle à z = 0)");
      nt((on ? (t < 7 ? "Les nombres sont des graduations du sol (x, y) et de la règle de gauche (z)." : t < 21 ? "t peut être négatif (on recule depuis A) ou non entier : chaque nombre t donne un point, et un seul." : "Un autre point du câble et un pas 2d ou −d décrivent la même droite.")
        : Z ? "La droite traverse le plan z = 0 au point " + co(Z) + ", pour t = −z_A/d_z = " + n2(z0) + ". Le point le plus proche de P est en t = " + n2(tH) + "." : A[2] === 0 ? "d_z = 0 et z_A = 0 : la droite est tout entière dans le plan z = 0." : "d_z = 0 : la droite reste à la hauteur constante z = " + n2(A[2]) + ", parallèle au plan z = 0.") + (!on && (dehors || Math.abs(Mp[0]) > 4.3 || Math.abs(Mp[1]) > 4.3) ? " Pour ce t, M est au-delà de la maquette." : ""), on || Z ? "" : "warn"); }
    k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run){ var q = st.t + sens * 1.1 * dt; if (q > 4){ q = 4; sens = -1; } if (q < -4){ q = -4; sens = 1; } poset(q); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c07-droite-3d> */

/* ---------- 5. plan et droite ---------- */
/* <v8 um-c07-plan-droite> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'équation du plan en grand, chaque nombre a sa couleur et son rôle dans le dessin ; un point avance sur la droite jusqu'à ce que ax + by + cz atteigne d : impact */
var M = D.M, H = 620;
function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function add(a, b, k){ k = k == null ? 1 : k; return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; } function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; } function nor(a){ return Math.sqrt(dot(a, a)); }
function cro(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function z0(v){ return Math.abs(v) < 5e-9 ? 0 : v; } function n2(v){ return D.nz(z0(v), 2); } function pn(v){ return v < -5e-9 ? "(" + n2(v) + ")" : n2(v); } function eg(v){ return Math.abs(v - Math.round(v * 100) / 100) < 1e-6 ? " = " : " ≈ "; } function co(v){ return "(" + v.map(n2).join(" ; ") + ")"; }
var LS = [[[-3, -2, 4], [1, 1, -1.5]], [[2, -3, 0], [0, 1, 1]], [[0, 0, 4], [2, -1, 0]]];
SFA.sim({
  id:"um-c07-plan-droite", ch:"c07", titre:"Un plan, sa normale et sa rencontre avec une droite", tag:"Vecteurs et droites",
  resume:"Dans ax + by + cz = d, les nombres (a ; b ; c) donnent la flèche perpendiculaire au plan et d le fait glisser. Un point avance sur la droite : quand ax + by + cz vaut d, il perce le plan.",
  but:"Change a, b, c : la normale n (bleue) tourne et le plan la suit. Change d, ou glisse l'anneau orange : le plan glisse le long de n. Choisis une droite (verte) et lis le point d'impact : t = (d − n·A)/(n·v), sauf si la droite est parallèle au plan. Glisse la figure pour la tourner.",
  aRetenir:"Plan : ax + by + cz = d, normale n = (a ; b ; c). Distance de l'origine : |d|/‖n‖. Distance d'un point P : |n·P − d|/‖n‖. Droite A + t·v : n·(A + tv) = d donne t = (d − n·A)/(n·v) si n·v ≠ 0.",
  piege:"Si n·v = 0 la droite est parallèle au plan : soit elle ne le coupe jamais, soit elle est entièrement contenue dans le plan (si A est dans le plan).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, Tc = 0, G = null, drag = null, AZ = -0.20, EL = 0.52, az = AZ, el = EL, st = {n:[1, 2, 1], d:3, A:LS[0][0], v:LS[0][1], tm:0};
    var sl = ["a", "b", "c"].map(function(q, i){ return k.slider(q, -3, 3, 0.5, [1, 2, 1][i], "", function(){ stop(); }); }), sd = k.slider("d", -8, 8, 0.5, 3, "", function(){ stop(); });
    var ln = k.select("Droite", [["0", "A(−3 ; −2 ; 4), v(1 ; 1 ; −1,5)"], ["1", "A(2 ; −3 ; 0), v(0 ; 1 ; 1)"], ["2", "A(0 ; 0 ; 4), v(2 ; −1 ; 0)"], ["3", "Aucune droite"]], "0", function(){ stop(); Tc = 0; }), gq = k.toggle("Montrer le point Q(1 ; 2 ; 1)", false, function(){ stop(); });
    var demo = D.demo(k, function(){ gq.set(false); ln.set("0"); az = AZ; el = EL; drive(0); }), ro = k.readouts(["Normale n", "Distance de O au plan", "Valeur t d'impact", "Point d'impact", "n·v"]), nt = D.note(k);
    function lire(){ st.n = sl.map(function(q){ return +q.value; }); st.d = +sd.value; var L = LS[+ln.value]; st.A = L ? L[0] : null; st.v = L ? L[1] : null; }
    function stop(){ if (demo.on){ sd.set(Math.round(st.d * 2) / 2); demo.stop(); Tc = 0; } lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ st.n = [1, 2, 1]; st.d = va(t, [[7.3, 3], [8.9, 0], [9.6, 0], [11, 3]]); st.A = LS[0][0]; st.v = LS[0][1];
      st.tm = t < 7 ? 2.6 * D.u(t, 0.1, 3.2) : 4 * D.u(t, 11.45, 15.5); sl.forEach(function(z, i){ z.set(st.n[i]); }); sd.set(Math.round(st.d * 2) / 2); az = AZ - 0.05 * Math.sin(t * 6.2832 / TF * 2); el = EL; }
    var TI = [[0, "Où la droite perce-t-elle le plan ?", ""],
      [3.3, [["1 ; 2 ; 1", "BL"], [" : la flèche "], ["*n*", "BL"]], ["elle est perpendiculaire au plan : c'est sa normale", "perpendiculaire au plan : sa normale"]],
      [7.2, [["Le nombre "], ["3", "OR"], [" place le plan"]], ["avec 0, le plan passe par l'origine *O*", "avec 0, il passe par *O*"]],
      [11.4, [["Un point "], ["avance", "VE"], [" sur la droite"]], ["on calcule *x* + 2*y* + *z* à chaque instant", "on suit la valeur de *x* + 2*y* + *z*"]],
      [15.5, [["Il touche le plan à "], ["*t* = 4", "RO"]], ["*x* + 2*y* + *z* vaut alors 3"]],
      [20.9, [["Elle perce en "], ["(1 ; 2 ; −2)", "RO"]], ["depuis *O* : 1 selon *x*, 2 selon *y*, −2 selon *z*", "lu sur les axes *x*, *y* et *z*"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q); if (!G) return; var h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 26, zo = p.y > 184 && p.y < H - 44; if (type === "move"){ c.cv.style.cursor = h || zo ? "grab" : "default"; return; }
      if (type === "down"){ if (h && !demo.on) drag = {k:"d", x:p.x, y:p.y, d:st.d, u:G.pn}; else if (zo){ var a = az, e = el; stop(); az = a; el = e; drag = {k:"v", x:p.x, y:p.y, a:az, e:el}; } }
      if (type === "drag" && drag){ if (drag.k === "v"){ az = drag.a + (p.x - drag.x) * 0.009; el = D.clamp(drag.e + (p.y - drag.y) * 0.008, -0.25, 1.4); } else { var u = drag.u, l = u[0] * u[0] + u[1] * u[1]; if (l > 25){ sd.set(D.clamp(Math.round((drag.d + ((p.x - drag.x) * u[0] + (p.y - drag.y) * u[1]) / l * dot(st.n, st.n)) * 2) / 2, -8, 8)); lire(); } } }
      if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = st.n, d = st.d, A = st.A, v = st.v, nn = nor(n), plat = nn > 1e-9, i; M.page(ctx, W, H);
      function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } } function fe(a0, a1, b0, b1){ return on ? Math.min(D.u(t, a0, a1), 1 - D.u(t, b0, b1)) : 1; }
      var nv = A && plat ? z0(dot(n, v)) : 0, nA = A ? dot(n, A) : 0, par = Math.abs(nv) < (on ? 0.02 : 1e-9), ti = A && plat && !par ? (d - nA) / nv : null, I = ti == null ? null : add(A, v, ti), dO = plat ? Math.abs(d) / nn : 0, dans = A && par && Math.abs(nA - d) < 1e-9;
      if (on) M.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.3)); else if (!plat) M.head(ctx, W, "*a* = *b* = *c* = 0 : pas de plan", "choisis au moins un nombre non nul"); else if (!A) M.head(ctx, W, [["Distance de *O* au plan"], [eg(dO) + n2(dO), "OR"]], "|*d*| divisé par la longueur de *n*"); else if (par) M.head(ctx, W, dans ? "La droite est dans le plan" : "Droite parallèle : pas d'impact", dans ? "*n* · *v* = 0, et *A* est dans le plan" : ["*n* · *v* = 0 : elle reste à la même distance du plan", "*n* · *v* = 0"]); else M.head(ctx, W, [["Impact en "], [co(I), "RO"]], ["pour *t*" + eg(ti) + n2(ti) + " : là, *ax* + *by* + *cz* vaut *d*", "pour *t*" + eg(ti) + n2(ti)]);
      /* ---- équations ---- */
      var se = mob ? 34 : 40, s2 = mob ? 19 : 21.5, y2 = 155, L1 = []; ["*x*", "*y*", "*z*"].forEach(function(q, j){ var w = n[j]; L1.push([(j ? (w < 0 ? " − " : " + ") : w < 0 ? "−" : ""), "EN"], [n2(Math.abs(w)), "BL"], [q, "EN"]); }); L1.push([" = ", "EN"], [n2(Math.round(d * 100) / 100), "OR"]); M.eq(ctx, L1, W / 2, 110, {s:se, mx:W - 36});
      function eN(){ M.eq(ctx, [{v:"n", c:"BL"}, [" = " + co(n), "BL"]], W / 2, y2, {s:s2 + 3, mx:W - 36}); } function eD(){ M.eq(ctx, [["distance de *O* au plan = ", "EN"], {f:[[["|*d*|", "OR"]], [["‖ *n* ‖", "BL"]]]}, [eg(dO) + n2(dO), "OR"]], W / 2, y2 + 2, {s:s2, mx:W - 36}); }
      function eM(r){ var q = nA + nv * st.tm; M.eq(ctx, [["*x* + 2*y* + *z* = ", "EN"], [n2(nA), "VE"], [" + ", "EN"], [n2(nv) + " *t*", "VE"], [" = ", "EN"], [Math.abs(q - d) < 0.005 ? n2(d) : D.fx(q, 2), Math.abs(q - d) < 0.005 ? "RO" : "VE"]], W / 2, y2, {s:s2 + 1, mx:W - 36}); }
      function eT(){ M.eq(ctx, [["*t* = ", "RO"], {f:[[["*d*", "OR"], [" − ", "EN"], ["*n* · *A*", "VE"]], [["*n* · *v*", "VE"]]]}, [" = ", "EN"], {f:[[[n2(d), "OR"], [" − ", "EN"], [pn(nA), "VE"]], [[n2(nv), "VE"]]]}, [eg(ti) + n2(ti), "RO"]], W / 2, y2 + 3, {s:s2, mx:W - 36}); }
      function eP(){ var L = [["*n* · *v* = ", "EN"]]; for (i = 0; i < 3; i++) L.push([(i ? " + " : ""), "EN"], [pn(n[i]), "BL"], [" × ", "EN"], [pn(v[i]), "VE"]); L.push([eg(nv) + n2(nv), "RO"]); M.eq(ctx, L, W / 2, y2, {s:s2, mx:W - 36}); }
      function eV(){ M.eq(ctx, [["1", "RO"], [" + 2 × ", "EN"], ["2", "RO"], [" + ", "EN"], ["(−2)", "RO"], [" = ", "EN"], ["3", "OR"]], W / 2, y2, {s:s2 + 2, mx:W - 36}); }
      if (on){ part(fe(3.4, 3.8, 7.2, 7.35), eN); part(fe(7.35, 7.7, 11.4, 11.55), eD); part(fe(11.55, 11.9, 15.5, 15.65), eM); part(fe(15.65, 16, 20.9, 21.05), eT); part(fe(21.05, 21.4, 99, 100), eV); } else if (plat){ if (!A) eD(); else if (par) eP(); else eT(); }
      /* ---- vue : z vers le haut ; e pointe vers ton œil ---- */
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), sf = Math.sin(el), e = [-sa * ce, -ca * ce, sf], y0 = 184, y1 = H - (mob ? 56 : 46), U = Math.min((W - 10) / 7.6, (y1 - y0) / 7.9), ox = W / 2 - 0.05 * U, oy = (y0 + y1) / 2 + 0.28 * U; function p(q){ return [ox + (q[0] * ca - q[1] * sa) * U, oy - (q[2] * ce + (q[0] * sa + q[1] * ca) * sf) * U]; }
      var La = 2.9, Hp = plat ? mul(n, d / (nn * nn)) : [0, 0, 0], e1, e2; if (plat){ e1 = Math.hypot(n[0], n[1]) > 0.05 * nn ? cro(n, [0, 0, 1]) : cro(n, [0, 1, 0]); e1 = mul(e1, 1 / nor(e1)); e2 = mul(cro(n, e1), 1 / nn); } /* le carré dessiné est centré entre le pied de n et l'impact, pour montrer les deux */
      var sh = [0.2, 0.4, -1]; if (!on){ sh = [0, 0, 0]; if (I){ sh = mul(add(I, Hp, -1), 0.4); var ls = nor(sh); if (ls > 1.3) sh = mul(sh, 1.3 / ls); } else if (dans){ sh = mul(add(add(A, v, 0.4), Hp, -1), 0.5); } } var Cp = add(Hp, sh); function P(a, b){ return add(add(Cp, e1, a * La), e2, b * La); } var ne = dot(n, e);
      /* le carré de plan dessiné cache-t-il le point q ? */
      function cache(q){ if (!plat || Math.abs(ne) < 1e-6) return false; var l = (d - dot(n, q)) / ne; if (l < 1e-4) return false; var r = add(add(q, e, l), Cp, -1); return Math.abs(dot(r, e1)) < La && Math.abs(dot(r, e2)) < La; }
      function trait(a, b, col, w, pl){ var A0 = p(a), B0 = p(b), N = Math.max(2, Math.ceil(Math.hypot(B0[0] - A0[0], B0[1] - A0[1]) / 4)), cur = [A0], hid = cache(add(a, add(b, a, -1), 0.5 / N)), j; for (j = 1; j <= N; j++){ var q = add(a, add(b, a, -1), (j - 0.5) / N), c1 = cache(q); if (c1 !== hid){ M.line(ctx, cur, hid ? M.pale(ctx, col, pl == null ? 0.35 : pl) : col, hid ? w * 0.8 : w, hid ? [5, 4] : null); cur = [cur[cur.length - 1]]; hid = c1; } cur.push(p(add(a, add(b, a, -1), j / N))); } M.line(ctx, cur, hid ? M.pale(ctx, col, pl == null ? 0.35 : pl) : col, hid ? w * 0.8 : w, hid ? [5, 4] : null); }
      function vect(a, b, col, w){ trait(a, add(a, add(b, a, -1), 0.9), col, w, 0.2); var q0 = p(add(a, add(b, a, -1), 0.74)), q1 = p(b); M.fl(ctx, q0[0], q0[1], q1[0], q1[1], cache(b) ? M.pale(ctx, col, 0.2) : col, w, 6 + w * 2.6); }
      function dseg(x, y, o){ var ux = o[1][0] - o[0][0], uy = o[1][1] - o[0][1], l2 = ux * ux + uy * uy, k0 = l2 ? D.clamp(((x - o[0][0]) * ux + (y - o[0][1]) * uy) / l2, 0, 1) : 0; return Math.hypot(x - o[0][0] - ux * k0, y - o[0][1] - uy * k0); }
      /* nombre lu sur la figure : gros, sur un petit fond de page */
      function etq(s, x, y, col, q){ q = q || 21; var w = M.w(ctx, s, q, "b") + 8; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= 0.88; D.rr(ctx, x - w / 2, y - 12, w, 23, 5); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.restore(); }); M.T(ctx, s, x, y, {s:q, st:"b", c:col, a:"center"}); }
      G = {h:null}; ctx.save(); ctx.beginPath(); ctx.rect(0, y0 - 4, W, y1 - y0 + 8); ctx.clip();
      /* axes */
      var LT = [];
      [[[3.1, 0, 0], "*x*"], [[0, 3.8, 0], "*y*"], [[0, 0, 3.6], "*z*"]].forEach(function(q){ trait(mul(q[0], q[1] === "*z*" ? -0.72 : -0.5), [0, 0, 0], M.pale(ctx, "GR", 0.35), 1.1); vect([0, 0, 0], q[0], "EN", 1.3); var a = p(q[0]), o = p([0, 0, 0]), l = Math.hypot(a[0] - o[0], a[1] - o[1]) || 1; if (l > 14) LT.push([q[1], a[0] + (a[0] - o[0]) / l * 14, a[1] + (a[1] - o[1]) / l * 14, 18]); });
      for (i = 0; i < 3; i++) for (var g = -2; g <= 3; g++) if (g){ var q = [0, 0, 0]; q[i] = g; if (!cache(q)) M.pt(ctx, p(q)[0], p(q)[1], g > 0 ? "EN" : "GR", 1.5); }
      var pO = p([0, 0, 0]); M.pt(ctx, pO[0], pO[1], "EN", 3.6); LT.push(["*O*", pO[0] - 10, pO[1] + 19, 17]);
      /* plan : d'abord ce qui est derrière lui, puis le voile bleu */
      var oP = on ? D.u(t, 0, 0.4) : 1; if (plat) part(oP, function(){ M.zone(ctx, function(x){ [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function(z, j){ var a = p(P(z[0], z[1])); x[j ? "lineTo" : "moveTo"](a[0], a[1]); }); x.closePath(); }, "BL", 0.13); for (var j = -2; j <= 2; j++){ var z = j / 3; M.line(ctx, [p(P(z, -1)), p(P(z, 1))], M.pale(ctx, "BL", 0.72), 0.9); M.line(ctx, [p(P(-1, z)), p(P(1, z))], M.pale(ctx, "BL", 0.72), 0.9); } M.line(ctx, [p(P(-1, -1)), p(P(1, -1)), p(P(1, 1)), p(P(-1, 1)), p(P(-1, -1))], "BL", 1.6); });
      LT.forEach(function(q){ M.T(ctx, q[0], q[1], q[2], {s:q[3], a:"center"}); });
      /* normale et distance à l'origine */
      var oN = on ? (t < 11.4 ? D.ease(D.u(t, 3.3, 4.6)) : 0.999 - 0.65 * D.u(t, 11.4, 11.8)) : 1, pH = p(Hp);
      if (plat && oN > 0.02) part(on && t < 11.4 ? 1 : oN, function(){ var lg = 1.7 * (on && t < 11.4 ? oN : 1), b = add(Hp, n, lg / nn); while (!on && lg > 0.7 && p(b)[1] < y0 + 26){ lg *= 0.9; b = add(Hp, n, lg / nn); } vect(Hp, b, "BL", 3); var a = p(b), l = Math.hypot(a[0] - pH[0], a[1] - pH[1]); if (lg > 1.2) M.nomvec(ctx, "n", null, D.clamp(a[0] + (l > 8 ? (a[0] - pH[0]) / l * 15 : 15), 16, W - 16), a[1] + (l > 8 ? (a[1] - pH[1]) / l * 13 : 0) + 3, 21, "BL", "center"); var k0 = 0.3, r0 = add(Hp, n, k0 / nn), r1 = add(Hp, e1, k0); if (lg > 0.6) M.line(ctx, [p(r0), p(add(r0, e1, k0)), p(r1)], "BL", 1.4); });
      if (plat) part(on ? fe(7.2, 7.6, 11.4, 11.7) : !A ? 1 : 0.75, function(){ if (dO > 0.02){ trait([0, 0, 0], Hp, "OR", 2.6); if (on || !A){ var mx = (pO[0] + pH[0]) / 2, my = (pO[1] + pH[1]) / 2, l = Math.hypot(pH[0] - pO[0], pH[1] - pO[1]) || 1; if (l > 24) etq(n2(dO), mx - (pH[1] - pO[1]) / l * 32, my + (pH[0] - pO[0]) / l * 24, "OR"); } } });
      /* droite, point A, vecteur v, point qui avance */
      if (A){ var R = [-1e9, 1e9]; for (i = 0; i < 3; i++) if (Math.abs(v[i]) > 1e-9){ var a = (-4.5 - A[i]) / v[i], b = (4.5 - A[i]) / v[i]; R[0] = Math.max(R[0], Math.min(a, b)); R[1] = Math.min(R[1], Math.max(a, b)); } var tm = on ? st.tm : D.clamp(Math.max(R[0], -1) + (Tc % 5.6) / 4.4 * (R[1] - Math.max(R[0], -1)), R[0], R[1]), stop1 = !on && ti != null && ti > R[0] && ti < R[1];
        part(on ? (t < 3.3 ? 1 : t < 11.6 ? 1 - 0.75 * Math.min(D.u(t, 3.3, 3.7), 1 - D.u(t, 11.4, 11.6)) : 1) : 1, function(){ trait(add(A, v, R[0]), add(A, v, R[1]), "VE", 2.4, 0.3); var pA = p(A), B = add(A, v), pB = p(B), l = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1, sx = -(pB[1] - pA[1]) / l, sy = (pB[0] - pA[0]) / l; if (sy > 0){ sx = -sx; sy = -sy; } vect(A, B, "VE", 4); M.pt(ctx, pA[0], pA[1], "VE", 5); M.T(ctx, "*A*", pA[0] + sx * 17, pA[1] + sy * 15, {s:18, c:"VE", a:"center"}); M.nomvec(ctx, "v", null, (pA[0] + pB[0]) / 2 + sx * 19 + 2, (pA[1] + pB[1]) / 2 + sy * 17 + 3, 19, "VE", "center");
          var q = add(A, v, tm), pq = p(q); if (!on || t < 3.3 || t > 11.4) M.pt(ctx, pq[0], pq[1], cache(q) ? M.pale(ctx, "VE", 0.3) : "VE", 7); }); }
      /* impact et ses coordonnées, lues sur les axes */
      var oI = on ? D.u(t, 15.5, 15.8) : 1, tr = on ? 3 * D.u(t, 20.9, 23) : 3, vis = I && Math.abs(I[0]) < 5 && Math.abs(I[1]) < 5 && Math.abs(I[2]) < 5; if (vis) part(oI, function(){ var c1 = [I[0], 0, 0], c2 = [I[0], I[1], 0], pI = p(I); var C3 = [[[0, 0, 0], c1, I[0]], [c1, c2, I[1]], [c2, I, I[2]]], ob = C3.map(function(z){ return [p(z[0]), p(z[1])]; });
        C3.forEach(function(z, j){ var u = D.clamp(tr - j, 0, 1); if (u > 0 && Math.abs(z[2]) > 1e-9) trait(z[0], add(z[0], add(z[1], z[0], -1), u), "RO", 2.6, 0.3); });
        /* chaque nombre à côté de son segment, du côté le plus dégagé (droite, axes, autres segments, lettre O) */
        if (A) ob.push([p(add(A, v, -9)), p(add(A, v, 9))]); [[3.1, 0, 0], [0, 3.8, 0], [0, 0, 3.6]].forEach(function(q){ ob.push([p(mul(q, -0.5)), p(q)]); }); ob.push([[pO[0] - 10, pO[1] + 19], [pO[0] - 10, pO[1] + 19]], [pI, pI]);
        if (on){ var se2 = mob ? 17 : 20, w1 = M.w(ctx, "z = −2", se2, "b") + 8; [["*x* = 1", (pO[0] + ob[0][1][0]) / 2 + (mob ? 7 : 6), (pO[1] + ob[0][1][1]) / 2 - (mob ? 17 : 21)], ["*y* = 2", ob[2][0][0] + 4, ob[2][0][1] - 16], ["*z* = −2", ob[2][0][0] + 7 + w1 / 2, ob[2][0][1] + (ob[2][1][1] - ob[2][0][1]) * 0.34]].forEach(function(e, j){ part((tr - j - 0.5) * 3, function(){ etq(e[0], e[1], e[2], "RO", se2); }); }); }
        else C3.forEach(function(z, j){ var a = ob[j][0], b = ob[j][1], l = Math.hypot(a[0] - b[0], a[1] - b[1]), best = null, bs = -1; if (l < 20 || tr < j + 0.6) return; [0.5, 0.35, 0.65].forEach(function(f){ [1, -1].forEach(function(s){ var x = a[0] + (b[0] - a[0]) * f - (b[1] - a[1]) / l * 21 * s, y = a[1] + (b[1] - a[1]) * f + (b[0] - a[0]) / l * 19 * s, m = 99; ob.forEach(function(o){ m = Math.min(m, dseg(x, y, o)); }); if (m > bs + 1){ bs = m; best = [x, y]; } }); }); if (best){ etq(n2(z[2]), best[0], best[1], "RO"); [-9, 9].forEach(function(u){ ob.push([[best[0] + u, best[1] - 5], [best[0] + u, best[1] + 5]]); }); } }); M.cercle(ctx, pI[0], pI[1], 11 + 7 * ((T0 * 0.8) % 1), M.pale(ctx, "RO", (T0 * 0.8) % 1), 2); M.pt(ctx, pI[0], pI[1], "RO", 7.5); });
      if (gq.value && !on && plat){ var Qp = [1, 2, 1], pQ = p(Qp), okq = Math.abs(dot(n, Qp) - d) < 1e-9; M.pt(ctx, pQ[0], pQ[1], okq ? "BL" : "GR", 6.5); M.T(ctx, "*Q*", pQ[0] + 14, pQ[1] + 13, {s:18, c:okq ? "BL" : "GR", a:"center"}); }
      if (!on && plat && pH[0] > 14 && pH[0] < W - 14 && pH[1] > y0 + 6 && pH[1] < y1 - 6){ M.poi(ctx, pH[0], pH[1], "OR", 7.5, T0); var pu = p(add(Hp, n)); G.h = pH; G.pn = [pu[0] - pH[0], pu[1] - pH[1]]; } else if (plat && on && oN > 0.5 && t > 3.5) M.pt(ctx, pH[0], pH[1], "BL", 4); ctx.restore();
      if (I && !vis && !on) M.T(ctx, "l'impact est hors du cadre", W / 2, y1 - 8, {s:15, st:"i", c:"GR", a:"center"});
      M.leg(ctx, W, H - 20, mob ? [["*n* = (*a* ; *b* ; *c*)", "BL"], ["*d* : position", "OR"], ["droite", "VE"]] : [["*n* = (*a* ; *b* ; *c*) : normale", "BL"], ["*d* : position", "OR"], ["droite *A* + *t* *v*", "VE"]], mob ? 14.5 : 16); V.end();
      /* cases et note */
      if (!plat){ ro.set(0, "(0 ; 0 ; 0)"); for (i = 1; i < 5; i++) ro.set(i, "—"); nt("n = 0 : l'équation 0 = d ne décrit pas un plan. Choisis (a ; b ; c) ≠ 0.", "bad"); return; }
      var ch = on && t < 15.5, ci = on && t < 20.9, pr = function(x){ return (Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6 ? "" : "≈ ") + D.nz(z0(x), 3); }; ro.set(0, co(n)); ro.set(1, pr(dO)); ro.set(2, ch ? "?" : ti == null ? "—" : pr(ti)); ro.set(3, ci ? "?" : I ? co(I) : "—"); ro.set(4, A ? n2(nv) : "—");
      if (on){ nt(t < 7.2 ? "Dans 1x + 2y + 1z = 3, les coefficients (1 ; 2 ; 1) sont les composantes de la normale n." : t < 11.4 ? "Le plan glisse le long de n, sans tourner. Sa distance à l'origine est |d|/‖n‖, avec ‖n‖ = √(1² + 2² + 1²) = √6." : t < 20.9 ? "Point de la droite : (−3 + t ; −2 + t ; 4 − 1,5t). On le met dans l'équation du plan : (−3 + t) + 2(−2 + t) + (4 − 1,5t) = −3 + 1,5t." : "Vérification : 1 + 2 × 2 + (−2) = 3. Le point (1 ; 2 ; −2) est bien dans le plan."); return; }
      if (gq.value){ var gp = z0(dot(n, [1, 2, 1]) - d); nt(gp === 0 ? "Q est dans le plan : n·Q = " + n2(d) + " = d. Beaucoup de plans passent par Q : seule la condition n·Q = d compte." : "n·Q = " + n2(gp + d) + " alors que d = " + n2(d) + " : Q n'est pas dans le plan. Donne à d la valeur n·Q pour que le plan passe par Q.", gp === 0 ? "ok" : "warn"); return; }
      nt(!A ? "Aucune droite choisie : seul le plan est représenté. Glisse l'anneau orange pour le déplacer le long de n." : par ? (dans ? "n·v = 0 et A est dans le plan : la droite est contenue dans le plan." : "n·v = 0 : la droite est parallèle au plan et ne le coupe pas.") : "Le long de la droite, ax + by + cz = " + n2(nA) + (nv < 0 ? " − " : " + ") + n2(Math.abs(nv)) + "·t. Cette valeur atteint d = " + n2(d) + " pour t" + eg(ti) + n2(ti) + ".", A && par ? "warn" : "ok"); }
    k.draw(function(){ if (!demo.on) lire(); rendu(); });
    k.loop(function(){ var dt = tick(); T0 += dt; Tc += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } rendu(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c07-plan-droite> */

})();
