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
var U = UMB, C = U.C, fx = U.fx;


(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 1. système 2 × 2 (refonte vague 7, version 3, 28/12/2026) : les deux droites (lignes), puis c = x·u + y·v (colonnes), puis Cramer lu sur les aires ; D = 0 ---------- */
SFA.sim({
  id:"um-c08-systeme-2x2", ch:"c08", titre:"Un système 2 × 2 vu en lignes et en colonnes", tag:"Systèmes linéaires",
  resume:"Le même système vu deux fois : deux droites qui se coupent, et deux vecteurs colonnes qu'on combine pour atteindre c. Le déterminant est, au signe près, l'aire d'un parallélogramme ; quand elle tombe à zéro, les droites deviennent parallèles.",
  but:"En haut, chaque équation est une droite : glisse le point d'intersection ou change les coefficients. En bas, les colonnes u = (a₁ ; a₂) et v = (b₁ ; b₂) : combien de fois u et combien de fois v pour arriver en c = (c₁ ; c₂) ? Passe ensuite aux aires (Cramer), puis rends les droites parallèles.",
  aRetenir:"D = a₁b₂ − a₂b₁. Si D ≠ 0 : une seule solution, x = D<sub>x</sub>/D et y = D<sub>y</sub>/D (Cramer), avec D<sub>x</sub> = c₁b₂ − c₂b₁ et D<sub>y</sub> = a₁c₂ − a₂c₁. Si D = 0 : aucune solution (droites parallèles distinctes) ou une infinité (droites confondues).",
  piege:"D = 0 ne veut pas dire « pas de solution » : si les deux équations sont proportionnelles, second membre compris, il y en a une infinité.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), PI = Math.PI, DEF = [2, -1, 3, 1, 1, 3], st = {T:0, hd:null, drag:null, tr:[0, 0], pt:0, so:0, ch:0, ph:0, vu:0, ta:0, va:null, vb:null, fa:1, ba:0}, G = {}, tick = M.clock(), L1 = M.placer(), L2 = M.placer(), CU = M.BL, CV = M.VI, CC = M.AM, C1 = "#0e7490", C2 = M.RD;
    var S6 = [["a₁", 6], ["b₁", 6], ["c₁", 10], ["a₂", 6], ["b₂", 6], ["c₂", 10]].map(function(q, i){ return k.slider(q[0], -q[1], q[1], 0.5, DEF[i], "", stop); });
    var vs = k.seg("Dessin du bas", [["c", "c = x·u + y·v"], ["a", "aires (Cramer)"]], "c", stop);
    k.button("Voir Cramer sur les aires", function(){ stop(); vs.set("a"); if (Math.abs(val()[0] * val()[4] - val()[1] * val()[3]) < 1e-9) pose(DEF); st.ta = 0.001; }, true);
    k.button("Droites parallèles", function(){ stop(); para(false); }); k.button("Droites confondues", function(){ stop(); para(true); });
    var demo = M.demo(k, [{d:30.5, f:acte}], function(){ st.ta = 0; });
    var ro = k.readouts(["D = a₁b₂ − a₂b₁", "D<sub>x</sub> = c₁b₂ − c₂b₁", "D<sub>y</sub> = a₁c₂ − a₂c₁", "x", "y", "Solutions"]), note = M.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; } st.tr = [1, 1]; st.pt = 1; st.so = 3; st.ch = 2; st.vu = 9; st.ph = 0; st.ta = 0; st.mv = false; }
    function val(){ return S6.map(function(s){ return s.value + 0; }); } function pose(V){ V.forEach(function(v, i){ S6[i].set(v); }); } function r1(v){ return Math.round(v * 10) / 10 + 0; } function r5(v){ return Math.round(v * 2) / 2 + 0; }
    function para(conf){ var v = val(), a = v[0], b = v[1], q = v[2], m = Math.max(Math.abs(a), Math.abs(b)) <= 3 && Math.abs(q) <= 5 ? 2 : 1; if (a === 0 && b === 0){ a = DEF[0]; b = DEF[1]; q = DEF[2]; m = 2; } pose([a, b, q, a * m, b * m, conf ? q * m : q * m > 2 ? q * m - 6 : q * m + 6]); }
    /* so : sortie des colonnes u, v, c (0 à 3) ; ch : chemin x·u puis y·v (0 à 2) ; ph : 1 à 2 aire (c ; v) qui glisse, 2 à 3 aire (u ; c) qui glisse ; vu : calculs déjà faits */
    function acte(t){ var a2 = r1(M.keys(t, [[0, 1], [21.3, 1], [23.9, -2]])), c2 = r1(M.keys(t, [[0, 3], [25.9, 3], [27.7, -3]])), aire = t >= 11.2; pose([2, -1, 3, a2, 1, c2]); vs.set(aire ? "a" : "c"); st.tr = [M.e(t, 0.02, 1.1), M.e(t, 0.8, 1.9)]; st.pt = M.u(t, 2, 2.2);
      st.so = M.e(t, 5.4, 5.8) + M.e(t, 5.9, 6.3) + M.e(t, 6.4, 6.8); st.ch = aire ? 0 : M.e(t, 7.1, 8.1) + M.e(t, 8.3, 9.3); st.ph = t < 14.2 ? 0 : t < 17.9 ? 1 + M.e(t, 14.9, 16.2) : t < 21.3 ? 2.0001 + M.e(t, 18.4, 19.6) : 0; st.ar = M.e(t, 11.3, 12.3);
      st.vu = t < 5.4 ? 0 : t < 9.3 ? 1 : t < 11.2 ? 2 : t < 12.3 ? 2.5 : t < 16.2 ? 3 : t < 19.6 ? 4 : 5; st.fa = t < 4.9 ? 1 : t < 21.3 ? 0.34 : 0.42; st.mv = a2 < 1 && a2 > -2 || c2 < 3 && c2 > -3;
      st.hd = t < 2 ? [["Où se croisent-elles ?"], ["chaque équation est une droite"]] : t < 4.9 ? [["x = ", {t:"2", c:CU}, " et y = ", {t:"1", c:CV}], ["un seul point sur les deux droites : une seule solution", "un seul point commun : une solution"]] : t < 6.9 ? [["Et en colonnes ?"], ["on range les coefficients en colonnes : u, v et c", "coefficients en colonnes : u, v et c"]] :
        t < 9.3 ? [["Combien de ", {t:"u", c:CU}, ", combien de ", {t:"v", c:CV}, " ?"], ["on cherche x et y tels que c = x·u + y·v", "c = x·u + y·v"]] : t < 11.2 ? [[{t:"c", c:CC}, " = ", {t:"2u", c:CU}, " + ", {t:"1v", c:CV}], ["x = 2 et y = 1 : la même solution que les droites", "x = 2, y = 1 : la même solution"]] :
        t < 12.3 ? [["Et par le calcul ?"], ["l’aire construite sur u et v"]] : t < 14.2 ? [["D = 2·1 − 1·(−1) = ", {t:"3", c:M.INK}], ["le déterminant : l’aire du parallélogramme (u ; v)", "déterminant : l’aire (u ; v)"]] : t < 16.2 ? [["On remplace ", {t:"u", c:CU}, " par ", {t:"c", c:CC}], ["on le fait glisser le long de v : même aire", "on le fait glisser : même aire"]] :
        t < 17.9 ? [["x = 6/3 = ", {t:"2", c:CU}], ["l’aire (c ; v) vaut 6 : deux fois l’aire (u ; v)", "aire (c ; v) = 6 : 2 fois D"]] : t < 19.6 ? [["On remplace ", {t:"v", c:CV}, " par ", {t:"c", c:CC}], ["on le fait glisser le long de u : même aire", "on le fait glisser : même aire"]] : t < 21.3 ? [["y = 3/3 = ", {t:"1", c:CV}], ["l’aire (u ; c) vaut 3 : une fois l’aire (u ; v)", "aire (u ; c) = 3 : 1 fois D"]] :
        a2 > -2 ? [["La droite 2 pivote"], ["l’aire D diminue, le point commun s’éloigne", "D diminue, le point s’éloigne"], {t:"D = " + M.nf(2 + a2, 1), c:M.INK}] : t < 25.9 ? [["D = 0 : ", {t:"aucune solution", c:M.RD}], ["droites parallèles ; c n’est pas sur la droite de u et v", "droites parallèles, aire nulle"]] : c2 > -3 ? [["On déplace la droite 2"], ["c₂ passe de 3 à −3, D reste nul"]] : [["D = 0 : ", {t:"une infinité", c:M.GR}], ["droites confondues : chaque point est solution"]]; }
    c.ptr(function(t, p){ var A = G.A, B = G.B; if (!A) return;
      if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t !== "drag") return; var v = val(), x, y;
        if (st.drag === "s"){ x = r5(A.ix(p.x)); y = r5(A.iy(p.y)); S6[2].set(r5(v[0] * x + v[1] * y)); S6[5].set(r5(v[3] * x + v[4] * y)); } else if (B){ var i = st.drag === "u" ? 0 : st.drag === "v" ? 1 : 2; S6[i].set(r5(B.ix(p.x))); S6[i + 3].set(r5(B.iy(p.y))); } k.redraw(); return; }
      var L = [["s", G.s], ["c", G.c], ["u", G.u], ["v", G.v]].filter(function(z){ return z[1]; }).map(function(z){ return [z[0], Math.hypot(z[1][0] - p.x, z[1][1] - p.y)]; }).sort(function(a, b){ return a[1] - b[1]; }), hit = L.length && L[0][1] < 28 ? L[0][0] : null; if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; } });
    function eqx(a, b, q, col, n){ return [{t:M.n(a, 1), c:n > 0 ? CU : col}, {t:"x", c:col}, {t:(b < 0 ? " − " : " + ") + M.n(Math.abs(b), 1), c:n > 1 ? CV : col}, {t:"y = ", c:col}, {t:M.n(q, 1), c:n > 2 ? CC : col}]; }
    function eqn(a, b, q){ return M.lin([M.n(a, 1), M.n(b, 1)], ["x", "y"], M.n(q, 1)); }
    function render(ctx, W){
      var V = val(), a1 = V[0], b1 = V[1], c1 = V[2], a2 = V[3], b2 = V[4], c2 = V[5], De = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1, nul = Math.abs(De) < 1e-9, dk = D.dk(ctx), hd = st.hd, i, dt = st.dt || 0.02, d2 = function(v){ return M.n(v, 2); }, par = function(v){ return M.par(v, 1); };
      var z1 = a1 === 0 && b1 === 0, z2 = a2 === 0 && b2 === 0, inc = nul && (z1 && c1 !== 0 || z2 && c2 !== 0 || Math.abs(Dx) > 1e-9 || Math.abs(Dy) > 1e-9), x = nul ? 0 : Dx / De + 0, y = nul ? 0 : Dy / De + 0, cn = nul && !inc, yd = cn && a1 === 0 && a2 === 0 && (b1 !== 0 || b2 !== 0), xd1 = cn && b1 === 0 && b2 === 0 && (a1 !== 0 || a2 !== 0), xs = xd1 ? (a1 ? c1 / a1 : c2 / a2) + 0 : 0, ys1 = yd ? (b1 ? c1 / b1 : c2 / b2) + 0 : 0, neg = De < -1e-9 || Dx < -1e-9 || Dy < -1e-9, AI = neg ? "aire signée" : "aire", ex = M.ex(x, 2), ey = M.ex(y, 2), exy = ex && ey, mode = vs.value;
      if (!demo.on){ st.fa = 0.38; st.ar = 1; var ta = st.ta; if (ta > 0){ st.ph = ta < 3.4 ? 1 + M.e(ta, 0.9, 2.4) : 2.0001 + M.e(ta, 4.3, 5.8); st.vu = ta < 2.4 ? 3 : ta < 5.8 ? 4 : 5; if (ta > 8){ st.ta = 0; st.ph = 0; st.vu = 9; } } }
      var cuv = ["c " + (exy ? "= " : "≈ "), {t:d2(x) + "u", c:CU}, y < 0 ? " − " : " + ", {t:d2(Math.abs(y)) + "v", c:CV}], cuT = "c " + (exy ? "= " : "≈ ") + d2(x) + "u" + (y < 0 ? " − " : " + ") + d2(Math.abs(y)) + "v";
      if (!hd){ if (!nul && st.ph) hd = st.ph <= 2 ? (st.vu < 4 ? [["On remplace ", {t:"u", c:CU}, " par ", {t:"c", c:CC}], ["on le fait glisser le long de v : même aire"]] : [["x = D_{x}/D " + (ex ? "= " : "≈ "), {t:d2(x), c:CU}], [AI + " (c ; v) = " + d2(Dx) + ", (u ; v) = " + d2(De), "(c ; v) = " + d2(Dx) + ", (u ; v) = " + d2(De)]]) : st.vu < 5 ? [["On remplace ", {t:"v", c:CV}, " par ", {t:"c", c:CC}], ["on le fait glisser le long de u : même aire"]] : [["y = D_{y}/D " + (ey ? "= " : "≈ "), {t:d2(y), c:CV}], [AI + " (u ; c) = " + d2(Dy) + ", (u ; v) = " + d2(De), "(u ; c) = " + d2(Dy) + ", (u ; v) = " + d2(De)]];
        else if (!nul) hd = [["x " + (ex ? "= " : "≈ "), {t:d2(x), c:CU}, " et y " + (ey ? "= " : "≈ "), {t:d2(y), c:CV}], ["un seul point commun, et " + cuT, cuT]];
        else if (inc) hd = [["D = 0 : ", {t:"aucune solution", c:M.RD}], [z1 && c1 !== 0 || z2 && c2 !== 0 ? "une équation dit 0 = " + M.n(z1 && c1 !== 0 ? c1 : c2, 1) + " : c’est impossible" : "droites parallèles distinctes : aucun point commun"]]; else hd = [["D = 0 : ", {t:"une infinité", c:M.GR}], [yd ? "y " + (M.ex(ys1, 2) ? "= " : "≈ ") + d2(ys1) + " ; seul x est indéterminé" : xd1 ? "x " + (M.ex(xs, 2) ? "= " : "≈ ") + d2(xs) + " ; seul y est indéterminé" : z1 && z2 ? "0 = 0 : tous les points du plan conviennent" : z1 || z2 ? "une équation dit 0 = 0 : il reste une seule droite" : "droites confondues : chaque point est solution"]]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), HT = H - 10 - y0, hb = M.vers(st, "hb", st.vu || demo.on && demo.t >= 4.9 ? 66 : 0, dt, 8), hA = M.vers(st, "hA", Math.round(HT * st.fa), dt, 6), yb = y0 + hA; D.card(ctx, 10, y0, W - 20, hA);
      /* ---- les droites ; carte basse : les équations passent à gauche du dessin ---- */
      var w = D.clamp((330 - hA) / 110, 0, 1), fe = W < 420 ? 16 : 17.5, e1 = eqn(a1, b1, c1), e2 = eqn(a2, b2, c2), xp = demo.on && demo.t >= 4.9 && demo.t < 21.3, X1 = eqx(a1, b1, c1, C1, st.so), X2 = eqx(a2, b2, c2, C2, st.so), we = Math.max(D.tw(ctx, e1, fe, 800), D.tw(ctx, e2, fe, 800), demo.on ? M.lay(ctx, X1, fe).w : 0), ew = Math.min(we + 12, W * 0.36), L = 42 + w * ew, R = W - 22, T = y0 + D.lerp(34, 12, w), B = yb - 25, wh = R - L, hh = B - T;
      var xe2 = w < 0.5 ? W - 24 - D.tw(ctx, e2, fe, 800) : 24, ye1 = w < 0.5 ? y0 + 19 : y0 + hA * 0.34, ye2 = w < 0.5 ? y0 + 19 : y0 + hA * 0.58, ae = Math.abs(2 * w - 1), mwe = w > 0.5 ? ew : W / 2 - 34; ctx.save(); ctx.globalAlpha *= ae; if (xp && w > 0.5){ M.F(ctx, X1, 24, ye1, fe, {a:"left", mw:ew}); M.F(ctx, X2, xe2, ye2, fe, {a:"left", mw:ew}); } else { M.txt(ctx, [e1], 24, ye1, fe, mwe, {a:"left", c:C1}); M.txt(ctx, [e2], xe2, ye2, fe, mwe, {a:"left", c:C2}); } ctx.restore();
      var g = {cx:2, cy:1, u:Math.min(hh / 5, wh / 8.4)}; if (demo.on && st.fa === 0.42) g = {cx:1.2, cy:0.6, u:Math.min(hh / 6.4, wh / 8)};
      if (!demo.on && !nul && Math.abs(x) <= 9 && Math.abs(y) <= 9 && !(x > -0.6 && y > -0.6 && x < 5 && y < 2.6)) g = {cx:x / 2, cy:y / 2, u:Math.min(hh / (Math.abs(y) + 2.8), wh / (Math.abs(x) + 3.4), 60)};
      var sv = {v:st.va}, v = M.vue(sv, g, dt, !!st.drag); st.va = sv.v; var A = G.A = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:v.cx, cy:v.cy, u:v.u, xl:"x", yl:"y"}); L1.start(A); G.s = null;
      [[a1, b1, c1, C1, 0], [a2, b2, c2, C2, 1]].forEach(function(d){ var P = M.dte(A, d[0], d[1], d[2]), q = st.tr[d[4]]; if (!P || q <= 0) return; var cf = nul && !inc && d[4] && !z1; M.clip(ctx, A, function(){ D.line(ctx, [P[0], [P[0][0] + (P[1][0] - P[0][0]) * q, P[0][1] + (P[1][1] - P[0][1]) * q]], d[3], cf ? 3 : 4, cf ? [12, 12] : null); }); L1.seg(P[0][0], P[0][1], P[1][0], P[1][1], 1.5); });
      if (!nul && st.pt > 0){ var X = A.X(x), Y = A.Y(y); if (X > L && X < R && Y > T && Y < B){ [[X, A.Y(0)], [A.X(0), Y]].forEach(function(q){ M.clip(ctx, A, function(){ M.dotline(ctx, X, Y, q[0], q[1], D.MUT, 1.4, [4, 4]); }); L1.seg(X, Y, q[0], q[1], 0.6); }); if (demo.on){ M.dot(ctx, X, Y, M.INK, 7.5); L1.disc(X, Y, 11); } else { M.grabIn(ctx, A, X, Y, M.INK, st.T, "2"); L1.grab(X, Y, "2"); } G.s = [X, Y]; if (exy || !demo.on) L1.put(ctx, "s", "(" + d2(x) + " ; " + d2(y) + ")", X, Y, {s:17, g:0.2, r:15, max:12}); }
        else { var dx = D.clamp(X, L + 16, R - 16), dy = D.clamp(Y, T + 16, B - 16), an = Math.atan2(Y - dy, X - dx); ctx.fillStyle = D.INK; ctx.beginPath(); ctx.moveTo(dx + 12 * Math.cos(an), dy + 12 * Math.sin(an)); ctx.lineTo(dx + 12 * Math.cos(an + 2.5), dy + 12 * Math.sin(an + 2.5)); ctx.lineTo(dx + 12 * Math.cos(an - 2.5), dy + 12 * Math.sin(an - 2.5)); ctx.closePath(); ctx.fill(); } }
      /* ---- les colonnes ---- */
      var yc = yb + 8, hc = H - 10 - yc - (hb > 1 ? hb + 8 : 0); G.B = G.u = G.v = G.c = null;
      if (hc > 60){ D.card(ctx, 10, yc, W - 20, hc); if (hc > 130){ ctx.save(); ctx.globalAlpha *= D.clamp((hc - 130) / 60, 0, 1);
        var Lb = 44, Rb = W - 22, Tb = yc + 12, Bb = yc + hc - 24, P0 = [[0, 0], [a1, a2], [b1, b2], [c1, c2]], mm = [0, 0, 0, 0]; if (mode === "a"){ P0.push([a1 + b1, a2 + b2]); if (!nul) P0.push([c1 + b1, c2 + b2], [c1 + a1, c2 + a2]); } else if (!nul) P0.push([x * a1, x * a2]); if (demo.on) P0 = st.fa === 0.42 ? [[-1.3, 0], [3.3, 3], [2, -3]] : [[-1.2, 0], [5.1, 4.1]];
        P0.forEach(function(q){ mm = [Math.min(mm[0], q[0]), Math.min(mm[1], q[1]), Math.max(mm[2], q[0]), Math.max(mm[3], q[1])]; }); sv = {v:st.vb}; v = M.vue(sv, {cx:(mm[0] + mm[2]) / 2, cy:(mm[1] + mm[3]) / 2, u:Math.min(72, (Rb - Lb) / (mm[2] - mm[0] + 0.7), (Bb - Tb) / (mm[3] - mm[1] + 0.7))}, dt, !!st.drag); st.vb = sv.v;
        var Bp = G.B = M.plane(ctx, {L:Lb, R:Rb, T:Tb, B:Bb, cx:v.cx, cy:v.cy, u:v.u}), P = function(p, q){ return [Bp.X(p), Bp.Y(q)]; }, O = P(0, 0), pts, n, f, sx, sy; L2.start(Bp);
        function pg(p, q, r, s, col, al, d){ M.clip(ctx, Bp, function(){ M.poly(ctx, [O, P(p, q), P(p + r, q + s), P(r, s)], D.rgba(dk ? D.nhex(col) : col, al), col, 2, d); }); L2.line([O, P(p, q), P(p + r, q + s), P(r, s), O], 0.8); }
        function traits(x, p, q, r, s, col){ for (var i = 1; i < Math.abs(x) - 0.01 && i < 26; i++){ var n = x > 0 ? i : -i, S2 = [P(n * p, n * q), P(n * p + r, n * q + s)]; M.clip(ctx, Bp, function(){ D.line(ctx, S2, col, 2, [6, 5]); }); L2.line(S2, 0.8); } }
        if (nul && !(a1 === 0 && a2 === 0 && b1 === 0 && b2 === 0)){ var du = Math.abs(a1) + Math.abs(a2) > 0 ? [a1, a2] : [b1, b2], Q = M.dte(Bp, du[1], -du[0], 0); if (Q){ M.dotline(ctx, Q[0][0], Q[0][1], Q[1][0], Q[1][1], D.MUT, 1.8); L2.seg(Q[0][0], Q[0][1], Q[1][0], Q[1][1], 0.8); } }
        if (mode === "a" && !st.ph && (st.ar > 0)){ ctx.save(); ctx.beginPath(); ctx.rect(Lb, Tb, (Rb - Lb) * st.ar, Bb - Tb); ctx.clip(); M.clip(ctx, Bp, function(){ D.raw(ctx, function(){ M.poly(ctx, [O, P(a1, a2), P(a1 + b1, a2 + b2), P(b1, b2)], dk ? "rgba(214,226,244,.25)" : "rgba(19,35,58,.16)", dk ? "#d6e2f4" : M.INK, 2); }); }); L2.line([O, P(a1, a2), P(a1 + b1, a2 + b2), P(b1, b2), O], 0.8); ctx.restore(); }
        else if (mode === "a" && st.ph <= 2 && st.ph){ f = st.ph - 1; pg(c1 - f * y * b1, c2 - f * y * b2, b1, b2, CU, dk ? 0.34 : 0.24); if (f > 0.98) traits(x, a1, a2, b1, b2, CU); M.dotline(ctx, Bp.X(c1), Bp.Y(c2), Bp.X(x * a1), Bp.Y(x * a2), CC, 1.8); }
        else if (mode === "a" && st.ph){ f = st.ph - 2.0001; pg(a1, a2, c1 - f * x * a1, c2 - f * x * a2, CV, dk ? 0.34 : 0.24); if (f > 0.98) traits(y, b1, b2, a1, a2, CV); M.dotline(ctx, Bp.X(c1), Bp.Y(c2), Bp.X(y * b1), Bp.Y(y * b2), CC, 1.8); }
        /* chemin : x fois u, puis y fois v, bout à bout */
        function pas(x, p, q, ox, oy, u, col){ var s = x < 0 ? -1 : 1, m = Math.abs(x), h = Math.max(1, Math.ceil(m / 12)), e = m * u, i, a, b; for (i = 0; i < e - 1e-6; i += h){ a = P(ox + s * i * p, oy + s * i * q); n = Math.min(i + h, e); b = P(ox + s * n * p, oy + s * n * q); M.clip(ctx, Bp, function(){ D.arrow(ctx, a[0], a[1], b[0], b[1], col, 5.5, 14); }); L2.seg(a[0], a[1], b[0], b[1], 1.4); } }
        var lib = mode === "c" && !nul, bout = [];
        M.clip(ctx, Bp, function(){ if (st.so > 2) M.vec(ctx, O[0], O[1], O[0] + (Bp.X(c1) - O[0]) * (st.so - 2), O[1] + (Bp.Y(c2) - O[1]) * (st.so - 2), CC, 4, 13, 0); });
        if (st.so > 0){ var s1 = Math.min(1, st.so); M.clip(ctx, Bp, function(){ M.vec(ctx, O[0], O[1], O[0] + (Bp.X(a1) - O[0]) * s1, O[1] + (Bp.Y(a2) - O[1]) * s1, CU, 5, 14, 0); }); } if (st.so > 1){ var s2 = Math.min(1, st.so - 1); M.clip(ctx, Bp, function(){ M.vec(ctx, O[0], O[1], O[0] + (Bp.X(b1) - O[0]) * s2, O[1] + (Bp.Y(b2) - O[1]) * s2, CV, 5, 14, 0); }); }
        [[a1, a2], [b1, b2], [c1, c2]].forEach(function(q){ L2.seg(O[0], O[1], Bp.X(q[0]), Bp.Y(q[1])); });
        if (lib && st.ch > 0){ ctx.save(); ctx.globalAlpha *= 0.62; pas(x, a1, a2, 0, 0, Math.min(1, st.ch), CU); if (st.ch > 1) pas(y, b1, b2, x * a1, x * a2, st.ch - 1, CV); ctx.restore(); }
        [["u", CU, a1, a2, 1], ["v", CV, b1, b2, 2], ["c", CC, c1, c2, 3]].forEach(function(q){ if (st.so < q[4]) return; G[q[0]] = P(q[2], q[3]); if (!demo.on && M.dans(Bp, G[q[0]][0], G[q[0]][1])) M.dot(ctx, G[q[0]][0], G[q[0]][1], q[1], 6); L2.disc(G[q[0]][0], G[q[0]][1], 8); });
        [["u", CU, a1, a2], ["v", CV, b1, b2], ["c", CC, c1, c2]].forEach(function(q){ if (G[q[0]] && (q[2] || q[3])) L2.put(ctx, q[0], q[0], G[q[0]][0], G[q[0]][1], {s:20, c:q[1], g:Math.atan2(q[3], q[2]) + (q[0] === "u" ? -0.9 : q[0] === "v" ? 0.5 : 0), r:9}); });
        if (lib && st.ch >= 0.99 && Math.abs(x) > 0.01) L2.put(ctx, "xu", (ex ? "" : "≈ ") + d2(x) + "u", Bp.X(x * a1), Bp.Y(x * a2), {s:18, c:CU, g:Math.atan2(a2, a1) - 0.7, r:9}); if (lib && st.ch >= 1.99 && Math.abs(y) > 0.01) L2.put(ctx, "yv", (ey ? "" : "≈ ") + d2(y) + "v", Bp.X(x * a1 + y * b1 / 2), Bp.Y(x * a2 + y * b2 / 2), {s:18, c:CV, g:Math.atan2(b2, b1) - PI / 2, r:9});
        ctx.restore(); } }
      /* ---- bandeau des calculs ---- */
      var yh = H - 10 - hb, vu = st.vu; if (hb > 40){ D.card(ctx, 10, yh, W - 20, hb); var ym = yh + hb / 2, colq = function(p, q, cc){ return {m:[[M.n(p, 1)], [M.n(q, 1)]], c:cc}; };
        var ind = xd1 ? "y indéterminé" : yd ? "x indéterminé" : "indéterminé";
        if (vu === 1 && demo.on){ /* les trois colonnes arrivent une par une, en même temps que leurs flèches */ var PR = [[{t:"x", c:CU}, " · ", colq(a1, a2, CU)], [" + ", {t:"y", c:CV}, " · ", colq(b1, b2, CV)], [" = ", colq(c1, c2, CC)]], sz = 19.5, LR; do { sz -= 0.5; LR = PR.map(function(q){ return M.lay(ctx, q, sz); }); } while (sz > 12.5 && LR[0].w + LR[1].w + LR[2].w > W - 46); var xq = W / 2 - (LR[0].w + LR[1].w + LR[2].w) / 2; LR.forEach(function(q, j){ var al = D.clamp((st.so - j) * 3, 0, 1); if (al > 0.02){ ctx.save(); ctx.globalAlpha *= al; q.f(xq, ym, D.INK); ctx.restore(); } xq += q.w; }); }
        else if (vu === 2.5) M.F(ctx, ["D = ", {t:"a₁", c:CU}, {t:"b₂", c:CV}, " − ", {t:"a₂", c:CU}, {t:"b₁", c:CV}], W / 2, ym, 20, {mw:W - 46});
        else if (mode === "c" && vu){ var fini = vu >= 2 && !nul, kx = fini ? (ex ? "" : "≈ ") + M.par(x, 2) : "x", ky = fini ? (ey ? "" : "≈ ") + M.par(y, 2) : "y"; M.FA(ctx, nul && vu > 1 ? [[{t:"x", c:CU}, " · ", colq(a1, a2, CU), " + ", {t:"y", c:CV}, " · ", colq(b1, b2, CV), " = ", colq(c1, c2, CC), {t:"   " + (inc ? "impossible" : ind), c:inc ? M.RD : M.GR}], [{t:"x·u + y·v = c : " + (inc ? "impossible" : ind), c:inc ? M.RD : M.GR}]] : [[{t:kx, c:CU}, " · ", colq(a1, a2, CU), " + ", {t:ky, c:CV}, " · ", colq(b1, b2, CV), " = ", colq(c1, c2, CC)]], W / 2, ym, 19, {mw:W - 46}); }
        else if (mode === "a" && vu){ var cw = (W - 40) / 3, mv = demo.on && st.mv, cel = function(j, col, h1, l2){ var xx = 20 + cw * j; M.bande(ctx, xx + 2, yh + 6, cw - 4, hb - 12, col, dk ? 0.2 : 0.1); M.txt(ctx, h1, xx + cw / 2, yh + 18, 14, cw - 14, {c:D.INK, w:700}); M.FA(ctx, l2, xx + cw / 2, yh + 42, 18, {mw:cw - 12, c:col}); }, long = [[" (c ; v) = ", Dx], [" (u ; c) = ", Dy]].some(function(q, j){ return vu >= 4 + j && D.tw(ctx, AI + q[0] + d2(q[1]), 12.5, 700) > cw - 14; }), /* les valeurs : dans toutes les cases ou dans aucune */ lib2 = function(n, v){ return (mv || long ? [] : [AI + " " + n + " = " + d2(v)]).concat(neg ? [AI + " " + n, "signée " + n] : [AI + " " + n]); },
            /* une seule écriture pendant le mouvement, sans fraction */
            val2 = function(n, v, Dn, e, det, dv){ return nul ? det ? [[n + (M.ex(dv, 2) ? " = " : " ≈ ") + d2(dv)]] : [[n + " : ", {t:inc ? "impossible" : "indéterminé", c:inc ? M.RD : M.GR}], [{t:inc ? "impossible" : "indéterminé", c:inc ? M.RD : M.GR}]] : mv ? [[n + " ≈ " + M.nf(v, 1)]] : [[n + " = ", {n:[d2(Dn)], d:[d2(De)]}, (e ? " = " : " ≈ ") + d2(v)], [n + (e ? " = " : " ≈ ") + d2(v)]]; };
          if (vu >= 3) cel(0, M.INK, neg ? [AI + " (u ; v)", "signée (u ; v)"] : ["aire (u ; v)"], [["D = " + (mv && !nul ? M.nf(De, 1) : d2(De))]]); if (vu >= 4) cel(1, CU, lib2("(c ; v)", Dx), val2("x", x, Dx, ex, xd1, xs)); if (vu >= 5) cel(2, CV, lib2("(u ; c)", Dy), val2("y", y, Dy, ey, yd, ys1)); } }
      function rf(v, det, dv){ if (nul && !det) return inc ? "impossible" : "indéterminé"; if (nul) v = dv; return (M.ex(v, 3) ? "" : "≈ ") + M.n(v, 3); }
      function vo(ok, t){ return ok || !demo.on ? t : "?"; } var su = st.pt > 0; ro.set(0, vo(demo.t >= 12.3, d2(De))); ro.set(1, vo(demo.t >= 16.2, d2(Dx))); ro.set(2, vo(demo.t >= 19.6, d2(Dy))); ro.set(3, vo(su, rf(x, xd1, xs))); ro.set(4, vo(su, rf(y, yd, ys1))); ro.set(5, !su ? "?" : !nul ? "une seule" : inc ? "aucune" : "une infinité");
      note(z1 && z2 ? "Tous les coefficients sont nuls : u = v = 0, donc x·u + y·v = 0 pour tous x et y. " + (inc ? "Comme c ≠ 0, on ne l'atteint jamais." : "Comme c = 0, tous les couples (x ; y) conviennent.") : yd || xd1 ? "D = 0 parce que la colonne " + (yd ? "u" : "v") + " est nulle : " + (yd ? "x n'intervient pas, seul y est fixé." : "y n'intervient pas, seul x est fixé.") : !nul ? (De < 0 ? "D < 0 : le plan est retourné, l'aire est comptée négativement. " : "") + "Quand c glisse parallèlement à v, le parallélogramme (c ; v) garde sa base et sa hauteur, donc son aire. Il devient (x·u ; v), dont l'aire signée vaut x·D : voilà pourquoi x = D<sub>x</sub>/D." : inc ? "D = 0 : u et v sont sur une même droite passant par l'origine. Leurs combinaisons y restent, et c n'y est pas." : "D = 0, D<sub>x</sub> = 0 et D<sub>y</sub> = 0 : c est sur la même droite que u et v, on l'atteint d'une infinité de façons.", nul ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.ta > 0) st.ta += dt; paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 2. élimination de Gauss (refonte vague 7, 28/12/2026) : chaque opération sur les lignes se voit sur la matrice et sur les droites ou les plans, qui pivotent autour des mêmes solutions ---------- */
SFA.sim({
  id:"um-c08-gauss-pas-a-pas", ch:"c08", titre:"L'élimination de Gauss pas à pas", tag:"Systèmes linéaires",
  resume:"À chaque opération sur les lignes, une droite (ou un plan) pivote sans quitter la solution commune, jusqu'à être parallèle aux axes : la solution se lit alors directement.",
  but:"Choisis un système et avance pas à pas. À gauche, la matrice augmentée, avec le pivot encadré ; à droite, les équations ; en dessous, les droites (2 inconnues) ou les plans (3 inconnues, à faire tourner à la souris). Compare une solution unique, aucune solution et une infinité de solutions.",
  aRetenir:"Trois opérations ne changent pas l'ensemble des solutions : échanger deux lignes, multiplier une ligne par un réel non nul, ajouter à une ligne un multiple d'une autre. Le rang est le nombre de pivots. Système compatible et rang égal au nombre d'inconnues : une seule solution.",
  piege:"Une ligne 0 = c avec c ≠ 0 annonce un système impossible. Une ligne 0 = 0 n'est pas une erreur : elle n'apporte rien. S'il n'y a aucune ligne impossible et qu'il reste moins de pivots que d'inconnues, il y a une infinité de solutions.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, drag:null, i:0, q:1, az:0.62, el:0.42, cible:null, vu:null, av:null, fin:0, tr:[0, 0], ent:[1, 1, 1]}, G = {}, tick = M.clock(), LB = M.placer(), CL = [M.BL, M.RD, M.GR], NX = ["x", "y", "z"], graine = 5;
    /* fractions exactes [numérateur, dénominateur] */
    function pg(a, b){ a = Math.abs(a); b = Math.abs(b); while (b){ var t = a % b; a = b; b = t; } return a || 1; } function fr(n, d){ if (d < 0){ n = -n; d = -d; } var g = pg(n, d); return [n / g, d / g]; } function moins(a, b){ return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); } function fois(a, b){ return fr(a[0] * b[0], a[1] * b[1]); } function div(a, b){ return fr(a[0] * b[1], a[1] * b[0]); }
    function fs(a){ return (a[0] < 0 ? "−" : "") + Math.abs(a[0]) + (a[1] === 1 ? "" : "/" + a[1]); } function vf(a){ return a[0] / a[1]; } function cp(A){ return A.map(function(r){ return r.slice(); }); }
    var SY = {
      a2:{o:"2 inconnues : une solution", m:[[1, 2, 8], [3, -1, 3]], b:[-2.6, 7.6, -0.6, 5.6]}, n2:{o:"2 inconnues : aucune solution", m:[[1, 2, 8], [2, 4, 4]], b:[-2.6, 7.6, -0.9, 5.3]}, i2:{o:"2 inconnues : une infinité", m:[[1, 2, 8], [2, 4, 16]], b:[-2.6, 7.6, -0.6, 5.6]},
      a3:{o:"3 inconnues : une solution", m:[[1, 1, 1, 6], [1, 2, 1, 8], [1, 1, 2, 9]]}, f3:{o:"3 inconnues : avec des fractions", m:[[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]]}, e3:{o:"3 inconnues : pivot nul, on échange", m:[[0, 2, 1, 7], [1, 1, -1, 0], [2, -1, 1, 3]]},
      i3:{o:"3 inconnues : une infinité", m:[[1, 1, 1, 3], [1, -1, 1, 1], [2, 0, 2, 4]], ce:[1, 1, 1]}, n3:{o:"3 inconnues : aucune solution", m:[[1, 1, 1, 3], [1, -1, 1, 1], [2, 0, 2, 5]], ce:[1, 1, 1]}, l3:{o:"mélange de trois solutions (labo)", m:[[1, 1, 1, 10], [2, 1, 4, 19], [0, 2, 3, 16]]}, r3:{o:"3 inconnues : au hasard", m:null}
    };
    var ss = k.select("Système", Object.keys(SY).map(function(q){ return [q, SY[q].o]; }), "a2", function(v){ stop(); if (v === "r3") hasard(); charge(v); });
    k.button("Étape suivante ▶", function(){ stop(); if (st.q < 1) st.q = 1; else if (st.i < E.pas.length - 1){ st.i++; st.q = 0; } }, true); k.button("◀ Étape précédente", function(){ stop(); if (st.i > 0) st.i--; st.q = 1; });
    k.button("Tout dérouler", function(){ stop(); if (st.i >= E.pas.length - 1){ st.i = 0; } st.q = 1; st.auto = 0.01; }); k.button("Recommencer", function(){ stop(); st.i = 0; st.q = 1; }); k.button("Système au hasard", function(){ stop(); ss.set("r3"); hasard(); charge("r3"); });
    var demo = M.demo(k, [{d:31.6, f:acte}], function(){ st.auto = 0; });
    var ro = k.readouts(["Étape", "Pivots trouvés", "Solution"]), note = M.note(k), E;
    function stop(){ st.auto = 0; st.tr = [1, 1]; st.ent = [1, 1, 1]; if (demo.on){ demo.stop(); st.hd = null; } }
    function hasard(){ var s = graine++ * 7919, R = function(a, b){ s = (s * 1103515245 + 12345) % 2147483648; return a + Math.floor(s / 2147483648 * (b - a + 1)); }, A, d, x, g = 0; do { A = [0, 1, 2].map(function(){ return [R(-2, 3), R(-2, 3), R(-2, 3)]; }); d = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); } while ((d === 0 || Math.abs(d) > 7) && ++g < 500); x = [R(0, 4), R(0, 4), R(0, 4)]; if (!d) A = [[1, 1, 0], [0, 1, 1], [1, 0, 1]]; SY.r3.m = A.map(function(r){ return r.concat([r[0] * x[0] + r[1] * x[1] + r[2] * x[2]]); }); }
    /* toutes les étapes : descente (forme échelonnée), lecture du rang, puis remontée ; t = type, i = ligne changée, p = ligne du pivot */
    function resout(m){ var A = m.map(function(r){ return r.map(function(v){ return [v, 1]; }); }), n = A.length, nc = A[0].length - 1, pas = [{A:cp(A), t:"d", piv:[]}], piv = [], r = 0, j, i, tmp, f;
      function L(q){ return "L_{" + (q + 1) + "}"; } function ajoute(o){ o.A = cp(A); o.piv = piv.slice(); pas.push(o); }
      function nul(q){ return A[q].slice(0, nc).every(function(z){ return z[0] === 0; }); }
      function elim(q, p, j){ var f = div(A[q][j], A[p][j]); if (f[0] === 0) return; var av = A[q].slice(); A[q] = A[q].map(function(z, w){ return moins(z, fois(f, A[p][w])); }); var g = Math.abs(f[0]) + (f[1] === 1 ? "" : "/" + f[1]); ajoute({t:"e", i:q, p:p, j:j, f:f, av:av, op:L(q) + " ← " + L(q) + (f[0] < 0 ? " + " : " − ") + (g === "1" ? "" : (f[1] === 1 ? g : "(" + g + ")") + "·") + L(p)}); }
      function norme(p, j){ var v = A[p][j]; if (v[0] === v[1]) return; var av = A[p].slice(); A[p] = A[p].map(function(z){ return div(z, v); }); ajoute({t:"n", i:p, p:p, j:j, av:av, v:v, op:L(p) + " ← " + L(p) + " ÷ " + (v[0] < 0 || v[1] !== 1 ? "(" + fs(v) + ")" : fs(v))}); }
      for (j = 0; j < nc && r < n; j++){ for (i = r; i < n && A[i][j][0] === 0; i++); if (i === n) continue; piv.push([r, j]); if (i !== r){ tmp = A[i]; A[i] = A[r]; A[r] = tmp; ajoute({t:"s", i:r, p:i, j:j, op:L(r) + " ↔ " + L(i)}); } for (i = r + 1; i < n; i++) elim(i, r, j); r++; }
      var bad = -1; for (i = 0; i < n; i++) if (nul(i) && A[i][nc][0] !== 0) bad = i;
      if (bad < 0) for (f = piv.length - 1; f >= 0; f--){ norme(piv[f][0], piv[f][1]); for (i = piv[f][0] - 1; i >= 0; i--) elim(i, piv[f][0], piv[f][1]); }
      var R = {pas:pas, n:n, nc:nc, rang:piv.length, bad:bad, A:A, sol:null}; if (bad < 0 && piv.length === nc) R.sol = piv.map(function(q){ return A[q[0]][nc]; });
      R.txt = R.sol ? R.sol.map(function(v, q){ return NX[q] + " = " + fs(v); }) : null; if (bad < 0 && !R.sol){ var lib = [], P = piv.map(function(q){ return q[1]; }), tn = ["t", "s"]; for (j = 0; j < nc; j++) if (P.indexOf(j) < 0) lib.push(j); R.txt = []; for (j = 0; j < nc; j++){ i = P.indexOf(j); if (i < 0){ R.txt.push(NX[j] + " = " + tn[lib.indexOf(j)]); continue; } var s0 = A[i][nc], s = s0[0] === 0 ? "" : fs(s0); lib.forEach(function(l, w){ var v = A[i][l]; if (v[0] === 0) return; var g = Math.abs(v[0]) + (v[1] === 1 ? "" : "/" + v[1]), sg = v[0] > 0 ? "−" : "+"; s += s ? " " + sg + " " : sg === "−" ? "−" : ""; s += (g === "1" ? "" : g) + tn[w]; }); R.txt.push(NX[j] + " = " + (s || "0")); } } return R; }
    function charge(v){ E = resout(SY[v].m); st.cle = v; st.i = 0; st.q = 1; st.vu = null; if (E.nc === 3){ var q = E.sol ? E.sol.map(vf) : SY[v].ce || [1, 1, 1]; st.ct = q; } }
    charge("a2"); SY.r3.m = SY.l3.m;
    function pose(v, i, q){ if (st.cle !== v){ ss.set(v); charge(v); } st.i = Math.min(i, E.pas.length - 1); st.q = q; }
    /* démo : deux droites, trois plans, puis un système sans solution ; L : durée de chaque opération, le geste finit 0,9 s avant la suivante */
    function suite(t, v, L){ for (var i = 0; i < L.length && t >= L[i]; i++) t -= L[i]; if (i === L.length) pose(v, i, 1); else pose(v, i + 1, M.u(t, 0.25, L[i] - 0.9)); return st.i === E.pas.length - 1 && st.q >= 1; }
    function acte(t){ st.hd = null; st.tr = [M.e(t, 0.05, 0.9), M.e(t, 0.7, 1.7)]; st.ent = [1, 1, 1]; st.az = 0.62;
      if (t < 1.9){ pose("a2", 0, 1); st.hd = [["Que valent x et y ?"], ["on simplifie les lignes, la solution ne change pas", "on simplifie, la solution reste"]]; }
      else if (t < 10.9){ if (suite(t - 1.9, "a2", [2.6, 1.8, 2.6])) st.hd = [["x = ", {t:"2", c:CL[0]}, ", y = ", {t:"3", c:CL[1]}], ["droites parallèles aux axes : on lit la solution", "on lit la solution sur les axes"]]; }
      else if (t < 13.9){ pose("a3", 0, 1); st.ent = [M.e(t, 11, 11.7), M.e(t, 11.7, 12.4), M.e(t, 12.4, 13.1)]; st.az = D.lerp(1.0, 0.62, M.e(t, 10.9, 13.6)); st.hd = [["Et avec trois plans ?"], ["une équation à trois inconnues est un plan"]]; }
      else if (t < 26.6){ if (suite(t - 13.9, "a3", [2.8, 2.8, 2.8, 2.8])){ st.az = D.lerp(0.62, 0.9, M.e(t, 24.3, 26.6)); st.hd = [["x = ", {t:"1", c:CL[0]}, ", y = ", {t:"2", c:CL[1]}, ", z = ", {t:"3", c:CL[2]}], ["chaque plan coupe un seul axe : on lit la solution", "on lit la solution sur les axes"]]; } }
      else if (t < 27.9){ pose("n2", 0, 1); st.hd = [["Un autre système"], ["même méthode : un zéro sous le pivot"]]; }
      else if (suite(t - 27.9, "n2", [2.2])) st.hd = [["0 = −12 : ", {t:"aucune solution", c:M.RD}], ["une ligne impossible : le système est incompatible", "ligne impossible : système incompatible"]]; }
    c.ptr(function(t, p){ var b = G.sc; if (!b) return; var hit = E.nc === 3 && M.inBox(p, b); if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = p; } if (t === "up") st.drag = null; if (t === "drag" && st.drag){ st.az -= (p.x - st.drag.x) * 0.01; st.el = D.clamp(st.el + (p.y - st.drag.y) * 0.01, -1.4, 1.4); st.drag = p; k.redraw(); } });
    function eqn(r){ var n = r.length - 1; return M.lin(r.slice(0, n).map(fs), NX, fs(r[n])); }
    function render(ctx, W){
      var ps = E.pas[st.i], pr = E.pas[Math.max(0, st.i - 1)], q = st.i ? st.q : 1, fin = st.i === E.pas.length - 1 && q >= 1, dk = D.dk(ctx), n = E.n, nc = E.nc, hd = st.hd, i, j, chg = st.i && q < 1, neuf = q >= 1, A = neuf ? ps.A : pr.A, qe = D.ease(D.clamp(q, 0, 1)), obj = nc === 2 ? "la droite " : "le plan ";
      if (!hd){
        if (!st.i) hd = [[nc === 2 ? "2 équations, 2 inconnues" : "3 équations, 3 inconnues"], ["la matrice augmentée contient tous les coefficients", "tout est dans la matrice augmentée"], {t:"départ", c:D.MUT}];
        else if (fin && E.bad >= 0) hd = [["0 = " + fs(E.A[E.bad][nc]) + " : ", {t:"aucune solution", c:M.RD}], ["une ligne impossible : le système est incompatible"]];
        else if (fin && E.sol) hd = [E.sol.reduce(function(a, v, w){ return a.concat([(w ? ", " : "") + NX[w] + " = ", {t:fs(v), c:CL[w]}]); }, []), [n + " pivots pour " + nc + " inconnues : une seule solution"], {t:"rang " + E.rang, c:M.GR}];
        else if (fin) hd = [[{t:"Une infinité", c:M.GR}, " de solutions"], [E.txt.join(" ; ") + ", t réel" + (nc - E.rang > 1 ? " et s réel" : "")], {t:"rang " + E.rang, c:M.GR}];
        else { var nl = q >= 1 && ps.t === "e" && ps.A[ps.i].slice(0, nc).every(function(z){ return z[0] === 0; }), sm = ps.t === "s" ? ["pivot nul : on échange deux lignes, rien ne bouge", "pivot nul : on échange deux lignes"] : ps.t === "n" ? ["même " + (nc === 2 ? "droite" : "plan") + ", équation plus simple : le pivot vaut 1", "même " + (nc === 2 ? "droite" : "plan") + ", équation plus simple"] : nl ? [ps.A[ps.i][nc][0] === 0 ? "la ligne " + (ps.i + 1) + " s’efface : elle répétait les autres" : "la ligne " + (ps.i + 1) + " devient impossible"] : q < 1 && ps.A[ps.i].slice(0, nc).every(function(z){ return z[0] === 0; }) ? ["on met un zéro sous le pivot"] : [obj + (ps.i + 1) + " pivote autour " + (nc === 2 ? "du point commun" : "d’une droite commune"), obj + (ps.i + 1) + " pivote"]; hd = [[ps.op], sm, {t:"étape " + st.i + "/" + (E.pas.length - 1), c:D.MUT}]; } }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- matrice augmentée, pivot encadré, équations ---- */
      var rh = n === 2 ? 38 : 33, hm = n * rh + 70, xm = 24; D.card(ctx, 10, y0, W - 20, hm); var mw = nc === 2 ? Math.min(210, W * 0.44) : Math.min(240, W * 0.53), xc = xm + 38, cl = Math.max(46, (mw - 40) / (nc + 1)), cw = (mw - 48 - cl) / nc, X = function(w){ return w < nc ? xc + cw * (w + 0.5) : xc + cw * nc + 10 + cl / 2; }, sb = xc + cw * nc + 5, yT = y0 + 26, ex = xc + cw * nc + 10 + cl + 16;
      for (j = 0; j < nc; j++) D.T(ctx, NX[j], X(j), y0 + 14, {s:14, w:800, c:D.MUT}); D.T(ctx, "=", sb, y0 + 14, {s:14, w:800, c:D.MUT}); if (W >= 420) D.T(ctx, "équations", ex, y0 + 14, {s:13.5, w:700, c:D.MUT, a:"left"});
      for (i = 0; i < n; i++){ var y = yT + rh * (i + 0.5), ch = st.i && (ps.i === i || ps.t === "s" && ps.p === i), al = ch && q < 1 ? 0.55 : 1; M.bande(ctx, xm - 6, y - rh / 2 + 2, W - 36, rh - 4, ch ? CL[i] : null, ch ? (dk ? 0.24 : 0.13) : null); D.T(ctx, "L_{" + (i + 1) + "}", xm + 4, y, {s:16, w:800, c:CL[i], a:"left"});
        var nz = A[i].slice(0, nc).every(function(z){ return z[0] === 0; }); ctx.save(); ctx.globalAlpha *= al; for (j = 0; j <= nc; j++){ var s = fs(A[i][j]), z0 = A[i][j][0] === 0; M.txt(ctx, [s], X(j), y, 18, (j === nc ? cl : cw) - (nc > 2 && j < nc ? 10 : 7), {c:nz ? (A[i][nc][0] === 0 ? D.MUT : M.RD) : z0 && j < nc ? D.MUT : D.INK}); }
        M.txt(ctx, [eqn(A[i])], ex, y, W < 420 ? 15 : 17, W - 22 - ex, {a:"left", c:nz && A[i][nc][0] !== 0 ? M.RD : nz ? D.MUT : CL[i]}); ctx.restore(); }
      var yB = yT + rh * n, x0 = xc - 3, x1 = X(nc) + cl / 2 + 2; D.line(ctx, [[x0 + 5, yT + 1], [x0, yT + 1], [x0, yB - 1], [x0 + 5, yB - 1]], D.INK, 2); D.line(ctx, [[x1 - 5, yT + 1], [x1, yT + 1], [x1, yB - 1], [x1 - 5, yB - 1]], D.INK, 2); D.line(ctx, [[sb, yT + 3], [sb, yB - 3]], D.MUT, 1.3, [4, 4]);
      (ps.piv || []).forEach(function(z, w){ var cur = st.i && !fin && ps.t !== "d" && ps.j === z[1] && ps.p === z[0] || (ps.t === "s" && w === ps.piv.length - 1), px = X(z[1]), py = yT + rh * (z[0] + 0.5), bw = D.clamp(D.tw(ctx, fs(A[z[0]][z[1]]), 18, 800) + 12, 30, Math.max(cw - 2, 30)); ctx.save(); ctx.strokeStyle = cur ? M.AM : D.MUT; ctx.globalAlpha *= cur ? 1 : 0.55; ctx.lineWidth = cur ? 2.8 : 1.6; D.rr(ctx, px - bw / 2, py - rh / 2 + 4, bw, rh - 8, 6); ctx.stroke(); ctx.restore(); });
      /* calcul écrit de la nouvelle ligne */
      var yo = yB + 22, li = function(r){ return "[" + r.slice(0, nc).map(fs).join("  ") + " | " + fs(r[nc]) + "]"; }, Lt;
      if (!st.i) Lt = [["but : des zéros sous les pivots, puis au-dessus", "but : des zéros autour des pivots"]]; else if (ps.t === "e"){ var g = fs(fr(Math.abs(ps.f[0]), ps.f[1])), sg = ps.f[0] < 0 ? " + " : " − "; Lt = [[li(ps.av), {t:sg + (g === "1" ? "" : (g.indexOf("/") > 0 ? "(" + g + ")" : g) + "·") + li(ps.A[ps.p]), c:CL[ps.p]}].concat(neuf ? [" = ", {t:li(ps.A[ps.i]), c:CL[ps.i]}] : [])]; } else if (ps.t === "n") Lt = [[li(ps.av) + " ÷ " + (ps.v[0] < 0 || ps.v[1] !== 1 ? "(" + fs(ps.v) + ")" : fs(ps.v))].concat(neuf ? [" = ", {t:li(ps.A[ps.i]), c:CL[ps.i]}] : [])]; else Lt = [["le pivot doit être non nul : on prend la ligne " + (ps.p + 1), "pivot nul : on prend la ligne " + (ps.p + 1)]];
      if (typeof Lt[0][0] === "string" && Lt[0].length === 2 && !st.i || ps.t === "s") M.txt(ctx, Lt[0], W / 2, yo, 15, W - 46, {c:D.MUT}); else { var qF = M.lay(ctx, Lt[0], 12.5).w > W - 44 ? (neuf ? ["nouvelle ligne : ", {t:li(ps.A[ps.i]), c:CL[ps.i]}] : ["on calcule la nouvelle ligne " + (ps.i + 1)]) : Lt[0]; M.F(ctx, qF, W / 2, yo, 16, {mw:W - 44}); }
      /* ---- droites ou plans ---- */
      var ys = y0 + hm + 8, hs = H - 10 - ys; D.card(ctx, 10, ys, W - 20, hs); G.sc = [10, ys, W - 10, ys + hs];
      /* objets en cours de mouvement : combinaison (1 − q)·ancienne + q·nouvelle ; toutes ces droites passent par la solution */
      function rang(i){ var B = ps.A[i].map(vf), P = pr.A[i].map(vf); if (!chg || ps.t === "n" || i !== ps.i) return ps.t === "s" && chg ? P : B; if (ps.t === "s") return P; return P.map(function(v, w){ return v + (B[w] - v) * qe; }); }
      var O = []; for (i = 0; i < n; i++) O.push(rang(i)); var sol = E.sol ? E.sol.map(vf) : null, swap = ps.t === "s" && chg && !neuf; function coul(i){ return swap && i === ps.i ? CL[ps.p] : swap && i === ps.p ? CL[ps.i] : CL[i]; }
      if (ps.t === "s" && !chg) O = ps.A.map(function(r){ return r.map(vf); }); else if (ps.t === "s"){ O = pr.A.map(function(r){ return r.map(vf); }); }
      if (nc === 2){ var bx = SY[st.cle].b || [-3, 8, -1, 6], L = 42, R = W - 24, T = ys + 12, B = ys + hs - 26, u = Math.min((B - T) / (bx[3] - bx[2]), (R - L) / Math.min(bx[1] - bx[0], 9)), a = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:(bx[0] + bx[1]) / 2, cy:(bx[2] + bx[3]) / 2, u:u, xl:"x", yl:"y", sans:fin && sol ? sol : null}); LB.start(a);
        if (st.i && ps.t === "e") { var Pv = pr.A[ps.i].map(vf), F = M.dte(a, Pv[0], Pv[1], Pv[2]); if (F) M.clip(ctx, a, function(){ ctx.save(); ctx.globalAlpha *= 0.3; D.line(ctx, F, CL[ps.i], 2.4, [7, 6]); ctx.restore(); }); }
        var conf = O.length === 2 && Math.abs(O[0][0] * O[1][1] - O[0][1] * O[1][0]) < 1e-9 && Math.abs(O[0][0] * O[1][2] - O[0][2] * O[1][0]) < 1e-9; O.forEach(function(o, i){ var F = M.dte(a, o[0], o[1], o[2]); if (!F || Math.abs(o[0]) + Math.abs(o[1]) < 1e-6) return; M.clip(ctx, a, function(){ ctx.save(); if (conf && i && chg) ctx.globalAlpha *= 1 - qe; var tq = st.tr[i], G2 = tq < 1 ? [F[0], [F[0][0] + (F[1][0] - F[0][0]) * tq, F[0][1] + (F[1][1] - F[0][1]) * tq]] : F; if (tq > 0) D.line(ctx, G2, coul(i), 4.5 + (chg && ps.t === "n" && ps.i === i ? 4 * Math.sin(Math.PI * q) : 0), conf && i ? [13, 13] : null); ctx.restore(); }); LB.seg(F[0][0], F[0][1], F[1][0], F[1][1], 1.5); });
        if (sol && st.tr[1] >= 1){ var sx = a.X(sol[0]), sy = a.Y(sol[1]); M.dot(ctx, sx, sy, D.INK, 8); LB.disc(sx, sy, 10); LB.put(ctx, "s", fin ? "(" + fs(E.sol[0]) + " ; " + fs(E.sol[1]) + ")" : "solution ?", sx, sy, {s:17, g:0.62, r:19});
          /* on lit x et y au bout des droites, sur les graduations */
          if (fin){ var t1 = fs(E.sol[0]), t2 = fs(E.sol[1]); M.pill(ctx, t1, D.clamp(sx, L + 14, R - 14), B + 10, CL[0], 14); M.pill(ctx, t2, Math.max(L - 5 - M.pillW(ctx, t2, 14) / 2, 14 + M.pillW(ctx, t2, 14) / 2), D.clamp(sy, T + 12, B - 12), CL[1], 14); } }
        if (fin && E.bad < 0 && !sol && E.rang === 1){ var bA = E.A[0].map(vf), n2 = bA[0] * bA[0] + bA[1] * bA[1], xm0 = (a.x0 + a.x1) / 2, tt = 2.6 * Math.sin(st.T * 0.9), pt0 = [xm0 + tt * -bA[1] / Math.sqrt(n2), 0]; if (Math.abs(bA[1]) > 1e-9){ pt0[1] = (bA[2] - bA[0] * pt0[0]) / bA[1]; } else { pt0 = [bA[2] / bA[0], (a.y0 + a.y1) / 2 + tt]; } M.dot(ctx, a.X(pt0[0]), a.Y(pt0[1]), M.GR, 8); LB.disc(a.X(pt0[0]), a.Y(pt0[1]), 10); LB.put(ctx, "inf", "(" + E.txt.map(function(z){ return z.slice(4); }).join(" ; ") + ")", a.X(pt0[0]), a.Y(pt0[1]), {s:17, c:M.GR, g:0.9, r:14}); }
        O.forEach(function(o, i){ if (st.tr[i] < 1) return; var F = M.dte(a, o[0], o[1], o[2]); if (!F || conf && i || Math.abs(o[0]) + Math.abs(o[1]) < 1e-6) return; var w = Math.abs(F[1][0] - F[0][0]) > Math.abs(F[1][1] - F[0][1]) ? (sol && Math.abs(a.ix(F[0][0] + (F[1][0] - F[0][0]) * 0.86) - sol[0]) < 1 ? 0.14 : 0.86) : 0.12; if (F[1][1] > F[0][1] && Math.abs(F[1][0] - F[0][0]) <= Math.abs(F[1][1] - F[0][1])) w = 0.12; LB.put(ctx, "L" + i, "L_{" + ((swap ? (i === ps.i ? ps.p : i === ps.p ? ps.i : i) : i) + 1) + "}", F[0][0] + (F[1][0] - F[0][0]) * w, F[0][1] + (F[1][1] - F[0][1]) * w, {s:17, c:coul(i), g:Math.PI / 2, r:7}); }); }
      else { /* trois plans dans un cube centré sur la solution, vus en perspective parallèle ; chaque plan est découpé par les autres, les morceaux sont dessinés du fond vers l'avant */
        var h = 3, ct = st.ct, r = Math.min((hs - 36) / 2 / (h * 1.5), (W - 60) / 2 / (h * 1.5)), cx = W / 2, cy = ys + hs / 2 + 4, ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el);
        function pj(v){ var x = v[0] - ct[0], y = v[1] - ct[1], z = v[2] - ct[2], X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + X * r, cy - (z * ce + Y * se) * r, Y * ce - z * se]; }
        var lo = ct.map(function(v){ return v - h; }), hi = ct.map(function(v){ return v + h; }), CO = [], q1, q2, q3; for (q1 = 0; q1 < 8; q1++) CO.push([q1 & 1 ? hi[0] : lo[0], q1 & 2 ? hi[1] : lo[1], q1 & 4 ? hi[2] : lo[2]]);
        var AR = []; for (q1 = 0; q1 < 8; q1++) for (q2 = 0; q2 < 3; q2++) if (!(q1 & 1 << q2)) AR.push([q1, q1 | 1 << q2, q2]);
        var ar = D.rgba(dk ? "#8a97aa" : "#5f6b7a", 0.5); AR.forEach(function(e){ var a = pj(CO[e[0]]), b = pj(CO[e[1]]); D.line(ctx, [a, b], ar, 1.1); });
        function coupe(o){ var P = []; AR.forEach(function(e){ var a = CO[e[0]], b = CO[e[1]], fa = o[0] * a[0] + o[1] * a[1] + o[2] * a[2] - o[3], fb = o[0] * b[0] + o[1] * b[1] + o[2] * b[2] - o[3]; if (fa * fb > 0 || fa === fb) return; var t = fa / (fa - fb), p = [0, 1, 2].map(function(w){ return a[w] + (b[w] - a[w]) * t; }); if (P.every(function(z){ return Math.abs(z[0] - p[0]) + Math.abs(z[1] - p[1]) + Math.abs(z[2] - p[2]) > 1e-6; })) P.push(p); }); if (P.length < 3) return []; var m = [0, 1, 2].map(function(w){ return P.reduce(function(s, z){ return s + z[w]; }, 0) / P.length; }), N = Math.hypot(o[0], o[1], o[2]), nn = [o[0] / N, o[1] / N, o[2] / N], e1 = [P[0][0] - m[0], P[0][1] - m[1], P[0][2] - m[2]], l = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map(function(v){ return v / l; }); var e2 = [nn[1] * e1[2] - nn[2] * e1[1], nn[2] * e1[0] - nn[0] * e1[2], nn[0] * e1[1] - nn[1] * e1[0]]; function an(z){ var d = [z[0] - m[0], z[1] - m[1], z[2] - m[2]]; return Math.atan2(d[0] * e2[0] + d[1] * e2[1] + d[2] * e2[2], d[0] * e1[0] + d[1] * e1[1] + d[2] * e1[2]); } return P.sort(function(a, b){ return an(a) - an(b); }); }
        function tranche(P, o){ var a = [], b = [], F = P.map(function(z){ return o[0] * z[0] + o[1] * z[1] + o[2] * z[2] - o[3]; }), i; for (i = 0; i < P.length; i++){ var w = (i + 1) % P.length, fa = F[i], fb = F[w]; if (fa >= -1e-7) a.push(P[i]); if (fa <= 1e-7) b.push(P[i]); if (fa > 1e-7 && fb < -1e-7 || fa < -1e-7 && fb > 1e-7){ var t = fa / (fa - fb), p = [0, 1, 2].map(function(v){ return P[i][v] + (P[w][v] - P[i][v]) * t; }); a.push(p); b.push(p); } } return [a, b].filter(function(z){ return z.length > 2; }); }
        var MO = [], VV = O.map(function(o, i){ return Math.hypot(o[0], o[1], o[2]) > 1e-6 && st.ent[i] > 0.01; }), IR = [], gro = function(z, i){ var e = st.ent[i]; return e >= 1 ? z : [0, 1, 2].map(function(w){ return ct[w] + (z[w] - ct[w]) * e; }); }; O.forEach(function(o, i){ if (!VV[i]) return; var P = coupe(o), L = P.length ? [P] : []; O.forEach(function(p, w){ if (w === i || !VV[w]) return; var M2 = []; L.forEach(function(z){ M2 = M2.concat(tranche(z, p)); }); L = M2; }); var nm = Math.hypot(o[0], o[1], o[2]), lu = Math.abs((o[0] * 0.35 + o[1] * -0.45 + o[2] * 0.82) / nm), dbl = false; O.forEach(function(p, w){ if (w < i && VV[w] && Math.abs(Math.abs(o[0] * p[0] + o[1] * p[1] + o[2] * p[2]) / nm / Math.hypot(p[0], p[1], p[2]) - 1) < 1e-9 && Math.abs(o[3] / nm * Math.sign(o[0] * p[0] + o[1] * p[1] + o[2] * p[2]) - p[3] / Math.hypot(p[0], p[1], p[2])) < 1e-9) dbl = true; });
          var nuls = chg && ps.i === i && ps.A[i].slice(0, 3).every(function(z){ return z[0] === 0; }), al = nuls ? 1 - qe : 1; if (dbl) al *= 0.35; L.forEach(function(z){ var Q = z.map(function(p){ return pj(gro(p, i)); }); MO.push({Q:Q, d:Q.reduce(function(s, v){ return s + v[2]; }, 0) / Q.length + (dbl ? -0.01 : 0), c:coul(i), lu:lu, al:al}); }); if (P.length) IR.push([P.map(function(p){ return pj(gro(p, i)); }), coul(i), al, i]); });
        MO.sort(function(a, b){ return b.d - a.d; }); MO.forEach(function(m){ ctx.save(); ctx.globalAlpha *= m.al * (dk ? 0.62 : 0.6); var b = dk ? D.nhex(m.c) : m.c; D.raw(ctx, function(){ M.poly(ctx, m.Q, D.shade(b, dk ? -0.25 + 0.2 * m.lu : 0.62 - 0.42 * m.lu)); }); ctx.restore(); }); IR.forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[2]; M.poly(ctx, z[0], null, z[1], 2); ctx.restore(); });
        /* système impossible : le plan qui disparaît reste en pointillé, parallèle à l'autre */
        var anc = null; if (E.bad >= 0 && fin && ps.t === "e"){ anc = coupe(pr.A[ps.i].map(vf)).map(pj); if (anc.length){ M.poly(ctx, anc, D.rgba(dk ? D.nhex(CL[ps.i]) : CL[ps.i], 0.1), CL[ps.i], 2.4, [8, 6]); IR.push([anc, CL[ps.i], 1, ps.i, 1]); } else anc = null; }
        /* droites communes à deux plans */
        G.mz = null; LB.start({L:16, R:W - 16, T:ys + 6, B:ys + hs - 6}); IR.forEach(function(z){ LB.line(z[0].concat([z[0][0]]), 0.8); }); for (q1 = 0; q1 < n; q1++) for (q2 = q1 + 1; q2 < n; q2++){ if (!VV[q1] || !VV[q2] || st.ent[q1] < 1 || st.ent[q2] < 1) continue; var a1 = O[q1], b1 = O[q2], v = [a1[1] * b1[2] - a1[2] * b1[1], a1[2] * b1[0] - a1[0] * b1[2], a1[0] * b1[1] - a1[1] * b1[0]], v2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2]; if (v2 < 1e-9) continue; var p0 = [0, 1, 2].map(function(w){ var f = function(x){ return [x[1] * v[2] - x[2] * v[1], x[2] * v[0] - x[0] * v[2], x[0] * v[1] - x[1] * v[0]]; }; return (a1[3] * f(b1)[w] - b1[3] * f(a1)[w]) / v2; }), t0 = -1e9, t1 = 1e9; for (q3 = 0; q3 < 3; q3++){ if (Math.abs(v[q3]) < 1e-9){ if (p0[q3] < lo[q3] - 1e-9 || p0[q3] > hi[q3] + 1e-9) t1 = -1e9; continue; } var ta = (lo[q3] - p0[q3]) / v[q3], tb = (hi[q3] - p0[q3]) / v[q3]; t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb)); } if (t1 <= t0) continue; var e0 = pj([0, 1, 2].map(function(w){ return p0[w] + v[w] * t0; })), e1 = pj([0, 1, 2].map(function(w){ return p0[w] + v[w] * t1; })), com = E.bad < 0 && !sol; D.line(ctx, [e0, e1], com && (fin || VV.filter(Boolean).length > 1) ? D.INK : D.rgba(dk ? "#e8eef8" : "#13233a", 0.55), com ? 4 : 1.8, com ? null : [6, 4]); LB.seg(e0[0], e0[1], e1[0], e1[1]); if (com && fin && E.rang === 2){ var fz = 0.5 + 0.36 * Math.sin(st.T * 0.9), mz = [e0[0] + (e1[0] - e0[0]) * fz, e0[1] + (e1[1] - e0[1]) * fz]; G.mz = mz; } }
        /* axes gradués sur trois arêtes du cube */ var OC = [];
        AR.forEach(function(e){ var a = pj(CO[e[0]]), b = pj(CO[e[1]]); LB.seg(a[0], a[1], b[0], b[1], 0.4); });
        for (j = 0; j < 3; j++){ var best = null; AR.forEach(function(e){ if (e[2] !== j) return; var a = pj(CO[e[0]]), b = pj(CO[e[1]]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, s = j === 2 ? -mx : my + (j ? 0.01 * mx : 0); if (!best || s > best.s) best = {s:s, e:e, a:a, b:b}; }); var base = CO[best.e[0]], out = [(best.a[0] + best.b[0]) / 2 - cx, (best.a[1] + best.b[1]) / 2 - cy], ol = Math.hypot(out[0], out[1]) || 1; out = [out[0] / ol, out[1] / ol]; var ec = Math.hypot(best.b[0] - best.a[0], best.b[1] - best.a[1]) / (2 * h), ps2 = Math.max(1, Math.ceil(13 / Math.max(1, ec))); for (var g1 = Math.ceil(lo[j] + 0.4); g1 <= hi[j] - 0.4; g1++){ var pt = base.slice(); pt[j] = g1; var pp = pj(pt); OC.push([pp[0] + out[0] * 14, pp[1] + out[1] * 14]); var sel = fin && sol && Math.abs(sol[j] - g1) < 1e-9; D.line(ctx, [[pp[0], pp[1]], [pp[0] + out[0] * 5, pp[1] + out[1] * 5]], D.MUT, 1.3); if (!sel){ if ((g1 - ct[j]) % ps2 === 0 && !(fin && sol && Math.abs(sol[j] - g1) * ec < 21)) D.T(ctx, (g1 < 0 ? "−" : "") + Math.abs(g1), pp[0] + out[0] * 14, pp[1] + out[1] * 14, {s:13, w:600, c:D.MUT}); } else { D.raw(ctx, function(){ ctx.fillStyle = dk ? D.nhex(CL[j]) : CL[j]; ctx.beginPath(); ctx.arc(pp[0] + out[0] * 14, pp[1] + out[1] * 14, 10, 0, 7); ctx.fill(); }); D.T(ctx, (g1 < 0 ? "−" : "") + Math.abs(g1), pp[0] + out[0] * 14, pp[1] + out[1] * 14, {s:14, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); } }
          var en = [pj([0, 1, 2].map(function(w){ return w === j ? hi[j] : base[w]; }))][0]; var sn = Math.hypot(best.b[0] - best.a[0], best.b[1] - best.a[1]) || 1, up = CO[best.e[1]][j] > CO[best.e[0]][j] ? 1 : -1; OC.push([en[0] + out[0] * 16, en[1] + out[1] * 16]); D.T(ctx, NX[j], en[0] + out[0] * 14 + up * 8 * (best.b[0] - best.a[0]) / sn, en[1] + out[1] * 14 + up * 8 * (best.b[1] - best.a[1]) / sn, {s:16, w:800, c:CL[j]}); }
        if (G.mz){ M.dot(ctx, G.mz[0], G.mz[1], M.GR, 8); LB.disc(G.mz[0], G.mz[1], 10); LB.put(ctx, "inf3", "(" + E.txt.map(function(z){ return z.slice(4); }).join(" ; ") + ")", G.mz[0], G.mz[1], {s:15.5, c:M.GR, g:0.9, r:15, tag:1}); }
        /* une pastille par plan, posée au bord, du côté le plus libre */
        var PL = []; IR.forEach(function(z, k0){ if (st.ent[z[3]] < 0.98 || z[2] < 0.6) return; var cle = z[3] + (z[4] ? "a" : ""), mem = (st.pa = st.pa || {}), a0 = mem[cle], best = null, Q = z[0], N = Q.length;
          /* place sur le contour repérée par son angle : elle glisse le long du bord quand le plan pivote */
          function bord(an){ var dx = Math.cos(an), dy = Math.sin(an), t = -1; for (var w = 0; w < N; w++){ var p = Q[w], q = Q[(w + 1) % N], ex = q[0] - p[0], ey = q[1] - p[1], dt = dx * ey - dy * ex; if (Math.abs(dt) < 1e-9) continue; var t1 = ((p[0] - cx) * ey - (p[1] - cy) * ex) / dt, s1 = ((p[0] - cx) * dy - (p[1] - cy) * dx) / dt; if (t1 > 0 && s1 >= -1e-6 && s1 <= 1 + 1e-6) t = Math.max(t, t1); } return t < 0 ? null : [cx + dx * (t + 18), cy + dy * (t + 15), t]; }
          function note1(an){ var e = bord(an); if (!e) return -1e9; var X = e[0], Y = e[1], v = e[2] * 0.35; if (X < 34 || X > W - 34 || Y < ys + 16 || Y > ys + hs - 16) v -= 200; if (Y < ys + 46 && X > W - 150) v -= 200; PL.forEach(function(q){ var g = Math.hypot((q[0] - X) / 1.4, q[1] - Y); if (g < 30) v -= 9 * (30 - g); }); if (sol){ var pq = pj(sol), ax = W - 60 - pq[0], ay = ys + 38 - pq[1], tt = D.clamp(((X - pq[0]) * ax + (Y - pq[1]) * ay) / (ax * ax + ay * ay), 0, 1), gg = Math.hypot((X - pq[0] - tt * ax) / 1.3, Y - pq[1] - tt * ay); if (gg < 24) v -= 14 * (24 - gg); } OC.forEach(function(q){ var g = Math.hypot((q[0] - X) / 1.3, q[1] - Y); if (g < 27) v -= 9 * (27 - g); }); IR.forEach(function(o, k2){ if (k2 !== k0 && dans(o[0], X, Y)) v -= 25; }); return v; }
          /* le plan qui pivote perd sa pastille, elle revient à sa nouvelle place ; les autres ne bougent que si leur place devient mauvaise */
          for (var ia = 0; ia < 36; ia++){ var v1 = note1(ia * Math.PI / 18); if (!best || v1 > best[1]) best = [ia * Math.PI / 18, v1]; }
          if (!a0) a0 = mem[cle] = {a:best[0], al:1}; var bouge = chg && ps.t === "e" && z[3] === ps.i && !z[4], part = bouge || !chg && best[1] - note1(a0.a) > 30; a0.al = D.clamp(a0.al + (part ? -1 : 1) * (st.dt || 0.02) * 6, 0, 1); if (part && !bouge && a0.al <= 0) a0.a = best[0]; var m0 = bord(a0.a); if (!m0){ a0.a = best[0]; m0 = bord(a0.a); } if (!m0) return; PL.push(m0); if (a0.al < 0.05) return; ctx.save(); ctx.globalAlpha *= a0.al; var li2 = "L_{" + ((swap ? (z[3] === ps.i ? ps.p : z[3] === ps.p ? ps.i : z[3]) : z[3]) + 1) + "}"; D.tag(ctx, z[4] ? li2 + " avant" : li2, D.clamp(m0[0], 42, W - 42), m0[1], {s:14.5, c:z[1], stroke:z[1]}); ctx.restore(); });
        if (st.ent.some(function(e){ return e < 1; }) === false) { } else if (demo.on) st.pa = st.ent[0] < 0.98 ? {} : st.pa;
        function dans(P, X, Y){ var c = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > Y) !== (P[j][1] > Y) && X < (P[j][0] - P[i][0]) * (Y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
        /* la solution est nommée dans le coin libre, reliée à son point */
        if (sol && st.ent[2] >= 1){ var pS = pj(sol), tS = fin ? "(" + E.sol.map(fs).join(" ; ") + ")" : "solution ?", wS = D.tagW(ctx, tS, {s:16}); D.line(ctx, [[W - 26 - wS * 0.5, ys + 38], [pS[0], pS[1]]], D.INK, 1.6); M.dot(ctx, pS[0], pS[1], D.INK, 8); D.tag(ctx, tS, W - 24, ys + 25, {s:16, a:"right", stroke:D.INK}); }
      }
      ro.set(0, st.i + " / " + (E.pas.length - 1)); ro.set(1, String((ps.piv || []).length)); ro.set(2, fin ? (E.bad >= 0 ? "aucune" : E.txt.join(" ; ")) : "?");
      note(fin ? (E.bad >= 0 ? "Le membre de gauche est nul, celui de droite vaut " + fs(E.A[E.bad][nc]) + " : aucune valeur des inconnues ne convient." : E.sol ? "Rang " + E.rang + " = nombre d'inconnues. Vérifie en remplaçant dans les équations de départ." : "Rang " + E.rang + " < " + nc + " inconnues : il reste " + (nc - E.rang) + " paramètre" + (nc - E.rang > 1 ? "s" : "") + " libre" + (nc - E.rang > 1 ? "s" : "") + ".") : ps.t === "e" ? "Un point qui vérifie les deux anciennes lignes vérifie aussi la nouvelle, et inversement : l'ensemble des solutions ne change pas." : ps.t === "n" ? "Diviser une équation par un nombre non nul ne change pas " + (nc === 2 ? "la droite" : "le plan") + " qu'elle décrit." : ps.t === "s" ? "Échanger deux lignes, c'est écrire les mêmes équations dans un autre ordre." : "Avance pas à pas : à chaque étape, une seule ligne change.", fin && E.bad >= 0 ? "warn" : fin ? "ok" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (!demo.on){ if (st.q < 1) st.q = Math.min(1, st.q + dt / 1.3); if (st.auto > 0){ st.auto += dt; if (st.auto > 2.1 || st.i === 0){ if (st.i < E.pas.length - 1){ st.i++; st.q = 0; st.auto = 0.01; } else st.auto = 0; } } } paint(); }).play();
  }
});
})();

/* ---------- 3. déterminant et volume ---------- */
SFA.sim({
  id:"um-c08-determinant-volume", ch:"c08", titre:"Le déterminant 3 × 3 : un volume algébrique", tag:"Déterminant et inverse",
  resume:"Les trois colonnes de la matrice engendrent un parallélépipède ; |det| est son volume, le signe donne l'orientation.",
  but:"Modifie les colonnes u, v, w (et fais tourner la vue à la souris). Le volume du parallélépipède vaut |det [u v w]|. Passe en configuration « coplanaire » : le solide s'aplatit, det = 0 et la matrice n'est plus inversible. En échangeant deux colonnes, le signe change.",
  aRetenir:"det [u v w] = u·(v × w). |det| = volume ; det = 0 ⇔ colonnes coplanaires ⇔ matrice non inversible ⇔ le système Ax = b n'a pas de solution unique. Échanger deux colonnes change le signe.",
  piege:"det(A + B) ≠ det A + det B en général ; en revanche det(AB) = det A · det B et det(kA) = k³·det A pour une matrice 3 × 3.",
  build:function(k, S){
    /* scène 3D haute (le parallélépipède remplit le cadre), réglages regroupés : une colonne à la fois */
    var c = k.canvas(0, {ratio:0.8}), rBase = c.resize, V = U.View3(k, c, {range:3, az:0.85, el:0.48});
    c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 600 ? 1.12 : 0.78; rBase(); }; c.resize();
    var CC = {u:C.blue, v:C.violet, w:C.green}, val = {ux:2, uy:0, uz:0, vx:0.5, vy:2, vz:0, wx:0, wy:0.5, wz:2};
    var cam = {ox:0, oy:0, oz:0, range:3, init:false}, ui = {drag:false, mat:null}, anim = null;
    var colS = k.seg("Colonne de la matrice à régler", [["u", "u (1re)"], ["v", "v (2e)"], ["w", "w (3e)"]], "u", function(){ showCol(); });
    var sl = ["x", "y", "z"].map(function(a){ return k.slider(a, -3, 3, 0.5, 0, "", function(x){ anim = null; val[colS.value + a] = x; }); });
    /* s.ux… : même interface qu'un curseur ({value, set}) pour les poignées et les boutons */
    var s = {};
    Object.keys(val).forEach(function(q){ s[q] = {get value(){ return val[q]; }, set:function(x){ val[q] = Math.max(-3, Math.min(3, x)); showCol(); }}; });
    function showCol(){
      var col = colS.value;
      sl.forEach(function(o, i){ var a = ["x", "y", "z"][i]; o.set(val[col + a]); o.el.style.accentColor = CC[col]; o.el.parentNode.querySelector("label span").textContent = col + " : " + a; });
    }
    showCol();
    function sn(x){ return Math.round(x * 2) / 2; }
    [["u", C.blue], ["v", C.violet], ["w", C.green]].forEach(function(h){ V.handles.push({col:h[1], get:function(){ return [val[h[0] + "x"], val[h[0] + "y"], val[h[0] + "z"]]; }, set:function(x, y){ anim = null; if (colS.value !== h[0]) colS.set(h[0]); s[h[0] + "x"].set(sn(x)); s[h[0] + "y"].set(sn(y)); }}); });
    /* clic sur une colonne de la matrice dessinée : on la sélectionne */
    V.attach(function(t, pp){
      if (t !== "down" || !ui.mat) return false;
      var m = ui.mat; if (pp.y < m.y0 || pp.y > m.y1) return false;
      for (var i = 0; i < 3; i++) if (pp.x > m.xs[i] - m.cw / 2 && pp.x < m.xs[i] + m.cw / 2){ colS.set(["u", "v", "w"][i]); showCol(); k.redraw(); return true; }
      return false;
    });
    c.cv.addEventListener("pointerdown", function(){ ui.drag = true; if (rot.value){ rot.set(false); } });
    window.addEventListener("pointerup", function(){ ui.drag = false; });
    var rot = k.toggle("Rotation lente de la vue", true);
    var gd = k.toggle("Défi : volume exactement 6 (glisse les pointes)", false);
    k.button("Aplatir : w = u + v", function(){
      var to = [Math.max(-3, Math.min(3, val.ux + val.vx)), Math.max(-3, Math.min(3, val.uy + val.vy)), Math.max(-3, Math.min(3, val.uz + val.vz))];
      anim = {from:[val.wx, val.wy, val.wz], to:to, t:0}; colS.set("w"); showCol();
    }, true);
    k.button("Échanger u et v", function(){ anim = null; ["x", "y", "z"].forEach(function(a){ var t = val["u" + a]; val["u" + a] = val["v" + a]; val["v" + a] = t; }); showCol(); });
    k.button("Base canonique", function(){ anim = null; var m = {ux:2, uy:0, uz:0, vx:0, vy:2, vz:0, wx:0, wy:0, wz:2}; for (var q in m) val[q] = m[q]; showCol(); });
    var ro = k.readouts(["det [u v w]", "Volume |det|", "Orientation", "Matrice inversible ?"]); var nt = k.note("", "ok");
    function vecs(){ return [[val.ux, val.uy, val.uz], [val.vx, val.vy, val.vz], [val.wx, val.wy, val.wz]]; }
    /* cadrage : centre et rayon de la sphère qui contient le parallélépipède */
    function frame(){
      var q = vecs(), G = U.mul3(U.add3(U.add3(q[0], q[1]), q[2]), 0.5), R = 0;
      [0, 1].forEach(function(a){ [0, 1].forEach(function(b){ [0, 1].forEach(function(e){ var P = U.add3(U.add3(U.mul3(q[0], a), U.mul3(q[1], b)), U.mul3(q[2], e)); R = Math.max(R, U.norm3(U.sub3(P, G))); }); }); });
      return {G:G, range:Math.max(1.5, R * 1.18)};
    }
    function ease(t){ return t * t * (3 - 2 * t); }
    var lp = k.loop(function(dt){
      if (anim){ anim.t = Math.min(1, anim.t + dt / 1.6); var e = ease(anim.t); ["x", "y", "z"].forEach(function(a, i){ val["w" + a] = anim.from[i] + (anim.to[i] - anim.from[i]) * e; }); if (anim.t >= 1){ ["x", "y", "z"].forEach(function(a, i){ val["w" + a] = anim.to[i]; }); anim = null; } showCol(); }
      if (rot.value && !ui.drag) V.az += dt * 0.22;
      if (!ui.drag){ var f = frame(), a = Math.min(1, dt * 3); cam.ox += (f.G[0] - cam.ox) * a; cam.oy += (f.G[1] - cam.oy) * a; cam.oz += (f.G[2] - cam.oz) * a; cam.range += (f.range - cam.range) * a; }
      k.redraw();
    });
    lp.play();
    function shadeCol(rgb, b, a){ return "rgba(" + Math.round(rgb[0] * b) + "," + Math.round(rgb[1] * b) + "," + Math.round(rgb[2] * b) + "," + a + ")"; }
    k.draw(function(){
      if (!cam.init){ var f0 = frame(); cam.ox = f0.G[0]; cam.oy = f0.G[1]; cam.oz = f0.G[2]; cam.range = f0.range; cam.init = true; }
      V.ox = cam.ox; V.oy = cam.oy; V.oz = cam.oz; V.range = cam.range; V.yoff = c.H * 0.06;
      var ctx = c.ctx, W = c.W, H = c.H;
      c.clear(); V.fit();
      /* fond : léger dégradé, sol de l'espace */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#f7f9fc"); bg.addColorStop(1, "#e9eef6"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var q = vecs(), u = q[0], v = q[1], w = q[2], O = [0, 0, 0], d = U.dot3(u, U.cross3(v, w));
      var Lax = Math.max(3, Math.min(9, Math.ceil(Math.max.apply(null, [u, v, w, U.add3(U.add3(u, v), w)].map(function(p){ return Math.max(Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])); }))) + 1));
      V.axes(Lax, null, {step:1});
      var uv = U.add3(u, v), uw = U.add3(u, w), vw = U.add3(v, w), uvw = U.add3(uv, w);
      var corners = [O, u, v, w, uv, uw, vw, uvw];
      /* ombre portée sur le plan z = 0 (enveloppe convexe des sommets projetés) */
      var sh = corners.map(function(p){ return V.p(p[0], p[1], 0); });
      sh.sort(function(a, b){ return a.x - b.x || a.y - b.y; });
      function cr(o, a, b){ return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
      var lo = [], hi = [];
      sh.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
      sh.slice().reverse().forEach(function(p){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); });
      var hull = lo.slice(0, -1).concat(hi.slice(0, -1));
      if (hull.length > 2){ ctx.save(); ctx.fillStyle = "rgba(15,27,45,.09)"; ctx.beginPath(); hull.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
      var deg = Math.abs(d) < 1e-9, rgb = deg ? [138, 149, 163] : d > 0 ? [52, 98, 205] : [205, 58, 44], edge = deg ? "#6b7787" : d > 0 ? "rgba(30,63,143,.9)" : "rgba(180,35,24,.9)";
      var F = [[O, u, uv, v], [O, u, uw, w], [O, v, vw, w], [w, uw, uvw, vw], [v, uv, uvw, vw], [u, uv, uvw, uw]], Ld = [0.35, -0.45, 0.82];
      F.map(function(f){ var m = 0; f.forEach(function(p){ m += V.p(p[0], p[1], p[2]).d; }); var n = U.cross3(U.sub3(f[1], f[0]), U.sub3(f[3], f[0])), nn = U.norm3(n) || 1; return {f:f, d:m / 4, b:0.72 + 0.4 * Math.abs(U.dot3(n, Ld)) / nn}; }).sort(function(a, b){ return b.d - a.d; })
        .forEach(function(o){ V.poly(o.f, shadeCol(rgb, Math.min(1.15, o.b), deg ? 0.3 : 0.3), edge, 1.4); });
      V.arrow(O, u, C.blue, 3.4, "u"); V.arrow(O, v, C.violet, 3.4, "v"); V.arrow(O, w, C.green, 3.4, "w"); V.hand();
      V.dot(O, 4, C.ink);
      /* matrice [u v w] dessinée en haut à gauche : colonnes colorées, clic = choisir la colonne */
      var ph = W < 480, fs = ph ? 12.5 : 14.5, cw = ph ? 40 : 48, rh = ph ? 19 : 22, x0 = 14, y0 = 12, lab = "[u v w] =";
      ctx.save(); ctx.font = "800 " + fs + "px Mulish, system-ui, sans-serif";
      var lw = ctx.measureText(lab).width, pw = lw + 22 + cw * 3 + 16, phh = rh * 3 + 50;
      ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "#dfe4ec"; ctx.lineWidth = 1; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y0, pw, phh, 10); else ctx.rect(x0, y0, pw, phh); ctx.fill(); ctx.stroke();
      var mx = x0 + 10 + lw + 14, my = y0 + 10, xs = [];
      ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(lab, x0 + 10, my + rh * 1.5);
      ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(mx + 5, my); ctx.lineTo(mx, my); ctx.lineTo(mx, my + rh * 3); ctx.lineTo(mx + 5, my + rh * 3); ctx.moveTo(mx + cw * 3 - 5, my); ctx.lineTo(mx + cw * 3, my); ctx.lineTo(mx + cw * 3, my + rh * 3); ctx.lineTo(mx + cw * 3 - 5, my + rh * 3); ctx.stroke();
      ["u", "v", "w"].forEach(function(cn, i){
        var cx = mx + cw * (i + 0.5); xs.push(cx);
        if (colS.value === cn){ ctx.fillStyle = U.rgba(CC[cn], 0.12); ctx.fillRect(cx - cw / 2 + 3, my + 1, cw - 6, rh * 3 - 2); }
        ["x", "y", "z"].forEach(function(a, j){ ctx.fillStyle = CC[cn]; ctx.textAlign = "center"; ctx.fillText(fx(val[cn + a], 2), cx, my + rh * (j + 0.5)); });
      });
      ui.mat = {xs:xs, cw:cw, y0:my, y1:my + rh * 3};
      ctx.font = "800 " + (fs + 1) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "left"; ctx.fillStyle = deg ? "#B45309" : d > 0 ? C.blue : C.red;
      ctx.fillText("det = " + fx(d, 2) + (deg ? "  (aplati)" : ""), x0 + 10, y0 + phh - 16);
      ctx.restore();
      if (!ph) D_text("glisse pour tourner · pointes déplaçables", W - 12, H - 14);
      function D_text(t, x, y){ SFA.draw.text(c, t, x, y, {size:11, color:"#8a95a3", align:"right"}); }
      ro.set(0, fx(d, 3)); ro.set(1, fx(Math.abs(d), 3)); ro.set(2, deg ? "dégénéré" : d > 0 ? "directe (+)" : "indirecte (−)"); ro.set(3, deg ? "non (det = 0)" : "oui");
      if (gd.value){ var ok = Math.abs(Math.abs(d) - 6) < 0.26; nt.set(ok ? "Volume = " + fx(Math.abs(d), 2) + " ≈ 6 : réussi. Un même volume, une infinité de parallélépipèdes !" : "Volume = " + fx(Math.abs(d), 2) + ". Vise 6 : allonge un vecteur ou redresse-le vers la normale des deux autres.", ok ? "ok" : "warn"); return; }
      nt.set(deg ? "Les trois vecteurs sont dans un même plan : volume nul, det = 0. La matrice [u v w] n'est pas inversible." : "det = u·(v × w) = " + fx(d, 2) + " : le volume du parallélépipède est " + fx(Math.abs(d), 2) + (d < 0 ? " (orientation inversée, faces en rouge)." : "."), deg ? "warn" : "ok");
    });
  }
});

/* ---------- 4. produit de matrices ---------- */
var TR = {rot:["Rotation d'angle θ", "θ (°)", -180, 180, 1, 40], she:["Cisaillement horizontal", "k", -2, 2, 0.1, 1], str:["Étirement selon x", "k", -2, 3, 0.1, 2], ref:["Symétrie par rapport à l'axe x", "", 0, 0, 1, 0], pro:["Projection sur l'axe x", "", 0, 0, 1, 0], hom:["Homothétie de rapport k", "k", -2, 2, 0.1, 1.5]};
function tmat(t, p){ if (t === "rot"){ var a = p * Math.PI / 180; return [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]]; } if (t === "she") return [[1, p], [0, 1]]; if (t === "str") return [[p, 0], [0, 1]]; if (t === "ref") return [[1, 0], [0, -1]]; if (t === "pro") return [[1, 0], [0, 0]]; return [[p, 0], [0, p]]; }
function mm(A, B){ return [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]]; }
function ms(M, d){ return "[" + fx(M[0][0], d) + " " + fx(M[0][1], d) + " ; " + fx(M[1][0], d) + " " + fx(M[1][1], d) + "]"; }
var FSH = [[0, 0], [0.5, 0], [0.5, 0.9], [1.3, 0.9], [1.3, 1.35], [0.5, 1.35], [0.5, 2.1], [1.5, 2.1], [1.5, 2.6], [0, 2.6]];
/* <v8 um-c08-composition-matrices> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la même lettre F passe par A puis B, et par B puis A ; dessous, les deux produits se calculent ligne par colonne */
var M = D.M, H = 620;
var TY = {rot:["Rotation d'angle θ", "θ (°)", -180, 180, 1, 40], she:["Cisaillement horizontal", "k", -2, 2, 0.1, 1], str:["Étirement selon x", "k", -2, 3, 0.1, 2], ref:["Symétrie par rapport à l'axe x", "", 0, 0, 1, 0], pro:["Projection sur l'axe x", "", 0, 0, 1, 0], hom:["Homothétie de rapport k", "k", -2, 2, 0.1, 1.5]};
var FF = [[0, 0], [0.5, 0], [0.5, 0.9], [1.3, 0.9], [1.3, 1.35], [0.5, 1.35], [0.5, 2.1], [1.5, 2.1], [1.5, 2.6], [0, 2.6]];
/* matrice d'une transformation déroulée de l'identité (u = 0) jusqu'au bout (u = 1) */
function mat(ty, p, u){ if (ty === "rot"){ var a = p * u * Math.PI / 180; return [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]]; } if (ty === "she") return [[1, p * u], [0, 1]]; if (ty === "str") return [[1 + (p - 1) * u, 0], [0, 1]]; if (ty === "ref") return [[1, 0], [0, 1 - 2 * u]]; if (ty === "pro") return [[1, 0], [0, 1 - u]]; return [[1 + (p - 1) * u, 0], [0, 1 + (p - 1) * u]]; }
function mul(P, R){ return [0, 1].map(function(i){ return [0, 1].map(function(j){ return P[i][0] * R[0][j] + P[i][1] * R[1][j]; }); }); }
function img(P, L){ return L.map(function(q){ return [P[0][0] * q[0] + P[0][1] * q[1], P[1][0] * q[0] + P[1][1] * q[1]]; }); }
function nb(v){ return D.nz(Math.abs(v) < 5e-9 ? 0 : v, 2); } function pn(v){ return v < -0.005 ? "(" + nb(v) + ")" : nb(v); } function ex(v){ return Math.abs(v - Math.round(v * 100) / 100) < 1e-7; }
function nom(ty, p){ return {rot:"rotation de " + nb(p) + "°", she:"cisaillement *k* = " + nb(p), str:"étirement *k* = " + nb(p), ref:"symétrie d'axe *x*", pro:"projection sur *x*", hom:"homothétie *k* = " + nb(p)}[ty]; }
SFA.sim({
  id:"um-c08-composition-matrices", ch:"c08", titre:"Le produit de matrices : composer, c'est multiplier (et l'ordre compte)", tag:"Calcul matriciel",
  resume:"Applique deux transformations dans l'ordre A puis B, puis dans l'ordre B puis A : les résultats diffèrent, et les produits BA et AB aussi.",
  but:"Choisis deux transformations A et B (rotation, cisaillement, étirement, symétrie, projection, homothétie) et leurs paramètres. La lettre F montre l'effet de chacune : glisse le point sous les figures pour dérouler les étapes. À gauche : d'abord A, puis B (matrice BA). À droite : d'abord B, puis A (matrice AB). Touche un nombre d'un résultat : tu vois la ligne et la colonne qui le donnent.",
  aRetenir:"Appliquer A puis B revient à multiplier par la matrice BA (le produit se lit de droite à gauche). En général AB ≠ BA. det(AB) = det A · det B : les facteurs d'aire se multiplient.",
  piege:"Le produit de matrices n'est pas commutatif : une rotation puis un cisaillement ne donne pas la même figure qu'un cisaillement puis une rotation. Les dimensions doivent être compatibles : (m × n)(n × p) = (m × p).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {e:[]}, drag = false, sel = [0, 0, 0], box = null, joue = false, opts = Object.keys(TY).map(function(q){ return [q, TY[q][0]]; });
    var sa = k.select("Transformation A", opts, "rot", function(v){ setP(pa, v); stop(); }), pa = k.slider("Paramètre de A", -180, 180, 1, 40, "", stop);
    var sb = k.select("Transformation B", opts, "she", function(v){ setP(pb, v); stop(); }), pb = k.slider("Paramètre de B", -2, 2, 0.1, 1, "", stop);
    var at = k.slider("Étapes (0 → 1 : la première, 1 → 2 : la seconde)", 0, 2, 0.02, 2, "", stop), su = k.toggle("Superposer les deux résultats", true, stop);
    k.button("▶ Dérouler les deux étapes", function(){ stop(); if (at.value >= 1.99) at.set(0); joue = true; }, true);
    function setP(sl, v){ var T = TY[v]; sl.el.min = T[2]; sl.el.max = T[3]; sl.el.step = T[4]; sl.set(T[5]); }
    function stop(){ if (demo.on){ demo.stop(); at.set(2); } joue = false; }
    var demo = D.demo(k, function(){ joue = false; sa.set("rot"); setP(pa, "rot"); sb.set("she"); setP(pb, "she"); su.set(true); sel = [0, 0, 0]; box = null; at.set(0); }), ro = k.readouts(["Matrice A", "Matrice B", "BA (A puis B)", "AB (B puis A)", "BA = AB ?", "det BA = det A · det B"]), nt = D.note(k);
    var TI = [[0, "Tourner puis incliner, ou l'inverse ?"],
      [3.2, "Mêmes gestes, ordre inverse", ["à gauche : tourner, puis incliner ; à droite : le contraire", "à gauche : tourner, puis incliner"]],
      [6.3, [["Deux résultats "], ["différents", "RO"]]],
      [9.4, [["*A*", "BL"], [" puis "], ["*B*", "OR"], [" : on calcule "], ["*B*", "OR"], ["*A*", "BL"]], ["la première étape se place à droite"]],
      [14.4, [["*B*", "OR"], [" puis "], ["*A*", "BL"], [" : on calcule "], ["*A*", "BL"], ["*B*", "OR"]], ""],
      [18.8, [["L'ordre compte : "], ["*BA* ≠ *AB*", "RO"]], ["ici, 1,41 et 0,77 ont échangé leur place"]]];
    c.pointer(function(type, q){ var p = V.pt(q), e = null; G.e.forEach(function(z){ if (p.x > z[3] && p.x < z[5] && p.y > z[4] && p.y < z[6]) e = z; }); var h = p.y > 348 && p.y < 394; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : e ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ var v0 = at.value; stop(); at.set(v0); drag = true; } else if (e){ stop(); sel = [e[0], e[1], e[2]]; } } if (drag && (type === "down" || type === "drag")) at.set(D.clamp(Math.round((p.x - G.x0) / (G.x1 - G.x0) * 100) / 50, 0, 2)); if (type === "up") drag = false; render(); });
    /* matrice 2 × 2 entre parenthèses ; L, C = ligne et colonne mises en valeur ; vis(i, j) = nombre affiché ou non */
    function dims(ctx, P, s){ var w = [0, 1].map(function(j){ return Math.max(M.w(ctx, nb(P[0][j]), s), M.w(ctx, nb(P[1][j]), s)); }); return {w:w, t:w[0] + w[1] + s * 1.75}; }
    function matr(ctx, P, x, y, s, col, L, C, vis, num){ var d = dims(ctx, P, s), h = s * 0.64, xa = x + s * 0.5 + d.w[0] / 2, xb = x + s * 1.25 + d.w[0] + d.w[1] / 2, i, j; function z(a, b, cc, dd){ M.zone(ctx, function(q){ q.rect(a, b, cc - a, dd - b); }, col, 0.20); } if (L != null) z(x + s * 0.32, y + (L ? h : -h) - s * 0.56, x + d.t - s * 0.32, y + (L ? h : -h) + s * 0.56); if (C != null){ var xc = C ? xb : xa; z(xc - d.w[C] / 2 - s * 0.16, y - h - s * 0.56, xc + d.w[C] / 2 + s * 0.16, y + h + s * 0.56); }
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = Math.max(1.3, s * 0.07); ctx.lineCap = "round"; [[x + s * 0.28, -1], [x + d.t - s * 0.28, 1]].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q[0], y - s * 1.26); ctx.quadraticCurveTo(q[0] + q[1] * s * 0.42, y, q[0], y + s * 1.26); ctx.stroke(); }); ctx.restore(); });
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++){ var xx = j ? xb : xa, yy = y + (i ? h : -h), on = !vis || vis(i, j); M.T(ctx, on ? nb(P[i][j]) : "?", xx, yy, {s:s, c:on ? col : "GR", a:"center"}); if (num != null) G.e.push([num, i, j, xx - Math.max(20, d.w[j] / 2 + 6), yy - s * 0.66, xx + Math.max(20, d.w[j] / 2 + 6), yy + s * 0.66]); } return d.t; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), ta = sa.value, tb = sb.value, a = +pa.value, b = +pb.value, A = mat(ta, a, 1), B = mat(tb, b, 1), BA = mul(B, A), AB = mul(A, B), v, i, j, egal = true; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) if (Math.abs(BA[i][j] - AB[i][j]) > 1e-9) egal = false; function det(P){ var z = P[0][0] * P[1][1] - P[0][1] * P[1][0]; return Math.abs(z) < 1e-9 ? 0 : z; }
      if (on) at.set(t < 3 ? D.ease(D.u(t, 0.3, 2.5)) : 1 + D.ease(D.u(t, 3.4, 5.7))); v = +at.value; G.e = [];
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, egal ? [["Ici, "], ["*BA* = *AB*", "VE"]] : [["*BA* ≠ *AB*", "RO"], [" : l'ordre compte"]], egal ? ["cas particulier : les deux ordres donnent la même figure", "cas particulier : même figure"] : ["les deux F d'arrivée sont différents"]);
      /* deux figures, même échelle ; cadrage = tout ce que traverse le F */
      var X = [-0.3, 1.7, -0.3, 1.7, -0.3, 2.8], F0 = [0, 1, 2, 3, 4].map(function(z){ return z / 4; }); function voit(P, n){ img(P, FF).forEach(function(q){ X[2 * n] = Math.min(X[2 * n], q[0]); X[2 * n + 1] = Math.max(X[2 * n + 1], q[0]); X[4] = Math.min(X[4], q[1]); X[5] = Math.max(X[5], q[1]); }); } F0.forEach(function(u){ voit(mat(ta, a, u), 0); voit(mat(tb, b, u), 1); voit(mul(mat(tb, b, u), A), 0); voit(mul(mat(ta, a, u), B), 1); }); voit(BA, 1); voit(AB, 0); if (box) X = X.map(function(z, n){ return D.lerp(box[n], z, 0.25); }); box = X;
      var gap = mob ? 14 : 30, y0 = 116, y1 = 342, L0 = X[1] - X[0], L1 = X[3] - X[2], s = Math.min((W - 40 - gap) / (L0 + L1), (y1 - y0) / (X[5] - X[4]), 90), lib = W - 40 - gap - s * (L0 + L1), fin = v >= 1.999, sup = on ? D.u(t, 6.3, 7) : fin && su.value && !egal ? 1 : 0;
      [[A, B, BA, ta, a, tb, b, "BL", "OR", "VE"], [B, A, AB, tb, b, ta, a, "OR", "BL", "RO"]].forEach(function(q, n){ var pw = (n ? L1 : L0) * s + lib / 2, x0 = n ? W - 20 - pw : 20, ox = x0 + lib / 4 - X[2 * n] * s, oy = (y0 + y1) / 2 + (X[4] + X[5]) / 2 * s; function pt(z){ return [ox + z[0] * s, oy - z[1] * s]; } function tr(P){ return img(P, FF).map(pt); } function forme(P, col, w, dash, al){ var L = tr(P); if (al) M.zone(ctx, function(z){ L.forEach(function(e, m){ z[m ? "lineTo" : "moveTo"](e[0], e[1]); }); z.closePath(); }, col, al); M.line(ctx, L.concat([L[0]]), col, w, dash); }
        M.fl(ctx, x0, oy, x0 + pw, oy, "GR", 1, 7); M.fl(ctx, ox, y1, ox, y0, "GR", 1, 7); var l1 = n ? [["*B*", "OR"], [" puis ", "EN"], ["*A*", "BL"]] : [["*A*", "BL"], [" puis ", "EN"], ["*B*", "OR"]]; M.eq(ctx, l1, x0 + pw / 2, 98, {s:19}); forme(FF.length ? [[1, 0], [0, 1]] : 0, "GR", 1.2, [4, 4]);
        var P = v <= 1 ? mat(q[3], q[4], v) : mul(mat(q[5], q[6], v - 1), q[0]), col = v < 0.01 ? "GR" : v <= 1.001 ? q[7] : fin ? q[9] : q[8]; if (v > 1.001 && sup < 1){ ctx.save(); ctx.globalAlpha *= 1 - sup; forme(q[0], M.pale(ctx, q[7], 0.45), 1.5); ctx.restore(); } if (sup > 0){ ctx.save(); ctx.globalAlpha *= 0.75 * sup; forme(n ? BA : AB, n ? "VE" : "RO", 1.8, [6, 4]); ctx.restore(); } forme(P, col, 2.6, null, 0.20); M.pt(ctx, ox, oy, "EN", 3); });
      /* repère des étapes, à glisser */
      var sx0 = G.x0 = mob ? 52 : 74, sx1 = G.x1 = W - sx0, ys = 364, px = D.lerp(sx0, sx1, v / 2); M.line(ctx, [[sx0, ys], [sx1, ys]], "CL", 3); M.line(ctx, [[sx0, ys], [px, ys]], "EN", 3); [["départ", 0], [mob ? "étape 1" : "première étape", 1], [mob ? "étape 2" : "seconde étape", 2]].forEach(function(z){ var x = D.lerp(sx0, sx1, z[1] / 2); M.line(ctx, [[x, ys - 6], [x, ys + 6]], "EN", 1.3); M.T(ctx, z[0], x, ys + 21, {s:15, c:"GR", a:"center", st:"i"}); }); M.poi(ctx, px, ys, "EN", 7, on ? null : T0);
      /* les deux produits */
      var eqs = [[B, A, BA, "*B*", "*A*", "OR", "BL", "VE"], [A, B, AB, "*A*", "*B*", "BL", "OR", "RO"]], se = 25, gE = on ? D.u(t, 9.4, 9.9) * (1 - D.u(t, 24.1, 24.5)) : 1, rest = function(e, s2){ return M.w(ctx, "*BA* = ", s2) + M.w(ctx, " = ", s2); }; function tot(s2){ return Math.max.apply(null, eqs.map(function(e){ return rest(e, s2) + dims(ctx, e[0], s2).t + dims(ctx, e[1], s2).t + dims(ctx, e[2], s2).t; })); } while (se > 12.4 && tot(se) > W - 28) se -= 0.25; var xe = (W - tot(se)) / 2, cur = null, aff = function(){ return 99; };
      if (on){ aff = function(n){ return n ? (t - 15) / 0.85 : (t - 10.2) / 1.0; }; for (i = 0; i < 2; i++){ var e0 = aff(i); if (e0 >= 0 && e0 < 4.3) cur = [i, Math.min(3, Math.floor(e0)) >> 1, Math.min(3, Math.floor(e0)) & 1]; } if (t >= 14.25 && t < 15) cur = null; if (t >= 18.8) cur = null; } else cur = sel;
      if (gE < 1 && t < 12 || !on && false){ ctx.save(); ctx.globalAlpha *= 1 - gE; var sd = mob ? 19 : 24, wA = M.w(ctx, "*A* = ", sd) + dims(ctx, A, sd).t, wB = M.w(ctx, "*B* = ", sd) + dims(ctx, B, sd).t, g0 = mob ? 20 : 46, xd = (W - wA - wB - g0) / 2; [["*A*", "BL", A, nom(ta, a), wA], ["*B*", "OR", B, nom(tb, b), wB]].forEach(function(z){ var w0 = M.T(ctx, z[0], xd, 462, {s:sd, c:z[1]}) + M.T(ctx, " = ", xd + M.w(ctx, z[0], sd), 462, {s:sd}); matr(ctx, z[2], xd + w0, 462, sd, z[1]); M.T(ctx, z[3], xd + z[4] / 2, 528, {s:mob ? 15 : 17, c:z[1], a:"center", st:"i"}); xd += z[4] + g0; }); ctx.restore(); }
      if (gE > 0){ ctx.save(); ctx.globalAlpha *= gE; eqs.forEach(function(e, n){ var y = 432 + n * 74, x = xe, hi = cur && cur[0] === n ? cur : null, al = on && n && t < 14.4 ? D.u(t, 14.4, 14.7) : 1; if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; x += M.T(ctx, e[3], x, y, {s:se, c:e[5]}); x += M.T(ctx, e[4], x, y, {s:se, c:e[6]}); x += M.T(ctx, " = ", x, y, {s:se}); x = xe + M.w(ctx, "*BA* = ", se); x += matr(ctx, e[0], x, y, se, e[5], hi ? hi[1] : null, null); x += matr(ctx, e[1], x, y, se, e[6], null, hi ? hi[2] : null); x += M.T(ctx, " = ", x, y, {s:se}); var d = dims(ctx, e[2], se), af = aff(n); if (hi){ var xx = hi[2] ? x + se * 1.25 + d.w[0] + d.w[1] / 2 : x + se * 0.5 + d.w[0] / 2, yy = y + (hi[1] ? 1 : -1) * se * 0.64; var dw = d.w[hi[2]] / 2 + se * 0.2; M.zone(ctx, function(z){ z.rect(xx - dw, yy - se * 0.6, 2 * dw, se * 1.2); }, e[7], 0.26); } if (on && t > 18.9) [0, 1].forEach(function(m){ var xx = m ? x + se * 1.25 + d.w[0] + d.w[1] / 2 : x + se * 0.5 + d.w[0] / 2, dw = d.w[m] / 2 + se * 0.2; M.zone(ctx, function(z){ z.rect(xx - dw, y + (m ? 1 : -1) * se * 0.64 - se * 0.6, 2 * dw, se * 1.2); }, e[7], 0.24 * D.u(t, 18.9, 19.4)); }); matr(ctx, e[2], x, y, se, e[7], null, null, function(i2, j2){ return af >= i2 * 2 + j2 + 0.45; }, on && af < 4 ? null : n); ctx.restore(); });
        /* le nombre choisi : ligne fois colonne */
        if (cur){ var e = eqs[cur[0]], i1 = cur[1], j1 = cur[2], r = e[2][i1][j1], fx = ex(r) && [0, 1].every(function(m){ var p = e[0][i1][m], q = e[1][m][j1]; return Math.abs(p * q) < 1e-9 && (ex(p) && Math.abs(p) < 1e-9 || ex(q) && Math.abs(q) < 1e-9) || ex(p) && ex(q); }), okr = aff(cur[0]) >= i1 * 2 + j1 + 0.45; M.eq(ctx, [[pn(e[0][i1][0]), e[5]], [" × ", "EN"], [pn(e[1][0][j1]), e[6]], [" + ", "EN"], [pn(e[0][i1][1]), e[5]], [" × ", "EN"], [pn(e[1][1][j1]), e[6]], [fx ? " = " : " ≈ ", "EN"], [okr ? nb(r) : "?", okr ? e[7] : "GR"]], W / 2, 560, {s:mob ? 21 : 24, mx:W - 36}); } ctx.restore();
        ctx.save(); ctx.globalAlpha *= gE; M.leg(ctx, W, 597, [["*A* : " + nom(ta, a), "BL"], ["*B* : " + nom(tb, b), "OR"]], mob ? 15 : 16.5); ctx.restore(); }
      V.end();
      function ms(P){ return "(" + nb(P[0][0]) + " " + nb(P[0][1]) + " ; " + nb(P[1][0]) + " " + nb(P[1][1]) + ")"; } ro.set(0, ms(A)); ro.set(1, ms(B)); ro.set(2, on && t < 13.8 ? "?" : ms(BA)); ro.set(3, on && t < 18.2 ? "?" : ms(AB)); ro.set(4, on && t < 6.3 ? "?" : egal ? "oui (ici elles commutent)" : "non"); ro.set(5, nb(det(BA)) + " = " + nb(det(A)) + " × " + pn(det(B)));
      if (on && t < 6.3) nt("Les deux figures partent du même F. Seul l'ordre des deux étapes change."); else if (egal) nt("Ici AB = BA : cas particulier, comme deux rotations, ou une homothétie avec n'importe quelle matrice. En général, l'ordre change le résultat.", "warn"); else nt("AB ≠ BA, mais le même déterminant : les deux F d'arrivée ont la même aire, multipliée par " + nb(Math.abs(det(BA))) + "."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (joue){ var z = Math.min(2, +at.value + 0.55 * dt); at.set(z); if (z >= 2) joue = false; } render(); }).play(); at.set(0);
  }
});
})();
/* </v8 um-c08-composition-matrices> */

(function(){
"use strict";
var M = window.MC69, D = M.D;
/* ---------- 5. inverse et résolution Ax = b (refonte vague 7, 28/12/2026) : A déforme le plan, A⁻¹ le remet en place et ramène b sur x ; si det A = 0, le plan s'écrase et rien ne revient ---------- */
SFA.sim({
  id:"um-c08-inverse-resolution", ch:"c08", titre:"Inverse d'une matrice : défaire la transformation pour résoudre Ax = b", tag:"Déterminant et inverse",
  resume:"A déforme tout le plan. Pour trouver quel point arrive en b, on remet le plan en place : b revient sur x = A⁻¹b. Si det A = 0, le plan s'écrase sur une droite et on ne peut plus revenir.",
  but:"Applique A, puis A⁻¹, ou fais avancer la déformation à la main avec le curseur. Glisse le point : au départ c'est x, à l'arrivée c'est b = Ax. Choisis ensuite une matrice de déterminant nul : plusieurs points tombent au même endroit, et l'inverse n'existe plus.",
  aRetenir:"A est inversible ⇔ det A ≠ 0. Alors Ax = b a une seule solution, x = A⁻¹b. Pour A = [[a ; b] ; [c ; d]] : A⁻¹ = (1/det A)·[[d ; −b] ; [−c ; a]], avec det A = ad − bc. L'aire de toute figure est multipliée par |det A|.",
  piege:"A⁻¹ ne s'obtient pas en inversant chaque coefficient. Et si det A = 0, Ax = b n'a pas « x = b/0 » : il a soit aucune solution, soit une infinité.",
  build:function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, drag:null, dir:0, tri:0, but:null, essai:0, x:[4, 3], v:null, no:0}, G = {}, tick = M.clock(), LB = M.placer(), CX = M.BL, CB = M.RD, AR = "#d9a300";
    var EXO = {def:[2, -1, -1, 3], cis:[1, 1, 0, 1], rot:[0, -1, 1, 0], neg:[1, 2, 2, 1], nul:[2, 1, 2, 1], nu2:[1, 2, 0.5, 1]};
    var se = k.select("Matrice A", [["def", "[[2 ; −1] ; [−1 ; 3]], det = 5"], ["cis", "cisaillement, det = 1"], ["rot", "quart de tour, det = 1"], ["neg", "avec retournement, det = −3"], ["nul", "[[2 ; 1] ; [2 ; 1]], det = 0"], ["nu2", "[[1 ; 2] ; [0,5 ; 1]], det = 0"], ["l", "autre : règle a, b, c, d"]], "def", function(v){ stop(); if (EXO[v]) pose(EXO[v]); s0(); });
    var sA = [["a", 2], ["b", -1], ["c", -1], ["d", 3]].map(function(q){ return k.slider(q[0], -3, 3, 0.5, q[1], "", function(){ stop(); nom(); }); });
    var ss = k.slider("Déformation : 0 = départ, 1 = après A", 0, 1, 0.01, 0, "", function(){ stop(); });
    k.button("Appliquer A", function(){ stop(); ss.set(0); st.dir = 1; }, true); k.button("Appliquer A⁻¹", function(){ stop(); ss.set(1); if (Math.abs(det()) < 1e-9){ st.no = 0.01; } else st.dir = -1; });
    var demo = M.demo(k, [{d:26.9, f:acte}], function(){ st.dir = 0; st.but = null; });
    k.button("Défi : vise b", function(){ stop(); var L = [[4, 3], [-3, 4], [0, 5], [5, -5], [-1, -2]]; st.ib = ((st.ib == null ? -1 : st.ib) + 1) % L.length; pose(EXO.def); se.set("def"); st.but = L[st.ib]; st.x = [1, 1]; st.essai = 0; ss.set(0); });
    var ro = k.readouts(["det A", "A<sup>−1</sup>", "x", "b = Ax"]), note = M.note(k);
    function stop(){ st.dir = 0; st.no = 0; if (demo.on){ demo.stop(); st.hd = null; st.tri = 0; } if (st.but && st.essai) st.essai = 0; }
    function s0(){ st.but = null; ss.set(0); st.dir = 1; }
    function val(){ return sA.map(function(s){ return s.value; }); } function pose(m){ m.forEach(function(v, i){ sA[i].set(v); }); } function det(){ var m = val(); return m[0] * m[3] - m[1] * m[2]; }
    function nom(){ var m = val(), f = "l"; Object.keys(EXO).forEach(function(q){ if (EXO[q].every(function(v, i){ return v === m[i]; })) f = q; }); se.set(f); st.but = null; }
    /* matrice intermédiaire : pour det > 0, rotation progressive puis étirement (décomposition polaire) ; sinon, passage en ligne droite */
    function inter(m, s){ var d = m[0] * m[3] - m[1] * m[2]; if (d > 1e-9){ var t = Math.atan2(m[2] - m[1], m[0] + m[3]), C = Math.cos(t), Z = Math.sin(t), p = [C * m[0] + Z * m[2], C * m[1] + Z * m[3], -Z * m[0] + C * m[2], -Z * m[1] + C * m[3]], q = [1 + s * (p[0] - 1), s * p[1], s * p[2], 1 + s * (p[3] - 1)]; C = Math.cos(t * s); Z = Math.sin(t * s); return [C * q[0] - Z * q[2], C * q[1] - Z * q[3], Z * q[0] + C * q[2], Z * q[1] + C * q[3]]; } return [1 + s * (m[0] - 1), s * m[1], s * m[2], 1 + s * (m[3] - 1)]; }
    function app(m, p){ return [m[0] * p[0] + m[1] * p[1], m[2] * p[0] + m[3] * p[1]]; }
    var NOYAU = [[0, 5], [1, 3], [2, 1], [3, -1]];
    function acte(t){ st.x = [4, 3]; st.tri = 0; st.but = null; st.cache = false;
      if (t < 16.2){ se.set("def"); pose(EXO.def); ss.set(t < 4.2 ? M.e(t, 0.1, 2.8) : t < 11.2 ? 1 - M.e(t, 4.2, 6.8) : M.e(t, 11.4, 13.4)); st.cache = t < 6.8; st.eq = t < 6.8 ? 0 : 2;
        st.hd = t < 4.2 ? [["Quel point arrive en ", {t:"b", c:CB}, " ?"], ["A déforme tout le plan ; on ne connaît que b = (5 ; 5)", "on ne connaît que b = (5 ; 5)"]] : t < 6.8 ? [["On remet le plan en place"], ["A⁻¹ défait ce que A a fait, et ramène b"], {t:"A⁻¹", c:CX}] : t < 11.2 ? [["x = A⁻¹b = ", {t:"(4 ; 3)", c:CX}], ["la seule solution de Ax = b"]] : t < 13.4 ? [["Vérifions : on applique A"], ["le point (4 ; 3) repart avec tout le plan"]] : [["A·", {t:"(4 ; 3)", c:CX}, " = ", {t:"(5 ; 5)", c:CB}], ["le carré d’aire 1 est devenu un parallélogramme d’aire 5", "aires multipliées par |det A| = 5"], {t:"det A = 5", c:M.AM}]; }
      else { se.set("nul"); pose(EXO.nul); st.tri = 1; ss.set(M.e(t, 18, 20.6)); st.eq = t < 23.8 ? 0 : 2;
        st.hd = t < 18 ? [["Et si ", {t:"det A = 0", c:M.AM}, " ?"], ["autre matrice, quatre points de départ"]] : t < 20.6 ? [["Le plan ", {t:"s’écrase", c:M.AM}], ["tout le plan arrive sur une seule droite"]] : t < 23.8 ? [["Tous en ", {t:"(5 ; 5)", c:CB}, " !"], ["quatre départs différents, une seule arrivée"]] : [[{t:"Pas de retour", c:M.RD}, " possible"], ["d’où venait (5 ; 5) ? on ne peut plus le savoir", "d’où venait (5 ; 5) ? impossible à dire"], {t:"det A = 0", c:M.AM}]; } }
    c.ptr(function(t, p){ var A = G.A; if (!A) return; var hit = G.p && M.near(p, G.p[0], G.p[1], 30); if (t === "move") c.cv.style.cursor = hit ? "grab" : "default"; if (t === "down" && hit){ stop(); st.drag = true; } if (t === "up") st.drag = null;
      if (t === "drag" && st.drag){ var m = inter(val(), ss.value), d = m[0] * m[3] - m[1] * m[2], x = A.ix(p.x), y = A.iy(p.y), q; if (Math.abs(d) < 0.02){ var n = m[0] * m[0] + m[2] * m[2]; if (n < 1e-6) return; q = [(m[0] * x + m[2] * y - (m[0] * m[1] + m[2] * m[3]) * st.x[1]) / n, st.x[1]]; } else q = [(m[3] * x - m[1] * y) / d, (m[0] * y - m[2] * x) / d]; var e = ss.value > 0.5 && Math.abs(det()) > 1e-9 && val().every(function(z){ return z === Math.round(z); }) ? 4 : 2; st.x = [D.clamp(Math.round(q[0] * e) / e, -5, 5), D.clamp(Math.round(q[1] * e) / e, -5, 5)]; k.redraw(); } });
    function render(ctx, W){
      var m = val(), s = ss.value, d = m[0] * m[3] - m[1] * m[2], nul = Math.abs(d) < 1e-9, N = inter(m, s), dk = D.dk(ctx), hd = st.hd, x = st.x, b = app(m, x), P = app(N, x), i, j, ds = N[0] * N[3] - N[1] * N[2], bt = st.but, sx = "(" + M.n(x[0], 2) + " ; " + M.n(x[1], 2) + ")", sb = "(" + M.n(b[0], 2) + " ; " + M.n(b[1], 2) + ")", rgz = m.every(function(v){ return v === 0; });
      if (!hd){
        if (bt) hd = st.essai === 2 ? (Math.hypot(b[0] - bt[0], b[1] - bt[1]) < 0.02 ? [[{t:"Réussi : ", c:M.GR}, "x = " + sx], ["A envoie x exactement en b = (" + M.n(bt[0], 1) + " ; " + M.n(bt[1], 1) + ")"], {t:"x = A⁻¹b", c:M.GR}] : [["Manqué : arrivée en " + sb], ["il fallait b = (" + M.n(bt[0], 1) + " ; " + M.n(bt[1], 1) + ") : déplace x et recommence"], {t:"essaie encore", c:M.AM}]) : [["Défi : place x, puis applique A"], ["A doit envoyer x en b = (" + M.n(bt[0], 1) + " ; " + M.n(bt[1], 1) + ")"], {t:"b = ◎", c:CB}];
        else if (st.no) hd = [[{t:"Pas de retour", c:M.RD}, " possible"], ["le plan est écrasé : A⁻¹ n’existe pas"], {t:"det A = 0", c:M.AM}];
        else if (s < 0.005) hd = [["Au départ : x = ", {t:sx, c:CX}], ["applique A pour voir où il arrive"], {t:"det A = " + M.n(d, 2), c:M.AM}];
        else if (s > 0.995) hd = [["b = Ax = ", {t:sb, c:CB}], nul ? [rgz ? "tout le plan tombe sur 0" : "det A = 0 : tout le plan arrive sur une droite"] : ["le carré d’aire 1 a maintenant l’aire |det A| = " + M.n(Math.abs(d), 2), "aires multipliées par " + M.n(Math.abs(d), 2)], {t:"det A = " + M.n(d, 2), c:M.AM}];
        else hd = [[st.dir < 0 ? "A⁻¹ remet le plan en place" : "A déforme tout le plan"], ["les droites restent des droites, l’origine ne bouge pas", "l’origine ne bouge pas"]]; }
      var cach = bt && st.essai !== 2, tri = !!st.tri, deux = demo.on ? st.eq === 2 : !cach, hc = M.vers(st, "hc", deux ? 132 : 72, st.dt, 7), y0 = M.head(ctx, W, hd[0], hd[1], hd[2] || null), yb = H - 18 - hc; D.card(ctx, 10, y0, W - 20, yb - y0);
      var L = 44, R = W - 22, T = y0 + 12, B = yb - 26, pts = [[0, 0], [1, 1], x, b, [m[0], m[2]], [m[1], m[3]], [m[0] + m[1], m[2] + m[3]]]; for (i = 1; i < 6; i++) pts.push(app(inter(m, i / 6), x)); if (bt) pts.push([5.5, 4], [-3, -6]); if (demo.on) pts = tri ? [[-0.4, -1.6], [6.6, 5.4]] : [[-1.6, -1.4], [5.6, 5.5]]; var mm = [0, 0, 0, 0]; pts.forEach(function(q){ mm = [Math.min(mm[0], q[0]), Math.min(mm[1], q[1]), Math.max(mm[2], q[0]), Math.max(mm[3], q[1])]; });
      var v = M.vue(st, {cx:(mm[0] + mm[2]) / 2, cy:(mm[1] + mm[3]) / 2, u:D.clamp(Math.min((B - T) / (mm[3] - mm[1] + 1.4), (R - L) / (mm[2] - mm[0] + 1.6)), 8, 52)}, st.dt, !!st.drag), A = G.A = M.plane(ctx, {L:L, R:R, T:T, B:B, cx:v.cx, cy:v.cy, u:v.u}); LB.start(A);
      function pj(q){ var z = app(N, q); return [A.X(z[0]), A.Y(z[1])]; }
      /* le plan : un damier qui se déforme */
      var K = 8, c1 = dk ? "rgba(106,168,255,.30)" : "rgba(31,75,158,.17)", c2 = dk ? "rgba(106,168,255,.10)" : "rgba(31,75,158,.05)"; M.clip(ctx, A, function(){ D.raw(ctx, function(){ for (i = -K; i < K; i++) for (j = -K; j < K; j++) M.poly(ctx, [pj([i, j]), pj([i + 1, j]), pj([i + 1, j + 1]), pj([i, j + 1])], (i + j) % 2 ? c1 : c2); ctx.strokeStyle = dk ? "rgba(106,168,255,.55)" : "rgba(31,75,158,.42)"; ctx.lineWidth = 1.1; ctx.beginPath(); for (i = -K; i <= K; i++){ var e = pj([i, -K]), f = pj([i, K]); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); e = pj([-K, i]); f = pj([K, i]); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); } ctx.stroke(); });
        M.poly(ctx, [pj([0, 0]), pj([1, 0]), pj([1, 1]), pj([0, 1])], "rgba(244,197,66,.62)", M.AM, 2.2); });
      var O = pj([0, 0]), E1 = pj([1, 0]), E2 = pj([0, 1]); if (!(nul && s > 0.9)) M.clip(ctx, A, function(){ M.vec(ctx, O[0], O[1], E1[0], E1[1], D.INK, 3, 10); M.vec(ctx, O[0], O[1], E2[0], E2[1], D.INK, 3, 10); }); LB.seg(O[0], O[1], E1[0], E1[1]); LB.seg(O[0], O[1], E2[0], E2[1]); var E3 = pj([1, 1]); LB.line([E1, E3, E2]);
      /* image écrasée : toute la droite */
      if (nul && s > 0.995 && !rgz){ var dv = Math.abs(m[0]) + Math.abs(m[2]) > 0 ? [m[0], m[2]] : [m[1], m[3]], F = M.dte(A, dv[1], -dv[0], 0); if (F){ D.line(ctx, F, M.AM, 5); LB.seg(F[0][0], F[0][1], F[1][0], F[1][1], 1.5); M.txt(ctx, [""], 0, 0, 13, 10); } }
      /* étiquettes b et x : places fixes, b au-dessus, x en dessous (l'inverse près d'un bord) */
      function nomme(t, x, y, col, bas){ var w = D.tagW(ctx, t, {s:16}); if (!M.dans(A, x, y)) return; var X = D.clamp(x, L + 4 + w / 2, R - 4 - w / 2), Y = y + (bas ? 30 : -30); if (Y > B - 14) Y = y - 30; if (Y < T + 14) Y = y + 30; D.tag(ctx, t, X, Y, {s:16, c:col, stroke:col}); }
      if (bt){ var bx = A.X(bt[0]), by = A.Y(bt[1]); M.ring(ctx, bx, by, 14, CB, 2.8, [6, 4]); M.dot(ctx, bx, by, CB, 4); }
      G.p = null; if (tri){ NOYAU.forEach(function(q, w){ var z = pj(q); if (z[0] < L || z[0] > R || z[1] < T || z[1] > B) return; if (s > 0.02) M.clip(ctx, A, function(){ D.line(ctx, [[A.X(q[0]), A.Y(q[1])], z], D.rgba(dk ? "#6aa8ff" : CX, 0.45), 1.6, [4, 4]); }); if (s > 0.02) M.ring(ctx, A.X(q[0]), A.Y(q[1]), 6, CX, 1.8, [3, 3]); }); NOYAU.forEach(function(q, w){ var z = pj(q); M.dot(ctx, z[0], z[1], s > 0.995 ? CB : CX, 8); }); if (s < 0.02) NOYAU.forEach(function(q){ nomme("(" + M.n(q[0], 0) + " ; " + M.n(q[1], 0) + ")", A.X(q[0]), A.Y(q[1]), CX, 1); }); if (s > 0.995) D.tag(ctx, "(5 ; 5)", A.X(5) + 14, A.Y(5) + 17, {s:16, c:CB, stroke:CB, a:"left"}); }
      else { var Q = [A.X(P[0]), A.Y(P[1])], X0 = [A.X(x[0]), A.Y(x[1])], B0 = [A.X(b[0]), A.Y(b[1])], cx = s < 0.005 ? CX : s > 0.995 ? CB : M.VI, tr = [], cache = demo.on && st.cache, ret = demo.on && demo.t >= 4.2; if ((!cache || ret) && !cach){ for (i = 0; i <= 30; i++){ var z = app(inter(m, i / 30), x); if (cache && i / 30 < s) continue; tr.push([A.X(z[0]), A.Y(z[1])]); } M.clip(ctx, A, function(){ D.line(ctx, tr, cx, 2, [5, 5]); }); }
        if (cache && !ret){ /* au premier passage, seul b est connu */ M.dot(ctx, B0[0], B0[1], CB, 8); nomme("b = " + sb, B0[0], B0[1], CB); }
        else { if (s > 0.02 && !cache && M.dans(A, X0[0], X0[1])) M.ring(ctx, X0[0], X0[1], 7, CX, 2, [3, 3]); if (s < 0.98 && !cach && M.dans(A, B0[0], B0[1])) M.ring(ctx, B0[0], B0[1], 7, CB, 2, [3, 3]); if (demo.on) M.dot(ctx, Q[0], Q[1], cx, 8); else M.grabIn(ctx, A, Q[0], Q[1], cx, st.T, "2"); G.p = Q;
          var pr = Math.hypot(X0[0] - B0[0], X0[1] - B0[1]) < 34, inv = X0[1] < B0[1] - 4 && Math.abs(X0[0] - B0[0]) < 150; if (!cache && !(pr && s > 0.5)) nomme("x = " + sx, X0[0], X0[1], CX, !inv); if (!cach && !(pr && s <= 0.5)) nomme("b = " + sb, B0[0], B0[1], CB, inv); else if (cach) nomme("b", bx, by, CB); } }
      /* ---- le calcul matriciel ---- */
      var yc = yb + 8, fz = 18, un = 66, ya = yc + 6 + (un - 6) / 2, yi = ya + un - 6, n1 = function(q){ return M.n(q, 2); }, mA = {m:[[n1(m[0]), n1(m[1])], [n1(m[2]), n1(m[3])]]}, vx = {m:[[n1(x[0])], [n1(x[1])]], c:CX}, vb = {m:[[n1(b[0])], [n1(b[1])]], c:CB}, inc = {m:[["?"], ["?"]], c:CX}, ds2 = M.n(d, 2); D.card(ctx, 10, yc, W - 20, hc); ctx.save(); ctx.beginPath(); ctx.rect(10, yc, W - 20, hc); ctx.clip();
      M.bande(ctx, 16, yc + 6, W - 32, un - 10, tri ? null : CB); if (tri) M.FA(ctx, [["A = ", mA, "   det A = 2·1 − 1·2 = ", {t:"0", c:M.AM}], ["A = ", mA, "  det A = ", {t:"0", c:M.AM}]], W / 2, ya - 1, fz, {mw:W - 50}); else if (cach) M.FA(ctx, [["Ax = ", mA, " ", vx, " = ", {m:[["?"], ["?"]], c:CB}]], W / 2, ya - 1, fz, {mw:W - 50}); else M.FA(ctx, demo.on && st.cache ? [["Ax = b :  ", mA, " ", inc, " = ", vb]] : [["Ax = b :  ", mA, " ", vx, " = ", vb], [mA, " ", vx, " = ", vb]], W / 2, ya - 1, fz, {mw:W - 50});
      if (deux && hc > 90){ M.bande(ctx, 16, yc + un + 2, W - 32, un - 10, nul ? M.RD : CX); var iD = {m:[[n1(m[3]), n1(-m[1])], [n1(-m[2]), n1(m[0])]]}, pre = d === 1 ? [] : [{n:["1"], d:[ds2]}, " "]; if (nul) M.FA(ctx, [[{t:"det A = 0 : A⁻¹ n’existe pas", c:M.RD}]], W / 2, yi, fz, {mw:W - 50}); else M.FA(ctx, [["x = A⁻¹b = "].concat(pre, [iD, " ", vb, " = ", vx]), ["x = "].concat(pre, [iD, " ", vb, " = ", vx])], W / 2, yi, fz, {mw:W - 50}); } ctx.restore();
      ro.set(0, ds2); ro.set(1, cach || demo.on && !deux && !tri ? "?" : nul ? "n’existe pas" : function(){ var I = [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d], ex = I.every(function(z){ return M.ex(z, 3); }); return (ex ? "" : "≈ ") + "[[" + M.n(I[0], 3) + " ; " + M.n(I[1], 3) + "] ; [" + M.n(I[2], 3) + " ; " + M.n(I[3], 3) + "]]"; }()); ro.set(2, demo.on && st.cache ? "?" : tri ? "plusieurs" : sx); ro.set(3, cach ? "?" : tri ? "(5 ; 5)" : sb);
      note(nul ? "det A = 0 : les deux colonnes de A sont " + (rgz ? "nulles" : "alignées") + ". " + (rgz ? "Tout le plan tombe sur l'origine." : "Un b situé hors de la droite image n'a aucun antécédent ; un b sur cette droite en a une infinité.") : (d < 0 ? "det A < 0 : le plan est aussi retourné, comme vu dans un miroir ; il s'aplatit un instant pendant l'animation, pas à l'arrivée. " : "") + "Chaque b a exactement un antécédent : x = A⁻¹b. A⁻¹ multiplie les aires par 1/|det A| = " + (M.ex(1 / Math.abs(d), 3) ? "" : "environ ") + M.n(1 / Math.abs(d), 3) + ".", nul ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (!demo.on){ if (st.no){ st.no += dt; if (st.no > 4) st.no = 0; } if (st.dir){ st.av = (st.av == null || Math.abs(D.ease(st.av) - ss.value) > 0.02 ? (st.dir > 0 ? 0 : 1) : st.av) + st.dir * dt / 2.2; st.av = D.clamp(st.av, 0, 1); ss.set(D.ease(st.av)); if (st.av === (st.dir > 0 ? 1 : 0)){ if (st.but && st.dir > 0) st.essai = 2; st.dir = 0; st.av = null; } } } paint(); }).play();
  }
});
})();
})();
