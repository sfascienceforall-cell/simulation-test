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
  c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? 1 : base;
    /* mode studio (palette sombre) : le canevas prend les proportions de l'écran, pour remplir le cadre */
    if (o.studio && SFA.studio){ var de = document.documentElement; c.ratio = Math.max(0.5, Math.min(1.9, (de.clientHeight || 720) / (de.clientWidth || 1280))); }
    r0(); }; c.resize();
  v.zoom = 1; v.dark = function(){ return !!(o.studio && SFA.studio); };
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
  var HL0 = "rgba(255,255,255,.9)", HL = HL0;
  v.halo = function(){ HL = v.dark() ? "rgba(6,9,16,.9)" : HL0; };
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
var U = UMB, C = U.C, fx = U.fx, rgba = U.rgba, D = SFA.draw, F = SFA.fmt, PI = Math.PI;
/* ---- fonctions de deux variables ---- */
var FUN = {
  par:{nom:"Paraboloïde : z = x² + y²", L:2.4, f:function(x, y){ return x * x + y * y; }},
  sel:{nom:"Selle : z = x² − y²", L:2.4, f:function(x, y){ return x * x - y * y; }},
  gau:{nom:"Colline gaussienne : z = 3·e^(−(x² + y²)/2)", L:3.2, f:function(x, y){ return 3 * Math.exp(-(x * x + y * y) / 2); }},
  vag:{nom:"Vagues : z = sin x · cos y", L:3.4, f:function(x, y){ return Math.sin(x) * Math.cos(y); }},
  col:{nom:"Deux collines (somme de deux gaussiennes)", L:3.4, f:function(x, y){ return 2 * Math.exp(-((x - 1.2) * (x - 1.2) + y * y)) + 1.5 * Math.exp(-((x + 1.3) * (x + 1.3) + (y + 0.9) * (y + 0.9)) / 1.3); }},
  puits:{nom:"Double puits : z = (x² − 1)² + y²", L:1.9, f:function(x, y){ return (x * x - 1) * (x * x - 1) + y * y; }},
  plan:{nom:"Plan incliné : z = 0,5x + 0,3y", L:3, f:function(x, y){ return 0.5 * x + 0.3 * y; }}
};
var ZR = {};
function zrange(key, fn){ if (ZR[key]) return ZR[key]; var mn = 1e9, mx = -1e9, n = 40, i, j; for (i = 0; i <= n; i++) for (j = 0; j <= n; j++){ var z = fn.f(-fn.L + 2 * fn.L * i / n, -fn.L + 2 * fn.L * j / n); if (z < mn) mn = z; if (z > mx) mx = z; } if (mx - mn < 1e-9) mx = mn + 1; ZR[key] = [mn, mx]; return ZR[key]; }
var STOPS = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
function cmap(u){ u = Math.max(0, Math.min(1, u)); var x = u * 4, i = Math.min(3, Math.floor(x)), t = x - i, a = STOPS[i], b = STOPS[i + 1]; return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
function fd1(f, x, y){ var h = 1e-4; return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)]; }
function fd2(f, x, y){ var h = 1e-3, f0 = f(x, y); return {xx:(f(x + h, y) - 2 * f0 + f(x - h, y)) / (h * h), yy:(f(x, y + h) - 2 * f0 + f(x, y - h)) / (h * h), xy:(f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h * h)}; }
function mapP(c, bx, by, bw, bh, L){ var s = Math.min(bw, bh) - 14, k = s / (2 * L), cx = bx + bw / 2, cy = by + bh / 2; return {k:k, cx:cx, cy:cy, bx:bx, by:by, bw:bw, bh:bh, L:L, X:function(x){ return cx + x * k; }, Y:function(y){ return cy - y * k; }, ix:function(px){ return (px - cx) / k; }, iy:function(py){ return (cy - py) / k; }}; }
var HC = {};
function heat(c, P, f, L, zr, key){
  var n = 72, h = HC[key]; if (!h){ h = document.createElement("canvas"); h.width = n; h.height = n; var g = h.getContext("2d"), im = g.createImageData(n, n), i, j; for (j = 0; j < n; j++) for (i = 0; i < n; i++){ var z = f(-L + 2 * L * (i + 0.5) / n, L - 2 * L * (j + 0.5) / n), col = cmap((z - zr[0]) / (zr[1] - zr[0])), q = 4 * (j * n + i); im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255; } g.putImageData(im, 0, 0); HC[key] = h; var ks = Object.keys(HC); if (ks.length > 40) delete HC[ks[0]]; }
  var ctx = c.ctx; ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(h, P.X(-L), P.Y(L), P.X(L) - P.X(-L), P.Y(-L) - P.Y(L)); ctx.restore();
}
function gridVals(f, L, n){ var Z = [], i, j; for (i = 0; i <= n; i++){ Z.push([]); for (j = 0; j <= n; j++) Z[i].push(f(-L + 2 * L * i / n, -L + 2 * L * j / n)); } return Z; }
function segsAt(Z, L, n, lev){
  var out = [], i, j; function ip(a, b, x0, y0, x1, y1){ var t = (lev - a) / (b - a); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++){
    var x0 = -L + 2 * L * i / n, x1 = -L + 2 * L * (i + 1) / n, y0 = -L + 2 * L * j / n, y1 = -L + 2 * L * (j + 1) / n, a = Z[i][j], b = Z[i + 1][j], cc = Z[i + 1][j + 1], d = Z[i][j + 1], pts = [];
    if ((a < lev) !== (b < lev)) pts.push(ip(a, b, x0, y0, x1, y0)); if ((b < lev) !== (cc < lev)) pts.push(ip(b, cc, x1, y0, x1, y1)); if ((d < lev) !== (cc < lev)) pts.push(ip(d, cc, x0, y1, x1, y1)); if ((a < lev) !== (d < lev)) pts.push(ip(a, d, x0, y0, x0, y1));
    if (pts.length === 2) out.push([pts[0][0], pts[0][1], pts[1][0], pts[1][1]]); else if (pts.length === 4){ out.push([pts[0][0], pts[0][1], pts[3][0], pts[3][1]]); out.push([pts[1][0], pts[1][1], pts[2][0], pts[2][1]]); }
  }
  return out;
}
function drawSegs(c, P, segs, col, w){ var ctx = c.ctx; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); segs.forEach(function(s){ ctx.moveTo(P.X(s[0]), P.Y(s[1])); ctx.lineTo(P.X(s[2]), P.Y(s[3])); }); ctx.stroke(); }
function mapFrame(c, P, L){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = "rgba(15,27,45,.5)"; ctx.lineWidth = 1.2; ctx.strokeRect(P.X(-L), P.Y(L), P.X(L) - P.X(-L), P.Y(-L) - P.Y(L)); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P.X(-L), P.Y(0)); ctx.lineTo(P.X(L), P.Y(0)); ctx.moveTo(P.X(0), P.Y(-L)); ctx.lineTo(P.X(0), P.Y(L)); ctx.stroke(); ctx.restore();
  D.text(c, "x", P.X(L) + 9, P.Y(0), {size:12, color:C.grey}); D.text(c, "y", P.X(0), P.Y(L) - 8, {size:12, color:C.grey}); D.text(c, F(L, 1), P.X(L), P.Y(0) + 11, {size:9, color:C.grey}); D.text(c, "−" + F(L, 1), P.X(-L), P.Y(0) + 11, {size:9, color:C.grey}); }
function colorbar(c, x, y, w, h, zr){ var ctx = c.ctx, i; for (i = 0; i < h; i++){ var col = cmap(1 - i / h); ctx.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")"; ctx.fillRect(x, y + i, w, 1.5); } ctx.strokeStyle = "rgba(15,27,45,.4)"; ctx.strokeRect(x, y, w, h); D.text(c, F(zr[1], 1), x + w / 2, y - 8, {size:10, color:C.ink}); D.text(c, F(zr[0], 1), x + w / 2, y + h + 9, {size:10, color:C.ink}); D.text(c, "z", x + w / 2, y - 20, {size:10, color:C.grey}); }
/* surface 3D en facettes triées (algorithme du peintre) */
function surf3(c, V, f, L, zr, o){
  var n = o.n || 32, ctx = c.ctx, zk = o.zk, zc = o.zc, Z = [], Pp = [], i, j, quads = [];
  for (i = 0; i <= n; i++){ Z.push([]); Pp.push([]); for (j = 0; j <= n; j++){ var x = -L + 2 * L * i / n, y = -L + 2 * L * j / n, z = f(x, y); if (o.clampZ) z = Math.max(zr[0] - 1e-9, Math.min(zr[1] + 1e-9, z)); Z[i].push(z); Pp[i].push(V.p(x, y, (z - zc) * zk)); } }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) quads.push([i, j, Pp[i][j].d + Pp[i + 1][j].d + Pp[i + 1][j + 1].d + Pp[i][j + 1].d]);
  quads.sort(function(a, b){ return b[2] - a[2]; });
  var lx = -0.45, ly = -0.35, lz = 0.82, st = 2 * L / n;
  quads.forEach(function(q){ var a = q[0], b = q[1], z00 = Z[a][b], z10 = Z[a + 1][b], z11 = Z[a + 1][b + 1], z01 = Z[a][b + 1], zm = (z00 + z10 + z11 + z01) / 4;
    var gx = ((z10 - z00) + (z11 - z01)) / (2 * st) * zk, gy = ((z01 - z00) + (z11 - z10)) / (2 * st) * zk, nn = Math.sqrt(gx * gx + gy * gy + 1), sh = (-gx * lx - gy * ly + lz) / nn, br = 0.62 + 0.42 * Math.max(0, sh), col = cmap((zm - zr[0]) / (zr[1] - zr[0]));
    if (o.dark){ wireQuad(ctx, Pp, a, b, br, (zm - zr[0]) / (zr[1] - zr[0])); return; }
    ctx.beginPath(); ctx.moveTo(Pp[a][b].x, Pp[a][b].y); ctx.lineTo(Pp[a + 1][b].x, Pp[a + 1][b].y); ctx.lineTo(Pp[a + 1][b + 1].x, Pp[a + 1][b + 1].y); ctx.lineTo(Pp[a][b + 1].x, Pp[a][b + 1].y); ctx.closePath();
    ctx.fillStyle = "rgb(" + Math.min(255, Math.round(col[0] * br)) + "," + Math.min(255, Math.round(col[1] * br)) + "," + Math.min(255, Math.round(col[2] * br)) + ")"; ctx.fill(); ctx.strokeStyle = o.wire ? "rgba(15,27,45,.4)" : ctx.fillStyle; ctx.lineWidth = o.wire ? 0.8 : 0.7; ctx.stroke(); });
}
/* mode studio : facette presque noire (elle cache l'arrière, légèrement éclairée pour le volume) et arêtes claires,
   du bleu pâle (bas) au blanc (haut) */
function wireQuad(ctx, Pp, a, b, br, u){
  u = Math.max(0, Math.min(1, u)); var f = Math.max(0, br - 0.62) / 0.42;
  ctx.beginPath(); ctx.moveTo(Pp[a][b].x, Pp[a][b].y); ctx.lineTo(Pp[a + 1][b].x, Pp[a + 1][b].y); ctx.lineTo(Pp[a + 1][b + 1].x, Pp[a + 1][b + 1].y); ctx.lineTo(Pp[a][b + 1].x, Pp[a][b + 1].y); ctx.closePath();
  ctx.fillStyle = "rgb(" + Math.round(9 + 16 * f) + "," + Math.round(13 + 21 * f) + "," + Math.round(24 + 32 * f) + ")"; ctx.fill();
  ctx.strokeStyle = "rgba(" + Math.round(110 + 135 * u) + "," + Math.round(175 + 75 * u) + ",255," + (0.62 + 0.33 * f).toFixed(2) + ")"; ctx.lineWidth = 1.05; ctx.stroke();
}
var DK = {red:"#ff6b5e", blue:"#6aa8ff", amber:"#fbbf24", ink:"#e8eef8", grey:"#9fb0c8", line:"rgba(190,210,240,.30)", line2:"rgba(190,210,240,.14)"};
function box3(V, L, zlo, zhi){ var dk = V.dark && V.dark(), a = dk ? DK.line : "rgba(15,27,45,.28)", a2 = dk ? DK.line2 : "rgba(15,27,45,.12)", ax = dk ? DK.grey : "#5f6b7a", cs = [[-L, -L], [L, -L], [L, L], [-L, L]], i; for (i = 0; i < 4; i++){ var p = cs[i], q = cs[(i + 1) % 4]; V.line([p[0], p[1], zlo], [q[0], q[1], zlo], a, 1.2); V.line([p[0], p[1], zlo], [p[0], p[1], zhi], a2, 1); V.line([p[0], p[1], zhi], [q[0], q[1], zhi], a2, 1); }
  V.arrow([L, -L, zlo], [L + 0.9, -L, zlo], ax, 1.4, "x"); V.arrow([L, L, zlo], [L, L + 0.9, zlo], ax, 1.4, "y"); V.arrow([-L, -L, zlo], [-L, -L, zlo + (zhi - zlo) * 0.5], ax, 1.4, "z"); }
function fnOptions(keys){ return keys.map(function(k2){ return [k2, FUN[k2].nom]; }); }
function V3(k, c, hook, o){ o = o || {}; o.studio = true; c.cv.classList.add("sfa-studio-dark"); var V = U.View3(k, c, o); V.attach(hook);
  /* mode studio : molette ou pincement à deux doigts pour zoomer ; en mode normal la molette fait défiler la page, comme avant */
  function zoom(f){ V.zoom = Math.max(0.5, Math.min(3.5, V.zoom * f)); k.redraw(); }
  c.cv.addEventListener("wheel", function(e){ if (!V.dark()) return; e.preventDefault(); zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.004)); }, {passive:false});
  var tp = {}, d0 = 0;
  function td(){ var ks = Object.keys(tp); return ks.length === 2 ? Math.hypot(tp[ks[0]].x - tp[ks[1]].x, tp[ks[0]].y - tp[ks[1]].y) : 0; }
  c.cv.addEventListener("pointerdown", function(e){ if (e.pointerType !== "touch") return; tp[e.pointerId] = {x:e.clientX, y:e.clientY}; d0 = td(); });
  c.cv.addEventListener("pointermove", function(e){ if (!tp[e.pointerId]) return; tp[e.pointerId] = {x:e.clientX, y:e.clientY}; var d = td(); if (V.dark() && d0 > 0 && d > 0){ zoom(d / d0); d0 = d; } });
  function up(e){ delete tp[e.pointerId]; d0 = td(); } c.cv.addEventListener("pointerup", up); c.cv.addEventListener("pointercancel", up);
  return V; }

function setView(V, c, h1, L, zoom){ V.range = L * 1.55 / (zoom || 1); V.s = Math.min(c.W * (V.dark && V.dark() ? 0.42 : 0.5), h1 * 0.5) / V.range;   /* mode studio : un peu de marge à droite pour la flèche x */ V.yoff = h1 / 2 - c.H / 2 - 4; }
function zinfo(key, fn, V){ var zr = zrange(key, fn), zc = (zr[0] + zr[1]) / 2, zk = fn.L * 0.75 / Math.max(1e-9, (zr[1] - zr[0]) / 2); return {zr:zr, zc:zc, zk:zk, zlo:(zr[0] - zc) * zk - 0.05, zhi:(zr[1] - zc) * zk + 0.05}; }

/* ---------- 1. surface et courbes de niveau ---------- */
SFA.sim({
  id:"um-c10-surface-niveaux", ch:"c10", titre:"Une surface z = f(x ; y) et ses courbes de niveau", tag:"Surfaces et niveaux",
  resume:"Fais tourner la surface, coupe-la par un plan horizontal z = c : la trace est une courbe de niveau, et la carte du dessous est la vue de dessus.",
  but:"Choisis une fonction et fais tourner la surface en glissant la souris sur la partie haute. Le curseur règle la hauteur c du plan : son intersection avec la surface (en rouge) est la courbe de niveau f(x ; y) = c, reportée sur la carte. Clique sur la carte pour placer un point : c prend la valeur de f en ce point. Courbes serrées = pente forte.",
  aRetenir:"Le graphe de f est la surface z = f(x ; y). Une courbe de niveau est l'ensemble {(x ; y) : f(x ; y) = c} ; ses points ont tous la même altitude. Les courbes de niveau ne se coupent jamais (sauf aux points critiques) et sont serrées là où la surface est raide.",
  piege:"Une carte de niveaux n'est pas la surface : deux collines et deux cuvettes peuvent avoir des cartes qui se ressemblent. Il faut lire les valeurs des niveaux (ou la couleur) pour savoir si l'on monte ou on descend.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1.25}), h1 = 0, probe = {x:0.9, y:0.6}, lastKey = "";
    function setProbe(fn, p){ probe.x = Math.max(-fn.L, Math.min(fn.L, p.x)); probe.y = Math.max(-fn.L, Math.min(fn.L, p.y)); }
    var fsel = k.select("Fonction f(x ; y)", fnOptions(["gau", "par", "sel", "vag", "col", "puits", "plan"]), "gau", function(){ syncC(); });
    var cs = k.slider("Hauteur du plan : z = c", 0, 3, 0.02, 1.5, "");
    var tp = k.toggle("Montrer le plan z = c", true), tc = k.toggle("Courbe de niveau c (rouge)", true), tw = k.toggle("Quadrillage de la surface", false), tl = k.toggle("Plusieurs niveaux sur la carte", true);
    var lp = k.loop(function(dt){ var r = cs.el, mn = +r.min, mx = +r.max, v = cs.value + (mx - mn) * 0.12 * dt; if (v > mx) v = mn; cs.set(v); k.redraw(); });
    k.button("▶ Balayer le plan", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    var ro = k.readouts(["f au point cliqué", "Niveau c", "Point cliqué", "Altitude min ; max"]); var nt = k.note("", "ok");
    function syncC(){ var fn = FUN[fsel.value], zr = zrange(fsel.value, fn); cs.el.min = zr[0]; cs.el.max = zr[1]; cs.el.step = (zr[1] - zr[0]) / 100; cs.set(zr[0] + (zr[1] - zr[0]) * 0.45); setProbe(fn, probe); }
    syncC();
    var V = V3(k, c, function(t, pp){ if (t === "down" && pp.y > h1 + 2){ return true; } if (t === "drag" || t === "down"){ var fn = FUN[fsel.value], P = c._P; if (P && pp.y > h1){ setProbe(fn, {x:P.ix(pp.x), y:P.iy(pp.y)}); cs.set(fn.f(probe.x, probe.y)); } } return false; }, {az:0.8, el:0.62});
    k.draw(function(){
      c.clear(); V.halo(); var dk = V.dark(), ctx = c.ctx, W = c.W, H = c.H, key = fsel.value, fn = FUN[key], L = fn.L, zi = zinfo(key, fn), zr = zi.zr; h1 = dk ? H : Math.round(H * 0.54); setView(V, c, h1, L, dk ? V.zoom : 1); var cv = cs.value;
      box3(V, L, zi.zlo, zi.zhi); surf3(c, V, fn.f, L, zr, {zk:zi.zk, zc:zi.zc, n:dk ? 40 : 34, wire:tw.value, dark:dk});
      var Zg = gridVals(fn.f, L, 64), zcv = (cv - zi.zc) * zi.zk;
      if (tp.value){ V.poly([[-L, -L, zcv], [L, -L, zcv], [L, L, zcv], [-L, L, zcv]], dk ? "rgba(255,107,94,.10)" : "rgba(180,35,24,.13)", dk ? "rgba(255,107,94,.6)" : "rgba(180,35,24,.55)", 1.4); }
      if (tc.value){ segsAt(Zg, L, 64, cv).forEach(function(s){ V.line([s[0], s[1], zcv], [s[2], s[3], zcv], dk ? DK.red : C.red, 3); }); }
      var pz = fn.f(probe.x, probe.y); V.dot([probe.x, probe.y, (pz - zi.zc) * zi.zk], 5.5, "#fff"); V.dot([probe.x, probe.y, (pz - zi.zc) * zi.zk], 3.5, C.ink);
      if (dk){ ro.set(0, fx(pz, 3)); ro.set(1, fx(cv, 3)); return; }   /* mode studio : la surface seule */
      D.text(c, "Glisse pour faire tourner", 10, 14, {size:11, color:C.grey, align:"left"});
      /* carte */
      var P = mapP(c, 0, h1 + 6, W, H - h1 - 6, L); c._P = P; P.X0 = P.X; heat(c, P, fn.f, L, zr, key + "|h");
      if (tl.value){ var nl = 9, q; for (q = 1; q < nl; q++){ var lv = zr[0] + (zr[1] - zr[0]) * q / nl; drawSegs(c, P, segsAt(Zg, L, 64, lv), "rgba(255,255,255,.55)", 1); } }
      if (tc.value) drawSegs(c, P, segsAt(Zg, L, 64, cv), C.red, 3);
      mapFrame(c, P, L); D.dot(c, P.X(probe.x), P.Y(probe.y), 6.5, "#fff"); D.dot(c, P.X(probe.x), P.Y(probe.y), 4, C.ink);
      colorbar(c, Math.min(W - 26, P.X(L) + 26), P.Y(L) + 14, 12, P.Y(-L) - P.Y(L) - 28, zr);
      D.text(c, "Carte des niveaux", 10, h1 + 20, {size:11, color:C.grey, align:"left"}); D.text(c, "(clique pour placer", 10, h1 + 34, {size:10, color:C.grey, align:"left"}); D.text(c, "un point)", 10, h1 + 46, {size:10, color:C.grey, align:"left"});
      ro.set(0, fx(pz, 3)); ro.set(1, fx(cv, 3)); ro.set(2, "(" + fx(probe.x, 2) + " ; " + fx(probe.y, 2) + ")"); ro.set(3, fx(zr[0], 2) + " ; " + fx(zr[1], 2));
      var empty = segsAt(Zg, L, 64, cv).length === 0;
      nt.set(empty ? "Aucun point de la fenêtre n'a l'altitude c = " + fx(cv, 2) + " : la courbe de niveau est vide." : key === "plan" ? "Pour un plan, les courbes de niveau sont des droites parallèles régulièrement espacées." : key === "sel" ? "Au niveau c = 0, la courbe de niveau est formée de deux droites qui se croisent (y = ±x) : c'est le point-selle." : "La courbe rouge est l'ensemble des points (x ; y) tels que f(x ; y) = " + fx(cv, 2) + ".", empty ? "warn" : "ok");
    });
  }
});

/* ---------- 2. dérivées partielles ---------- */
function graph1(c, bx, by, bw, bh, f, x0, x1, xp, col, name, h, sec){
  var ctx = c.ctx, i, n = 80, ys = [], mn = 1e9, mx = -1e9, fp = f(xp), dfp = (f(xp + 1e-4) - f(xp - 1e-4)) / 2e-4;
  for (i = 0; i <= n; i++){ var v = f(x0 + (x1 - x0) * i / n); ys.push(v); mn = Math.min(mn, v); mx = Math.max(mx, v); } var pad = (mx - mn) * 0.18 + 0.1; mn -= pad; mx += pad;
  var X = function(x){ return bx + 26 + (x - x0) / (x1 - x0) * (bw - 38); }, Y = function(y){ return by + bh - 20 - (y - mn) / (mx - mn) * (bh - 40); };
  ctx.save(); ctx.strokeStyle = C.light; ctx.lineWidth = 1; ctx.strokeRect(bx + 4, by + 4, bw - 8, bh - 8); if (mn < 0 && mx > 0){ ctx.strokeStyle = "#cfd5dd"; ctx.beginPath(); ctx.moveTo(bx + 26, Y(0)); ctx.lineTo(bx + bw - 12, Y(0)); ctx.stroke(); }
  ctx.beginPath(); ctx.rect(bx + 5, by + 5, bw - 10, bh - 10); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ys.forEach(function(v, j){ var xx = X(x0 + (x1 - x0) * j / n), yy = Y(v); if (j) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }); ctx.stroke();
  var a = Math.max(x0, xp - 0.9), b = Math.min(x1, xp + 0.9); ctx.strokeStyle = C.amber; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(a), Y(fp + dfp * (a - xp))); ctx.lineTo(X(b), Y(fp + dfp * (b - xp))); ctx.stroke();
  if (sec && xp + h <= x1 + 1e-9){ var f2 = f(xp + h), sl = (f2 - fp) / h; ctx.strokeStyle = C.violet; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(a), Y(fp + sl * (a - xp))); ctx.lineTo(X(b + h), Y(fp + sl * (b + h - xp))); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = C.violet; ctx.beginPath(); ctx.arc(X(xp + h), Y(f2), 4, 0, 7); ctx.fill(); }
  ctx.restore(); D.dot(c, X(xp), Y(fp), 6, col); D.text(c, name, bx + 14, by + 16, {size:11, color:col, align:"left"}); D.text(c, "pente = " + fx(dfp, 3), bx + bw - 12, by + 16, {size:11, color:C.amber, align:"right"});
  return {X:X, ix:function(px){ return x0 + (px - bx - 26) / (bw - 38) * (x1 - x0); }};
}
SFA.sim({
  id:"um-c10-derivees-partielles", ch:"c10", titre:"Dérivées partielles : deux coupes, deux pentes, un plan tangent", tag:"Dérivées partielles",
  resume:"Fixe y et la surface devient une courbe en x dont la pente est ∂f/∂x ; fixe x et c'est ∂f/∂y. Les deux tangentes engendrent le plan tangent.",
  but:"Place le point (x₀ ; y₀) avec les curseurs ou en glissant la souris sur un des deux petits graphes du bas. La coupe rouge est la courbe z = f(x ; y₀), la coupe bleue z = f(x₀ ; y). Active la sécante et diminue le pas h : le quotient (f(x₀ + h ; y₀) − f(x₀ ; y₀))/h tend vers ∂f/∂x.",
  aRetenir:"∂f/∂x (x₀ ; y₀) = lim f(x₀ + h ; y₀) − f(x₀ ; y₀) sur h quand h → 0 : on dérive par rapport à x en traitant y comme une constante. Plan tangent : z = f₀ + ∂f/∂x·(x − x₀) + ∂f/∂y·(y − y₀). Il approxime f près du point.",
  piege:"Les deux dérivées partielles existent parfois sans que f soit différentiable (le plan tangent peut ne pas exister). Et ∂f/∂x n'est pas la pente « dans la direction de la plus grande pente » : celle-ci est donnée par le gradient (voir la simulation suivante).",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1.25}), h1 = 0, gl = null, gr = null;
    var fsel = k.select("Fonction f(x ; y)", fnOptions(["gau", "par", "sel", "vag", "col", "puits"]), "col", function(){ fix(); });
    var sx = k.slider("x₀", -3, 3, 0.05, 0.6, ""), sy = k.slider("y₀", -3, 3, 0.05, 0.4, ""), sh = k.slider("Pas h de la sécante", 0.05, 1.5, 0.05, 0.6, "");
    var tc = k.toggle("Coupes z = f(x ; y₀) et z = f(x₀ ; y)", true), tt = k.toggle("Plan tangent", true), ts = k.toggle("Sécante de pas h (violet)", false);
    var ro = k.readouts(["f(x₀ ; y₀)", "∂f/∂x", "∂f/∂y", "Quotient (f(x₀ + h ; y₀) − f₀)/h", "Plan tangent"]); var nt = k.note("", "ok");
    function fix(){ var L = FUN[fsel.value].L; sx.el.min = -L; sx.el.max = L; sy.el.min = -L; sy.el.max = L; sx.set(Math.max(-L, Math.min(L, sx.value))); sy.set(Math.max(-L, Math.min(L, sy.value))); } fix();
    var V = V3(k, c, function(t, pp){ if (t === "down" && pp.y > h1) return true; if ((t === "drag" || t === "down") && pp.y > h1){ var L = FUN[fsel.value].L; if (pp.x < c.W / 2 && gl) sx.set(Math.max(-L, Math.min(L, gl.ix(pp.x)))); else if (gr) sy.set(Math.max(-L, Math.min(L, gr.ix(pp.x)))); } return false; }, {az:0.85, el:0.55});
    k.draw(function(){
      c.clear(); V.halo(); var dk = V.dark(), ctx = c.ctx, W = c.W, H = c.H, key = fsel.value, fn = FUN[key], L = fn.L, zi = zinfo(key, fn), zr = zi.zr, x0 = sx.value, y0 = sy.value; h1 = dk ? H : Math.round(H * 0.58); setView(V, c, h1, L, dk ? V.zoom : 1);
      var f = fn.f, f0 = f(x0, y0), g = fd1(f, x0, y0), zz = function(z){ return (z - zi.zc) * zi.zk; }, i, n = 60;
      box3(V, L, zi.zlo, zi.zhi); surf3(c, V, f, L, zr, {zk:zi.zk, zc:zi.zc, n:dk ? 40 : 32, dark:dk});
      if (tt.value){ var w = Math.min(0.8, L * 0.3), pts = [[-w, -w], [w, -w], [w, w], [-w, w]].map(function(q){ return [x0 + q[0], y0 + q[1], zz(f0 + g[0] * q[0] + g[1] * q[1])]; }); V.poly(pts, dk ? "rgba(251,191,36,.22)" : "rgba(180,83,9,.30)", dk ? "rgba(251,191,36,.95)" : "rgba(180,83,9,.9)", 1.6); }
      if (tc.value){ for (i = 0; i < n; i++){ var xa = -L + 2 * L * i / n, xb = -L + 2 * L * (i + 1) / n; V.line([xa, y0, zz(f(xa, y0))], [xb, y0, zz(f(xb, y0))], dk ? DK.red : C.red, 3); V.line([x0, xa, zz(f(x0, xa))], [x0, xb, zz(f(x0, xb))], dk ? DK.blue : C.blue, 3); }
        var a = Math.min(0.9, L * 0.4); V.line([x0 - a, y0, zz(f0 - g[0] * a)], [x0 + a, y0, zz(f0 + g[0] * a)], dk ? "#ffc2bb" : "#7f1d1d", 2.2, [5, 3]); V.line([x0, y0 - a, zz(f0 - g[1] * a)], [x0, y0 + a, zz(f0 + g[1] * a)], dk ? "#c4dcff" : "#1e3a8a", 2.2, [5, 3]); }
      V.dot([x0, y0, zz(f0)], 6.5, "#fff"); V.dot([x0, y0, zz(f0)], 4, C.ink);
      if (dk){ ro.set(0, fx(f0, 3)); ro.set(1, fx(g[0], 3)); ro.set(2, fx(g[1], 3)); return; }   /* mode studio : la surface seule */
      D.text(c, "Glisse pour faire tourner", 10, 14, {size:11, color:C.grey, align:"left"});
      var by = h1 + 4, bh = H - by - 2; gl = graph1(c, 0, by, W / 2, bh, function(x){ return f(x, y0); }, -L, L, x0, C.red, "coupe y = y₀", sh.value, ts.value); gr = graph1(c, W / 2, by, W / 2, bh, function(y){ return f(x0, y); }, -L, L, y0, C.blue, "coupe x = x₀", 0, false);
      var q = (f(x0 + sh.value, y0) - f0) / sh.value; ro.set(0, fx(f0, 3)); ro.set(1, fx(g[0], 3)); ro.set(2, fx(g[1], 3)); ro.set(3, fx(q, 3)); ro.set(4, "z = " + fx(f0, 2) + (g[0] >= 0 ? " + " : " − ") + fx(Math.abs(g[0]), 2) + "(x − " + fx(x0, 2) + ")" + (g[1] >= 0 ? " + " : " − ") + fx(Math.abs(g[1]), 2) + "(y − " + fx(y0, 2) + ")");
      nt.set(Math.abs(g[0]) < 0.02 && Math.abs(g[1]) < 0.02 ? "Les deux dérivées partielles sont (presque) nulles : le plan tangent est horizontal, c'est un point critique (sommet, creux ou col)." : "La tangente rouge a pour pente ∂f/∂x = " + fx(g[0], 2) + " ; la bleue ∂f/∂y = " + fx(g[1], 2) + ". " + (ts.value ? "Le quotient avec h = " + fx(sh.value, 2) + " vaut " + fx(q, 2) + " : il se rapproche de ∂f/∂x quand h diminue." : ""), "ok");
    });
  }
});

/* ---------- 3. gradient et dérivée directionnelle ---------- */
var GM = {};
function maxGrad(key, fn){ if (GM[key]) return GM[key]; var m = 1e-6, n = 30, i, j; for (i = 0; i <= n; i++) for (j = 0; j <= n; j++){ var g = fd1(fn.f, -fn.L + 2 * fn.L * i / n, -fn.L + 2 * fn.L * j / n); m = Math.max(m, Math.hypot(g[0], g[1])); } GM[key] = m; return m; }
function arrowMap(c, P, x0, y0, x1, y1, col, w, lab){ D.arrow(c, P.X(x0), P.Y(y0), P.X(x1), P.Y(y1), col, w); if (lab){ var dx = P.X(x1) - P.X(x0), dy = P.Y(y1) - P.Y(y0), l = Math.hypot(dx, dy) || 1; D.text(c, lab, P.X(x1) + dx / l * 14, P.Y(y1) + dy / l * 14, {size:13, color:col, bg:"rgba(255,255,255,.75)"}); } }
/* <v8 um-c10-gradient-directionnelle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un relief en plaques empilées (le bord de chaque plaque est une courbe de niveau), un piquet, sa boussole et deux flèches horizontales : u (bleu) et ∇f (rouge) ; dessous, la carte vue d'en haut et la pente selon la direction */
var Q = D.Q, H = 620, BLEU = "#1a5fa8", ROUGE = "#c8372d", NP = 12, HZ = 0.78, RAD = Math.PI / 180;
/* contours fermés de la région f ≥ lev dans le carré [−L ; L]² (marches de carrés, le bord du carré ferme les contours) */
function grille(f, L, n){ var Z = [], i, j; for (i = 0; i <= n; i++){ Z.push([]); for (j = 0; j <= n; j++) Z[i].push(f(-L + 2 * L * i / n, -L + 2 * L * j / n)); } return Z; }
function boucles(Z, L, n, lev){ var PT = {}, NB = {}, out = [], i, j, lo = lev - 1e7;
  function z(i, j){ return i < 0 || j < 0 || i > n || j > n ? lo : Z[i][j]; }
  function cr(i, j, d){ var id = ((i + 2) * (n + 5) + j + 2) * 2 + d; if (!PT[id]){ var a = z(i, j), b = d ? z(i, j + 1) : z(i + 1, j), t = (lev - a) / (b - a); PT[id] = [-L + 2 * L * (i + (d ? 0 : t)) / n, -L + 2 * L * (j + (d ? t : 0)) / n]; NB[id] = []; } return id; }
  function lie(p, q){ NB[p].push(q); NB[q].push(p); }
  for (i = -1; i <= n; i++) for (j = -1; j <= n; j++){ var a = z(i, j) >= lev, b = z(i + 1, j) >= lev, c2 = z(i + 1, j + 1) >= lev, d = z(i, j + 1) >= lev, E = []; if (a === b && b === c2 && c2 === d) continue;
    if (a !== b) E.push(cr(i, j, 0)); if (b !== c2) E.push(cr(i + 1, j, 1)); if (d !== c2) E.push(cr(i, j + 1, 0)); if (a !== d) E.push(cr(i, j, 1));
    if (E.length === 2) lie(E[0], E[1]); else { var m = (z(i, j) + z(i + 1, j) + z(i + 1, j + 1) + z(i, j + 1)) / 4 >= lev; if (m === a){ lie(E[0], E[1]); lie(E[2], E[3]); } else { lie(E[0], E[3]); lie(E[1], E[2]); } } }
  var vu = {}; Object.keys(PT).forEach(function(k0){ if (vu[k0]) return; var P = [], k1 = +k0, pr = -1; while (!vu[k1]){ vu[k1] = 1; P.push(PT[k1]); var q = NB[k1], nx = q[0] === pr && q.length > 1 ? q[1] : q[0]; if (vu[nx] && q.length > 1 && !vu[q[1]]) nx = q[1]; pr = k1; k1 = nx; } if (P.length > 2) out.push(P); }); return out; }
var TE = ["#86b97c", "#a9c682", "#d5cd8b", "#dcb877", "#c98f5c", "#b87950", "#efe6d8"];
function teinte(u, n){ u = D.clamp(u, 0, 1) * (TE.length - 1); var i = Math.min(TE.length - 2, Math.floor(u)), c = D.mix(TE[i], TE[i + 1], u - i); return n ? D.mix(c, "#0c1a30", 0.42) : c; }
/* demi-largeur montrée : plus serrée autour des collines */
var CA = {}, DL = {col:2.6, gau:2.5, par:2.2, sel:2.2, vag:3.2, puits:1.8, plan:2.6};
function relief(key){ if (CA[key]) return CA[key]; var fn = {f:FUN[key].f, L:DL[key]}, n = 72, Z = grille(fn.f, fn.L, n), zr = zrange("G" + key, fn), P = [], k; for (k = 1; k < NP; k++) P.push(boucles(Z, fn.L, n, zr[0] + (zr[1] - zr[0]) * k / NP)); return (CA[key] = {Z:Z, n:n, L:fn.L, f:fn.f, zr:zr, P:P, mg:maxGrad("G" + key, fn)}); }
SFA.sim({
  id:"um-c10-gradient-directionnelle", ch:"c10", titre:"Le gradient : la direction de plus forte montée", tag:"Gradient",
  resume:"En chaque point, ∇f montre la montée la plus raide, à angle droit de la courbe de niveau ; dans la direction u, la pente vaut ∇f·u.",
  but:"Glisse la maquette pour la tourner : le bord de chaque plaque est une courbe de niveau. Déplace le piquet sur le relief ou sur la carte, et tourne la flèche bleue u avec l'angle θ ou sur la courbe du bas : elle donne la pente dans chaque direction. Lance la montée : le piquet suit ∇f et coupe les niveaux à angle droit.",
  aRetenir:"∇f = (∂f/∂x ; ∂f/∂y). Dérivée dans la direction du vecteur unitaire u : D_u f = ∇f·u = ‖∇f‖ cos α (α = angle entre u et ∇f). Elle est maximale (= ‖∇f‖) pour u = ∇f/‖∇f‖, minimale pour −∇f, nulle le long de la courbe de niveau (u ⟂ ∇f).",
  piege:"Le gradient est un vecteur du plan de départ (x ; y), pas de l'espace (x ; y ; z) : il indique la direction à prendre sur la carte, il n'est pas tangent à la surface. C'est pour cela que les flèches du piquet sont horizontales. Et u doit être unitaire pour que D_u f soit une vraie pente.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, mem = {}, mem2 = {}, orb = Q.orbite(c), p = {x:0.8, y:0.7}, trail = [], mode = 0, own = "", ang = 40, trace = null, cn = {};
    var fsel = k.select("Fonction f(x ; y)", fnOptions(["col", "gau", "par", "sel", "vag", "puits", "plan"]), "col", function(){ var L = DL[fsel.value]; stop(); p.x = D.clamp(p.x, -L, L); p.y = D.clamp(p.y, -L, L); trail = []; });
    var th = k.slider("Direction de u : θ", 0, 360, 1, 40, "°", function(){ stop(); mode = 0; });
    k.button("▶ Monter (suivre +∇f)", function(){ marche(1); }, true); k.button("▶ Descendre (suivre −∇f)", function(){ marche(-1); });
    k.button("Aligner u sur ∇f", function(){ stop(); mode = 0; var g = gr(p); if (Math.hypot(g[0], g[1]) > 1e-3) th.set(Math.round((Math.atan2(g[1], g[0]) / RAD + 360) % 360)); ang = +th.value; });
    var demo = D.demo(k, function(){ fsel.set("col"); orb.remet(); mode = 0; drive(0); }), ro = k.readouts(["Gradient ∇f", "Sa longueur ‖∇f‖", "Pente selon u : ∇f·u", "Angle entre u et ∇f"]), nt = D.note(k);
    function R(){ return relief(fsel.value); } function gr(q){ return fd1(FUN[fsel.value].f, q.x, q.y); }
    function stop(){ if (demo.on){ trail = []; } demo.stop(); ang = +th.value; trace = null; }
    function marche(s){ var l = demo.on; stop(); if (mode === s && !l){ mode = 0; return; } mode = s; var g = gr(p); if (Math.hypot(g[0], g[1]) < 0.05){ p.x += 0.06 * Math.cos(ang * RAD); p.y += 0.06 * Math.sin(ang * RAD); } trail = [[p.x, p.y]]; }
    /* ---- chemins de la démo (f = deux collines) ---- */
    var ch = null; function chemins(){ if (ch) return ch; var f = FUN.col.f, q = {x:0.8, y:0.7}, lev = f(0.8, 0.7), A = [[0.8, 0.7]], h = 0.01, i, g, n; for (i = 0; i < 900; i++){ g = fd1(f, q.x, q.y); n = Math.hypot(g[0], g[1]); var mx = q.x - g[1] / n * h / 2, my = q.y + g[0] / n * h / 2; g = fd1(f, mx, my); n = Math.hypot(g[0], g[1]); q = {x:q.x - g[1] / n * h, y:q.y + g[0] / n * h}; g = fd1(f, q.x, q.y); n = g[0] * g[0] + g[1] * g[1]; var e = (lev - f(q.x, q.y)) / n; q.x += g[0] * e; q.y += g[1] * e; A.push([q.x, q.y]); if (i > 60 && Math.hypot(q.x - 0.8, q.y - 0.7) < h * 0.8) break; }
      A.push([0.8, 0.7]); var B = [[2.1, 1.7]]; q = {x:2.1, y:1.7}; for (i = 0; i < 900; i++){ g = fd1(f, q.x, q.y); n = Math.hypot(g[0], g[1]); if (n < 0.05) break; q = {x:q.x + g[0] / n * h, y:q.y + g[1] / n * h}; B.push([q.x, q.y]); } return (ch = {tour:A, mont:B}); }
    function sur(A, u){ var z = D.clamp(u, 0, 1) * (A.length - 1), i = Math.min(A.length - 2, Math.floor(z)); return {x:D.lerp(A[i][0], A[i + 1][0], z - i), y:D.lerp(A[i][1], A[i + 1][1], z - i)}; }
    function dir(q, d){ var g = gr(q); return (Math.atan2(g[1], g[0]) / RAD + d + 720) % 360; }
    function drive(t){ var C = chemins(), z0 = {x:0.8, y:0.7}, a0 = dir(z0, 0); trail = []; trace = null; p = z0;
      if (t < 12.6){ ang = D.lerp(40, a0, D.ease(D.u(t, 0, 7.4)) * 0.45 + D.u(t, 0, 7.4) * 0.55); trace = t < 7.4 ? ang : null; }
      else if (t < 17.8){ ang = (a0 + 90 * D.ease(D.u(t, 12.6, 13.2))) % 360; if (t > 13.3){ p = sur(C.tour, D.ease(D.u(t, 13.3, 17.4)) * 0.5 + D.u(t, 13.3, 17.4) * 0.5); ang = dir(p, 90); } }
      else { var v = t < 22.4 ? D.u(t, 17.85, 22.2) : D.lerp(1, 0.56, D.ease(D.u(t, 22.5, 23.4))); p = sur(C.mont, v); ang = dir(v > 0.985 ? sur(C.mont, 0.985) : p, 0); var n = Math.round((t < 22.4 ? v : 1) * (C.mont.length - 1)); trail = C.mont.slice(0, n + 1); }
      th.set(Math.round(ang)); }
    var TI = [[0, "Par où ça monte le plus ?", ""], [3.2, [["On tourne : "], ["la pente change", BLEU]], ["en bas : la pente dans chaque direction"]],
      [7.4, [["La plus raide : "], ["1,69", ROUGE]], ["c'est la longueur de la flèche rouge : le gradient ∇f", "la flèche rouge : le gradient ∇f"]],
      [12.6, [["À 90° du gradient : "], ["pente nulle", BLEU]], ["on fait le tour de la colline sans monter", "on fait le tour sans monter"]],
      [17.8, [["On suit le gradient "], ["jusqu'en haut", ROUGE]], ["il coupe les courbes de niveau à angle droit", "il coupe les niveaux à angle droit"]],
      [22.5, "Le gradient montre", "", [["la montée la plus raide", ROUGE]]]];
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var q = V.pt(e), m = G.m, g = G.g; if (!m) return; var L = R().L, dp = Math.min(Math.hypot(q.x - G.h[0], q.y - G.h[1]), Math.hypot(q.x - G.b[0], q.y - G.b[1])), du = Math.hypot(q.x - G.u[0], q.y - G.u[1]), mp = m.P(p.x, p.y), mi = m.I(q.x, q.y), dc = Math.hypot(q.x - mp[0], q.y - mp[1]);
      var z = du < 15 && du < dc ? "u" : Math.max(Math.abs(mi[0]), Math.abs(mi[1])) < L * 1.06 ? "m" : g && D.inBox([g.L, g.T, g.R, g.B], q, 14) ? "g" : q.y < G.y0 && dp < 24 ? "p" : q.y >= G.y0 ? "c" : "";
      if (type === "move"){ c.cv.style.cursor = z === "g" ? "ew-resize" : z === "c" ? "default" : "grab"; if (!orb.tient) return; }
      if (!own && orb.geste(type, q, !!z)) return; if (type === "down"){ own = z === "c" ? "" : z; if (own){ stop(); mode = 0; if (own === "p" || own === "m") trail = []; } }
      if (own && (type === "down" || type === "drag")){ if (own === "m"){ p.x = D.clamp(mi[0], -L, L); p.y = D.clamp(mi[1], -L, L); } if (own === "p" && type === "drag"){ var w = G.Y.inv(q.x, q.y + (G.b[1] - G.h[1]) * 0.5, G.c); p.x = D.clamp(w[1] * L, -L, L); p.y = D.clamp(w[0] * L, -L, L); }
        if (own === "g"){ th.set(Math.round(D.clamp(g.ix(q.x), 0, 360))); ang = +th.value; } if (own === "u" && type === "drag"){ th.set(Math.round((Math.atan2(mi[1] - p.y, mi[0] - p.x) / RAD + 360) % 360)); ang = +th.value; } }
      if (type === "up") own = ""; });
    function pas(dt){ if (!mode) return; var g = gr(p), n = Math.hypot(g[0], g[1]), L = R().L, s = 0.8 * dt * mode * L / 3.4; if (n < 0.03 * Math.min(1, R().mg)){ mode = 0; return; } p.x += g[0] / n * s; p.y += g[1] / n * s; if (Math.abs(p.x) > L || Math.abs(p.y) > L){ p.x = D.clamp(p.x, -L, L); p.y = D.clamp(p.y, -L, L); mode = 0; } trail.push([p.x, p.y]); if (trail.length > 1200) trail.shift(); }
    /* flèche pleine cernée : lisible sur toutes les plaques */
    function fl2(ctx, x0, y0, x1, y1, col, w, bord){ var l = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), e = Math.min(l, 8 + 1.7 * w), b = Math.min(4 + 0.85 * w, e * 0.62); if (l < 2) return; ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(l - e, -w / 2); ctx.lineTo(l - e, -b); ctx.lineTo(l, 0); ctx.lineTo(l - e, b); ctx.lineTo(l - e, w / 2); ctx.lineTo(0, w / 2); ctx.closePath(); ctx.lineJoin = "round"; ctx.strokeStyle = bord; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), r = R(), L = r.L, f = r.f, zr = r.zr, dz = HZ / NP, st = (zr[1] - zr[0]) / NP, g = gr(p), ng = Math.hypot(g[0], g[1]), plat = ng < 0.03 * Math.min(1, r.mg), al = ang * RAD, u = [Math.cos(al), Math.sin(al)], dv = g[0] * u[0] + g[1] * u[1], sait = !on || t >= 7.4, ca = plat ? 0 : D.clamp(dv / ng, -1, 1), aa = Math.acos(ca) / RAD, ph = Math.atan2(g[1], g[0]);
      if (Math.abs(ca) < 0.009) dv = 0; Q.fond(ctx, c.W, c.H); var y0 = G.y0 = mob ? 372 : 420;

      /* hauteur du relief en escalier, adoucie au passage d'une plaque à la suivante */
      function ht(x, y){ var q = (f(x, y) - zr[0]) / st, i = D.clamp(Math.floor(q + 1e-9), 0, NP - 1); return (i + (i < NP - 1 ? D.ease((q - i - 0.75) / 0.25) : 0)) * dz; }
      function hc(x, y){ return D.clamp((f(x, y) - zr[0]) / st - 0.3, 0, NP - 1) * dz; }
      var co = [[-1, -1], [1, -1], [1, 1], [-1, 1]], pts = r.Z.reduce(function(A, l, i){ if (i % 9 === 0) l.forEach(function(z, j){ if (j % 9 === 0) A.push([(2 * j / r.n - 1) * 1.05, (2 * i / r.n - 1) * 1.05, D.clamp((z - zr[0]) / st, 0, NP - 1) * dz]); }); return A; }, []).concat(co.map(function(q){ return [q[0] * 1.06, q[1] * 1.06, -0.16]; }));
      var Y = Q.cadre(W / 3.66, W / 2, (78 + y0) / 2, dk, {a:orb.a + 1e-6, e:orb.e}, pts, W, 80, y0 - 10, 8); G.Y = Y; function I(x, y, z){ return Y.I(y / L, x / L, z); }
      var vd = [Math.sin(Math.PI / 4 + orb.a), Math.cos(Math.PI / 4 + orb.a)], te = Math.tan(0.6154797 + orb.e); function vu(x, y, z){ for (var s = 0.03; s < 1.1; s += 0.045){ var xx = x + vd[1] * s * L, yy = y + vd[0] * s * L; if (Math.abs(xx) > L || Math.abs(yy) > L || z + s * te > HZ) return true; if (ht(xx, yy) > z + s * te + 0.02) return false; } return true; }
      function suite(P, z, col, w, tous){ var B = []; function fl(){ if (B.length > 1) D.line(ctx, B, col, w); B = []; } P.forEach(function(q){ var zz = z == null ? hc(q[0], q[1]) : z; if (tous || vu(q[0], q[1], zz)) B.push(I(q[0], q[1], zz)); else fl(); }); fl(); }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, fsel.value, function(x){ Y.socle(x, -1, 1, -1, 1, {sol:teinte(0, dk), ep:0.14});
          r.P.forEach(function(LB, i){ var z1 = (i + 1) * dz, col = teinte((i + 1) / (NP - 1), dk), cs = D.shade(col, -0.30), e = Math.max(2, Math.ceil(dz * Y.vz / 1.2)), j; function tr(z){ x.beginPath(); LB.forEach(function(P){ P.forEach(function(q, m){ var s = I(q[0], q[1], z); x[m ? "lineTo" : "moveTo"](s[0], s[1]); }); x.closePath(); }); }
            if (i < NP){ x.save(); x.globalAlpha = 0.13; x.translate(3, 2.5); tr(z1 - dz); x.fillStyle = "#1c2b12"; x.fill("evenodd"); x.restore(); } x.fillStyle = cs; for (j = 0; j < e; j++){ tr(z1 - dz + dz * j / e); x.fill("evenodd"); } tr(z1); x.fillStyle = col; x.fill("evenodd"); x.strokeStyle = D.shade(col, dk ? 0.18 : 0.38); x.lineWidth = 1; x.stroke(); }); });
        /* axes, sur la tranche du socle */
        var ax = dk ? "#b9cdea" : "#2c5d96", oa = 1.13 + Math.max(0, -orb.e) * 0.9 + Math.abs(orb.a) * 0.12; [["x", [oa, 0.30], [oa, 0.86]], ["y", [0.30, oa], [0.86, oa]]].forEach(function(q){ Y.fleche(ctx, [q[1][0], q[1][1], -0.1], [q[2][0], q[2][1], -0.1], 2, ax); var s = Y.I(q[2][0] + (q[0] === "y" ? 0.10 : 0.02), q[2][1] + (q[0] === "x" ? 0.10 : 0.02), -0.1); D.T(ctx, q[0], s[0], s[1], {s:16, w:800, c:ax}); });
        /* courbe de niveau qui passe par le piquet */
        var cle = fsel.value + p.x.toFixed(3) + "/" + p.y.toFixed(3); if (cn.k !== cle){ cn.k = cle; var lv = f(p.x, p.y); cn.P = lv > zr[0] + st * 0.02 && lv < zr[1] - st * 0.02 ? boucles(r.Z, L, r.n, lv) : []; }
        var B = I(p.x, p.y, ht(p.x, p.y)), zp = ht(p.x, p.y), tg = on ? D.u(t, 12.6, 13.1) * (1 - D.u(t, 22.5, 22.8)) : 1;
        if (tg > 0 && fsel.value !== "plan"){ ctx.save(); ctx.globalAlpha = tg; cn.P.forEach(function(q){ var P = q.concat([q[0]]).map(function(z){ return Math.max(Math.abs(z[0]), Math.abs(z[1])) > L * 0.995 ? null : z; }), B2 = []; P.concat([null]).forEach(function(z){ if (z) B2.push(z); else { if (B2.length > 1){ suite(B2, zp + 0.004, "#ffffff", 4.5); suite(B2, zp + 0.004, "#13233a", 1.8); } B2 = []; } }); }); ctx.restore(); }
        if (trail.length > 1){ suite(trail, null, "#ffffff", 6); suite(trail, null, ROUGE, 3.2); }
        /* piquet, boussole (cercle de rayon 1), flèches horizontales */
        var hp = 0.07, T = I(p.x, p.y, zp + hp), sg = Math.min(1, 1.9 / r.mg), one = 1, gx = p.x + g[0] * sg, gy = p.y + g[1] * sg, zt = zp + hp, sb = Y.I(0, 0, 0); G.h = T; G.b = B; G.c = zp + hp * 0.5; if (L < 3) one = L / 3.2;
        Y.disque(ctx, p.y / L, p.x / L, zp + 0.002, 0.07, "#0b1a2e", 0.35); Y.tige(ctx, [p.y / L, p.x / L, zp], [p.y / L, p.x / L, zt], 0.028, dk ? "#dbe7f7" : "#33475f");
        Y.disque(ctx, p.y / L, p.x / L, zt, one / L, dk ? "#9cc3f5" : "#ffffff", dk ? 0.16 : 0.40); Y.plan(ctx, [p.y / L, p.x / L, zt], [1 / L, 0, 0], [0, 1 / L, 0], function(x){ x.beginPath(); x.arc(0, 0, one, 0, 6.2832); x.restore(); x.save(); x.strokeStyle = dk ? "#cfe0f6" : BLEU; x.lineWidth = 1.5; x.stroke(); });
        if (sait && !plat){ var d0 = ph, d1 = ((al - ph) % 6.2832 + 9.4248) % 6.2832 - 3.1416, A = [T]; for (var i = 0; i <= 20; i++){ var w = d0 + d1 * i / 20; A.push(I(p.x + Math.cos(w) * one * 0.55, p.y + Math.sin(w) * one * 0.55, zt)); } ctx.beginPath(); A.forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = "rgba(224,138,30,.45)"; ctx.fill(); }
        var cb = dk ? "#7db2ff" : BLEU, cr = dk ? "#ff8a80" : ROUGE, ag = on ? D.u(t, 7.4, 8) : 1, U = I(p.x + u[0] * one, p.y + u[1] * one, zt), E = I(gx, gy, zt), lo = Math.hypot(E[0] - T[0], E[1] - T[1]);
        function fleche(z, col, w){ var q = Y.I(z[0], z[1], z[2]); fl2(ctx, T[0], T[1], q[0], q[1], col, w, dk ? "#0c1830" : "#ffffff"); }
        var lu = Math.hypot(U[0] - T[0], U[1] - T[1]), FL = [function(){ if (!plat && ag > 0 && lo > 3){ ctx.save(); ctx.globalAlpha = ag; fleche([gy / L, gx / L, zt], cr, 6); ctx.restore(); } }, function(){ fleche([(p.y + u[1] * one) / L, (p.x + u[0] * one) / L, zt], cb, 4.5); }]; if (lo < lu) FL.reverse(); FL.forEach(function(z){ z(); });
        D.disc(ctx, T[0], T[1], 6.5, dk ? "#0c1830" : "#ffffff"); D.disc(ctx, T[0], T[1], 4.6, dk ? "#ffffff" : "#13233a"); if (!on) D.appel(ctx, T[0], T[1], 9, dk ? "#ffffff" : "#13233a", T0);
        function nom(s, q, col, w, cote){ var l = Math.hypot(q[0] - T[0], q[1] - T[1]) || 1, dx = (q[0] - T[0]) / l, dy = (q[1] - T[1]) / l; if (cote){ var sy = (dx > 0 ? 1 : -1) * cote; D.T(ctx, s, q[0] - dx * 12 - dy * 17 * sy, q[1] - dy * 12 + dx * 17 * sy, {s:18, w:800, c:col, halo:dk ? "#0c1830" : "#ffffff", hw:4}); return; } D.T(ctx, s, D.clamp(q[0] + dx * w, 20, W - 20), Math.max(90, q[1] + dy * 14), {s:18, w:800, c:col, halo:dk ? "#0c1830" : "#ffffff", hw:4}); }
        var cot = !plat && ag > 0.5 && ca > 0.8 && lo > 3; if (!plat && ag > 0.5 && lo > 3) nom("∇f", E, cr, 17, ca > 0.8 && lo < lu + 16 ? -1 : 0); nom("u", U, cb, 13, cot ? 1 : 0); });
      if (on && h[3]){ /* conclusion sur deux lignes, même corps */ var ah = D.u(t, h[0], h[0] + 0.3); Q.head(ctx, W, h[1], null, ah); ctx.save(); ctx.translate(0, 31); Q.head(ctx, W, h[3], null, ah); ctx.restore(); } else if (on){ ctx.save(); if (!h[2]) ctx.translate(0, 10); Q.head(ctx, W, h[1], h[2] || null, D.u(t, h[0], h[0] + 0.3)); ctx.restore(); } else if (plat) Q.head(ctx, W, [["Gradient nul : "], ["point critique", ROUGE]], ["sommet, creux ou col : aucune direction n'est privilégiée", "sommet, creux ou col"]); else Q.head(ctx, W, ca > 0.9995 ? [["Pente maximale : "], [D.fx(dv, 2), ROUGE]] : ca < -0.9995 ? [["Descente la plus raide : "], [D.fx(dv, 2), ROUGE]] : [["Pente dans cette direction : "], [D.fx(dv, 2), BLEU]], ca > 0.9995 ? "u est aligné sur le gradient" : dv === 0 ? "à 90° du gradient : on suit la courbe de niveau" : "‖∇f‖ · cos α ≈ " + D.fx(ng, 2) + " × cos " + D.fx(aa, 0) + "°");
      if (!SFA.studio) orb.conseil(ctx, mob ? 84 : 96, y0 - (mob ? 15 : 18), T0);
      /* carte du bas : à gauche les plaques vues d'en haut, tournées comme la maquette ; à droite la pente selon la direction */
      var cw = W - 28, ch2 = H - y0 - 12, s0 = Math.min(ch2 - 18, mob ? cw * 0.52 : 178), mx = mob ? 24 : 34, my = y0 + (ch2 - s0) / 2 + (mob ? 6 : 0), hs = s0 / 2 / Math.SQRT2, ccx = mx + s0 / 2, ccy = my + s0 / 2, ca0 = Math.cos(Math.PI / 4 + orb.a), sa0 = Math.sin(Math.PI / 4 + orb.a); Q.carte(ctx, 14, y0, cw, ch2);
      var m = G.m = {P:function(x, y){ return [ccx + (y * ca0 - x * sa0) / L * hs, ccy + (y * sa0 + x * ca0) / L * hs]; }, I:function(X, Y2){ X = (X - ccx) / hs * L; Y2 = (Y2 - ccy) / hs * L; return [Y2 * ca0 - X * sa0, X * ca0 + Y2 * sa0]; }}, MT = D.MUT;
      function cadre(x){ x.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function(q, j){ var s = m.P(q[0] * L, q[1] * L); x[j ? "lineTo" : "moveTo"](s[0], s[1]); }); x.closePath(); }
      var ale = 1 - D.u(Math.abs(orb.a), 0.10, 0.26); if (ale > 0){ ctx.save(); ctx.globalAlpha *= ale; D.T(ctx, "vu", 26, y0 + 17, {s:14, w:700, c:MT, a:"left"}); D.T(ctx, "d'en haut", 26, y0 + 34, {s:14, w:700, c:MT, a:"left"}); ctx.restore(); } [["x", 0.62, -1], ["y", -1, 0.62]].forEach(function(q){ var s = q[0] === "x" ? m.P(q[1] * L, 1.13 * L) : m.P(1.13 * L, q[2] * L); D.T(ctx, q[0], s[0], s[1], {s:15, w:800, c:dk ? "#b9cdea" : "#2c5d96"}); });
      Q.calque(mem2, ctx, W, H, fsel.value + y0, function(x){ x.save(); cadre(x); x.clip(); x.fillStyle = teinte(0, dk); x.fill(); r.P.forEach(function(LB, i){ var col = teinte((i + 1) / (NP - 1), dk); x.beginPath(); LB.forEach(function(P){ P.forEach(function(q, j){ var s = m.P(q[0], q[1]); x[j ? "lineTo" : "moveTo"](s[0], s[1]); }); x.closePath(); }); x.fillStyle = col; x.fill("evenodd"); x.strokeStyle = D.shade(col, -0.28); x.lineWidth = 0.9; x.stroke(); }); x.restore(); cadre(x); x.strokeStyle = dk ? "#5d7aa3" : "#8fa3bb"; x.lineWidth = 1.2; x.stroke(); }, {a:orb.a, e:0});
      D.raw(ctx, function(){ ctx.save(); cadre(ctx); ctx.clip(); function tr(P, col, w, da){ D.line(ctx, P.map(function(q){ return m.P(q[0], q[1]); }), col, w, da); }
        cn.P.forEach(function(q){ var P = q.concat([q[0]]); tr(P, "#ffffff", 3.6); tr(P, "#13233a", 1.5); }); if (trail.length > 1){ tr(trail, "#ffffff", 4.5); tr(trail, ROUGE, 2.4); }
        var sg = Math.min(1, 1.9 / r.mg), one = L < 3 ? L / 3.2 : 1, PP = m.P(p.x, p.y), X = PP[0], Z = PP[1], ag = on ? D.u(t, 7.4, 8) : 1; function fl(a, b, col, w){ fl2(ctx, X, Z, a, b, col, w, "#ffffff"); }
        if (!plat && ag > 0){ ctx.save(); ctx.globalAlpha = ag; var eg2 = m.P(p.x + g[0] * sg, p.y + g[1] * sg); fl(eg2[0], eg2[1], ROUGE, 3.4); ctx.restore(); } var eu = m.P(p.x + u[0] * one, p.y + u[1] * one), ux = eu[0], uy = eu[1]; fl(ux, uy, BLEU, 2.8); G.u = [ux, uy]; D.disc(ctx, X, Z, 5.4, "#ffffff"); D.disc(ctx, X, Z, 3.8, "#13233a"); ctx.restore(); });
      /* graphe */
      var gL = mx + s0 + (mob ? 44 : 62), gR = 14 + cw - (mob ? 18 : 20), gT = y0 + 40, gB = y0 + ch2 - 30, am = plat ? 1 : ng, xg = [], yg = [], A2 = G.g = D.plot(ctx, {L:gL, R:gR, T:gT, B:gB, x0:0, x1:360, y0:-1.12 * am, y1:1.12 * am, xt:(mob ? [0, 180, 360] : [0, 90, 180, 270, 360]).map(function(z){ xg.push(z); return [z, null]; }), yt:(plat ? [[0, "0"]] : [[0, "0"]].concat(sait ? [[am, D.fx(ng, 2)], [-am, D.fx(-ng, 2)]] : [])).map(function(z){ yg.push(z); return [z[0], null]; })}); xg.forEach(function(z){ D.T(ctx, z + "°", A2.X(z), gB + 13, {s:14, w:600, c:MT}); }); yg.forEach(function(z){ D.T(ctx, z[1], gL - 7, A2.Y(z[0]), {s:14, w:600, c:MT, a:"right"}); });
      var lv2 = D.T(ctx, mob ? "pente " : "pente selon u : ", gL - (mob ? 30 : 34), y0 + 17, {s:14, w:700, c:MT, a:"left"}); D.T(ctx, D.fx(plat ? 0 : dv, 2), gL - (mob ? 24 : 28) + lv2, y0 + 17, {s:18, w:800, c:D.BLUE, a:"left"}); D.line(ctx, [[gL, A2.Y(0)], [gR, A2.Y(0)]], MT, 1.2);
      function cb2(a, b, col, w, da){ var P = [], i, n = Math.max(2, Math.ceil(Math.abs(b - a) / 3)); for (i = 0; i <= n; i++){ var z = a + (b - a) * i / n; P.push([A2.X(z), A2.Y(plat ? 0 : ng * Math.cos(z * RAD - ph))]); } D.line(ctx, P, col, w, da); }
      if (trace != null) cb2(40, trace, D.BLUE, 3); else cb2(0, 360, D.BLUE, 3);
      if (sait && !plat){ D.line(ctx, [[gL, A2.Y(ng)], [gR, A2.Y(ng)]], D.RED, 1.4, [5, 4]); var xm = A2.X((ph / RAD + 360) % 360); D.disc(ctx, xm, A2.Y(ng), 4.5, D.RED); }
      var px = A2.X(ang), py = A2.Y(plat ? 0 : dv); D.line(ctx, [[px, A2.Y(0)], [px, py]], D.BLUE, 1.6, [4, 4]); if (!on) D.appel(ctx, px, py, 8, BLEU, T0); D.dot(ctx, px, py, D.BLUE, 6.5);
      V.end();
      ro.set(0, sait ? "(" + D.fx(g[0], 2) + " ; " + D.fx(g[1], 2) + ")" : "?"); ro.set(1, sait ? D.fx(ng, 2) : "?"); ro.set(2, D.fx(plat ? 0 : dv, 2)); ro.set(3, sait ? (plat ? "pas défini" : D.fx(aa, 0) + "°") : "?");
      nt(!sait ? "Les flèches du piquet sont horizontales : elles donnent une direction sur la carte, pas une direction dans l'espace." : plat ? "∇f ≈ 0 : point critique (sommet, creux ou col). La pente est nulle dans toutes les directions." : dv === 0 ? "u ⟂ ∇f : on avance le long de la courbe de niveau, l'altitude ne change pas (D_u f = 0)." : ca > 0.9995 ? "u est aligné sur ∇f : la pente est maximale, D_u f = ‖∇f‖ ≈ " + D.fx(ng, 2) + "." : "D_u f = ∇f·u = ‖∇f‖·cos α ≈ " + D.fx(ng, 2) + " × cos " + D.fx(aa, 0) + "° ≈ " + D.fx(dv, 2) + (dv < 0 ? " : on descend." : " : on monte."), "ok"); }
    k.draw(function(){ if (!demo.on) ang = +th.value; render(); }); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else pas(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c10-gradient-directionnelle> */

/* ---------- 4. points critiques et hessienne ---------- */
var F4 = {
  q:{nom:"Famille : z = x² + a·xy + y² (règle a)", L:2.2, f:function(x, y, a){ return x * x + a * x * y + y * y; }, crit:function(a){ return Math.abs(4 - a * a) < 2e-3 ? [] : [[0, 0]]; }},
  cub:{nom:"z = x³ − 3x + y²", L:2.4, f:function(x, y){ return x * x * x - 3 * x + y * y; }},
  sins:{nom:"z = sin x · sin y (damier)", L:3.4, f:function(x, y){ return Math.sin(x) * Math.sin(y); }},
  col:{nom:"Deux collines (somme de deux gaussiennes)", L:3.4, f:FUN.col.f},
  puits:{nom:"Double puits : z = (x² − 1)² + y²", L:1.9, f:FUN.puits.f},
  quart:{nom:"z = x⁴ + y⁴ (test de la hessienne inopérant)", L:1.5, f:function(x, y){ return x * x * x * x + y * y * y * y; }, crit:function(){ return [[0, 0]]; }}
};
function findCrit(f, L){
  var out = [], n = 8, i, j, it; for (i = 0; i <= n; i++) for (j = 0; j <= n; j++){ var x = -L + 2 * L * (i + 0.5) / (n + 1), y = -L + 2 * L * (j + 0.5) / (n + 1), ok = false;
    for (it = 0; it < 40; it++){ var g = fd1(f, x, y); if (Math.hypot(g[0], g[1]) < 1e-9){ ok = true; break; } var h = fd2(f, x, y), dt = h.xx * h.yy - h.xy * h.xy; if (Math.abs(dt) < 1e-10) break; var dx = (-g[0] * h.yy + g[1] * h.xy) / dt, dy = (g[0] * h.xy - g[1] * h.xx) / dt, st = Math.hypot(dx, dy); if (st > 1) { dx /= st; dy /= st; } x += dx; y += dy; if (Math.abs(x) > L * 1.5 || Math.abs(y) > L * 1.5) break; }
    var g2 = fd1(f, x, y); if ((ok || Math.hypot(g2[0], g2[1]) < 1e-6) && Math.abs(x) <= L && Math.abs(y) <= L){ var dup = out.some(function(q){ return Math.hypot(q[0] - x, q[1] - y) < 1e-3; }); if (!dup) out.push([Math.abs(x) < 1e-7 ? 0 : x, Math.abs(y) < 1e-7 ? 0 : y]); } }
  return out;
}
function classify(f, x, y){ var h = fd2(f, x, y), dt = h.xx * h.yy - h.xy * h.xy, tol = 2e-3 * (1 + Math.abs(h.xx) + Math.abs(h.yy)); var t; if (Math.abs(dt) < tol) t = "n"; else if (dt < 0) t = "s"; else t = h.xx > 0 ? "m" : "M"; return {h:h, det:dt, type:t}; }
var NATD = {m:"#6aa8ff", M:"#ff6b5e", s:"#fbbf24", n:"#cbd5e1"};   /* couleurs sur fond sombre (mode studio) */
var NAT = {m:["minimum local", "#1e3f8f"], M:["maximum local", "#b42318"], s:["point-selle (col)", "#B45309"], n:["indéterminé (det H = 0)", "#8a95a3"]};
SFA.sim({
  id:"um-c10-points-critiques", ch:"c10", titre:"Points critiques : minimum, maximum ou col ? Le test de la hessienne", tag:"Extrema",
  resume:"Là où ∇f = 0, la matrice des dérivées secondes décide : det H > 0 avec f_xx > 0 donne un minimum, det H < 0 un col.",
  but:"Choisis une fonction : les points critiques sont repérés sur la surface et sur la carte (bleu = minimum, rouge = maximum, orange = col, gris = test inopérant). Clique sur la carte pour sélectionner le point critique le plus proche et lire sa hessienne. Avec la première famille, règle a : le minimum devient un col quand |a| dépasse 2, en passant par le cas dégénéré a = ±2.",
  aRetenir:"Point critique : ∂f/∂x = ∂f/∂y = 0. Hessienne H = [[f_xx ; f_xy] ; [f_xy ; f_yy]], D = det H = f_xx f_yy − f_xy². D > 0 et f_xx > 0 : minimum local ; D > 0 et f_xx < 0 : maximum local ; D < 0 : point-selle ; D = 0 : on ne peut pas conclure avec ce test.",
  piege:"D = 0 ne veut pas dire « pas d'extremum » : x⁴ + y⁴ a un minimum en (0 ; 0) mais H y est nulle. Et un maximum local n'est pas forcément le maximum global : il faut aussi regarder les bords et l'infini.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1.3}), h1 = 0, P = null, crit = [], sel = 0, lastKey = "";
    var fsel = k.select("Fonction f(x ; y)", Object.keys(F4).map(function(q){ return [q, F4[q].nom]; }), "cub", function(){ lastKey = ""; });
    var sa = k.slider("Paramètre a (première famille)", -3, 3, 0.05, 0, ""); sa.el.addEventListener("input", function(){ lastKey = ""; });
    var tc = k.toggle("Montrer les points critiques", true), tl = k.toggle("Lignes de niveau sur la carte", true);
    var ro = k.readouts(["Points critiques trouvés", "Point sélectionné", "f_xx ; f_xy ; f_yy", "D = det H", "Nature"]); var nt = k.note("", "ok");
    var V = V3(k, c, function(t, pp){ if (t === "down" && pp.y > h1) return true; if ((t === "drag" || t === "down") && pp.y > h1 && P && crit.length){ var x = P.ix(pp.x), y = P.iy(pp.y), b = 1e9; crit.forEach(function(q, i){ var d = Math.hypot(q.x - x, q.y - y); if (d < b){ b = d; sel = i; } }); } return false; }, {az:0.8, el:0.6});
    k.draw(function(){
      c.clear(); V.halo(); var dk = V.dark(), ctx = c.ctx, W = c.W, H = c.H, key = fsel.value, fn = F4[key], a = sa.value, L = fn.L, f = function(x, y){ return fn.f(x, y, a); }; h1 = dk ? H : Math.round(H * 0.5);
      var fkey = key + "|" + (key === "q" ? fx(a, 2) : ""), zi = zinfo(fkey, {f:f, L:L}), zr = zi.zr; setView(V, c, h1, L, dk ? V.zoom : 1);
      if (lastKey !== fkey){ lastKey = fkey; var pts = fn.crit ? fn.crit(a) : findCrit(f, L); crit = pts.map(function(q){ var cl = classify(f, q[0], q[1]); if (key === "quart") cl.type = "n"; return {x:q[0], y:q[1], cl:cl}; }); sel = 0; }
      box3(V, L, zi.zlo, zi.zhi); surf3(c, V, f, L, zr, {zk:zi.zk, zc:zi.zc, n:dk ? 40 : 34, dark:dk});
      if (tc.value) crit.forEach(function(q, i){ var z = (f(q.x, q.y) - zi.zc) * zi.zk, col = dk ? NATD[q.cl.type] : NAT[q.cl.type][1]; V.dot([q.x, q.y, z], i === sel ? 8 : 5.5, dk ? "#0b1220" : "#fff"); V.dot([q.x, q.y, z], i === sel ? 6 : 4, col); });
      if (dk){ ro.set(0, String(crit.length)); return; }   /* mode studio : la surface seule */
      D.text(c, "Glisse pour faire tourner", 10, 14, {size:11, color:C.grey, align:"left"});
      P = mapP(c, 0, h1 + 6, W, H - h1 - 6, L); heat(c, P, f, L, zr, fkey + "|h"); var Zg = gridVals(f, L, 64), i;
      if (tl.value) for (i = 1; i < 10; i++) drawSegs(c, P, segsAt(Zg, L, 64, zr[0] + (zr[1] - zr[0]) * i / 10), "rgba(255,255,255,.5)", 1); mapFrame(c, P, L);
      if (key === "q" && Math.abs(Math.abs(a) - 2) < 1e-3){ var sg = a > 0 ? -1 : 1; D.line(c, P.X(-L), P.Y(-sg * L), P.X(L), P.Y(sg * L), C.ink, 3, [6, 4]); D.text(c, "ligne de points critiques", P.X(L * 0.45), P.Y(sg * L * 0.45) - 14, {size:11, color:C.ink, bg:"rgba(255,255,255,.8)"}); }
      if (tc.value) crit.forEach(function(q, j){ var col = NAT[q.cl.type][1]; D.dot(c, P.X(q.x), P.Y(q.y), j === sel ? 9 : 7, "#fff"); D.dot(c, P.X(q.x), P.Y(q.y), j === sel ? 6.5 : 4.8, col); });
      colorbar(c, Math.min(W - 26, P.X(L) + 26), P.Y(L) + 12, 12, P.Y(-L) - P.Y(L) - 26, zr);
      var lg = [["minimum", "#1e3f8f"], ["maximum", "#b42318"], ["col", "#B45309"], ["indéterminé", "#8a95a3"]]; lg.forEach(function(e, j){ D.dot(c, 14, h1 + 22 + j * 15, 4.5, e[1]); D.text(c, e[0], 24, h1 + 22 + j * 15, {size:10, color:C.ink, align:"left"}); });
      ro.set(0, String(crit.length));
      if (crit.length){ var q = crit[Math.min(sel, crit.length - 1)], h = q.cl.h; ro.set(1, "(" + fx(q.x, 2) + " ; " + fx(q.y, 2) + ")"); ro.set(2, fx(h.xx, 2) + " ; " + fx(h.xy, 2) + " ; " + fx(h.yy, 2)); ro.set(3, fx(q.cl.det, 2)); ro.set(4, NAT[q.cl.type][0]);
        var t = q.cl.type; nt.set(t === "m" ? "D > 0 et f_xx > 0 : minimum local. Les courbes de niveau sont des ellipses autour du point, la surface est une cuvette." : t === "M" ? "D > 0 et f_xx < 0 : maximum local (sommet). Les niveaux sont des ellipses autour du point." : t === "s" ? "D < 0 : point-selle. Ça monte dans une direction et ça descend dans l'autre ; les niveaux se croisent en croix." : (key === "quart" ? "D = 0 : le test ne dit rien. Ici pourtant f = x⁴ + y⁴ ≥ 0 = f(0 ; 0) : c'est un minimum, qu'on prouve directement." : "D = 0 : le test est inopérant."), t === "n" ? "warn" : "ok"); }
      else { ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); ro.set(4, key === "q" ? "dégénéré" : "aucun"); nt.set(key === "q" ? "a = ±2 : x² ± 2xy + y² = (x ± y)² ne s'annule que sur une droite. Tous les points de cette droite sont critiques, D = 0 : la hessienne ne tranche pas (la vallée est plate)." : "Aucun point critique dans la fenêtre.", "warn"); }
    });
  }
});

/* ---------- 5. multiplicateurs de Lagrange ---------- */
var FL = {
  xy:{nom:"f(x ; y) = x·y", f:function(x, y){ return x * y; }, g:function(x, y){ return [y, x]; }},
  lin:{nom:"f(x ; y) = x + 2y", f:function(x, y){ return x + 2 * y; }, g:function(x, y){ return [1, 2]; }},
  quad:{nom:"f(x ; y) = x² + 2y²", f:function(x, y){ return x * x + 2 * y * y; }, g:function(x, y){ return [2 * x, 4 * y]; }}
};
/* <v8 um-c10-lagrange> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la courbe de niveau de f monte, coupe la contrainte, la touche, puis la rate ; au contact les deux gradients s'alignent et l'égalité se complète */
var M = D.M, H = 620, f2 = function(v){ return D.nz(v, 2); };
var EF = {xy:"*x*·*y*", lin:"*x* + 2*y*", quad:"*x*^{2} + 2*y*^{2}"}, EG = {cer:"*x*^{2} + *y*^{2}", dro:"*x* + *y*", ell:"*x*^{2}/4 + *y*^{2}"}, NG = {cer:"cercle", dro:"droite", ell:"ellipse"}, AR = {cer:"le cercle", dro:"la droite", ell:"l'ellipse"};
SFA.sim({
  id:"um-c10-lagrange", ch:"c10", titre:"Extremum sous contrainte : quand ∇f est parallèle à ∇g", tag:"Extrema liés",
  resume:"Sur une contrainte g = c, f est extrême là où les gradients sont parallèles : la courbe de niveau de f touche la contrainte sans la traverser.",
  but:"Glisse le point le long de la contrainte bleue, sur la figure ou sur la courbe du bas. La courbe orange est le niveau de f qui passe par ce point : tant qu'elle traverse la contrainte, on peut encore monter. Là où elle la touche seulement, ∇f et ∇g sont alignés : c'est un maximum (rouge) ou un minimum (vert).",
  aRetenir:"Pour optimiser f(x ; y) sous la contrainte g(x ; y) = c, on cherche les points où ∇f = λ∇g (λ = multiplicateur de Lagrange), avec g = c. Trois équations, trois inconnues (x, y, λ). Exemple : maximiser xy sur x² + y² = 1 donne x = y = √2/2 ≈ 0,71, λ = ½ et f = ½ (aussi en x = y = −√2/2).",
  piege:"∇f = λ∇g donne les candidats, pas leur nature : il faut comparer les valeurs de f en chaque candidat (ou étudier f sur la contrainte). Si ∇g = 0 quelque part sur la contrainte, la méthode peut manquer des extrema. Sur une contrainte non bornée (droite), il peut n'y avoir qu'un minimum, qu'un maximum, ou aucun des deux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, drag = "", wake = 5, pos = 12, tour = false, CC = {}, CG = {};
    var fsel = k.select("Fonction à optimiser f", [["xy", FL.xy.nom], ["lin", FL.lin.nom], ["quad", FL.quad.nom]], "xy", function(){ stop(1); }), csel = k.select("Contrainte g = c", [["cer", "Cercle x² + y² = r²"], ["dro", "Droite x + y = 2r"], ["ell", "Ellipse x²/4 + y² = r²"]], "cer", function(){ stop(1); });
    var rs = k.slider("Taille r de la contrainte", 0.4, 1.5, 0.05, 1, "", function(){ stop(1); }), sp = k.slider("Position du point sur la contrainte", 0, 100, 0.5, 12, "%", function(){ demo.stop(); tour = false; pos = colle(+sp.value, 0.3); wake = 2; });
    k.button("▶ Parcourir la contrainte", function(){ stop(1); tour = !tour; }, true); k.button("Aller à l'extremum suivant", function(){ stop(1); tour = false; var L = crit().K.map(function(z){ return z.s * 100; }); if (!L.length) return; var n = L.filter(function(z){ return z > pos + 0.2; })[0]; pos = n == null ? L[0] : n; sp.set(Math.round(pos * 2) / 2); });
    var tl = k.toggle("Courbe de niveau de f par le point", true), tg = k.toggle("Gradients ∇f et ∇g", true);
    var demo = D.demo(k, function(){ fsel.set("xy"); csel.set("cer"); rs.set(1); tour = false; drive(0); }), ro = k.readouts(["f au point", "∇f", "∇g", "∇f parallèle à ∇g ?", "Maximum de f sur la contrainte", "Minimum de f sur la contrainte"]), nt = D.note(k);
    function stop(garde){ if (demo.on) pos = colle(+sp.value, 0.3); demo.stop(); wake = 3; }
    function cp(s){ var ty = csel.value, r = +rs.value, a = 2 * Math.PI * s, u; if (ty === "cer") return {x:r * Math.cos(a), y:r * Math.sin(a), g:[2 * r * Math.cos(a), 2 * r * Math.sin(a)]}; if (ty === "ell") return {x:2 * r * Math.cos(a), y:r * Math.sin(a), g:[r * Math.cos(a), 2 * r * Math.sin(a)]}; u = 3.36 * (2 * s - 1); return {x:r + u, y:r - u, g:[1, 1]}; }
    /* points où ∇f est parallèle à ∇g, et valeurs de f le long de la contrainte */
    function crit(){ var cle = fsel.value + csel.value + rs.value; if (CC.cle === cle) return CC; var fo = FL[fsel.value], N = 720, K = [], F2 = [], m = 1e9, x = -1e9, gm = 0, i, fer = csel.value !== "dro"; function cr(s){ var q = cp(s), g = fo.g(q.x, q.y); return g[0] * q.g[1] - g[1] * q.g[0]; }
      for (i = 0; i <= N; i++){ var q = cp(i / N), v = fo.f(q.x, q.y), g = fo.g(q.x, q.y); F2.push(v); m = Math.min(m, v); x = Math.max(x, v); if (fer || Math.max(Math.abs(q.x), Math.abs(q.y)) < 2.4) gm = Math.max(gm, Math.hypot(g[0], g[1]), Math.hypot(q.g[0], q.g[1])); }
      for (i = 0; i < N; i++){ var a = (i - 0.5) / N, b = (i + 0.5) / N, ca = cr(a), cb = cr(b); if (ca * cb < 0){ for (var j = 0; j < 50; j++){ var mi = (a + b) / 2; if (cr(mi) * ca > 0) a = mi; else b = mi; } var s = (a + b) / 2, p = cp(s), f0 = fo.f(p.x, p.y), p1 = cp(s - 0.004), p2 = cp(s + 0.004), d = fo.f(p1.x, p1.y) + fo.f(p2.x, p2.y) - 2 * f0; if (Math.abs(s) < 1e-9) s = 0; K.push({s:s, x:p.x, y:p.y, f:f0, t:d < 0 ? "M" : "m"}); } }
      CC = {cle:cle, K:K, F:F2, mn:m, mx:x, gm:gm, M:K.filter(function(z){ return z.t === "M"; }).sort(function(a, b){ return Math.abs(b.f - a.f) > 1e-7 ? b.f - a.f : a.s - b.s; })[0], m:K.filter(function(z){ return z.t === "m"; }).sort(function(a, b){ return Math.abs(b.f - a.f) > 1e-7 ? a.f - b.f : a.s - b.s; })[0]}; return CC; }
    function colle(s, e){ crit().K.concat(csel.value === "dro" ? [] : [{s:1 + (crit().K[0] || {s:2}).s}]).forEach(function(z){ if (Math.abs(z.s * 100 - s) < e && z.s <= 1) s = z.s * 100; }); return s; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ pos = t < 3.3 ? 100 * D.u(t, 0, 3.2) : va(t, [[3.3, 12.5], [19.2, 12.5], [20.4, 4], [23, 4], [24.2, 12.5]]); sp.set(Math.round(pos * 2) / 2); }
    function niveau(t){ return t < 3.3 ? null : va(t, [[3.3, 0.12], [3.9, 0.25], [7.2, 0.25], [8, 0.5], [11.4, 0.5], [12, 0.65], [14.6, 0.65], [15.2, 0.5]]); }
    var TI = [[0, [["Sur "], ["le cercle", "BL"], [", jusqu'où monte "], ["*xy*", "OR"], [" ?"]], ""],
      [3.3, [["*xy* = 0,25", "OR"], [" coupe "], ["le cercle", "BL"]], ["donc il reste des points où *xy* est plus grand"]],
      [7.2, [["*xy* = 0,5", "OR"], [" touche ", "RO"], ["le cercle", "BL"]], ["sans le traverser, en deux points"]],
      [11.4, [["*xy* = 0,65", "OR"], [" : trop haut"]], ["plus aucun point du cercle n'y arrive"]],
      [14.6, [["Au contact, "], ["les flèches s'alignent", "RO"]], ["∇*f* et ∇*g* sont perpendiculaires à la même tangente", "∇*f* et ∇*g* ont la même direction"]],
      [19.2, [["Ailleurs, elles ne s'alignent pas"]], ["en glissant vers le contact, *xy* augmente encore"]],
      [23, [["Maximum 0,5", "RO"], [" : là où"]], "", "les deux courbes se touchent"]];
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, B = G.B; if (!A) return; wake = 6; var q = cp(pos / 100), d = Math.hypot(A.X(q.x) - p.x, A.Y(q.y) - p.y), z = p.y > B.T - 16 ? "b" : p.y > A.T - 10 && p.y < A.B + 10 ? "a" : "";
      if (type === "move"){ c.cv.style.cursor = z === "b" ? "ew-resize" : d < 24 ? "grab" : z ? "pointer" : "default"; return; } if (type === "down") drag = z; if (type === "up"){ drag = ""; return; }
      if (drag){ demo.stop(); tour = false; if (drag === "b") pos = colle(D.clamp(B.ix(p.x), 0, 100), 1.1); else { var b = 1e9, s = 0, i; for (i = 0; i <= 800; i++){ var w = cp(i / 800), dd = Math.hypot(A.X(w.x) - p.x, A.Y(w.y) - p.y); if (dd < b){ b = dd; s = i / 8; } } if (b < 90) pos = colle(s, 0.9); } sp.set(Math.round(pos * 2) / 2); } });
    /* ---- dessin ---- */
    function part(ctx, o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, fk = fsel.value, gk = csel.value, r = +rs.value, fo = FL[fk], C = crit(), q = cp(pos / 100), fv = fo.f(q.x, q.y), gf = fo.g(q.x, q.y), gg = q.g, nf = Math.hypot(gf[0], gf[1]), ng = Math.hypot(gg[0], gg[1]), sn = (gf[0] * gg[1] - gf[1] * gg[0]) / (nf * ng), par = Math.abs(sn) < 0.004, lam = (gf[0] * gg[0] + gf[1] * gg[1]) / (ng * ng), ici = C.K.filter(function(z){ return Math.abs(z.s * 100 - pos) < 0.05 || Math.abs(z.s * 100 + 100 - pos) < 0.05; })[0];
      M.page(ctx, W, H); var nv = on && t < 19.2 ? niveau(t) : fv, kv = {cer:r * r, ell:r * r, dro:2 * r}[gk];
      if (on){ var ah = D.u(t, h[0], h[0] + 0.3); M.head(ctx, W, h[1], h[2] || null, ah); /* conclusion : la phrase continue sur la deuxième ligne, même corps */ if (h[3]){ ctx.save(); ctx.globalAlpha *= ah; M.T(ctx, h[3], 20, mob ? 64 : 67, {s:mob ? 25 : 29, st:"b", mx:W - 40}); ctx.restore(); } } else M.head(ctx, W, ici ? [[ici.t === "M" ? "Maximum : " : "Minimum : "], ["*f*" + D.sg(fv, 2) + f2(fv), ici.t === "M" ? "RO" : "VE"]] : [["*f*" + D.sg(fv, 3) + D.nz(fv, 3), "OR"], [" : pas un extremum"]], ici ? ["la courbe de niveau touche " + AR[gk] + " sans le traverser".replace("le t", gk === "cer" ? "le t" : "la t"), "le niveau touche " + AR[gk]] : ["la courbe de niveau traverse " + AR[gk] + " : on peut encore monter ou descendre", "le niveau traverse " + AR[gk]]);
      /* équation : d'abord f et sa contrainte, puis la condition de Lagrange */
      var e2 = on ? D.u(t, 15.2, 15.6) : 1, mv = on && t < 3.3 ? fv : nv; part(ctx, on ? 1 - D.u(t, 15, 15.2) : 0, function(){ M.eq(ctx, [["*f* = " + EF[fk] + " = ", "OR"], [D.fx(mv, 2), "OR"]], W / 2, 112, {s:mob ? 31 : 36, mx:W - 40}); M.eq(ctx, [["*g* = " + EG[gk] + " = " + f2(kv), "BL"]], W / 2, 150, {s:mob ? 19 : 21, mx:W - 40}); });
      part(ctx, e2, function(){ M.eq(ctx, [["∇*f*", "OR"], par ? " = " : " ≠ ", ["*λ*", "RO"], " ", ["∇*g*", "BL"]], W / 2, 112, {s:mob ? 36 : 42}); var v2 = function(a){ return "(" + f2(a[0]) + " ; " + f2(a[1]) + ")"; }; M.eq(ctx, [[v2(gf), "OR"], par ? ([gf[0], gf[1], gg[0], gg[1], lam].every(function(z){ return Math.abs(z * 100 - Math.round(z * 100)) < 1e-4; }) ? " = " : " ≈ ") : " ≠ ", par ? [f2(lam), "RO"] : ["*λ*", "RO"], " × ", [v2(gg), "BL"]], W / 2, 151, {s:mob ? 18 : 21, mx:W - 36}); });
      /* figure */
      var rx = {cer:Math.max(r, 1) + 0.72, ell:2 * Math.max(r, 1) + 0.7, dro:Math.max(r, 1) * 2 + 0.3}[gk], ry = {cer:Math.max(r, 1) + 0.72, ell:Math.max(r, 1) + 0.72, dro:Math.max(r, 1) * 2 + 0.3}[gk], TT = 184, BB = 470, U = Math.min((BB - TT) / 2 / ry, (W / 2 - 26) / rx), xw = (W / 2 - 26) / U, yw = (BB - TT) / 2 / U, ti = xw > 3.2 ? [-3, -2, -1, 1, 2, 3] : [-2, -1, 1, 2];
      var A = G.A = M.axes(ctx, {L:26, R:W - 26, T:TT, B:BB, x0:-xw, x1:xw, y0:-yw, y1:yw, xt:ti.filter(function(z){ return Math.abs(z) < xw - 0.15; }).map(function(z){ return [z, ""]; }), yt:ti.filter(function(z){ return Math.abs(z) < yw - 0.1; }).map(function(z){ return [z, ""]; }), nx:"*x*"});
      /* graduations, un peu décalées pour ne pas toucher la contrainte */
      function seg(lv, col, w){ var n = 90, cg = fk + xw.toFixed(3); if (CG.k !== cg){ CG.k = cg; CG.Z = gridVals(fo.f, xw, n); } D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T, A.R - A.L, A.B - A.T); ctx.clip(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); segsAt(CG.Z, xw, n, lv + 1e-9).forEach(function(s){ ctx.moveTo(A.X(s[0]), A.Y(s[1])); ctx.lineTo(A.X(s[2]), A.Y(s[3])); }); ctx.stroke(); ctx.restore(); }); }
      var pas = D.nice((C.mx - C.mn) / 7), l0; for (l0 = Math.ceil(C.mn * 1.6 / pas - 1) * pas; l0 < C.mx * 1.9 + pas; l0 += pas) seg(l0, M.pale(ctx, "OR", 0.80), 1);
      ti.forEach(function(z){ var s = z > 0 ? 1 : -1; if (Math.abs(z) < xw - 0.2) M.T(ctx, D.fx(z, 0), A.X(z) + (s > 0 ? 9 : -12), A.ay + (s > 0 ? 14 : -13), {s:14, c:"GR", a:"center"}); if (Math.abs(z) < yw - 0.15) M.T(ctx, D.fx(z, 0), A.ax + (s > 0 ? -8 : 7), A.Y(z) - 11 * s, {s:14, c:"GR", a:s > 0 ? "right" : "left"}); });
      /* contrainte */
      var P = [], i; for (i = 0; i <= 200; i++){ var z = cp(i / 200); P.push([A.X(z.x), A.Y(z.y)]); } D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T, A.R - A.L, A.B - A.T); ctx.clip(); }); M.line(ctx, P, "BL", 3.4); ctx.restore();
      var X = A.X(q.x), Y = A.Y(q.y), run = on && t < 3.3, grad = on ? D.u(t, 15.2, 15.8) : tg.value ? 1 : 0, vis = on || tl.value;
      if (nv != null && vis && !run) seg(nv, "OR", 3);
      /* points communs à la courbe de niveau et à la contrainte */
      if (on && !run && t < 15.2){ var D2 = C.F.map(function(v){ return v - nv; }), L2 = []; for (i = 0; i < 720; i++) if (D2[i] * D2[i + 1] < 0) L2.push((i + D2[i] / (D2[i] - D2[i + 1])) / 720); if (Math.abs(nv - 0.5) < 1e-3) L2 = [0.125, 0.625]; L2.forEach(function(s){ var w = cp(s); M.pt(ctx, A.X(w.x), A.Y(w.y), Math.abs(nv - 0.5) < 1e-3 ? "RO" : "EN", 6); }); }
      if (!on || t >= 23) C.K.forEach(function(z){ if (Math.abs(z.x) < xw && Math.abs(z.y) < yw) M.pt(ctx, A.X(z.x), A.Y(z.y), z.t === "M" ? "RO" : "VE", 5.5); });
      /* gradients, à la même échelle : leur rapport donne λ */
      var haut = 0; part(ctx, grad, function(){ var ke = 0.37 * U * Math.min(1, 2.1 / C.gm), al = Math.abs(sn) < 0.12 ? 1 - Math.abs(sn) / 0.12 : 0, n = [-gg[1] / ng, gg[0] / ng], d = 4 * al; if (al > 0.3 && gf[0] * gg[0] + gf[1] * gg[1] < 0) d = 0;
        function un(v, c1, nom, sg){ var x0 = X + n[0] * d * sg, y0 = Y - n[1] * d * sg, l = Math.hypot(v[0], v[1]), x1 = x0 + v[0] * ke, y1 = y0 - v[1] * ke, co = al > 0.3 && d ? 1 : 0; M.fl(ctx, x0, y0, x1, y1, c1, 3.4, 12); return {x:co ? x1 + n[0] * 17 * sg : x1 + v[0] / l * 17, y:co ? y1 - n[1] * 17 * sg : y1 - v[1] / l * 15, c:c1, t:nom}; }
        var N1 = un(gg, "BL", "∇*g*", -1), N2 = un(gf, "OR", "∇*f*", 1), ec = 30 - Math.abs(N1.x - N2.x); if (ec > 0 && Math.abs(N1.y - N2.y) < 20){ var s1 = N1.x > N2.x ? 1 : -1; N1.x += s1 * ec / 2; N2.x -= s1 * ec / 2; } haut = [N1, N2].filter(function(z){ return z.y < A.T + 22 && Math.abs(z.x - A.ax - 12) < 30; }).length;
        [N1, N2].forEach(function(z){ M.T(ctx, z.t, D.clamp(z.x, 30, W - 30), D.clamp(z.y - (z.x > W - 30 || z.x < 30 ? 15 : 0), A.T - 2, A.B + 4), {s:20, c:z.c, a:"center"}); }); });
      M.T(ctx, "*y*", A.ax + (haut ? -18 : 10), A.T - 8, {s:17});
      if (!on) M.poi(ctx, X, Y, ici ? (ici.t === "M" ? "RO" : "VE") : "EN", 8, T0); else if (run || t >= 15.2) M.pt(ctx, X, Y, par && !run ? "RO" : "EN", 7);
      /* f le long de la contrainte */
      var pad = (C.mx - C.mn) * 0.12 + 0.02, sait = !on || t >= 8, B = G.B = M.axes(ctx, {L:mob ? 62 : 70, R:W - 40, T:508, B:572, x0:0, x1:100, y0:C.mn - pad, y1:C.mx + pad, xt:[], yt:!sait ? [] : gk === "dro" ? C.K.map(function(z){ return [z.f, f2(z.f)]; }) : [[C.mn, f2(C.mn)], [C.mx, f2(C.mx)]]}); M.T(ctx, "*f* le long " + (gk === "cer" ? "du cercle" : "de " + AR[gk]), W - 28, 492, {s:15, st:"i", c:"GR", a:"right"}); M.T(ctx, "*f*", B.ax + 10, 494, {s:16, c:"OR"});
      var fin = run ? pos : 100, Q2 = []; for (i = 0; i <= 720 * fin / 100; i++) Q2.push([B.X(i / 7.2), B.Y(C.F[i])]); if (Q2.length > 1) M.line(ctx, Q2, "EN", 2.2);
      if (nv != null && !run && vis){ var yn = B.Y(nv); if (yn > B.T - 12) M.line(ctx, [[B.L, yn], [B.R, yn]], "OR", 1.8, [6, 4]); }
      if (sait) C.K.forEach(function(z){ M.pt(ctx, B.X(z.s * 100), B.Y(z.f), z.t === "M" ? "RO" : "VE", 4.5); });
      if (!on) M.poi(ctx, B.X(pos), B.Y(fv), "OR", 7); else if (run || t >= 15.2) M.pt(ctx, B.X(pos), B.Y(fv), "OR", 6);
      M.leg(ctx, W, H - 22, [["*f* : la fonction", "OR"], ["*g* : la contrainte", "BL"]].concat(mob ? [] : [["*λ* : leur rapport", "RO"]]), mob ? 14.5 : 16); V.end();
      /* cases */
      var v3 = function(a){ return "(" + D.fx(a[0], 2) + " ; " + D.fx(a[1], 2) + ")"; }, sg = !on || t >= 15.2, e3 = function(z){ return z ? f2(Math.round(z.f * 1000) / 1000) + " en (" + D.fx(z.x, 2) + " ; " + D.fx(z.y, 2) + ")" : "aucun"; };
      ro.set(0, on && !run && !sg ? "?" : D.nz(fv, 3)); ro.set(1, sg ? v3(gf) : "?"); ro.set(2, sg ? v3(gg) : "?"); ro.set(3, !sg ? "?" : par ? "oui : λ" + D.sg(lam, 2) + f2(lam) : "non"); ro.set(4, sait ? e3(C.M) : "?"); ro.set(5, sait ? e3(C.m) : "?");
      nt(!sg ? (run ? "Le point fait le tour du cercle ; la courbe du bas donne la valeur de f = xy à chaque position." : "La courbe orange réunit tous les points du plan où xy a la même valeur : c'est une courbe de niveau de f.") : par ? "∇f = " + f2(lam) + "·∇g : les gradients sont parallèles, la courbe de niveau est tangente à la contrainte. C'est " + (ici ? (ici.t === "M" ? "un maximum" : "un minimum") + " de f sur " + AR[gk] + "." : "un candidat extremum.") : C.K.length ? "∇f et ∇g ne sont pas parallèles : la courbe de niveau traverse la contrainte, f augmente encore d'un côté du point et diminue de l'autre." : "Ici ∇f n'est jamais parallèle à ∇g : f augmente toujours dans le même sens le long de la droite, il n'y a pas d'extremum.", par ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (tour){ pos = (pos + 12 * dt) % 100; sp.set(Math.round(pos * 2) / 2); wake = 1; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 um-c10-lagrange> */

})();
