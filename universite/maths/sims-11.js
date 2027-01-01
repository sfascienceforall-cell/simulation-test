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
/* Mathématiques BA1 · chapitre 11 : grandes expériences mathématiques (20 simulations célèbres) */
(function(){
var S = SFA, P = S.draw.palette, F = S.fmt, TAU = 2 * Math.PI, PI = Math.PI;
var COL = {blue:"#1e3f8f", sky:"#3b82f6", red:"#b42318", green:"#2e6b55", violet:"#5B21B6", amber:"#B45309", teal:"#0e7490", ink:"#0f1b2d", grey:"#8a95a3", light:"#e3e7ed", gold:"#f4c542", orange:"#ea7a1a", rose:"#d6336c"};
var SUP = ["", "", "", "10³", "10⁴", "10⁵", "10⁶", "10⁷", "10⁸", "10⁹"];
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function circ(ctx, x, y, r, fillc, strokec, lw){ ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fillc){ ctx.fillStyle = fillc; ctx.fill(); } if (strokec){ ctx.strokeStyle = strokec; ctx.lineWidth = lw || 1; ctx.stroke(); } }
function rrect(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); }
function txt(c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
function bgfill(c, col){ c.ctx.fillStyle = col; c.ctx.fillRect(0, 0, c.W, c.H); }
function bgrad(c, c1, c2){ var g = c.ctx.createLinearGradient(0, 0, 0, c.H); g.addColorStop(0, c1); g.addColorStop(1, c2); c.ctx.fillStyle = g; c.ctx.fillRect(0, 0, c.W, c.H); }
function hsl(h, s, l, a){ return "hsla(" + Math.round(h) + "," + s + "%," + l + "%," + (a === undefined ? 1 : a) + ")"; }
function rnd(n){ return Math.floor(Math.random() * n); }
function gauss(){ var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
function lchoose(n, k){ var s = 0; for (var i = 1; i <= k; i++) s += Math.log(n - k + i) - Math.log(i); return s; }
function binom(n, k, p){ if (k < 0 || k > n) return 0; return Math.exp(lchoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p)); }
/* graphe de convergence en abscisse logarithmique : hist = [[n, estimation], ...] */
function convPlot(c, hist, o){
  var ctx = c.ctx, L = 52, R = 14, T = 14, B = 28, W = c.W, H = c.H;
  c.clear();
  var last = hist.length ? hist[hist.length - 1][0] : 1;
  var e = Math.max(3, Math.ceil(Math.log10(Math.max(last, 1)) - 1e-9)), lx = e;
  function X(n){ return L + Math.log10(Math.max(n, 1)) / lx * (W - L - R); }
  function Y(v){ return T + (o.yhi - v) / (o.yhi - o.ylo) * (H - T - B); }
  ctx.save(); ctx.font = "600 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1;
  var st = o.step || 0.5;
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (var v = Math.ceil(o.ylo / st) * st; v <= o.yhi + 1e-9; v += st){ ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(W - R, Y(v)); ctx.stroke(); ctx.fillText(F(v, 2), L - 6, Y(v)); }
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  for (var q = 0; q <= e; q++){ var xx = L + q / lx * (W - L - R); ctx.beginPath(); ctx.moveTo(xx, T); ctx.lineTo(xx, H - B); ctx.stroke(); ctx.fillText(q === 0 ? "1" : q === 1 ? "10" : q === 2 ? "100" : SUP[q], xx, H - B + 5); }
  ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText(o.xl || "nombre d'essais n", W - R, H - B - 5);
  ctx.restore();
  if (o.band){
    ctx.beginPath();
    var i, n;
    for (i = 0; i <= 120; i++){ n = Math.pow(10, lx * i / 120); ctx.lineTo(X(n), Y(Math.min(o.yhi, o.target + o.band(n)))); }
    for (i = 120; i >= 0; i--){ n = Math.pow(10, lx * i / 120); ctx.lineTo(X(n), Y(Math.max(o.ylo, o.target - o.band(n)))); }
    ctx.closePath(); ctx.fillStyle = "rgba(30,63,143,.10)"; ctx.fill();
  }
  ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = COL.green; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(L, Y(o.target)); ctx.lineTo(W - R, Y(o.target)); ctx.stroke(); ctx.restore();
  txt(c, o.tl || "", L + 6, Y(o.target) - 9, {align:"left", color:COL.green, size:12});
  if (hist.length){
    ctx.save(); ctx.beginPath(); ctx.rect(L, T, W - L - R, H - T - B); ctx.clip();
    ctx.strokeStyle = o.color || COL.red; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath();
    hist.forEach(function(p, i){ var y = Math.max(o.ylo - 1, Math.min(o.yhi + 1, p[1])); i ? ctx.lineTo(X(p[0]), Y(y)) : ctx.moveTo(X(p[0]), Y(y)); });
    ctx.stroke(); ctx.restore();
  }
}
function pushHist(h, st, n, est){ if (n >= st.next || n === 1){ h.push([n, est]); st.next = Math.max(n + 1, Math.ceil(n * 1.035)); } }

/* aides de dessin des simulations refaites en vague 7 (28/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; bloc privé de ce fichier */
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
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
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
  X.head = function(ctx, W, big, small, chip, al){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left"}); ctx.restore(); };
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

/* 1 ---------------------------------------------------------------- Buffon */
/* <v8 um-c11-buffon> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un vrai parquet vu de haut, des aiguilles à coudre qui tombent ; les rouges coupent une rainure ; la fraction et la courbe du bas donnent π */
var H = 620, ND = 100000, PY = 92, PH = 304, DP = 72, RG = "#d0392b";
/* tirage de la démo (générateur mulberry32, toujours la même suite) : x, y (en rainures), angle, nombre de rouges cumulé */
var DM = null;
function alea(s){ s = s >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function coupe(y, th, r){ var f = y - Math.floor(y); return Math.min(f, 1 - f) <= r / 2 * Math.abs(Math.sin(th)); }
function tirage(){ if (DM) return DM; var R = alea(1777), x = new Float32Array(ND), y = new Float32Array(ND), a = new Float32Array(ND), h = new Int32Array(ND + 1), i; for (i = 0; i < ND; i++){ y[i] = R() * 4; a[i] = R() * Math.PI; x[i] = R(); h[i + 1] = h[i] + (coupe(y[i], a[i], 0.8) ? 1 : 0); } return (DM = {x: x, y: y, a: a, h: h}); }
SFA.sim({
  id: "um-c11-buffon", ch: "c11", tag: "Probabilités géométriques",
  titre: "L'aiguille de Buffon : π tombe du ciel",
  resume: "Lance des milliers d'aiguilles sur un parquet : la fréquence de celles qui touchent une rainure donne π.",
  but: "Touche le parquet pour jeter dix aiguilles, ou laisse-les pleuvoir : la proportion d'aiguilles rouges (celles qui coupent une rainure) tend vers 2ℓ/(πd), et 2ℓn/(d·rouges) vers π. Change la longueur de l'aiguille : le résultat reste π.",
  aRetenir: "Une aiguille de longueur ℓ lancée sur un parquet de rainures espacées de d (ℓ ≤ d) coupe une rainure avec la probabilité 2ℓ/(πd). On en déduit π ≈ 2ℓ·n / (d·nombre d'aiguilles qui coupent). Le π vient de l'angle aléatoire : la projection verticale de l'aiguille vaut ℓ|sin θ| et la valeur moyenne de |sin θ| sur [0 ; π] est 2/π. Histoire : Georges-Louis Leclerc, comte de Buffon, pose le problème en 1733 et le publie en 1777 : c'est le premier problème de probabilité géométrique et l'ancêtre des méthodes de Monte-Carlo.",
  piege: "L'estimation converge lentement : pour ℓ = 0,8 d, l'erreur typique vaut environ 3/√n. Avec 100 000 lancers, π est connu à 0,01 près ; pour 0,001 près, il en faut environ dix millions. Les 3408 lancers de Lazzarini (1901) qui donnent 3,1415929 sont trop beaux pour être honnêtes.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, mem = {}, run = false, tir = tirage(), st = {};
    function zero(){ st = {n: 0, hit: 0, L: [], hist: [], next: 1}; } zero();
    var ratio = k.slider("Longueur de l'aiguille ℓ / écart d des rainures", 0.2, 1, 0.05, 0.8, "", function(){ demo.stop(); zero(); run = true; }), speed = k.seg("Cadence", [[1, "1 par image"], [10, "10"], [100, "100"], [1000, "1000"]], 10, function(){ libre(); run = true; });
    k.button("▶ / ⏸ Lancer", function(){ var d = demo.on; libre(); run = d ? true : !run; }, true); k.button("Un lancer", function(){ libre(); run = false; jette(1); }); k.button("Recommencer", function(){ demo.stop(); zero(); run = false; });
    var demo = D.demo(k, function(){ ratio.set(0.8); run = false; }), ro = k.readouts(["Aiguilles lancées", "Aiguilles qui coupent", "Fréquence observée", "Probabilité 2ℓ/(πd)", "Estimation de π", "Écart à π"]), nt = D.note(k);
    function libre(){ if (demo.on){ demo.stop(); zero(); } }
    function jette(m){ var r = +ratio.value, i; for (i = 0; i < m; i++){ var y = Math.random() * 4, a = Math.random() * Math.PI, x = Math.random(), h = coupe(y, a, r); st.n++; if (h) st.hit++; if (m - i <= 220){ st.L.push({x: x, y: y, a: a, h: h, t: T0 + (m <= 10 ? i * 0.05 : 0)}); if (st.L.length > 220) st.L.shift(); } if (st.hit && (st.n >= st.next || st.n < 30)){ st.hist.push([st.n, 2 * r * st.n / st.hit]); st.next = Math.max(st.n + 1, Math.ceil(st.n * 1.03)); } } }
    /* ---- démo ---- */
    function nb(t){ return t < 3.3 ? 3.2 * t : t < 6.6 ? D.lerp(10.56, 30, D.u(t, 3.3, 6.6)) : t < 12.2 ? 30 : t < 22.4 ? 30 * Math.pow(10000 / 30, D.u(t, 12.2, 17.2)) : 10000 * Math.pow(10, D.ease(D.u(t, 22.6, 27))); }
    function hdemo(n){ var L = [], i = 1; while (i <= n){ if (tir.h[i]) L.push([i, 1.6 * i / tir.h[i]]); i = i < 30 ? i + 1 : Math.ceil(i * 1.03); } if (tir.h[n]) L.push([n, 1.6 * n / tir.h[n]]); return L; }
    var e4 = 16000 / tir.h[10000], TI = [[0, "Trouver π en jetant des aiguilles ?", ""], [3.5, [["Rouge", RG], [" : elle coupe une rainure"]], ["on compte toutes les aiguilles, et les rouges à part", "on compte les rouges à part"]],
      [7, [["Pourquoi π ? "], ["À cause de l'angle", "#1a5fa8"]], ["l'inclinaison décide de la hauteur qu'occupe l'aiguille", "l'angle décide de la hauteur occupée"]],
      [12.3, "On en jette 10 000", ["plus on en jette, moins l'estimation bouge"]],
      [17.5, [["10 000 aiguilles : "], ["π ≈ " + D.fx(e4, 2), RG]], [D.fx(tir.h[10000], 0) + " rouges sur 10 000"]],
      [22.6, [["Oui : "], ["le hasard donne π", RG]], ["mais lentement : 100 fois plus de lancers pour une décimale de plus", "100 fois plus de lancers par décimale"]]];
    c.pointer(function(type, e){ var p = V.pt(e), z = p.y > PY && p.y < PY + PH; if (type === "move"){ c.cv.style.cursor = z ? "pointer" : "default"; return; } if (type === "down" && z){ libre(); jette(10); } });
    /* ---- dessin ---- */
    /* aiguille à coudre : pointe à gauche, chas à droite ; longueur exacte L, centre (x, y), z = hauteur de chute (0 : posée) */
    function aig(ctx, x, y, a, L, col, z, dk, g){ var w = (g || 1) * 1.9, e = L / 2 * (1 + 0.7 * z), co = Math.cos(a), si = Math.sin(a); function tr(ox, oy){ ctx.save(); ctx.translate(x + ox, y + oy); ctx.rotate(-a); ctx.beginPath(); ctx.moveTo(-e, 0); ctx.quadraticCurveTo(-e * 0.55, -w, e * 0.5, -w); ctx.lineTo(e - w, -w * 1.25); ctx.quadraticCurveTo(e, -w * 1.1, e, 0); ctx.quadraticCurveTo(e, w * 1.1, e - w, w * 1.25); ctx.lineTo(e * 0.5, w); ctx.quadraticCurveTo(-e * 0.55, w, -e, 0); ctx.closePath(); }
      tr(2 + 34 * z, 2.6 + 46 * z); ctx.fillStyle = dk ? "rgba(0,0,0," + (0.45 - 0.3 * z) + ")" : "rgba(70,45,15," + (0.30 - 0.20 * z) + ")"; ctx.fill(); ctx.restore(); tr(0, 0); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = w * 0.4; ctx.beginPath(); ctx.moveTo(-e * 0.7, -w * 0.25); ctx.lineTo(e * 0.6, -w * 0.4); ctx.stroke(); ctx.fillStyle = dk ? "#2a2117" : "#f0dfc0"; ctx.beginPath(); ctx.ellipse(e - w * 3, 0, Math.min(w * 1.5, e * 0.2), w * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
    /* parquet : quatre lames entières et deux bords, fil du bois, rainures ; gardé en mémoire */
    function parquet(ctx, W, dk){ var w = W - 20, r = ctx.getTransform().a, cle = [Math.round(w), r.toFixed(3), dk].join(); if (mem.k !== cle){ mem.k = cle; var cv = mem.cv = document.createElement("canvas"); cv.width = Math.round(w * r); cv.height = Math.round(PH * r); var x = cv.getContext("2d"), R = alea(7), i, j, B = ["#ecd6ae", "#e6cc9f", "#efdcb8", "#e9d1a6", "#edd8b2", "#e7cea2"]; x.scale(r, r); function n(z, f){ return dk ? D.mix(z, "#120d07", f || 0.66) : z; }
        for (i = -1; i < 5; i++){ var y = 8 + i * DP; x.fillStyle = n(B[i + 1]); x.fillRect(0, y, w, DP); for (j = 0; j < 26; j++){ var yy = y + 3 + R() * (DP - 6), x0 = R() * w, l = 60 + R() * 260, am = 1 + R() * 3; x.strokeStyle = n(R() < 0.5 ? "#d9bb88" : "#f6e7c9", 0.60); x.globalAlpha = 0.35 + R() * 0.4; x.lineWidth = 0.7 + R() * 0.9; x.beginPath(); x.moveTo(x0, yy); x.bezierCurveTo(x0 + l * 0.3, yy - am, x0 + l * 0.6, yy + am, x0 + l, yy); x.stroke(); } x.globalAlpha = 1; }
        for (i = 0; i < 5; i++){ y = 8 + i * DP; x.fillStyle = dk ? "#050302" : "#8a6636"; x.fillRect(0, y - 1.6, w, 3.2); x.fillStyle = dk ? "rgba(255,220,160,.16)" : "rgba(255,250,235,.9)"; x.fillRect(0, y + 1.6, w, 1.2); } }
      ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.18)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; D.rr(ctx, 10, PY, w, PH, 12); ctx.fillStyle = dk ? "#2a2117" : "#e9d1a6"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, 10, PY, w, PH, 12); ctx.clip(); ctx.drawImage(mem.cv, 10, PY, w, PH); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), r = on ? 0.8 : +ratio.value, n, hit, hist, A = [], i, mx = mob ? 75 : 130, lon = r * DP, pr = 2 * r / Math.PI;
      if (on){ var nf = nb(t); n = Math.floor(nf); hit = tir.h[n]; hist = hdemo(n); for (i = Math.max(0, n - mx); i < n; i++) A.push({x: tir.x[i], y: tir.y[i], a: tir.a[i], h: tir.h[i + 1] > tir.h[i], z: 0}); if (t < 6.6) for (i = n; i < Math.min(n + 3, nf + 1.5); i++){ var u = (i - nf) / 1.5; A.push({x: tir.x[i], y: tir.y[i], a: tir.a[i], h: false, z: u, v: 1}); } }
      else { n = st.n; hit = st.hit; hist = hit ? st.hist.concat([[n, 2 * r * n / hit]]) : []; A = st.L.slice(-mx).map(function(q){ var u = run && speed.value > 1 ? 0 : D.clamp(1 - (T0 - q.t) / 0.45, 0, 1); return {x: q.x, y: q.y, a: q.a, h: q.h && u < 0.05, z: u * u, v: u > 0.6 ? 1 - (u - 0.6) * 2 : 1}; }); }
      var es = hit ? 2 * r * n / hit : NaN, exp = on ? Math.min(D.u(t, 6.9, 7.5), 1 - D.u(t, 11.8, 12.3)) : 0;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, hit ? [[D.fx(n, 0) + (n > 1 ? " aiguilles : " : " aiguille : ")], ["π ≈ " + D.fx(es, n < 1000 ? 2 : 3), RG]] : [[n ? D.fx(n, 0) + (n > 1 ? " aiguilles, aucune rouge" : " aiguille, pas rouge") : "Touche le parquet"]], n ? [D.fx(hit, 0) + (hit > 1 ? " rouges" : " rouge") + " sur " + D.fx(n, 0) + " : " + D.pc(hit / n, 1)] : ["dix aiguilles tombent à chaque fois"]);
      D.raw(ctx, function(){ parquet(ctx, W, dk); ctx.save(); D.rr(ctx, 10, PY, W - 20, PH, 12); ctx.clip();
        /* aiguilles posées, puis celles qui tombent */
        var X0 = 30, XW = W - 60, ac = dk ? "#b9c9de" : "#5c6f89", rc = dk ? "#ff6f61" : RG; A.sort(function(a, b){ return b.z === a.z ? 0 : a.z - b.z; }); A.forEach(function(q){ ctx.globalAlpha = q.v == null ? 1 : D.clamp(q.v, 0, 1) * (1 - 0.5 * q.z); aig(ctx, X0 + q.x * XW, PY + 8 + q.y * DP, q.a + q.z * 1.4, lon, q.h ? rc : ac, q.z, dk); }); ctx.globalAlpha = 1;
        /* au début, un anneau montre où l'aiguille coupe la rainure */
        if (on && t > 3.4 && t < 6.9){ A.forEach(function(q){ if (!q.h) return; var g = Math.round(q.y), s = (q.y - g) / Math.sin(q.a), x = X0 + q.x * XW + s * Math.cos(q.a) * DP; ctx.globalAlpha = Math.min(1, D.u(t, 3.4, 4)) * (1 - D.u(t, 6.6, 6.9)); ctx.strokeStyle = rc; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, PY + 8 + g * DP, 7.5, 0, 6.2832); ctx.stroke(); }); ctx.globalAlpha = 1; }
        /* pourquoi π : une seule aiguille qui tourne, sa hauteur, et la moyenne */
        if (exp > 0){ ctx.globalAlpha = exp; ctx.fillStyle = dk ? "rgba(13,22,38,.93)" : "rgba(255,255,255,.94)"; ctx.fillRect(10, PY, W - 20, PH); var an = Math.PI * D.u(t, 7.5, 10.6), R2 = mob ? 58 : 92, cx = mob ? 82 : 128, cy = PY + (mob ? 168 : 156), gl = mob ? 176 : 266, gr = W - 30, hs = R2 * Math.sin(an), bl = dk ? "#7db2ff" : D.BLUE, ve = dk ? "#5fd39a" : D.GREEN, ik = dk ? "#eef2f8" : D.INK, mu = dk ? "#a3aec0" : D.MUT;
          D.line(ctx, [[cx - R2, cy], [cx + R2, cy]], mu, 1.2, [4, 4]); ctx.strokeStyle = mu; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, -an, true); ctx.stroke(); ctx.globalAlpha = exp * D.u(an, 0.25, 0.5); D.T(ctx, "θ", cx + 35 * Math.cos(an / 2), cy - 35 * Math.sin(an / 2), {s: 16, w: 800, c: ik}); ctx.globalAlpha = exp; aig(ctx, cx, cy, an, R2 * 2, rc, 0, dk, mob ? 1.7 : 2.3);
          var yb2 = cy + R2, Yp = function(v){ return yb2 - v * 2 * R2; }; D.line(ctx, [[cx + R2 * Math.cos(an), cy - hs], [gl, cy - hs]], bl, 1, [3, 4]); D.line(ctx, [[cx - R2 * Math.cos(an), cy + hs], [gl - 14, cy + hs]], bl, 1, [3, 4]); if (hs > 6){ D.arrow(ctx, gl - 14, cy, gl - 14, cy - hs, bl, 3, 9); D.arrow(ctx, gl - 14, cy, gl - 14, cy + hs, bl, 3, 9); }
          D.line(ctx, [[gl, yb2 - 2 * R2 - 8], [gl, yb2], [gr, yb2]], mu, 1.4); D.T(ctx, "θ = 0°", gl, yb2 + 13, {s: 12.5, w: 600, c: mu, a: "left"}); D.T(ctx, "180°", gr, yb2 + 13, {s: 12.5, w: 600, c: mu, a: "right"}); D.T(ctx, "hauteur ÷ longueur", gl, PY + (mob ? 84 : 42), {s: mob ? 13 : 14.5, w: 700, c: bl, a: "left"}); D.T(ctx, "1", gl - (hs > R2 * 0.9 ? 24 : 8), Yp(1), {s: 13, w: 700, c: mu, a: "right"});
          var P = []; for (i = 0; i <= 90; i++){ var q = Math.PI * i / 90; if (q > an) break; P.push([gl + (gr - gl) * i / 90, Yp(Math.sin(q))]); } P.push([gl + (gr - gl) * an / Math.PI, Yp(Math.sin(an))]); D.line(ctx, P, bl, 3); D.disc(ctx, P[P.length - 1][0], P[P.length - 1][1], 5, bl);
          ctx.globalAlpha = exp * D.u(t, 8.4, 8.8); D.T(ctx, mob ? "chance de couper = hauteur ÷ écart d" : "chance de couper une rainure = hauteur ÷ écart d", W / 2, PY + 285, {s: mob ? 14 : 16, w: 800, c: ik}); ctx.globalAlpha = exp;
          var mo = D.u(t, 10.5, 10.9); if (mo > 0){ ctx.globalAlpha = exp * mo; D.line(ctx, [[gl, Yp(2 / Math.PI)], [gr, Yp(2 / Math.PI)]], ve, 2.4, [7, 5]); D.T(ctx, "moyenne", (gl + gr) / 2, Yp(2 / Math.PI) + 15, {s: mob ? 13.5 : 16, w: 800, c: ve}); D.T(ctx, mob ? "2/π" : "2/π ≈ 0,64", (gl + gr) / 2, Yp(2 / Math.PI) + (mob ? 32 : 37), {s: mob ? 15 : 18, w: 800, c: ve}); } ctx.globalAlpha = 1; }
        ctx.restore(); });
      /* carte du bas : la fraction, puis l'estimation au fil des lancers */
      var y0 = PY + PH + 12, hc = H - y0 - 12; D.card(ctx, 10, y0, W - 20, hc); D.eq(ctx, ["π ≈ ", {f: [["2 × " + D.nz(r, 2) + " × " + D.fx(n, 0) + " aiguille" + (n > 1 ? "s" : "")], [[D.fx(hit, 0) + " rouge" + (hit > 1 ? "s" : ""), D.RED]]]}, " ≈ ", [hit ? D.fx(es, 3) : "?", D.RED]], W / 2, y0 + 33, {s: mob ? 17 : 20, a: "center", mx: W - 44});
      var em = on ? 5 : Math.max(3, Math.ceil(Math.log10(Math.max(n, 1)) - 1e-9)), G = D.plot(ctx, {L: 54, R: W - 46, T: y0 + 78, B: y0 + hc - 24, x0: 0, x1: em, y0: 2.3, y1: 4, xt: [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(function(z){ return z <= em; }).map(function(z){ return [z, z > 5 ? "10^{" + z + "}" : D.fx(Math.pow(10, z), 0)]; }), yt: [[2.5, "2,5"], [3, "3"], [3.5, "3,5"], [4, "4"]]}), lx = function(m){ return G.X(Math.log10(Math.max(1, m))); };
      D.raw(ctx, function(){ ctx.beginPath(); for (i = 0; i <= 80; i++){ var m = Math.pow(10, em * i / 80), b = 1.96 * (2 * r / (pr * pr)) * Math.sqrt(pr * (1 - pr) / m); ctx.lineTo(lx(m), G.Y(Math.min(4, Math.PI + b))); } for (i = 80; i >= 0; i--){ m = Math.pow(10, em * i / 80); b = 1.96 * (2 * r / (pr * pr)) * Math.sqrt(pr * (1 - pr) / m); ctx.lineTo(lx(m), G.Y(Math.max(2.3, Math.PI - b))); } ctx.closePath(); ctx.fillStyle = dk ? "rgba(125,178,255,.13)" : "rgba(26,95,168,.10)"; ctx.fill(); });
      D.line(ctx, [[G.L, G.Y(Math.PI)], [G.R, G.Y(Math.PI)]], D.GREEN, 1.8, [6, 4]); D.T(ctx, "π", G.R + 11, G.Y(Math.PI), {s: 16, w: 800, c: D.GREEN}); ctx.save(); ctx.beginPath(); ctx.rect(G.L, G.T, G.R - G.L + 8, G.B - G.T); ctx.clip(); if (hist.length > 1) D.line(ctx, hist.map(function(q){ return [lx(q[0]), G.Y(D.clamp(q[1], 1, 6))]; }), D.RED, 2.4); ctx.restore(); if (hit && es > 2.3 && es < 4) D.dot(ctx, lx(n), G.Y(es), D.RED, 5); D.T(ctx, mob ? "estimation de π selon le nombre de lancers" : "estimation de π selon le nombre d'aiguilles jetées", G.R, y0 + 66, {s: 12.5, w: 700, c: D.MUT, a: "right"});
      V.end();
      ro.set(0, D.fx(n, 0)); ro.set(1, D.fx(hit, 0)); ro.set(2, n ? D.pc(hit / n, 2) : "?"); ro.set(3, D.pc(pr, 2)); ro.set(4, hit ? D.fx(es, 4) : "?"); ro.set(5, hit ? D.fx(Math.abs(es - Math.PI), 4) : "?");
      nt("Les aiguilles rouges coupent une rainure, les grises non. Seules les dernières sont dessinées ; les compteurs, eux, comptent tout. Bande bleue : là où l'estimation tombe 95 fois sur 100.", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (run) jette(+speed.value); render(); }).play();
  }
});
})();
/* </v8 um-c11-buffon> */

/* 2 ---------------------------------------------------------------- π Monte-Carlo */
SFA.sim({
  id: "um-c11-pi-monte-carlo", ch: "c11", tag: "Monte-Carlo",
  titre: "π par Monte-Carlo : des points au hasard dans un carré",
  resume: "Des points tirés au hasard dans un carré unité : 4 × (part dans le quart de disque) tend vers π.",
  but: "Lance des milliers de points : la fraction qui tombe dans le quart de disque tend vers π/4. Observe la bande d'erreur en 1/√n.",
  aRetenir: "Le quart de disque de rayon 1 a pour aire π/4 et le carré 1 : un point uniforme tombe dedans avec la probabilité π/4. Donc π ≈ 4 × (points dedans)/n. L'erreur typique vaut 4√(p(1−p)/n) ≈ 1,64/√n : pour gagner une décimale, il faut 100 fois plus de points. Histoire : la méthode « Monte-Carlo » est baptisée en 1946-1947 par Ulam, von Neumann et Metropolis, à Los Alamos, d'après le casino de Monaco.",
  piege: "Plus de points ne rend pas la méthode « exacte » : l'erreur reste aléatoire et décroît seulement en 1/√n. Un tirage chanceux avec peu de points peut être très proche de π sans que cela prouve quoi que ce soit.",
  build: function(k, S){
    var c = k.canvas(330), g = k.canvas(170);
    var BW = 300, buf = document.createElement("canvas"); buf.width = buf.height = BW; var bctx = buf.getContext("2d");
    var img = bctx.createImageData(BW, BW);
    var st = {n: 0, in_: 0, hist: [], rec: {next: 1}};
    function reset(){ st.n = 0; st.in_ = 0; st.hist = []; st.rec = {next: 1}; img = bctx.createImageData(BW, BW); bctx.putImageData(img, 0, 0); }
    var speed = k.seg("Cadence", [[1, "1 par image"], [20, "20"], [500, "500"], [5000, "5000"]], 20);
    function add(){
      var x = Math.random(), y = Math.random(), inside = x * x + y * y <= 1;
      st.n++; if (inside) st.in_++;
      var px = Math.floor(x * (BW - 1)), py = Math.floor((1 - y) * (BW - 1)), r = inside ? 30 : 234, gg = inside ? 150 : 122, b = inside ? 120 : 26;
      for (var dx = 0; dx < 2; dx++) for (var dy = 0; dy < 2; dy++){ var i = ((py + dy) * BW + px + dx) * 4; if (px + dx < BW && py + dy < BW){ img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255; } }
      if (st.in_ > 0) pushHist(st.hist, st.rec, st.n, 4 * st.in_ / st.n);
    }
    var dirty = false;
    var lp = k.loop(function(){ for (var i = 0; i < speed.value; i++) add(); bctx.putImageData(img, 0, 0); k.redraw(); });
    k.button("▶ / ⏸ Lancer", function(){ lp.running ? lp.pause() : lp.play(); }, true);
    k.button("Recommencer", reset);
    var ro = k.readouts(["Points tirés", "Dans le quart de disque", "Estimation de π", "Erreur observée", "Erreur typique 1,64/√n"]);
    lp.play();
    k.draw(function(){
      var ctx = c.ctx; c.clear(); bgfill(c, "#fbfaf6");
      var s = Math.min(c.H - 24, c.W * 0.5), x0 = 18, y0 = 12;
      ctx.imageSmoothingEnabled = false; ctx.drawImage(buf, x0, y0, s, s); ctx.imageSmoothingEnabled = true;
      ctx.strokeStyle = "#13233a"; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, s, s);
      ctx.strokeStyle = COL.blue; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x0, y0 + s, s, -PI / 2, 0); ctx.stroke();
      txt(c, "1", x0 + s + 8, y0 + s, {size: 12, color: COL.grey}); txt(c, "1", x0, y0 - 1, {size: 12, color: COL.grey, base: "bottom"});
      var tx = x0 + s + 28;
      txt(c, "Aire du quart de disque = π/4", tx, 40, {align: "left", color: COL.blue, size: 14});
      txt(c, "Aire du carré = 1", tx, 64, {align: "left", color: COL.ink, size: 14});
      txt(c, "dedans / total ≈ π/4", tx, 98, {align: "left", color: COL.green, size: 14});
      var est = st.n ? 4 * st.in_ / st.n : NaN;
      txt(c, st.n ? "π ≈ 4 × " + st.in_ + " / " + st.n : "π ≈ 4 × dedans / total", tx, 140, {align: "left", color: COL.ink, size: 15});
      txt(c, st.n ? "= " + F(est, 4) : "", tx, 172, {align: "left", color: COL.red, size: 26, math: true});
      convPlot(g, st.hist, {target: PI, ylo: 2.4, yhi: 3.9, step: 0.25, tl: "π", band: function(n){ return 1.96 * 1.6422 / Math.sqrt(n); }});
      ro.set(0, F(st.n, 0)); ro.set(1, F(st.in_, 0)); ro.set(2, st.n ? F(est, 5) : "—");
      ro.set(3, st.n ? F(Math.abs(est - PI), 5) : "—"); ro.set(4, st.n ? F(1.6422 / Math.sqrt(st.n), 4) : "—");
    });
  }
});

/* 3 ---------------------------------------------------------------- Archimède */
/* refonte vague 7 (28/12/2026) : les polygones se resserrent sur le cercle (6 à 768 côtés), leurs côtés se déroulent sur une règle, l'encadrement de π se referme ; et l'escalier de longueur 4 qui ne marche pas */
(function(){
var D = LX, NS = [6, 12, 24, 48, 96, 192, 384, 768], PI = Math.PI;
/* périmètres pour un cercle de diamètre 1, par la récurrence d'Archimède : hexagones, puis moyenne harmonique et moyenne géométrique */
var PP = (function(){ var o = [], p = 3, P = 2 * Math.sqrt(3); NS.forEach(function(n){ o.push([p, P]); P = 2 * p * P / (p + P); p = Math.sqrt(p * P); }); return o; })();
function deci(i){ return i <= 4 ? 5 : 6; }
function ecr(v, i){ return i === 0 && v === 3 ? "3" : D.fx(v, deci(i)); }
/* polygones intermédiaires entre n et 2n côtés (f de 0 à 1), rayon 1, premier sommet en haut. Inscrit : le milieu de chaque côté est poussé jusqu'au cercle ; circonscrit : chaque coin est coupé par une tangente qui avance */
function inscrit(n, f){ var o = [], a, h = PI / n, i, r = D.lerp(Math.cos(h), 1, f); for (i = 0; i < n; i++){ a = -PI / 2 + 2 * h * i; o.push([Math.cos(a), Math.sin(a)]); if (f > 0) o.push([r * Math.cos(a + h), r * Math.sin(a + h)]); } return o; }
function circonscrit(n, f){ var o = [], a, h = PI / n, i, d = D.lerp(1 / Math.cos(h), 1, f), t = (d - Math.cos(h)) / Math.sin(h); for (i = 0; i < n; i++){ a = -PI / 2 + 2 * h * i; var c = Math.cos(a), s = Math.sin(a); if (f > 0) o.push([c + t * s, s - t * c]); o.push([c - t * s, s + t * c]); } return o; }
function perim(P){ var v = 0; P.forEach(function(q, i){ var z = P[(i + 1) % P.length]; v += Math.hypot(q[0] - z[0], q[1] - z[1]); }); return v / 2; }
/* escalier : m points par quart de cercle, reliés par des pas horizontaux et verticaux passant à l'extérieur ; f replie chaque coin vers la suite */
function escalier(m, f){ var o = [], q, i, h = PI / 2 / m; for (q = 0; q < 4; q++) for (i = 0; i < m; i++){ var a = i * h, b = a + h, c = a + h / 2, X = Math.cos(a), Y = Math.sin(b), x = D.lerp(X, Math.cos(c), f), y = D.lerp(Y, Math.sin(c), f), L = [[X, Math.sin(a)]].concat(f > 0 ? [[X, y], [x, y], [x, Y]] : [[X, Y]]); L.forEach(function(z){ o.push(q === 0 ? [z[0], -z[1]] : q === 1 ? [-z[1], -z[0]] : q === 2 ? [-z[0], z[1]] : [z[1], z[0]]); }); } return o; }
SFA.sim({
  id: "um-c11-archimede", ch: "c11", tag: "Géométrie",
  titre: "Archimède encadre π avec des polygones",
  resume: "Un polygone à l'intérieur, un polygone à l'extérieur : en doublant les côtés, de 6 à 96, les deux périmètres se resserrent sur celui du cercle et coincent π.",
  but: "Regarde les côtés se dérouler sur la règle, puis le nombre de côtés doubler : le périmètre du polygone inscrit monte, celui du circonscrit descend, et π reste entre les deux. Glisse sur la figure pour doubler les côtés, glisse sur la règle pour dérouler les périmètres.",
  aRetenir: "Le périmètre d'un cercle de diamètre 1 vaut π. Le polygone régulier inscrit à n côtés a pour périmètre p<sub>n</sub> = n·sin(π/n), le circonscrit P<sub>n</sub> = n·tan(π/n), et p<sub>n</sub> &lt; π &lt; P<sub>n</sub>. On double les côtés sans trigonométrie : P<sub>2n</sub> = 2p<sub>n</sub>P<sub>n</sub>/(p<sub>n</sub> + P<sub>n</sub>) (moyenne harmonique), puis p<sub>2n</sub> = √(p<sub>n</sub>P<sub>2n</sub>) (moyenne géométrique), à partir de p<sub>6</sub> = 3 et P<sub>6</sub> = 2√3. Archimède de Syracuse (vers 250 av. J.-C.) va jusqu'à 96 côtés ; en arrondissant toujours du bon côté, il démontre 223/71 &lt; π &lt; 22/7, soit 3,1408 &lt; π &lt; 3,1429. La méthode reste la référence en Europe jusqu'au XVII<sup>e</sup> siècle.",
  piege: "Ce n'est pas une mesure de π : c'est un encadrement démontré. Chaque doublement divise l'écart par 4 environ, soit 0,6 chiffre exact de plus. Et « la ligne se rapproche du cercle, donc sa longueur se rapproche de π » est faux : l'escalier obtenu en repliant les coins d'un carré se colle au cercle, mais sa longueur reste 4. Avec les polygones, la conclusion tient parce que le cercle est pris entre deux lignes convexes, et parce que les deux périmètres tendent vers la même valeur.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), G = {}, tick = D.clock();
    var sg = k.seg("Nombre de côtés", NS.map(function(n, i){ return [i, String(n)]; }), 0, function(){ stop(); us.set(100); }), mo = k.seg("Ligne autour du cercle", [["poly", "deux polygones"], ["esc", "un escalier (π = 4 ?)"]], "poly", function(){ stop(); st.lv = 0; sg.set(0); us.set(100); });
    var us = k.slider("Côtés déroulés sur la règle", 0, 100, 1, 0, "%", function(v){ stop(); us.set(v); });
    k.button("Doubler les côtés ▶", function(){ stop(); if (us.value < 100) us.set(100); sg.set((sg.value + 1) % 8); if (!sg.value) st.lv = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["Périmètre inscrit p<sub>n</sub>", "Périmètre circonscrit P<sub>n</sub>", "Écart P<sub>n</sub> − p<sub>n</sub>", "π (pour comparer)"]), nt = k.note("", "");
    var st = {lv: 0, z: 0, uI: 0, uC: 0, ap: 0, drag: null, fa: 1};
    function stop(){ if (demo.on){ demo.stop(); st.ap = 1; st.fa = 1; if (mo.value === "poly"){ us.set(st.uC >= 1 || st.lv > 0 ? 100 : Math.round(100 * (st.uI + st.uC) / 2)); st.uI = st.uC = us.value / 100; } } }
    /* 2 s de question ; inscrit déroulé, puis circonscrit ; l'écart se lit 1 s à 6 côtés ; chaque doublement : T1[i] = [début, durée], puis 1,1 s d'arrêt (le premier est plus long : la figure se range à gauche) */
    var TI = 2, TC = 4.15, TZ = 5.35, T1 = [[6.95, 0.9], [8.95, 0.6], [10.65, 0.6], [12.35, 0.6]], TE = 16.4, TN = 22.3, TF = 26.2;
    function drive(t){ var i, L; st.ap = D.u(t, 0, 1); st.fa = t < TE ? 1 : D.u(t, TE, TE + 0.4);
      if (t < TE){ mo.set("poly"); st.uI = D.u(t, TI, TI + 1.15); st.uC = D.u(t, TC, TC + 1.15); st.z = D.ease(D.u(t, TZ, TZ + 0.6)); L = 0; for (i = 0; i < 4; i++) L += D.u(t, T1[i][0], T1[i][0] + T1[i][1]); st.lv = L; }
      else { mo.set("esc"); st.z = 0; st.uI = st.uC = 1; L = 0; for (i = 0; i < 5; i++) L += D.u(t, TE + 1.3 + i, TE + 1.9 + i); st.lv = L; }
      us.set(Math.round(50 * (st.uI + st.uC))); sg.set(Math.floor(st.lv + 1e-6)); return t > TF; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), a = D.inBox(G.fig, p), b = D.inBox(G.reg, p) && mo.value === "poly";
      if (type === "move"){ c.cv.style.cursor = a || b ? "ew-resize" : "default"; return; }
      if (type === "down" && (a || b)){ stop(); st.drag = {f: a, x: p.x, lv: st.lv, u: us.value}; }
      if (type === "drag" && st.drag){ if (st.drag.f){ st.lv = D.clamp(st.drag.lv + (p.x - st.drag.x) / 80, 0, 7); sg.set(Math.round(st.lv)); } else us.set(D.clamp(st.drag.u + (p.x - st.drag.x) / (G.reg[2] - G.reg[0]) * 130, 0, 100)); }
      if (type === "up") st.drag = null; });
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), esc = mo.value === "esc", lv = st.lv, L = Math.min(7, Math.floor(lv + 1e-6)), f = D.ease(lv - L < 1e-6 ? 0 : lv - L), n = NS[L], m = 1 << L, i, t = demo.t, dm = demo.on, d = deci(L), pn = PP[L][0], Pn = PP[L][1];
      var A = esc ? [] : inscrit(n, f), B = esc ? escalier(m, f) : circonscrit(n, f), vp = esc ? PI : f ? perim(A) : pn, vP = esc ? 4 : f ? perim(B) : Pn, cI = D.BLUE, cC = esc ? D.RED : D.OTX, uI = st.uI, uC = st.uC, done = !esc && uI >= 1 && uC >= 1;
      /* ---- bandeau ---- */
      var big, sm, al = 1, chip = {t: esc ? "étape " + (L + 1) : f ? [n + " → " + NS[L + 1] + " côtés", n + " → " + NS[L + 1]] : [n + " côtés", String(n)], c: D.INK}, arch = !esc && L === 4 && !f && done, non = esc && (dm ? t > TN : L >= 4);
      if (dm && t < TI){ big = "Comment coincer π ?"; sm = ["cercle de diamètre 1 : son périmètre vaut π"]; chip = null; }
      else if (esc){ big = non ? [["Non : ", D.RED], ["la longueur reste 4", D.INK]] : [["π = 4 ?", D.RED]]; sm = non ? ["se coller au cercle ne suffit pas : il faut encadrer", "se coller au cercle ne suffit pas"] : ["on replie les coins d'un carré : périmètre toujours 4", "coins repliés : périmètre toujours 4"]; }
      else if (!done){ big = uC > 0 && dm ? [["Circonscrit : ", D.INK], [uC >= 1 ? "≈ 3,46410" : "?", cC]] : dm ? [["Inscrit : ", D.INK], [uI >= 1 ? "6 × 0,5 = 3" : "?", cI]] : "Côtés mis bout à bout"; sm = ["bout à bout, ça fait le périmètre"]; }
      else if (arch){ big = [["223/71", cI], [" < π < ", D.INK], ["22/7", cC]]; sm = ["96 côtés : 3,1408 < π < 3,1429"]; }
      else { big = [[ecr(pn, L), cI], [" < π < ", D.INK], [ecr(Pn, L), cC]]; sm = L ? ["écart " + D.fx(Pn - pn, d) + " : divisé par 4 environ à chaque doublement", "écart " + D.fx(Pn - pn, d) + " : ÷ 4 environ à chaque fois"] : ["π est coincé entre les deux périmètres"]; if (f) al = 0.22; }   /* entre deux polygones : l'ancien encadrement s'efface, le nouveau n'apparaît qu'à l'arrivée */
      D.head(ctx, W, big, sm, chip, al);
      /* ---- figure : au centre à 6 côtés ; elle se range à gauche au début du passage à 12, pour laisser la place à la loupe ---- */
      var y0 = 90, hF = 318, R = mob ? 104 : 132, cx = D.lerp(W / 2, mob ? 135 : 169, esc ? 1 : D.ease(D.u(lv, 0, 0.45))), cy = y0 + hF / 2, rl = mob ? 45 : 62, lx = W - 22 - rl, ly = y0 + 14 + rl, a1 = st.ap; D.card(ctx, 10, y0, W - 20, hF); G.fig = [14, y0 + 4, W - 14, y0 + hF - 4];
      function chemin(P, X, Y, q, rot, x0, yy0, r1){ var co = Math.cos(rot || 0), si = Math.sin(rot || 0), go = false; ctx.beginPath(); P.forEach(function(z){ var u = z[0] - (x0 || 0), v = z[1] - (yy0 || 0), px = X + q * (u * co - v * si), py = Y + q * (u * si + v * co); if (r1){ px = D.clamp(px, X - 4e4, X + 4e4); py = D.clamp(py, Y - 4e4, Y + 4e4); } if (go) ctx.lineTo(px, py); else ctx.moveTo(px, py); go = true; }); ctx.closePath(); }
      ctx.save(); ctx.globalAlpha = st.fa; ctx.lineJoin = "round"; var ah = D.ease(D.u(a1, 0.35, 1));
      ctx.save(); ctx.globalAlpha = ah * st.fa; chemin(B, cx, cy, R); ctx.fillStyle = D.rgba(cC, dk ? 0.16 : 0.13); ctx.fill(); if (!esc){ chemin(A, cx, cy, R); D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fill(); }); ctx.fillStyle = D.rgba(cI, 0.13); ctx.fill(); } else { D.raw(ctx, function(){ D.disc(ctx, cx, cy, R, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, cx, cy, R, D.rgba(D.INK, 0.05)); }
      ctx.lineWidth = L > 2 ? 1.7 : 2.6; chemin(B, cx, cy, R); ctx.strokeStyle = cC; ctx.stroke(); if (!esc){ chemin(A, cx, cy, R); ctx.strokeStyle = cI; ctx.stroke(); if (L < 4) A.forEach(function(z){ D.disc(ctx, cx + R * z[0], cy + R * z[1], n > 20 ? 1.9 : 3, cI); }); } ctx.restore();
      ctx.strokeStyle = D.INK; ctx.lineWidth = L > 2 && !esc ? 1.3 : 2.2; ctx.beginPath(); ctx.arc(cx, cy, R, -PI / 2, -PI / 2 + 2 * PI * D.ease(D.u(a1, 0, 0.7))); ctx.stroke();
      D.line(ctx, [[cx - R + 3, cy], [cx + R - 3, cy]], D.rgba(D.MUT, 0.8), 1.3, [4, 4]);
      /* loupe : au milieu d'un arc, là où le cercle est le plus loin des deux polygones ; son grossissement suit l'écart. Cachée tant qu'elle ne grossit pas ; le repère sur la figure a la vraie taille de ce qu'elle montre */
      function mil(j){ if (esc) return -PI / 4; var h = PI / NS[j], b0 = -PI / 2 + h; return b0 + Math.round((-PI / 4 - b0) / (2 * h)) * 2 * h; }
      function gross(j){ return Math.max(1, esc ? rl * 0.55 / (R * PI / 2 / (1 << j)) : rl * 0.42 / (R * Math.pow(PI / NS[j], 2))); }
      var L2 = Math.min(7, L + (f > 0 ? 1 : 0)), th = D.lerp(mil(L), mil(L2), f), Zm = Math.exp(D.lerp(Math.log(gross(L)), Math.log(gross(L2)), f)), qx = Math.cos(th), qy = Math.sin(th), ro2 = esc ? 0 : -th - PI / 2, Rz = R * Zm, la = ah * D.ease(D.u(Zm, 1.2, 1.7)) * (esc ? 1 : D.u(lv, 0.45, 0.8));
      if (la > 0){ ctx.globalAlpha = la * st.fa; var sx = cx + R * qx, sy = cy + R * qy, rm = Math.max(6, rl / Zm), dx = lx - sx, dy = ly - sy, dd = Math.hypot(dx, dy); if (dd > rl + rm + 2) D.line(ctx, [[sx + dx / dd * rm, sy + dy / dd * rm], [lx - dx / dd * rl, ly - dy / dd * rl]], D.rgba(D.INK, 0.5), 1.3, [4, 4]); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(sx, sy, rm, 0, 6.2832); ctx.stroke();
        ctx.save(); D.raw(ctx, function(){ D.disc(ctx, lx, ly, rl, dk ? "#1b2b45" : "#f7fafd"); }); ctx.beginPath(); ctx.arc(lx, ly, rl - 1, 0, 6.2832); ctx.clip();
        /* arc du cercle autour du point visé, différences écrites en produits pour rester exactes à fort grossissement */
        var arc = [], e = Math.min(PI, 3 * rl / Rz), co2 = Math.cos(ro2), si2 = Math.sin(ro2); for (i = -40; i <= 40; i++){ var g = e * i / 40, du = -2 * Math.sin(th + g / 2) * Math.sin(g / 2), dv = 2 * Math.cos(th + g / 2) * Math.sin(g / 2); arc.push([lx + Rz * (du * co2 - dv * si2), ly + Rz * (du * si2 + dv * co2)]); }
        chemin(B, lx, ly, Rz, ro2, qx, qy, 1); ctx.fillStyle = D.rgba(cC, 0.15); ctx.fill(); ctx.strokeStyle = cC; ctx.lineWidth = 2.6; ctx.stroke(); if (!esc){ chemin(A, lx, ly, Rz, ro2, qx, qy, 1); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1b2b45" : "#f7fafd"; ctx.fill(); }); ctx.fillStyle = D.rgba(cI, 0.15); ctx.fill(); ctx.strokeStyle = cI; ctx.stroke(); }
        D.line(ctx, arc, D.INK, 2.4); ctx.restore(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.stroke();
        var yl = ly + rl + 15, xc = cx + Math.sqrt(Math.max(0, R * R - (yl - cy) * (yl - cy))) + 8, zt = Zm < 9.95 ? D.fx(Zm, 1) : D.fx(+Zm.toPrecision(2), 0), zs = D.pick(ctx, ["loupe × " + zt, "× " + zt], 13, 700, W - 20 - xc), zw = D.tw(ctx, zs, 13, 700) / 2; D.T(ctx, zs, D.clamp(lx, xc + zw, W - 20 - zw), yl, {s: 13, w: 700, c: D.MUT}); }
      ctx.restore();
      /* ---- règle ---- */
      var y1 = y0 + hF + 8, h1 = 610 - y1, xl = 24, xr = W - 24, hb = 19, yP = y1 + 48, yp = yP + hb + 3, yr = yp + hb + 4, hr = 30, wF = esc ? 4.35 : 3.75, gap = Math.max(1e-9, vP - vp), wZ = gap / 0.32, fz = 0.46 + 0.32 * (PI - vp) / gap, wd = Math.exp(D.lerp(Math.log(wF), Math.log(esc ? wF : wZ), st.z)), fp = D.lerp(PI / wF, esc ? PI / wF : fz, st.z), a0 = PI - fp * wd; D.card(ctx, 10, y1, W - 20, h1); G.reg = [14, y1 + 4, W - 14, yr + hr + 8];
      function X(v){ return xl + (v - a0) / wd * (xr - xl); }
      ctx.save(); ctx.beginPath(); ctx.rect(xl, y1 + 4, xr - xl, h1 - 8); ctx.clip();
      /* règle graduée */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yr, 0, yr + hr, dk ? [[0, "#2c3d5a"], [1, "#1f2c44"]] : [[0, "#f3e7c9"], [1, "#e4d2a6"]]); ctx.fillRect(xl, yr, xr - xl, hr); ctx.strokeStyle = dk ? "#8a97aa" : "#a58b52"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(xl, yr + 0.5); ctx.lineTo(xr, yr + 0.5); ctx.moveTo(xl, yr + hr - 0.5); ctx.lineTo(xr, yr + hr - 0.5); ctx.stroke(); });
      var stp = D.nice(wd / ((xr - xl) / 58)), sub = stp / 10, dc = Math.max(0, -Math.floor(Math.log10(stp) + 1e-9)), j0 = Math.ceil(a0 / sub - 1e-9), j1 = Math.floor((a0 + wd) / sub + 1e-9), ct = dk ? "#c9d3df" : "#4a3b16";
      D.raw(ctx, function(){ for (i = j0; i <= j1; i++){ var x = X(i * sub), maj = i % 10 === 0; ctx.strokeStyle = ct; ctx.lineWidth = maj ? 1.6 : 1; ctx.beginPath(); ctx.moveTo(x, yr); ctx.lineTo(x, yr + (maj ? 12 : i % 5 === 0 ? 9 : 5.5)); ctx.stroke(); if (maj){ var s = D.fx(i * sub, dc), w = D.tw(ctx, s, 12.6, 700) / 2; if (x - w > xl + 1 && x + w < xr - 1) D.T(ctx, s, x, yr + 21, {s: 12.6, w: 700, c: ct}); } } });
      var F1 = 223 / 71, F2 = 22 / 7, rep = arch && X(F1) > xl && X(F2) < xr && st.z > 0.98, vPi = done && st.z > 0.5;
      /* textes des barres : nom à gauche, longueur à droite ; les traits entre les côtés s'interrompent derrière eux */
      var xs0 = Math.max(xl, X(0)), pt = lv - L > 1e-6, q = 0.4;
      function lab(nom, val, v, u, col){ var xe = Math.min(xr, X(v)), wn = D.tw(ctx, nom, 13.6, 800), vs = "", wv = 0; if (u >= 1 && val.length){ vs = D.pick(ctx, val, 13.6, 800, xe - xs0 - wn - 24); wv = D.tw(ctx, vs, 13.6, 800); } if (wv && wv > xe - xs0 - wn - 20){ if (wv > xe - xs0 - 12) vs = ""; else nom = ""; }
        return {nom: nom, vs: vs, xe: xe, zn: nom ? [xs0 + 3, xs0 + wn + 12] : [0, 0], zv: vs ? [xe - wv - 12, xe] : [0, 0], pose: u * (1 + q) >= 0.75 * q, col: col}; }
      var lP = esc ? lab("escalier", ["longueur 4", "4"], 4, 1, cC) : lab("circonscrit", pt ? [] : ["P_{" + n + "} ≈ " + ecr(Pn, L), ecr(Pn, L)], vP, uC, cC), lp = esc ? lab("cercle", ["π ≈ 3,14159"], PI, 1, D.INK) : lab("inscrit", pt ? [] : ["p_{" + n + "}" + (L ? " ≈ " : " = ") + ecr(pn, L), ecr(pn, L)], vp, uI, cI);
      function barre(v, y, u, z, nb){ if (u < 1) return; ctx.fillStyle = z.col; ctx.fillRect(xs0, y, X(v) - xs0, hb); if (nb > 1 && X(v / nb) - X(0) > 7 && !f) D.raw(ctx, function(){ ctx.strokeStyle = dk ? D.N.card : "#ffffff"; ctx.lineWidth = 1.4; ctx.beginPath(); for (i = 1; i < nb; i++){ var x = X(v * i / nb); if ((x > z.zn[0] && x < z.zn[1]) || (x > z.zv[0] && x < z.zv[1])) continue; ctx.moveTo(x, y); ctx.lineTo(x, y + hb); } ctx.stroke(); }); }
      if (!esc){ if (done && a0 < vp) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(62,207,154,.20)" : "rgba(15,122,92,.13)"; ctx.fillRect(X(vp), yP - 4, X(vP) - X(vp), yr + hr - yP + 4); });
        if (rep) [[F1, cI], [F2, cC]].forEach(function(z){ D.line(ctx, [[X(z[0]), y1 + 43], [X(z[0]), yr + 12]], z[1], 2.2); });
        barre(vP, yP, uC, lP, n); barre(vp, yp, uI, lp, n);
        if (vPi) D.line(ctx, [[X(PI), yp - 1], [X(PI), yr + 12]], D.GREEN, 2.4); }
      else { barre(4, yP, 1, lP, 1); if (non) barre(PI, yp, 1, lp, 1); }
      ctx.restore();
      /* côtés en vol, de la figure à la règle : sous tous les textes */
      if (!esc && !f) [[B, vP, yP, uC, cC], [A, vp, yp, uI, cI]].forEach(function(z){ var P = z[0], N = P.length, u = z[3], lon = z[1] / N; if (u <= 0 || u >= 1) return; for (i = 0; i < N; i++){ var w = D.ease((u * (1 + q) - i / N) / q); if (w <= 0) continue; var p = P[(N - i) % N], r = P[(N - i - 1 + N) % N], mx = cx + R * (p[0] + r[0]) / 2, my = cy + R * (p[1] + r[1]) / 2, an = Math.atan2(r[1] - p[1], r[0] - p[0]), le = R * Math.hypot(p[0] - r[0], p[1] - r[1]); while (an > PI / 2) an -= PI; while (an < -PI / 2) an += PI; var tx = X(lon * (i + 0.5)), X1 = D.lerp(mx, tx, w), Y1 = D.lerp(my, z[2] + hb / 2, w), l2 = D.lerp(le, X(lon) - X(0) - (N < 60 ? 1.4 : 0), w), hh = D.lerp(4, hb, w * w); ctx.save(); ctx.translate(X1, Y1); ctx.rotate(an * (1 - w)); ctx.fillStyle = z[4]; ctx.fillRect(-l2 / 2, -hh / 2, l2, hh); ctx.restore(); } });
      /* ---- textes, toujours par-dessus ---- */
      var tf = esc ? 0 : 1; D.T(ctx, "diamètre 1", cx, cy - 13, {s: 14.5, w: 800, c: D.MUT, halo: !esc && !done}); if (tf) D.T(ctx, "périmètre π", cx, cy + 15, {s: 14.5, w: 800, c: D.INK, halo: !done});
      if (esc) [["escalier", cC], ["cercle", D.INK]].forEach(function(z, j){ var y = y0 + hF - 42 + 22 * j, w = D.tw(ctx, z[0], 14, 800); D.T(ctx, z[0], W - 24, y, {s: 14, w: 800, c: z[1], a: "right"}); D.line(ctx, [[W - 48 - w, y], [W - 32 - w, y]], z[1], 3); });
      [[lP, yP, uC], [lp, yp, uI]].forEach(function(z, j){ var l = z[0], bl = dk ? "#0d1421" : "#ffffff", y = z[1] + hb / 2 + 0.5; if (esc && j && !non) return; if (l.nom) if (esc || l.pose) D.raw(ctx, function(){ D.T(ctx, l.nom, xs0 + 8, y, {s: 13.6, w: 800, c: bl, a: "left", halo: D.nt(ctx, l.col), hw: 5}); }); else D.T(ctx, l.nom, xs0 + 8, y, {s: 13.6, w: 800, c: l.col, a: "left", halo: true}); if (l.vs) D.raw(ctx, function(){ D.T(ctx, l.vs, l.xe - 7, y, {s: 13.6, w: 800, c: bl, a: "right"}); }); });
      if (rep) [[F1, "223", "71", cI], [F2, "22", "7", cC]].forEach(function(z){ D.eq(ctx, [{f: [z[1], z[2]]}], X(z[0]), y1 + 26, {s: 14, a: "center", c: z[3]}); });
      if (vPi) D.T(ctx, "π", X(PI), y1 + 28, {s: 22, w: 800, c: D.GREEN});
      if (!rep){ var mt = vPi ? X(PI) - 36 : W - 48, tt = esc ? ["sur la même règle"] : done && st.z > 0.5 ? ["loupe sur la règle", "loupe"] : uI > 0 ? null : ["les côtés, mis bout à bout sur une règle", "les côtés, bout à bout"]; if (tt && D.tw(ctx, tt[tt.length - 1], 14, 800) <= mt) D.fit(ctx, tt, 24, y1 + 25, mt, {s: 14, w: 800, a: "left", c: D.INK, halo: true}); }
      /* accolade de l'écart ; pendant un doublement elle suit les barres, sans nombre ; formules à 96 côtés (et, hors démo, à chaque étape) */
      if (done && st.z > 0.5){ var xa = Math.max(xl, X(vp)), xb = Math.min(xr, X(vP)), yy = yr + hr + 9; D.line(ctx, [[xa, yy], [xb, yy]], D.GREEN, 2); D.line(ctx, [[xa, yy - 4], [xa, yy + 4]], D.GREEN, 2); D.line(ctx, [[xb, yy - 4], [xb, yy + 4]], D.GREEN, 2); if (!f) D.T(ctx, "écart " + D.fx(vP - vp, d), (xa + xb) / 2, yy + 13, {s: 13.5, w: 800, c: D.GREEN}); }
      var ye = y1 + h1 - 27, es = mob ? 13.8 : 14.5, pr = NS[L - 1];
      if (esc){ D.fit(ctx, ["replier un coin ne change pas la longueur de la ligne", "replier un coin ne change pas la longueur"], 24, yr + hr + 22, W - 48, {s: 13.5, w: 700, a: "left"}); if (non) D.fit(ctx, ["les marches ne deviennent jamais tangentes au cercle", "les marches ne deviennent jamais tangentes"], 24, yr + hr + 44, W - 48, {s: 13.5, w: 700, a: "left", c: cC}); }
      else if (done && !f && (arch || !dm)){ if (L === 0){ D.eq(ctx, ["p_{6} = 6 × ", {f: ["1", "2"]}, " = 3"], 24, ye, {s: es, a: "left", c: cI}); D.eq(ctx, ["P_{6} = 2", {q: ["3"]}, "≈ 3,46410"], W - 24, ye, {s: es, a: "right", c: cC}); }
        else { D.eq(ctx, ["P_{" + n + "} = ", {f: ["2·p_{" + pr + "}·P_{" + pr + "}", "p_{" + pr + "} + P_{" + pr + "}"]}], 24, ye, {s: es, a: "left", c: cC, mx: (W - 60) * 0.55}); D.eq(ctx, ["p_{" + n + "} = ", {q: ["p_{" + pr + "}·P_{" + n + "}"]}], W - 24, ye, {s: es, a: "right", c: cI, mx: (W - 60) * 0.42}); } }
      V.end();
      ro.set(0, esc || dm && uI < 1 ? "—" : ecr(pn, L)); ro.set(1, esc || dm && uC < 1 ? "—" : ecr(Pn, L)); ro.set(2, esc || dm && !done ? "—" : D.fx(Pn - pn, d)); ro.set(3, "3,141593");
      var kn = esc + "|" + L; if (st.kn !== kn){ st.kn = kn; if (esc) nt.set("Escalier, étape " + (L + 1) + " : longueur exactement 4. La distance au cercle tend vers 0, mais la longueur, elle, ne tend pas vers π : une limite de courbes ne donne pas toujours la limite des longueurs.", "warn"); else { var rw = ""; for (i = 0; i <= L; i++) rw += "<tr" + (i === L ? " style='font-weight:800'" : "") + "><td>" + NS[i] + "</td><td align=right>" + ecr(PP[i][0], i) + "</td><td align=right>" + ecr(PP[i][1], i) + "</td><td align=right>" + D.fx(PP[i][1] - PP[i][0], deci(i)) + "</td></tr>"; nt.set("Récurrence d'Archimède, sans trigonométrie :<table style='width:100%;border-collapse:collapse;font-size:13px'><tr><th align=left>n</th><th align=right>inscrit</th><th align=right>circonscrit</th><th align=right>écart</th></tr>" + rw + "</table>", ""); } }
    }
    drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g = +sg.value, v;
      if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; drive(0); } }
      else { if (!st.drag || !st.drag.f){ v = Math.max(1, Math.abs(g - st.lv)) * dt / 0.9; st.lv += D.clamp(g - st.lv, -v, v); if (Math.abs(g - st.lv) < 1e-4) st.lv = g; }
        if (mo.value === "poly"){ if (us.value < 100 && Math.abs(st.lv - Math.round(st.lv)) < 1e-6 || us.value >= 100) st.uI = st.uC = us.value / 100; v = us.value >= 100 ? 1 : 0; st.z = D.clamp(st.z + (v ? dt : -dt) / 0.6, 0, 1); } else { st.uI = st.uC = 1; st.z = 0; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();   /* au repos, plus de dessin inutile */
  }
});
})();

/* 4 ---------------------------------------------------------------- Monty Hall */
/* Générateur pseudo-aléatoire « mulberry32 » (graine 32 bits) : la même suite est recalculée en Python pour vérifier la simulation. */
function mhRng(seed){
  var a = seed >>> 0;
  return function(){
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/* une partie à N portes : voiture et premier choix au hasard ; l'animateur laisse fermées ta porte et « l'autre » (la voiture si tu ne l'as pas) */
function mhGame(r, N){
  var car = Math.floor(r() * N), pick = Math.floor(r() * N), other;
  if (pick === car){ other = Math.floor(r() * (N - 1)); if (other >= pick) other++; } else other = car;
  return {car: car, pick: pick, other: other, keepWins: pick === car};
}
/* cadence des parties simulées : 30 parties dans la 1re seconde (les barres sont debout tout de suite), puis la cadence monte
   linéairement pendant 1,5 s jusqu'à R parties par seconde, constante ensuite ; R est choisi pour finir pile à NG parties au bout de D secondes */
var MH = {NG: 600, D: 9.0, n1: 30, ramp: 1.5};
MH.R = (MH.NG - MH.n1 - MH.ramp * MH.n1 / 2) / (MH.D - 1 - MH.ramp / 2);
function mhCum(t){
  if (t <= 0) return 0;
  if (t >= MH.D) return MH.NG;
  if (t < 1) return MH.n1 * t;
  if (t < 1 + MH.ramp){ var s = t - 1; return MH.n1 + MH.n1 * s + (MH.R - MH.n1) * s * s / (2 * MH.ramp); }
  return MH.n1 + MH.ramp * (MH.n1 + MH.R) / 2 + MH.R * (t - 1 - MH.ramp);
}
function mhBatch(N, seed){
  var r = mhRng(seed), games = [], kw = [0];
  for (var i = 0; i < MH.NG; i++){ var g = mhGame(r, N); games.push(g); kw.push(kw[i] + (g.keepWins ? 1 : 0)); }
  return {N: N, seed: seed, games: games, kw: kw};
}
SFA.sim({
  id: "um-c11-monty-hall", ch: "c11", tag: "Probabilités conditionnelles",
  titre: "Le problème de Monty Hall",
  resume: "Trois portes, une voiture : faut-il changer de porte après que le présentateur a ouvert une porte perdante ? Regarde la démo, joue, puis lance des centaines de parties.",
  but: "La démo tourne toute seule : choix, porte ouverte par le présentateur, explication 1/3 – 2/3, puis des centaines de parties. Clique sur une porte pour jouer toi-même (clique ensuite sur ta porte pour la garder ou sur l'autre pour changer), lance des centaines de parties et passe à 10 puis 100 portes.",
  aRetenir: "Ta porte de départ cache la voiture avec la probabilité 1/3 ; les deux autres portes ensemble, avec la probabilité 2/3. Le présentateur sait où est la voiture, n'ouvre jamais ta porte et ouvre toujours une porte perdante parmi les deux autres : ta porte garde sa probabilité 1/3 et les 2/3 se reportent entièrement sur la porte restante. Garder gagne 1/3 des parties, changer 2/3. Avec Bayes : tu choisis la 1, il ouvre la 3 ; P(il ouvre la 3) = 1/3 · 1/2 + 1/3 · 1 = 1/2 (si la voiture est derrière ta porte, il a le choix entre deux chèvres et en ouvre une au hasard), donc P(voiture en 2 | il ouvre la 3) = (1/3 · 1)/(1/2) = 2/3. Avec N portes (il en ouvre N − 2 perdantes), garder gagne 1/N et changer (N − 1)/N. Histoire : formulé sous ce nom par Steve Selvin (1975), rendu célèbre en 1990 par Marilyn vos Savant dans le magazine Parade, d'après le jeu télévisé « Let's Make a Deal » de Monty Hall ; des milliers de lecteurs, dont des mathématiciens, ont protesté, et Paul Erdős n'a été convaincu qu'en voyant une simulation.",
  piege: "Ce n'est pas « deux portes, donc une chance sur deux » : les deux portes fermées n'ont pas la même histoire. Ta porte a été choisie au hasard ; l'autre a été épargnée par un présentateur qui savait. S'il ouvrait au hasard une des deux autres portes (au risque de montrer la voiture) et tombait par chance sur une chèvre, garder et changer gagneraient alors chacun avec la probabilité 1/2.",
  build: function(k, S){
    var VW = 456, VH = 380, YF = 300, PI = Math.PI, FONT = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
    /* palette : studio bleu nuit, une seule teinte chaude (laiton), trois couleurs de sens */
    var C = {warm: "#FFE6BF", blue: "#5B8DEF", green: "#34C27A", brass: "#B08D57", grey: "#9AA3B2", rim: "#CFE0FF"};
    var TH_MAX = 82 * PI / 180, TH_CLICK = 3 * PI / 180, TH_REB = 2 * PI / 180;
    function mk(){ return document.createElement("canvas"); }
    var c = k.canvas(380, {ratio: 5 / 6}), rc = mk(), rx = rc.getContext("2d"), pc1 = mk(), px1 = pc1.getContext("2d"), pc2 = mk(), px2 = pc2.getContext("2d"), DPR = 1;
    /* hauteur = 5/6 de la largeur (format 6:5) ; en plein écran, limitée à la hauteur de l'écran (la scène est alors centrée) */
    c.resize = function(){
      var cv = c.cv, w = Math.max(260, cv.parentNode ? cv.parentNode.clientWidth : 600), hh = Math.round(w * 5 / 6);
      if (document.fullscreenElement) hh = Math.min(hh, Math.round(window.innerHeight * 0.78));
      DPR = window.devicePixelRatio || 1;
      cv.width = Math.round(w * DPR); cv.height = Math.round(hh * DPR); cv.style.height = hh + "px";
      [rc, pc1, pc2].forEach(function(q){ q.width = cv.width; q.height = cv.height; });
      c.W = w; c.H = hh; c.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      k.redraw();
    };
    c.resize();
    var NOMS = {3: "Trois", 10: "Dix", 100: "Cent"}, FOIS = {3: "Deux", 10: "Neuf", 100: "99"};
    /* calage sur la voix d'Enzo (secondes) */
    var TL = [["intro", 3.0], ["choix", 1.5], ["ouvre", 2.5], ["question", 2.5], ["fois", 4.5], ["untiers", 2.5], ["deuxtiers", 3.0],
              ["elimine", 2.5], ["change", 2.0], ["parties", MH.D + 0.35], ["resultat", 3.5]];
    var TS = {}, TLD = 0; TL.forEach(function(p){ TS[p[0]] = TLD; TLD += p[1]; });
    var st = {N: 3, mode: "demo", T: 0, loop: 0, speed: 1, time: 0, demo: null, batch: null, prev: null, massT: 0,
              man: {phase: "choose", pick: -1, car: 0, other: -1, t: 0, final: -1, sw: false, win: null, pending: -1},
              ms: {keep: [0, 0], sw: [0, 0]}, dA: [], cap: {s: "", t: -9, old: "", tOld: -9}, pose: null, spot: [], lastT: 0, geo: null, ox: 0, oy: 0, u: 1, lastV: null};
    /* page dédiée : la démo est calée sur l'ouverture de la page (même horloge que l'enregistrement) */
    if (window.SFA_SIMPAGE && window.performance) st.T = Math.min(1.2, performance.now() / 1000);
    function rand(n){ return Math.floor(Math.random() * n); }
    function newSeed(){ return Math.floor(Math.random() * 4294967296) >>> 0; }
    function clamp(x, a, b){ return x < a ? a : x > b ? b : x; }
    function ease(x){ x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
    function eio(x){ x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function lerp(a, b, f){ return a + (b - a) * f; }
    function fin(t, t0, d){ return ease((t - t0) / (d || 0.25)); }                 /* apparition en 0,25 s */
    function win(t, t0, t1, d){ return fin(t, t0, d) * (1 - fin(t, t1, d)); }       /* apparition puis disparition */
    function frac(a, N){ return a + "/" + N; }
    function pc(x){ return S.fmt(x * 100, 1).replace(/^(\d+)$/, "$1,0") + " %"; }
    function zeros(N){ var a = []; for (var i = 0; i < N; i++) a.push(0); return a; }
    function hex(c){ return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
    function mix(a, b, f){ var A = hex(a), B = hex(b); return "#" + A.map(function(v, i){ var q = Math.round(lerp(v, B[i], clamp(f, 0, 1))).toString(16); return q.length < 2 ? "0" + q : q; }).join(""); }
    function rgbaW(a){ return "rgba(255,230,191," + clamp(a, 0, 1).toFixed(3) + ")"; }
    function lg(ctx, x0, y0, x1, y1, stops){ var g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
    function rg(ctx, x, y, r0, r1, stops){ var g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
    function rr(ctx, x, y, w, h, r){ S.draw.rrect({ctx: ctx}, x, y, w, h, r); }
    /* ---------- portes (les portes occupent environ la moitié du cadre) ---------- */
    function geo(N){
      var R = [], i, cc, r;
      if (N === 3){ [107, 225, 343].forEach(function(x){ R.push({x: x, y: 72, w: 98, h: 228, j: 7, lin: 20, big: true}); }); }
      else if (N === 10){ for (i = 0; i < 10; i++){ cc = i % 5; r = Math.floor(i / 5); R.push({x: 106 + cc * 69, y: 66 + r * 124, w: 58, h: 102, j: 4, lin: 14}); } }
      else { for (i = 0; i < 100; i++){ cc = i % 20; r = Math.floor(i / 20); R.push({x: 104 + cc * 17.3, y: 56 + r * 48.4, w: 14, h: 41, j: 0, lin: 0, tiny: true}); } }
      return R;
    }
    function losersOf(N, pick, other){ var L = []; for (var i = 0; i < N; i++) if (i !== pick && i !== other) L.push(i); return L; }
    function othersOf(N, pick){ var o = []; for (var i = 0; i < N; i++) if (i !== pick) o.push(i); return o; }
    /* ouverture (1 s) : déclic (3°, 0,12 s), largeur visible en ease-in-out (départ lent, 0,7 s), rebond de 2° (0,18 s) */
    function prof(e){
      if (!(e > 0)) return {th: 0, thread: 0};
      if (e < 0.12){ var s = e / 0.12; return {th: TH_CLICK * (1 - (1 - s) * (1 - s)), thread: s}; }
      if (e < 0.82){ var s2 = (e - 0.12) / 0.7; return {th: Math.acos(lerp(Math.cos(TH_CLICK), Math.cos(TH_MAX), eio(s2))), thread: clamp(1 - s2 / 0.25, 0, 1)}; }
      if (e < 1.0) return {th: TH_MAX - TH_REB * Math.sin(PI * (e - 0.82) / 0.18), thread: 0};
      return {th: TH_MAX, thread: 0};
    }
    function opn(th){ return (1 - Math.cos(th)) / (1 - Math.cos(TH_MAX)); }
    /* ---------- objets : chèvre, voiture, présentateur ---------- */
    /* chèvre de profil (vers la droite), sol en (x, y), taille s (hauteur ≈ 0,84 s), compression horizontale kx */
    function goat(ctx, x, y, s, kx){
      var u = s / 100; ctx.save(); ctx.translate(x, y); ctx.scale(u * (kx || 1), u); ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.fillStyle = rg(ctx, 0, 0, 2, 46, [[0, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]); ctx.save(); ctx.scale(1, 0.14); ctx.beginPath(); ctx.arc(-4, 0, 46, 0, 6.2832); ctx.fill(); ctx.restore();
      function leg(x0, y0, kx_, ky, x1, col, w0, w1){
        ctx.strokeStyle = col; ctx.lineWidth = w0; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(kx_, ky); ctx.stroke();
        ctx.lineWidth = w1; ctx.beginPath(); ctx.moveTo(kx_, ky); ctx.lineTo(x1, -2.2); ctx.stroke();
        ctx.fillStyle = "#26221d"; ctx.beginPath(); ctx.moveTo(x1 - 1.6, -2.6); ctx.lineTo(x1 + 1.8, -2.6); ctx.lineTo(x1 + 2.4, 0); ctx.lineTo(x1 - 1.8, 0); ctx.closePath(); ctx.fill(); }
      leg(-34, -35, -31, -15, -34, "#6f675a", 4.6, 2.6); leg(12, -32, 13, -15, 11.5, "#6f675a", 3.6, 2.5);
      ctx.fillStyle = lg(ctx, 0, -57, 0, -28, [[0, "#d6ccb9"], [0.45, "#b6ac99"], [1, "#857c6b"]]); ctx.beginPath();
      ctx.moveTo(-38, -50); ctx.quadraticCurveTo(-26, -54, -8, -53); ctx.quadraticCurveTo(6, -54, 12, -56); ctx.quadraticCurveTo(21, -52, 24, -44);
      ctx.quadraticCurveTo(26, -35, 19, -31); ctx.quadraticCurveTo(4, -27.5, -14, -29.5); ctx.quadraticCurveTo(-30, -30, -39, -36); ctx.quadraticCurveTo(-43, -43, -38, -50); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8, -55); ctx.quadraticCurveTo(17, -63, 22, -70); ctx.lineTo(30.5, -62); ctx.quadraticCurveTo(27, -52, 24, -42); ctx.closePath(); ctx.fill();
      ctx.fillStyle = lg(ctx, 0, -77, 0, -57, [[0, "#dbd2c0"], [1, "#a09682"]]);
      ctx.beginPath(); ctx.moveTo(20.5, -70); ctx.quadraticCurveTo(25, -77, 31, -75.5); ctx.quadraticCurveTo(38, -72.5, 45, -66.5);
      ctx.quadraticCurveTo(48.5, -63, 46, -60); ctx.quadraticCurveTo(41, -58.6, 35.5, -59.6); ctx.quadraticCurveTo(28, -61, 23, -64); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#a29884"; ctx.beginPath(); ctx.moveTo(25, -70.5); ctx.quadraticCurveTo(17, -70, 13.5, -65); ctx.quadraticCurveTo(19.5, -65.5, 26, -67.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#6a5e4f"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(26.5, -74.5); ctx.quadraticCurveTo(22, -84, 14.5, -83.5); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#8a7f6c"; ctx.beginPath(); ctx.moveTo(29, -75.2); ctx.quadraticCurveTo(25.5, -83.5, 19.5, -84.5); ctx.stroke();
      ctx.fillStyle = "#968b77"; ctx.beginPath(); ctx.moveTo(40.5, -59.4); ctx.quadraticCurveTo(41.5, -53, 39, -50); ctx.quadraticCurveTo(37.3, -54, 37, -59.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#c7bdaa"; ctx.beginPath(); ctx.moveTo(-38.5, -49); ctx.quadraticCurveTo(-42.5, -55.5, -40.5, -59); ctx.quadraticCurveTo(-37.5, -54, -35.5, -50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#231d16"; ctx.beginPath(); ctx.moveTo(32.3, -69.6); ctx.quadraticCurveTo(34.4, -71.4, 36.5, -69.9); ctx.quadraticCurveTo(34.5, -68.6, 32.3, -69.6); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(35.1, -70.2, 0.42, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#4a4136"; ctx.beginPath(); ctx.ellipse(45.6, -63.2, 0.9, 0.6, 0.4, 0, 6.2832); ctx.fill();
      leg(-29, -33, -24.5, -15, -27.5, "#9b917c", 5.2, 2.9); leg(17.5, -32, 18.4, -15, 17.2, "#9b917c", 4.2, 2.8);
      ctx.strokeStyle = "rgba(255,240,215,.4)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-36, -50.5); ctx.quadraticCurveTo(-22, -54, -8, -53.2); ctx.quadraticCurveTo(5, -54, 11, -55.6); ctx.stroke();
      ctx.restore();
    }
    /* berline moderne vue de face, légèrement de trois quarts, un peu d'en haut ; projection 3D faite à la main.
       (x, y) = sol au centre ; largeur à l'écran = s ; graphite métallisé, phares fins allumés */
    var CAR = {A: 0.24, P: 0.2, L: 2.35, W: 0.92, H: 1.33};
    function carProj(px, py, pz){
      var ca = Math.cos(CAR.A), sa = Math.sin(CAR.A), cp = Math.cos(CAR.P), sp = Math.sin(CAR.P);
      var X = pz * ca + px * sa, D = px * ca - pz * sa, f = 1 / (1 - D * 0.05);
      return [X * f, -(py * cp - D * sp) * f, D];
    }
    var carBox = (function(){
      var xs = [], ys = [];
      [-CAR.L, CAR.L].forEach(function(px){ [0, CAR.H].forEach(function(py){ [-CAR.W, CAR.W].forEach(function(pz){ var q = carProj(px, py, pz); xs.push(q[0]); ys.push(q[1]); }); }); });
      return {x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys)};
    })();
    function car(ctx, x, y, s, glow){
      var k = s / (carBox.x1 - carBox.x0), cx = (carBox.x0 + carBox.x1) / 2;
      function P(px, py, pz){ var q = carProj(px, py, pz); return [x + (q[0] - cx) * k, y + (q[1] - carBox.y1) * k]; }
      function path(pts){ ctx.beginPath(); pts.forEach(function(p, i){ var q = P(p[0], p[1], p[2]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
      function poly(pts, fill){ path(pts); ctx.fillStyle = fill; ctx.fill(); }
      function line(a, b, col, w){ var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      var L = CAR.L, W = CAR.W, rf = CAR.H, Wr = 0.6, Fh = 0.72, R = 0.36;
      /* ombre au sol */
      path([[-L - 0.2, 0, -W - 0.22], [L + 0.3, 0, -W - 0.22], [L + 0.3, 0, W + 0.22], [-L - 0.2, 0, W + 0.22]]);
      var o = P(0.4, 0, 0); ctx.fillStyle = rg(ctx, o[0], o[1], 2, s * 0.62, [[0, "rgba(0,0,0,.85)"], [1, "rgba(0,0,0,0)"]]); ctx.fill();
      /* pneus avant, dans les coins du bas */
      [-1, 1].forEach(function(sg){ poly([[L - 0.42, 0, sg * (W - 0.04)], [L - 0.42, 0, sg * (W - 0.34)], [L - 0.42, 0.34, sg * (W - 0.34)], [L - 0.42, 0.34, sg * (W - 0.04)]], "#0b0c0e"); });
      /* flanc visible (z = −W) : caisse basse */
      var prof = [[-L, 0.26], [L, 0.26], [L + 0.03, 0.52], [L - 0.06, Fh], [0.75, 0.8], [-1.55, 0.84], [-L + 0.04, 0.78], [-L - 0.03, 0.5]];
      var s0 = P(0, 0.84, -W), s1 = P(0, 0.26, -W);
      poly(prof.map(function(p){ return [p[0], p[1], -W]; }), lg(ctx, 0, s0[1], 0, s1[1], [[0, "#9aa6b6"], [0.3, "#4d5869"], [1, "#1f252e"]]));
      [1.45, -1.5].forEach(function(px){ var c0 = P(px, R, -W - 0.01), r = R * k;
        ctx.fillStyle = "#121418"; ctx.beginPath(); ctx.ellipse(c0[0], c0[1] - r * 0.08, r * 0.36, r * 1.12, 0, Math.PI, 2 * Math.PI); ctx.fill();
        ctx.fillStyle = "#0a0b0d"; ctx.beginPath(); ctx.ellipse(c0[0], c0[1], r * 0.3, r, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = rg(ctx, c0[0] - r * 0.05, c0[1] - r * 0.25, 0.3, r * 0.62, [[0, "#d9dee5"], [1, "#4b525c"]]); ctx.beginPath(); ctx.ellipse(c0[0], c0[1], r * 0.19, r * 0.64, 0, 0, 6.2832); ctx.fill(); });
      line([L - 0.1, 0.66, -W - 0.005], [-L + 0.05, 0.72, -W - 0.005], "rgba(255,255,255,.4)", Math.max(0.6, k * 0.025));
      /* face avant : bouclier, calandre basse et large, phares fins en biais */
      var f0 = P(L, Fh, 0), f1 = P(L, 0.26, 0);
      poly([[L, 0.26, -W], [L, 0.26, W], [L + 0.03, 0.52, W], [L - 0.06, Fh, W * 0.96], [L - 0.06, Fh, -W * 0.96], [L + 0.03, 0.52, -W]], lg(ctx, 0, f0[1], 0, f1[1], [[0, "#7a8798"], [0.45, "#465062"], [1, "#1d232c"]]));
      poly([[L + 0.035, 0.3, -W * 0.74], [L + 0.035, 0.3, W * 0.74], [L + 0.035, 0.47, W * 0.8], [L + 0.035, 0.47, -W * 0.8]], "#0c0e11");
      ctx.strokeStyle = "rgba(150,160,172,.45)"; ctx.lineWidth = Math.max(0.5, k * 0.02);
      [0.35, 0.41].forEach(function(py){ line([L + 0.04, py, -W * 0.72], [L + 0.04, py, W * 0.72], "rgba(150,160,172,.45)", Math.max(0.5, k * 0.02)); });
      [-1, 1].forEach(function(sg){
        poly([[L + 0.03, 0.57, sg * W * 0.5], [L + 0.02, 0.6, sg * W * 0.97], [L - 0.04, 0.67, sg * W * 0.97], [L + 0.01, 0.615, sg * W * 0.52]], "#11141a");
        var a0 = P(L + 0.04, 0.585, sg * W * 0.58), a1 = P(L + 0.0, 0.625, sg * W * 0.92);
        ctx.save(); ctx.shadowColor = "#fffaf0"; ctx.shadowBlur = glow || 0; ctx.strokeStyle = "#ffffff"; ctx.lineCap = "round"; ctx.lineWidth = Math.max(1.2, k * 0.05);
        ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke(); ctx.stroke(); ctx.restore(); });
      /* capot long, avec un reflet */
      var h0 = P(L - 0.06, Fh, 0), h1 = P(0.75, 0.8, 0);
      poly([[L - 0.06, Fh, -W * 0.96], [L - 0.06, Fh, W * 0.96], [0.75, 0.8, W * 0.9], [0.75, 0.8, -W * 0.9]], lg(ctx, h0[0], h0[1], h1[0], h1[1], [[0, "#5f6b7d"], [1, "#a3afbf"]]));
      poly([[L - 0.2, Fh + 0.012, -W * 0.25], [L - 0.2, Fh + 0.012, W * 0.05], [0.85, 0.802, W * 0.3], [0.85, 0.802, W * 0.05]], "rgba(255,255,255,.22)");
      /* pare-brise très incliné (haut = 65 % du bas), toit, vitres latérales */
      var w0 = P(0.75, 0.8, 0), w1 = P(-0.1, rf, 0);
      poly([[0.75, 0.8, -W * 0.9], [0.75, 0.8, W * 0.9], [-0.1, rf, W * 0.9 * 0.65], [-0.1, rf, -W * 0.9 * 0.65]], lg(ctx, w0[0], w0[1], w1[0], w1[1], [[0, "#0b0f15"], [1, "#3a4659"]]));
      poly([[-0.1, rf, -Wr], [-0.1, rf, Wr], [-1.05, rf - 0.04, Wr], [-1.05, rf - 0.04, -Wr]], lg(ctx, 0, w1[1], 0, w1[1] + 0.3 * k, [[0, "#8e9aab"], [1, "#4a5465"]]));
      poly([[0.75, 0.8, -W * 0.9], [-0.1, rf, -Wr], [-1.05, rf - 0.04, -Wr], [-1.7, 0.84, -W * 0.9]], "#3d4656");
      poly([[0.6, 0.85, -W * 0.9 - 0.004], [-0.08, rf - 0.06, -Wr - 0.01], [-1.0, rf - 0.08, -Wr - 0.01], [-1.55, 0.87, -W * 0.9 - 0.004]], "#121821");
      line([-0.45, rf - 0.06, -Wr - 0.012], [-0.5, 0.86, -W * 0.9 - 0.006], "#3d4656", Math.max(0.8, k * 0.05));
      line([0.6, 0.86, W * 0.1], [-0.02, rf - 0.04, W * 0.02], "rgba(255,255,255,.18)", Math.max(0.8, k * 0.07));
    }
    /* présentateur adulte (tête = 1/7 de la taille) ; pieds en (fx, fy), taille H ; P = pose
       P.e, P.h : coude et main droite (unités du corps, pieds en 0, tête en −100) ; P.hs : 0 bras le long du corps, 1 main ouverte paume vers le haut, 2 index tendu ;
       P.turn : buste tourné (0 à 1, soit 15°) ; P.look : regard (−1 à 1) ; P.talk ; P.breath */
    function presenter(ctx, fx, fy, H, P, rim){
      var u = H / 100, tn = P.turn, sk = 1 - 0.1 * tn, dx = 1.2 * tn, by = 1 + P.breath * 0.005, skin = "#cf9d80", skinD = "#b98468";
      ctx.save(); ctx.translate(fx, fy); ctx.scale(u, u); ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* jambes (rim : silhouette du buste et de la tête seulement, pour le contour de lumière) */
      if (!rim){
      ctx.fillStyle = lg(ctx, -8, 0, 8, 0, [[0, "#1d2026"], [0.5, "#2c3038"], [1, "#191b20"]]);
      ctx.beginPath(); ctx.moveTo(-7.4 * sk + dx, -48); ctx.lineTo(-0.4 + dx, -48); ctx.lineTo(-1.1, -3); ctx.lineTo(-6.3, -3); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0.4 + dx, -48); ctx.lineTo(7.4 * sk + dx, -48); ctx.lineTo(6.5, -3); ctx.lineTo(1.2, -3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.05)"; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(3.8 + dx, -47); ctx.lineTo(3.8, -4); ctx.stroke();
      }
      /* buste (tourné de 15° vers les portes quand il montre) */
      ctx.save(); ctx.translate(dx, -48); ctx.scale(sk, by); ctx.translate(0, 48);
      ctx.fillStyle = lg(ctx, -13, 0, 13, 0, [[0, "#1e2128"], [0.45, "#2f343d"], [1, "#2a2E36"]]);
      ctx.beginPath(); ctx.moveTo(-12.8, -81.6); ctx.quadraticCurveTo(0, -84.2, 12.8, -81.6); ctx.quadraticCurveTo(13.8, -79, 12.6, -74);
      ctx.lineTo(10.4, -58); ctx.lineTo(11, -46.5); ctx.lineTo(-11, -46.5); ctx.lineTo(-10.4, -58); ctx.lineTo(-12.6, -74); ctx.quadraticCurveTo(-13.8, -79, -12.8, -81.6); ctx.fill();
      ctx.fillStyle = "#f1f3f6"; ctx.beginPath(); ctx.moveTo(-3.7, -83.2); ctx.lineTo(3.7, -83.2); ctx.lineTo(0, -66.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#15171b"; ctx.beginPath(); ctx.moveTo(-0.7, -82); ctx.lineTo(0.7, -82); ctx.lineTo(1, -69); ctx.lineTo(0, -67.6); ctx.lineTo(-1, -69); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#23262d"; ctx.beginPath(); ctx.moveTo(-4.1, -83.2); ctx.lineTo(-0.3, -66.2); ctx.lineTo(-6.8, -73.2); ctx.closePath(); ctx.moveTo(4.1, -83.2); ctx.lineTo(0.3, -66.2); ctx.lineTo(6.8, -73.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3d424b"; ctx.beginPath(); ctx.arc(0.8, -60, 0.6, 0, 6.2832); ctx.arc(0.8, -54, 0.6, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(233,220,196,.9)"; ctx.beginPath(); ctx.moveTo(6.2, -75.5); ctx.lineTo(8.6, -75.5); ctx.lineTo(8.4, -74.2); ctx.lineTo(6.3, -74.2); ctx.closePath(); ctx.fill();
      ctx.restore();
      /* bras gauche le long du corps, main dessinée */
      if (!rim){
      var lsx = -11.8 * sk + dx;
      ctx.strokeStyle = "#262a31"; ctx.lineWidth = 5.6; ctx.beginPath(); ctx.moveTo(lsx, -79); ctx.quadraticCurveTo(lsx - 2.6, -66, lsx - 1.6, -55.5); ctx.stroke();
      ctx.strokeStyle = "#eef0f3"; ctx.lineWidth = 4.2; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(lsx - 1.6, -56.3); ctx.lineTo(lsx - 1.55, -55.2); ctx.stroke(); ctx.lineCap = "round";
      ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(lsx - 3.3, -55); ctx.quadraticCurveTo(lsx - 3.6, -50.6, lsx - 2.2, -49.4); ctx.quadraticCurveTo(lsx - 0.4, -48.8, lsx + 0.2, -50.6); ctx.lineTo(lsx + 0.1, -55); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = skinD; ctx.lineWidth = 0.3; ctx.beginPath(); ctx.moveTo(lsx - 2.4, -52.4); ctx.lineTo(lsx - 2.3, -49.8); ctx.moveTo(lsx - 1.3, -52.2); ctx.lineTo(lsx - 1.2, -49.4); ctx.stroke();
      ctx.fillStyle = skinD; ctx.beginPath(); ctx.ellipse(lsx + 0.4, -53.2, 0.7, 1.6, -0.2, 0, 6.2832); ctx.fill();
      /* bras droit : épaule → coude → main */
      var sx = 11.2 * sk + dx, sy = -79.5, ex = P.e[0], ey = P.e[1], hx = P.h[0], hy = P.h[1];
      ctx.strokeStyle = "#2a2e36"; ctx.lineWidth = 5.8; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = "#30353e"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      var fdx = hx - ex, fdy = hy - ey, fl = Math.sqrt(fdx * fdx + fdy * fdy) || 1; fdx /= fl; fdy /= fl;
      var nx = -fdy, ny = fdx; if (ny > 0){ nx = -nx; ny = -ny; }   /* normale vers le haut */
      ctx.strokeStyle = "#eef0f3"; ctx.lineWidth = 4.6; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(hx - fdx * 0.9, hy - fdy * 0.9); ctx.lineTo(hx, hy); ctx.stroke(); ctx.lineCap = "round";
      var an = Math.atan2(fdy, fdx);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(an);
      if (P.hs === 2){
        /* index tendu, pouce replié le long de la main */
        ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(1.9, 0.3, 2.4, 2, 0, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = skin; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(3, -0.8); ctx.lineTo(7.6, -0.9); ctx.stroke();
        ctx.strokeStyle = skinD; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(1.4, -1.3); ctx.lineTo(3.6, -1.6); ctx.stroke();
        ctx.lineWidth = 0.3; ctx.beginPath(); ctx.moveTo(3.4, 0.6); ctx.lineTo(4.2, 0.4); ctx.moveTo(3.3, 1.5); ctx.lineTo(4, 1.3); ctx.stroke();
      } else if (P.hs === 1){
        /* main ouverte, paume vers le haut */
        var up = ny < 0 ? -1 : 1;
        ctx.fillStyle = skinD; ctx.beginPath(); ctx.moveTo(0, 1.3); ctx.quadraticCurveTo(3.5, 1.9, 7, 0.8); ctx.quadraticCurveTo(7.8, 0.2, 7.2, -0.4); ctx.quadraticCurveTo(3.6, 0.2, 0, -0.9); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e4b597"; ctx.beginPath(); ctx.moveTo(0, -0.9); ctx.quadraticCurveTo(3.6, 0.2, 7.2, -0.4); ctx.quadraticCurveTo(7.9, -1.2, 7.4, -1.7); ctx.quadraticCurveTo(3.6, -1.5, 0.2, -2.3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(1.6, -2.4, 1.6, 0.7, -0.5, 0, 6.2832); ctx.fill();
      } else {
        ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(2.6, 0, 3, 1.75, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = skinD; ctx.beginPath(); ctx.ellipse(1.6, -1.3, 1.4, 0.6, 0.3, 0, 6.2832); ctx.fill();
      }
      ctx.restore();
      }
      /* cou et tête, tournée vers ce qu'il montre */
      var hl = P.look, hdx = dx * 0.7 + hl * 0.5;
      ctx.fillStyle = "#c39176"; ctx.fillRect(-1.9 + dx * 0.6, -88, 3.8, 5.5);
      ctx.fillStyle = "#f1f3f6"; ctx.beginPath(); ctx.moveTo(-3.3 + dx * 0.8, -84.4); ctx.lineTo(3.3 + dx * 0.8, -84.4); ctx.lineTo(2.7 + dx * 0.8, -82.2); ctx.lineTo(-2.7 + dx * 0.8, -82.2); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(hdx, 0);
      function headPath(){ ctx.beginPath(); ctx.moveTo(0, -100.2); ctx.bezierCurveTo(5.6, -100.2, 5.4, -91, 4.1, -88.6); ctx.quadraticCurveTo(2.2, -85.6, 0, -85.6); ctx.quadraticCurveTo(-2.2, -85.6, -4.1, -88.6); ctx.bezierCurveTo(-5.4, -91, -5.6, -100.2, 0, -100.2); }
      headPath(); ctx.fillStyle = lg(ctx, -5, -100, 5, -86, [[0, "#d8a789"], [1, "#c08e72"]]); ctx.fill();
      /* lumière chaude des portes sur le visage */
      headPath(); ctx.fillStyle = rg(ctx, 5.5, -95, 0.5, 8, [[0, "rgba(255,214,170,.45)"], [1, "rgba(255,214,170,0)"]]); ctx.fill();
      ctx.fillStyle = skinD; ctx.beginPath(); ctx.ellipse(-5 + hl * 0.5, -93, 0.9, 1.6, 0, 0, 6.2832); ctx.ellipse(5 + hl * 0.3, -93, 0.9, 1.6, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#2a211b"; ctx.beginPath(); ctx.moveTo(-5.3, -94); ctx.bezierCurveTo(-6, -101.6, 4.6, -103.2, 5.4, -95.5); ctx.quadraticCurveTo(4.6, -98.8, 1, -99.2); ctx.quadraticCurveTo(-3.6, -99.4, -5.3, -94); ctx.fill();
      /* visage : sourcils, yeux ouverts en amande, nez, bouche */
      var e2 = hl * 0.9;
      ctx.strokeStyle = "#3a2b22"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(-3.4 + e2, -95.4); ctx.quadraticCurveTo(-2.2 + e2, -96, -1.1 + e2, -95.6); ctx.moveTo(1.1 + e2, -95.6); ctx.quadraticCurveTo(2.2 + e2, -96, 3.4 + e2, -95.4); ctx.stroke();
      [-2.2, 2.2].forEach(function(e){ var cx0 = e + e2;
        ctx.fillStyle = "#f3eee7"; ctx.beginPath(); ctx.moveTo(cx0 - 1.15, -93.6); ctx.quadraticCurveTo(cx0, -94.75, cx0 + 1.15, -93.6); ctx.quadraticCurveTo(cx0, -92.85, cx0 - 1.15, -93.6); ctx.fill();
        ctx.fillStyle = "#2c1f17"; ctx.beginPath(); ctx.arc(cx0 + hl * 0.35, -93.68, 0.5, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#2a1f19"; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(cx0 - 1.2, -93.6); ctx.quadraticCurveTo(cx0, -94.85, cx0 + 1.2, -93.6); ctx.stroke(); });
      ctx.strokeStyle = "rgba(120,80,60,.5)"; ctx.lineWidth = 0.45; ctx.beginPath(); ctx.moveTo(0.3 + e2, -92.8); ctx.quadraticCurveTo(0.9 + e2, -90.9, 0.2 + e2, -90.6); ctx.stroke();
      if (P.talk > 0.05){ ctx.fillStyle = "#6b3b30"; ctx.beginPath(); ctx.ellipse(e2 * 0.8, -88.9, 1.5, 0.15 + 0.4 * P.talk, 0, 0, 6.2832); ctx.fill(); }
      else { ctx.strokeStyle = "#7a4a3c"; ctx.lineWidth = 0.55; ctx.beginPath(); ctx.moveTo(-1.4 + e2 * 0.8, -88.9); ctx.quadraticCurveTo(e2 * 0.8, -88.6, 1.4 + e2 * 0.8, -88.9); ctx.stroke(); }
      ctx.restore();
      ctx.restore();
    }
    /* liseré LED : complet, 3 px, halo de 8 px */
    function led(ctx, g, L, refl){
      var lw = g.big ? 3 : 2, x = g.x - lw / 2, y = g.y - lw / 2, w = g.w + lw, h = g.h + lw / 2;
      ctx.save(); ctx.lineCap = "butt"; ctx.lineJoin = "miter"; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h);
      ctx.strokeStyle = "#151a22"; ctx.stroke();
      if (L && L.a > 0.01){
        ctx.globalAlpha *= L.a; ctx.strokeStyle = L.col;
        if (!refl){ ctx.shadowColor = L.col; ctx.shadowBlur = 8 * st.u * DPR; }
        ctx.stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = lw * 0.35; ctx.stroke();
      }
      ctx.restore();
    }
    function doorDraw(ctx, g, i, d, refl){
      var x = g.x, y = g.y, w = g.w, h = g.h, J = g.j, LH = g.lin, th = d.th, cs = Math.cos(th), sn = Math.sin(th), op = opn(th);
      var I = op * (d.car ? 1 : 0.62) * (1 - 0.5 * d.dim), lit = clamp(I * 1.7, 0, 1), sp = d.spot || 0;
      if (g.tiny){
        ctx.fillStyle = "#05060a"; ctx.fillRect(x, y, w, h);
        if (op > 0.02){ ctx.fillStyle = rgbaW(0.4 * I); ctx.fillRect(x, y, w, h);
          ctx.save(); ctx.globalAlpha *= lit; if (d.car){ ctx.fillStyle = "#c5cbd2"; ctx.fillRect(x + 2, y + h * 0.6, w - 4, h * 0.22); ctx.fillStyle = "#ffffff"; ctx.fillRect(x + 3, y + h * 0.66, 1.6, 1.2); ctx.fillRect(x + w - 4.6, y + h * 0.66, 1.6, 1.2); }
          else { ctx.fillStyle = "#b6ac99"; ctx.beginPath(); ctx.ellipse(x + w * 0.55, y + h * 0.7, w * 0.3, h * 0.09, 0, 0, 6.2832); ctx.fill(); ctx.fillRect(x + w * 0.36, y + h * 0.74, 1, h * 0.16); ctx.fillRect(x + w * 0.72, y + h * 0.74, 1, h * 0.16); }
          ctx.restore(); }
        var pw0 = w * cs; if (pw0 > 0.3){ ctx.fillStyle = lg(ctx, x, 0, x + pw0, 0, [[0, "#6a4430"], [1, "#3e2619"]]); ctx.fillRect(x, y, pw0, h);
          ctx.fillStyle = rgbaW(0.16 * sp); ctx.fillRect(x, y, pw0, h); ctx.fillStyle = "rgba(0,0,0," + (0.35 * sn + 0.5 * d.dim) + ")"; ctx.fillRect(x, y, pw0, h); }
        if (d.led && d.led.a > 0.01 && !refl){ ctx.save(); ctx.globalAlpha *= d.led.a; ctx.strokeStyle = d.led.col; ctx.lineWidth = 1.5; ctx.shadowColor = d.led.col; ctx.shadowBlur = 4 * st.u * DPR; ctx.strokeRect(x - 1, y - 1, w + 2, h + 2); ctx.restore(); }
        return;
      }
      /* chambranle fin en bronze sombre, linteau */
      ctx.fillStyle = lg(ctx, x - J, 0, x + w + J, 0, [[0, "#2b251d"], [0.5, "#3b3226"], [1, "#241f19"]]);
      ctx.fillRect(x - J, y - LH, w + 2 * J, h + LH);
      ctx.fillStyle = "rgba(176,141,87,.4)"; ctx.fillRect(x - J, y - LH, w + 2 * J, 1); ctx.fillRect(x - J, y - LH, 1, h + LH);
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(x + w + J - 1, y - LH, 1, h + LH);
      if (sp > 0.01 && !refl){ ctx.fillStyle = rgbaW(0.1 * sp); ctx.fillRect(x - J, y - LH, w + 2 * J, h + LH); }
      /* la pièce : noire porte fermée, éclairée d'en haut quand elle s'ouvre */
      ctx.fillStyle = "#05060a"; ctx.fillRect(x, y, w, h);
      if (op > 0.002){
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        ctx.fillStyle = rg(ctx, x + w * 0.6, y - 6, 2, h * 1.1, [[0, rgbaW(0.66 * I)], [0.55, rgbaW(0.15 * I)], [1, "rgba(0,0,0,0)"]]); ctx.fillRect(x, y, w, h);
        ctx.fillStyle = rgbaW(0.95 * I); ctx.fillRect(x + w * 0.38, y + 1, w * 0.46, 1.2);
        ctx.fillStyle = lg(ctx, 0, y + h * 0.8, 0, y + h, [[0, rgbaW(0)], [1, rgbaW(0.2 * I)]]); ctx.fillRect(x, y + h * 0.8, w, h * 0.2);
        if (d.car) car(ctx, x + w * 0.46, y + h - 4, w * 1.08, refl ? 0 : 6 * st.u * DPR);
        else goat(ctx, x + w * 0.565, y + h - 3, Math.min(0.35 * h / 0.84, w * 0.82 / (0.915 * 0.92)), 0.92);
        ctx.fillStyle = "rgba(5,6,10," + (1 - lit).toFixed(3) + ")"; ctx.fillRect(x, y, w, h);
        ctx.restore();
      }
      /* filet de lumière dans la fente au déclic */
      if (d.thread > 0.01){ ctx.save(); ctx.globalAlpha *= d.thread; if (!refl){ ctx.shadowColor = C.warm; ctx.shadowBlur = 6 * st.u * DPR; }
        ctx.fillStyle = C.warm; ctx.fillRect(x + w - 1.6, y + 1, 1.4, h - 2); ctx.restore(); }
      /* vantail : noyer satiné, une rainure, poignée-barre en laiton, chant de 4 px */
      var pw = w * cs;
      if (pw > 0.4){
        var gt = 0.025 * h * sn, gb = 0.035 * h * sn;
        var Q = function(uu, vv){ return [x + uu * pw, (y - gt * uu) + vv * (h + (gt + gb) * uu)]; };
        var quad = function(u0, v0, u1, v1){ var a = Q(u0, v0), b = Q(u1, v0), e = Q(u1, v1), f = Q(u0, v1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); ctx.closePath(); };
        quad(0, 0, 1, 1); ctx.fillStyle = lg(ctx, x, 0, x + Math.max(pw, 1), 0, [[0, "#6c4631"], [0.5, "#4A2E1F"], [1, "#3c2518"]]); ctx.fill();
        /* lumière d'ambiance venue d'en haut, et projecteur quand le présentateur la montre */
        ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [[0, rgbaW(0.27 + 0.12 * sp)], [0.55, rgbaW(0.08 + 0.1 * sp)], [1, "rgba(0,0,0,.12)"]]); ctx.fill();
        if (sn > 0.001 || d.dim > 0){ ctx.fillStyle = "rgba(0,0,0," + (0.42 * sn + 0.35 * d.dim).toFixed(3) + ")"; ctx.fill(); }
        /* reflet vertical qui glisse quand la porte tourne */
        var ur = 0.2 + 0.62 * clamp(sn * 1.02, 0, 1), r0 = Q(ur - 0.09, 0), r1 = Q(ur + 0.09, 0);
        quad(Math.max(0, ur - 0.09), 0.01, Math.min(1, ur + 0.09), 0.99);
        ctx.fillStyle = lg(ctx, r0[0], 0, r1[0], 0, [[0, "rgba(255,244,228,0)"], [0.5, "rgba(255,244,228," + (0.09 * (1 - 0.5 * d.dim)).toFixed(3) + ")"], [1, "rgba(255,244,228,0)"]]); ctx.fill();
        var g0 = Q(0.05, 0.5), g1 = Q(0.95, 0.5);
        ctx.strokeStyle = "rgba(10,5,2,.65)"; ctx.lineWidth = g.big ? 1.1 : 0.8; ctx.beginPath(); ctx.moveTo(g0[0], g0[1]); ctx.lineTo(g1[0], g1[1]); ctx.stroke();
        ctx.strokeStyle = "rgba(255,230,200,.12)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(g0[0], g0[1] + 1.1); ctx.lineTo(g1[0], g1[1] + 1.1); ctx.stroke();
        var hA = Q(0.86, 0.38), hB = Q(0.86, 0.64), hw = Math.max(0.8, (g.big ? 2.8 : 1.8) * cs);
        ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(hA[0] + hw * 0.4, hA[1] + 1, hw, hB[1] - hA[1]);
        ctx.fillStyle = lg(ctx, hA[0], 0, hA[0] + hw, 0, [[0, "#ecd09c"], [0.45, C.brass], [1, "#5e4726"]]); ctx.fillRect(hA[0] - hw / 2, hA[1], hw, hB[1] - hA[1]);
        if (sn > 0.02){ var e0 = Q(1, 0), e1 = Q(1, 1), tk = (g.big ? 4 : 2.5) * sn;
          ctx.fillStyle = lg(ctx, 0, e0[1], 0, e1[1], [[0, mix("#2a190e", "#d9b98a", I * 0.9)], [1, mix("#1c1009", "#8a6a45", I * 0.8)]]);
          ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e0[0] + tk, e0[1] + tk * 0.08); ctx.lineTo(e1[0] + tk, e1[1] - tk * 0.08); ctx.lineTo(e1[0], e1[1]); ctx.closePath(); ctx.fill(); }
        quad(0, 0, 1, 1); ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.lineWidth = 0.6; ctx.stroke();
      }
      led(ctx, g, d.led, refl);
      /* numéro sur le linteau, devant le vantail */
      if (LH > 8 && !refl && d.numA > 0.01){
        ctx.save(); ctx.globalAlpha *= d.numA; ctx.font = "600 " + (g.big ? 16 : 11) + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(255,230,191,.6)"; ctx.shadowBlur = 4 * st.u * DPR; ctx.fillStyle = "#E9DCC4";
        ctx.fillText(String(i + 1), x + w / 2, y - LH / 2 + 0.5); ctx.restore(); }
    }
    /* lumière au sol devant une porte : tache chaude, plus forte si montrée, trapèze si ouverte */
    function floorLight(ctx, g, d){
      if (!g.big) return;
      var sp = d.spot || 0, cx = g.x + g.w / 2;
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.translate(cx, YF + 12); ctx.scale(1, 0.24);
      ctx.fillStyle = rg(ctx, 0, 0, 2, g.w * 0.95, [[0, rgbaW(0.18 + 0.12 * sp)], [1, rgbaW(0)]]); ctx.beginPath(); ctx.arc(0, 0, g.w * 0.95, 0, 6.2832); ctx.fill(); ctx.restore();
      var th = d.th, I = opn(th) * (d.car ? 1 : 0.62) * (1 - 0.5 * d.dim); if (I < 0.01) return;
      var x0 = g.x + g.w * Math.cos(th) + 4 * Math.sin(th), x1 = g.x + g.w;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = lg(ctx, 0, YF, 0, VH, [[0, rgbaW(0.3 * I)], [1, rgbaW(0)]]);
      ctx.beginPath(); ctx.moveTo(x0, YF); ctx.lineTo(x1, YF); ctx.lineTo(x1 + 30, VH); ctx.lineTo(x0 - 6, VH); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    /* ---------- décor ---------- */
    function backdrop(ctx, t, da, sa){
      ctx.fillStyle = lg(ctx, 0, 0, 0, YF, [[0, "#1F2738"], [1, "#2B3550"]]); ctx.fillRect(0, 0, VW, YF);
      ctx.fillStyle = "rgba(255,255,255,.03)"; for (var px = 18; px < VW; px += 38) ctx.fillRect(px, 40, 1, YF - 40);
      ctx.fillStyle = rg(ctx, 270, 170, 10, 280, [[0, rgbaW(0.09)], [1, rgbaW(0.02)]]); ctx.fillRect(0, 0, VW, YF);
      /* sol laqué */
      ctx.fillStyle = lg(ctx, 0, YF, 0, VH, [[0, "#141925"], [1, "#0B0E14"]]); ctx.fillRect(0, YF, VW, VH - YF);
      /* ligne lumineuse au pied du mur */
      ctx.fillStyle = lg(ctx, 0, YF - 10, 0, YF, [[0, rgbaW(0)], [1, rgbaW(0.12 * da)]]); ctx.fillRect(0, YF - 10, VW, 10);
      ctx.fillStyle = rgbaW(0.6 * da + 0.08); ctx.fillRect(0, YF - 2, VW, 2);
      /* deux projecteurs, balayage lent (période 10 s) */
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      [[96, 0], [360, PI]].forEach(function(sp){
        var tx = sp[0] + 70 * Math.sin(2 * PI * t / 10 + sp[1]);
        var ka = 1 - 0.75 * (sa || 0);
        ctx.fillStyle = lg(ctx, sp[0], 0, tx, YF + 30, [[0, rgbaW(0.11 * ka)], [1, rgbaW(0.01 * ka)]]);
        ctx.beginPath(); ctx.moveTo(sp[0] - 4, -2); ctx.lineTo(sp[0] + 4, -2); ctx.lineTo(tx + 60, YF + 30); ctx.lineTo(tx - 60, YF + 30); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.translate(tx, YF + 24); ctx.scale(1, 0.16); ctx.fillStyle = rg(ctx, 0, 0, 0, 70, [[0, rgbaW(0.11 * ka)], [1, rgbaW(0)]]); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 6.2832); ctx.fill(); ctx.restore();
      });
      ctx.restore();
    }
    function vignette(ctx){
      ctx.fillStyle = lg(ctx, 0, 0, 30, 0, [[0, "rgba(58,16,24,.3)"], [1, "rgba(58,16,24,0)"]]); ctx.fillRect(0, 0, 30, VH);
      ctx.fillStyle = lg(ctx, VW, 0, VW - 30, 0, [[0, "rgba(58,16,24,.3)"], [1, "rgba(58,16,24,0)"]]); ctx.fillRect(VW - 30, 0, 30, VH);
      ctx.fillStyle = rg(ctx, VW / 2, VH * 0.45, VH * 0.5, VW * 0.8, [[0, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.22)"]]); ctx.fillRect(0, 0, VW, VH);
    }
    /* ---------- textes ---------- */
    function T(ctx, s, x, y, size, col, o){
      o = o || {}; ctx.save(); ctx.font = (o.w || 700) + " " + size + "px " + FONT;
      ctx.textAlign = o.al || "center"; ctx.textBaseline = o.bl || "middle";
      if (o.sh){ ctx.shadowColor = o.sh; ctx.shadowBlur = (o.sb || 6) * st.u * DPR; }
      ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
    }
    /* étiquette « bandeau télé » : capitales 13,5, blanc sur noir 70 %, filet de couleur à gauche */
    function lower(ctx, s, cx, y, col, a, left){
      if (a <= 0.01) return 0;
      ctx.save(); ctx.globalAlpha *= a; var dy = (1 - a) * 4;
      ctx.font = "700 13.5px " + FONT; if ("letterSpacing" in ctx) ctx.letterSpacing = "0.8px";
      var tw = ctx.measureText(s).width, w = tw + 22, h = 24, x = left ? cx : cx - w / 2;
      if (!left) x = clamp(x, 4, VW - 4 - w);
      ctx.fillStyle = "rgba(0,0,0,.7)"; ctx.fillRect(x, y + dy, w, h); ctx.fillStyle = col; ctx.fillRect(x, y + dy, 3, h);
      ctx.fillStyle = "#ffffff"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(s, x + 12, y + dy + h / 2 + 0.5);
      ctx.restore(); return w;
    }
    function bigNum(ctx, s, x, y, col, a, size, al){
      if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= a; T(ctx, s, x, y + (1 - a) * 4, size || 32, col, {w: 800, sh: "rgba(0,0,0,.9)", sb: 8, al: al}); ctx.restore();
    }
    function capBand(ctx, s, ba, ta){
      ctx.save(); ctx.font = "600 18.5px " + FONT; var tw = ctx.measureText(s).width, w = Math.min(VW - 20, tw + 32), h = 31, x = (VW - w) / 2, y = 9;
      ctx.globalAlpha *= ba; rr(ctx, x, y, w, h, 6); ctx.fillStyle = "rgba(0,0,0,.75)"; ctx.fill();
      ctx.globalAlpha *= ta; ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, VW / 2, y + h / 2 + 1 + (1 - ta) * 4);
      ctx.restore();
    }
    /* légende du haut : une ligne ; fondu + glissement de 4 px en 0,25 s ; le bandeau s'efface s'il n'y a plus de texte */
    function caption(ctx, s){
      if (s !== st.cap.s){ st.cap.old = st.cap.s; st.cap.tOld = st.time; st.cap.s = s; st.cap.t = st.time; }
      var a = ease((st.time - st.cap.t) / 0.25);
      if (!s){ if (st.cap.old) capBand(ctx, st.cap.old, 1 - ease((st.time - st.cap.tOld) / 0.25), 1); return; }
      capBand(ctx, s, st.cap.old ? 1 : a, a);
    }
    /* ---------- vue : état de la scène à un instant ---------- */
    function baseView(N, pick, car, other){
      var D = []; for (var i = 0; i < N; i++) D.push({th: 0, thread: 0, dim: 0, led: null, car: i === car, spot: 0});
      return {N: N, pick: pick, car: car, other: other, doors: D, labels: [], rows: [], nums: [], brace: null, caption: "", aim: null,
              doorsA: 1, labA: 1, stats: null, statsA: 0, manual: false};
    }
    function setOpen(v, i, e){ var p = prof(e); v.doors[i].th = p.th; v.doors[i].thread = p.thread; }
    function newDemo(){
      var N = st.N, pick = 0, car, other;
      /* 1er tour (celui qu'on filme) : voiture derrière la porte 2 (ou 7, 58), gagné en changeant.
         Tours suivants : voiture vraiment au hasard, y compris derrière ta porte (changer perd alors, 1 fois sur N) */
      if (st.loop === 0) car = N === 3 ? 1 : N === 10 ? 6 : 57; else car = rand(N);
      if (car === pick){ other = 1 + rand(N - 1); } else other = car;
      st.demo = {pick: pick, car: car, other: other};
      st.prev = st.batch;
      /* 1er tour : graine fixe (198 / 600 pour garder, 402 / 600 pour changer à 3 portes) ; ensuite au hasard */
      st.batch = mhBatch(N, st.loop === 0 ? 2024 : newSeed());
    }
    function resultCap(N){ return "Changer gagne " + (N - 1) + " fois sur " + N + "."; }
    function lab(v, i, s, col, a){ if (a > 0.01) v.labels.push({i: i, s: s, col: col, a: a}); }
    function row(v, r, s, col, a, num, na){ if (a > 0.01) v.rows.push({r: r, s: s, col: col, a: a, num: num, na: na == null ? 0 : na}); }
    function demoView(){
      var T0 = st.T, N = st.N, D = st.demo, s = TS, v = baseView(N, D.pick, D.car, D.other), big = N === 3, G = st.geo;
      var L = losersOf(N, D.pick, D.other), m = L.length, wn = D.car === D.other, p1 = D.pick + 1, p2 = D.other + 1, fr1 = frac(1, N), fr2 = frac(N - 1, N);
      var dp = v.doors[D.pick], dot = v.doors[D.other], spread = m > 1 ? 1.1 : 0;
      /* portes perdantes : ouvertes sur « perdante », jamais refermées, assombries pendant l'explication */
      L.forEach(function(i, r){ setOpen(v, i, T0 - (s.ouvre + 0.8 + (m > 1 ? spread * r / (m - 1) : 0))); v.doors[i].dim = fin(T0, s.fois, 0.4); });
      if (T0 >= s.change){ setOpen(v, D.other, T0 - (s.change + 0.05)); if (!wn) setOpen(v, D.pick, T0 - (s.change + 0.35)); }
      /* liserés : ta porte blanc chaud, puis bleue (garder) ; les autres en vert (changer) */
      var kb = ease((T0 - s.untiers) / 0.3);
      if (T0 >= s.choix) dp.led = {col: mix(C.warm, C.blue, kb), a: fin(T0, s.choix)};
      if (T0 >= s.change) dp.led = wn ? {col: C.blue, a: 1 - fin(T0, s.change + 0.3, 0.4)} : {col: mix(C.blue, C.green, fin(T0, s.change + 0.9, 0.3)), a: 1};
      dot.led = {col: C.green, a: win(T0, s.fois + 0.3, s.untiers) + fin(T0, s.deuxtiers + 0.2)};
      if (T0 >= s.change && !wn) dot.led = {col: C.grey, a: 1 - fin(T0, s.change + 0.9)};
      L.forEach(function(i, r){ v.doors[i].led = {col: C.green, a: win(T0, s.deuxtiers + 0.2, s.elimine + 0.35 + (m > 1 ? 0.8 * r / (m - 1) : 0), 0.3)}; });
      /* légendes (mots d'Enzo, une ligne) */
      var caps = [[0, NOMS[N] + " portes, une voiture."], [s.choix, "Tu choisis laquelle ?"],
        [s.ouvre, N === 3 ? "Je t'ouvre une porte perdante." : "Je t'ouvre " + (N - 2) + " portes perdantes."],
        [s.question, "Tu gardes ou tu changes ?"], [s.fois, FOIS[N] + " fois plus de chances ?"],
        [s.untiers, "Ton choix : 1 chance sur " + N + "."], [s.deuxtiers, "Ensemble : " + (N - 1) + " chances sur " + N + "."],
        [s.elimine, N === 3 ? "Toujours une porte perdante." : "Toujours des portes perdantes."],
        [s.change, wn ? "" : "Perdu cette fois (1 sur " + N + ")."], [s.change + 1.5, "Je lance des centaines de parties."], [s.resultat, resultCap(N)]];
      caps.forEach(function(q){ if (T0 >= q[0]) v.caption = q[1]; });
      if (!wn && T0 >= s.change && T0 < s.change + 0.8) v.caption = "";
      if (T0 < 0.4 && st.loop > 0) v.caption = resultCap(N);   /* au redémarrage, le résultat reste affiché pendant le fondu */
      /* le présentateur montre toujours la porte dont parle la légende */
      var keys = [[0.3, "doors"], [s.choix, D.pick], [s.ouvre + 0.4, "losers"], [s.question, D.pick], [s.question + 1.3, D.other], [s.untiers, D.pick],
                  [s.deuxtiers, "others"], [s.elimine, "losers"], [s.elimine + 1.1, D.other], [s.change, D.other]];
      if (!wn) keys.push([s.change + 0.7, D.pick]);
      keys.forEach(function(q){ if (T0 >= q[0]) v.aim = q[1]; });
      if (T0 >= s.parties) v.aim = null;
      if (big){
        lab(v, D.pick, "TON CHOIX", C.warm, win(T0, s.choix + 0.2, s.question));
        lab(v, L[0], "CHÈVRE", C.grey, fin(T0, s.ouvre + 1.75));
        lab(v, D.pick, "GARDER ?", C.blue, win(T0, s.question + 0.1, s.change));
        lab(v, D.other, "CHANGER ?", C.green, win(T0, s.question + 0.5, s.change));
        if (T0 >= s.change){ lab(v, D.other, wn ? "VOITURE" : "CHÈVRE", wn ? C.green : C.grey, fin(T0, s.change + 0.75));
          if (!wn) lab(v, D.pick, "VOITURE", C.green, fin(T0, s.change + 1.1)); }
        /* nombres à 40 % de la largeur de la porte, dans le haut du vantail (au-dessus de la main du présentateur) */
        var NY = G[0].y + 0.2 * G[0].h, xo = G[D.other].x + 0.4 * G[D.other].w, xp = G[D.pick].x + 0.4 * G[D.pick].w;
        v.nums.push({s: "×" + (N - 1) + " ?", x: xo, y: NY, col: C.green, a: win(T0, s.fois + 0.3, s.untiers), size: 38});
        v.nums.push({s: fr1, x: xp, y: NY, col: C.blue, a: win(T0, s.untiers + 0.2, s.change, 0.3)});
        var o2 = othersOf(N, D.pick), bx0 = G[o2[0]].x, bx1 = G[o2[o2.length - 1]].x + G[o2[o2.length - 1]].w, gl = eio((T0 - s.elimine - 0.35) / 1.0);
        var bxR = lerp(bx1, G[D.other].x + G[D.other].w, gl), bxL = lerp(bx0, G[D.other].x, gl);
        /* un chiffre se pose sur un vantail ou sur le sol, jamais sur un montant : accolade (y 333–341) et 2/3 (centré en y 356) sous les étiquettes */
        v.brace = {x0: bxL, x1: bxR, y: 337, a: fin(T0, s.deuxtiers + 0.2) * (1 - fin(T0, s.elimine + 1.2, 0.3))};
        v.nums.push({s: fr2, x: lerp((bx0 + bx1) / 2, xo, gl), y: lerp(356, NY, gl), col: C.green, a: fin(T0, s.deuxtiers + 0.4) * (1 - fin(T0, s.change, 0.3))});
      } else {
        row(v, 0, "TON CHOIX : PORTE " + p1, C.warm, win(T0, s.choix + 0.2, s.question));
        row(v, 1, (N - 2) + " CHÈVRES", C.grey, win(T0, s.ouvre + 2.0, s.question));
        row(v, 0, "GARDER LA " + p1 + " ?", C.blue, win(T0, s.question + 0.1, s.untiers));
        row(v, 1, "CHANGER POUR LA " + p2 + " ?", C.green, win(T0, s.question + 0.5, s.deuxtiers), "×" + (N - 1) + " ?", win(T0, s.fois + 0.3, s.untiers));
        row(v, 0, "TA PORTE", C.blue, win(T0, s.untiers + 0.2, s.change), fr1, win(T0, s.untiers + 0.2, s.change));
        row(v, 1, "LES " + (N - 1) + " AUTRES", C.green, win(T0, s.deuxtiers + 0.2, s.elimine + 1.2), fr2, win(T0, s.deuxtiers + 0.2, s.elimine + 1.2));
        row(v, 1, "CHANGER POUR LA " + p2, C.green, win(T0, s.elimine + 1.2, s.change), fr2, win(T0, s.elimine + 1.2, s.change));
        row(v, 1, "PORTE " + p2 + (wn ? " : LA VOITURE" : " : UNE CHÈVRE"), wn ? C.green : C.grey, fin(T0, s.change + 0.75));
        if (!wn) row(v, 0, "PORTE " + p1 + " : LA VOITURE", C.green, fin(T0, s.change + 1.1));
      }
      /* fondus enchaînés (0,4 s) entre la scène des portes et le tableau des parties */
      if (T0 < 0.5 && st.loop > 0 && st.prev){ v.stats = {b: st.prev, n: MH.NG}; v.statsA = 1 - ease(T0 / 0.2); v.doorsA = ease((T0 - 0.15) / 0.3); v.labA = v.doorsA; }
      else if (T0 < 0.4 && st.loop === 0) v.doorsA = ease(T0 / 0.4);
      var P0 = s.parties;
      v.labA = Math.min(v.labA, 1 - fin(T0, P0 - 0.3, 0.15));
      if (T0 >= P0 - 0.15) v.doorsA = 1 - ease((T0 - P0 + 0.15) / 0.25);
      if (T0 >= P0 + 0.05){ v.statsA = ease((T0 - P0 - 0.05) / 0.3); v.stats = {b: st.batch, n: mhCum(T0 - P0 - 0.35), t: T0 - P0 - 0.35}; }
      return v;
    }
    /* ---------- partie à la main ---------- */
    function dTheta(i){
      var A = st.dA[i]; if (!A) return {th: 0, thread: 0};
      if (A.c0 != null) return {th: A.from * (1 - eio((st.time - A.c0) / 0.35)), thread: 0};
      if (A.t0 != null) return prof(st.time - A.t0);
      return {th: 0, thread: 0};
    }
    function manView(){
      var M = st.man, N = st.N, v = baseView(N, M.pick, M.car, M.other), big = N === 3, i, tm = M.t;
      v.manual = true;
      for (i = 0; i < N; i++){ var p = dTheta(i); v.doors[i].th = p.th; v.doors[i].thread = p.thread; }
      var L = M.pick >= 0 ? losersOf(N, M.pick, M.other) : [];
      if (M.phase === "choose" || M.phase === "closing"){ v.caption = "Choisis une porte."; v.aim = "doors"; }
      else if (M.phase === "host"){
        v.doors[M.pick].led = {col: C.warm, a: ease(tm / 0.25)};
        v.caption = tm < 0.6 ? "Tu choisis la porte " + (M.pick + 1) + "." : (N === 3 ? "Je t'ouvre une porte perdante." : "Je t'ouvre " + (N - 2) + " portes perdantes.");
        v.aim = tm < 0.5 ? M.pick : "losers";
        if (big) lab(v, M.pick, "TON CHOIX", C.warm, fin(tm, 0.1)); else row(v, 0, "TON CHOIX : PORTE " + (M.pick + 1), C.warm, fin(tm, 0.1));
      } else if (M.phase === "decide"){
        v.doors[M.pick].led = {col: C.warm, a: 1}; v.caption = "Tu gardes ou tu changes ?"; v.aim = tm < 1.2 ? M.pick : M.other;
        if (big){ lab(v, M.pick, "GARDER ?", C.blue, fin(tm, 0)); lab(v, M.other, "CHANGER ?", C.green, fin(tm, 0.3)); L.forEach(function(j){ lab(v, j, "CHÈVRE", C.grey, 1); }); }
        else { row(v, 0, "GARDER LA " + (M.pick + 1) + " ?", C.blue, fin(tm, 0)); row(v, 1, "CHANGER POUR LA " + (M.other + 1) + " ?", C.green, fin(tm, 0.3)); }
      } else if (M.phase === "reveal"){
        var how = M.sw ? "en changeant" : "en gardant", oth = M.final === M.pick ? M.other : M.pick;
        v.doors[M.final].led = M.win ? {col: C.green, a: fin(tm, 0.8)} : {col: C.warm, a: 1 - fin(tm, 0.8)};
        v.aim = tm < 1.3 ? M.final : oth;
        v.caption = tm < 0.85 ? "" : (M.win ? "Gagné " + how + " !" : "Perdu " + how + ".");
        if (big){ L.forEach(function(j){ lab(v, j, "CHÈVRE", C.grey, 1); });
          lab(v, M.final, M.car === M.final ? "VOITURE" : "CHÈVRE", M.car === M.final ? C.green : C.grey, fin(tm, 0.9));
          lab(v, oth, M.car === oth ? "VOITURE" : "CHÈVRE", M.car === oth ? C.green : C.grey, fin(tm, 2.2)); }
        else { row(v, 0, "PORTE " + (M.final + 1) + (M.car === M.final ? " : LA VOITURE" : " : UNE CHÈVRE"), M.win ? C.green : C.grey, fin(tm, 0.9));
          row(v, 1, "PORTE " + (oth + 1) + (M.car === oth ? " : LA VOITURE" : " : UNE CHÈVRE"), M.car === oth ? C.green : C.grey, fin(tm, 2.2)); }
      }
      return v;
    }
    function startManual(pickNow){
      var lv = st.lastV, now = st.time, i, any = false;
      if (lv && lv.N === st.N && lv.doorsA > 0.5){ for (i = 0; i < st.N; i++){ var th = lv.doors[i].th; st.dA[i] = th > 0.001 ? {c0: now, from: th} : null; if (th > 0.001) any = true; } st.man.car = lv.car; }
      else st.dA = [];
      st.mode = "manual"; st.man.phase = "closing"; st.man.pending = pickNow; st.man.pick = -1; st.man.other = -1; st.man.final = -1; st.man.t = any ? 0 : 1;
    }
    function manChoose(i){
      var M = st.man; M.pick = i; M.t = 0; M.phase = "host"; M.final = -1; M.win = null;
      if (M.car === i){ M.other = rand(st.N - 1); if (M.other >= i) M.other++; } else M.other = M.car;
      var L = losersOf(st.N, i, M.other), m = L.length, spread = m > 1 ? 1.1 : 0;
      L.forEach(function(j, r){ st.dA[j] = {t0: st.time + 0.8 + (m > 1 ? spread * r / (m - 1) : 0)}; });
    }
    function manDecide(sw){
      var M = st.man; if (st.mode !== "manual" || M.phase !== "decide") return false;
      M.sw = sw; M.final = sw ? M.other : M.pick; M.win = M.final === M.car; M.phase = "reveal"; M.t = 0;
      st.dA[M.final] = {t0: st.time}; st.dA[M.final === M.pick ? M.other : M.pick] = {t0: st.time + 1.3};
      var r = sw ? st.ms.sw : st.ms.keep; r[1]++; if (M.win) r[0]++;
      return true;
    }
    function manUpdate(dt){
      var M = st.man; M.t += dt;
      if (M.phase === "closing" && M.t > 0.4){ st.dA = []; M.car = rand(st.N); if (M.pending >= 0){ manChoose(M.pending); M.pending = -1; } else M.phase = "choose"; }
      else if (M.phase === "host" && M.t > 0.8 + (st.N > 3 ? 1.1 : 0) + 1.25) M.phase = "decide";
    }
    function massView(){
      var F = st.frozen && st.frozen.N === st.N ? st.frozen : null, v = baseView(st.N, F ? F.pick : -1, F ? F.car : -1, F ? F.other : -1), lt = st.massT;
      if (F){ v.doors = F.doors; v.aim = null; }
      var mt = st.massT, s0 = F ? 0.3 : 0;
      v.labA = F ? 1 - ease(mt / 0.15) : 0; v.doorsA = F ? 1 - ease((mt - 0.1) / 0.25) : 0; v.statsA = ease((mt - s0) / 0.3); lt = mt - s0 - 0.3;
      v.stats = {b: st.batch, n: mhCum(lt), t: lt};
      v.caption = lt < MH.D ? "Je lance des centaines de parties." : resultCap(st.N);
      return v;
    }
    /* ---------- contrôles ---------- */
    k.seg("Nombre de portes", [[3, "3"], [10, "10"], [100, "100"]], 3, function(v){
      st.N = +v; st.geo = geo(st.N); setRO(4, "—"); st.ms = {keep: [0, 0], sw: [0, 0]}; st.dA = []; st.spot = zeros(st.N);
      if (st.mode === "demo"){ st.T = 0; st.loop = 0; newDemo(); st.prev = null; }
      else if (st.mode === "mass"){ st.massT = 0; st.frozen = null; st.batch = mhBatch(st.N, newSeed()); }
      else { st.man.car = rand(st.N); st.man.phase = "choose"; st.man.pick = -1; st.man.other = -1; }
    });
    k.button("▶ Démo automatique", function(){ st.mode = "demo"; st.T = 0; st.loop = 0; st.dA = []; newDemo(); st.prev = null; });
    k.button("Lancer des centaines de parties", function(){ st.frozen = st.lastV && st.lastV.doorsA > 0.5 ? st.lastV : null; st.mode = "mass"; st.massT = 0; st.batch = mhBatch(st.N, newSeed()); }, true);
    k.button("Garder ma porte", function(){ if (!manDecide(false)) hint(); });
    k.button("Changer de porte", function(){ if (!manDecide(true)) hint(); });
    k.button("Nouvelle partie", function(){ startManual(-1); });
    k.seg("Vitesse de la démo", [[0.75, "lente"], [1, "normale"], [1.3, "rapide"]], 1, function(v){ st.speed = +v; });
    var ro = k.readouts(["Théorie : garder", "Théorie : changer", "Tes parties : garder", "Tes parties : changer", "Dernière série simulée"]);
    var nt = k.note("", "");
    var hintT = 0;
    function hint(){ hintT = 2.5; }
    st.geo = geo(st.N); st.spot = zeros(st.N); newDemo();
    /* ---------- clics ---------- */
    function hitDoor(p){
      var x = (p.x - st.ox) / st.u, y = (p.y - st.oy) / st.u, G = st.geo;
      for (var i = 0; i < G.length; i++){ var g = G[i], m = g.tiny ? 1.5 : 6; if (x >= g.x - m && x <= g.x + g.w + m && y >= g.y - (g.lin || 0) - m && y <= g.y + g.h + m) return i; }
      return -1;
    }
    c.pointer(function(type, p){
      var lv = st.lastV, onStats = lv && lv.statsA > 0.5, i = lv && !onStats ? hitDoor(p) : -1;
      if (type === "move"){ c.cv.style.cursor = onStats || i >= 0 ? "pointer" : "default"; return; }
      if (type !== "down") return;
      if (onStats){ st.lastV = null; startManual(-1); return; }
      if (i < 0) return;
      var M = st.man;
      if (st.mode !== "manual") startManual(i);
      else if (M.phase === "choose") manChoose(i);
      else if (M.phase === "decide"){ if (i === M.pick) manDecide(false); else if (i === M.other) manDecide(true); }
      else if (M.phase === "reveal" && M.t > 0.6) startManual(i);
    });
    /* ---------- tableau des parties simulées ---------- */
    function statsBoard(ctx, S2){
      var b = S2.b, N = b.N, nf = Math.min(MH.NG, S2.n), n = Math.floor(nf + 1e-9), keep = b.kw[n], sw = n - keep, show = n >= 30, ba = clamp((nf - 30) / 8, 0, 1);
      var last = n > 0 ? b.games[n - 1] : null, l1 = "Partie " + n + " / " + MH.NG, l2 = last ? (last.keepWins ? "garder gagne" : "changer gagne") : "";
      ctx.save(); ctx.font = "700 16px " + FONT; var w1 = ctx.measureText(l1 + (l2 ? " · " : "")).width, w2 = ctx.measureText(l2).width, x0 = VW / 2 - (w1 + w2) / 2;
      ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.fillStyle = "#e9ecf1"; ctx.fillText(l1 + (l2 ? " · " : ""), x0, 62);
      if (l2){ ctx.fillStyle = last.keepWins ? C.blue : C.green; ctx.fillText(l2, x0 + w1, 62); } ctx.restore();
      var cols = 25, cs = 7.4, gx = 22, gy = 86;
      for (var i = 0; i < MH.NG; i++){ var x = gx + (i % cols) * cs, y = gy + Math.floor(i / cols) * cs; ctx.fillStyle = i < n ? (b.games[i].keepWins ? C.blue : C.green) : "rgba(255,255,255,.06)"; ctx.fillRect(x + 0.6, y + 0.6, cs - 1.2, cs - 1.2); }
      if (n > 0 && n < MH.NG){ var lx = gx + ((n - 1) % cols) * cs, ly = gy + Math.floor((n - 1) / cols) * cs; ctx.fillStyle = "#ffffff"; ctx.fillRect(lx + 0.6, ly + 0.6, cs - 1.2, cs - 1.2); }
      var ly0 = gy + 24 * cs + 20;
      ctx.fillStyle = C.blue; ctx.fillRect(gx, ly0 - 5, 10, 10); T(ctx, "garder gagne", gx + 16, ly0, 15, "#d6dbe3", {al: "left", w: 600});
      ctx.fillStyle = C.green; ctx.fillRect(gx, ly0 + 17, 10, 10); T(ctx, "changer gagne", gx + 16, ly0 + 22, 15, "#d6dbe3", {al: "left", w: 600});
      T(ctx, "1 case = 1 partie", gx, ly0 + 46, 14, "#a3acba", {al: "left", w: 600});
      var y0 = 284, y100 = 96, hb = y0 - y100, fk = n ? keep / n : 0, fs = n ? sw / n : 0, lx0 = 258;
      [[1 / N, frac(1, N)], [(N - 1) / N, frac(N - 1, N)]].forEach(function(r){ var yy = y0 - hb * r[0];
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx0 + 6, yy); ctx.lineTo(442, yy); ctx.stroke(); ctx.restore();
        T(ctx, r[1], lx0, yy, N === 100 ? 13 : 15, "#c3cad5", {al: "right", w: 700}); });
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(lx0 + 6, y0, 442 - lx0 - 6, 1);
      [[306, fk, C.blue, "Garder", keep], [394, fs, C.green, "Changer", sw]].forEach(function(B){
        var bw = 52, bh = hb * B[1], bx = B[0] - bw / 2;
        if (show && bh > 0.5){ ctx.save(); ctx.globalAlpha *= ba; rr(ctx, bx, y0 - bh, bw, bh, 2); ctx.fillStyle = B[2]; ctx.fill(); ctx.restore(); }
        if (show){ ctx.save(); ctx.globalAlpha *= ba; T(ctx, pc(B[1]), B[0], y0 - bh - 13, 20, B[2], {w: 800}); ctx.restore(); }
        else T(ctx, "—", B[0], y0 - 13, 20, "#7c8596", {w: 800});
        T(ctx, B[3], B[0], y0 + 18, 16, B[2], {w: 700});
        /* compteurs à partir de 30 parties, avec les barres (avant, « 11 / 23 » se lirait comme du 50/50) */
        T(ctx, show ? B[4] + " / " + n : "—", B[0], y0 + 39, 15, "#d6dbe3", {w: 600});
      });
    }
    /* ---------- présentateur : poses et transitions (0,4 s, ease-in-out) ---------- */
    var HX = 73, HY = 362, HH = 251;   /* yeux au-dessus des poignées ; même taille qu'avant */
    function shoulder(turn){ return [11.2 * (1 - 0.1 * turn) + 1.2 * turn, -79.5]; }
    function poseFor(kind, T){
      var u = HH / 100, S0;
      if (kind === "present"){
        /* geste qui « présente » : bras tendu levé de 10 à 20° vers la droite, main ouverte paume vers le haut ; c'est la lumière qui désigne la porte */
        S0 = shoulder(1); var tx = (T[0] - HX) / u, ty = (T[1] - HY) / u, ang = clamp(Math.atan2(S0[1] - ty, tx - S0[0]), 10 * PI / 180, 20 * PI / 180);
        var e = [S0[0] + 16.5 * Math.cos(ang + 0.1), S0[1] - 16.5 * Math.sin(ang + 0.1)];
        return {e: e, h: [e[0] + 15 * Math.cos(ang - 0.06), e[1] - 15 * Math.sin(ang - 0.06)], hs: 1, turn: 1, look: 1};
      }
      if (kind === "palm"){ S0 = shoulder(0.25); return {e: [S0[0] + 3.4, S0[1] + 15.3], h: [S0[0] + 17, S0[1] + 11.9], hs: 1, turn: 0.25, look: T ? 0.7 : 0.45}; }
      S0 = shoulder(0); return {e: [S0[0] + 2.2, S0[1] + 15.4], h: [S0[0] + 2.8, S0[1] + 30.3], hs: 0, turn: 0, look: 0.15};
    }
    function aimInfo(v, a){
      var G = st.geo;
      function hp(g){ return [g.x + g.w / 2, g.y + 0.55 * g.h]; }   /* à hauteur de la poignée */
      if (a == null) return {kind: "rest", key: "rest", spots: []};
      if (a === "doors") return {kind: "palm", key: "doors", pt: [1, 0], spots: []};
      if (typeof a === "number"){
        if (a === 0 && v.N === 3){
          /* porte 1, juste à côté de lui : main ouverte, coude plié ; si elle est ouverte, bras levé pour ne pas cacher ce qu'il y a derrière */
          if (v.doors[0].th > 0.3) return {kind: "present", key: "d0o", pt: hp(G[0]), spots: [0]};
          return {kind: "palm", key: "d0", spots: [0]};
        }
        /* 10 et 100 portes : si la porte visée est ouverte, bras le long du corps (le bras tendu passerait devant ce qu'elle montre) ; la lumière la désigne */
        if (v.N !== 3 && v.doors[a].th > 0.3) return {kind: "rest", key: "d" + a + "o", spots: [a]};
        return {kind: "present", key: "d" + a, pt: hp(G[a]), spots: [a]};
      }
      if (a === "losers"){ var Ls = losersOf(v.N, v.pick, v.other), gL = G[Ls[Math.floor((Ls.length - 1) / 2)]]; return {kind: "present", key: "losers", pt: hp(gL), spots: Ls}; }
      if (a === "others"){ var o2 = othersOf(v.N, v.pick), ga = G[o2[0]], gb = G[o2[o2.length - 1]]; return {kind: "present", key: "others", pt: [(ga.x + gb.x + gb.w) / 2, ga.y + 0.55 * ga.h], spots: o2}; }
      return {kind: "rest", key: "rest", spots: []};
    }
    function curPose(){
      var A = st.pose, f = eio((st.time - A.t0) / 0.4), F = A.from, To = A.to;
      return {e: [lerp(F.e[0], To.e[0], f), lerp(F.e[1], To.e[1], f)], h: [lerp(F.h[0], To.h[0], f), lerp(F.h[1], To.h[1], f)], hs: f < 0.5 ? F.hs : To.hs,
              turn: lerp(F.turn, To.turn, f), look: lerp(F.look, To.look, f)};
    }
    function animPose(info){
      var tgt = poseFor(info.kind, info.pt);
      if (!st.pose){ st.pose = {from: tgt, to: tgt, t0: -9, key: info.key}; }
      else if (info.key !== st.pose.key){ st.pose = {from: curPose(), to: tgt, t0: st.time, key: info.key}; }
      return curPose();
    }
    /* ---------- rendu ---------- */
    function sceneDoors(ctx, v, refl){ var G = st.geo; for (var i = 0; i < v.N; i++){ v.doors[i].numA = v.labA; doorDraw(ctx, G[i], i, v.doors[i], refl); } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, u = Math.min(W / VW, H / VH), ox = (W - VW * u) / 2, oy = (H - VH * u) / 2;
      st.u = u; st.ox = ox; st.oy = oy;
      var v = st.mode === "demo" ? demoView() : st.mode === "mass" ? massView() : manView();
      st.lastV = v;
      var t = st.time, G = st.geo, i, dtr = clamp(t - st.lastT, 0, 0.1); st.lastT = t;
      /* présentateur : pose, et la porte qu'il montre s'éclaire en 0,3 s */
      var info = aimInfo(v, v.aim), pose = animPose(info);
      if (st.spot.length !== v.N) st.spot = zeros(v.N);
      if (!st.spotL || st.spotL.length !== v.N) st.spotL = zeros(v.N);
      for (i = 0; i < v.N; i++){ var tg = info.spots.indexOf(i) >= 0 ? 1 : 0, dd = tg - st.spot[i]; st.spot[i] += Math.sign(dd) * Math.min(Math.abs(dd), dtr / 0.3); v.doors[i].spot = ease(st.spot[i]);
        var tl = tg && info.spots.length <= 2 && v.N <= 10 ? 1 : 0, dl = tl - st.spotL[i]; st.spotL[i] += Math.sign(dl) * Math.min(Math.abs(dl), dtr / 0.3);
        if (st.spotL[i] > 0.01 && (!v.doors[i].led || v.doors[i].led.a < 0.05)) v.doors[i].led = {col: C.warm, a: 0.6 * ease(st.spotL[i])}; }
      pose.talk = st.time - st.cap.t < 1.3 && st.cap.s ? Math.max(0, Math.sin((st.time - st.cap.t) * 11)) * 0.8 : 0;
      pose.breath = Math.sin(2 * PI * t / 4.2);
      ctx.save(); ctx.fillStyle = "#1F2738"; ctx.fillRect(0, 0, W, H);
      ctx.translate(ox, oy); ctx.scale(u, u);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
      backdrop(ctx, t, v.doorsA, v.statsA);
      if (v.doorsA > 0.01){
        ctx.save(); ctx.globalAlpha *= v.doorsA;
        /* reflet sur le sol laqué : dessiné à pleine opacité hors écran, puis posé à 28 % */
        if (v.N === 3){
          rx.setTransform(1, 0, 0, 1, 0, 0); rx.clearRect(0, 0, rc.width, rc.height);
          rx.setTransform(DPR * u, 0, 0, DPR * u, DPR * ox, DPR * oy); rx.save(); rx.translate(0, 2 * YF); rx.scale(1, -1); sceneDoors(rx, v, true); rx.restore();
          rx.globalCompositeOperation = "destination-in"; rx.fillStyle = lg(rx, 0, YF, 0, VH, [[0, "rgba(0,0,0,1)"], [1, "rgba(0,0,0,.45)"]]); rx.fillRect(0, YF, VW, VH - YF); rx.globalCompositeOperation = "source-over";
          ctx.save(); ctx.beginPath(); ctx.rect(0, YF, VW, VH - YF); ctx.clip(); ctx.globalAlpha *= 0.28; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(rc, 0, 0); ctx.restore();
        } else { ctx.save(); ctx.translate(276, YF + 14); ctx.scale(1, 0.18); ctx.fillStyle = rg(ctx, 0, 0, 4, 190, [[0, rgbaW(0.2)], [1, rgbaW(0)]]); ctx.beginPath(); ctx.arc(0, 0, 190, 0, 6.2832); ctx.fill(); ctx.restore(); }
        if (v.N === 3) for (i = 0; i < 3; i++){ ctx.fillStyle = lg(ctx, 0, YF, 0, YF + 8, [[0, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]); ctx.fillRect(G[i].x - 8, YF, G[i].w + 16, 8); }
        sceneDoors(ctx, v, false);
        for (i = 0; i < v.N; i++) floorLight(ctx, G[i], v.doors[i]);
        /* ombre douce du présentateur, allongée vers l'arrière */
        ctx.save(); ctx.beginPath(); ctx.rect(0, YF, VW, VH - YF); ctx.clip(); ctx.translate(HX - 16, HY - 6); ctx.rotate(-0.3); ctx.scale(1, 0.3);
        ctx.fillStyle = rg(ctx, 0, 0, 4, 52, [[0, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.2832); ctx.fill(); ctx.restore();
        /* présentateur dessiné hors écran ; contour de lumière de 1 px : silhouette du buste et de la tête (ni mains ni jambes),
           décalée vers la droite et vers le haut, estompée des épaules jusqu'à la taille, posée derrière le personnage */
        var uH = HH / 100;
        px1.setTransform(1, 0, 0, 1, 0, 0); px1.globalCompositeOperation = "source-over"; px1.clearRect(0, 0, pc1.width, pc1.height);
        px1.setTransform(DPR * u, 0, 0, DPR * u, DPR * ox, DPR * oy); presenter(px1, HX, HY, HH, pose, true);
        px1.globalCompositeOperation = "source-in"; px1.fillStyle = lg(px1, 0, HY - 101 * uH, 0, HY - 50 * uH, [[0, "rgba(207,224,255,1)"], [0.45, "rgba(207,224,255,1)"], [1, "rgba(207,224,255,0)"]]);
        px1.fillRect(0, 0, VW, VH); px1.globalCompositeOperation = "source-over";
        px2.setTransform(1, 0, 0, 1, 0, 0); px2.globalCompositeOperation = "source-over"; px2.clearRect(0, 0, pc2.width, pc2.height);
        px2.setTransform(DPR * u, 0, 0, DPR * u, DPR * ox, DPR * oy); presenter(px2, HX, HY, HH, pose, false);
        var d1 = 1 * u * DPR; px2.setTransform(1, 0, 0, 1, 0, 0); px2.globalCompositeOperation = "destination-over"; px2.globalAlpha = 0.6;
        [[d1, 0], [d1 * 0.7, -d1 * 0.7], [0, -d1]].forEach(function(q){ px2.drawImage(pc1, q[0], q[1]); });
        px2.globalAlpha = 1; px2.globalCompositeOperation = "source-over";
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(pc2, 0, 0); ctx.restore();
        /* accolade, nombres, étiquettes */
        if (v.brace && v.brace.a > 0.01){ var br = v.brace, m = (br.x0 + br.x1) / 2, y0 = br.y - 4, y1 = br.y, y2 = br.y + 4, r = 5;
          ctx.save(); ctx.globalAlpha *= br.a; ctx.strokeStyle = C.green; ctx.lineWidth = 2.4; ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 4 * u * DPR;
          ctx.beginPath(); ctx.moveTo(br.x0 + 4, y0); ctx.quadraticCurveTo(br.x0 + 4, y1, br.x0 + 4 + r, y1); ctx.lineTo(m - r, y1); ctx.quadraticCurveTo(m, y1, m, y2);
          ctx.quadraticCurveTo(m, y1, m + r, y1); ctx.lineTo(br.x1 - 4 - r, y1); ctx.quadraticCurveTo(br.x1 - 4, y1, br.x1 - 4, y0); ctx.stroke(); ctx.restore(); }
        v.labels.forEach(function(L){ var g = G[L.i]; lower(ctx, L.s, g.x + g.w / 2, YF + 6, L.col, L.a * v.labA); });
        v.rows.forEach(function(R){ var y = YF + 6 + R.r * 32, w = lower(ctx, R.s, 112, y, R.col, R.a * v.labA, true); if (R.num) bigNum(ctx, R.num, 112 + Math.max(w, 170) + 12, y + 12, R.col, R.na * v.labA, 28, "left"); });
        v.nums.forEach(function(q){ bigNum(ctx, q.s, q.x, q.y, q.col, q.a * v.labA, q.size); });
        if (v.manual && st.ms.keep[1] + st.ms.sw[1] > 0){ var mk = st.ms.keep, mw = st.ms.sw;
          T(ctx, "Tes parties · garder " + mk[0] + "/" + mk[1] + " · changer " + mw[0] + "/" + mw[1], 290, 368, 14, "#c3cad5", {w: 600}); }
        ctx.restore();
      }
      if (v.stats && v.statsA > 0.01){ ctx.save(); ctx.globalAlpha *= v.statsA; statsBoard(ctx, v.stats); ctx.restore(); }
      vignette(ctx);
      caption(ctx, v.caption);
      ctx.restore(); ctx.restore();
      readouts(v);
    }
    var last = {};
    function setRO(i, s){ if (last[i] !== s){ last[i] = s; ro.set(i, s); } }
    function readouts(v){
      var N = st.N;
      setRO(0, pc(1 / N).replace(" ", " ")); setRO(1, pc((N - 1) / N).replace(" ", " "));
      var mk = st.ms.keep, mw = st.ms.sw;
      setRO(2, mk[1] ? mk[0] + " / " + mk[1] + " (" + pc(mk[0] / mk[1]).replace(" ", " ") + ")" : "—");
      setRO(3, mw[1] ? mw[0] + " / " + mw[1] + " (" + pc(mw[0] / mw[1]).replace(" ", " ") + ")" : "—");
      if (v.stats && v.statsA > 0.5 && v.stats.b === st.batch){ var n = Math.floor(Math.min(MH.NG, v.stats.n) + 1e-9), kp = v.stats.b.kw[n]; setRO(4, n ? "changer " + (n - kp) + " / " + n + " (" + pc((n - kp) / n).replace(" ", " ") + ")" : "—"); }
      var msg;
      if (hintT > 0) msg = "Les boutons « Garder » et « Changer » servent pendant une partie à la main : clique d'abord sur une porte, attends que le présentateur ouvre " + (N === 3 ? "une porte perdante." : "les portes perdantes.");
      else if (st.mode === "demo") msg = "Démo automatique en boucle (environ " + Math.round(TLD / st.speed) + " s). Clique sur une porte pour jouer toi-même.";
      else if (st.mode === "mass") msg = "Chaque partie compte pour les deux stratégies : garder gagne si ton premier choix était la voiture, changer gagne sinon. Clique sur le tableau pour rejouer à la main.";
      else msg = "Partie à la main : clique sur une porte, puis sur ta porte pour la garder ou sur l'autre porte fermée pour changer. Théorie : garder " + frac(1, N) + ", changer " + frac(N - 1, N) + ".";
      if (msg !== last.msg){ last.msg = msg; nt.set(msg, hintT > 0 ? "warn" : ""); }
    }
    /* ---------- boucle ---------- */
    /* horloge réelle (et non le pas d'image plafonné à 0,05 s) : la démo reste calée sur la voix même si des images sautent */
    var lastNow = null;
    var lp = k.loop(function(dt0){
      var now = window.performance ? performance.now() : Date.now(), dt = lastNow === null ? dt0 : Math.min(0.25, Math.max(0, (now - lastNow) / 1000)); lastNow = now;
      st.time += dt; if (hintT > 0) hintT -= dt;
      if (st.mode === "demo"){ st.T += dt * st.speed; if (st.T >= TLD){ st.T -= TLD; st.loop++; newDemo(); } }
      else if (st.mode === "mass") st.massT += dt * st.speed;
      else manUpdate(dt);
      k.redraw();
    });
    k.draw(render);
    lp.play();
  }
});

/* 5 ---------------------------------------------------------------- anniversaires */
/* refonte vague 7 (28/12/2026) : les gens entrent un par un, le calendrier se remplit, les paires se multiplient ; puis 1 000 salles tirées au hasard, comparées à la courbe exacte */
(function(){
var NM = 60, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], D = LX;
/* angle qui partage le tour de l'ellipse (a, b) en longueurs d'arc égales ; f = fraction du tour, départ à gauche */
var EL = {}; function arc(f, a, b){ var ky = Math.round(100 * b / a), T = EL[ky], i, th, N = 240; if (!T){ T = [0]; for (i = 1; i <= N; i++){ th = 2 * Math.PI * (i - 0.5) / N; T.push(T[i - 1] + Math.hypot(Math.sin(th), ky / 100 * Math.cos(th))); } EL[ky] = T; }
  var g = f * T[N], lo = 0, hi = N, m; while (hi - lo > 1){ m = (lo + hi) >> 1; if (T[m] <= g) lo = m; else hi = m; } return Math.PI + 2 * Math.PI * (lo + (g - T[lo]) / (T[hi] - T[lo])) / N; }
/* PA[n] : au moins deux personnes nées le même jour parmi n ; PM[n] : au moins une des n − 1 autres née le même jour que toi */
var PA = [0], PM = [0]; (function(){ var a = 1, b = 1; for (var n = 1; n <= NM; n++){ a *= (366 - n) / 365; if (n > 1) b *= 364 / 365; PA.push(1 - a); PM.push(1 - b); } })();
function md(d){ var m = 0; while (d >= ML[m]) d -= ML[m++]; return [m, d]; }
function dtx(d){ var q = md(d); return (q[1] ? q[1] + 1 : "1er") + " " + MN[q[0]]; }
function salle(r){ var a = []; for (var i = 0; i < NM; i++) a.push(Math.floor(r() * 365)); return a; }
/* rang de la personne qui provoque la première coïncidence ; rang de la première née le même jour que la personne n° 1 (999 : aucune parmi 60) */
function rangs(a){ var s = {}, t = 999, m = 999, i; for (i = 0; i < a.length; i++){ if (s[a[i]] && t === 999) t = i + 1; s[a[i]] = 1; if (i && a[i] === a[0] && m === 999) m = i + 1; } return [t, m]; }
SFA.sim({
  id: "um-c11-anniversaires", ch: "c11", tag: "Dénombrement",
  titre: "Le paradoxe des anniversaires",
  resume: "Les gens entrent un par un, le calendrier se remplit, les paires se multiplient : dès 23 personnes, il y a plus d'une chance sur deux que deux d'entre elles fêtent leur anniversaire le même jour.",
  but: "Laisse entrer les gens et regarde les paires se multiplier. Glisse sur la courbe pour changer le nombre de personnes, clique un jour du calendrier pour faire entrer quelqu'un né ce jour-là, puis tire 1 000 salles au hasard et compare la fréquence observée à la probabilité exacte.",
  aRetenir: "On passe par l'événement contraire. P(toutes les dates différentes) = (365/365)·(364/365)·…·((365 − n + 1)/365), donc P(au moins deux dates identiques) = 1 − ce produit : 50,7 % pour n = 23, 70,6 % pour n = 30 et 99,0 % pour n = 57. Un groupe de 23 personnes contient 23 × 22/2 = 253 paires : voilà pourquoi le résultat n'est pas si surprenant. Hypothèses : 365 dates équiprobables et indépendantes, 29 février ignoré. La certitude n'arrive qu'à 366 personnes (principe des tiroirs). Première version publiée par Richard von Mises (1939).",
  piege: "La question n'est pas « quelqu'un a-t-il le même anniversaire que MOI ? ». Là, seules les paires qui te contiennent comptent : avec 22 autres personnes, 1 − (364/365)<sup>22</sup> ≈ 5,9 %, et il faut 253 autres personnes pour dépasser 50 %. Ici, on cherche n'importe quelle paire. Autre erreur : additionner 253 × 1/365 ≈ 69 % ; les coïncidences peuvent se produire ensemble, leurs probabilités ne s'ajoutent pas.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), G = {cells: null, ppl: []}, tick = D.clock();
    var nn = k.slider("Nombre de personnes n", 2, NM, 1, 23, "", stop);
    var qu = k.seg("Question", [["any", "deux personnes, n'importe lesquelles"], ["me", "la même date que toi"]], "any", stop);
    k.button("Nouvelle salle", function(){ stop(); st.mos = 0; neuve(Math.floor(Math.random() * 4294967296)); }, true);
    k.button("Tirer 1 000 salles", function(){ stop(); lot(Math.floor(Math.random() * 4294967296)); st.rn = 0; st.mos = 1; for (var i = 0; i < 1000; i++){ st.cu[0]++; st.ha[Math.min(st.RT[i], NM + 1)]++; st.hm[Math.min(st.RM[i], NM + 1)]++; } });
    var demo = D.demo(k, prep);
    var ro = k.readouts(["Paires comparées", "Probabilité exacte", "Dates partagées dans la salle", "Observé sur 1 000 salles", "Cumul de tes tirages"]);
    k.note("Modèle : 365 dates équiprobables et indépendantes, 29 février ignoré. Chaque case remplie du calendrier est la date d'une personne ; clique une personne pour lire la sienne. <b style='color:#a85a00'>En orange</b> : une date partagée. Dans la vue « 1 000 salles », chaque case est une salle entière : elle s'allume quand deux personnes, parmi les n premières entrées, ont la même date ; clique une case pour voir ses dates dans le calendrier. Si tu choisis toi-même une date dans le calendrier, ta salle n'est plus tirée au hasard : la probabilité affichée reste celle d'une salle tirée au hasard.", "");
    var st = {D: [], v: [], f: [], mos: 0, mv: 0, RT: [], RM: [], RD: [], rn: 0, rs: -1, r0: 975, cu: [0], ha: zer(), hm: zer(), sel: -1, drag: false};
    function zer(){ var a = []; for (var i = 0; i <= NM + 1; i++) a.push(0); return a; }
    function stop(){ demo.stop(); st.sel = -1; }
    function neuve(seed){ st.D = salle(mhRng(seed)); st.v = st.D.map(function(){ return 0; }); st.f = st.D.map(function(){ return 9; }); st.sel = -1; }
    function lot(seed){ var r = mhRng(seed); st.RT = []; st.RM = []; st.RD = []; st.rs = -1; for (var i = 0; i < 1000; i++){ var a = salle(r), q = rangs(a); st.RD.push(a); st.RT.push(q[0]); st.RM.push(q[1]); }
      /* salle encadrée par défaut : dans la dernière rangée, une salle de 23 avec une date commune, la plus proche du milieu */
      st.r0 = 975; for (i = 0; i < 25; i++) if (st.RT[975 + i] <= 23 || st.RT[975 - i] <= 23){ st.r0 = st.RT[975 + i] <= 23 ? 975 + i : 975 - i; break; } }
    /* ---- démo : heures d'arrivée des 23 personnes (pause après la première coïncidence), puis 1 000 salles, n qui monte, et « la même date que toi » ---- */
    var TL = {};
    function prep(){ neuve(1); lot(1004); st.rn = 0; st.mos = 0; st.mv = 0; qu.set("any"); nn.set(2);
      var T = rangs(st.D)[0], t = 0, i; TL.a = [0]; for (i = 1; i < 23; i++){ t += Math.max(0.26, 0.56 * Math.pow(0.93, i)) + (i === T ? 1.3 : 0); TL.a.push(t); } TL.T = T; TL.r = t + 0.4; TL.m = TL.r + 2.9; TL.s = TL.m + 5.2; TL.q = TL.s + 5.4; TL.e = TL.q + 5.4; }
    function drive(t){ var i = 0;
      if (t < TL.m){ while (i < 23 && TL.a[i] <= t) i++; st.want = i; }
      else if (t < TL.q){ st.mos = 1; st.rn = Math.floor(1000 * D.ease(D.u(t, TL.m + 0.3, TL.m + 2.7))); }
      else st.mos = 0;
      /* le curseur suit ce qu'on voit : les personnes assises, ou la taille des 1 000 salles */
      nn.set(st.mv > 0.5 ? Math.round(D.lerp(23, 57, D.ease(D.u(t, TL.s + 0.2, TL.s + 3)))) : Math.max(2, presents())); return t > TL.e; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.plot, p, 6), i, h = null, m = G.cal, dd = null;
      if (m && p.x >= m.x && p.x < m.x + 31 * m.w && p.y >= m.y && p.y < m.y + 12 * m.h){ var a = Math.floor((p.y - m.y) / m.h), b = Math.floor((p.x - m.x) / m.w); if (b < ML[a]){ dd = b; for (i = 0; i < a; i++) dd += ML[i]; } }
      if (!st.mos) G.ppl.forEach(function(z, j){ if (Math.hypot(p.x - z[0], p.y - z[1]) < Math.max(9, z[2] * 1.9)) h = j; });
      var z = G.mos, sr = null; if (st.mos && z && p.x >= z.x && p.x < z.x + 50 * z.w && p.y >= z.y && p.y < z.y + 20 * z.h){ sr = Math.floor((p.y - z.y) / z.h) * 50 + Math.floor((p.x - z.x) / z.w); if (sr >= st.rn) sr = null; }
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : dd !== null || h !== null || sr !== null ? "pointer" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = true; } else if (h !== null){ stop(); st.sel = h; } else if (sr !== null){ stop(); st.rs = sr; }
        else if (dd !== null){ stop(); st.mos = 0; var n = Math.min(NM - 1, nn.value); st.D.splice(n, 0, dd); st.D.pop(); st.v.splice(n, 0, 0); st.v.pop(); st.f.splice(n, 0, 9); st.f.pop(); nn.set(n + 1); } }
      if (st.drag && type !== "up") nn.set(Math.round(D.clamp(G.ax.ix(p.x), 2, NM)));
      if (type === "up") st.drag = false; });
    /* nombre de personnes déjà arrivées à leur place */
    function presents(){ var g = 0; while (g < NM && st.v[g] >= 0.95) g++; return g; }
    /* silhouette sobre : tête et épaules ; r = rayon de la tête */
    function perso(ctx, x, y, r, col){ var cn = D.nt(ctx, col), cd = D.dk(ctx) ? D.N.card : "#ffffff"; D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
        ctx.lineJoin = "round"; ctx.strokeStyle = cd; ctx.lineWidth = 2.4; ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, D.shade(cn, 0.12)], [1, D.shade(cn, -0.14)]]); ctx.fill(); D.disc(ctx, x, y, r + 1.2, cd); D.disc(ctx, x, y, r, D.shade(cn, 0.2)); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), me = qu.value === "me", i, j, n = presents(), P = me ? PM : PA, col = me ? D.GREEN : D.BLUE, mos = st.mv > 0.5, nl = mos ? nn.value : n, p = P[nl], R = me ? st.RM : st.RT, lit = 0, rn = st.rn;
      for (i = 0; i < rn; i++) if (R[i] <= nl) lit++;
      /* dates partagées parmi les n présents (vue « 1 000 salles » : dans la salle désignée, sinon la dernière tirée) */
      var sr = mos && rn >= 1000 ? (st.rs >= 0 ? st.rs : st.r0) : -1, DD = sr >= 0 ? st.RD[sr] : st.D, nd = mos ? (sr >= 0 ? nl : 0) : n; if (mos) n = nl;
      var by = {}, part = []; for (i = 0; i < nd; i++) (by[DD[i]] = by[DD[i]] || []).push(i); for (i = 0; i < nd; i++){ var gr = by[DD[i]]; if (gr.length > 1 && gr[1] === i && (!me || gr[0] === 0)) part.push(DD[i]); }
      function commun(i){ var g2 = by[DD[i]]; return i < nd && g2 && g2.length > 1 && (!me || g2[0] === 0); }
      /* ---- bandeau ---- */
      var tq = demo.on && demo.t < 2, big, sm, chip = null, pairs = me ? nl - 1 : nl * (nl - 1) / 2;
      if (tq){ big = "Combien de personnes ?"; sm = ["pour 1 chance sur 2 d'avoir le même anniversaire"]; }
      else if (mos && (rn < 30 || demo.on && demo.t < TL.m + 1.5)){ big = "1 000 salles au hasard"; sm = ["dans combien au moins deux ont-elles la même date d'anniversaire ?", "combien avec au moins deux dates identiques ?", "combien ont une date commune ?"]; if (me) sm = ["dans combien quelqu'un a-t-il la même date d'anniversaire que toi ?", "combien ont ta date ?"]; }
      else if (mos){ big = [[D.pc(rn ? lit / rn : 0, 1), D.OTX], [mob ? " observé" : " des salles", D.INK]]; sm = [D.fx(rn, 0) + " salles de " + nl + " personnes ; probabilité exacte : " + D.pc(p), D.fx(rn, 0) + " salles de " + nl + " ; théorie : " + D.pc(p)]; chip = {t: D.fx(lit, 0) + " sur " + D.fx(rn, 0), c: D.OTX}; }
      else { big = [[n + (n > 1 ? " personnes : " : " personne : "), D.INK], [n > 1 ? D.pc(p) : "0 %", col]];
        sm = me ? ["même date d'anniversaire que toi : " + pairs + " comparaison" + (pairs > 1 ? "s" : ""), "même date que toi : " + pairs + " comparaison" + (pairs > 1 ? "s" : "")]
          : demo.on && n === 23 && demo.t > TL.r ? (part.length ? ["253 paires : plus d'une chance sur deux d'une date commune", "253 paires : plus d'une chance sur deux"] : ["ici, aucune coïncidence : ça arrive dans 49,3 % des salles", "ici aucune : 49,3 % des salles"])
          : part.length > 1 ? [part.length + " dates partagées par plusieurs personnes", part.length + " dates partagées"] : part.length ? [dtx(part[0]) + " : " + (by[part[0]].length > 2 ? "trois personnes ou plus" : "deux personnes") + " ont la même date d'anniversaire", dtx(part[0]) + " : la même date d'anniversaire", dtx(part[0]) + " : date partagée"] : ["chance qu'au moins deux aient la même date d'anniversaire", "chance d'une même date d'anniversaire"]; }
      D.head(ctx, W, big, sm, chip);
      /* ---- salle ---- */
      var y0 = 90, hR = 188, cx = W / 2 + (mob ? 10 : 14), cy = y0 + hR / 2 - (mob ? 2 : 4), rx = W / 2 - 14 - (mob ? 59 : 66),   /* téléphone : la table laisse la place à « n(n − 1)/2 » */
         ry = hR / 2 - 36; D.card(ctx, 10, y0, W - 20, hR);
      if (!mos){ ctx.save(); ctx.globalAlpha = D.u(st.mv, 0.5, 0);
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,160,220,.07)" : "#eef4fb"; ctx.beginPath(); ctx.ellipse(cx, cy + 8, rx + 26, ry + 24, 0, 0, 6.2832); ctx.fill();
          /* porte ouverte, à gauche */
          var dx = 18, dy = cy - 26; ctx.fillStyle = dk ? "#0d1626" : "#d5dde8"; ctx.fillRect(dx, dy, 20, 52); ctx.fillStyle = dk ? "#2c3b55" : "#8fa1b8"; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + 9, dy + 5); ctx.lineTo(dx + 9, dy + 57); ctx.lineTo(dx, dy + 52); ctx.closePath(); ctx.fill(); D.disc(ctx, dx + 6.6, dy + 31, 1.3, dk ? "#c9d3df" : "#ffffff"); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.strokeRect(dx, dy, 20, 52); });
        var pos = [], tot = 0, w = []; for (i = 0; i < NM; i++){ w[i] = D.ease(D.u(st.v[i], 0.15, 0.95)); tot += w[i]; }
        var acc = 0, r = D.clamp(2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) / Math.max(tot, 14) / 4.2, 2.6, mob ? 6.6 : 7.4); for (i = 0; i < NM; i++){ if (st.v[i] <= 0) break; var th = arc(acc / Math.max(1, tot), rx, ry), e = D.ease(D.u(st.v[i], 0, 0.85)); pos.push([D.lerp(28, cx + rx * Math.cos(th), e), D.lerp(cy, cy + ry * Math.sin(th), e), r]); acc += w[i]; }
        var B = r * 1.2;
        /* une ligne par paire déjà comparée ; les paires du dernier venu, en vif, partent de lui */
        ctx.strokeStyle = D.rgba(col, me ? 0.55 : D.clamp(0.42 - n * 0.006, 0.07, 0.42)); ctx.lineWidth = me ? 1.5 : 1; ctx.beginPath(); for (i = 1; i < pos.length; i++){ var gi = D.u(st.v[i], 0.55, 1); if (gi <= 0) continue; for (j = 0; j < (me ? 1 : i); j++){ ctx.moveTo(pos[i][0], pos[i][1] + B); ctx.lineTo(D.lerp(pos[i][0], pos[j][0], gi), D.lerp(pos[i][1], pos[j][1], gi) + B); } } ctx.stroke();
        for (i = 1; i < pos.length; i++) if (st.f[i] < 0.6 && st.v[i] > 0.55){ var g1 = D.u(st.v[i], 0.55, 1); ctx.strokeStyle = D.rgba(col, 0.75 * (1 - st.f[i] / 0.6)); ctx.lineWidth = 1.7; ctx.beginPath(); for (j = 0; j < (me ? 1 : i); j++){ ctx.moveTo(pos[i][0], pos[i][1] + B); ctx.lineTo(D.lerp(pos[i][0], pos[j][0], g1), D.lerp(pos[i][1], pos[j][1], g1) + B); } ctx.stroke(); }
        for (i in by){ var gg = by[i]; if (gg.length > 1 && (!me || gg[0] === 0)) for (j = 1; j < gg.length; j++) D.line(ctx, [[pos[gg[0]][0], pos[gg[0]][1] + B], [pos[gg[j]][0], pos[gg[j]][1] + B]], D.ORANGE, 3.4); }
        var TO = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"]; for (i = 0; i < pos.length; i++) perso(ctx, pos[i][0], pos[i][1], r, me && i === 0 ? D.GREEN : commun(i) ? D.ORANGE : i === st.sel ? D.BLUE : TO[i % 4]);
        G.ppl = pos.slice(0, n); if (me && pos.length) D.T(ctx, "toi", pos[0][0] + r * 2 + 5, pos[0][1] + r, {s: 14, w: 800, c: D.GREEN, a: "left", halo: true});
        /* compteurs */
        var s1 = mob ? 17 : 20, k0 = st.sel >= 0 && st.sel < n ? st.sel : n - 1; D.T(ctx, D.fx(pairs, 0) + (pairs > 1 ? " paires" : " paire"), W - 22, y0 + 19, {s: s1, w: 800, c: col, a: "right"});
        if (n > 1 && st.sel < 0) D.T(ctx, me ? "n − 1" : "n(n − 1)/2", W - 22, y0 + 38, {s: 12.5, w: 700, c: D.MUT, a: "right"});
        if (n > 0 && (!demo.on || commun(k0))) D.T(ctx, (demo.on ? "né le " : st.sel >= 0 ? (mob ? "" : "né(e) le ") : mob ? "" : "entre : ") + dtx(st.D[k0]), 22, y0 + 18, {s: 13.5, w: 800, c: commun(k0) ? D.OTX : D.INK, a: "left"}); if (n > 1 && st.sel < 0 && !me) D.T(ctx, "+ " + (n - 1) + (n > 2 ? " paires" : " paire"), 22, y0 + 36, {s: 12.5, w: 700, c: col, a: "left"});
        if (part.length) D.tag(ctx, D.pick(ctx, part.length > 1 ? [part.length + " dates partagées", part.length + " dates"] : [dtx(part[0]) + " × " + by[part[0]].length], 13, 800, W * 0.42), W - 20, y0 + hR - 18, {s: 13, a: "right", bg: dk ? "#b86a10" : "#c46a08"});
        ctx.restore(); }
      /* ---- 1 000 salles ---- */
      if (mos){ ctx.save(); ctx.globalAlpha = D.u(st.mv, 0.5, 1); var mw = (W - 44) / 50, mh = (hR - 48) / 20, a0 = dk ? "#263a57" : "#dbe4ef", a1 = D.nt(ctx, D.ORANGE);
        D.raw(ctx, function(){ for (var z = 0; z < 2; z++){ ctx.fillStyle = z ? a1 : a0; ctx.beginPath(); for (i = 0; i < rn; i++) if ((R[i] <= nl) === !!z) ctx.rect(22 + (i % 50) * mw + 0.6, y0 + 34 + Math.floor(i / 50) * mh + 0.6, mw - 1.2, mh - 1.2); ctx.fill(); } });
        G.mos = {x: 22, y: y0 + 34, w: mw, h: mh}; if (sr >= 0){ ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.strokeRect(22 + (sr % 50) * mw - 0.5, y0 + 34 + Math.floor(sr / 50) * mh - 0.5, mw + 1, mh + 1); }
        D.fit(ctx, ["une case = une salle de " + nl + " personnes", "1 case = 1 salle de " + nl], 22, y0 + 18, W * 0.5, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, me ? ["ta date y est partagée", "ta date"] : ["avec une date commune", "date commune"], W - 22, y0 + 18, W * 0.36, {s: 13.5, w: 800, a: "right", c: D.OTX}); ctx.restore(); }
      /* ---- calendrier ---- */
      var yc = y0 + hR + 8, hc = 156, ch = 11, cw = (W - 20 - 42 - 12) / 31, x0 = 52, yq = yc + 19; D.card(ctx, 10, yc, W - 20, hc); G.cal = {x: x0, y: yq, w: cw, h: ch};
      [1, 5, 10, 15, 20, 25, 31].forEach(function(d){ D.T(ctx, d, x0 + (d - 0.5) * cw, yc + 10.5, {s: 12.2, w: 600, c: D.MUT}); }); ["janv.", "mars", "mai", "juil.", "sept.", "nov."].forEach(function(m, i){ D.T(ctx, m, x0 - 5, yq + (2 * i + 0.5) * ch + 0.5, {s: 12.2, w: 600, c: D.MUT, a: "right"}); });
      function cell(d){ var q = md(d); return [x0 + q[1] * cw, yq + q[0] * ch]; }
      D.raw(ctx, function(){ ctx.fillStyle = mos && sr < 0 ? (dk ? "#1b2a42" : "#f1f4f8") : dk ? "#22344f" : "#e6ebf2"; ctx.beginPath(); for (i = 0; i < 12; i++) for (j = 0; j < ML[i]; j++) ctx.rect(x0 + j * cw + 0.8, yq + i * ch + 0.8, cw - 1.6, ch - 1.6); ctx.fill(); });
      var ap = []; for (i = 0; i < nd; i++) if (sr >= 0 || (!mos && st.v[i] >= 0.95)) ap.push(i);
      for (j = 0; j < 2; j++) ap.forEach(function(i){ var o = commun(i), q = cell(DD[i]), m = me && i === 0, sl = !mos && i === st.sel, z = m || sl ? 1.4 : 0; if ((j === 1) !== (o || z > 0)) return; ctx.fillStyle = o ? D.ORANGE : m ? D.GREEN : D.BLUE; D.rr(ctx, q[0] + 0.8 - z, q[1] + 0.8 - z, cw - 1.6 + 2 * z, ch - 1.6 + 2 * z, 2 + z * 0.6); if (z) D.raw(ctx, function(){ ctx.strokeStyle = dk ? D.N.card : "#ffffff"; ctx.lineWidth = 2.4; ctx.stroke(); }); ctx.fill(); if (o) D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#ffffff" : "#5c2f00"; ctx.lineWidth = 1.7; ctx.stroke(); }); });
      /* la salle encadrée est reliée au calendrier */
      if (sr >= 0){ var xs = 22 + (sr % 50 + 0.5) * G.mos.w, tl = D.pick(ctx, ["dates de la salle encadrée", "dates de cette salle"], 12.5, 800, W - 60), tw = D.tagW(ctx, tl, 12.5); D.line(ctx, [[xs, y0 + 34 + (Math.floor(sr / 50) + 1) * G.mos.h], [xs, yc - 14]], D.INK, 2); D.tag(ctx, tl, D.clamp(xs, 16 + tw / 2, W - 16 - tw / 2), yc - 9, {s: 12.5, c: D.INK}); }
      if (!mos && st.mv < 0.05) for (i = 0; i < pos.length; i++){ var f = D.u(st.v[i], 0.5, 0.95); if (f > 0 && f < 1){ var q2 = cell(st.D[i]); D.disc(ctx, D.lerp(pos[i][0], q2[0] + cw / 2, D.ease(f)), D.lerp(pos[i][1] + r, q2[1] + ch / 2, D.ease(f)), 3.6, D.BLUE); } }
      /* ---- formule et courbe ---- */
      var yg = yc + hc + 8, hg = 610 - yg, F365 = function(a){ return {f: [String(a), "365"]}; }, L, val = [(nl > 1 ? " ≈ " : " = ") + (nl > 1 ? D.fx(p, 3) : "0"), col]; D.card(ctx, 10, yg, W - 20, hg);
      if (me) L = ["P = 1 − ", {p: [F365(364)], e: String(Math.max(0, nl - 1)), ec: D.GREEN}, val]; else { L = ["P = 1 − ", F365(365)]; if (nl > 1) L.push(" · ", F365(364)); if (nl > 2) L.push(nl > 3 ? " · … · " : " · ", F365(366 - nl)); L.push(val); }
      D.eq(ctx, L, W / 2, yg + 30, {s: mob ? 13.5 : 15, a: "center", mx: W - 44});
      var ax = D.plot(ctx, {L: 60, R: W - 26, T: yg + 59, B: yg + hg - 23, x0: 0, x1: NM, y0: 0, y1: 1, xt: [0, 10, 20, 30, 40, 50, 60].map(function(z){ return [z, z === 60 || !z ? null : z]; }), yt: [[0, "0"], [0.5, "50\u00a0%"], [1, "100\u00a0%"]]}); G.ax = ax; G.plot = [ax.L - 4, ax.T - 6, ax.R + 6, ax.B + 14]; D.T(ctx, "n", ax.R, ax.B + 11, {s: 13, w: 800, a: "right"});
      function cb(Q, m){ var z = []; for (var u = 1; u <= m; u++) z.push([ax.X(u), ax.Y(Q[u])]); return z; }
      D.line(ctx, [[ax.L, ax.Y(0.5)], [ax.R, ax.Y(0.5)]], D.MUT, 1.9, [6, 4]);
      if (!demo.on || demo.t > TL.r) D.line(ctx, cb(PA, NM), D.rgba(D.BLUE, 0.28), 2.2); if (me) D.line(ctx, cb(PM, NM), D.rgba(D.GREEN, 0.3), 2.2);
      if (nl > 1) D.line(ctx, cb(P, nl), col, 3.4);
      if (rn && (mos || !demo.on)){ var H = zer(), s2 = 0; for (i = 0; i < rn; i++) H[Math.min(R[i], NM + 1)]++; for (i = 2; i <= NM; i++){ s2 += H[i]; if (i % 2 === 0 || i === nl) D.disc(ctx, ax.X(i), ax.Y(s2 / rn), i === nl ? 0 : 2.3, D.ORANGE); } }
      if (nl > 1){ if (mos) D.disc(ctx, ax.X(nl), ax.Y(lit / Math.max(1, rn)), 5, D.ORANGE); if (!mos || Math.abs(lit / Math.max(1, rn) - p) > 0.09) D.dot(ctx, ax.X(nl), ax.Y(p), col, 6); else { ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(ax.X(nl), ax.Y(p), 8.5, 0, 6.2832); ctx.stroke(); }
        var rt = nl > 38 || (me && nl > 45), up = me || nl > 38; if (!tq) D.T(ctx, D.pc(p), ax.X(nl) + (rt ? -12 : 13), ax.Y(p) + (me || p < 0.12 ? -14 : p < 0.33 ? 0 : rt ? 17 : 13), {s: 14, w: 800, c: col, a: rt ? "right" : "left", halo: true}); }
      if (demo.on && !me && !mos && n === 23 && demo.t > TL.r - 0.4){ var pu = (demo.t * 1.4) % 1; ctx.strokeStyle = D.rgba(col, 0.75 * (1 - pu)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ax.X(23), ax.Y(p), 7 + 15 * pu, 0, 6.2832); ctx.stroke(); }
      if (me) D.T(ctx, "n'importe quelle paire", ax.X(31), ax.Y(0.62), {s: 12.5, w: 700, c: D.BLUE, a: "left", halo: true});
      V.end();
      ro.set(0, D.fx(pairs, 0)); ro.set(1, nl > 1 ? D.pc(p, 2) : "0 %"); ro.set(2, part.length ? (part.length > 1 ? part.length + " dates partagées" : dtx(part[0])) : "aucune"); ro.set(3, rn ? D.pc(lit / rn, 1) : "—");
      var tc = 0; for (i = 0; i <= nl; i++) tc += (me ? st.hm : st.ha)[i]; ro.set(4, st.cu[0] ? D.fx(st.cu[0], 0) + " salles : " + D.pc(tc / st.cu[0], 1) : "—");
    }
    prep(); drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i;
      if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); drive(0); } } else { st.want = nn.value; if (st.mos && st.rn < 1000) st.rn = Math.min(1000, st.rn + Math.ceil(dt * 420)); }
      st.mv = D.clamp(st.mv + (st.mos ? 1 : -1) * dt / 0.5, 0, 1); if (demo.on && demo.t >= TL.q && st.mv <= 0.5) qu.set("me");   /* la question change quand les 1 000 salles ont disparu */
      /* les gens entrent l'un après l'autre (plus vite s'il en reste beaucoup), ou ressortent */
      var late = 0; for (i = 0; i < NM; i++) if (i < st.want && st.v[i] < 0.5) late++; var gap = demo.on ? 0 : late > 10 ? 0.1 : 0.4, sp = dt / 0.42;
      for (i = 0; i < NM; i++){ if (i < st.want){ if (st.v[i] < 1 && (i === 0 || st.v[i - 1] >= gap)){ if (st.v[i] < 0.55 && st.v[i] + sp >= 0.55) st.f[i] = 0; st.v[i] = Math.min(1, st.v[i] + sp); } } else if (st.v[i] > 0) st.v[i] = Math.max(0, st.v[i] - sp * 1.6); st.f[i] += dt; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();   /* au repos, plus de dessin inutile */
  }
});
})();

/* 6 ---------------------------------------------------------------- Galton */
/* <v8 um-c11-galton> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la planche de Galton en vrai, dans son cadre ; les billes s'entassent, la carte compare le tas à la loi binomiale */
var Q = D.Q, H = 620, OR = "#e8851c", ORT = "#b35a00", BLT = "#1a5fa8";
function mul(s){ return function(){ s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cnk(n, k){ var v = 1, i; for (i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); }
function bin(n, k, p){ return cnk(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); }
SFA.sim({
  id: "um-c11-galton", ch: "c11", tag: "Loi binomiale · théorème central limite",
  titre: "La planche de Galton : la cloche naît du hasard",
  resume: "Des billes tombent à travers des clous : à chaque clou, gauche ou droite. Le tas final dessine la loi binomiale, puis la cloche.",
  but: "Regarde les billes tomber et le tas se construire. Clique sur une case pour voir tous les chemins qui y mènent, glisse la planche pour la tourner, puis change le nombre de rangées ou la probabilité d'aller à droite.",
  aRetenir: "Une bille qui tombe sur n rangées de clous fait n choix indépendants gauche/droite : le nombre de « droites » suit la loi binomiale B(n ; p), de moyenne np et d'écart-type √(np(1−p)). La case k reçoit C(n, k) chemins : beaucoup au milieu, un seul au bord. Pour n grand, l'histogramme épouse la courbe en cloche de la loi normale : c'est le théorème central limite (de Moivre 1733, Laplace, puis Galton qui construit la planche en 1873-1889).",
  piege: "Chaque bille est imprévisible, mais le tas ne l'est pas : la forme n'apparaît que sur beaucoup de billes. Et si p ≠ 0,5, la cloche est déplacée et asymétrique pour un petit nombre de rangées.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), NB = 250, FALL = 1.7;
    var rows = k.slider("Rangées de clous n", 3, 16, 1, 10, "", function(){ stop(); vide(); }), pr = k.slider("Probabilité d'aller à droite p", 0.1, 0.9, 0.05, 0.5, "", function(){ stop(); vide(); });
    var rate = k.seg("Débit", [[4, "4 billes/s"], [15, "15/s"], [50, "50/s"]], 15, function(){ stop(); flux = true; }), cur = k.toggle("Montrer la cloche normale (théorème central limite)", true, function(){ stop(); });
    var B = [], tete = 0, CN = [], N = 0, acc = 0, TL = 0, flux = true, sel = -1, bas = null;
    k.button("▶ / ⏸ les billes", function(){ var on = demo.on; stop(); flux = on ? false : !flux; }, true);
    k.button("+ 500 billes d'un coup", function(){ stop(); var n = +rows.value, i, j, r; for (j = 0; j < 500; j++){ r = 0; for (i = 0; i < n; i++) if (Math.random() < pr.value) r++; CN[r]++; N++; } });
    k.button("Vider", function(){ stop(); vide(); });
    var demo = D.demo(k, function(){ orb.remet(); debut(); }), ro = k.readouts(["Billes tombées", "Moyenne observée", "Moyenne np", "Écart-type observé", "Écart-type √(np(1−p))"]), nt = D.note(k);
    function vide(){ B = []; tete = 0; CN = []; for (var i = 0; i <= +rows.value; i++) CN.push(0); N = 0; acc = 0; if (sel > +rows.value) sel = -1; }
    function bille(t, d, R){ var n = +rows.value, L = [], r = 0, i; for (i = 0; i < n; i++){ r += R() < pr.value ? 1 : 0; L.push(r); } B.push({t: t, d: d, L: L, j: r}); }
    /* démo : toutes les billes sont tirées d'avance (suite fixe), l'état vient du temps */
    function debut(){ rows.set(10); pr.set(0.5); vide(); sel = -1; var R = mul(GRAINE), i; bille(0.25, 2.75, R); for (i = 0; i < 7; i++) bille(3.3 + i * 0.42, FALL, R); for (i = 0; i < NB - 8; i++) bille(14 + 4.4 * i / (NB - 9), FALL, R); }
    var GRAINE = 751;
    function stop(){ if (demo.on){ TL = demo.t; B = B.filter(function(b){ return b.t <= TL; }); sel = -1; flux = true; } demo.stop(); }
    function avance(t){ while (tete < B.length && B[tete].t + B[tete].d <= t){ CN[B[tete].j]++; N++; tete++; } if (tete > 600){ B.splice(0, tete); tete = 0; } }
    var TI = [[0, "Où va tomber la bille ?", ""],
      [3.3, [["Une bille : ", 0], ["imprévisible", "#c8372d"]], ["à chaque clou, gauche ou droite, une chance sur deux", "à chaque clou : gauche ou droite"]],
      [7.3, [["Vers le bord : ", 0], ["1 seul chemin", "#c8372d"]], "il faut partir 10 fois de suite à droite"],
      [10.4, [["Vers le milieu : ", 0], ["252 chemins", BLT]], "5 fois à droite, dans n'importe quel ordre"],
      [14, "On lâche 250 billes", ""],
      [20.2, [["Au milieu : ", 0], ["25 % des billes", ORT]], ["252 chemins sur 1 024 au total : on attendait 24,6 %", "252 chemins sur 1 024 : 24,6 % attendus"]],
      [23.6, [["Une bille au hasard, ", 0], ["250 en cloche", "#0f7a5c"]], ["le tas suit la loi binomiale, proche de la cloche normale", "le tas suit la loi binomiale"]]];
    c.pointer(function(type, q){ var p = V.pt(q), j = caseSous(p); if (type === "down") bas = {x: p.x, y: p.y, j: j}; if (type === "up" && bas){ if (bas.j >= 0 && Math.hypot(p.x - bas.x, p.y - bas.y) < 7){ stop(); sel = sel === bas.j ? -1 : bas.j; } bas = null; } if (orb.geste(type, p, p.y > G.yc)) return; if (type === "move") c.cv.style.cursor = j >= 0 ? "pointer" : p.y < G.yc ? "grab" : "default"; });
    function caseSous(p){ var A = G.A; if (A && p.y > A.T - 6 && p.y < A.B + 18 && p.x > A.L && p.x < A.R) return D.clamp(Math.floor(A.ix(p.x) + 0.5), 0, +rows.value); if (!G.cases) return -1; for (var j = 0; j < G.cases.length; j++){ var C = G.cases[j], m = (p.x - C[0]) / (C[2] - C[0]); if (m >= 0 && m < 1){ var yb = C[1] + (C[3] - C[1]) * m; if (p.y < yb + 14 && p.y > yb - C[4]) return j; } } return -1; }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = on ? demo.t : TL, dk = D.dk(ctx), n = +rows.value, p = +pr.value, h = D.titre(t, TI), i, j, q;
      var mu = n * p, sg = Math.sqrt(n * p * (1 - p)), me = 0, sq = 0; for (j = 0; j <= n; j++){ me += j * CN[j]; sq += j * j * CN[j]; } if (N){ me /= N; sq = Math.sqrt(Math.max(0, sq / N - me * me)); }
      var s1 = on ? (t >= 7.3 && t < 10.4 ? n : t >= 10.4 && t < 13.8 ? 5 : t >= 20.2 && t < 23.6 ? 5 : -1) : sel, chem = on ? t < 14 : true;
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (sel >= 0){ var nc = cnk(n, sel), pb = bin(n, sel, p); Q.head(ctx, W, [["Case " + sel + " : ", 0], [D.fx(nc, 0) + (nc > 1 ? " chemins" : " seul chemin"), BLT]], "probabilité " + D.pc(pb, pb < 0.001 ? 3 : 1) + (N ? ", observé " + D.pc(CN[sel] / N, 1) : "")); }
      else Q.head(ctx, W, N ? [[D.fx(N, 0) + (N > 1 ? " billes : " : " bille : "), 0], ["moyenne " + D.fx(me, 2), ORT]] : "Les billes arrivent", "on attend np = " + n + " × " + D.nz(p, 2) + " = " + D.nz(mu, 2) + ", écart-type " + D.fx(sg, 2));
      /* la planche : plan vertical le long de a ; u = abscisse, z = hauteur, d = profondeur vers toi */
      var yc = G.yc = mob ? 462 : 470, hb = mob ? 2.62 : 2.02, L = 2.5, a0 = -L / 2, e = 0.085, b0 = -0.10, P = 0.13, vz = {a: Math.max(orb.a - 0.42, -0.75), e: orb.e - 0.10}, sb = 0.40;
      var Y = Q.cadre(W / (mob ? 3.56 : 3.72), W * 0.5, yc - (mob ? 92 : 98), dk, vz, [[-1.48, -sb, -0.3], [1.48, -sb, -0.3], [1.48, sb, -0.3], [-1.48, sb, -0.3], [a0 - e, b0, hb + 0.25], [-a0 + e, b0, hb + 0.25]], W, 80, yc - 4), I = function(u, z, d){ return Y.I(a0 + u, b0 + (d == null ? P * 0.5 : d), z); };
      var dx = L / (n + 1), z0 = 0.16, zc = z0 + (hb - z0) * 0.45, zp = hb - 0.20, dy = (zp - zc - 0.05) / n, dd = L / 11 / 4.5, m = Math.max(1, Math.floor(dx / dd - 0.49)), rh = dd * 0.87, cap = m * Math.floor((zc - z0) / rh), mx = Math.max.apply(null, CN), un = 1; while (mx / un > cap) un = D.nice(un * 1.01);
      var clou = function(i, r){ return [L / 2 + (r - i / 2) * dx, zp - i * dy]; }, bois = dk ? ["#4d6a93", "#264a78", "#1b3558"] : ["#8fb6df", "#3f79b8", "#2c5d96"], R0 = dd * 0.5 * Y.S * 1.22;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [n, hb, yc].join(), function(x){
          Y.socle(x, -1.48, 1.48, -sb, sb, {sol: "parquet", ep: 0.14}); Y.poly(x, [[a0 - 0.02, b0 + P, 0], [-a0 + 0.1, b0 + P, 0], [-a0 + 0.26, b0 + P + 0.20, 0], [a0 + 0.16, b0 + P + 0.20, 0]], dk ? "#000814" : "#3b2a17", 0.16);
          Y.boite(x, a0 - e, b0 - 0.05, 0, L + 2 * e, 0.05, hb + 0.02, dk ? ["#33496b", "#22324c", "#1b2a42"] : ["#ffffff", "#f4f8fc", "#d6e3f0"]);
          Y.boite(x, a0 - e, b0, 0, e, P, hb, bois); Y.boite(x, a0, b0, 0, L, P, z0, bois);
          for (j = 1; j <= n; j++) Y.boite(x, a0 + j * dx - 0.008, b0, z0, 0.016, P, zc - z0, dk ? ["#8fa5c4", "#5d7aa3", "#4d6a93"] : ["#ffffff", "#9db7d3", "#b9cfe6"]);
          for (i = 0; i < n; i++) for (j = 0; j <= i; j++){ var c0 = clou(i, j), g = I(c0[0], c0[1], 0), f = I(c0[0], c0[1], P * 0.42), r = Math.max(2.2, Y.S * Math.min(0.032, dx * 0.14)); D.line(x, [g, f], dk ? "#5d7aa3" : "#8496ad", r * 1.7); D.disc(x, f[0], f[1], r, dk ? "#a9bdd8" : "#51657f"); D.disc(x, f[0] - r * 0.3, f[1] - r * 0.3, r * 0.36, "rgba(255,255,255,.8)"); }
          for (j = 0; j <= n; j++) Y.plan(x, [a0 + (j + 0.5) * dx, b0 + P, z0 / 2], [1, 0, 0], [0, 0, -1], function(w){ w.scale(0.01, 0.01); w.font = "800 " + Math.min(13, dx * 62).toFixed(1) + "px Mulish, system-ui, sans-serif"; w.textAlign = "center"; w.textBaseline = "middle"; w.fillStyle = "#ffffff"; w.fillText(j, 0, 0.6); });
        }, vz);
        /* chemins qui mènent à la case choisie : plus il en passe, plus le trait est fort */
        if (s1 >= 0 && chem){ var cc = on && s1 === n ? "#d8352a" : dk ? "#7db2ff" : "#1f6fd0", tot = cnk(n, s1), u0 = on ? D.ease(D.u(t, s1 === n ? 7.4 : 10.5, s1 === n ? 9 : 12.2)) * (n + 1) : n + 1, w;
          for (i = 0; i <= n; i++) for (j = 0; j <= i; j++) for (q = 0; q < 2; q++){ if (i === n && q) continue; var f0 = cnk(i, j) * (i === n ? (j === s1 ? 1 : 0) : (s1 - j - q >= 0 && s1 - j - q <= n - i - 1 ? cnk(n - i - 1, s1 - j - q) : 0)); if (!f0 || i > u0) continue; var A0 = clou(i, j), B0 = i === n ? [A0[0], z0 + 0.05] : clou(i + 1, j + q), v = Math.min(1, u0 - i); w = tot === 1 ? 1 : Math.pow(f0 / tot, 0.5); ctx.save(); ctx.globalAlpha = tot === 1 ? 0.95 : 0.25 + 0.75 * w; D.line(ctx, [I(A0[0], A0[1], P * 0.9), I(D.lerp(A0[0], B0[0], v), D.lerp(A0[1], B0[1], v), P * 0.9)], cc, (mob ? 1.6 : 2) + (mob ? 2.6 : 3.4) * w); ctx.restore(); } }
        /* billes : réserve, tas, chute */
        var spr = function(x, y, r){ ctx.drawImage(sprite(ctx, r), x - r - 1, y - r - 1, 2 * r + 2, 2 * r + 2); };
        for (j = 0; j <= n; j++){ var nb = Math.round(CN[j] / un), lg = (m + 0.5) * dd, gx = j * dx + (dx - lg) / 2; for (i = 0; i < nb; i++){ var l = Math.floor(i / m); q = I(gx + (i % m + 0.5 + (l % 2 ? 0.5 : 0)) * dd, z0 + 0.03 + l * rh, P * 0.45); spr(q[0], q[1], dd * 0.5 * Y.S * 1.13); } }
        if (on && t < 4.2 && B.length){ var tr = [], b1 = B[0], a1 = D.clamp((t - b1.t) / b1.d, 0, 1) * (n + 2.2) - 1; for (i = 0; i <= Math.min(n, Math.max(0, a1)); i++){ q = clou(i, i ? b1.L[i - 1] : 0); tr.push(I(q[0], q[1] + 0.05, P * 0.5)); } if (a1 >= n) { q = clou(n, b1.j); tr.push(I(q[0], z0 + 0.06, P * 0.5)); } if (tr.length > 1){ ctx.save(); ctx.globalAlpha = 1 - D.u(t, 3.6, 4.2); D.line(ctx, tr, '#f0a04a', 2.6, [2, 5]); ctx.restore(); } }
        for (i = tete; i < B.length; i++){ var b = B[i], ag = (t - b.t) / b.d; if (ag < 0 || ag >= 1) continue; var ta = ag * (n + 2.2), ii = Math.floor(ta), ff = ta - ii, x0, x1, y0, y1, zz, xx; if (ii === 0){ xx = L / 2; zz = D.lerp(hb - 0.02, zp + 0.05, ff * ff); } else if (ii <= n){ x0 = clou(ii - 1, ii > 1 ? b.L[ii - 2] : 0); x1 = clou(ii, b.L[ii - 1]); xx = D.lerp(x0[0], x1[0], ff); zz = D.lerp(x0[1], x1[1], 1.55 * ff * ff - 0.55 * ff) + 0.05; } else { ff = Math.min(1, (ta - n - 1) / 1.2); x0 = clou(n, b.j); xx = x0[0]; zz = D.lerp(x0[1] + 0.05, z0 + 0.03 + Math.floor(CN[b.j] / un / m) * rh, ff * ff); } q = I(xx, zz, P * 0.55); spr(q[0], q[1], i === 0 && on && t < 3.3 ? R0 * 1.9 : on && t < 7 ? R0 * 1.3 : R0); }
        /* devant : séparations, cadre, vitre, entonnoir */
        for (j = 1; j <= n; j++) D.line(ctx, [I(j * dx, z0, P), I(j * dx, zc, P)], dk ? "#b9cfe6" : "#ffffff", 1.4);
        ctx.save(); ctx.globalAlpha = dk ? 0.05 : 0.11; [[0.12, 0.34], [0.38, 0.46]].forEach(function(z){ ctx.beginPath(); [[z[0], hb], [z[1], hb], [z[1] - 0.10, z0], [z[0] - 0.10, z0]].forEach(function(s, i){ var g = I(L * s[0], s[1], P); ctx[i ? "lineTo" : "moveTo"](g[0], g[1]); }); ctx.fillStyle = "#ffffff"; ctx.fill(); }); ctx.restore();
        Y.boite(ctx, -a0, b0, 0, e, P, hb, bois); Y.boite(ctx, a0 - e, b0, hb - 0.02, L / 2 + e - 0.10, P, 0.08, bois); 
        var hp = 0.30, lh = 0.36; for (i = 0; i < 3; i++) for (j = 0; j < 4 + i * 2; j++){ q = I(L / 2 + (j - (3 + i * 2) / 2) * dd * 1.25, hb + 0.05 + i * dd * 1.1, P * 0.5); spr(q[0], q[1], R0); }
        Y.poly(ctx, [[a0 + L / 2 - 0.09, b0 + P, hb - 0.02], [a0 + L / 2 + 0.09, b0 + P, hb - 0.02], [a0 + L / 2 + lh, b0 + P, hb + hp], [a0 + L / 2 - lh, b0 + P, hb + hp]], dk ? "#7fb0e6" : "#bcd9f5", 0.55); D.line(ctx, [I(L / 2 - 0.09, hb - 0.02, P), I(L / 2 - lh, hb + hp, P), I(L / 2 + lh, hb + hp, P), I(L / 2 + 0.09, hb - 0.02, P)], bois[1], 2);
        Y.boite(ctx, a0 + L / 2 + 0.10, b0, hb - 0.02, L / 2 + e - 0.10, P, 0.08, bois);
        G.cases = []; for (j = 0; j <= n; j++){ var g0 = I(j * dx, z0, P), g1 = I((j + 1) * dx, z0, P); G.cases.push([g0[0], g0[1], g1[0], g1[1], (zc - z0) * Y.vz]); }
      });
      /* étiquette de la case choisie, au bout de sa colonne */
      if (s1 >= 0 && (!on || t > (s1 === n ? 9 : t < 14 ? 12.2 : 0))){ var hz = Math.ceil(Math.round(CN[s1] / un) / m) * rh, q1 = I((s1 + 0.5) * dx, chem ? z0 + 0.10 + hz : z0 + hz + 0.02, P), tx = on && s1 === n ? "1 chemin" : chem ? D.fx(cnk(n, s1), 0) + (cnk(n, s1) > 1 ? " chemins" : " chemin") : CN[s1] + " billes"; Q.tag(ctx, D.clamp(q1[0] + (s1 > n / 2 + 0.6 ? -62 : 78), 60, W - 60), q1[1] - (chem ? 30 : 44), [[tx, chem ? (on && s1 === n ? "#c8372d" : BLT) : ORT, mob ? 14.5 : 16]], q1[0], q1[1], W); }
      if (!SFA.studio) orb.conseil(ctx, W - 92, yc - 16, T0);
      if (un > 1) Q.tag(ctx, 92, yc - 18, [["1 bille dessinée = " + D.fx(un, 0), ORT, 13]]);
      /* carte : le tas compté, et ce qu'on attendait */
      Q.carte(ctx, 14, yc, W - 28, H - yc - 12); var ym = on ? D.lerp(5, 82, D.ease(D.u(t, 13.9, 15.2))) : Math.max(12, 1.16 * Math.max(mx, N * Math.max(bin(n, Math.floor((n + 1) * p > n ? n : (n + 1) * p), p), cur.value ? 0.4 / sg : 0))), pas = D.nice(ym / 2.6), yt = [], xt = []; for (i = 0; i * pas <= ym; i++) yt.push([i * pas, D.fx(i * pas, 0)]); for (j = 0; j <= n; j++) xt.push([j, n > 12 && mob && j % 2 ? null : String(j)]);
      var A = G.A = D.plot(ctx, {L: 14 + (ym > 999 ? 58 : 46), R: W - 32, T: yc + 40, B: H - 48, x0: -0.5, x1: n + 0.5, y0: 0, y1: ym, xt: [], yt: yt}), vu = on ? D.u(t, 19.4, 21) : 1;
      xt.forEach(function(z){ if (z[1]) D.T(ctx, z[1], A.X(z[0]), A.B + 10, {s: 12.5, w: z[0] === s1 ? 800 : 600, c: z[0] === s1 ? D.INK : D.MUT}); }); D.T(ctx, "case = nombre de fois à droite", A.R, A.B + 26, {s: 12.5, w: 700, c: D.MUT, a: "right"});
      var lw = (A.X(1) - A.X(0)) * 0.76; for (j = 0; j <= n; j++) if (CN[j]){ D.raw(ctx, function(){ ctx.fillStyle = j === s1 || s1 < 0 ? OR : D.mix(OR, dk ? "#16243a" : "#ffffff", 0.45); D.rr(ctx, A.X(j) - lw / 2, A.Y(CN[j]), lw, A.B - A.Y(CN[j]), Math.min(4, (A.B - A.Y(CN[j])) / 2)); ctx.fill(); }); }
      if (N && vu > 0){ ctx.save(); ctx.globalAlpha = vu; if (cur.value){ var C = []; for (i = 0; i <= 120 * (on ? D.ease(vu) : 1); i++){ var xq = -0.5 + (n + 1) * i / 120; C.push([A.X(xq), A.Y(N * Math.exp(-0.5 * Math.pow((xq - mu) / sg, 2)) / (sg * 2.5066283))]); } D.line(ctx, C, D.INK, 2, [6, 4]); } for (j = 0; j <= n; j++) D.dot(ctx, A.X(j), A.Y(N * bin(n, j, p)), D.GREEN, mob ? 4 : 4.6); ctx.restore(); }
      D.T(ctx, "billes", 28, yc + 19, {s: 14, w: 800, c: ORT, a: "left"}); if (N && vu > 0.5){ var x = W - 30; if (cur.value){ x -= D.T(ctx, mob ? "cloche" : "cloche normale", x, yc + 19, {s: 14, w: 800, c: D.INK, a: "right"}) + 6; D.line(ctx, [[x - 18, yc + 19], [x, yc + 19]], D.INK, 2, [6, 4]); x -= 32; } x -= D.T(ctx, mob ? "attendu" : "attendu (binomiale)", x, yc + 19, {s: 14, w: 800, c: D.GREEN, a: "right"}) + 9; D.dot(ctx, x, yc + 19, D.GREEN, 4.6); }
      else if (!N) D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2, {s: 32, w: 800, c: "#b9c4d2"});
      V.end();
      ro.set(0, D.fx(N, 0)); ro.set(1, N ? D.fx(me, 2) : "?"); ro.set(2, D.nz(mu, 2)); ro.set(3, N > 1 ? D.fx(sq, 2) : "?"); ro.set(4, D.fx(sg, 2));
      nt(s1 >= 0 && chem ? "Case " + s1 + " : C(" + n + ", " + s1 + ") = " + D.fx(cnk(n, s1), 0) + (cnk(n, s1) > 1 ? " chemins" : " chemin") + ", probabilité " + D.fx(cnk(n, s1), 0) + " × " + D.nz(p, 2) + "^" + s1 + " × " + D.nz(1 - p, 2) + "^" + (n - s1) + D.sg(bin(n, s1, p), 4) + D.nz(bin(n, s1, p), 4) + "." : N < 60 ? "Quelques billes ne dessinent rien de net : attends d'en avoir beaucoup." : "La forme du tas suit les points verts (loi binomiale). Clique sur une case pour voir ses chemins."); }
    var SP = {}; function sprite(ctx, r){ var z = ctx.getTransform().a * (V.sc || 1) > 0 ? ctx.getTransform().a : 1, cle = r.toFixed(1) + "/" + z.toFixed(2); if (SP[cle]) return SP[cle]; var v = document.createElement("canvas"), w = Math.ceil((2 * r + 2) * z), x; v.width = v.height = w; x = v.getContext("2d"); x._raw = true; x.scale(w / (2 * r + 2), w / (2 * r + 2)); var o = r + 1; x.beginPath(); x.arc(o, o, r, 0, 6.2832); x.fillStyle = "#b85f0c"; x.fill(); x.beginPath(); x.arc(o - r * 0.10, o - r * 0.12, r * 0.86, 0, 6.2832); x.fillStyle = "#f08c1e"; x.fill(); x.beginPath(); x.arc(o - r * 0.26, o - r * 0.32, r * 0.48, 0, 6.2832); x.fillStyle = "#ffb454"; x.fill(); x.beginPath(); x.arc(o - r * 0.36, o - r * 0.42, r * 0.18, 0, 6.2832); x.fillStyle = "#ffffff"; x.fill(); return (SP[cle] = v); }
    k.draw(rendu); debut();
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } avance(demo.t); } else { TL += dt; if (flux){ acc += dt * rate.value; while (acc >= 1){ acc -= 1; bille(TL - acc / rate.value, FALL, Math.random); } } avance(TL); } rendu(); }).play();
  }
});
})();
/* </v8 um-c11-galton> */

/* 7 ---------------------------------------------------------------- épicycles */
function epiShape(name){
  var pts = [], i, t;
  if (name === "coeur"){ for (i = 0; i < 3000; i++){ t = i / 3000 * TAU; pts.push([16 * Math.pow(Math.sin(t), 3), -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } }
  else if (name === "etoile"){ var v = []; for (i = 0; i < 10; i++){ var a = i / 10 * TAU - PI / 2, r = i % 2 ? 0.42 : 1; v.push([r * Math.cos(a), r * Math.sin(a)]); } v.push(v[0]); for (i = 0; i < 10; i++) for (var s = 0; s < 300; s++) pts.push([v[i][0] + (v[i + 1][0] - v[i][0]) * s / 300, v[i][1] + (v[i + 1][1] - v[i][1]) * s / 300]); }
  else if (name === "rose"){ for (i = 0; i < 3000; i++){ t = i / 3000 * PI; pts.push([Math.cos(3 * t) * Math.cos(t), -Math.cos(3 * t) * Math.sin(t)]); } }
  else if (name === "lemniscate"){ for (i = 0; i < 3000; i++){ t = i / 3000 * TAU; pts.push([Math.cos(t) / (1 + Math.sin(t) * Math.sin(t)), Math.sin(t) * Math.cos(t) / (1 + Math.sin(t) * Math.sin(t))]); } }
  return pts;
}
function epiPrep(pts, N){
  // rééchantillonnage à pas d'arc constant, centrage, normalisation
  var d = [0], i, L = 0; for (i = 1; i < pts.length; i++){ L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(L); }
  var out = [], j = 0; for (i = 0; i < N; i++){ var target = L * i / N; while (j < d.length - 2 && d[j + 1] < target) j++; var u = (target - d[j]) / Math.max(1e-12, d[j + 1] - d[j]); out.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u]); }
  var mx = 0, my = 0; out.forEach(function(p){ mx += p[0]; my += p[1]; }); mx /= N; my /= N;
  var R = 0; out.forEach(function(p){ p[0] -= mx; p[1] -= my; R = Math.max(R, Math.hypot(p[0], p[1])); }); out.forEach(function(p){ p[0] /= R; p[1] /= R; });
  return out;
}
function epiDFT(z){
  var N = z.length, cs = [];
  for (var kk = -N / 2; kk < N / 2; kk++){ var re = 0, im = 0; for (var j = 0; j < N; j++){ var a = -TAU * kk * j / N, co = Math.cos(a), si = Math.sin(a); re += z[j][0] * co - z[j][1] * si; im += z[j][0] * si + z[j][1] * co; } cs.push({k: kk, re: re / N, im: im / N, a: Math.hypot(re, im) / N}); }
  cs.sort(function(a, b){ return b.a - a.a; });
  return cs;
}
/* <v8 um-c11-epicycles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : la chaîne de cercles et son stylo sur fond clair, une loupe sur les petits cercles, et les rayons rangés du plus grand au plus petit, que l'on garde en glissant */
var H = 620, NP = 256, RG = "#c8372d", BL = "#1a5fa8", OR = "#d9791a", CF = {};
/* figure → 256 points (y vers le haut) → cercles rangés par rayon décroissant */
function prepare(pts){ var z = epiPrep(pts, NP); z.forEach(function(p){ p[1] = -p[1]; }); var cs = epiDFT(z), tot = 0; cs.forEach(function(q){ tot += q.a * q.a; }); return {z: z, cs: cs, CC: {}}; }
function figure(n){ return CF[n] || (CF[n] = prepare(epiShape(n))); }
SFA.sim({
  id: "um-c11-epicycles", ch: "c11", tag: "Séries de Fourier",
  titre: "Les épicycles de Fourier : des cercles qui dessinent un cœur",
  resume: "Une chaîne de cercles qui tournent à des vitesses entières trace n'importe quelle courbe fermée. Dessine la tienne !",
  but: "Glisse sur les barres du bas pour garder plus ou moins de cercles : la courbe rouge, tracée par le dernier cercle, se rapproche de la figure en pointillé. Attrape le stylo pour faire tourner la chaîne à la main, ou choisis « À main levée » et dessine ta propre boucle.",
  aRetenir: "Une courbe fermée z(t), vue comme un nombre complexe, se décompose en somme de rotations : z(t) ≈ Σ cₖ·e^{2πikt}, où cₖ est le k-ième coefficient de Fourier (calculé ici par transformée de Fourier discrète sur 256 points). Chaque terme est un cercle de rayon |cₖ| qui tourne à la vitesse k. On garde les plus grands rayons en premier ; l'erreur quadratique restante vaut √(Σ des |cₖ|² omis) (égalité de Parseval). Historique : Fourier (1822) ; l'idée d'épicycles remonte à Ptolémée et à l'astronomie grecque.",
  piege: "Les cercles ne sont pas « choisis pour la forme » : ils sont imposés par la formule. Les angles vifs (pointes de l'étoile) exigent beaucoup de cercles : chaque pointe reste arrondie tant qu'on en garde peu.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, F = figure("coeur"), ph = 0, tr = 0, raw = null, drag = "", run = true;
    var sel = k.select("Figure", [["coeur", "Cœur"], ["etoile", "Étoile à 5 branches"], ["rose", "Rosace à 3 pétales"], ["lemniscate", "Lemniscate de Bernoulli"], ["free", "À main levée (dessine sur la zone)"]], "coeur", function(v){ if (demo.on) K.set(14); demo.stop(); F = v === "free" ? null : figure(v); ph = tr = 0; raw = null; run = true; c.cv.style.touchAction = v === "free" ? "none" : "pan-y"; });
    var K = k.slider("Nombre de cercles", 1, 120, 1, 14, "", function(){ stop(); }), sp = k.seg("Vitesse", [[0.05, "lente"], [0.12, "normale"], [0.3, "rapide"]], 0.12, function(){ stop(); run = true; }), showC = k.toggle("Afficher les cercles", true);
    k.button("▶ / ⏸", function(){ var d = demo.on; stop(); run = d ? false : !run; }, true); k.button("✎ Dessiner ma figure", function(){ if (demo.on) K.set(14); demo.stop(); sel.set("free"); F = null; raw = null; c.cv.style.touchAction = "none"; });
    var demo = D.demo(k, function(){ sel.set("coeur"); F = figure("coeur"); raw = null; c.cv.style.touchAction = "pan-y"; }), ro = k.readouts(["Cercles utilisés", "Rayon du plus grand", "Rayon du dernier cercle", "Erreur quadratique restante"]), nt = D.note(k);
    function stop(){ if (demo.on){ var e = etat(demo.t); sel.set(e.s); F = figure(e.s); ph = e.ph % 1; tr = Math.min(1, e.ph); } demo.stop(); }
    /* ---- démo : [début, figure, cercles, durée d'un tour, cercles déjà là] ---- */
    var SC = [[0, "coeur", 1, 3.1, 1], [5.7, "coeur", 3, 3, 1], [9.4, "coeur", 14, 4.4, 3], [15.2, "etoile", 5, 2.9, 5], [18.7, "etoile", 60, 3.3, 5], [23, "coeur", 14, 4.3, 14]];
    function etat(t){ var s = D.titre(t, SC); return {s: s[1], K: s[2], ph: 0.02 + (t - s[0]) / s[3], k0: s[4], w: D.ease(D.u(t, s[0], s[0] + 0.7))}; }
    function pct(f, n){ var o = 0, i; for (i = n; i < f.cs.length; i++) o += f.cs[i].a * f.cs[i].a; return Math.sqrt(o) * 100; }
    var C0 = figure("coeur"), E0 = figure("etoile"), TI = [[0, "Un cœur avec des cercles ?", ""], [3.3, [["Un seul cercle : "], ["un rond", RG]], ["le stylo est au bout du rayon, il fait un tour"]],
      [6, [["3 cercles : "], ["ça se creuse", RG]], ["chaque cercle est porté par le précédent et tourne à sa vitesse", "chaque cercle est porté par le précédent"]],
      [9.8, [["14 cercles : "], ["un cœur", RG]], ["écart moyen avec la figure : " + D.fx(pct(C0, 14), 2) + " % de son rayon", "écart moyen : " + D.fx(pct(C0, 14), 2) + " %"]],
      [15.4, [["5 cercles : "], ["pointes arrondies", RG]], ["pour une étoile aux pointes nettes, il en faut bien plus", "une pointe nette en demande bien plus"]],
      [19.1, [["60 cercles : "], ["pointes nettes", RG]], ["écart moyen : " + D.fx(pct(E0, 5), 2) + " % avec 5 cercles, " + D.fx(pct(E0, 60), 2) + " % avec 60", "écart : " + D.fx(pct(E0, 5), 2) + " %, puis " + D.fx(pct(E0, 60), 2) + " %"]],
      [23.2, [["Oui : "], ["14 cercles suffisent", RG]], ["toute courbe fermée est une somme de rotations : série de Fourier", "toute boucle est une somme de rotations"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), g = G.g, q = G.q; if (!g) return; var dz = p.y > g.y0 && p.y < g.y1, db = p.y > G.b.T - 14 && p.y < G.b.B + 24 && p.x > G.b.L - 12, pen = q && Math.hypot(p.x - q[0], p.y - q[1]) < 28, m = [(p.x - g.cx) / g.R, (g.cy - p.y) / g.R];
      if (type === "move"){ c.cv.style.cursor = db ? "ew-resize" : dz && sel.value === "free" && !F ? "crosshair" : pen ? "grab" : "default"; return; }
      if (type === "down"){ drag = db ? "b" : sel.value === "free" && !demo.on && dz && !(F && pen) ? "l" : pen ? "p" : ""; if (drag === "b" || drag === "p") stop(); if (drag === "l"){ raw = [m]; F = null; } }
      if (drag === "b" && type !== "up") K.set(D.clamp(Math.floor((p.x - G.b.L) / G.b.p) + 1, 1, G.b.n)); if (drag === "l" && type === "drag") raw.push([D.clamp(m[0], -1.2, 1.4), D.clamp(m[1], -1.2, 1.2)]);
      if (drag === "p" && type === "drag" && F){ var L = courbe(F, Math.min(K.value, 256), 0, 1), b = 1e9, j = 0, n0 = Math.round(ph * 720); L.forEach(function(z, i){ var d = Math.hypot(z[0] - m[0], z[1] - m[1]) + 0.25 * Math.min(Math.abs(i - n0), 720 - Math.abs(i - n0)) / 720; if (d < b){ b = d; j = i; } }); ph = j / 720; tr = Math.max(tr, ph); }
      if (type === "up"){ if (drag === "l" && raw){ if (raw.length > 12){ raw.push(raw[0]); var P = raw.map(function(z){ return [z[0], -z[1]]; }); F = prepare(P); ph = tr = 0; run = true; } raw = null; } drag = ""; } });
    /* somme des n premiers cercles ; ceux à partir de n0 sont multipliés par w (ils grandissent à leur arrivée) */
    function somme(f, n, n0, w, t){ var x = 0, y = 0, i, q, a, u, co, si; for (i = 0; i < n; i++){ q = f.cs[i]; a = 6.283185307 * q.k * t; u = i < n0 ? 1 : w; co = Math.cos(a); si = Math.sin(a); x += u * (q.re * co - q.im * si); y += u * (q.re * si + q.im * co); } return [x, y]; }
    function courbe(f, n, n0, w){ var cl = n + "|", L, i; if (w >= 1 && f.CC[cl]) return f.CC[cl]; L = []; var m = w < 1 ? 240 : 720; for (i = 0; i <= m; i++) L.push(somme(f, n, n0, w, i / m)); if (w >= 1){ if (Object.keys(f.CC).length > 24) f.CC = {}; f.CC[cl] = L; } return L; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), E = on ? etat(t) : null, f = on ? figure(E.s) : F, n = on ? E.K : Math.min(+K.value, 256), n0 = on ? E.k0 : 256, w = on ? E.w : 1, p = on ? E.ph % 1 : ph, tt = on ? Math.min(1, E.ph) : tr, er = f ? pct(f, n) : 0;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (!f) D.head(ctx, W, "Dessine une boucle", "d'un seul trait : les cercles la redessineront"); else D.head(ctx, W, [[n + " cercle" + (n > 1 ? "s" : "") + " : "], ["écart " + D.fx(er, 2) + " %", RG]], ["écart quadratique moyen entre la courbe rouge et la figure, en % de son rayon", "en % du rayon de la figure"]);
      /* zone de dessin */
      var y0 = 92, y1 = 442, lr = mob ? 44 : W < 540 ? 62 : 84, lx = mob ? W - 62 : W - lr - 24, ly = mob ? y1 - 52 : y0 + lr + 26, R = 128, cx = mob ? W / 2 : (lx - lr + 24) / 2, cy = mob ? y0 + 134 : (y0 + y1) / 2; if (f){ if (!f.b){ var a0 = f.cs[0].a, c0 = [f.cs[0].k === 0 ? 0 : a0]; f.b = [-c0[0], c0[0], -c0[0], c0[0]]; f.z.forEach(function(z){ f.b = [Math.min(f.b[0], z[0]), Math.max(f.b[1], z[0]), Math.min(f.b[2], z[1]), Math.max(f.b[3], z[1])]; }); } var bw = mob ? W - 52 : lx - lr - 40, bh = mob ? 246 : y1 - y0 - 44; R = Math.min(bw / (f.b[1] - f.b[0]), bh / (f.b[3] - f.b[2])); cx = (mob ? W / 2 : 26 + bw / 2) - R * (f.b[0] + f.b[1]) / 2; cy = (mob ? y0 + 16 + bh / 2 : (y0 + y1) / 2) + R * (f.b[2] + f.b[3]) / 2; } G.g = {y0: y0, y1: y1, R: R, cx: cx, cy: cy}; D.card(ctx, 10, y0, W - 20, y1 - y0); var X = function(z){ return cx + z * R; }, Y = function(z){ return cy - z * R; }, P2 = function(L){ return L.map(function(z){ return [X(z[0]), Y(z[1])]; }); }, cB = D.nt(ctx, BL), cO = D.nt(ctx, OR), cR = D.nt(ctx, RG), ik = D.nt(ctx, D.INK), mu = D.nt(ctx, D.MUT);
      G.q = null; D.raw(ctx, function(){
        if (raw){ D.line(ctx, P2(raw), cR, 4); if (raw.length > 6) D.line(ctx, P2([raw[raw.length - 1], raw[0]]), cR, 1.4, [4, 5]); }
        if (!f){ if (!raw){ ctx.save(); ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(19,35,58,.22)"; ctx.lineWidth = 2; ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "trace ici, sans lever le doigt", cx, cy, {s: 15, w: 700, c: mu}); } return; }
        var Z = f.z.concat([f.z[0]]); D.line(ctx, P2(Z), dk ? "rgba(200,215,240,.55)" : "rgba(19,35,58,.42)", 1.8, [3, 5]); var L = courbe(f, n, n0, w); D.line(ctx, P2(L), D.rgba(RG, dk ? 0.34 : 0.20), 5); var m = L.length - 1, a = L.slice(0, Math.floor(tt * m) + 1); if (tt < 1) a.push(somme(f, n, n0, w, tt)); if (a.length > 1) D.line(ctx, P2(a), cR, 4.4);
        /* chaîne : bleu = sens trigonométrique, orange = sens horaire */
        function chaine(fx, fy, z0, gros){ var x = 0, y = 0, i, q, an, u, dx, dy, r; for (i = 0; i < n; i++){ q = f.cs[i]; an = 6.283185307 * q.k * p; u = i < n0 ? 1 : w; var co = Math.cos(an), si = Math.sin(an); dx = u * (q.re * co - q.im * si); dy = u * (q.re * si + q.im * co); r = q.a * u * R * z0; if (r > 0.5){ var col = q.k >= 0 ? cB : cO; ctx.beginPath(); ctx.arc(fx(x), fy(y), r, 0, 6.2832); ctx.fillStyle = D.rgba(q.k >= 0 ? BL : OR, dk ? 0.10 : 0.055); ctx.fill(); ctx.strokeStyle = col; ctx.globalAlpha = r > 12 ? 0.85 : 0.65; ctx.lineWidth = gros && r > 8 ? 1.7 : 1.1; ctx.stroke(); ctx.globalAlpha = 1; D.line(ctx, [[fx(x), fy(y)], [fx(x + dx), fy(y + dy)]], ik, r > 20 ? 2.2 : 1.3); if (r > 5) D.disc(ctx, fx(x), fy(y), r > 20 ? 3.4 : 2.1, ik); } x += dx; y += dy; } return [x, y]; }
        var s = somme(f, n, n0, w, p); if (showC.value){ ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); ctx.clip(); chaine(X, Y, 1, true); ctx.restore(); } var px = X(s[0]), py = Y(s[1]); G.q = [px, py];
        /* loupe sur le stylo */
        if (showC.value && n > 2){ var z = mob ? 4 : 5, al = on ? (E.k0 < 3 ? w : 1) : 1; ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = dk ? "rgba(150,180,230,.5)" : "rgba(19,35,58,.28)"; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(px, py, lr / z, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); var da = Math.atan2(ly - py, lx - px), de = Math.hypot(lx - px, ly - py); if (de > lr + lr / z){ ctx.beginPath(); ctx.moveTo(px + Math.cos(da) * lr / z, py + Math.sin(da) * lr / z); ctx.lineTo(lx - Math.cos(da) * lr, ly - Math.sin(da) * lr); ctx.stroke(); }
          ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.fillStyle = dk ? "#0f1b30" : "#fbfcfe"; ctx.fill(); ctx.save(); ctx.clip(); var fx = function(v){ return lx + (v - s[0]) * R * z; }, fy = function(v){ return ly - (v - s[1]) * R * z; }; D.line(ctx, Z.map(function(q){ return [fx(q[0]), fy(q[1])]; }), dk ? "rgba(200,215,240,.5)" : "rgba(19,35,58,.35)", 1.6, [3, 5]); D.line(ctx, a.map(function(q){ return [fx(q[0]), fy(q[1])]; }), cR, 5); chaine(fx, fy, z, false); ctx.restore(); D.disc(ctx, lx, ly, 5, cR); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.strokeStyle = dk ? "#8fa5c4" : "#5f6b7a"; ctx.lineWidth = 2.4; ctx.stroke(); D.T(ctx, "× " + z, lx + (mob ? -lr - 15 : 0), ly + (mob ? lr - 10 : lr + 15), {s: 14, w: 800, c: mu}); ctx.restore(); }
        /* stylo */
        D.disc(ctx, px, py, 8.5, dk ? "#0f1b30" : "#ffffff"); D.disc(ctx, px, py, 6, cR); if (!on) D.appel(ctx, px, py, 10, cR, T0);
        /* légende des sens de rotation */
        if (showC.value){ var yl = mob ? y1 - 18 : y1 - 44, xl = mob ? 24 : W < 540 ? W - 126 : W - 190; [[cB, "sens trigonométrique"], [cO, "sens horaire"]].forEach(function(q, i){ var yy = mob ? yl - (1 - i) * 20 : yl + i * 22; ctx.strokeStyle = q[0]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xl + 6, yy, 5.5, 0, 6.2832); ctx.stroke(); D.T(ctx, W < 540 && !i ? "sens trigo" : q[1], xl + 18, yy, {s: mob ? 13 : 14, w: 700, c: q[0], a: "left"}); }); } });
      /* rayons des cercles, du plus grand au plus petit (échelle logarithmique) ; les cercles gardés sont pleins */
      var by = y1 + 10, hc = H - by - 10; D.card(ctx, 10, by, W - 20, hc); var nb = mob ? 20 : 30, B = G.b = {L: 62, R: W - 24, T: by + 36, B: by + hc - 24, n: nb}; B.p = (B.R - B.L) / nb; var YB = function(v){ return B.B - D.clamp((Math.log10(Math.max(v, 1e-9)) + 4) / 4, 0, 1) * (B.B - B.T); };
      D.T(ctx, mob ? "rayon des cercles gardés" : "rayon de chaque cercle, du plus grand au plus petit", B.L - 36, by + 17, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, n + (n > 1 ? " cercles" : " cercle"), W - 24, by + 17, {s: 15, w: 800, c: D.INK, a: "right"});
      [[1, "1"], [0.1, "0,1"], [0.01, "0,01"], [0.001, "0,001"]].forEach(function(q){ D.raw(ctx, function(){ D.line(ctx, [[B.L, YB(q[0])], [B.R, YB(q[0])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); }); D.T(ctx, q[1], B.L - 7, YB(q[0]), {s: 12.2, w: 600, c: D.MUT, a: "right"}); });
      if (f) D.raw(ctx, function(){ for (var i = 0; i < nb; i++){ var q = f.cs[i], x = B.L + i * B.p + 1.5, yy = YB(q.a), garde = i < n, u = garde && i >= n0 ? w : 1; D.rr(ctx, x, yy, B.p - 3, Math.max(1, B.B - yy), 2.5); ctx.fillStyle = dk ? "rgba(150,180,230,.16)" : "#dfe5ed"; ctx.fill(); if (garde){ ctx.globalAlpha = u; ctx.fillStyle = q.k >= 0 ? cB : cO; ctx.fill(); ctx.globalAlpha = 1; } } });
      if (f){ var lb = f.cs.slice(0, nb).map(function(q){ return D.fx(q.k, 0); }), pa = Math.ceil((Math.max.apply(null, lb.map(function(z){ return D.tw(ctx, z, 12.2, 700); })) + 4) / B.p); lb.forEach(function(z, i){ if (i % pa === 0) D.T(ctx, z, B.L + (i + 0.5) * B.p, B.B + 11, {s: 12.2, w: 700, c: i < n ? D.INK : D.MUT}); }); } D.T(ctx, "k", B.L - 9, B.B + 11, {s: 13, w: 800, c: D.MUT, a: "right"});
      if (n <= nb){ var xg = B.L + n * B.p; D.line(ctx, [[xg, B.T - 4], [xg, B.B]], D.INK, 1.6, [4, 3]); if (!on) D.appel(ctx, xg, B.T - 4, 7, BL, T0); D.dot(ctx, xg, B.T - 4, D.INK, 5); }
      V.end();
      ro.set(0, D.fx(n, 0)); ro.set(1, f ? D.fx(f.cs[0].a, 3) : "?"); ro.set(2, f ? D.fx(f.cs[n - 1].a, 4) : "?"); ro.set(3, f ? D.fx(er, 2) + " % du rayon" : "?");
      nt("Le nombre k sous chaque barre est la vitesse du cercle : k tours pendant que le stylo fait une fois le tour de la figure. Un k négatif tourne dans l'autre sens.", ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; var e = etat(demo.t); K.set(e.K); if (sel.value !== e.s) sel.set(e.s); } else if (run && F && !drag){ ph += dt * sp.value; if (tr < 1) tr = Math.min(1, Math.max(tr, ph)); if (ph >= 1) ph -= 1; } render(); }).play();
  }
});
})();
/* </v8 um-c11-epicycles> */

/* 8 ---------------------------------------------------------------- logistique */
function logiSim(r, x0, n){ var a = [x0]; for (var i = 0; i < n; i++) a.push(r * a[i] * (1 - a[i])); return a; }
function logiRegime(r){
  var x = 0.3, i; for (i = 0; i < 4000; i++) x = r * x * (1 - x);
  var x0 = x; for (var p = 1; p <= 64; p++){ x = r * x * (1 - x); if (Math.abs(x - x0) < 1e-7) return p; }
  return 0;
}
/* <v8 um-c11-logistique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'équation, sa toile d'araignée, la suite sur le même axe vertical, et dessous le diagramme de bifurcation qui se dévoile avec r */
var M = D.M, H = 620, LM = {};
/* régime pour r : période p (0 si aucune), valeurs du cycle, exposant de Lyapunov */
function regime(r){ var c = r.toFixed(4); if (LM[c]) return LM[c]; var x = 0.3, i, p = 0, L = [], ly = 0, y, n = 20000; for (i = 0; i < n; i++) x = r * x * (1 - x); y = x; if (r <= 3) p = 1; else if (r <= 1 + Math.sqrt(6)) p = 2; else for (i = 1; i <= 64 && !p; i++){ y = r * y * (1 - y); if (Math.abs(y - x) < 1e-6) p = i; }
  if (p === 1) L = [1 - 1 / r]; else if (p === 2) L = [-1, 1].map(function(s){ return (r + 1 + s * Math.sqrt((r - 3) * (r + 1))) / (2 * r); }); else if (p) for (i = 0, y = x; i < p; i++){ L.push(y); y = r * y * (1 - y); } for (i = 0; i < 60000; i++){ x = r * x * (1 - x); ly += Math.log(Math.abs(r * (1 - 2 * x)) + 1e-300); } L.sort(function(a, b){ return a - b; }); return (LM[c] = {p: p, L: L, ly: ly / 60000}); }
SFA.sim({
  id: "um-c11-logistique", ch: "c11", tag: "Chaos",
  titre: "L'application logistique : de l'ordre au chaos",
  resume: "xₙ₊₁ = r·xₙ(1−xₙ) : une formule d'une ligne qui produit un point fixe, des cycles de plus en plus longs, puis le chaos.",
  but: "Glisse la ligne verte sur le diagramme pour changer r, ou le point bleu sur l'axe de la toile pour changer le départ : regarde la toile d'araignée, la suite et la sensibilité aux conditions initiales.",
  aRetenir: "Pour 1 < r ≤ 3 la suite converge vers le point fixe 1 − 1/r. Au-delà de r = 3 il est instable et un cycle de période 2 apparaît, puis période 4 (r ≈ 3,449), 8 (3,544)… de plus en plus vite : le rapport des écarts tend vers la constante de Feigenbaum δ ≈ 4,669. Au-delà de r∞ ≈ 3,5699 le comportement est le plus souvent chaotique (exposant de Lyapunov > 0), avec des fenêtres de stabilité (période 3 vers r ≈ 3,83). Histoire : modèle de population de Verhulst (1838) ; Robert May l'étudie dans Nature en 1976 ; Feigenbaum découvre l'universalité en 1975-78.",
  piege: "Chaos ne veut pas dire « au hasard » : la règle est parfaitement déterministe. Mais deux départs très proches s'écartent exponentiellement, donc la prédiction à long terme est impossible.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.7, T0 = 0, G = {}, drag = null, bif = null, cle = "", na = 0, v = {r: 2.8, n: 0, two: false, vu: 2.8, sta: 1}, NX = 30;
    var r = k.slider("Paramètre r", 2.4, 4, 0.001, 3.2, "", stop), x0 = k.slider("Départ x₀", 0.02, 0.98, 0.01, 0.2, "", stop), nst = k.slider("Itérations tracées", 0, 80, 1, 25, "", stop), two = k.toggle("Comparer avec x₀ + 0,0001 (sensibilité)", true, function(){ stop(); });
    k.button("Animer la toile", function(){ stop(); na = 0; }, true);
    [["2,8 point fixe", 2.8], ["3,2 cycle 2", 3.2], ["3,5 cycle 4", 3.5], ["3,5699 limite", 3.5699], ["3,7 chaos", 3.7], ["3,83 période 3", 3.83], ["4 plein chaos", 4]].forEach(function(p){ k.button(p[0], function(){ stop(); r.set(p[1]); RR = p[1]; na = 0; }); });
    var RR = null, demo = D.demo(k, function(){ x0.set(0.2); drive(0); }), ro = k.readouts(["r", "Régime", "Point fixe 1 − 1/r", "Exposant de Lyapunov"]), nt = D.note(k);
    function stop(){ if (demo.on){ r.set(Math.round(v.r * 1000) / 1000); demo.stop(); } RR = null; na = +nst.value; }
    /* démo : r suit le temps ; à chaque palier la suite repart de zéro. Un palier commence à l'instant de son titre : [r, début, durée du glissement de r, fin du tracé, nombre de pas] */
    var T2 = 3.2, T3 = 7, T4 = 11.2, T5 = 15.3, T6 = 19.4, T7 = 24, PA = [[2.8, 0, 0.01, 3.8, 25], [3.2, T3, 0.6, 9.8, 25], [3.5, T4, 0.6, 14, 25], [3.9, T5, 0.6, 18.1, 30], [3.9, T6, 0.2, 22.1, 30]];
    function drive(t){ var i = 0, j; for (j = 0; j < PA.length; j++) if (t >= PA[j][1]) i = j; var a = PA[i], b = PA[Math.max(0, i - 1)], g = a[1] + a[2]; v.r = D.lerp(b[0], a[0], D.ease(D.u(t, a[1], g))); v.n = Math.floor(D.u(t, g, a[3]) * a[4] + 1e-6); v.two = i === 4; v.sta = !i || t >= g ? 1 : 0; v.vu = t < T7 ? v.r : D.lerp(3.9, 4, D.u(t, T7, T7 + 0.4)); r.set(Math.round(v.r * 1000) / 1000); }
    var TI = [[0, "Peut-on prévoir la suite ?", ""],
      [T2, [["Croissance faible", "VE"], [" : ça "], ["se stabilise", "RO"]], "la suite se pose sur 0,643"],
      [T3, [["Croissance plus forte", "VE"], [" : "], ["2 valeurs", "RO"]], "0,513, puis 0,799, sans fin", 1.3],
      [T4, [["Encore plus forte", "VE"], [" : "], ["4 valeurs", "RO"]], "le nombre de valeurs a doublé", 1.3],
      [T5, [["Très forte", "VE"], [" : "], ["plus aucun ordre", "RO"]], "la suite ne se répète jamais", 1.5],
      [T6, [["0,0001 d'écart", "OR"], [" : "], ["tout change", "RO"]], "0,2 et 0,2001 se séparent au pas 16", 1.65],
      [T7, [["Pas toujours : "], ["c'est le chaos", "RO"]], ["dès *r* ≈ 3,57 : règle exacte, avenir imprévisible", "règle exacte, avenir imprévisible"]]];
    /* titre en deux temps : la cause dès que r bouge, le résultat (dernier morceau et phrase) quand la suite le montre ; même corps avant et après */
    function titre(ctx, W, P, petit, a, b){ if (typeof P === "string") P = [[P]]; var s = W < 420 ? 25 : 29, x = 20; function tw(){ return P.reduce(function(z, p){ return z + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5; P.forEach(function(p, i){ ctx.save(); ctx.globalAlpha *= i && i === P.length - 1 ? Math.min(a, b) : a; x += M.T(ctx, p[0], x, 34, {s: s, st: "b", c: p[1]}); ctx.restore(); }); if (petit){ ctx.save(); ctx.globalAlpha *= Math.min(a, b); M.T(ctx, petit, 20, 62, {s: W < 420 ? 16 : 17.5, st: "i", c: "GR", mx: W - 40}); ctx.restore(); } }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, B = G.B; if (!A) return; var s = p.y > B.T - 14 && p.y < B.B + 30 && p.x > B.L - 14 && p.x < B.R + 14 ? "r" : Math.abs(p.y - A.B) < 20 && p.x > A.L - 8 && p.x < A.R + 8 ? "x" : null; if (type === "move"){ c.cv.style.cursor = s ? "ew-resize" : "default"; return; } if (type === "down") drag = s; if (drag && (type === "down" || type === "drag")){ stop(); if (drag === "r") r.set(D.clamp(Math.round(B.ix(p.x) * 1000) / 1000, 2.4, 4)); else x0.set(D.clamp(Math.round(A.ix(p.x) * 100) / 100, 0.02, 0.98)); } if (type === "up") drag = null; });
    function image(ctx, w, h){ var z = ctx.getTransform().a || 1, W = Math.round(w * z), h2 = Math.round(h * z), dk = D.dk(ctx), q = W + "x" + h2 + dk; if (q === cle) return bif; cle = q; bif = document.createElement("canvas"); bif.width = W; bif.height = h2; var b = bif.getContext("2d"), im = b.createImageData(W, h2), cn = new Float32Array(W * h2), i, j, x, rr, y, C = dk ? [150, 196, 255] : [31, 95, 191]; for (i = 0; i < W; i++){ rr = 2.4 + 1.6 * i / (W - 1); x = 0.31; for (j = 0; j < 500; j++) x = rr * x * (1 - x); for (j = 0; j < 340; j++){ x = rr * x * (1 - x); y = Math.floor((1 - x) * (h2 - 1)); cn[y * W + i]++; } } for (i = 0; i < W * h2; i++) if (cn[i]){ im.data[i * 4] = C[0]; im.data[i * 4 + 1] = C[1]; im.data[i * 4 + 2] = C[2]; im.data[i * 4 + 3] = 255 * Math.min(1, 0.30 + cn[i] / 5); } b.putImageData(im, 0, 0); return bif; }
    function nr(z){ return Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 ? D.nz(z, 2) : D.nz(z, 4); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), rr = on ? v.r : RR || +r.value, n = on ? v.n : Math.min(Math.floor(na), +nst.value), s0 = +x0.value, q = regime(rr), dx = on ? v.two : two.value, i, sta = on ? v.sta : 1, sur = !on || (sta && n >= 8);
      M.page(ctx, W, H); NX = on ? 30 : nst.value <= 30 ? 30 : nst.value <= 50 ? 50 : 80;
      var X = [s0], Z = [s0 + 1e-4]; for (i = 0; i < NX; i++){ X.push(rr * X[i] * (1 - X[i])); Z.push(rr * Z[i] * (1 - Z[i])); }
      if (on) titre(ctx, W, h[1], [].concat(h[2])[W < 500 ? [].concat(h[2]).length - 1 : 0], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.25), h[3] ? D.u(t, h[0] + h[3], h[0] + h[3] + 0.25) : 1); else if (q.p === 1) M.head(ctx, W, [["*r* = " + nr(rr), "VE"], [" : elle "], ["se stabilise", "RO"]], "sur le point fixe 1 − 1/*r*" + D.sg(q.L[0], 3) + D.nz(q.L[0], 3)); else if (q.p) M.head(ctx, W, [["*r* = " + nr(rr), "VE"], [" : "], [q.p + " valeurs", "RO"], [" à tour de rôle"]], q.p <= 4 ? "environ " + q.L.map(function(z){ return D.fx(z, 3); }).join(" ; ") : "un cycle de période " + q.p); else M.head(ctx, W, [["*r* = " + nr(rr), "VE"], [" : "], [q.ly > 0.01 ? "chaos" : "au bord du chaos", "RO"]], q.ly > 0.01 ? "aucune valeur ne se répète, et le moindre écart grandit" : "la période a doublé une infinité de fois");
      M.eq(ctx, [["*x*_{*n*+1}", "BL"], [" = ", "EN"], [on ? D.fx(rr, 1) : nr(Math.round(rr * 1e4) / 1e4), "VE"], [" *x*_{*n*}", "BL"], [" (1 − ", "EN"], ["*x*_{*n*}", "BL"], [")", "EN"]], W / 2, 108, {s: mob ? 33 : 38, mx: W - 30});
      var gap = mob ? 54 : 64, L0 = mob ? 43 : 46, w = (W - L0 - gap - (mob ? 24 : 30)) / 2, T = 164, B = mob ? 346 : 356, al = function(a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } };
      /* toile d'araignée */
      var A = G.A = M.axes(ctx, {L: L0, R: L0 + w, T: T, B: B, x0: 0, x1: 1, y0: 0, y1: 1, xt: [[0.5, "0,5"], [1, "1"]], yt: [[0, "0"], [0.5, "0,5"], [1, "1"]], nx: "", ny: "*x*_{*n*+1}"}); M.T(ctx, "*x*_{*n*}", A.R + 10, A.B + 15, {s: 17});
      M.line(ctx, [[A.X(0), A.Y(0)], [A.X(1), A.Y(1)]], "CL", 1.6); M.courbe(ctx, function(x){ return rr * x * (1 - x); }, A, 0, 1, "EN", 2.6);
      if (sta){ var P = [[A.X(X[0]), A.Y(0)]]; for (i = 0; i < n; i++){ P.push([A.X(X[i]), A.Y(X[i + 1])]); P.push([A.X(X[i + 1]), A.Y(X[i + 1])]); } for (i = 1; i < P.length; i++) al(D.clamp(1 - (P.length - 1 - i) / 34, n > 30 ? 0.28 : 0.22, 1), function(){ M.line(ctx, [P[i - 1], P[i]], "BL", 1.7); }); }
      if (q.p === 1 && sur) M.pt(ctx, A.X(q.L[0]), A.Y(q.L[0]), "RO", 5.5);
      /* la suite, même axe vertical */
      var nd = -1; if (dx && sta) for (i = 0; i <= NX && nd < 0; i++) if (Math.abs(X[i] - Z[i]) > 0.1) nd = i;
      var C = M.axes(ctx, {L: L0 + w + gap, R: L0 + 2 * w + gap, T: T, B: B, x0: 0, x1: NX, y0: 0, y1: 1, xt: [[NX / 2, nd > 0 && nd <= n && Math.abs(nd - NX / 2) < NX * 0.3 ? null : String(NX / 2)], [NX, nd > 0 && nd <= n && NX - nd < NX * 0.3 ? null : String(NX)]], yt: [[0, null], [1, null]], nx: "", ny: "*x*_{*n*}"}); M.T(ctx, "*n*", C.R + 10, C.B - 13, {s: 17, a: "right"});
      if (q.p && q.p <= 4 && sur){ var yp = 1e9; q.L.slice().reverse().map(function(z){ return z; }).sort(function(a, b){ return b - a; }).forEach(function(z, j, LL){ var y = C.Y(z); M.line(ctx, [[C.L, y], [C.R, y]], "RO", 1.1, [4, 4]); var yt = j === 0 ? y - (LL.length > 2 ? 6 : 0) : Math.max(y, yp + 15); yp = yt; M.T(ctx, D.fx(z, 3), C.L - 7, yt, {s: mob ? 13.5 : 15, c: "RO", a: "right"}); }); }
      if (sta){ var suite = function(U, col, lw){ var K = []; for (i = 0; i <= Math.min(n, NX); i++) K.push([C.X(i), C.Y(U[i])]); if (K.length > 1) al(0.75, function(){ M.line(ctx, K, col, lw); }); K.forEach(function(p){ M.pt(ctx, p[0], p[1], col, mob || NX > 30 ? 1.9 : 2.6); }); }; if (dx) suite(Z, "OR", 1.7); suite(X, "BL", 1.9); }
      /* point courant : il rejoue le trajet en continu sur les deux dessins */
      var m = on ? n : n ? Math.floor((T0 * 7) % (n + 1)) : 0; if (sta){ if (!on || n){ var yl = C.Y(X[m]), xe = C.L - 7 - (mob ? 36 : 42); M.line(ctx, [[A.X(X[m]), yl], [xe, yl]], "BL", 1, [2, 4]); M.line(ctx, [[C.L, yl], [C.X(Math.min(m, NX)), yl]], "BL", 1, [2, 4]); } M.pt(ctx, A.X(X[m]), A.Y(m ? X[m] : 0), "BL", 5); M.pt(ctx, C.X(Math.min(m, NX)), C.Y(X[m]), "BL", 5); }
      if (!on) M.poi(ctx, A.X(s0), A.Y(0), "BL", 7, T0);
      /* écart entre les deux départs */
      if (dx && sta){ if (nd > 0 && nd <= n){ M.line(ctx, [[C.X(nd), C.T], [C.X(nd), C.B]], "OR", 1.2, [4, 4]); M.T(ctx, "*n* = " + nd, C.X(nd), C.B + 16, {s: 14, c: "OR", a: "center", fond: 1}); } }
      /* diagramme de bifurcation : toutes les valeurs finales, r en abscisse */
      var F = G.B = M.axes(ctx, {L: L0, R: W - (mob ? 24 : 30), T: mob ? 412 : 420, B: 558, x0: 2.4, x1: 4, y0: 0, y1: 1, xt: [[2.5, "2,5"], [3, "3"], [3.5, "3,5"], [4, "4"]], yt: [[0, "0"], [1, "1"]], nx: "", ny: null}), vu = on ? v.vu : 4; M.T(ctx, "*r*", F.R + 11, F.B - (rr > 3.9 && !on ? 30 : 13), {s: 18, c: "VE", a: "right"}); M.T(ctx, mob ? "valeurs finales de la suite" : "valeurs finales de la suite, pour chaque *r*", F.L + 12, F.T - 13, {s: 15, st: "i", c: "GR"});
      D.raw(ctx, function(){ var im = image(ctx, F.R - F.L, F.B - F.T), xr = F.X(vu); ctx.save(); ctx.beginPath(); ctx.rect(F.L, F.T - 1, xr - F.L, F.B - F.T + 2); ctx.clip(); ctx.drawImage(im, F.L, F.T, F.R - F.L, F.B - F.T); ctx.restore(); });
      var xr = F.X(rr); M.line(ctx, [[xr, F.T + 2], [xr, F.B]], "VE", 2); if (q.p && q.p <= 8 && sur) q.L.forEach(function(z){ M.pt(ctx, xr, F.Y(z), "RO", 3.6); }); if (on) M.pt(ctx, xr, F.B, "VE", 6); else M.poi(ctx, xr, F.B, "VE", 8, T0);
      M.leg(ctx, W, H - 22, [["*r* : croissance", "VE"], [W > 560 ? "*x*_{*n*} : population (1 = maximum)" : "*x*_{*n*} : population", "BL"]].concat(dx ? [[mob ? "+ 0,0001" : "départ + 0,0001", "OR"]] : []), mob ? 14 : 15.5); V.end();
      ro.set(0, D.fx(rr, on ? 2 : rr === 3.5699 ? 4 : 3)); ro.set(1, !sur ? "?" : q.p === 1 ? "point fixe" : q.p ? "cycle de période " + q.p : q.ly > 0.01 ? "chaos" : "limite du chaos"); ro.set(2, D.fx(1 - 1 / rr, 4) + (rr > 3 ? " (instable)" : "")); ro.set(3, !sur ? "?" : D.fx(q.ly, 2) + (q.ly > 0.005 ? " > 0" : ""));
      nt(!sur ? "On part de x₀ = 0,2 et on applique la formule encore et encore." : q.p === 1 ? "Ordre : toutes les suites finissent sur le point où la courbe coupe la droite x = y." : q.p ? "Ordre : la suite finit par répéter " + q.p + " valeurs, toujours les mêmes." : q.ly > 0.01 ? "Chaos : la règle est exacte, mais un écart minuscule au départ grandit en moyenne à chaque pas." : "Ici les doublements de période s'accumulent : le chaos commence juste après."); }
    k.draw(rendu); drive(0); na = 25;
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else na = Math.min(+nst.value, na + dt * 9); rendu(); }).play();
  }
});
})();
/* </v8 um-c11-logistique> */

/* 9 ---------------------------------------------------------------- Collatz */
function collatz(n){ var a = [n], g = 0; while (n !== 1 && g < 5000){ n = n % 2 ? 3 * n + 1 : n / 2; a.push(n); g++; } return a; }
var CZ = null;
function czTable(N){ if (CZ && CZ.length > N) return CZ; var memo = new Int32Array(N + 1); memo[1] = 0; CZ = memo;
  for (var m = 2; m <= N; m++){ var n = m, s = 0; while (n >= m){ n = n % 2 ? 3 * n + 1 : n / 2; s++; } memo[m] = s + memo[n]; }
  return memo; }
/* <v8 um-c11-collatz> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la règle en deux lignes, le nombre qui saute d'une ligne à l'autre, sa courbe qui se trace, et le nombre d'étapes de tous les départs jusqu'à N */
var M = D.M, H = 620, FN = function(v){ return D.fx(v, 0); };
SFA.sim({
  id: "um-c11-collatz", ch: "c11", tag: "Suites · problème ouvert",
  titre: "La conjecture de Collatz : la suite des grêlons",
  resume: "Si n est pair, divise par 2 ; s'il est impair, prends 3n + 1. Atteint-on toujours 1 ? Personne ne sait le démontrer.",
  but: "Choisis un entier de départ et suis-le : il monte (orange, × 3 + 1) ou descend (bleu, ÷ 2). Glisse le doigt sur la courbe pour lire chaque étape, et touche le nuage du bas pour choisir un autre départ : il donne le nombre d'étapes de tous les entiers jusqu'à N.",
  aRetenir: "La suite de Collatz de 27 monte jusqu'à 9232 avant de retomber à 1 en 111 étapes. On l'a vérifiée par ordinateur pour tous les entiers jusqu'à 2⁷¹, soit environ 2,36·10²¹, sans contre-exemple, mais personne ne sait prouver qu'elle atteint 1 pour tout n. Le motif en nuage des temps de vol ressemble à un hasard organisé. Proposée par Lothar Collatz en 1937 ; Paul Erdős aurait dit « les mathématiques ne sont pas encore prêtes pour de tels problèmes ».",
  piege: "Vérifier un milliard de cas ne démontre rien : une conjecture reste une conjecture tant qu'elle n'est pas prouvée pour tous les entiers.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29.8, T0 = 0, G = {}, drag = "", wake = 5, pas = 0, joue = false, CZS = {}, nu = {};
    var inp = k.input("Départ n (entier de 1 à 3·10⁸)", 27, function(){ choix(); }, "number"); inp.el.addEventListener("focus", function(){ if (demo.on) fixe(); }); var logy = k.toggle("Échelle logarithmique en ordonnée", false), NN = k.slider("Nuage des temps de vol : entiers jusqu'à N", 200, 30000, 100, 5000, "", function(){ fixe(); });
    [27, 97, 871, 6171, 77031, 837799].forEach(function(v){ k.button(FN(v), function(){ inp.set(v); choix(); }); });
    var demo = D.demo(k, function(){ NN.set(5000); joue = false; }), ro = k.readouts(["Étapes jusqu'à 1", "Altitude maximale", "Étapes en 3n + 1", "Plus long vol jusqu'à N"]), nt = D.note(k);
    function nval(){ var v = Math.floor(parseFloat(inp.value)); if (!(v >= 1)) v = 1; return Math.min(v, 3e8); }
    function suite(n){ if (!CZS[n]){ var a = collatz(n), m = 0, o = 0; a.forEach(function(v, i){ if (v > a[m]) m = i; if (v % 2 && i < a.length - 1) o++; }); CZS = {7: CZS[7], 27: CZS[27], 3711: CZS[3711]}; CZS[n] = {a: a, m: m, mx: a[m], o: o, e: a.length - 1}; } return CZS[n]; }
    function choix(){ demo.stop(); pas = 0; joue = true; wake = 2; } function fixe(){ if (demo.on){ demo.stop(); pas = 1e9; joue = false; } wake = 2; }
    /* ---- démo : départ 7 (lentement pendant qu'on lit la règle), puis 27, puis tous les départs jusqu'à 5 000. Chaque image repart à l'instant de son titre ---- */
    var T2 = 3.2, T3 = 7.6, T4 = 11.7, T5 = 16.6, T6 = 20.2, T7 = 24.6;
    function etat(t){ return t < T4 ? {n: 7, p: t < T2 ? 2 * D.u(t, 0.5, 2.9) : t < 6 ? 2 + 3 * D.u(t, T2, 6) : 5 + 11 * Math.pow(D.u(t, 6, T3), 1.3), N: 0} : t < T6 ? {n: 27, p: 111 * Math.pow(D.u(t, T4, T5), 1.25), N: 0} : {n: 3711, p: 237 * D.u(t, T6, T6 + 3.6), N: 5000 * D.u(t, T6, T6 + 1.5)}; }
    var TI = [[0, [["Arrive-t-on toujours à "], ["1", "RO"], [" ?"]], ""], [T2, [["Pair : ÷ 2", "BL"], [", "], ["impair : × 3 + 1", "OR"]], ""],
      [T3, [["7 arrive à "], ["1", "RO"], [" en 16 étapes"]], ["ensuite, la suite tourne en rond : 4, 2, 1, 4, 2, 1…", "ensuite elle tourne : 4, 2, 1, 4, 2, 1…"]],
      [T4, "Et si on part de 27 ?", ""],
      [T5, [["27 monte à "], ["9 232", "RO"]], ["puis retombe à 1, après 111 étapes"]],
      [T6, [["Jusqu'à 5 000, "], ["tous y arrivent", "RO"]], ["le plus long : 3 711, en 237 étapes"]],
      [T7, [["Toujours ? "], ["Pas encore prouvé", "RO"]], ["vérifié jusqu'à 2,36 × 10^{21} environ, mais vérifier n'est pas démontrer", "vérifié jusqu'à 2,36 × 10^{21}, pas démontré"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, B = G.B || {T: 1e9, B: -1e9, L: 0}; if (!A) return; wake = 6; var z = p.y > A.T - 12 && p.y < A.B + 14 && p.x > A.L - 14 ? "a" : p.y > B.T - 12 && p.y < B.B + 14 && p.x > B.L - 14 ? "b" : ""; if (type === "move"){ c.cv.style.cursor = z ? (z === "a" ? "ew-resize" : "pointer") : "default"; return; } if (type === "down") drag = z; if (type === "up"){ drag = ""; return; }
      if (drag === "a"){ if (demo.on){ inp.set(etat(demo.t).n); demo.stop(); } joue = false; pas = D.clamp(Math.round(A.ix(p.x)), 0, suite(nval()).e); } if (drag === "b"){ demo.stop(); var N = +NN.value, m = D.clamp(Math.round(B.ix(p.x)), 1, N), b = m, d = 1e9, T = czTable(30000), i, h = Math.max(1, Math.ceil(7 * N / (B.R - B.L))); for (i = Math.max(1, m - h); i <= Math.min(N, m + h); i++){ var q = Math.hypot(B.X(i) - p.x, B.Y(T[i]) - p.y); if (q < d){ d = q; b = i; } } inp.set(b); pas = 1e9; joue = false; } });
    function pow(z){ return z < 4 ? FN(Math.pow(10, z)) : "10^{" + z + "}"; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), E = on ? etat(t) : {n: nval(), p: pas, N: +NN.value}, s = suite(E.n), a = s.a, p = Math.min(E.p, s.e), i0 = Math.min(Math.floor(p + 1e-9), s.e), fr = p - i0, v = a[i0], lg = logy.value, fini = i0 >= s.e, pair = v % 2 === 0, N = +NN.value;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [[FN(E.n) + (fini ? " arrive à " : " : étape " + i0 + ", ")], [fini ? "1" : FN(v), "RO"]].concat(fini && s.e ? [[" en " + s.e + " étape" + (s.e > 1 ? "s" : "")]] : []), s.e && !fini ? ["arrive à 1 après " + s.e + " étapes ; maximum : " + FN(s.mx), "maximum : " + FN(s.mx)] : s.e ? ["après être monté à " + FN(s.mx) + ", en " + s.o + " étapes × 3 + 1 et " + (s.e - s.o) + " étapes ÷ 2", "maximum : " + FN(s.mx)] : ["on y est déjà"]);
      /* la règle : deux lignes, l'accolade, la ligne employée en couleur */
      var cx = W / 2, xb = cx - (mob ? 84 : 96), y1 = 102, y2 = 140, sz = mob ? 23 : 27, vif = !fini && (!on || t > 0.3), cb = vif && !pair ? "GR" : "BL", co = vif && pair ? "GR" : "OR"; function ligne(y, f, q, col, on2){ var w = M.T(ctx, f, xb + 16, y, {s: sz, c: on2 ? col : M.pale(ctx, col, vif ? 0.45 : 0)}); M.T(ctx, q, xb + 16 + (mob ? 84 : 102), y, {s: mob ? 17 : 19, st: "i", c: on2 ? col : M.pale(ctx, "GR", vif ? 0.4 : 0)}); return w; }
      M.T(ctx, "*n* →", xb - 14, (y1 + y2) / 2, {s: sz, a: "right"}); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.8; ctx.lineCap = "round"; var ym = (y1 + y2) / 2, t0 = y1 - 17, t1 = y2 + 17, x = xb; ctx.beginPath(); ctx.moveTo(x + 7, t0); ctx.quadraticCurveTo(x, t0, x, t0 + 10); ctx.lineTo(x, ym - 9); ctx.quadraticCurveTo(x, ym, x - 7, ym); ctx.quadraticCurveTo(x, ym, x, ym + 9); ctx.lineTo(x, t1 - 10); ctx.quadraticCurveTo(x, t1, x + 7, t1); ctx.stroke(); ctx.restore(); });
      ligne(y1, "*n*/2", "si *n* est pair", "BL", vif && pair); ligne(y2, "3*n* + 1", "si *n* est impair", "OR", vif && !pair);
      /* la chaîne : valeurs passées à gauche, valeur actuelle au centre, prochaine opération à droite */
      var yc = 190, sv = mob ? 27 : 32, col = i0 === 0 ? "EN" : a[i0 - 1] % 2 ? "OR" : "BL", tv = FN(v); while (M.w(ctx, tv, sv, "b") > W * 0.44) sv -= 1; var wv = M.w(ctx, tv, sv, "b"), xc = cx + 6; M.T(ctx, tv, xc - wv / 2, yc, {s: sv, st: "b", c: fini ? "RO" : col});
      var x = xc - wv / 2 - 12, j, al = 0.15; for (j = i0 - 1; j >= 0; j--){ var tx = FN(a[j]) + " →", w = M.w(ctx, tx, 18); if (x - w < 20){ if (j >= 0 && x - 18 > 16) M.T(ctx, "…", x, yc, {s: 18, c: "GR", a: "right"}); break; } M.T(ctx, tx, x, yc, {s: 18, a: "right", c: M.pale(ctx, j === 0 ? "EN" : a[j - 1] % 2 ? "OR" : "BL", al)}); al = Math.min(0.62, al + 0.14); x -= w + 9; }
      if (!fini) M.T(ctx, pair ? "÷ 2" : "× 3 + 1", xc + wv / 2 + 14, yc, {s: mob ? 17 : 19, st: "i", c: pair ? "BL" : "OR"});
      /* courbe : altitude à chaque étape */
      var ym = lg ? Math.log10(s.mx) * 1.16 + 0.2 : 0, sy = lg ? 1 : D.nice(s.mx / 5), xm = Math.max(4, s.e), sx = D.nice(xm / 5), yt = [], xt = []; if (lg) for (j = 0; j <= ym; j += ym > 6 ? 2 : 1) yt.push([j, pow(j)]); else for (j = sy; j <= s.mx * 1.02; j += sy) yt.push([j, FN(j)]); if (!lg && yt.some(function(z){ return z[0] >= 1e6; })) yt = yt.map(function(z){ var e = Math.floor(Math.log10(sy)); return [z[0], D.nz(z[0] / Math.pow(10, e), 1) + "·10^{" + e + "}"]; }); for (j = Math.max(1, sx); j <= xm; j += Math.max(1, sx)) xt.push([j, FN(j)]);
      var sh = on ? D.ease(D.u(t, T6, T6 + 0.5)) : 1, gL = 76, A = G.A = M.axes(ctx, {L: gL, R: W - 34, T: 244, B: D.lerp(566, 424, sh), x0: 0, x1: xm, y0: 0, y1: lg ? ym : s.mx * 1.06, xt: xt, yt: yt, quad: true}), Yv = function(z){ return A.Y(lg ? Math.log10(z) : z); };
      M.T(ctx, mob ? "valeur à chaque étape" : "valeur à chaque étape, départ " + FN(E.n), gL + 10, 230, {s: 15, st: "i", c: "GR"}); var pale = []; for (j = 0; j <= s.e; j++) pale.push([A.X(j), Yv(a[j])]);
      D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = ctx.lineCap = "round"; ctx.lineWidth = s.e > 200 ? 1.8 : 2.6; [1, 0].forEach(function(im){ ctx.strokeStyle = M.col(ctx, im ? "OR" : "BL"); ctx.beginPath(); for (j = 0; j < i0; j++) if (a[j] % 2 === im){ ctx.moveTo(pale[j][0], pale[j][1]); ctx.lineTo(pale[j + 1][0], pale[j + 1][1]); } if (fr > 0 && a[i0] % 2 === im){ ctx.moveTo(pale[i0][0], pale[i0][1]); ctx.lineTo(D.lerp(pale[i0][0], pale[i0 + 1][0], fr), D.lerp(pale[i0][1], pale[i0 + 1][1], fr)); } ctx.stroke(); }); ctx.restore(); });
      if (s.e <= 30) for (j = 0; j <= i0; j++) M.pt(ctx, pale[j][0], pale[j][1], j === 0 ? "EN" : a[j - 1] % 2 ? "OR" : "BL", 3.6);
      if (i0 >= s.m && s.e > 1){ var tm = "maximum : " + FN(s.mx), wm = M.w(ctx, tm, 17, "b"), dr = pale[s.m][0] + 14 + wm > W - 16 && pale[s.m][0] - gL > W - 16 - pale[s.m][0]; M.pt(ctx, pale[s.m][0], pale[s.m][1], "RO", 5); if (lg) M.T(ctx, tm, D.clamp(pale[s.m][0], gL + wm / 2 + 8, W - 16 - wm / 2), pale[s.m][1] - 16, {s: 17, st: "b", c: "RO", a: "center"}); else M.T(ctx, tm, pale[s.m][0] + (dr ? -14 : 14), Math.max(A.T + 2, pale[s.m][1] + 2), {s: 17, st: "b", c: "RO", a: dr ? "right" : "left", mx: (dr ? pale[s.m][0] - gL - 20 : W - 30 - pale[s.m][0])}); }
      var hx = fr > 0 ? D.lerp(pale[i0][0], pale[i0 + 1][0], fr) : pale[i0][0], hy = fr > 0 ? D.lerp(pale[i0][1], pale[i0 + 1][1], fr) : pale[i0][1]; if (!on) M.poi(ctx, hx, hy, fini ? "RO" : "EN", 7.5, T0); else if (fini) M.poi(ctx, hx, hy, "RO", 6.5, T0); else M.pt(ctx, hx, hy, "EN", 6.5);
      /* nuage : nombre d'étapes pour tous les départs jusqu'à N ; image gardée en mémoire. Dans la démo il n'arrive qu'avec son titre : avant, la courbe prend toute la page */
      if (sh <= 0) M.T(ctx, "étape", W - 20, H - 18, {s: 15, st: "i", c: "GR", a: "right"});
      var T = czTable(30000), best = 0, bm = 1; for (j = 1; j <= N; j++) if (T[j] > best){ best = T[j]; bm = j; } var bt = best <= 120 ? 50 : 100, yy = []; for (j = bt; j <= best * 1.02; j += bt) yy.push([j, FN(j)]); var st = D.nice(N / 4.4), xx = []; for (j = st; j <= N; j += st) xx.push([j, FN(j)]);
      G.B = null; if (sh > 0){ ctx.save(); ctx.globalAlpha = D.u(sh, 0.5, 1); var B = G.B = M.axes(ctx, {L: gL, R: W - 34, T: 482, B: 570, x0: 0, x1: N, y0: 0, y1: best * 1.24, xt: xx, yt: yy}); M.T(ctx, mob ? "étapes pour arriver à 1" : "nombre d'étapes pour arriver à 1, départ par départ", gL + 10, 468, {s: 15, st: "i", c: "GR"}); M.T(ctx, "départ *n*", W - 20, H - 14, {s: 15, st: "i", c: "GR", a: "right"});
      var vu = on ? E.N : N, cle = [N, Math.round(W), D.dk(ctx), ctx.getTransform().a.toFixed(3)].join(); if (nu.k !== cle){ nu.k = cle; nu.L = [0, 1].map(function(q){ var cv = document.createElement("canvas"), r = ctx.getTransform().a, z = cv.getContext("2d"); cv.width = Math.round(W * r); cv.height = Math.round(H * r); z.scale(r, r); z.fillStyle = q ? M.col(ctx, "EN") : M.col(ctx, "CL"); z.globalAlpha = q ? 0.62 : 0.9; var pe = Math.max(1, Math.floor(N / 6000)), d = N < 900 ? 2.6 : N < 3000 ? 2 : 1.5; for (var m = 1; m <= N; m += pe) z.fillRect(B.X(m) - d / 2, B.Y(T[m]) - d / 2, d, d); return cv; }); }
      D.raw(ctx, function(){ ctx.drawImage(nu.L[0], 0, 0, W, H); if (vu > 1){ ctx.save(); ctx.beginPath(); ctx.rect(0, 470, B.X(vu) + 1, 110); ctx.clip(); ctx.drawImage(nu.L[1], 0, 0, W, H); ctx.restore(); } });
      var sb = !on || vu >= bm; if (sb){ var px = B.X(bm), py = B.Y(best); M.pt(ctx, px, py, "RO", 4.5); var tt = FN(bm) + " : " + best + " étapes", wt = M.w(ctx, tt, 15, "b"); M.T(ctx, tt, D.clamp(px, gL + wt / 2 + 8, W - 16 - wt / 2), py - 14, {s: 15, st: "b", c: "RO", a: "center"}); } if (on && vu > 1 && vu < 4999) M.line(ctx, [[B.X(vu), B.T - 4], [B.X(vu), B.B]], "RO", 1.4);
      if (!on && E.n <= N && E.n !== bm) M.poi(ctx, B.X(E.n), B.Y(T[E.n]), "EN", 5.5); ctx.restore(); }
      V.end();
      var sait = !on || fini; ro.set(0, sait ? FN(s.e) : "?"); ro.set(1, !on || i0 >= s.m ? FN(s.mx) : "?"); ro.set(2, sait ? FN(s.o) : "?"); ro.set(3, !on || vu >= bm ? FN(best) + " (pour " + FN(bm) + ")" : "?");
      nt(on && t >= T7 ? "Tous les départs essayés par ordinateur arrivent à 1, mais aucune démonstration ne couvre tous les entiers : c'est une conjecture." : fini && s.e ? "Départ " + FN(E.n) + " : " + s.o + " étape" + (s.o > 1 ? "s" : "") + " × 3 + 1 (orange) et " + (s.e - s.o) + " étape" + (s.e - s.o > 1 ? "s" : "") + " ÷ 2 (bleu) avant d'arriver à 1." : "Orange : le nombre est impair, il monte (3n + 1). Bleu : il est pair, il est divisé par 2.", ""); }
    k.draw(function(){ wake = Math.max(wake, 1); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; var nd = etat(demo.t).n; if (+inp.value !== nd && document.activeElement !== inp.el) inp.set(nd); render(); } else { if (joue){ var e = suite(nval()).e; pas += dt * Math.max(2.5, e / 7); if (pas >= e){ pas = e; joue = false; } wake = 1; } if ((wake -= dt) > 0 || drag) render(); } }).play();
  }
});
})();
/* </v8 um-c11-collatz> */

/* 10 ---------------------------------------------------------------- jeu du chaos */
/* <v8 um-c11-jeu-du-chaos> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : d'abord les sauts un par un, puis la foule des points ; chaque point porte la couleur du dernier sommet tiré, ce qui fait voir les copies */
var H = 620, CS = ["#1a5fa8", "#e08a1e", "#0f7a5c", "#7a3fc4", "#c8372d", "#0e8fa8"], CT = ["#1a5fa8", "#a85a00", "#0f7a5c", "#6236c4", "#c8372d", "#0b7186"], BW = 960;
function mul(s){ return function(){ s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
SFA.sim({
  id: "um-c11-jeu-du-chaos", ch: "c11", tag: "Fractales",
  titre: "Le jeu du chaos : l'ordre naît du hasard",
  resume: "Un point saute à chaque fois à mi-chemin d'un sommet tiré au hasard : le triangle de Sierpiński apparaît.",
  but: "Regarde les premiers sauts, puis les milliers de points. Attrape un sommet pour déformer la figure, change le nombre de sommets ou la fraction du saut. Chaque point a la couleur du dernier sommet tiré.",
  aRetenir: "Chaque saut est une similitude de rapport s = 1 − f (f = fraction parcourue vers le sommet). La figure limite est invariante : n copies d'elle-même réduites du rapport s. Si les copies ne se chevauchent pas (elles peuvent se toucher), sa dimension fractale vaut ln n / ln(1/s) : pour le triangle de Sierpiński (n = 3, s = 1/2) c'est ln 3/ln 2 ≈ 1,585. Wacław Sierpiński décrit ce triangle en 1915 ; Michael Barnsley popularise le « jeu du chaos » (1988).",
  piege: "Avec un carré (n = 4) et f = 1/2, on ne voit rien de spécial : les quatre copies recouvrent tout le carré (dimension 2). Le motif exige que les copies laissent des trous, ou une règle (ne pas répéter le même sommet).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = -1, buf = document.createElement("canvas"); buf.width = buf.height = BW;
    var bx = buf.getContext("2d"), img = bx.createImageData(BW, BW), cnt = new Uint16Array(BW * BW), sale = true, nuit = false, P = [], N = 0, cur = [0, 0], der = -1, TIR = [], R = Math.random, VX = null, bouge = false, pas = 0, prec = null;
    var nv = k.seg("Sommets", [[3, "3"], [4, "4"], [5, "5"], [6, "6"]], 3, function(){ stop(); VX = null; neuf(); }), fr = k.slider("Fraction du saut f (vers le sommet)", 0.3, 0.8, 0.01, 0.5, "", function(){ stop(); neuf(); }), rule = k.toggle("Interdire de choisir 2 fois de suite le même sommet", false, function(){ stop(); neuf(); });
    var sp = k.seg("Cadence (points par image)", [[1, "pas à pas"], [20, "20"], [400, "400"], [6000, "6000"]], 400, function(){ stop(); if (+sp.value === 1) neuf(); }), marche = true;
    k.button("▶ / ⏸", function(){ var on = demo.on; stop(); marche = on ? false : !marche; }, true);
    [["Sierpiński", 3, 0.5, false], ["Pentagone d'or", 5, 0.62, false], ["Hexagone (flocon)", 6, 0.67, false], ["Carré sans répétition", 4, 0.5, true]].forEach(function(p){ k.button(p[0], function(){ stop(); nv.set(p[1]); fr.set(p[2]); rule.set(p[3]); VX = null; marche = true; neuf(); }); });
    k.button("Recommencer", function(){ stop(); marche = true; neuf(); });
    var demo = D.demo(k, function(){ debut(); }), ro = k.readouts(["Points placés", "Rapport s = 1 − f", "Dimension"]), nt = D.note(k);
    /* sommets dans le carré unité [0 ; 1]², y vers le bas */
    function som(){ if (VX) return VX; var n = +nv.value, L = [], i, x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (i = 0; i < n; i++){ var a = -Math.PI / 2 + (n === 4 ? Math.PI / 4 : 0) + i * 2 * Math.PI / n; L.push([Math.cos(a), Math.sin(a)]); } L.forEach(function(p){ x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); var m = Math.max(x1 - x0, y1 - y0); return (VX = L.map(function(p){ return [0.5 + (p[0] - (x0 + x1) / 2) / m, (p[1] - y0) / m]; })); }
    function neuf(){ cnt = new Uint16Array(BW * BW); img = bx.createImageData(BW, BW); N = 0; P = []; TIR = []; der = -1; var v = som(); cur = [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2]; prec = null; pas = 0; sale = true; }
    function saut(){ var v = som(), n = v.length, i, f = +fr.value; do { i = Math.floor(R() * n); } while (rule.value && i === der); prec = [cur[0], cur[1]]; cur = [cur[0] + (v[i][0] - cur[0]) * f, cur[1] + (v[i][1] - cur[1]) * f]; der = i; N++; if (N <= 1500) P.push([cur[0], cur[1], i]); if (N <= 14) TIR.push(i); else if (N < 400 || N % 7 === 0){ TIR.push(i); } if (TIR.length > 14) TIR.shift();
      var x = Math.floor(cur[0] * (BW - 3)) + 1, y = Math.floor(cur[1] * (BW - 3)) + 1, e = N < 40000 ? 2 : 1, a, b; for (a = 0; a < e; a++) for (b = 0; b < e; b++) pixel(y * BW + x + a + b * BW, i); sale = true; }
    var PAL = null; function pixel(o, i){ if (o < 0 || o >= BW * BW) return; if (cnt[o] < 60000) cnt[o]++; var C = PAL[i], q = o * 4; img.data[q] = C[0]; img.data[q + 1] = C[1]; img.data[q + 2] = C[2]; img.data[q + 3] = Math.min(255, 190 + cnt[o] * 20); }
    function pal(dk){ PAL = CS.map(function(h){ var g = parseInt((dk ? D.mix(h, "#ffffff", 0.35) : h).slice(1), 16); return [g >> 16, g >> 8 & 255, g & 255]; }); } pal(false);
    /* démo : nombre de points fixé par le temps, tirages d'une suite fixe */
    function debut(){ nv.set(3); fr.set(0.5); rule.set(false); VX = null; R = mul(120); marche = true; neuf(); drag = -1; }
    function nb(t){ return t < 7.8 ? Math.max(0, Math.floor((t - 0.3) / 0.75) + 1) * (t > 0.3 ? 1 : 0) : t < 9.3 ? Math.round(10 * Math.pow(10, (t - 7.8) / 1.5)) : t < 11.3 ? 100 : t < 14.2 ? Math.round(100 * Math.pow(200, (t - 11.3) / 2.9)) : t < 17 ? 20000 : t < 20 ? 20000 + Math.round(60000 * (t - 17) / 3) : 80000; }
    function stop(){ if (demo.on) R = Math.random; demo.stop(); }
    var TI = [[0, "Que dessinent des sauts au hasard ?", ""],
      [3.5, [["On saute "], ["à mi-chemin", D.RED], [" d'un sommet"]], ["ce sommet est tiré au hasard à chaque saut", "un sommet tiré au hasard à chaque saut"]],
      [9.3, [["100 points : "], ["rien de net", D.RED]], "chaque point a la couleur du sommet tiré"],
      [11.3, "On continue…", ""],
      [14.2, [["20 000 points : "], ["un triangle troué", D.GREEN]], ["au centre, aucun point ne tombe jamais", "au centre, aucun point"]],
      [17.4, [["Chaque copie : "], ["toute la figure", D.BLUE]], ["3 copies, une par sommet, deux fois plus petites", "3 copies deux fois plus petites"]],
      [24.4, [["Le hasard dessine "], ["une fractale", D.GREEN]], ["toujours la même : le triangle de Sierpiński", "le triangle de Sierpiński"]]];
    c.pointer(function(type, q){ var p = V.pt(q), F = G.F, b = -1, bd = 24; if (!F) return; som().forEach(function(v, i){ var d = Math.hypot(F.X(v[0]) - p.x, F.Y(v[1]) - p.y); if (d < bd){ bd = d; b = i; } }); if (type === "move"){ c.cv.style.cursor = b >= 0 ? "grab" : "default"; return; } if (type === "down" && b >= 0){ stop(); drag = b; c.cv.style.cursor = "grabbing"; } if (type === "drag" && drag >= 0){ var v = som().map(function(z){ return z.slice(); }); v[drag] = [D.clamp((p.x - F.x) / F.s, 0, 1), D.clamp((p.y - F.y) / F.s, 0, F.hm)]; VX = v; bouge = true; neuf(); for (var i = 0; i < 9000; i++) saut(); } if (type === "up") drag = -1; });
    /* dimension : valeur sûre si les copies ne se chevauchent pas, majorant sinon */
    function dim(){ var n = som().length, s = 1 - fr.value, sj = 0, j, m = rule.value ? n - 1 : n; for (j = 1; j <= Math.floor(n / 4); j++) sj += Math.cos(2 * Math.PI * j / n); var lim = 1 / (2 * (1 + sj)), d = Math.min(2, Math.log(m) / Math.log(1 / s)); return {m: m, d: d, sur: s <= lim + 1e-9 && (n === 3 || !bouge), s: s}; }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), v, n = +nv.value, i, j, f = +fr.value, dm; if (!VX) bouge = false; v = som(); dm = dim(); if (dk !== nuit){ nuit = dk; pal(dk); var g = N; if (!on){ neuf(); for (i = 0; i < Math.min(g, 60000); i++) saut(); } else { R = mul(120); neuf(); for (i = 0; i < g; i++) saut(); } }
      var lent = on ? t < 7.8 : +sp.value === 1 && N < 400, cop = on ? D.u(t, 17.4, 18) * (1 - D.u(t, 24.2, 24.8)) : 0, zo = on ? 1 + D.ease(D.u(t, 20.3, 21.6)) * (1 - D.ease(D.u(t, 23.9, 24.9))) : 1, conc = on ? t >= 24.4 : N > 300;
      if (on) D.head(ctx, W, h[1], h[2], null, t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [[D.fx(N, 0) + (N > 1 ? " points" : " point")], [" : " + (n === 3 && f === 0.5 && !rule.value ? "Sierpiński" : n + " sommets"), D.BLUE]], (rule.value ? ["saut de " + D.nz(f, 2) + ", jamais deux fois de suite le même sommet", "jamais deux fois de suite le même sommet"] : f === 0.5 ? "chaque saut va à mi-chemin d'un sommet" : ["chaque saut parcourt " + D.nz(f * 100, 0) + " % du chemin vers un sommet", "saut : " + D.nz(f * 100, 0) + " % du chemin vers un sommet"]));
      /* figure */
      var y0 = 106, yb = mob ? 428 : 530, hm = n === 3 ? 0.866 : 1, s = Math.min(W - 62, (yb - y0 - 14) / hm), F = G.F = {x: (W - s) / 2, y: y0 + Math.max(0, (yb - y0 - 14 - s * hm) / 2), s: s, hm: Math.max(1, hm) * Math.min(1, (yb - y0 - 8) / s)}; F.X = function(x){ return F.x + x * s; }; F.Y = function(y){ return F.y + y * s; };
      if (sale){ bx.putImageData(img, 0, 0); sale = false; }
      var px = F.X(v[2][0]), py = F.Y(v[2][1]); ctx.save(); ctx.beginPath(); ctx.rect(0, 86, W, yb - 84); ctx.clip(); if (zo > 1.001){ ctx.translate(px, py); ctx.scale(zo, zo); ctx.translate(-px, -py); }
      D.line(ctx, v.concat([v[0]]).map(function(p){ return [F.X(p[0]), F.Y(p[1])]; }), dk ? "#5d7aa3" : "#b6c2d2", 1.3 / zo);
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = D.u(N, 250, 1500); ctx.imageSmoothingEnabled = true; ctx.drawImage(buf, F.x, F.y, s * BW / (BW - 3), s * BW / (BW - 3)); ctx.restore(); var a = 1 - D.u(N, 700, 1500); if (a > 0){ ctx.save(); ctx.globalAlpha = a; var r = D.clamp(4.6 - 1.15 * Math.log10(Math.max(1, N)), 1.1, 4.6); P.forEach(function(p){ D.disc(ctx, F.X(p[0]), F.Y(p[1]), r, D.nt(ctx, CS[p[2]])); }); ctx.restore(); } });
      /* copies réduites, une par sommet */
      if (cop > 0){ ctx.save(); ctx.globalAlpha = cop; v.forEach(function(a, i){ var Q = v.map(function(b){ return [F.X(a[0] + (b[0] - a[0]) * (1 - f)), F.Y(a[1] + (b[1] - a[1]) * (1 - f))]; }), mx = 0, my = 0; Q.forEach(function(q){ mx += q[0] / n; my += q[1] / n; }); Q = Q.map(function(q){ return [q[0] + (q[0] - mx) * 0.03, q[1] + (q[1] - my) * 0.03]; }); D.line(ctx, Q.concat([Q[0]]), CS[i], (i === 2 ? 3.4 : 2.6) / zo); }); ctx.restore(); }
      ctx.restore();
      if (zo > 1.3) D.tag(ctx, "zoom × " + D.fx(zo, zo > 1.98 ? 0 : 1), 24, 110, {s: 16, a: "left", c: D.BLUE});
      /* saut en cours : pointillé vers le sommet tiré, flèche à mi-chemin */
      if (lent && N && prec){ var u = D.ease(on ? D.u((t - 0.3) / 0.75 % 1, 0.05, 0.6) : D.u(pas, 0.05, 0.6)), a = [F.X(prec[0]), F.Y(prec[1])], b = [F.X(v[der][0]), F.Y(v[der][1])], m = [D.lerp(a[0], F.X(cur[0]), u), D.lerp(a[1], F.Y(cur[1]), u)]; D.line(ctx, [a, b], CS[der], 1.8, [5, 5]); D.arrow(ctx, a[0], a[1], m[0], m[1], CS[der], 3.6, 12); D.raw(ctx, function(){ D.disc(ctx, a[0], a[1], 4.5, dk ? "#c9d6ea" : "#8a95a3"); }); D.dot(ctx, m[0], m[1], CS[der], 7.5); var L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = -(b[1] - a[1]) / (L || 1) * 6, uy = (b[0] - a[0]) / (L || 1) * 6; if (f === 0.5 && L > 40) [0.25, 0.75].forEach(function(z){ var x = D.lerp(a[0], b[0], z), y = D.lerp(a[1], b[1], z); D.line(ctx, [[x - ux, y - uy], [x + ux, y + uy]], D.INK, 2); }); }
      else if (N && N < 400) D.dot(ctx, F.X(cur[0]), F.Y(cur[1]), CS[der], 6);
      /* sommets numérotés */
      var av = 1 - D.u(zo, 1, 1.25); if (av > 0){ ctx.save(); ctx.globalAlpha = av; v.forEach(function(p, i){ var x = F.X(p[0]), y = F.Y(p[1]), r = 13 + (lent && der === i ? 3.5 : 0); if (!on) D.appel(ctx, x, y, r, CS[i], T0 + i * 0.3); D.raw(ctx, function(){ D.disc(ctx, x, y, r + 2, dk ? "#16243a" : "#ffffff"); D.disc(ctx, x, y, r, CS[i]); D.T(ctx, String(i + 1), x, y + 0.5, {s: 15, w: 800, c: "#ffffff"}); }); }); ctx.restore(); }
      /* carte du bas */
      D.card(ctx, 10, yb, W - 20, H - yb - 10); var xc = 26, yy = yb + (mob ? 27 : 25), nc = Math.min(14, Math.floor((mob ? W - 52 : W * 0.49 - 30) / 27)), LT = TIR.slice(-nc); D.T(ctx, "derniers tirages", xc, yy, {s: 14, w: 700, c: D.MUT, a: "left"}); LT.forEach(function(z, i){ var x = xc + 11 + i * 27, y = yy + 27; D.raw(ctx, function(){ ctx.globalAlpha = i === LT.length - 1 ? 1 : 0.55 + 0.35 * i / LT.length; D.rr(ctx, x - 11, y - 11, 22, 22, 6); ctx.fillStyle = CS[z]; ctx.fill(); ctx.globalAlpha = 1; D.T(ctx, String(z + 1), x, y + 0.5, {s: 14, w: 800, c: "#ffffff"}); }); });
      var x2 = mob ? xc : W * 0.50, y2 = mob ? yy + 70 : yy, mx = W - 26 - x2; D.T(ctx, "points : " + D.fx(N, 0), x2, y2, {s: mob ? 18 : 16, w: 800, a: "left"}); var fm = [["dimension = ", D.MUT], {f: [["ln " + dm.m], ["ln " + (Math.abs(1 / dm.s - Math.round(1 / dm.s)) < 1e-6 ? D.fx(1 / dm.s, 0) : D.fx(1 / dm.s, 2))]], c: D.INK}];
      if (conc) D.eq(ctx, fm.concat(dm.sur ? [[(Math.abs(dm.d - Math.round(dm.d)) < 1e-9 ? " = " : " ≈ ") + D.nz(dm.d, 3), D.GREEN]] : [[" : " + D.nz(dm.d, 2) + " au plus", D.RED]]), x2, y2 + (mob ? 42 : 32), {s: mob ? 20 : 17, a: "left", mx: mx}); else D.T(ctx, "dimension : ?", x2, y2 + (mob ? 42 : 32), {s: mob ? 17 : 15, w: 800, c: D.MUT, a: "left"});
      V.end();
      ro.set(0, D.fx(N, 0)); ro.set(1, D.fx(dm.s, 2)); ro.set(2, !conc ? "?" : dm.sur ? D.nz(dm.d, 3) : D.nz(dm.d, 2) + " au plus (copies qui se recouvrent)");
      nt(on && t < 17.4 ? "On part du milieu d'un côté ; on tire un sommet, on saute, on marque un point, et on recommence." : on && t < 24.4 ? "Chaque copie est la figure entière, réduite de moitié vers un sommet." : on ? "Trois copies réduites de moitié : 3 = 2^d, donc d = ln 3 / ln 2 ≈ 1,585 : entre une ligne (1) et une surface (2)." : dm.sur ? dm.d > 1.9999 ? "Les copies pavent toute la surface : pas de motif." : rule.value ? "Sans répétition, il reste " + (n - 1) + " sommets possibles à chaque saut : c'est ce nombre qui entre dans la dimension." : "La figure contient " + n + " copies d'elle-même, réduites du rapport s = " + D.nz(dm.s, 2) + "." : dm.s > 0.5 || !bouge ? "Les copies se recouvrent : la formule ne donne qu'une valeur maximale." : "Figure déformée : des copies peuvent se recouvrir, la formule donne une valeur maximale."); }
    k.draw(rendu); debut();
    k.loop(function(){ var dt = tick(), i; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } var m = Math.min(nb(demo.t), N + 9000); while (N < m) saut(); } else if (marche && drag < 0){ if (+sp.value === 1){ pas += dt / 0.7; if (pas >= 1 || !N){ pas = 0; saut(); } } else for (i = 0; i < +sp.value; i++) saut(); } rendu(); }).play();
  }
});
})();
/* </v8 um-c11-jeu-du-chaos> */

/* 11 ---------------------------------------------------------------- Mandelbrot */
SFA.sim({
  id: "um-c11-mandelbrot", ch: "c11", tag: "Fractales · nombres complexes",
  titre: "L'ensemble de Mandelbrot : zoom à l'infini",
  resume: "On itère z → z² + c : l'ensemble des c dont l'orbite reste bornée dessine la figure fractale la plus célèbre.",
  but: "Zoome (molette ou clic), déplace-toi en glissant, et survole un point c : en bas, l'ensemble de Julia associé à ce c et la trajectoire de 0.",
  aRetenir: "Pour chaque nombre complexe c, on itère z₀ = 0, zₙ₊₁ = zₙ² + c. L'ensemble de Mandelbrot M est l'ensemble des c pour lesquels |zₙ| reste borné (noir). Les couleurs mesurent la vitesse d'évasion des autres points. M est connexe (Douady et Hubbard, 1982), son bord est de dimension 2 (Shishikura, 1998) et son aire vaut environ 1,5066. Le point c est dans M si et seulement si l'ensemble de Julia de c est connexe. Benoît Mandelbrot en obtient la première image en 1980 chez IBM.",
  piege: "Aucun ordinateur ne « voit » la vraie frontière : plus on zoome, plus il faut d'itérations. Un point qui paraît noir peut en réalité s'échapper après des milliers d'itérations.",
  build: function(k, S){
    var c1 = k.canvas(0, {ratio: 0.62}), c2 = k.canvas(0, {ratio: 0.3});
    var V = {cx: -0.5, cy: 0, w: 3.4}, ver = 0, hover = null, buf = null, jbuf = null, jc = [-0.7269, 0.1889];
    var it = k.slider("Itérations maximales", 40, 1500, 10, 250, "", function(){ renderM(); });
    var lut = []; for (var i = 0; i < 1024; i++){ var t = i / 1024 * TAU; lut.push([Math.round(255 * (0.5 + 0.5 * Math.cos(t + 4.0))), Math.round(255 * (0.5 + 0.5 * Math.cos(t + 4.7))), Math.round(255 * (0.5 + 0.5 * Math.cos(t + 5.6)))]); }
    function pix(x, y, c0x, c0y, julia, maxI){
      var zx, zy, cx, cy, n = 0, r2 = 0;
      if (julia){ zx = x; zy = y; cx = c0x; cy = c0y; } else {
        zx = 0; zy = 0; cx = x; cy = y;
        var q = (x - 0.25) * (x - 0.25) + y * y; if (q * (q + (x - 0.25)) < 0.25 * y * y || (x + 1) * (x + 1) + y * y < 0.0625) return -1;
      }
      var xx = zx * zx, yy = zy * zy;
      while (n < maxI && xx + yy < 65536){ zy = 2 * zx * zy + cy; zx = xx - yy + cx; xx = zx * zx; yy = zy * zy; n++; }
      if (n >= maxI) return -1;
      return n + 1 - Math.log(Math.log(Math.sqrt(xx + yy))) / Math.LN2;
    }
    function paint(cv, W, H, cxx, cyy, w, julia, cj, maxI, res){
      var pw = Math.max(8, Math.round(W * res)), ph = Math.max(8, Math.round(H * res)), b = document.createElement("canvas"); b.width = pw; b.height = ph;
      var g = b.getContext("2d"), im = g.createImageData(pw, ph), h = w * H / W;
      for (var j = 0; j < ph; j++) for (var i = 0; i < pw; i++){
        var x = cxx - w / 2 + (i + 0.5) / pw * w, y = cyy + h / 2 - (j + 0.5) / ph * h, m = pix(x, y, cj ? cj[0] : 0, cj ? cj[1] : 0, julia, maxI), o = (j * pw + i) * 4;
        if (m < 0){ im.data[o] = 6; im.data[o + 1] = 8; im.data[o + 2] = 24; } else { var col = lut[Math.floor(m * 12) & 1023]; im.data[o] = col[0]; im.data[o + 1] = col[1]; im.data[o + 2] = col[2]; }
        im.data[o + 3] = 255;
      }
      g.putImageData(im, 0, 0); return b;
    }
    function renderM(){
      var my = ++ver, resList = [0.2, 0.5, 1];
      (function go(i){ if (my !== ver || i >= resList.length) return; buf = paint(c1.cv, c1.W, c1.H, V.cx, V.cy, V.w, false, null, it.value, resList[i]); k.redraw(); setTimeout(function(){ go(i + 1); }, 10); })(0);
    }
    function renderJ(){ jbuf = paint(c2.cv, c2.W, c2.H, 0, 0, 3.6, true, jc, 220, 0.5); }
    function toC(p){ var h = V.w * c1.H / c1.W; return [V.cx - V.w / 2 + p.x / c1.W * V.w, V.cy + h / 2 - p.y / c1.H * h]; }
    var down = null, moved = false;
    c1.pointer(function(type, p){
      if (type === "down"){ down = {x: p.x, y: p.y, cx: V.cx, cy: V.cy}; moved = false; }
      else if (type === "drag" && down){ var dx = p.x - down.x, dy = p.y - down.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; if (moved){ V.cx = down.cx - dx / c1.W * V.w; V.cy = down.cy + dy / c1.W * V.w; k.redraw(); } }
      else if (type === "up" && down){ if (moved) renderM(); else { var cc = toC(p); V.cx = cc[0]; V.cy = cc[1]; V.w /= 2; renderM(); } down = null; }
      else if (type === "move"){ hover = toC(p); jc = hover; renderJ(); k.redraw(); }
    });
    c1.cv.addEventListener("wheel", function(e){ e.preventDefault(); var r = c1.cv.getBoundingClientRect(), zs = SFA.studio && r.width ? c1.W / r.width : 1, cc = toC({x: (e.clientX - r.left) * zs, y: (e.clientY - r.top) * zs}), f = e.deltaY < 0 ? 0.7 : 1 / 0.7;
      V.cx = cc[0] + (V.cx - cc[0]) * f; V.cy = cc[1] + (V.cy - cc[1]) * f; V.w = Math.min(4, V.w * f); renderM(); }, {passive: false});
    function go(cx, cy, w){ V.cx = cx; V.cy = cy; V.w = w; renderM(); }
    k.button("Zoom ×2", function(){ V.w /= 2; renderM(); }, true); k.button("Zoom ÷2", function(){ V.w = Math.min(4, V.w * 2); renderM(); }); k.button("Vue d'ensemble", function(){ go(-0.5, 0, 3.4); });
    k.button("Vallée des hippocampes", function(){ go(-0.7436, 0.1318, 0.02); }); k.button("Spirale", function(){ go(-0.7453, 0.1127, 0.0035); }); k.button("Éléphants", function(){ go(0.28, 0.007, 0.05); }); k.button("Mini-Mandelbrot", function(){ go(-1.7549, 0, 0.03); });
    var ro = k.readouts(["Centre", "Facteur de zoom", "c survolé", "Itérations avant fuite"]);
    renderJ(); renderM();
    k.draw(function(){
      var ctx = c1.ctx; c1.clear(); if (buf) ctx.drawImage(buf, 0, 0, c1.W, c1.H);
      if (hover){
        var zx = 0, zy = 0, pts = [[0, 0]], n = 0; for (n = 0; n < 40; n++){ var t = zx * zx - zy * zy + hover[0]; zy = 2 * zx * zy + hover[1]; zx = t; pts.push([zx, zy]); if (zx * zx + zy * zy > 100) break; }
        var h = V.w * c1.H / c1.W; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.2; ctx.beginPath();
        pts.forEach(function(p, i){ var X = (p[0] - (V.cx - V.w / 2)) / V.w * c1.W, Y = (V.cy + h / 2 - p[1]) / h * c1.H; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
        circ(ctx, (hover[0] - (V.cx - V.w / 2)) / V.w * c1.W, (V.cy + h / 2 - hover[1]) / h * c1.H, 4, "#f43f5e", "#fff", 1.2);
      }
      ctx = c2.ctx; c2.clear(); if (jbuf) ctx.drawImage(jbuf, 0, 0, c2.W, c2.H);
      txt(c2, "Ensemble de Julia de c = " + F(jc[0], 4) + " " + (jc[1] < 0 ? "−" : "+") + " " + F(Math.abs(jc[1]), 4) + " i", 8, 12, {align: "left", color: "#fff", size: 12, bg: "rgba(0,0,0,.45)"});
      var m = hover ? pix(hover[0], hover[1], 0, 0, false, 5000) : null;
      ro.set(0, F(V.cx, 6) + (V.cy < 0 ? " − " : " + ") + F(Math.abs(V.cy), 6) + " i"); ro.set(1, "× " + F(3.4 / V.w, 1)); ro.set(2, hover ? F(hover[0], 5) + (hover[1] < 0 ? " − " : " + ") + F(Math.abs(hover[1]), 5) + " i" : "—");
      ro.set(3, hover ? (m < 0 ? "jamais (dans M)" : F(Math.floor(m), 0)) : "—");
    });
  }
});

/* 12 ---------------------------------------------------------------- Ulam */
/* refonte vague 7 (28/12/2026) : la spirale se déroule, les premiers s'allument, le zoom arrière fait apparaître les diagonales ; comparaison avec le hasard, puis n² + n + 41 */
(function(){
var D = LX, SM = 201, NC = SM * SM, HF = 100, PX = new Int16Array(NC), PY = new Int16Array(NC), IX = new Int32Array(NC), VIO = "#6236c4", VIC = "#8a6bd6", ROU = "#a3150f";
/* spirale carrée : case n° i → (x, y), y vers le bas ; on part à droite et on tourne dans le sens inverse des aiguilles d'une montre */
(function(){ var x = 0, y = 0, i = 1, L = 1, d = 0, X = [1, 0, -1, 0], Y = [0, -1, 0, 1], a, b; while (i < NC){ for (a = 0; a < 2 && i < NC; a++){ for (b = 0; b < L && i < NC; b++){ x += X[d]; y += Y[d]; PX[i] = x; PY[i] = y; i++; } d = (d + 1) % 4; } L++; } for (i = 0; i < NC; i++) IX[(PY[i] + HF) * SM + PX[i] + HF] = i; })();
var PR = (function(){ var N = NC + 60, s = new Uint8Array(N + 1).fill(1), i, j; s[0] = s[1] = 0; for (i = 2; i * i <= N; i++) if (s[i]) for (j = i * i; j <= N; j += i) s[j] = 0; return s; })();
function facteurs(v){ var o = [], p, e; for (p = 2; p * p <= v; p++){ e = 0; while (v % p === 0){ v /= p; e++; } if (e) o.push(D.fx(p, 0) + (e > 1 ? "^{" + e + "}" : "")); } if (v > 1) o.push(D.fx(v, 0)); return o.join(" × "); }
/* diagonales d'un carré de côté n : part des cases allumées ; la plus riche parmi celles d'au moins mn cases */
function diags(M, n, mn){ var h = (n - 1) / 2, A = {}, i, q; for (i = 0; i < n * n; i++) [PX[i] - PY[i], PX[i] + PY[i]].forEach(function(z, j){ q = A[j + ":" + z] = A[j + ":" + z] || {j: j, z: z, k: 0, n: 0}; q.n++; if (M[i]) q.k++; }); q = []; for (i in A) if (A[i].n >= mn) q.push(A[i]); return q.sort(function(a, b){ return b.k / b.n - a.k / a.n || b.n - a.n; }); }
SFA.sim({
  id: "um-c11-ulam", ch: "c11", tag: "Nombres premiers",
  titre: "La spirale d'Ulam : les premiers s'alignent",
  resume: "Les entiers se déroulent en spirale, les nombres premiers s'allument ; en reculant, des diagonales apparaissent. Compare avec un tirage au hasard, puis suis n² + n + 41.",
  but: "Regarde la spirale se dérouler puis reculer : les premiers s'alignent sur des diagonales. Clique une case pour lire son nombre et la richesse de sa diagonale, glisse la ligne de partage pour comparer avec un tirage au hasard, et suis le polynôme d'Euler n² + n + 41 jusqu'à son premier échec.",
  aRetenir: "En 1963, pendant un exposé ennuyeux, Stanisław Ulam écrit les entiers en spirale et voit les premiers s'aligner sur des diagonales. Sur chaque moitié de diagonale, les nombres sont les valeurs d'un polynôme du second degré 4k² + bk + c ; avec 41 au centre, une diagonale entière donne les valeurs de n² + n + 41 (Euler), premier pour tout n de 0 à 39. Démontré : il existe une infinité de nombres premiers ; leur densité autour de N est voisine de 1/ln N (théorème des nombres premiers, 1896 : Hadamard et de la Vallée Poussin), et la part de premiers jusqu'à N est donc voisine de la moyenne de 1/ln k pour 2 ≤ k ≤ N : 12,4 % prévus, 12,3 % observés jusqu'à 10 201 ; sauf 2, tous les premiers sont impairs, donc une case sur deux, en damier, est vide ; aucun polynôme non constant à coefficients entiers ne donne que des nombres premiers. Conjecturé : la richesse de chaque diagonale (Hardy et Littlewood, 1923) ; on ne sait même pas démontrer que n² + n + 41 donne une infinité de premiers.",
  piege: "Voir des diagonales ne permet pas de prédire les premiers : même la plus riche garde des trous, et n² + n + 41 échoue dès n = 40, car 40² + 40 + 41 = 41². Et « au hasard, rien ne s'aligne » est trop simple : un tirage parmi les seuls impairs montre déjà des diagonales, et, avec 1 au centre, un tirage parmi les nombres non divisibles par 2, 3 ou 5 en montre presque autant que les premiers.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), G = {}, tick = D.clock();
    var sl = k.slider("Côté du carré (cases)", 5, SM, 2, 101, "", stop), ce = k.seg("Nombre au centre", [[1, "1"], [41, "41"]], 1, function(){ stop(); st.sel = -1; masques(); });
    var cm = k.seg("Comparer avec", [["non", "rien"], ["alea", "le hasard, même densité"], ["imp", "le hasard, impairs seuls"], ["cop", "le hasard, sans multiples de 2, 3 et 5"]], "non", stop), eu = k.toggle("Suivre n² + n + 41", false, function(){ stop(); st.sel = -1; });
    k.button("Dérouler la spirale ▶", function(){ stop(); st.sel = -1; st.rol = 0; }, true);
    k.button("Autre tirage au hasard", function(){ stop(); st.seed = Math.floor(Math.random() * 4294967296); masques(); if (cm.value === "non") cm.set("alea"); });
    var demo = D.demo(k, function(){ st.seed = 41; drive(0); });
    var ro = k.readouts(["Entiers affichés", "Nombres premiers", "Part de premiers", "Prévu (moyenne de 1/ln k)", "Case choisie", "Sa diagonale la plus riche"]);
    k.note("Courbe « prévu » : moyenne de 1/ln k pour tous les entiers k déjà écrits. Tirage au hasard « même densité » : chaque entier N ≥ 3 est allumé avec la probabilité 1/ln N. « Impairs seuls » : seuls les impairs peuvent s'allumer, avec la probabilité 2/ln N (au plus 1). « Sans multiples de 2, 3 et 5 » : même idée, probabilité 3,75/ln N (au plus 1), car sur 30 entiers de suite, 8 seulement restent possibles ; avec 41 au centre, ce hasard s'aligne aussi, mais bien moins, car n² + n + 41 évite en plus les multiples de 7, 11… jusqu'à 37. Une diagonale est riche quand ses nombres évitent les multiples de 3, 5, 7… Les diagonales comparées ont au moins la moitié du côté du carré. Prendre la plus riche parmi beaucoup de diagonales avantage aussi le hasard : c'est pour cela qu'on lui applique la même règle.", "");
    var st = {side: 7, cnt: 1, cx: 0, cy: 0, div: 1, seed: 41, sel: -1, rol: 1, M: null, A: null, I: null, B: null, P: null, Q: null, L1: false, key: "", ne: -1, hi: 0, info: "", dr: null, C: {}};
    function stop(){ demo.stop(); st.rol = 1; }
    function masques(){ var a = +ce.value, key = a + ":" + st.seed; if (st.key === key) return; st.key = key; st.C = {}; var r = mhRng(st.seed), i, N, u; st.M = new Uint8Array(NC); st.A = new Uint8Array(NC); st.I = new Uint8Array(NC); st.B = new Uint8Array(NC); st.P = new Uint16Array(NC + 1); st.Q = new Float64Array(NC + 1);   /* P : nombre de premiers parmi les i premières cases ; Q : somme des 1/ln k */
      for (i = 0; i < NC; i++){ N = a + i; st.M[i] = PR[N]; st.P[i + 1] = st.P[i] + PR[N]; st.Q[i + 1] = st.Q[i] + (N > 1 ? 1 / Math.log(N) : 0); u = r(); if (N > 6) st.B[i] = N % 2 && N % 3 && N % 5 && u < 3.75 / Math.log(N) ? 1 : 0; if (N > 2){ st.A[i] = u < 1 / Math.log(N) ? 1 : 0; st.I[i] = N % 2 && u < 2 / Math.log(N) ? 1 : 0; } } }
    /* statistiques du carré affiché, gardées en mémoire */
    function stat(n){ if (!st.C[n]){ var mn = Math.ceil(n / 2), T = diags(st.M, n, 3); st.C[n] = {p: st.P[n * n], T: T, M: T.filter(function(z){ return z.n >= mn; }), A: diags(st.A, n, mn)[0], I: diags(st.I, n, mn)[0], B: diags(st.B, n, mn)[0]}; } return st.C[n]; }
    /* démo : la caméra suit la spirale (L = côté du carré déjà écrit, une case de marge autour), recul, diagonales, hasard, puis 41 au centre */
    var TB = 3.4, TC = 7.2, TH = 8.6, TD = 11.2, TE = 15.6, TR = 17.1, TX = 21.4, TZ = 23.8, TF = 26.6, TG = 30.6;
    function drive(t){ var e, L, f; st.sel = -1; st.rol = 1; st.cx = st.cy = 0; st.hi = 0; st.ne = -1; ce.set(t < TE ? 1 : 41); masques(); cm.set(t >= TD && t < TE ? "alea" : "non"); eu.set(t >= TE); st.div = t < TD ? 1 : t < TE ? D.lerp(1, 0.5, D.ease(D.u(t, TD + 0.1, TD + 1.3))) : 1;
      if (t < TE){ L = t < TB ? Math.sqrt(1 + 48 * Math.pow(t / TB, 1.35)) : 7 * Math.pow(101 / 7, D.ease(D.u(t, TB, TC))); f = D.u(t, TC, TC + 0.4); st.hi = D.u(t, TH, TH + 0.5) * (1 - D.u(t, TD - 0.3, TD)); st.info = t < TH ? "def" : t < TD ? "diag" : "cmp"; }
      else { e = t < TR ? 0 : t < TX ? 1 + 38 * Math.pow(D.u(t, TR + 0.6, TX - 0.3), 1.3) : t < TZ ? 40 : D.lerp(41, 100, D.ease(D.u(t, TZ, TZ + 1.4))); st.ne = Math.floor(e + 1e-6); L = Math.min(101, t < TR ? D.lerp(1.5, 2.5, D.u(t, TE, TR)) : e + 2.5); f = D.u(t, TZ + 1.4, TZ + 1.8); st.info = t < TF ? "eul" : "sait"; }
      st.L1 = L >= 101; st.cnt = L * L; st.side = L + 2 * (1 - D.ease(f)); sl.set(Math.round((L - 1) / 2) * 2 + 1); return t > TG; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), inn = D.inBox(G.q, p), i = -1, s = G.s, nd = inn && cm.value !== "non" && Math.abs(p.x - G.xd) < 16;
      if (inn){ var gx = Math.floor((p.x - G.ox) / s + 0.5), gy = Math.floor((p.y - G.oy) / s + 0.5); if (Math.abs(gx) <= HF && Math.abs(gy) <= HF){ i = IX[(gy + HF) * SM + gx + HF]; if (i >= st.cnt) i = -1; } }
      if (type === "move"){ c.cv.style.cursor = nd ? "ew-resize" : i >= 0 ? "pointer" : "default"; return; }
      if (type === "down" && inn) st.dr = {x: p.x, y: p.y, cx: st.cx, cy: st.cy, div: nd, mv: 0};
      if (type === "drag" && st.dr){ st.dr.mv = Math.max(st.dr.mv, Math.hypot(p.x - st.dr.x, p.y - st.dr.y)); if (st.dr.div){ stop(); st.div = D.clamp((p.x - G.q[0]) / (G.q[2] - G.q[0]), 0.02, 0.98); } }
      if (type === "up"){ if (st.dr && !st.dr.div && st.dr.mv < 7 && i >= 0){ stop(); eu.set(false); st.sel = i === st.sel ? -1 : i; } st.dr = null; } });
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), q = W < 440 ? 303 : 404, x0 = Math.round((W - q) / 2), y0 = 97, a = +ce.value, n = sl.value, t = demo.t, dm = demo.on, i, x, y, v, info = dm ? st.info : st.rol < 1 ? "def" : st.sel >= 0 ? "sel" : cm.value !== "non" ? "cmp" : eu.value ? "eul" : "def";
      var side = st.side, s = q / side, cnt = Math.floor(st.cnt), ox = x0 + q / 2 - st.cx * s, oy = y0 + q / 2 - st.cy * s, full = Math.min(n * n, NC), xd = x0 + q * st.div, Q = st.div < 0.999 ? ({imp: st.I, cop: st.B}[cm.value] || st.A) : null; if (Q && s > 9) xd = ox + (Math.round((xd - ox) / s - 0.5) + 0.5) * s;   /* la ligne de partage passe entre deux cases */
      G = {q: [x0, y0, x0 + q, y0 + q], s: s, ox: ox, oy: oy, xd: xd};
      var ST = info === "def" || info === "eul" && dm ? null : stat(n), fini = dm ? st.L1 : cnt >= full, lus = fini || s <= 14 ? Math.min(cnt, NC) : Math.max(1, Math.floor(st.cnt - 0.6)), np = st.P[lus];   /* lus : cases dont le nombre est déjà écrit */
      var ne = eu.value ? (dm ? st.ne : Math.floor((Math.sqrt(Math.max(1, 4 * (a + cnt - 1) - 163)) - 1) / 2)) : -1, sans41 = !dm && eu.value && a + cnt - 1 < 41; if (sans41) ne = -1;
      var petit = n < 41, mnc = a === 1 ? 71 : 41, nv = ne * ne + ne + 41, best = null, sd = null;
      if (st.sel >= 0){ v = a + st.sel; sd = ST.T.filter(function(z){ return z.z === (z.j ? PX[st.sel] + PY[st.sel] : PX[st.sel] - PY[st.sel]); })[0]; }
      /* ---- bandeau ---- */
      var big, sm, chip = null; function pct(z){ return D.fx(100 * z.k / z.n, 0) + "\u00a0%"; }
      if (dm && t < 2){ big = "Où sont les nombres premiers ?"; sm = ["on écrit les entiers en spirale, en partant de 1", "on écrit les entiers en spirale"]; }
      else if (info === "sel"){ big = [[D.fx(v, 0), D.INK], [PR[v] ? " est premier" : v === 1 ? " n'est pas premier" : " = " + facteurs(v), PR[v] ? D.BLUE : D.INK]]; sm = ["sa diagonale : " + sd.k + (sd.k > 1 ? " premiers" : " premier") + " sur " + sd.n + " cases (" + pct(sd) + ")"]; }
      else if (dm && t >= TE && t < TR){ big = "41 au centre"; sm = ["même spirale, mais on part de 41"]; }
      else if (info === "eul" || info === "sait"){ var ko = dm && info === "eul" && t >= TX && t < TZ; big = ko ? [["1\u202f681 = 41 × 41", D.RED]] : dm && t >= TX || !dm ? [["n² + n + 41", D.OTX]] : [[D.fx(nv, 0), D.OTX], [" est premier", D.INK]];
        sm = ko ? ["n = 40 : premier échec après 40 nombres premiers de suite", "n = 40 : premier échec, après 40 réussites"] : dm && t < TX ? ["n² + n + 41 pour n = " + ne + " : " + (ne + 1) + (ne ? " premiers de suite" : " premier"), "n² + n + 41, n = " + ne] : info === "sait" ? ["ce qui est démontré, et ce qui ne l'est pas"] : sans41 ? ["41 n'est pas encore dans le carré"] : ["premier pour n = 0 à 39, puis il y a des trous", "premier de n = 0 à n = 39"]; }
      else if (info === "cmp" && petit){ big = "Carré trop petit"; sm = ["choisis au moins " + mnc + " cases de côté pour comparer", "prends au moins " + mnc + " cases de côté"]; }
      else if (info === "cmp" && dm && t < TD + 1.3){ big = "Et au hasard ?"; sm = ["même spirale, même densité"]; }
      else if (info === "cmp"){ var R = {alea: ST.A, imp: ST.I, cop: ST.B}[cm.value], net = ST.M[0].k / ST.M[0].n - R.k / R.n >= 0.05; big = [[pct(ST.M[0]), D.BLUE], [" contre ", D.INK], [pct(R), cm.value === "alea" ? VIO : VIC]];
        sm = n < mnc ? ["carré trop petit pour conclure : prends au moins " + mnc + " cases", "carré trop petit pour conclure"] : cm.value === "cop" ? (a !== 1 ? (W < 440 ? ["n² + n + 41 évite aussi 7, 11… jusqu'à 37"] : ["le hasard s'aligne bien moins : n² + n + 41 évite aussi 7, 11… 37"]) : ["1 au centre, sans multiples de 2, 3, 5 : ça s'aligne aussi", "sans multiples de 2, 3, 5 : ça s'aligne aussi", "sans 2, 3, 5 : ça s'aligne aussi"]) : !net ? ["écart trop faible pour conclure"] : cm.value === "imp" ? ["hasard parmi les impairs : des alignements, plus pauvres", "hasard, impairs : lignes plus pauvres"] : ["au hasard, même densité : aucune ligne nette", "au hasard : aucune ligne nette"]; }
      else if (info === "diag"){ big = [["Des diagonales !", D.OTX]]; sm = [ST.M[0].k + " premiers sur " + ST.M[0].n + " cases : " + pct(ST.M[0]) + ", contre " + D.pc(np / cnt) + " en moyenne", pct(ST.M[0]) + " de premiers, contre " + D.pc(np / cnt)]; }
      else { big = [[D.fx(np, 0) + (np > 1 ? " nombres premiers" : " nombre premier"), D.BLUE]]; sm = !dm && petit ? ["recule : les diagonales n'apparaissent qu'à grande échelle", "recule pour voir les diagonales"] : [dm && t > TC - 1 || !dm ? "ils semblent s'aligner sur des diagonales" : "sur les " + D.fx(lus, 0) + " entiers déjà écrits", "ils semblent s'aligner"]; if (a !== 1) sm = ["entiers de " + a + " à " + D.fx(a + lus - 1, 0)]; }
      D.head(ctx, W, big, sm, chip);
      /* ---- spirale ---- */
      D.card(ctx, 10, 90, W - 20, q + 14); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, q, q); ctx.clip();
      var age = fini ? 1e9 : st.cnt, cB = D.nt(ctx, "#1f55a8"), cV = D.nt(ctx, cm.value === "imp" || cm.value === "cop" ? VIC : VIO), cO = dk ? "#ffb347" : "#e07b12", cR = dk ? "#ff5247" : ROU, k0 = Math.floor((Math.sqrt(cnt) - 1) / 2), k1 = 2 * k0 + 1, fond = dk ? "#1b2b45" : "#eaeff6", dim = info === "diag" ? 1 - 0.72 * st.hi : info === "sel" || ne >= 0 || info === "cmp" && !petit ? 0.3 : 1;
      D.raw(ctx, function(){
        ctx.fillStyle = fond; ctx.beginPath(); ctx.rect(ox - k1 * s / 2, oy - k1 * s / 2, k1 * s, k1 * s); for (i = k1 * k1; i < cnt && i < NC; i++) ctx.rect(ox + (PX[i] - 0.5) * s, oy + (PY[i] - 0.5) * s, s + 0.3, s + 0.3); ctx.fill();
        /* cases proches : quadrillage blanc et fil de la spirale */
        var vis = [], ra = Math.ceil(side / 2) + 1, gros = D.u(s, 9, 20); if (gros > 0) for (y = -ra; y <= ra; y++) for (x = -ra; x <= ra; x++) if (Math.abs(x) <= HF && Math.abs(y) <= HF){ i = IX[(y + HF) * SM + x + HF]; if (i < cnt) vis.push(i); }
        if (gros > 0){ ctx.globalAlpha = gros; ctx.strokeStyle = dk ? "#16243a" : "#ffffff"; ctx.lineWidth = 1.4; ctx.beginPath(); vis.forEach(function(j){ ctx.rect(ox + (PX[j] - 0.5) * s, oy + (PY[j] - 0.5) * s, s, s); }); ctx.stroke(); ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(95,111,140,.32)"; ctx.lineWidth = Math.max(1.5, s * 0.06); ctx.lineCap = "round"; ctx.beginPath(); vis.forEach(function(j){ if (j){ ctx.moveTo(ox + PX[j - 1] * s, oy + PY[j - 1] * s); ctx.lineTo(ox + PX[j] * s, oy + PY[j] * s); } }); ctx.stroke(); ctx.globalAlpha = 1; }
        function carres(L, col, al, w){ ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); L.forEach(function(j){ var g = s * w * (s > 14 ? D.lerp(0.3, 1, D.ease(D.u(age - j, 0, 2.5))) : 1); if (s > 9) (ctx.roundRect ? ctx.roundRect(ox + PX[j] * s - g / 2, oy + PY[j] * s - g / 2, g, g, g * 0.18) : ctx.rect(ox + PX[j] * s - g / 2, oy + PY[j] * s - g / 2, g, g)); else ctx.rect(ox + PX[j] * s - g / 2, oy + PY[j] * s - g / 2, g, g); }); ctx.fill(); ctx.globalAlpha = 1; }
        /* diagonales allumées : les trois plus riches, celle de la case choisie, ou la plus riche de chaque côté de la ligne de partage */
        var W0 = s > 9 ? 0.84 : 0.9, La = [], Lh = [], Ld = [], Lx = [], Lm = [], Lr = [], Ls = [], cmp = info === "cmp" && !petit, dg = info === "diag" || cmp ? ST.M.slice(0, 1) : sd ? [sd] : [], dr = cmp ? {alea: ST.A, imp: ST.I, cop: ST.B}[cm.value] : null, h2 = (side + 1) / 2; if (info === "diag") ST.M.some(function(z){ if (dg.every(function(w){ return w.j !== z.j || Math.abs(w.z - z.z) > 6; })) dg.push(z); return dg.length > 2; });
        for (i = 0; i < cnt && i < NC; i++){ x = PX[i]; y = PY[i]; if (Math.abs(x) > h2 || Math.abs(y) > h2) continue; v = a + i; var on = st.M[i], od = dg.length && dg.some(function(z){ return (z.j ? x + y : x - y) === z.z; }), m = -1; if (ne >= 0 && v >= 41){ m = Math.round((Math.sqrt(4 * v - 163) - 1) / 2); if (m * m + m + 41 !== v || m > ne) m = -1; }
          if (Q && ox + x * s >= xd){ if (dr && (dr.j ? x + y : x - y) === dr.z) (Q[i] ? Lr : Ls).push(i); else if (Q[i]) Lh.push(i); continue; } if (m >= 0) (on ? Ld : Lx).push(i); else if (od) (on ? Ld : Lm).push(i); else if (on) La.push(i); }
        carres(La, cB, dim, W0); carres(Lh, cV, dim, W0); if (Ls.length) carres(Ls, cV, cm.value === "alea" ? 0.1 : 0.24, W0); carres(Lr, cV, cm.value === "alea" ? 0.55 : 1, W0);   /* même densité : « aucune ligne nette », donc rien de souligné */ if (Lm.length) carres(Lm, cO, 0.32 * (info === "diag" ? st.hi : 1), W0); carres(Ld, info === "diag" ? cB : cO, 1, W0); if (info === "diag") carres(Ld, cO, st.hi, W0); carres(Lx, cR, 1, W0);
        /* nombres, quand la case est assez grande */
        var fs = Math.min(21, s * 0.4); if (fs > 11.5) vis.forEach(function(j){ if (Math.max(Math.abs(PX[j]), Math.abs(PY[j])) > (side - 1) / 2 + 0.1) return; var w = String(a + j), f = Math.min(fs, s * 0.8 / (w.length * 0.6)), dd = Q && ox + PX[j] * s >= xd, hl = dd ? Q[j] : st.M[j] || Lx.indexOf(j) >= 0; if (f < 11.2) return; ctx.globalAlpha = D.u(fs, 11.5, 13.5) * D.u(age - j, 1.2, 2); D.T(ctx, w, ox + PX[j] * s, oy + PY[j] * s + 0.5, {s: f, w: hl ? 800 : 600, c: hl ? (dim < 0.6 && Ld.indexOf(j) < 0 && Lx.indexOf(j) < 0 && Lr.indexOf(j) < 0 ? (dk ? "#cfdcf2" : "#1b2f4d") : dk && !dd ? "#0d1421" : "#ffffff") : dk ? "#8fa3c2" : "#7d899a", halo: hl ? null : fond, hw: s * 0.16}); ctx.globalAlpha = 1; });
        if (st.sel >= 0){ ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 2.4; var g2 = Math.max(s, 9); ctx.strokeRect(ox + PX[st.sel] * s - g2 / 2, oy + PY[st.sel] * s - g2 / 2, g2, g2); }
        /* tête de la spirale */
        if (!fini && s > 9){ i = Math.min(NC - 1, cnt); var f1 = st.cnt - cnt, px = D.lerp(PX[i - 1], PX[i], f1), py = D.lerp(PY[i - 1], PY[i], f1); D.disc(ctx, ox + px * s, oy + py * s, Math.max(4, s * 0.12), cO); }
        if (Q){ ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xd, y0); ctx.lineTo(xd, y0 + q); ctx.stroke(); }
      });
      if (Q){ D.dot(ctx, xd, y0 + q / 2, D.INK, 8); D.raw(ctx, function(){ D.line(ctx, [[xd - 3.4, y0 + q / 2 - 3], [xd - 5.4, y0 + q / 2], [xd - 3.4, y0 + q / 2 + 3]], "#13233a", 1.4); D.line(ctx, [[xd + 3.4, y0 + q / 2 - 3], [xd + 5.4, y0 + q / 2], [xd + 3.4, y0 + q / 2 + 3]], "#13233a", 1.4); }); }
      ctx.restore();
      if (Q && s * 0.4 <= 11.5){ var tR = {alea: "au hasard", imp: "hasard, impairs", cop: "sans 2, 3, 5"}[cm.value] || "au hasard", w1 = D.tagW(ctx, "premiers", 13), w2 = D.tagW(ctx, tR, 13); if (xd - x0 > w1 + 12) D.tag(ctx, "premiers", x0 + 6, y0 + 17, {s: 13, a: "left", bg: "#1f55a8"}); if (x0 + q - xd > w2 + 12) D.tag(ctx, tR, x0 + q - 6, y0 + 17, {s: 13, a: "right", bg: cm.value === "alea" ? VIO : "#7a5bd0"}); }
      /* ---- cadre du bas ---- */
      var yi = 90 + q + 22, hi = 610 - yi, xl = 24, wl = W - 48; D.card(ctx, 10, yi, W - 20, hi);
      function lignes(L){ var p = Math.min(30, (hi - 14) / L.length), yy = yi + hi / 2 - p * (L.length - 1) / 2; L.forEach(function(z, j){ D.fit(ctx, z[0], xl, yy + j * p, wl, {s: 14.5, w: z[2] || 700, c: z[1] || D.INK, a: "left"}); }); }
      if (info === "def"){   /* part de premiers jusqu'à N (trait plein) et valeur prévue, moyenne de 1/ln k pour k ≤ N (pointillé), tracées pendant que la spirale s'écrit ; abscisse logarithmique */
        var Nb = a + lus - 1, xR = W - (mob ? 122 : 166), hh = !dm && hi > 130 ? 26 : 0, gr = D.plot(ctx, {L: 62, R: xR, T: yi + 16, B: yi + hi - 24 - hh, x0: 1, x1: a === 1 && n <= 101 ? 4.05 : 4.65, y0: 0, y1: 0.65, xt: [[1, "10"], [2, "100"], [3, mob ? null : "1\u202f000"], [4, "10\u202f000"]], yt: [[0, "0"], [0.25, hi > 130 ? "25\u00a0%" : null], [0.5, "50\u00a0%"]]}), P1 = [], P2 = [], z, N, l0 = Math.log10(Math.max(10, a + 9)), l1 = Math.log10(Math.max(1, Nb)), d0 = np / lus, d1 = st.Q[lus] / lus;
        for (i = 0; i <= 90 && l1 > l0; i++){ z = l0 + (l1 - l0) * i / 90; N = Math.min(Nb, Math.round(Math.pow(10, z))); P1.push([gr.X(z), gr.Y(st.P[N - a + 1] / (N - a + 1))]); P2.push([gr.X(z), gr.Y(st.Q[N - a + 1] / (N - a + 1))]); }
        if (P1.length){ D.line(ctx, P2, D.INK, 1.8, [5, 4]); D.line(ctx, P1, D.BLUE, 3); D.disc(ctx, P1[90][0], P1[90][1], 4, D.BLUE); }
        var xt = xR + 14, m2 = (gr.T + gr.B) / 2; D.line(ctx, [[xt, m2 - 15], [xt + 16, m2 - 15]], D.BLUE, 3); D.line(ctx, [[xt, m2 + (mob ? 21 : 13)], [xt + 16, m2 + (mob ? 21 : 13)]], D.INK, 1.8, [5, 4]);
        if (mob){ D.T(ctx, "observé", xt + 22, m2 - 15, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, D.pc(d0), xt + 22, m2 + 2, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "prévu", xt + 22, m2 + 21, {s: 13.5, w: 800, a: "left"}); D.T(ctx, l1 > l0 ? D.pc(d1) : "—", xt + 22, m2 + 38, {s: 13.5, w: 800, a: "left"}); }
        else { D.T(ctx, "observé " + D.pc(d0), xt + 22, m2 - 15, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "prévu " + (l1 > l0 ? D.pc(d1) : "—"), xt + 22, m2 + 13, {s: 13.5, w: 800, a: "left"}); }
        D.T(ctx, "part de premiers", xR - 3, gr.T + 2, {s: 12.5, w: 700, c: D.MUT, a: "right", halo: true}); D.T(ctx, "N", xR + 26, gr.B + 11, {s: 13, w: 800, a: "left"});
        if (hh) D.fit(ctx, ["clique une case : son nombre et sa diagonale"], xl, yi + hi - 16, wl, {s: 13.5, w: 700, c: D.MUT, a: "left"}); }
      if (info === "sel"){ lignes([[["place dans la spirale : case n° " + D.fx(st.sel + 1, 0) + " (centre : " + a + ")", "case n° " + D.fx(st.sel + 1, 0) + " de la spirale"]], [["en orange, la plus riche de ses deux diagonales : " + pct(sd), "la plus riche de ses diagonales : " + pct(sd)], D.OTX, 800], [["moyenne du carré affiché : " + D.pc(ST.p / full), "moyenne du carré : " + D.pc(ST.p / full)], D.MUT]]); }
      if (info === "cmp" && petit) lignes([[["sur un petit carré, une diagonale a trop peu de cases", "trop peu de cases par diagonale"]], [["agrandis le carré avec le curseur"], D.MUT]]); else if (info === "diag" || info === "cmp"){ var Bz = [["premiers", ST.M[0], D.BLUE]], moy = ["moyenne", {k: ST.p, n: full}, D.MUT]; if (info === "cmp" && !(dm && t < TD + 1.3)) Bz.push(cm.value === "imp" ? ["hasard, impairs", ST.I, VIC] : cm.value === "cop" ? ["sans 2, 3, 5", ST.B, VIC] : ["au hasard", ST.A, VIO]); Bz.push(moy);
        D.fit(ctx, ["cases allumées sur la diagonale la plus riche", "diagonale la plus riche : cases allumées"], xl, yi + 15, wl, {s: 13.5, w: 800, a: "left"}); var bh = Math.min(hi > 130 ? 40 : 24, (hi - 38) / Bz.length), xb = xl + 112, lb = W - 72 - xb;   /* lb : 100 % */
         Bz.forEach(function(z, j){ var yy = yi + (hi > 130 ? 32 : 27) + bh * (j + 0.5), fr = z[1].k / z[1].n, wm = lb * fr; ctx.fillStyle = D.rgba(D.MUT, 0.13); D.rr(ctx, xb, yy - bh * 0.3, lb, bh * 0.6, 3); ctx.fill(); D.T(ctx, z[0], xl, yy, {s: 13, w: 700, a: "left", c: z[2]}); ctx.fillStyle = z[2]; D.rr(ctx, xb, yy - bh * 0.3, Math.max(3, wm), bh * 0.6, 3); ctx.fill(); var tp = D.fx(100 * fr, 0) + "\u00a0%"; D.T(ctx, tp, xb + (wm < lb && wm + 9 + D.tw(ctx, tp, 13.5, 800) > lb ? lb : wm) + 7, yy + 0.5, {s: 13.5, w: 800, a: "left", c: z[2]}); });
        if (hi > 130 && a !== 1 && info === "cmp" && cm.value === "cop") D.fit(ctx, ["le hasard s'aligne, mais bien moins"], xl, yi + hi - 20, wl, {s: 13.5, w: 700, a: "left"}); }

      if (info === "eul"){ var N1 = D.clamp(ne, -1, 100), ok = 0, wb = wl / 101; for (i = 0; i <= N1; i++) if (PR[i * i + i + 41]) ok++; D.fit(ctx, N1 < 0 ? ["agrandis le carré : au moins 7 cases de côté", "prends au moins 7 cases de côté"] : N1 ? [ok + " nombres premiers pour n = 0 à " + N1, ok + " premiers pour n = 0 à " + N1] : ["1 nombre premier pour n = 0"], xl, yi + 20, wl, {s: 14.5, w: 800, c: D.OTX, a: "left"});
        D.raw(ctx, function(){ for (i = 0; i <= 100; i++){ var pr = PR[i * i + i + 41]; ctx.fillStyle = i > N1 ? (dk ? "#22344f" : "#e3e9f1") : pr ? cO : cR; ctx.fillRect(xl + i * wb + 0.4, yi + 36 + (i > N1 || pr ? 0 : -3), wb - 0.8, i > N1 || pr ? 20 : 26); } }); [0, 20, 40, 60, 80, 100].forEach(function(z){ D.T(ctx, z ? z : "n = 0", xl + (z + 0.5) * wb, yi + 70, {s: 12.5, w: 700, c: D.MUT, a: z ? z === 100 ? "right" : "center" : "left"}); });
        if (hi > 130 && N1 >= 0) lignes2([["valeur suivante : " + (N1 < 100 ? "n = " + (N1 + 1) : "au-delà de n = 100, encore des trous"), N1 < 100 ? "à la suite : n = " + (N1 + 1) : "au-delà : encore des trous"], ["en rouge : les valeurs non premières"]]); }
      function lignes2(L){ L.forEach(function(z, j){ D.fit(ctx, z, xl, yi + 104 + j * 28, wl, {s: 13.5, w: 700, c: j ? (dk ? D.RED : ROU) : D.INK, a: "left"}); }); }
      if (info === "sait"){ var CO = [["démontré : ", "il y a une infinité de premiers", D.GREEN], ["pas démontré : ", "une infinité sur cette diagonale", D.OTX]], un = CO.every(function(z){ return D.tw(ctx, z[0] + z[1], 15, 800) <= wl; }), pas = hi / 2; CO.forEach(function(z, j){ var yy = yi + pas * (j + 0.5); if (un) D.seg(ctx, [[z[0], z[2]], [z[1], D.INK]], xl, yy + (j ? -5 : 5), 15, "left"); else { D.T(ctx, z[0], xl, yy - 12, {s: 15, w: 800, c: z[2], a: "left"}); D.fit(ctx, [z[1]], xl, yy + 12, wl, {s: 15, w: 800, a: "left"}); } }); }
      V.end();
      ro.set(0, D.fx(lus, 0)); ro.set(1, D.fx(np, 0)); ro.set(2, D.pc(np / lus)); ro.set(3, lus > 9 ? D.pc(st.Q[lus] / lus) : "—"); ro.set(4, st.sel >= 0 ? D.fx(a + st.sel, 0) + (PR[a + st.sel] ? " (premier)" : "") : "—"); ro.set(5, sd ? sd.k + (sd.k > 1 ? " premiers" : " premier") + " sur " + sd.n : "—");
    }
    drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), n = sl.value, f = 1 - Math.exp(-dt * 7);
      if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; drive(0); } }
      else { masques(); if (st.sel >= n * n) st.sel = -1; if (st.rol < 1) st.rol = Math.min(1, st.rol + dt / 5); st.cnt = st.rol < 1 ? 1 + (n * n - 1) * Math.pow(st.rol, 2.6) : n * n; if (st.rol < 1) st.side = Math.min(n, Math.sqrt(st.cnt) + 2); else { st.side += (n - st.side) * f; if (Math.abs(n - st.side) < 0.02) st.side = n; } if (!st.dr || !st.dr.div){ if (cm.value === "non") st.div += (1 - st.div) * f; else if (st.div > 0.985) st.div = 0.97; if (cm.value !== "non" && !st.pose && st.div > 0.5) st.div += (0.5 - st.div) * f; if (Math.abs(st.div - 0.5) < 0.004) st.pose = true; } else st.pose = true; if (cm.value === "non"){ st.pose = false; if (st.div > 0.998) st.div = 1; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();   /* au repos, plus de dessin inutile */
  }
});
})();

/* 13 ---------------------------------------------------------------- phyllotaxie */
function phylloSpirals(alphaDeg, N){
  var a = alphaDeg / 360, R = 1, best = 1, rec = [], bestq = null;
  for (var q = 1; q <= 233; q++){ var d = q * a, dl = Math.abs(d - Math.round(d)); if (dl < best - 1e-9){ best = dl; var L = Math.hypot(R * q / (2 * N), TAU * R * dl); rec.push({q: q, L: L, dl: dl}); if (dl < 1e-6) break; } }
  rec.sort(function(x, y){ return x.L - y.L; });
  if (rec[0].dl < 1e-6) return [rec[0].q];
  return [rec[0].q, rec[1].q].sort(function(x, y){ return x - y; });
}
/* <v8 um-c11-phyllotaxie> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un vrai tournesol ; les graines se posent une à une, chacune tournée de α par rapport à la précédente */
var H = 620, TAU = 6.283185307, OR = 137.50776405, PHI = (1 + Math.sqrt(5)) / 2, RG = 0.82;
SFA.sim({
  id: "um-c11-phyllotaxie", ch: "c11", tag: "Nombre d'or · botanique",
  titre: "Le tournesol et l'angle d'or",
  resume: "Chaque graine est placée à 137,5° de la précédente : 0,2° de moins suffit pour que des trous apparaissent.",
  but: "Glisse sur la fleur pour changer l'angle au centième de degré, ou déplace le curseur de la carte. À 137,51° les graines se tassent sans trou ; ailleurs, des rayons et des vides apparaissent. Colore selon n mod q pour voir les spirales.",
  aRetenir: "Dans le modèle de Vogel (1979), la graine n est placée à l'angle n·α et à la distance c√n du centre. L'angle d'or α = 360°·(1 − 1/φ) = 137,5077…° (φ = (1 + √5)/2) est le plus « irrationnel » des angles : c'est lui qui répartit le mieux les graines. Les spirales visibles se comptent en nombres de Fibonacci consécutifs (13 et 21, 21 et 34, 34 et 55…), car ce sont les dénominateurs des meilleures approximations rationnelles de α/360°.",
  piege: "Avec un angle rationnel (90°, 120°, 144°…) les graines s'alignent sur quelques rayons et il reste des vides : la nature n'est pas « magique », c'est un problème d'empilement.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = null, mem = {}, al = OR, sh = 600, pousse = 0;
    var ang = k.slider("Angle de divergence α", 90, 180, 0.01, 137.51, "°", stop), Nn = k.slider("Nombre de graines", 50, 1500, 10, 600, "", stop);
    var col = k.seg("Colorier selon n mod q", [[0, "dégradé"], [13, "q = 13"], [21, "q = 21"], [34, "q = 34"], [55, "q = 55"]], 0, stop);
    k.button("▶ Faire pousser", function(){ stop(); sh = 1; pousse = 1; }, true);
    [["Angle d'or 137,51°", 137.51], ["137,3°", 137.3], ["137,7°", 137.7], ["90°", 90], ["120°", 120], ["144°", 144], ["150°", 150]].forEach(function(p){ k.button(p[0], function(){ stop(); ang.set(p[1]); lire(); }); });
    var demo = D.demo(k, function(){ col.set(0); Nn.set(600); drive(0); }), ro = k.readouts(["Angle α", "Écart à l'angle d'or", "Spirales visibles (aux trois quarts du rayon)", "Disque rempli"]), nt = D.note(k);
    function lire(){ al = +ang.value; if (!pousse) sh = +Nn.value; }
    function stop(){ if (demo.on){ demo.stop(); ang.set(Math.round(al * 100) / 100); } pousse = 0; lire(); }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ al = t < 13.4 ? OR : t < 16.6 ? D.lerp(OR, 137.3, D.ease(D.u(t, 13.4, 14.4))) : t < 20.6 ? 90 : OR;
      sh = t < 3.1 ? 600 : t < 8.8 ? 1 + 9 * D.u(t, 3.3, 8.4) : t < 16.6 ? 10 * Math.pow(60, D.ease(D.u(t, 8.8, 11.2))) : t < 20.6 ? 4 * Math.pow(150, D.ease(D.u(t, 16.6, 18.6))) : 4 * Math.pow(150, D.ease(D.u(t, 20.6, 22.4))); var q = Math.round(al * 100) / 100; if (+ang.value !== q) ang.set(q); if (+Nn.value !== 600) Nn.set(600); }
    var TI = [[0, "Où poser la graine suivante ?", ""],
      [3.1, [["Chaque graine tourne de "], ["137,5°", "#0f7a5c"]], "par rapport à la précédente"],
      [11.2, [["137,5° : "], ["aucun trou", "#0f7a5c"]], "%"],
      [14.3, [["137,3° : "], ["des trous", "#c8372d"]], ["0,2° de moins, et 21 bras se séparent", "0,2° de moins suffit"]],
      [16.6, [["90° : "], ["quatre rayons", "#c8372d"]], ["tous les quatre pas, on retombe sur la même direction", "la graine 5 retombe derrière la 1"]],
      [20.6, [["Toujours le même angle : "], ["137,5°", "#0f7a5c"]], "s"]];
    /* part du disque couverte par les graines (toutes de rayon 0,82 c) : comptage sur une grille fine */
    var GR = new Uint8Array(102400), cv = {k:""};
    function couvre(a, n){ n = Math.floor(n); var key = a.toFixed(3) + "/" + n; if (cv.k === key) return cv.v; var i, x, y, r = RG / Math.sqrt(n) * 160, s = 0, tot = 0; GR.fill(0); for (i = 1; i <= n; i++){ var q = Math.sqrt((i - 0.5) / n) * 160, th = i * a * TAU / 360 + 0.37, X = 160 + q * Math.cos(th), Y = 160 + q * Math.sin(th); for (y = Math.max(0, Math.ceil(Y - r - 0.5)); y <= Math.min(319, Y + r - 0.5); y++){ var d = y + 0.5 - Y, w = r * r - d * d; if (w <= 0) continue; w = Math.sqrt(w); for (x = Math.max(0, Math.ceil(X - w - 0.5)); x <= Math.min(319, X + w - 0.5); x++) GR[y * 320 + x] = 1; } }
      for (y = 0; y < 320; y++) for (x = 0; x < 320; x++) if ((x - 159.5) * (x - 159.5) + (y - 159.5) * (y - 159.5) <= 25600){ tot++; s += GR[y * 320 + x]; } cv = {k:key, v:s / tot}; return cv.v; }
    /* voisines les plus proches d'une graine n : elles dessinent les spirales que l'œil voit */
    function spir(a, n){ var L = [], q, s = Math.sqrt(n); for (q = 1; q <= 233; q++){ var d = q * a / 360; d = Math.abs(d - Math.round(d)); if (d < 1e-7 && q <= 36) return [q, q, q, 1]; L.push([q, Math.hypot(q / (2 * s), TAU * s * d)]); } L.sort(function(x, y){ return x[1] - y[1]; }); return L[1][0] % L[0][0] === 0 ? [L[0][0], L[0][0], L[0][0], 2] : [L[0][0], L[1][0]].sort(function(x, y){ return x - y; }).concat([L[0][0], 0]); }   /* [q1, q2, la plus proche, 1 rayons | 2 bras séparés | 0 deux familles] */
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A; if (!A) return; var hk = p.y > A.y - 24 && p.y < A.y + 24 && p.x > A.L - 16 && p.x < A.R + 16, hf = Math.hypot(p.x - A.cx, p.y - A.cy) < A.R0 * 1.4;
      if (type === "move"){ c.cv.style.cursor = hk ? "ew-resize" : hf ? "grab" : "default"; return; }
      if (type === "down" && (hk || hf)){ stop(); drag = hk ? "k" : {x:p.x, a:al}; G.fait = 1; }
      if (drag && (type === "down" || type === "drag")){ var v = al; if (drag === "k"){ v = 90 + 90 * (p.x - A.L) / (A.R - A.L); v = Math.abs(v - OR) < 0.7 ? 137.51 : Math.round(v * 2) / 2; } else v = drag.a + (p.x - drag.x) * 0.01; ang.set(D.clamp(Math.round(v * 100) / 100, 90, 180)); lire(); }
      if (type === "up") drag = null; });
    /* pétales : dessinés une fois, gardés en mémoire */
    function fleur(R){ var r = Math.min(3, (window.devicePixelRatio || 1)) * (V.sc || 1), key = R.toFixed(1) + "/" + r; if (mem.k === key) return mem; var Z = R * 1.5, cc = document.createElement("canvas"); cc.width = cc.height = Math.ceil(2 * Z * r); var x = cc.getContext("2d"); x.scale(r, r); x.translate(Z, Z);
      function couche(n, d0, l, w, c0, c1, c2, ph){ for (var i = 0; i < n; i++){ x.save(); x.rotate((i + ph) / n * TAU + 0.05 * Math.sin(i * 7.3)); var L = l * (1 + 0.05 * Math.sin(i * 4.7)), b = R * d0, e = R * L, h = R * w * (1 + 0.08 * Math.sin(i * 3.1)); x.beginPath(); x.moveTo(b, -h * 0.34); x.bezierCurveTo(b + (e - b) * 0.35, -h * 0.72, b + (e - b) * 0.72, -h * 0.55, e, 0); x.bezierCurveTo(b + (e - b) * 0.72, h * 0.55, b + (e - b) * 0.35, h * 0.72, b, h * 0.34); x.closePath(); x.shadowColor = "rgba(90,45,0,.35)"; x.shadowBlur = R * 0.03 * r; x.fillStyle = D.lin(x, b, 0, e, 0, [[0, c0], [0.45, c1], [1, c2]]); x.fill(); x.shadowColor = "transparent"; x.strokeStyle = "rgba(150,80,0,.22)"; x.lineWidth = 0.9; [-0.2, 0, 0.2].forEach(function(g){ x.beginPath(); x.moveTo(b, h * g * 0.8); x.quadraticCurveTo(b + (e - b) * 0.5, h * g * 1.9, e - (e - b) * 0.14, h * g * 0.5); x.stroke(); }); x.restore(); } }
      couche(21, 0.85, 1.43, 0.22, "#2f6b3a", "#3f8a4a", "#5aa862", 0.3); couche(34, 0.88, 1.40, 0.25, "#c97400", "#f0a400", "#fbc62c", 0.5); couche(34, 0.90, 1.31, 0.24, "#d98600", "#fcb813", "#ffdc4d", 0); mem = {k:key, cv:cc, Z:Z}; return mem; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), N = +Nn.value, R = Math.min((W - 20) / 2.98, 135), cx = W / 2, cy = 289, n = Math.max(1, sh), cs = R / (Math.sqrt(Math.max(n, 10)) + 0.87), a = al * TAU / 360, i, rot = on ? 0.05 * T0 : 0.05 * T0, cov = couvre(al, Math.max(2, n)), sp = spir(al, Math.max(20, 0.6 * (on ? 600 : N))), pc = D.fx(cov * 100, 0) + " %", CP = h[2] === "s" ? (t < 22.6 ? "de chaque graine à la suivante" : t < 25.4 ? ["et l'œil voit 34 spirales dans un sens…", "34 spirales dans un sens…"] : ["… et 55 spirales dans l'autre sens", "… et 55 dans l'autre"]) : h[2] === "%" ? [D.fx(600, 0) + " graines, " + pc + " du disque rempli"] : h[2];
      if (on && h[2]) D.head(ctx, W, h[1], CP, null, D.u(t, h[0], h[0] + 0.3)); else if (on){ var s1 = mob ? 23 : 29; D.card(ctx, 10, 10, W - 20, 72); while (D.tw(ctx, h[1], s1, 800) > W - 48 && s1 > 17) s1 -= 0.5; D.T(ctx, h[1], 24, 46, {s: s1, w: 800, a: "left"}); }
      else { var ec = Math.abs(al - OR), or = ec < 0.012, rat = sp[3] === 1, bien = cov > 0.60 && n > 40; D.head(ctx, W, [[D.nz(al, 2) + "° : "], [rat ? sp[0] + " rayons" : or ? "aucun trou" : bien ? "peu de trous" : "des trous", or ? "#0f7a5c" : bien ? "#a85a00" : "#c8372d"]], rat ? ["après " + sp[0] + " graines, on retombe sur la même direction", "les graines s'alignent"] : or ? ["l'angle d'or : aucun alignement, les graines se serrent", "l'angle d'or serre les graines"] : bien ? ["presque aussi serré qu'avec l'angle d'or", "presque comme l'angle d'or"] : [sp[2] + " bras se séparent, avec des vides entre eux", sp[2] + " bras se séparent"]); }
      /* fleur : ombre, pétales, disque */
      var F = fleur(R), sw = 0.03 * Math.sin(T0 * 0.9); D.raw(ctx, function(){ D.disc(ctx, cx + 3, cy + 12, R * 1.5, D.rad(ctx, cx + 3, cy + 12, R * 0.9, R * 1.5, [[0, dk ? "rgba(0,4,14,.6)" : "rgba(40,45,70,.28)"], [1, "rgba(40,45,70,0)"]])); ctx.save(); ctx.translate(cx, cy); ctx.rotate(sw); ctx.drawImage(F.cv, -F.Z, -F.Z, 2 * F.Z, 2 * F.Z); ctx.restore();
        D.disc(ctx, cx, cy, R * 1.03, "#2a1709"); D.disc(ctx, cx, cy, R, D.rad(ctx, cx, cy, 0, R, [[0, "#4b3016"], [0.75, "#38210e"], [1, "#241307"]])); });
      /* graines */
      var m = Math.min(1500, Math.ceil(n - 1e-6)), r0 = cs * RG, q = +col.value, P = [], onde = on && t < 3.1 ? t * 0.42 : -1, nm = r0 > 12;
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R * 1.01, 0, TAU); ctx.clip(); if (on && t >= 3.1 && t < 3.3) ctx.globalAlpha = D.u(t, 3.1, 3.3);
        for (i = 1; i <= m; i++){ var po = i > n - 1 && i > 1 ? D.ease(D.clamp(n - i + 1, 0, 1) * (n < 14 ? 2.2 : 1)) : 1, r = cs * Math.sqrt(i - 0.5), th = i * a + rot, x = cx + r * Math.cos(th), y = cy + r * Math.sin(th), f = Math.min(1, i / Math.max(n, 12)), rr = r0 * (0.35 + 0.65 * po); P.push([x, y]); if (po <= 0) continue; var hu, sa = 88, li; if (q){ hu = ((i % q) / q) * 340; sa = 66; li = 60; } else { hu = 48 - 30 * f; li = 62 - 11 * f; } if (onde >= 0) li += 16 * Math.exp(-Math.pow((Math.sqrt(f) - onde) * 9, 2));
          var tn = function(d){ return "hsl(" + hu.toFixed(0) + "," + sa + "%," + (li + d).toFixed(0) + "%)"; }; ctx.fillStyle = rr > 9 ? D.rad(ctx, x - rr * 0.35, y - rr * 0.4, rr * 0.1, rr * 1.5, [[0, tn(15)], [0.45, tn(2)], [1, tn(-22)]]) : tn(0); ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); if (rr > 1.8 && rr <= 9){ ctx.strokeStyle = "rgba(70,25,0,.38)"; ctx.lineWidth = Math.max(0.6, rr * 0.12); ctx.beginPath(); ctx.arc(x, y, rr * 0.93, 0.1, 2.2); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.beginPath(); ctx.arc(x - rr * 0.32, y - rr * 0.36, rr * 0.24, 0, TAU); ctx.fill(); } }
        /* spirales : 34 dans un sens, 55 dans l'autre */
        if (on && t > 22.4 && m >= 600) [[34, "#ffffff", 22.6, 24, 25.4], [55, "#7fe3ff", 25.4, 26.8, 99]].forEach(function(z){ var u = D.u(t, z[2], z[3]); if (u <= 0 || t >= z[4]) return; { ctx.fillStyle = "rgba(30,14,2,.42)"; ctx.fillRect(cx - R * 1.1, cy - R * 1.1, 2.2 * R, 2.2 * R); } var nb = Math.ceil(u * z[0]); ctx.strokeStyle = z[1]; ctx.lineWidth = z[0] === 34 ? 3 : 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; for (var b = 1; b <= nb; b++){ ctx.beginPath(); var f0 = 1, j; for (j = 130 + b; j <= 600; j += z[0]){ ctx[f0 ? "moveTo" : "lineTo"](P[j - 1][0], P[j - 1][1]); f0 = 0; } ctx.stroke(); } }); ctx.restore(); });
      /* l'angle entre deux graines successives */
      if (on && t > 3.9 && t < 9.2 && m > 1){ var i1 = Math.floor(n + 0.4); if (i1 > 1 && P[i1 - 1]){ var ap = D.u(t, 3.9, 4.2) * (1 - D.u(t, 8.8, 9.2)), a0 = (i1 - 1) * a + rot, u1 = D.clamp(n + 0.4 - i1, 0, 1), ua = D.ease(Math.min(1, u1 * 1.7)), ra = R * 0.42; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = ap; D.line(ctx, [[cx, cy], [cx + R * 0.93 * Math.cos(a0), cy + R * 0.93 * Math.sin(a0)]], "rgba(255,255,255,.65)", 2, [5, 4]); ctx.fillStyle = "rgba(60,220,160,.26)"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, ra, a0, a0 + a * ua); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#4be3ab"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(cx, cy, ra, a0, a0 + a * ua); ctx.stroke(); D.line(ctx, [[cx, cy], [cx + R * 0.93 * Math.cos(a0 + a * ua), cy + R * 0.93 * Math.sin(a0 + a * ua)]], "#4be3ab", 3); D.disc(ctx, cx, cy, 4.5, "#4be3ab"); var am = a0 + a / 2; D.tag(ctx, "137,5°", cx + R * 1.2 * Math.cos(am), cy + R * 1.2 * Math.sin(am), {s: 17, bg: "#0f7a5c"}); ctx.restore(); }); } }
      if (nm) D.raw(ctx, function(){ for (i = 1; i <= m; i++) if (i <= n - 0.4 || i === 1) D.T(ctx, String(i), P[i - 1][0], P[i - 1][1] + 1, {s: Math.min(19, r0 * 0.95), w: 800, c: "#3a1c05"}); });   /* numéros tant que les graines sont grandes */
      /* carte du bas : part du disque remplie, curseur de l'angle */
      var y0 = H - 124, x0 = 12, w0 = W - 24, bx = x0 + 16, bw = w0 - 32, vi = on ? (t < 3.1 || t >= 11 && t < 16.6 || t > 18.5 && t < 20.6 || t > 22.3 ? 1 : 0) : n > 12 ? 1 : 0; if (on && t < 3.1) vi = 0; D.card(ctx, x0, y0, w0, 112); D.T(ctx, "disque rempli", bx, y0 + 23, {s: 14.5, a: "left", c: D.MUT});
      D.raw(ctx, function(){ var xb = bx + 106, wb = bw - 106 - 62; ctx.save(); D.rr(ctx, xb, y0 + 14, wb, 17, 8.5); ctx.clip(); ctx.fillStyle = dk ? "#2a3a55" : "#e6e9ef"; ctx.fillRect(xb, y0 + 14, wb, 17); if (vi){ ctx.fillStyle = cov > 0.6 ? "#16906b" : cov > 0.5 ? "#e08a1e" : "#d8452f"; ctx.fillRect(xb, y0 + 14, wb * cov, 17); } ctx.restore(); }); D.T(ctx, vi ? pc : "?", bx + bw, y0 + 23, {s: 20, w: 800, a: "right", c: !vi ? D.MUT : cov > 0.6 ? D.GREEN : cov > 0.5 ? D.OTX : D.RED});
      var L = bx + 8, Rr = bx + bw - 8, yt = y0 + 74, X = function(v){ return L + (v - 90) / 90 * (Rr - L); }; G.A = {L: L, R: Rr, y: yt, cx: cx, cy: cy, R0: R}; D.T(ctx, mob ? "angle α" : "angle α entre deux graines", bx, y0 + 50, {s: 14.5, a: "left", c: D.MUT}); D.T(ctx, D.fx(al, 2) + "°", bx + bw, y0 + 50, {s: 18, w: 800, a: "right", c: D.BLUE});
      D.line(ctx, [[L, yt], [Rr, yt]], "#c3cbd7", 5); [90, 120, 150, 180].forEach(function(v){ D.line(ctx, [[X(v), yt - 6], [X(v), yt + 6]], D.MUT, 1.6); if (v !== 150) D.T(ctx, v + "°", X(v), y0 + 97, {s: 14, w: 700, c: D.MUT, a: v === 90 ? "left" : v === 180 ? "right" : "center"}); }); D.line(ctx, [[X(OR), yt - 11], [X(OR), yt + 11]], D.GREEN, 3.4); D.T(ctx, "angle d'or", X(OR) + 14, y0 + 97, {s: 14, w: 800, c: D.GREEN}); if (!on) D.appel(ctx, X(al), yt, 10, D.BLUE, T0); D.dot(ctx, X(al), yt, D.BLUE, 9);
      if (!on && !G.fait && !SFA.studio) D.tag(ctx, "glisse sur la fleur : au centième de degré", cx, y0 - 15, {s: 13, c: D.BLUE});
      V.end();
      var e = al - OR; ro.set(0, D.fx(al, 2) + "°"); ro.set(1, Math.abs(e) < 0.005 ? "0,00°" : (e > 0 ? "+" : "−") + D.fx(Math.abs(e), 2) + "°"); ro.set(2, on && t < 11 ? "?" : sp[3] === 1 ? sp[0] + " rayons" : sp[3] === 2 ? sp[0] + " bras séparés" : sp[0] + " et " + sp[1]); ro.set(3, vi ? pc : "?");
      nt(on ? (t < 11.2 ? "Modèle de Vogel : la graine n est à l'angle n·α et à la distance c√n du centre." : t < 14.3 ? "Toutes les graines ont la même taille ; on mesure la part du disque qu'elles couvrent (au plus 67 % avec des graines rondes de cette taille)." : t < 16.6 ? "À 137,3°, 21 graines plus loin, on retombe presque dans la même direction : 21 bras." : t < 20.6 ? "4 × 90° = 360° : un tour exact. Les graines se recouvrent et le reste du disque est vide." : "34 et 55 sont deux nombres de Fibonacci qui se suivent (21 + 34 = 55).") : sp[3] === 1 ? sp[0] + " × " + D.nz(al, 2) + "° = " + D.fx(Math.round(sp[0] * al), 0) + "°, soit " + D.nz(Math.round(sp[0] * al) / 360, 0) + " tour" + (sp[0] * al > 719 ? "s" : "") + " exactement : la graine n + " + sp[0] + " est derrière la graine n." : "Une graine et sa voisine la plus proche ont des numéros qui diffèrent de " + sp[2] + " : ce sont les spirales que l'œil suit. Chaque graine a pour rayon 0,82·c."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (pousse){ sh = sh < 12 ? sh + dt * 9 : sh * (1 + dt * 1.9); if (sh >= +Nn.value){ sh = +Nn.value; pousse = 0; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c11-phyllotaxie> */

/* 14 ---------------------------------------------------------------- Fibonacci */
SFA.sim({
  id: "um-c11-fibonacci", ch: "c11", tag: "Suites · nombre d'or",
  titre: "Fibonacci : des lapins au nombre d'or",
  resume: "Chaque terme est la somme des deux précédents ; le rapport de deux termes consécutifs se rapproche de φ = 1,6180339…",
  but: "Ajoute des carrés de côtés 1, 1, 2, 3, 5, 8… (la spirale d'or apparaît) et observe la convergence des rapports, même avec d'autres valeurs de départ.",
  aRetenir: "Fₙ₊₂ = Fₙ₊₁ + Fₙ (1, 1, 2, 3, 5, 8, 13, 21…). Le rapport Fₙ₊₁/Fₙ oscille de part et d'autre de φ = (1 + √5)/2 ≈ 1,618034 et converge vers lui, quelles que soient les valeurs de départ positives : φ est la racine positive de x² = x + 1. Formule de Binet : Fₙ = (φⁿ − (−1/φ)ⁿ)/√5. Leonardo de Pise (Fibonacci) pose le problème des lapins dans le Liber Abaci (1202).",
  piege: "Les rapports ne s'approchent pas de manière monotone : ils alternent au-dessus et en dessous de φ. Et la spirale de quarts de cercle n'est qu'une approximation de la vraie spirale logarithmique d'or.",
  build: function(k, S){
    var c1 = k.canvas(0, {ratio: 0.62}), c2 = k.canvas(190);
    var nn = k.slider("Nombre de carrés n", 1, 14, 1, 9, "");
    var a0 = k.slider("Premier terme u₁ (graphique du bas)", 1, 20, 1, 1, "");
    var b0 = k.slider("Deuxième terme u₂", 1, 20, 1, 1, "");
    var ro = k.readouts(["Fₙ (n carrés)", "Fₙ₊₁ / Fₙ", "φ", "Écart à φ"]);
    var Fb = [0, 1, 1]; for (var i = 3; i < 40; i++) Fb.push(Fb[i - 1] + Fb[i - 2]);
    var phi = (1 + Math.sqrt(5)) / 2;
    k.draw(function(){
      var ctx = c1.ctx; c1.clear(); bgfill(c1, "#fbfaf6");
      var n = nn.value, sq = [], x0 = 0, y0 = 0, x1 = 1, y1 = 1; sq.push([0, 0, 1, 1, 1]);
      for (var i = 2; i <= n; i++){ var s = Fb[i], d = (i - 2) % 4, r;
        if (i === 2) r = [1, 0, 2, 1]; else if (d === 1) r = [x0, y1, x1, y1 + s]; else if (d === 2) r = [x0 - s, y0, x0, y1]; else if (d === 3) r = [x0, y0 - s, x1, y0]; else r = [x1, y0, x1 + s, y1];
        sq.push([r[0], r[1], r[2], r[3], s]); x0 = Math.min(x0, r[0]); y0 = Math.min(y0, r[1]); x1 = Math.max(x1, r[2]); y1 = Math.max(y1, r[3]);
      }
      var w = x1 - x0, h = y1 - y0, u = Math.min((c1.W - 30) / w, (c1.H - 24) / h), ox = (c1.W - w * u) / 2 - x0 * u, oy = (c1.H - h * u) / 2 - y0 * u;
      sq.forEach(function(q, i){
        ctx.fillStyle = hsl(210 - i * 17, 70, 90); ctx.fillRect(ox + q[0] * u, oy + q[1] * u, (q[2] - q[0]) * u, (q[3] - q[1]) * u);
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.3; ctx.strokeRect(ox + q[0] * u, oy + q[1] * u, (q[2] - q[0]) * u, (q[3] - q[1]) * u);
        if (q[4] * u > 14) txt(c1, String(q[4]), ox + (q[0] + q[2]) / 2 * u, oy + (q[1] + q[3]) / 2 * u, {color: "#334155", size: Math.min(26, 10 + q[4] * u / 8)});
      });
      var ex = 0, ey = 1, a = PI; ctx.strokeStyle = COL.red; ctx.lineWidth = 2.8; ctx.beginPath();
      for (i = 0; i < n; i++){ var sI = Fb[i + 1], cxs = ex - sI * Math.cos(a), cys = ey - sI * Math.sin(a);
        ctx.arc(ox + cxs * u, oy + cys * u, sI * u, a, a + PI / 2); ex = cxs + sI * Math.cos(a + PI / 2); ey = cys + sI * Math.sin(a + PI / 2); a += PI / 2; }
      ctx.stroke();
      // rapports
      ctx = c2.ctx; c2.clear(); var M = 14, ax = S.draw.axes(c2, {x0: 0, x1: M, y0: 0.8, y1: 2.2, xl: "n", yl: "uₙ₊₁ / uₙ", stepX: 2, stepY: 0.2, l: 54});
      var u1 = a0.value, u2 = b0.value, rs = []; for (i = 1; i <= M; i++){ rs.push(u2 / u1); var t = u1 + u2; u1 = u2; u2 = t; }
      S.draw.line(c2, ax.X(0), ax.Y(phi), ax.X(M), ax.Y(phi), COL.green, 1.8, [6, 4]); txt(c2, "φ ≈ 1,618034", ax.X(M) - 6, ax.Y(phi) - 10, {align: "right", color: COL.green, size: 12});
      ctx.strokeStyle = COL.blue; ctx.lineWidth = 1.6; ctx.beginPath(); rs.forEach(function(v, i){ i ? ctx.lineTo(ax.X(i + 1), ax.Y(v)) : ctx.moveTo(ax.X(i + 1), ax.Y(v)); }); ctx.stroke();
      rs.forEach(function(v, i){ S.draw.dot(c2, ax.X(i + 1), ax.Y(v), 4, COL.blue); });
      var nr = Math.min(M, n); ro.set(0, Fb[n] === undefined ? "—" : Fb[n]); ro.set(1, F(Fb[n + 1] / Fb[n], 6)); ro.set(2, F(phi, 6)); ro.set(3, F(Math.abs(Fb[n + 1] / Fb[n] - phi), 6));
    });
  }
});

/* 15 ---------------------------------------------------------------- e */
/* refonte vague 7 (28/12/2026) : 1 € à 100 % par an, capitalisé 1, 2, 4, 12, 365 fois puis en continu ; la colonne monte par paliers en face de la courbe, la loupe suit l'écart à e */
(function(){
var D = LX, NS = [1, 2, 4, 12, 365, 8760, 31536000], INF = 1e15;
var NOM = {1: "une fois par an", 2: "tous les 6 mois", 4: "tous les 3 mois", 12: "chaque mois", 365: "chaque jour", 8760: "chaque heure", 31536000: "chaque seconde"};
/* capital après une durée t (en années) quand les intérêts sont ajoutés n fois par an ; k = nombre entier d'ajouts déjà faits */
function capK(r, n, k){ return Math.exp(k * Math.log1p(r / n)); }
function cap(r, n, t){ return n >= INF ? Math.exp(r * t) : capK(r, n, Math.floor(n * t + 1e-9)); }
SFA.sim({
  id: "um-c11-e-interets", ch: "c11", tag: "Limites · analyse",
  titre: "Le nombre e : des intérêts composés au nombre d'Euler",
  resume: "1 € à 100 % par an : ajoute les intérêts une fois, 12 fois, 365 fois, puis à chaque instant. Le total monte, mais il ne dépasse jamais e = 2,71828…",
  but: "Choisis combien de fois par an les intérêts sont ajoutés et regarde l'année se dérouler : la colonne monte par paliers en même temps que la courbe. Glisse sur la courbe pour remonter le temps, clique un point de la loupe pour changer n, puis essaie un autre taux ou une autre durée.",
  aRetenir: "Si l'on partage l'année en n périodes, 1 € placé au taux r devient (1 + r/n)<sup>n</sup> après un an. Pour r = 1 : 2 ; 2,25 ; 2,441 ; 2,613 ; 2,71457 pour n = 1, 2, 4, 12, 365. Cette suite est croissante ; elle est majorée par e, car ln(1 + 1/n) &lt; 1/n ; elle converge donc, et sa limite est e = 2,718281828459… L'écart vaut environ e/(2n) quand n est grand : dix fois plus de périodes, dix fois moins d'écart. Pour un taux r et une durée t : (1 + r/n)<sup>nt</sup> → e<sup>rt</sup>, la solution de C′ = r·C avec C(0) = 1. Jacques Bernoulli rencontre cette limite en 1683, en étudiant les intérêts composés, et la publie en 1690 ; Euler lui donne la lettre e vers 1727-1736.",
  piege: "« 1 + 1/n tend vers 1, donc (1 + 1/n)<sup>n</sup> tend vers 1 » : faux, l'exposant tend en même temps vers l'infini, et 1<sup>∞</sup> est une forme indéterminée. « Plus souvent, donc sans limite » : faux aussi, chaque ajout supplémentaire rapporte de moins en moins ; de « chaque jour » à « chaque seconde », 1 € ne gagne que 0,0037 €.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), G = {}, tick = D.clock();
    var nn = k.seg("Intérêts ajoutés", [[1, "1 fois par an"], [2, "2 fois"], [4, "4 fois"], [12, "12 (mois)"], [365, "365 (jours)"], [8760, "8 760 (heures)"], [31536000, "31 536 000 (secondes)"], [INF, "à chaque instant"]], 1, function(){ stop(); st.tau = 0; st.run = true; });
    var rr = k.slider("Taux annuel r (1 = 100 %)", 0.1, 1, 0.05, 1, "", plein), dd = k.slider("Durée t", 1, 5, 1, 1, "an(s)", plein);
    k.button("Rejouer l'année ▶", function(){ stop(); st.tau = 0; st.run = true; }, true);
    var demo = D.demo(k, function(){ st.tau = 0; st.run = false; st.z = 0; });
    var ro = k.readouts(["Capital final pour 1 €", "Limite e<sup>r·t</sup>", "Écart à la limite", "Intérêts des intérêts", "Pour 1 000 € au départ"]);
    k.note("Expérience de pensée, purement mathématique : un taux de 100 % par an n'a rien de réaliste, il donne seulement des nombres simples. <b style='color:#1a5fa8'>Bleu</b> : l'euro de départ. <b style='color:#0f7a5c'>Vert</b> : les intérêts de cet euro, r·t, les mêmes quel que soit n. <b style='color:#a85a00'>Orange</b> : les intérêts des intérêts, la seule part qui change avec n.", "");
    var st = {tau: 0, run: false, lv: [1, 0, 0], z: 0, zt: 0, drag: false, vus: 0};
    function stop(){ demo.stop(); st.run = false; } function plein(){ stop(); st.tau = dd.value; var n = +nn.value, C = cap(rr.value, n, st.tau), a = rr.value * st.tau; st.lv = [1, a, Math.max(0, C - 1 - a)]; }
    /* démo : TQ = durée de la question ; [n, début, durée de l'année en secondes] ; ensuite on lit le résultat ; de TG à TA le taux glisse de 100 % à 50 % */
    var TQ = 2, ET = [[1, 0.2, 1.8], [2, 3.4, 0.8], [4, 5.8, 0.6], [12, 7.45, 0.6], [365, 9.1, 0.6], [INF, 10.75, 1.4]], T2 = 14.5, T3 = 20.4, TG = 20.8, TA = 22.6, TF = 26.2;
    function drive(t){ var i = 0, n; st.zt = 0;
      if (t < T2){ while (i < 5 && t >= ET[i + 1][1]) i++; n = ET[i][0]; st.tau = D.u(t, ET[i][1], ET[i][1] + ET[i][2]); st.vus = i; rr.set(1); }
      else if (t < T3){ i = t < T2 + 3.1 ? 4 : 6; n = NS[i]; st.tau = 1; st.vus = i; st.zt = autoZ(n); rr.set(1); }
      else { n = INF; st.tau = 1; st.vus = 6; rr.set(Math.round(100 * D.lerp(1, 0.5, D.ease(D.u(t, TG, TA)))) / 100); }   /* taux entier en % : ce qui est écrit reste exact pendant le glissement */
      nn.set(n); dd.set(1); return t > TF; }
    /* log10 du grossissement qui place l'écart de n sur 40 % de la loupe */
    function autoZ(n){ var r = rr.value, T = dd.value, E = Math.exp(r * T), g = E - cap(r, n, T), g1 = E - cap(r, 1, T); var z = n >= INF ? 0 : Math.log10(0.4 * g1 / g); return z < 0.176 ? 0 : z; }   /* sous × 1,5, pas de loupe : n = 1 reste dans le cadre */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.plot, p, 6), h = null, dm = 16; (G.pts || []).forEach(function(z){ var e = Math.abs(p.x - z[0]); if (e < dm - 1e-6 && Math.abs(p.y - z[1]) < 34){ dm = e; h = z[2]; } });
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : h ? "pointer" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = true; } else if (h){ stop(); nn.set(h); st.tau = 0; st.run = true; } }
      if (st.drag && type !== "up") st.tau = D.clamp(G.ax.ix(p.x), 0, dd.value);
      if (type === "up") st.drag = false; });
    /* valeurs écrites : assez de décimales pour que limite − valeur redonne l'écart affiché */
    function ecrit(E, v){ var g = E - v, a = g > 0 ? Math.min(8, g >= 0.05 ? 3 : Math.ceil(-Math.log10(g)) + 2) : 5, d, f = function(x, m){ return +x.toFixed(m); }; for (d = a; d < Math.min(8, a + 3); d++) if (Math.abs(f(E, d) - f(v, d) - f(g, d)) < Math.pow(10, -d) / 2) break; return {d: d, v: net(D.fx(v, d), v, d), E: D.fx(E, d), g: g < 1e-5 && g > 0 ? sci(g) : D.fx(g, d)}; }
    /* somme en euros : 1 ; 1,50 ; 1,95 (jamais « 1,000 », qui se lit mille) ; d décimales si la somme ne tombe pas juste au centime */
    function euro(v, d){ return Math.abs(v - Math.round(v)) < 1e-9 ? D.fx(v, 0) : D.fx(v, Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? 2 : d); }
    /* zéros inutiles retirés quand l'écriture est exacte : 2 ; 2,25 */
    function net(s, v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-12 ? s.replace(/,?0+$/, "") || "0" : s; }
    function sci(x){ var q = x.toExponential(1).split("e"); return q[0].replace(".", ",") + "·10^{" + q[1].replace("-", "−") + "}"; }
    /* tranche de colonne : cylindre vu légèrement de haut */
    function tranche(ctx, x, w, yb, yt, col){ var cn = D.nt(ctx, col), e = w * 0.13; if (yb - yt < 0.3) return; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(cn, -0.12)], [0.3, D.shade(cn, 0.28)], [0.6, cn], [1, D.shade(cn, -0.28)]]); ctx.beginPath(); ctx.moveTo(x - w / 2, yt); ctx.lineTo(x - w / 2, yb); ctx.ellipse(x, yb, w / 2, e, 0, Math.PI, 0, true); ctx.lineTo(x + w / 2, yt); ctx.ellipse(x, yt, w / 2, e, 0, 0, Math.PI, false); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.shade(cn, 0.42); ctx.beginPath(); ctx.ellipse(x, yt, w / 2, e, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.shade(cn, 0.1); ctx.lineWidth = 0.8; ctx.stroke(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), n = +nn.value, r = rr.value, T = dd.value, E = Math.exp(r * T), inf = n >= INF, tau = st.tau, C = cap(r, n, tau), fin = tau >= T - 1e-9, vf = cap(r, n, T), w = ecrit(E, vf), unit = Math.abs(r - 1) < 1e-9 && T === 1, i, dmo = demo.on, act2 = demo.on && demo.t >= T2 && demo.t < T3, act3 = demo.on && demo.t >= T3;
      var kd = inf ? tau : Math.floor(n * tau + 1e-9) / n, a1 = r * kd, a2 = Math.max(0, C - 1 - a1), glis = act3 && demo.t < TA, pf = act3 ? Math.min(D.u(demo.t, T3, TG), 1 - D.u(demo.t, TA, TA + 0.4)) : 0, af = D.clamp(1 - 2 * pf, 0, 1), rv = !demo.on || demo.t >= ET[5][1] + ET[5][2] - 0.05;   /* rv : la limite a déjà été montrée ; glis : le taux glisse, on n'écrit que « e^r » ; pf : la formule et la frise s'effacent (af), puis le curseur du taux apparaît */
      /* ---- bandeau ---- */
      var big, sm, sup = unit ? "" : "^{" + net(D.fx(r * T, 2), 1, 0) + "}";
      if (demo.on && demo.t < TQ){ big = "1 € à 100 % par an"; sm = ["et si on ajoute les intérêts plus souvent ?", "et si on les ajoute plus souvent ?"]; }
      else if (act2){ big = [[w.v, D.INK], [" < e", D.RED]]; sm = [NOM[n] + " : il manque encore " + w.g, NOM[n] + " : écart " + w.g]; }
      else if (inf && fin){ big = unit && !act3 ? [["e", D.RED], [" = 2,71828…", D.INK]] : [["e" + sup, D.RED], [" ≈ " + D.fx(E, E < 100 ? 4 : 2), D.INK]]; if (glis){ big = [["e^{r}", D.RED], [" = ?", D.INK]]; sm = ["et avec un autre taux ?"]; } else sm = act3 ? ["à " + Math.round(r * 100) + " % par an, la limite est e" + sup] : unit ? ["1 + 1 + 0,718 d'intérêts des intérêts : jamais plus", "1 + 1 + 0,718 : jamais plus"] : ["ajouts à chaque instant : la limite"]; }
      else { big = [["1 € → ", D.MUT], [(fin && Math.abs(C * 100 - Math.round(C * 100)) > 1e-7 ? w.v : euro(C, 2)) + " €", D.INK]]; sm = dmo ? [inf ? "intérêts ajoutés à chaque instant" : "intérêts ajoutés " + NOM[n]] : [(inf ? "intérêts ajoutés à chaque instant" : "intérêts ajoutés " + NOM[n]) + (fin && a2 > 0.0005 ? " : + " + D.fx(a2, a2 < 10 ? 3 : 2) + " grâce aux intérêts des intérêts" : ""), (inf ? "à chaque instant" : NOM[n]) + (fin && a2 > 0.0005 ? " : + " + D.fx(a2, a2 < 10 ? 3 : 2) + " d'intérêts des intérêts" : ""), inf ? "à chaque instant" : "intérêts ajoutés " + NOM[n]]; }
      D.head(ctx, W, big, sm, inf ? {t: act3 ? "taux : " + Math.round(r * 100) + " %" : "en continu", c: D.INK} : {t: "n = " + D.fx(n, 0), c: D.INK});
      /* ---- colonne et courbe, même échelle verticale ---- */
      var y0 = 90, h1 = 318, cw = mob ? 58 : 76, xc = 26 + cw / 2, L = 26 + cw + 32, R = W - 26, B = y0 + h1 - 30, Tp = y0 + 24, ym = r * T <= 1 ? 3 : E * 1.1, sy = D.nice(ym / 3.2), yt = [], xt = [];
      D.card(ctx, 10, y0, W - 20, h1); for (i = 0; i * sy <= ym + 1e-9; i++) yt.push([i * sy, D.fx(i * sy, sy < 1 ? 1 : 0) + (ym > 9 ? "" : " €")]); for (i = 0; i <= (T === 1 ? 4 : T); i++) xt.push(T === 1 ? [i / 4, i === 4 ? (mob ? "12 mois" : "12 mois") : 3 * i] : [i, i === T ? T + " ans" : i]); xt[xt.length - 1][1] = null;
      var g = D.plot(ctx, {L: L, R: R, T: Tp, B: B, x0: 0, x1: T, y0: 0, y1: ym, xt: xt, yt: yt}); G.ax = g; G.plot = [L, Tp, R + 6, B + 14]; D.T(ctx, T === 1 ? "12 mois" : T + " ans", R + 6, B + 11, {s: 12.2, w: 600, c: D.MUT, a: "right"});
      /* bandes colorées sous l'escalier */
      var P = [], step = !inf && n * T <= 400, m, t; if (step){ m = Math.floor(n * tau + 1e-9); for (i = 0; i <= m; i++) P.push([i / n, capK(r, n, i), r * i / n]); } else { m = 160; for (i = 0; i <= m; i++){ t = tau * i / m; P.push([t, inf ? Math.exp(r * t) : capK(r, n, n * t), r * t]); } }
      function trace(f){ var q = []; P.forEach(function(p, j){ if (step && j) q.push([g.X(p[0]), g.Y(f(P[j - 1]))]); q.push([g.X(p[0]), g.Y(f(p))]); }); if (step) q.push([g.X(tau), g.Y(f(P[P.length - 1]))]); return q; }
      function bande(lo, hi, col, a){ var q = trace(hi).concat(trace(lo).reverse()); ctx.fillStyle = D.rgba(col, a); ctx.beginPath(); q.forEach(function(z, j){ if (j) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.fill(); }
      var f0 = function(){ return 0; }, f1 = function(){ return 1; }, f2 = function(p){ return 1 + p[2]; }, f3 = function(p){ return p[1]; };
      bande(f0, f1, D.BLUE, 0.2); bande(f1, f2, D.GREEN, 0.24); bande(f2, f3, D.ORANGE, 0.42);
      if (rv){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(L, Tp - 4, R - L, g.Y(E) - Tp + 4); ctx.clip(); ctx.strokeStyle = dk ? "rgba(255,122,122,.22)" : "rgba(200,55,45,.16)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (i = L - 60; i < R; i += 9){ ctx.moveTo(i, g.Y(E)); ctx.lineTo(i + 60, g.Y(E) - 60); } ctx.stroke(); ctx.restore(); });
        [[xc - cw / 2 - 5, xc + cw / 2 + 5], [L, R]].forEach(function(z){ D.line(ctx, [[z[0], g.Y(E)], [z[1], g.Y(E)]], D.RED, 2, [6, 4]); }); D.T(ctx, glis ? "e^{r}" : "e" + sup + " ≈ " + D.fx(E, E < 100 ? 3 : 1), L + 10, g.Y(E) - 14, {s: 16.4, w: 800, c: D.RED, a: "left", halo: true}); }
      /* résultats des n précédents, au bout de l'année */
      if (T === 1) NS.slice(0, 5).forEach(function(q, j){ if (q !== n && (!demo.on || j <= st.vus)) D.disc(ctx, R, g.Y(cap(r, q, T)), 3, D.MUT); });
      D.line(ctx, trace(f3), D.INK, 2.6);
      /* lien colonne → courbe */
      D.line(ctx, [[L, g.Y(C)], [g.X(tau), g.Y(C)]], D.rgba(D.INK, 0.45), 1.3, [3, 4]);
      /* noms des parts */
      var yb1 = g.Y(1), xe = g.X(tau), s0 = 13; if (g.Y(0) - yb1 > 18 && xe - L > D.tw(ctx, "ton euro", s0, 800) + 16) D.T(ctx, "ton euro", L + 9, (g.Y(0) + yb1) / 2, {s: s0, w: 800, c: D.BLUE, a: "left"});
      /* noms écrits seulement sur une image arrêtée, pour qu'ils ne clignotent pas pendant l'année */
      var calme = fin || (!dmo && !st.run), hv = yb1 - g.Y(1 + a1); if (calme && hv > 28){ t = 28 / (yb1 - g.Y(1 + r)); if (step) t = Math.ceil(t * n - 1e-9) / n; t = xe - g.X(t) - 14; var gt = W < 400 ? "ses intérêts" : "intérêts de ton euro"; if (D.tw(ctx, gt, s0, 800) <= t) D.T(ctx, gt, xe - 8, yb1 - 13, {s: s0, w: 800, c: D.GREEN, a: "right"}); }
      /* colonne */
      var lv = st.lv, u0 = g.Y(0), u1 = g.Y(lv[0]), u2 = g.Y(lv[0] + lv[1]), u3 = g.Y(lv[0] + lv[1] + lv[2]), ew = cw * 0.13; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, xc, u0 + 4, 0, cw * 0.75, [[0, "rgba(15,20,30," + (dk ? 0.5 : 0.22) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.save(); ctx.translate(0, (u0 + 4) * 0.8); ctx.scale(1, 0.2); ctx.fillRect(xc - cw, u0 + 4 - cw, cw * 2, cw * 2); ctx.restore(); });
      tranche(ctx, xc, cw, u0, u1, D.BLUE); tranche(ctx, xc, cw, u1, u2, D.GREEN); tranche(ctx, xc, cw, u2, u3, D.ORANGE);
      /* joints entre les ajouts, interrompus derrière les textes de la colonne */
      var ts = mob ? 12.5 : 13.4, noms = [[u0, u1, 1], [u1, u2, a1], [u2, u3, a2]].map(function(z, j){ if (z[0] - z[1] <= 25) return null; var sj = j ? [3, 2, 1, 0].map(function(d){ return "+ " + (d > 1 ? euro(z[2], d) : D.fx(z[2], d).replace(/,0+$/, "")) + (mob ? "" : " €"); }) : ["1 €"], s = D.pick(ctx, sj, ts, 800, cw - 4); return {s: s, y: (z[0] + z[1]) / 2 + ew * 0.9, w: D.tw(ctx, s, ts, 800) / 2 + 4}; });
      function joint(y){ var m = noms.filter(function(q){ return q && Math.abs(y + ew * 0.8 - q.y) < 11; })[0], a = m ? Math.acos(Math.min(1, m.w / (cw / 2 - 0.6))) : Math.PI / 2; [[0.05, a], [Math.PI - a, Math.PI - 0.05]].forEach(function(q){ if (q[1] > q[0]){ ctx.beginPath(); ctx.ellipse(xc, y, cw / 2 - 0.6, ew, 0, q[0], q[1]); ctx.stroke(); } }); }
      if (n <= 12) D.raw(ctx, function(){ ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.1; var kk = Math.floor(n * tau + 1e-9), v = 0, yd = u2; if (u1 - g.Y(1 + r / n) > 3) for (i = 1; i < kk; i++){ var ya = g.Y(1 + r * i / n); if (ya > u2 + 2 && ya < u1) joint(ya); } for (i = 1; i < kk; i++){ v = capK(r, n, i) - 1 - r * i / n; var yo2 = g.Y(1 + r * kk / n + v); if (v > 0.01 * ym && yo2 > u3 + 2 && yd - yo2 > 3){ yd = yo2; joint(yo2); } } });
      D.raw(ctx, function(){ noms.forEach(function(q, j){ if (q) D.T(ctx, q.s, xc, q.y, {s: ts, w: 800, c: dk ? "#0d1421" : j === 2 ? "#3a2000" : "#ffffff"}); }); });
      /* « intérêts des intérêts » : pastille reliée à la tranche orange de la colonne ; absente s'il n'y a pas la place entre la courbe et la limite */
      if (calme && !act3 && u2 - u3 > 15){ var tx = "intérêts des intérêts", wx = D.tagW(ctx, tx, 13), yo = (u2 + u3) / 2 + ew * 0.5, xo = L + 10, tb = Math.min(T, (xo + wx + 8 - L) / (R - L) * T); yt.forEach(function(z){ if (Math.abs(yo - g.Y(z[0])) < 10) yo = g.Y(z[0]) - 10; });   /* le trait ne passe pas sur une graduation */
        if (yo - 13 > (rv ? g.Y(E) + 2 : Tp) && yo + 14 < g.Y(cap(r, n, Math.min(tb, tau))) && xo + wx < R - 6){ D.line(ctx, [[xc + cw / 2 + 1, yo], [xo + 2, yo]], D.ORANGE, 2.4); D.tag(ctx, tx, xo, yo, {s: 13, a: "left", bg: dk ? "#b86a10" : "#b35f00"}); } }
      /* tranche trop mince pour porter son nombre : il est écrit à côté, relié à elle */
      if (calme && !glis && u2 - u3 > 4 && u2 - u3 <= 15){ var tn = "+ " + euro(a2, 3) + " €", wn = D.tagW(ctx, tn, 12.5), xn = L + 10, yn = Math.max((u2 + u3) / 2, g.Y(E) + 15);
        if (yn + 12 < g.Y(cap(r, n, Math.min(T * (18 + wn) / (R - L), tau)))){ ctx.save(); ctx.globalAlpha *= act3 ? D.u(demo.t, TA, TA + 0.4) : 1; D.line(ctx, [[xc + cw / 2 + 1, (u2 + u3) / 2], [xn + 2, yn]], D.ORANGE, 2.4); D.tag(ctx, tn, xn, yn, {s: 12.5, a: "left", bg: dk ? "#b86a10" : "#b35f00"}); ctx.restore(); } }
      D.T(ctx, "total", xc, y0 + h1 - 13, {s: 12.5, w: 700, c: D.MUT});
      D.dot(ctx, g.X(tau), g.Y(C), D.INK, 6);
      /* ---- formule et loupe ---- */
      var y1 = y0 + h1 + 8, h2 = 610 - y1, x1 = W - (mob ? 100 : 110), xa = 34, ya2 = y1 + 128, Z = Math.pow(10, st.z), g1 = E - cap(r, 1, T); D.card(ctx, 10, y1, W - 20, h2);
      /* pendant que le taux glisse, ni formule ni frise : un curseur montre ce qui change */
      if (pf > 0.5){ var jx = 52, jl = W - 104, jy = y1 + h2 / 2 + 16, jr = jx + jl * r; ctx.save(); ctx.globalAlpha = 2 * pf - 1; D.T(ctx, "on baisse le taux annuel r", 24, y1 + 27, {s: 14.5, w: 800, a: "left"}); D.line(ctx, [[jx, jy], [jx + jl, jy]], D.rgba(D.MUT, 0.3), 7); D.line(ctx, [[jx, jy], [jr, jy]], D.ORANGE, 7); [0, 0.5, 1].forEach(function(z){ D.T(ctx, 100 * z + "\u00a0%", jx + jl * z, jy + 25, {s: 12.5, w: 700, c: D.MUT}); }); D.dot(ctx, jr, jy, D.OTX, 8.5); D.T(ctx, Math.round(100 * r) + "\u00a0%", jr, jy - 25, {s: 16, w: 800, c: D.OTX}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = af;
      var fs = mob ? 15 : 17; function tropLong(q){ return !inf && D.eqW(ctx, q, fs) > W - 48; } var ex = D.fx(inf ? 0 : n, 0) + (T > 1 ? " × " + T : ""), rs = Math.abs(r - 1) < 1e-9 ? "1" : D.fx(r, 2).replace(/0$/, ""), eqs = fin ? (Math.abs(vf - +vf.toFixed(w.d)) < 1e-12 ? " = " : " ≈ ") + w.v : " = ?";
      var FL = inf ? [{l: "n → ∞"}, {p: ["1 + ", {f: [rs, "n"]}], e: T > 1 ? "n × " + T : "n", ec: D.INK}, rv && fin ? [" = e" + sup, D.RED] : " = ?"] : [{p: ["1 + ", {f: [rs, D.fx(n, 0)]}], e: ex}, eqs]; if (tropLong(FL) && fin) FL[1] = " ≈ " + D.fx(vf, 3); if (tropLong(FL)) FL.pop(); D.eq(ctx, FL, 24, y1 + 34, {s: fs, a: "left", mx: W - 48});
      /* droite graduée vue à la loupe : la limite est un mur, les valeurs s'en approchent par la gauche */
      D.line(ctx, [[xa - 10, ya2], [x1, ya2]], D.MUT, 1.6); G.pts = [];
      function xv(v){ return x1 - (E - v) / g1 * (x1 - xa) * Z; }
      var lst = NS.filter(function(q, j){ return (!demo.on || j <= st.vus) && (q !== n || fin); }).map(function(q){ return {n: q, x: xv(cap(r, q, T))}; }).filter(function(q){ return q.x > xa - 4; }), oc = [], cur = lst.filter(function(q){ return q.n === n; })[0], ordre = (cur ? [cur] : []).concat(lst.filter(function(q){ return q !== cur; }));
      /* places réservées : les n pas encore atteints, en gris */
      var att = Z < 1.5 ? NS.slice(0, 4).filter(function(q){ return !lst.some(function(z){ return z.n === q; }); }).map(function(q){ return {n: q, x: xv(cap(r, q, T)), vide: true}; }) : []; att.forEach(function(q){ D.raw(ctx, function(){ D.disc(ctx, q.x, ya2, 4.5, dk ? D.N.card : "#ffffff"); }); ctx.strokeStyle = D.rgba(D.MUT, 0.7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(q.x, ya2, 4.5, 0, 6.2832); ctx.stroke(); });
      ctx.save(); ctx.beginPath(); ctx.rect(0, ya2 - 20, x1 - 1.5, 40); ctx.clip();   /* aucun point ne dépasse le mur */
      lst.forEach(function(q){ if (q !== cur){ D.disc(ctx, q.x, ya2, 4.5, D.rgba(D.BLUE, 0.6)); G.pts.push([q.x, ya2, q.n]); } }); if (cur){ D.dot(ctx, cur.x, ya2, D.BLUE, 6.5); G.pts.push([cur.x, ya2, cur.n]); }
      ctx.restore();
      if (rv) D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(x1, y1 + 62, W - 22 - x1, 92); ctx.clip(); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(x1, y1 + 62, 200, 92); ctx.fillStyle = dk ? "rgba(255,122,122,.10)" : "rgba(200,55,45,.07)"; ctx.fillRect(x1, y1 + 62, 200, 92); ctx.strokeStyle = dk ? "rgba(255,122,122,.30)" : "rgba(200,55,45,.22)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (i = x1 - 100; i < W; i += 9){ ctx.moveTo(i, y1 + 154); ctx.lineTo(i + 92, y1 + 62); } ctx.stroke(); ctx.restore(); });
      ordre.concat(att).forEach(function(q){ var a = "n = " + D.fx(q.n, 0), v = q.vide ? "" : ecrit(E, cap(r, q.n, T)).v, wm = Math.max(D.tw(ctx, a, 12.5, 800), D.tw(ctx, v, 12.5, 700)) / 2, x = D.clamp(q.x, 18 + wm, x1 - 8 - wm); if (oc.some(function(z){ return Math.abs(z[0] - x) < z[1] + wm + 8; })) return; oc.push([x, wm]); D.T(ctx, a, x, ya2 + 18, {s: 12.5, w: q.vide ? 600 : 800, c: q === cur ? D.BLUE : D.MUT}); if (v) D.T(ctx, v, x, ya2 + 34, {s: 12.5, w: 700, c: q === cur ? D.INK : D.MUT}); });
      if (rv){ D.line(ctx, [[x1, y1 + 62], [x1, y1 + 154]], D.RED, 3); D.T(ctx, "e" + sup, (x1 + W - 22) / 2, y1 + 94, {s: 21, w: 800, c: D.RED, halo: true}); D.T(ctx, inf ? D.fx(E, 3) : ecrit(E, cap(r, st.z > 0.3 || !demo.on ? n : 12, T)).E, (x1 + W - 22) / 2, y1 + 118, {s: D.tw(ctx, w.E, 12.5, 800) > W - 26 - x1 ? 12.2 : 12.5, w: 800, c: D.RED, halo: true}); }
      else { D.line(ctx, [[x1, y1 + 62], [x1, y1 + 154]], D.MUT, 2.4, [5, 5]); D.T(ctx, "?", (x1 + W - 22) / 2, y1 + 108, {s: 30, w: 800, c: D.MUT}); }
      if (cur && rv && x1 - cur.x > 24){ var yy = ya2 - 24, xm = (cur.x + x1) / 2; D.line(ctx, [[cur.x, yy + 14], [cur.x, yy - 6]], D.RED, 1.2); D.line(ctx, [[cur.x + 1, yy], [x1 - 2, yy]], D.RED, 1.8); [[cur.x + 1, 1], [x1 - 2, -1]].forEach(function(z){ D.line(ctx, [[z[0] + 6 * z[1], yy - 4], [z[0], yy], [z[0] + 6 * z[1], yy + 4]], D.RED, 1.8); }); D.T(ctx, w.g, D.clamp(xm, 24 + D.tw(ctx, w.g, 14, 800) / 2, x1 - 9 - D.tw(ctx, w.g, 14, 800) / 2), yy - 13, {s: 14, w: 800, c: D.RED, halo: true}); }
      if (Z >= 1.5) D.T(ctx, "loupe × " + D.fx(+Z.toPrecision(2), 0), 24, y1 + h2 - 15, {s: 13, w: 700, c: D.MUT, a: "left"});
      /* sans loupe : ce que gagne chaque passage au n suivant, de moins en moins */
      else for (i = 1; i < 5; i++){ var qa = lst.filter(function(q){ return q.n === NS[i - 1]; })[0], qb = lst.filter(function(q){ return q.n === NS[i]; })[0]; if (!qa || !qb || (cur && rv && x1 - cur.x > 24 && qb.x > cur.x)) continue; var dv = "+ " + D.fx(cap(r, NS[i], T) - cap(r, NS[i - 1], T), 3), xm2 = (qa.x + qb.x) / 2, hy = Math.min(26, (qb.x - qa.x) * 0.4), ab = Math.atan2(hy * 1.6, (qb.x - qa.x) / 2); ctx.strokeStyle = D.rgba(D.GREEN, 0.9); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(qa.x + 2, ya2 - 9); ctx.quadraticCurveTo(xm2, ya2 - 9 - hy * 1.7, qb.x - 2, ya2 - 9); ctx.stroke(); D.line(ctx, [[qb.x - 2 - 7 * Math.cos(ab - 0.5), ya2 - 9 - 7 * Math.sin(ab - 0.5)], [qb.x - 2, ya2 - 9], [qb.x - 2 - 7 * Math.cos(ab + 0.5), ya2 - 9 - 7 * Math.sin(ab + 0.5)]], D.GREEN, 1.8); if (qb.x - qa.x > D.tw(ctx, dv, 12.5, 800) - 6) D.T(ctx, dv, Math.min(xm2, x1 - D.tw(ctx, dv, 12.5, 800) / 2 - 9), ya2 - 18 - hy * 0.85, {s: 12.5, w: 800, c: D.GREEN, halo: true}); }
      ctx.restore(); V.end();
      if (dmo && !(fin && rv)){ ro.set(0, fin ? D.fx(vf, 4) + " €" : "—"); ro.set(1, rv ? D.fx(E, 4) : "—"); ro.set(2, "—"); ro.set(3, fin ? D.fx(Math.abs(a2), 4) + " €" : "—"); ro.set(4, fin ? D.fx(vf * 1000, 2) + " €" : "—"); return; }   /* démo : pas de résultat avant l'image */
      ro.set(0, D.fx(vf, Math.max(4, w.d)) + " €"); ro.set(1, D.fx(E, Math.max(4, w.d))); ro.set(2, inf ? "0" : w.g.replace(/\^\{([^}]*)\}/, "<sup>$1</sup>")); ro.set(3, (n === 1 && T === 1 ? "0" : D.fx(vf - 1 - r * T, 4)) + " €"); ro.set(4, D.fx(vf * 1000, 2) + " €");
    }
    drive(0); st.z = 0; k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), T = dd.value, n = +nn.value, C, kd, f;
      if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; drive(0); } } else { if (st.run){ st.tau = Math.min(T, st.tau + dt * T / 1.3); if (st.tau >= T) st.run = false; } st.vus = 6; if (!st.run) st.zt = autoZ(n); }
      st.z += (st.zt - st.z) * (1 - Math.exp(-dt * 3.4)); if (Math.abs(st.zt - st.z) < 0.002) st.z = st.zt;
      C = cap(rr.value, n, st.tau); kd = n >= INF ? st.tau : Math.floor(n * st.tau + 1e-9) / n; f = 1 - Math.exp(-dt * 26); [1, rr.value * kd, Math.max(0, C - 1 - rr.value * kd)].forEach(function(v, i){ st.lv[i] += (v - st.lv[i]) * f; if (Math.abs(v - st.lv[i]) < 1e-4) st.lv[i] = v; });
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();   /* au repos, plus de dessin inutile */
  }
});
})();

/* 16 ---------------------------------------------------------------- brachistochrone */
function bcCurves(xb, yb){
  var R = (xb * xb + yb * yb) / (2 * xb), aB = Math.atan2(yb, xb - R);
  var lo = 1e-6, hi = TAU - 1e-6, ratio = xb / yb, th;
  for (var i = 0; i < 80; i++){ th = (lo + hi) / 2; var f = (th - Math.sin(th)) / (1 - Math.cos(th)); if (f < ratio) lo = th; else hi = th; }
  var thB = th, a = yb / (1 - Math.cos(thB));
  return {
    line: {nom: "droite", col: "#64748b", f: function(s){ return [xb * s, yb * s]; }},
    circle: {nom: "arc de cercle", col: "#0e7490", f: function(s){ var al = PI + (aB - PI) * s; return [R + R * Math.cos(al), R * Math.sin(al)]; }},
    parab: {nom: "parabole", col: "#5B21B6", f: function(s){ return [xb * s * s, yb * s]; }},
    cyc: {nom: "cycloïde", col: "#dc2626", f: function(s){ var t = thB * s; return [a * (t - Math.sin(t)), a * (1 - Math.cos(t))]; }},
    thB: thB, a: a
  };
}
function bcTable(cv, g){
  var M = 5000, pts = [], cum = [0], i, u;
  for (i = 0; i <= M; i++){ u = i / M; pts.push(cv.f(u * u)); }
  for (i = 1; i <= M; i++){ var ym = (pts[i][1] + pts[i - 1][1]) / 2, ds = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(cum[i - 1] + ds / Math.sqrt(2 * g * ym)); }
  return {pts: pts, cum: cum, T: cum[M]};
}
/* <v8 um-c11-brachistochrone> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : quatre pistes côte à côte sur un socle qui se tourne, quatre billes lâchées ensemble ; dessous, les chronos en barres */
var Q = D.Q, H = 620, GR = 9.81, TN = -0.35;
/* du fond vers l'avant : la piste la plus haute derrière */
var PI4 = [["line", "droite", "#7f90a8", -0.48], ["parab", "parabole", "#8468d0", -0.16], ["cyc", "cycloïde", "#d8493a", 0.16], ["circle", "arc de cercle", "#2b9393", 0.48]], ORD = ["cyc", "parab", "circle", "line"], LP = 0.11, CAL = {}, NOM = {}; PI4.forEach(function(p){ CAL[p[0]] = p[2]; NOM[p[0]] = p[1]; });
SFA.sim({
  id: "um-c11-brachistochrone", ch: "c11", tag: "Calcul des variations",
  titre: "La brachistochrone : la course des billes",
  resume: "Quelle courbe relie deux points en le moins de temps pour une bille qui glisse sans frottement ? Pas la droite : la cycloïde.",
  but: "Glisse la maquette pour la tourner. Attrape l'arrivée B (ou les curseurs) pour la déplacer, puis lâche les quatre billes en même temps : droite, arc de cercle, parabole, cycloïde. Les temps affichés sont calculés par intégration.",
  aRetenir: "La bille descend en v = √(2gy) (conservation de l'énergie) ; le temps de parcours vaut T = ∫ ds / v. La droite est la plus courte mais pas la plus rapide : mieux vaut plonger vite pour prendre de la vitesse. La courbe optimale (brachistochrone) est un arc de cycloïde, tracé par un point d'un cercle qui roule : x = a(θ − sin θ), y = a(1 − cos θ), et T = θ_B √(a/g). Johann Bernoulli lance le défi en 1696 (« brachistos » = le plus court, « chronos » = le temps) ; Newton, Leibniz, l'Hospital et Jacques Bernoulli le résolvent : c'est la naissance du calcul des variations.",
  piege: "La cycloïde peut passer plus bas que B (quand x_B/y_B > π/2) avant de remonter : ce détour est justement ce qui la rend plus rapide. Modèle : les billes glissent sans frottement et sans rouler.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29.6, T0 = 0, G = {}, drag = null, orb = Q.orbite(c), X = 1.6, Yb = 1, tm = 0, cur = null, run = true, fin = 0;
    var xb = k.slider("Position horizontale de B", 0.5, 4, 0.05, 1.6, "m", function(){ stop(); regle(); }), yb = k.slider("Profondeur de B", 0.3, 2.5, 0.05, 1, "m", function(){ stop(); regle(); });
    var spd = k.seg("Vitesse de la vidéo", [[0.25, "ralenti ×4"], [0.5, "ralenti ×2"], [1, "temps réel"]], 0.5);
    k.button("↺ Lâcher les billes", function(){ stop(); tm = 0; run = true; }, true); k.button("⏸ / ▶ Pause", function(){ stop(); run = !run; });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Droite", "Arc de cercle", "Parabole", "Cycloïde", "Gain de la cycloïde sur la droite"]), nt = D.note(k);
    function stop(){ if (demo.on){ X = +xb.value; Yb = +yb.value; run = true; calc(); } demo.stop(); }
    function regle(){ X = +xb.value; Yb = +yb.value; tm = 0; run = true; calc(); }
    function calc(){ if (cur && cur.X === X && cur.Y === Yb) return; var cs = bcCurves(X, Yb); cur = {X: X, Y: Yb, lo: 0, xm: X, L: {}}; PI4.forEach(function(p){ var P = [], i, q, t = bcTable(cs[p[0]], GR), ex = p[0] === "line" ? Math.sqrt(2 * (X * X + Yb * Yb) / (GR * Yb)) : p[0] === "cyc" ? cs.thB * Math.sqrt(cs.a / GR) : 0; if (ex){ ex /= t.T; t.cum = t.cum.map(function(z){ return z * ex; }); t.T *= ex; } for (i = 0; i <= 70; i++){ q = cs[p[0]].f(i * i / 4900); P.push(q); cur.lo = Math.max(cur.lo, q[1]); cur.xm = Math.max(cur.xm, q[0]); } cur.L[p[0]] = {P: P, t: t}; }); cur.T = PI4.map(function(p){ return cur.L[p[0]].t.T; }); cur.mx = Math.max.apply(null, cur.T); }
    /* position, normale et vitesse de la bille à l'instant t */
    function bille(n, t){ var T = cur.L[n].t, A = T.cum, lo = 0, hi = A.length - 1, m; if (t >= T.T) return {fin: true, p: T.pts[hi]}; while (hi - lo > 1){ m = (lo + hi) >> 1; if (A[m] <= t) lo = m; else hi = m; } var u = (t - A[lo]) / Math.max(1e-12, A[hi] - A[lo]), p = T.pts[lo], q = T.pts[hi], x = D.lerp(p[0], q[0], u), y = D.lerp(p[1], q[1], u), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; return {p: [x, y], d: [dx / l, dy / l], v: Math.sqrt(2 * GR * y)}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : deux courses (B à 1,6 m puis à 3 m), un arrêt sur image entre les deux ---- */
    function drive(t){ X = va(t, [[16, 1.6], [17.2, 3]]); Yb = va(t, [[16, 1], [17.2, 0.6]]); calc(); xb.set(Math.round(X * 20) / 20); yb.set(Math.round(Yb * 20) / 20); tm = t < 11.4 ? Math.max(0, t - 0.9) / 8.3 : t < 16 ? 0.35 * D.u(t, 11.6, 13.5) : Math.max(0, t - 17.5) / 3.2; }
    var RG = "#c8372d", GS = "#52627a", TI = [[0, "Quelle piste est la plus rapide ?", ""], [3.3, [["La droite", GS], [" est la plus courte"]], ["mais on y démarre lentement"]],
      [6.9, [["La cycloïde gagne : "], ["0,716 s", RG]], ["cycloïde : la courbe d'un point sur une roue", "la courbe d'un point sur une roue"]],
      [11.4, [["Elle plonge", RG], [" et accélère tôt"]], ["plus bas, c'est plus vite : v = √(2gy)"]],
      [16, "On éloigne l'arrivée", ["à 3 m de A, et seulement 0,6 m plus bas"]],
      [21, [["Encore la cycloïde : "], ["1,075 s", RG]], ["elle passe plus bas que B, puis remonte"]],
      [24, [["Le plus court "], ["n'est pas le plus rapide", RG]], ["la droite : 1,783 s ; la cycloïde : 1,075 s"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), Y = G.Y; if (!Y) return; var pr = Math.hypot(p.x - G.B[0], p.y - G.B[1]) < 30; if (type === "move" && !orb.tient){ c.cv.style.cursor = pr ? "move" : p.y < G.y0 ? "grab" : "default"; return; }
      if (!drag && orb.geste(type, p, pr || p.y > G.y0)) return; if (type === "down" && pr){ stop(); drag = {x: p.x, y: p.y, X: X, Y: Yb, u: G.u, ca: Y.I(1, 0, 0)[0] - Y.I(0, 0, 0)[0], sa: Y.I(1, 0, 0)[1] - Y.I(0, 0, 0)[1], vz: Y.vz}; }
      if (type === "drag" && drag){ var da = (p.x - drag.x) / drag.ca, dc = (da * drag.sa - (p.y - drag.y)) / drag.vz; xb.set(D.clamp(Math.round((drag.X + da / drag.u) * 20) / 20, 0.5, 4)); yb.set(D.clamp(Math.round((drag.Y - dc / drag.u) * 20) / 20, 0.3, 2.5)); regle(); } if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), y0 = G.y0 = mob ? 420 : 438, u = Math.min(2.45 / cur.xm, 1.42 / cur.lo), Lx = 1.22, bs = 0.12, top = bs + cur.lo * u, gag = PI4.map(function(p){ return p[0]; }).sort(function(a, b){ return cur.L[a].t.T - cur.L[b].t.T; })[0], Tc = cur.L.cyc.t.T, Td = cur.L.line.t.T;
      Q.fond(ctx, c.W, c.H); G.u = u;
      function aa(x){ return -Lx + x * u; } function cc(y){ return top - y * u; }
      var ob = {a: orb.a + TN, e: orb.e - 0.02}, a1 = aa(cur.X) + 0.5, pts = [[-1.62, -0.76, -0.14], [a1 + 0.06, -0.76, -0.14], [a1 + 0.06, 0.76, -0.14], [-1.62, 0.76, -0.14], [-1.5, -0.62, top + 0.2], [-1.2, 0.62, top + 0.2], [aa(cur.X) + 0.24, -0.62, cc(cur.Y) + 0.2]], Z = Q.vue(1, 0, 0, dk, ob), bo = pts.map(function(z){ return Z.I(z[0], z[1], z[2]); }), mm = function(f, i){ return f.apply(null, bo.map(function(z){ return z[i]; })); }, bx0 = mm(Math.min, 0), bx1 = mm(Math.max, 0), by0 = mm(Math.min, 1), by1 = mm(Math.max, 1), Sz = Math.min((W - 18) / (bx1 - bx0), (y0 - 14 - 92) / (by1 - by0), 165), Y = G.Y = Q.vue(Sz, W / 2 - Sz * (bx0 + bx1) / 2, (92 + y0 - 14) / 2 - Sz * (by0 + by1) / 2, dk, ob), sa = Math.sin(Math.PI / 4 + ob.a), I = Y.I;
      function nuit(col, f){ return dk ? D.mix(col, "#0c1a30", f == null ? 0.25 : f) : col; }
      function mur(k){ return dk ? D.mix("#22365a", "#3a5175", k / 3) : D.mix("#b7c5d6", "#dfe7f0", k / 3); }
      function piste(p, k0){ var P = cur.L[p[0]].P, b0 = p[3] - LP, b1 = p[3] + LP, col = nuit(p[2]), fa = mur(k0), ch = D.shade(fa, -0.20), i, n = P.length - 1, E = P[n];
        /* chant du fond et de l'arrivée, puis la bande de roulement, puis la face avant */
        if (sa > 0) Y.poly(ctx, [[aa(E[0]), b0, 0], [aa(E[0]), b1, 0], [aa(E[0]), b1, cc(E[1])], [aa(E[0]), b0, cc(E[1])]], ch); else Y.poly(ctx, [[aa(0), b0, 0], [aa(0), b1, 0], [aa(0), b1, cc(0)], [aa(0), b0, cc(0)]], ch);
        for (i = 0; i < n; i++){ var q = P[i], r = P[i + 1], pe = Math.atan2(r[1] - q[1], r[0] - q[0]), l = D.shade(D.mix(p[2], "#ffffff", dk ? 0.10 : 0.20), dk ? -0.10 - 0.16 * Math.max(0, pe) : -0.16 * Math.max(0, pe)); Y.poly(ctx, [[aa(q[0]), b0, cc(q[1])], [aa(r[0]), b0, cc(r[1])], [aa(r[0]), b1, cc(r[1])], [aa(q[0]), b1, cc(q[1])]], l); }
        D.line(ctx, P.map(function(z){ return I(aa(z[0]), p[3], cc(z[1])); }), D.shade(D.mix(p[2], "#ffffff", 0.1), -0.30), Math.max(1.4, Y.S * 0.022));
        ctx.beginPath(); var w = I(aa(0), b1, 0); ctx.moveTo(w[0], w[1]); P.forEach(function(z){ var s = I(aa(z[0]), b1, cc(z[1])); ctx.lineTo(s[0], s[1]); }); w = I(aa(E[0]), b1, 0); ctx.lineTo(w[0], w[1]); ctx.closePath(); var g0 = I(0, b1, top), g1 = I(0, b1, 0); ctx.fillStyle = D.lin(ctx, 0, g0[1], 0, g1[1], [[0, D.shade(fa, 0.10)], [1, D.shade(fa, -0.07)]]); ctx.fill(); D.line(ctx, P.map(function(z){ return I(aa(z[0]), b1, cc(z[1])); }), D.shade(col, dk ? 0.16 : -0.20), 2.2); }
      /* plateaux de départ et d'arrivée : une dalle mince sur des pieds */
      function dalle(a0, a1, z, col, pied){ [[a0 + 0.02, -0.58], [a1 - 0.05, -0.58], [a0 + 0.02, 0.55], [a1 - 0.05, 0.55]].sort(function(m, n){ return Y.prof(m[0], m[1]) - Y.prof(n[0], n[1]); }).forEach(function(m){ Y.boite(ctx, m[0], m[1], 0, 0.035, 0.035, z - 0.05, pied); }); Y.boite(ctx, a0, -0.62, z - 0.05, a1 - a0, 1.24, 0.05, col); }
      var za = cc(0), zb = cc(cur.Y), ab = aa(cur.X), boi = nuit("#d9a066", 0.45), ac = nuit("#9fb0c6", 0.4), rb = 0.078;
      function depart(){ dalle(-Lx - 0.30, -Lx, za, boi, ac); var g = D.u(tm, 0, 0.03); if (g < 1) PI4.forEach(function(p){ Y.boite(ctx, -Lx - 0.01, p[3] - LP + 0.02, za, 0.02, LP * 2 - 0.04, 0.10 * (1 - g), nuit("#33475f", 0.1)); }); }
      function arrivee(){ dalle(ab, ab + 0.24, zb, boi, ac); for (var i = 0; i < 12; i++) for (var j = 0; j < 2; j++) Y.poly(ctx, [[ab + j * 0.04, -0.62 + i * 1.24 / 12, zb], [ab + (j + 1) * 0.04, -0.62 + i * 1.24 / 12, zb], [ab + (j + 1) * 0.04, -0.62 + (i + 1) * 1.24 / 12, zb], [ab + j * 0.04, -0.62 + (i + 1) * 1.24 / 12, zb]], (i + j) % 2 ? "#ffffff" : "#1b2a40"); }
      /* nom de la piste : sur le mur, juste sous le rail et parallèle à lui, là où il reste le plus de place avant la piste suivante */
      function nom(p, k2){ var n2 = PI4[k2 + 1], A = cur.L[p[0]].P.map(function(z){ return I(aa(z[0]), p[3] + LP, cc(z[1])); }), B = n2 ? cur.L[n2[0]].P.map(function(z){ return I(aa(z[0]), n2[3] - LP, cc(z[1])); }) : [I(aa(0), p[3] + LP, 0), I(aa(cur.X), p[3] + LP, 0)], S0 = [0], i, r = null, be = -1e9, fs = mob ? 13 : 15;
        function en(x){ for (var i = 1; i < B.length; i++) if ((B[i - 1][0] - x) * (B[i][0] - x) <= 0 && B[i][0] !== B[i - 1][0]) return D.lerp(B[i - 1][1], B[i][1], (x - B[i - 1][0]) / (B[i][0] - B[i - 1][0])); return null; }
        for (i = 1; i < A.length; i++) S0.push(S0[i - 1] + Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1])); function en2(s){ for (var i = 1; i < A.length - 1 && S0[i] < s; i++); var w = (s - S0[i - 1]) / Math.max(1e-9, S0[i] - S0[i - 1]); return [D.lerp(A[i - 1][0], A[i][0], w), D.lerp(A[i - 1][1], A[i][1], w)]; }
        var mot = p[1], j0; for (j0 = 0; j0 < 6 && !r; j0++){ mot = j0 > 2 ? p[1].split(" ").pop() : p[1]; fs = (mob ? 14 : 15) - j0 % 3; var l = D.tw(ctx, mot, fs, 800), s; for (s = 10; s < S0[A.length - 1] - l - 10; s += 5){ var q0 = en2(s), q1 = en2(s + l), an = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]), nx = -Math.sin(an), ny = Math.cos(an), fl = 0, jeu = 1e9; if (ny < 0.35) continue; for (i = 1; i < 6; i++){ var m = en2(s + l * i / 6); fl = Math.max(fl, (m[0] - q0[0]) * nx + (m[1] - q0[1]) * ny); } var of = fl + fs * 0.5 + 5; for (i = 0; i <= 4; i++){ var x = D.lerp(q0[0], q1[0], i / 4) + nx * (of + fs * 0.5 + 1), y = D.lerp(q0[1], q1[1], i / 4) + ny * (of + fs * 0.5 + 1), v = en(x); jeu = Math.min(jeu, v == null ? -99 : v - y); } var sc = Math.min(jeu, 26) - 9 * Math.abs(an); if (jeu > 0.5 && sc > be){ be = sc; r = [(q0[0] + q1[0]) / 2 + nx * of, (q0[1] + q1[1]) / 2 + ny * of, an, fs, mot]; } } }
        if (!r) return; ctx.save(); ctx.translate(r[0], r[1]); ctx.rotate(r[2]); D.T(ctx, r[4], 0, 0, {s: r[3], w: 800, c: dk ? D.mix(p[2], "#ffffff", 0.55) : D.shade(p[2], -0.38)}); ctx.restore(); }
      var av = on ? D.u(t, 13.3, 13.6) * (1 - D.u(t, 16, 16.15)) : 0, PB = {}; function boule(p){ var q = bille(p[0], tm), a, z; if (q.fin){ a = ab + 0.14; z = zb + rb; } else { var d = tm <= 0 ? [0, 1] : q.d; a = aa(q.p[0]) + d[1] * rb; z = cc(q.p[1]) + d[0] * rb; if (tm <= 0){ a = -Lx - 0.10; z = za + rb; } else if (tm < 0.05){ var w = tm / 0.05; a = D.lerp(-Lx - 0.10, a, w); z = D.lerp(za + rb, z, w); } } PB[p[0]] = {s: I(a, p[3], z), q: q}; Y.bille(ctx, a, p[3], z, rb, D.shade(nuit(p[2], 0.1), -0.22)); }
      Q.scene(ctx, function(){ Y.socle(ctx, -1.58, a1, -0.72, 0.72, {sol: "carrelage", ep: 0.12, pas: 0.2}); Y.poly(ctx, [[-Lx, -0.66, 0], [ab + 0.3, -0.66, 0], [ab + 0.3, 0.68, 0], [-Lx, 0.68, 0]], dk ? "#0a1526" : "#1c426e", 0.13);
        if (sa > 0) depart(); else arrivee(); PI4.forEach(function(p, i){ var q = bille(p[0], tm); piste(p, i); var an = p[0] === "parab" || mob && p[0] === "line" ? 1 - av : 1; if (an > 0){ ctx.save(); ctx.globalAlpha = an; nom(p, i); ctx.restore(); } if (!q.fin) boule(p); }); if (sa > 0) arrivee(); else depart(); PI4.forEach(function(p){ if (bille(p[0], tm).fin) boule(p); }); if (tm <= 0) PI4.forEach(boule); });
      /* étiquettes : A, B (à tirer), vitesses à l'arrêt sur image, chrono */
      var sA = I(-Lx - 0.15, 0.62, za), sB = G.B = I(ab + 0.12, 0.62, zb - 0.02); Q.tag(ctx, sA[0] - 4, sA[1] + 26, [["A", null, 15]]); if (!on) D.appel(ctx, sB[0], sB[1], 13, "#1a5fa8", T0); D.raw(ctx, function(){ D.disc(ctx, sB[0], sB[1], 13, "#1a5fa8"); D.disc(ctx, sB[0], sB[1], 10.6, "#ffffff"); D.T(ctx, "B", sB[0], sB[1] + 0.5, {s: 14, w: 800, c: "#1a5fa8"}); });
      if (av > 0){ ctx.save(); ctx.globalAlpha = av; [["line", -1], ["cyc", 1]].forEach(function(z){ var q = PB[z[0]]; /* au-dessus de la bille ; à sa droite pour la cycloïde, sinon elle cacherait la bille de la parabole */ var ha = z[1] < 0; Q.tag(ctx, q.s[0] + (ha ? 30 : 58), q.s[1] + (ha ? -38 : 6), [[D.fx(q.q.v, 1) + " m/s", ha ? GS : RG, 16]], q.s[0] + (ha ? 2 : 9), q.s[1] + (ha ? -9 : 1), W); }); ctx.restore(); }
      var ts = Math.min(tm, cur.mx); Q.tag(ctx, W - (mob ? 62 : 74), 104, [[D.fx(ts, 2) + " s", null, mob ? 17 : 20]], null, null, W);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (tm >= cur.mx) Q.head(ctx, W, [["La cycloïde gagne : "], [D.fx(Tc, 3) + " s", RG]], ["la droite met " + D.fx(Td, 3) + " s, soit " + D.fx((Td / Tc - 1) * 100, 1) + " % de plus", "la droite : " + D.fx(Td, 3) + " s"]); else Q.head(ctx, W, run ? "Les billes descendent" : "En pause", [["B à " + D.nz(X, 2) + " m de A, " + D.nz(Yb, 2) + " m plus bas"][0]]);
      if (!SFA.studio) orb.conseil(ctx, mob ? 92 : 96, y0 - 18, T0);
      /* carte : les chronos */
      var x0 = 14, w0 = W - 28, hc = H - y0 - 12; Q.carte(ctx, x0, y0, w0, hc); D.T(ctx, "durée de la descente", x0 + 16, y0 + 18, {s: 14, w: 700, c: D.MUT, a: "left"}); if (!mob) D.T(ctx, "la plus courte gagne", x0 + w0 - 16, y0 + 18, {s: 14, w: 700, c: D.MUT, a: "right"});
      var bx = x0 + 120, bw = w0 - 120 - 84, pas = (hc - 36) / 4; ORD.forEach(function(n, i){ var T = cur.L[n].t.T, yy = y0 + 33 + pas * (i + 0.5), f = Math.min(tm, T) / cur.mx, ok = tm >= T, co = dk ? D.mix(CAL[n], "#ffffff", 0.25) : D.shade(CAL[n], -0.18); D.raw(ctx, function(){ D.T(ctx, NOM[n], x0 + 16, yy, {s: 15.5, w: 800, c: dk ? D.mix(CAL[n], "#ffffff", 0.55) : D.shade(CAL[n], -0.38), a: "left"}); }); D.raw(ctx, function(){ D.rr(ctx, bx, yy - 9, bw, 18, 6); ctx.fillStyle = dk ? "rgba(150,180,230,.12)" : "#eef2f7"; ctx.fill(); if (f > 0.004){ D.rr(ctx, bx, yy - 9, Math.max(6, bw * f), 18, 6); ctx.fillStyle = co; ctx.fill(); } });
        D.T(ctx, ok ? D.fx(T, 3) + " s" : D.fx(tm, 2) + " s", x0 + w0 - 16, yy, {s: ok ? 16.5 : 15, w: 800, c: ok ? (n === gag ? D.RED : D.INK) : D.MUT, a: "right"}); });
      V.end();
      var sait = !on || t < 11.4 && tm >= cur.mx || t >= 11.4 && t < 16 || t > 17.2 && tm >= cur.mx; function r3(n){ return sait || tm >= cur.L[n].t.T ? D.fx(cur.L[n].t.T, 3) + " s" : "?"; } ro.set(0, r3("line")); ro.set(1, r3("circle")); ro.set(2, r3("parab")); ro.set(3, r3("cyc")); ro.set(4, sait ? D.fx((1 - Tc / Td) * 100, 1) + " % de temps en moins" : "?");
      nt(cur.X / cur.Y > Math.PI / 2 + 0.005 ? "La cycloïde passe plus bas que B avant de remonter (x_B/y_B ≈ " + D.fx(cur.X / cur.Y, 2) + " > π/2) : ce détour lui fait gagner du temps." : "La droite est la plus courte, mais la bille y prend sa vitesse trop lentement. Plonger d'abord, c'est aller vite plus tôt.", ""); }
    calc(); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ tm += dt * spd.value; if (tm > cur.mx + 3.2 * spd.value) tm = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c11-brachistochrone> */

/* 17 ---------------------------------------------------------------- Königsberg */
var KB = {
  nodes: {A: [0.40, 0.50, "A (île)"], B: [0.45, 0.12, "B (rive nord)"], C: [0.45, 0.88, "C (rive sud)"], D: [0.86, 0.5, "D (rive est)"]},
  variants: {
    orig: {nom: "Les 7 ponts de 1736", e: [["A", "B", -1], ["A", "B", 1], ["A", "C", -1], ["A", "C", 1], ["A", "D", 0], ["B", "D", 0], ["C", "D", 0]]},
    moins: {nom: "On détruit un pont A–B", e: [["A", "B", 0], ["A", "C", -1], ["A", "C", 1], ["A", "D", 0], ["B", "D", 0], ["C", "D", 0]]},
    plus: {nom: "On construit un pont B–C", e: [["A", "B", -1], ["A", "B", 1], ["A", "C", -1], ["A", "C", 1], ["A", "D", 0], ["B", "D", 0], ["C", "D", 0], ["B", "C", 9]]},
    plus2: {nom: "On construit B–C et un 2e pont A–D", e: [["A", "B", -1], ["A", "B", 1], ["A", "C", -1], ["A", "C", 1], ["A", "D", -1], ["A", "D", 1], ["B", "D", 0], ["C", "D", 0], ["B", "C", 9]]}
  }
};
function kbEuler(edges){
  var deg = {}, odd = []; edges.forEach(function(e){ deg[e[0]] = (deg[e[0]] || 0) + 1; deg[e[1]] = (deg[e[1]] || 0) + 1; });
  Object.keys(deg).forEach(function(v){ if (deg[v] % 2) odd.push(v); });
  if (odd.length !== 0 && odd.length !== 2) return null;
  var used = new Array(edges.length).fill(false), stack = [[odd.length ? odd[0] : "A", -1]], out = [];
  while (stack.length){ var top = stack[stack.length - 1], v = top[0], found = -1;
    for (var i = 0; i < edges.length; i++) if (!used[i] && (edges[i][0] === v || edges[i][1] === v)){ found = i; break; }
    if (found >= 0){ used[found] = true; stack.push([edges[found][0] === v ? edges[found][1] : edges[found][0], found]); } else { stack.pop(); if (top[1] >= 0) out.push(top[1]); } }
  out.reverse(); return out.length === edges.length ? {list: out, start: odd.length ? odd[0] : "A"} : null;
}
/* <v8 um-c11-konigsberg> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la ville, son fleuve et ses ponts ; le promeneur laisse sa trace, la carte du bas montre le graphe qui la résume */
var Q = D.Q, H = 620, BLT = "#1a5fa8", RG = "#c8372d", VR = "#0f7a5c";
SFA.sim({
  id: "um-c11-konigsberg", ch: "c11", tag: "Théorie des graphes",
  titre: "Les sept ponts de Königsberg",
  resume: "Peut-on traverser chacun des sept ponts exactement une fois ? Euler (1736) démontre que non, et invente la théorie des graphes.",
  but: "Clique sur les ponts pour promener le marcheur : chaque pont une seule fois. Glisse la maquette pour la tourner. Puis change la carte (détruis ou construis un pont) et regarde quand c'est possible.",
  aRetenir: "On résume la carte par un graphe : sommets = terres, arêtes = ponts. Un chemin qui emprunte chaque arête exactement une fois (chemin eulérien) existe si et seulement si le graphe est connexe et a 0 ou 2 sommets de degré impair. À Königsberg les quatre terres ont pour degrés 5, 3, 3, 3 : quatre sommets impairs, donc c'est impossible. Euler présente ce résultat en 1735-1736 : acte de naissance de la théorie des graphes et de la topologie.",
  piege: "L'impossibilité ne dépend pas de ta persévérance ni de la longueur des ponts : seule la parité des degrés compte. Et avec 2 sommets impairs, il faut commencer sur l'un d'eux (et finir sur l'autre).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29.3, T2 = 3.2, T3 = 6.6, T4 = 10.2, T5 = 14.1, T6 = 18.3, T7 = 23.8, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), bas = null;
    var vkey = "orig", E = [], path = [], dep = "B", fait = 0, alerte = null, NOM = {A: "l'île A", B: "la rive nord B", C: "la rive sud C", D: "la rive est D"};
    var vs = k.select("Carte", [["orig", KB.variants.orig.nom], ["moins", KB.variants.moins.nom], ["plus", KB.variants.plus.nom], ["plus2", KB.variants.plus2.nom]], "orig", function(v){ stop(); vkey = v; neuf(); });
    k.button("Annuler le dernier pont", function(){ stop(); if (path.length){ path.pop(); fait = Math.min(fait, path.length); alerte = null; } }, true);
    k.button("Tout recommencer", function(){ stop(); neuf(); });
    k.button("Montrer une solution", function(){ stop(); neuf(); var s = kbEuler(E); if (!s){ alerte = "non"; return; } var cu = s.start; dep = cu; path = s.list.map(function(i){ var p = {i: i, from: cu}; cu = autre(i, cu); return p; }); });
    var demo = D.demo(k, function(){ orb.remet(); vs.set("orig"); drive(0); }), ro = k.readouts(["Ponts franchis", "Ponts restants", "Terres de degré impair", "Chemin eulérien possible ?"]), nt = D.note(k);
    function autre(i, n){ return E[i][0] === n ? E[i][1] : E[i][0]; }
    function neuf(){ E = KB.variants[vkey].e; path = []; fait = 0; alerte = null; dep = "A"; }
    function stop(){ if (demo.on){ if (vkey !== "orig") vs.set(vkey); fait = path.length = Math.min(path.length, Math.ceil(fait)); } demo.stop(); alerte = null; }
    function suite(d, L){ var cu = d; dep = d; path = L.map(function(i){ var p = {i: i, from: cu}; cu = autre(i, cu); return p; }); }
    /* démo : essai qui échoue, parité, puis un huitième pont */
    function drive(t){ var b = t >= T6; vkey = b ? "plus" : "orig"; E = KB.variants[vkey].e; if (!b){ suite("B", [0, 1, 5, 4, 2, 3]); fait = D.clamp((t - 0.45) / 1.0, 0, 6); } else { suite("A", [0, 1, 2, 3, 4, 5, 7, 6]); fait = D.clamp((t - T6 - 1.1) / 0.54, 0, 8); } }
    var TI = [[0, "7 ponts, une fois chacun ?", ""],
      [T2, "Jamais deux fois le même pont", ""],
      [T3, [["Bloqué : ", 0], ["il reste 1 pont", RG]], "plus aucun pont libre sur l'île"],
      [T4, [["Entrer, puis sortir : ", 0], ["2 ponts", VR]], "de passage : un nombre pair de ponts"],
      [T5, [["Impair partout : ", 0], ["impossible", RG]], "4 terres avec un nombre impair de ponts"],
      [T6, "On construit un 8e pont", ""],
      [T7, [["7 ponts : ", 0], ["jamais", RG], [" ; 8 ponts : ", 0], ["oui", VR]], ["un nombre impair seulement au départ et à l'arrivée", "impair seulement au départ et à l'arrivée"]]];
    /* ---- géographie : eau à c = −0,10, terres à c = 0 ---- */
    var XA = -1.35, XB = 1.35, YA = -1, YB = 1, EAU = -0.10, LP = 0.082, TERRE = {B: [[XA, YA], [XB, YA], [XB, -0.68], [XA, -0.68]], C: [[XA, 0.68], [XB, 0.68], [XB, YB], [XA, YB]], A: [[-0.72, -0.27], [-0.08, -0.27], [0.02, -0.16], [0.02, 0.16], [-0.08, 0.27], [-0.72, 0.27], [-0.82, 0.16], [-0.82, -0.16]], D: [[0.60, -0.27], [XB, -0.27], [XB, 0.27], [0.60, 0.27], [0.50, 0.16], [0.50, -0.16]]}, PLQ = {A: [-0.80, 0.06], B: [0.15, -0.86], C: [0.04, 0.95], D: [1.17, -0.17]};
    /* extrémités du pont e : {A:[a, b], …} et point d'arrivée un peu dans les terres */
    function pont(e, i){ var r = 0, j, n = 0; E.forEach(function(q, z){ if (q[0] === e[0] && q[1] === e[1]){ if (z < i) r++; n++; } }); var q = e[0] + e[1], o = {}, x; if (q === "AB" || q === "AC"){ x = r ? -0.18 : -0.62; j = q === "AB" ? -1 : 1; o.A = [x, 0.27 * j, x, 0.19 * j]; o[q[1]] = [x, 0.68 * j, x, 0.755 * j]; } else if (q === "AD"){ x = n > 1 ? (r ? 0.11 : -0.11) : 0; o.A = [0.02, x, -0.05, x]; o.D = [0.50, x, 0.58, x]; } else if (q === "BC"){ o.B = [-1.08, -0.68, -1.08, -0.755]; o.C = [-1.08, 0.68, -1.08, 0.755]; } else { j = q === "BD" ? -1 : 1; o[q[0]] = [0.94, 0.68 * j, 0.94, 0.755 * j]; o.D = [0.94, 0.27 * j, 0.94, 0.19 * j]; } return o; }
    function haut(u, L){ return Math.sin(Math.PI * u) * (L > 0.8 ? 0.13 : 0.085); }
    /* trajet de l'étape j : points [a, b, c] */
    function etape(j){ var p = path[j], o = pont(E[p.i], p.i), a = o[p.from], b = o[autre(p.i, p.from)], P = [], i, L = Math.hypot(a[0] - b[0], a[1] - b[1]), d; if (j){ var q = path[j - 1]; d = pont(E[q.i], q.i)[p.from]; P.push([d[2], d[3], 0]); if (p.from === "A" && Math.abs(d[2] - a[2]) > 0.1 && Math.abs(d[3] - a[3]) > 0.1){ if (d[2] > -0.1) P.push([a[2], a[3], 0]); else if (a[2] > -0.1) P.push([-0.18, d[3], 0]); else P.push([a[2], d[3], 0]); } } else P.push([a[2] + (p.from === "A" ? 0.02 : 0.16), a[3] + (p.from === "B" ? -0.02 : 0.01), 0]); P.push([a[2], a[3], 0]); for (i = 0; i <= 10; i++) P.push([D.lerp(a[0], b[0], i / 10), D.lerp(a[1], b[1], i / 10), haut(i / 10, L)]); P.push([b[2], b[3], 0]); return P; }
    function sur(P, u){ var T = [0], i; for (i = 1; i < P.length; i++) T.push(T[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) + 1e-5); var z = u * T[T.length - 1], m = 1; while (m < P.length - 1 && T[m] < z) m++; var f = D.clamp((z - T[m - 1]) / (T[m] - T[m - 1]), 0, 1); return {p: [0, 1, 2].map(function(n){ return D.lerp(P[m - 1][n], P[m][n], f); }), m: m}; }
    function deg(){ var d = {A: 0, B: 0, C: 0, D: 0}; (demo.on && demo.t < T6 + 1 ? KB.variants.orig.e : E).forEach(function(e){ d[e[0]]++; d[e[1]]++; }); return d; }
    function ici(){ return path.length ? autre(path[path.length - 1].i, path[path.length - 1].from) : null; }
    function bloque(){ var n = ici(); return n && path.length < E.length && !E.some(function(e, i){ return (e[0] === n || e[1] === n) && !path.some(function(p){ return p.i === i; }); }); }
    function franchir(i, cote){ stop(); if (path.some(function(p){ return p.i === i; })){ alerte = "deja"; return; } var n = ici() || cote; if (E[i][0] !== n && E[i][1] !== n){ alerte = "loin"; return; } if (!path.length) dep = n; path.push({i: i, from: n}); alerte = null; }
    c.pointer(function(type, q){ var p = V.pt(q), t = vise(p); if (type === "down") bas = {x: p.x, y: p.y, t: t}; if (type === "up" && bas){ if (bas.t && Math.hypot(p.x - bas.x, p.y - bas.y) < 7) franchir(bas.t[0], bas.t[1]); bas = null; } if (orb.geste(type, p, p.y > G.yc)) return; if (type === "move") c.cv.style.cursor = t ? "pointer" : p.y < G.yc ? "grab" : "default"; });
    function vise(p){ var b = null, bd = 20; (G.h || []).forEach(function(z){ var d = Math.hypot(z[0] - p.x, z[1] - p.y); if (d < bd){ bd = d; b = [z[2], z[3]]; } }); return b; }
    /* ---- dessins ---- */
    function terre(x, W, P, dk){ var i; for (i = 0; i <= 7; i++) W.poly(x, P.map(function(p){ return [p[0], p[1], EAU + 0.10 * i / 7]; }), dk ? (i > 5 ? "#5b6b85" : "#35455f") : i > 5 ? "#efe3c6" : "#b99f74"); W.poly(x, P.map(function(p){ return [p[0], p[1], 0]; }), dk ? "#31563f" : "#a9d08a"); }
    function dessPont(ctx, W, o, num, dk, al, rouge){ var K = Object.keys(o), a = o[K[0]], b = o[K[1]], L = Math.hypot(a[0] - b[0], a[1] - b[1]), nx = -(b[1] - a[1]) / L * LP, ny = (b[0] - a[0]) / L * LP, i, N = 12, g = [], d = [], m = [], pr = num ? (dk ? "#7db2ff" : "#2f7fd6") : rouge ? "#e0452f" : dk ? "#b98745" : "#c8802f"; if (al <= 0) return; if (W.prof(nx, ny) < 0){ nx = -nx; ny = -ny; } N = L > 0.8 ? 24 : 12; var fin = Math.max(1, Math.round(N * al));
      for (i = 0; i <= fin; i++){ var u = i / N, h = haut(u, L), x = D.lerp(a[0], b[0], u), y = D.lerp(a[1], b[1], u); g.push([x + nx, y + ny, h]); d.push([x - nx, y - ny, h]); m.push([x + nx, y + ny, h]); }
      /* piles et flanc en pierre, côté visible */
      var np = L > 0.8 ? 3 : 1, S0 = g.map(function(p, i){ var u = i / N, v = (u * (np + 1)) % 1, ar = Math.sin(Math.PI * v); return [p[0], p[1], Math.max(EAU, Math.min(p[2] - 0.022, EAU + (p[2] - EAU - 0.022) * Math.pow(ar, 0.55)))]; }); if (al >= 1) W.poly(ctx, g.concat(S0.slice().reverse()), dk ? "#54657f" : "#b7a68a"); else W.poly(ctx, g.concat(g.slice().reverse().map(function(p){ return [p[0], p[1], p[2] - 0.022]; })), dk ? "#54657f" : "#b7a68a");
      W.poly(ctx, g.concat(d.slice().reverse()), pr); ctx.save(); ctx.strokeStyle = D.shade(pr.slice(0, 7), -0.2); ctx.lineWidth = 0.9; for (i = 1; i < g.length - 1; i++){ var p = W.I(g[i][0], g[i][1], g[i][2]), q = W.I(d[i][0], d[i][1], d[i][2]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore();
      [d, g].forEach(function(P){ D.line(ctx, P.map(function(p){ return W.I(p[0], p[1], p[2] + 0.035); }), dk ? "#c9d6ea" : "#f6efe0", 2); for (i = 0; i < P.length; i += 3){ var z = P[i]; D.line(ctx, [W.I(z[0], z[1], z[2]), W.I(z[0], z[1], z[2] + 0.035)], dk ? "#c9d6ea" : "#e9dfc8", 1.4); } }); }
    function marcheur(ctx, W, p, sc, bouge){ var q = W.I(p[0], p[1], p[2]), s = W.S * 0.33 * sc, w = bouge ? Math.sin(T0 * 11) : 0.25; W.disque(ctx, p[0] + 0.02, p[1] + 0.02, p[2], 0.05, "#1c2b3f", 0.3); ctx.save(); ctx.translate(q[0], q[1]); ctx.lineCap = "round"; ctx.lineWidth = s * 0.13; ctx.strokeStyle = "#22344f"; ctx.beginPath(); ctx.moveTo(0, -s * 0.42); ctx.lineTo(-s * 0.13 * w, 0); ctx.moveTo(0, -s * 0.42); ctx.lineTo(s * 0.13 * w, 0); ctx.stroke(); D.rr(ctx, -s * 0.17, -s * 0.86, s * 0.34, s * 0.50, s * 0.13); ctx.fillStyle = D.lin(ctx, -s * 0.17, 0, s * 0.17, 0, [[0, "#ff9a3d"], [1, "#d9650f"]]); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1; ctx.stroke(); D.disc(ctx, 0, -s * 1.0, s * 0.155, "#5a3a22"); D.disc(ctx, s * 0.02, -s * 0.965, s * 0.125, "#f0c39a"); ctx.restore(); }
    function eglise(x, W, dk){ var m = dk ? "#8b7a6c" : "#e6d3bd", r = dk ? "#6d5148" : "#cf9f88", hc = 0.19, hf = 0.31; W.ombre(x, -0.36, 0.04, 0.17, 0.2); W.maison(x, -0.44, -0.06, 0.22, 0.12, 0.10, dk ? "#a8937f" : "#e6d3bd", {toit: "pente", ne: 1, nf: 4, ct: r}); W.boite(x, -0.56, -0.06, 0, 0.12, 0.12, hc, m); W.poly(x, [[-0.53, 0.06, 0.10], [-0.47, 0.06, 0.10], [-0.47, 0.06, 0.16], [-0.53, 0.06, 0.16]], dk ? "#ffd75e" : "#7c4a3a"); var P = [-0.50, 0, hf], e = 0.015; W.poly(x, [[-0.56 - e, 0.06 + e, hc], [-0.44 + e, 0.06 + e, hc], P], D.shade(r, 0.05)); W.poly(x, [[-0.44 + e, -0.06 - e, hc], [-0.44 + e, 0.06 + e, hc], P], D.shade(r, -0.2)); }
    /* la moitié des maisons, loin des bouts de pont ; toits pâles */
    var MA = [[-0.94, -0.98, 0.20, 0.17, 0.22, "#ece0cb"], [-0.47, -0.98, 0.18, 0.17, 0.17, "#cfdae6"], [0.38, -0.98, 0.20, 0.17, 0.22, "#ece0cb"], [0.66, -0.98, 0.18, 0.17, 0.17, "#cfdae6"], [0.34, 0.80, 0.18, 0.16, 0.15, "#ece0cb"], [0.62, 0.80, 0.17, 0.16, 0.13, "#cfdae6"], [1.13, 0.0, 0.16, 0.17, 0.17, "#ece0cb"]], AR = [[-0.86, 0.90, 0.17], [1.24, 0.90, 0.20], [1.20, -0.88, 0.20], [-1.26, -0.86, 0.18], [-0.10, -0.03, 0.12]];
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), dg = deg(), T = ["A", "B", "C", "D"], odd = T.filter(function(n){ return dg[n] % 2; }), fe = Math.floor(fait + 1e-6), i, j, left = E.length - path.length, cu = ici(), blo = !on && bloque() && fait >= path.length, vd = on ? t >= T4 + 2.1 : true, vc = on ? t >= T5 && (t < T6 || t > T6 + 1) : true, vr = on ? t >= T5 && t < T6 || t >= T7 : true;
      Q.fond(ctx, c.W, c.H); var possible = odd.length < 3;
      if (on) Q.head(ctx, W, h[1], h[2], t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else if (alerte === "non") Q.head(ctx, W, [["Aucune ", 0], ["solution", RG]], odd.length + " terres avec un nombre impair de ponts"); else if (alerte === "deja") Q.head(ctx, W, [["Ce pont est ", 0], ["déjà franchi", RG]], "choisis un pont encore en bois"); else if (alerte === "loin") Q.head(ctx, W, [["Ce pont est ", 0], ["trop loin", RG]], "il ne part pas de " + NOM[cu]);
      else if (!path.length) Q.head(ctx, W, "Clique sur un pont", "franchis les " + E.length + " ponts, chacun une seule fois"); else if (!left && fait >= path.length) Q.head(ctx, W, [["Les " + E.length + " ponts : ", 0], ["réussi", VR]], "chacun une seule fois, de " + NOM[dep] + " à " + NOM[cu]); else if (blo) Q.head(ctx, W, [["Bloqué : ", 0], ["il reste " + left + (left > 1 ? " ponts" : " pont"), RG]], "plus aucun pont libre ne part de " + NOM[cu]); else Q.head(ctx, W, [[fe + (fe > 1 ? " ponts franchis" : " pont franchi"), BLT], [" sur " + E.length, 0]], "tu arrives sur " + NOM[cu] + " : choisis un pont libre");
      var SS = Math.min((W - 12) / 4.16, 120), CY = (mob ? 126 : 118) + 1.175 * SS, yc = G.yc = Math.round(CY + 1.175 * SS + 0.26 * SS + (mob ? 30 : 8)), Y = Q.cadre(SS, W * 0.5, CY, dk, orb, [[XA, YA, 0.38], [XB, YA, 0.34], [XB, YB, -0.3], [XA, YB, -0.3]], W, 80, yc - 4), I = Y.I; G.h = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, yc, function(x){ var Z = Q.vue(Y.S, Y.CX, Y.CY - EAU * Y.vz, dk, orb); Z.socle(x, XA, XB, YA, YB, {sol: dk ? "#3b83b5" : "#9ad3ee", ep: 0.13}); }, orb);
        /* courant du fleuve */
        ctx.save(); ctx.strokeStyle = dk ? "rgba(190,220,250,.30)" : "rgba(255,255,255,.62)"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; [-0.60, -0.47, -0.35, 0.35, 0.47, 0.60, -0.1, 0.1].forEach(function(b, n){ for (i = 0; i < 7; i++){ var z = XB - ((i / 7 + T0 * 0.02 + n * 0.137) % 1) * (XB - XA - 0.2) - 0.16; if (n > 5 && (z > -0.94 && z < 0.08 || z > 0.34)) continue; var p = I(z, b + 0.008 * Math.sin(T0 * 2 + i), EAU), q = I(z + 0.13, b + 0.008 * Math.sin(T0 * 2 + i + 1), EAU); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + q[0]) / 2 + 3, (p[1] + q[1]) / 2 - 3, q[0], q[1]); ctx.stroke(); } }); ctx.restore();
        ["B", "A", "D", "C"].forEach(function(n){ terre(ctx, Y, TERRE[n], dk); });
        /* ponts */
        var der = path.slice(0, Math.ceil(fait - 1e-6)), nu = {}; der.forEach(function(p, j){ if (fait > j + 0.45) nu[p.i] = j + 1; }); var reste = on ? t >= T3 && t < T4 : blo, neufP = on && vkey === "plus" ? D.ease(D.u(t, T6, T6 + 1)) : 1;
        if (vkey === "moins") [[-0.27, -0.33], [-0.68, -0.60]].forEach(function(z){ Y.boite(ctx, -0.18 - LP, Math.min(z[0], z[1]), -0.03, 2 * LP, Math.abs(z[1] - z[0]), 0.03, dk ? "#54657f" : "#b7a68a"); });
        var ord = E.map(function(e, i){ var o = pont(e, i), K = Object.keys(o), a = o[K[0]], b = o[K[1]], L = Math.hypot(a[0] - b[0], a[1] - b[1]); for (j = 0; j <= 8; j++){ var q = I(D.lerp(a[0], b[0], j / 8), D.lerp(a[1], b[1], j / 8), haut(j / 8, L)); G.h.push([q[0], q[1], i, j < 4 ? K[0] : K[1]]); } return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, function(){ dessPont(ctx, Y, o, nu[i], dk, e[0] === "B" && e[1] === "C" ? neufP : 1, reste && !nu[i] && Math.sin(T0 * 6) > -0.3); }]; }); Y.trie(ctx, ord);
        /* trace */
        if (path.length) for (j = 0; j < der.length; j++){ var P = etape(j), u = Math.min(1, fait - j), R = sur(P, u), pts = P.slice(0, R.m).concat([R.p]); D.line(ctx, pts.map(function(p){ return I(p[0], p[1], p[2] + 0.004); }), dk ? "#bfe0ff" : "#124f9c", mob ? 2.4 : 3, [1, mob ? 5 : 6]); }
        var pos = !path.length ? [-0.16, 0.10, 0] : fait >= path.length - 1e-9 ? sur(etape(path.length - 1), 1).p : sur(etape(Math.floor(fait)), fait - Math.floor(fait)).p, O = [];
        MA.forEach(function(b){ O.push([b[0] + b[2] / 2, b[1] + b[3] / 2, function(){ Y.ombre(ctx, b[0] + b[2] / 2 + 0.02, b[1] + b[3] / 2 + 0.02, b[2] * 0.62, 0.16); Y.maison(ctx, b[0], b[1], b[2], b[3], b[4], b[5], {toit: "pente", ne: b[4] > 0.2 ? 2 : 1, nf: 2, lum: dk ? 0.6 : 0, ct: dk ? "#6d5148" : "#dcb7a3"}); }]); }); AR.forEach(function(a){ O.push([a[0], a[1], function(){ Y.arbre(ctx, a[0], a[1], a[2], T0); }]); });
        O.push([-0.40, 0, function(){ eglise(ctx, Y, dk); }]);
        /* numéros de passage : petits, au bout des ponts, côté rive, pour laisser voir les ponts et le promeneur */
        der.forEach(function(p, j){ if (!nu[p.i]) return; var o = pont(E[p.i], p.i), n = Object.keys(o).filter(function(z){ return z !== "A" && !(z === "D" && E[p.i].indexOf("A") < 0); })[0], z = o[n]; O.push([z[2], z[3] - 0.05, function(){ var q = I(z[2], z[3], 0), r = mob ? 8 : 9.5, w = I(pos[0], pos[1], pos[2]), hm = Y.S * 0.38; if (Math.abs(w[0] - q[0]) < r + hm * 0.18 && w[1] - q[1] > -r && w[1] - q[1] < hm + r) return; D.disc(ctx, q[0], q[1], r + 1.4, "#ffffff"); D.disc(ctx, q[0], q[1], r, BLT); D.T(ctx, String(j + 1), q[0], q[1] + 0.5, {s: mob ? 12.5 : 14, w: 800, c: "#ffffff"}); }]); });
         O.push([pos[0] + 0.03, pos[1] + 0.03, function(){ marcheur(ctx, Y, pos, mob ? 1.15 : 1, fait < path.length && fait > 0); }]); Y.trie(ctx, O);
        /* plaques des terres : la lettre, puis le nombre de ponts */
        T.forEach(function(n, z){ var q = I(PLQ[n][0], PLQ[n][1], 0.02); if (n === "C") q[1] += mob ? 8 : 4; var a = on ? D.u(t, T4 + 0.2 + z * 0.55, T4 + 0.5 + z * 0.55) : 1, s = mob ? 14 : 16, lw = s * 1.35, w = lw + (a > 0 ? lw : 0), cl = dg[n] % 2 ? RG : VR, hh = s * 1.4; ctx.save(); ctx.shadowColor = "rgba(10,30,60,.35)"; ctx.shadowBlur = 6; D.rr(ctx, q[0] - w / 2 - 1.5, q[1] - hh / 2 - 1.5, w + 3, hh + 3, 7); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore(); D.rr(ctx, q[0] - w / 2, q[1] - hh / 2, lw, hh, 6); ctx.fillStyle = "#10305c"; ctx.fill(); D.T(ctx, n, q[0] - w / 2 + lw / 2, q[1] + 0.5, {s: s, w: 800, c: "#ffffff"}); if (a > 0){ ctx.save(); ctx.globalAlpha = a; D.T(ctx, String(dg[n]), q[0] + lw / 2, q[1] + 0.5, {s: s + 1, w: 800, c: cl}); ctx.restore(); } });
      });
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 17, T0);
      /* carte : le graphe, puis la parité */
      Q.carte(ctx, 14, yc, W - 28, H - yc - 12); var y0 = yc + 18, y1 = H - 30, gx = 34, gw = (W - 28) * 0.47, X = {A: [gx + gw * 0.30, (y0 + y1) / 2], B: [gx + gw * 0.52, y0 + 12], C: [gx + gw * 0.52, y1 - 8], D: [gx + gw * 0.92, (y0 + y1) / 2]}, GE = {}; der2();
      function der2(){ var nu = {}; path.forEach(function(p, j){ if (fait > j + 0.45) nu[p.i] = j + 1; }); E.forEach(function(e, i){ var a = X[e[0]], b = X[e[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), o = e[2] === 9 ? 0 : e[2] * 22, cx = e[2] === 9 ? gx - 46 : mx - (b[1] - a[1]) / L * o, cy = e[2] === 9 ? my : my + (b[0] - a[0]) / L * o, P = []; var al = e[2] === 9 && on ? D.u(t, T6, T6 + 1) : 1; for (j = 0; j <= 20 * al; j++){ var u = j / 20, v = 1 - u, q = [v * v * a[0] + 2 * u * v * cx + u * u * b[0], v * v * a[1] + 2 * u * v * cy + u * u * b[1]]; P.push(q); if (j % 2 === 0 && j > 2 && j < 18) G.h.push([q[0], q[1], i, j < 10 ? e[0] : e[1]]); } if (P.length > 1) D.line(ctx, P, nu[i] ? BLT : (on ? t >= T3 && t < T4 : blo) ? RG : "#a9843f", nu[i] ? 4.2 : 3); GE[i] = P; });
        if (path.length && fait < path.length){ var jj = Math.floor(fait), p = path[jj], P = GE[p.i], u = D.clamp((fait - jj - 0.25) / 0.6, 0, 1); if (p.from !== E[p.i][0]) u = 1 - u; var q = P[Math.round(u * (P.length - 1))]; D.raw(ctx, function(){ D.disc(ctx, q[0], q[1], 7, "#ffffff"); D.disc(ctx, q[0], q[1], 5.4, "#e8741a"); }); } }
      T.forEach(function(n, z){ var p = X[n], a = on ? D.u(t, T4 + 0.2 + z * 0.55, T4 + 0.5 + z * 0.55) : 1, cl = a > 0.5 ? (dg[n] % 2 ? RG : VR) : dk ? "#3a6cb0" : "#10305c", r = mob ? 13 : 14; D.raw(ctx, function(){ D.disc(ctx, p[0], p[1], r + 2, dk ? "#16243a" : "#ffffff"); D.disc(ctx, p[0], p[1], r, cl); D.T(ctx, n, p[0], p[1] + 0.5, {s: 15, w: 800, c: "#ffffff"}); }); });
      var tx = 14 + (W - 28) * (mob ? 0.585 : 0.60), dyl = Math.min(25, (H - 30 - yc - 16) / 5), ty = (yc + H - 12) / 2 - (mob ? 3 : 2.55) * dyl; D.T(ctx, W < 580 ? "ponts par terre" : "nombre de ponts par terre", tx, ty, {s: 14, w: 700, c: D.MUT, a: "left"});
      T.forEach(function(n, z){ var y = ty + (z + 1) * dyl, a = on ? D.u(t, T4 + 0.2 + z * 0.55, T4 + 0.5 + z * 0.55) : 1; D.T(ctx, n, tx, y, {s: 15, w: 800, a: "left"}); if (a < 0.5) D.T(ctx, "?", tx + 24, y, {s: 15, w: 800, c: D.MUT, a: "left"}); else { D.T(ctx, String(dg[n]), tx + 24, y, {s: 16, w: 800, c: dg[n] % 2 ? RG : VR, a: "left"}); D.T(ctx, dg[n] % 2 ? "impair" : "pair", tx + 46, y, {s: 14, w: 700, c: dg[n] % 2 ? RG : VR, a: "left"}); } });
      if (vc){ var l1 = odd.length + (odd.length > 1 ? " impaires" : " impaire") + (vr ? " : " : ""), l2 = !vr ? "" : possible ? (odd.length ? "de " + odd[0] + " à " + odd[1] : "en boucle") : "impossible", q = {s: 15, w: 800, c: possible ? VR : RG, a: "left"}; if (mob){ D.T(ctx, l1, tx, ty + 5.2 * dyl, q); D.T(ctx, l2, tx, ty + 6 * dyl, q); } else D.T(ctx, l1 + l2, tx, ty + 5.1 * dyl, q); }
      V.end();
      ro.set(0, fe + " sur " + E.length); ro.set(1, E.length - fe); ro.set(2, vd ? odd.length + (odd.length ? " (" + odd.join(", ") + ")" : "") : "?"); ro.set(3, !vr ? "?" : odd.length === 0 ? "oui, et on revient au départ" : odd.length === 2 ? "oui, de " + odd[0] + " à " + odd[1] : "non");
      if (on) nt(t < T4 ? "Le promeneur laisse une trace bleue ; le graphe du bas suit le même chemin." : t < T6 + 1 ? "Degré d'une terre = nombre de ponts qui y arrivent : A = 5, B = 3, C = 3, D = 3." : "Le pont B–C change la parité de B et de C : il ne reste que A et D d'impairs."); else nt(alerte === "non" ? "Aucune solution : les terres " + odd.join(", ") + " sont de degré impair, et deux au plus sont permises." : !left && fait >= path.length ? "Chaque pont est franchi exactement une fois : c'est un chemin eulérien." : blo ? "Bloqué sur " + NOM[cu] + " : annule le dernier pont ou recommence." + (possible ? odd.length ? " Pars d'une terre impaire : " + odd.join(" ou ") + "." : "" : " Sur cette carte, c'est impossible.") : path.length ? "Tu arrives sur " + NOM[cu] + ". Choisis un pont non encore franchi qui en part." : "Clique sur un pont, sur la maquette ou sur le graphe : tu pars de la terre la plus proche du clic.", !on && (alerte || blo) ? "bad" : !on && !left && path.length && fait >= path.length ? "ok" : ""); }
    E = KB.variants.orig.e; drive(0); k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (fait < path.length) fait = Math.min(path.length, fait + dt / 0.9); rendu(); }).play();
  }
});
})();
/* </v8 um-c11-konigsberg> */

/* 18 ---------------------------------------------------------------- Möbius */
/* <v8 um-c11-mobius> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair », 3D que l'on tourne : la fourmi colore la face qu'elle parcourt ; puis les ciseaux */
var H = 620, TAU = 6.283185307, BLEU = "#2f86d6", PAP = "#f7eedb", VERT = "#1f9d72", ORA = "#ea7a1a";
SFA.sim({
  id: "um-c11-mobius", ch: "c11", tag: "Topologie · 3D",
  titre: "Le ruban de Möbius : une seule face, un seul bord",
  resume: "Une bande de papier recollée après un demi-tour n'a plus qu'une face et un bord : une fourmi la parcourt sans jamais traverser le papier.",
  but: "Glisse dans le cadre pour tourner le ruban, attrape la fourmi pour la promener : tout le papier qu'elle visite devient bleu. Change le nombre de demi-tours, puis coupe le ruban au milieu et regarde ce qui arrive.",
  aRetenir: "Avec un nombre impair de demi-tours, le ruban n'a qu'une face et qu'un bord : il est non orientable. Avec un nombre pair, il a deux faces et deux bords, comme un anneau ordinaire. Découpé en suivant la ligne médiane, un Möbius reste d'un seul morceau : un ruban deux fois plus long, vrillé de deux tours complets, qui a maintenant deux faces. Un ruban à nombre pair de demi-tours donne deux anneaux (séparés pour 0 demi-tour, enlacés pour 2). Paramétrisation du ruban : x = (1 + v·cos(u/2))·cos u, y = (1 + v·cos(u/2))·sin u, z = v·sin(u/2). August Möbius et Johann Listing le décrivent indépendamment en 1858.",
  piege: "Après un tour, la fourmi est revenue au point de départ, mais de l'autre côté du papier. Il lui faut deux tours pour retrouver sa position : « dessus » et « dessous » sont la même et unique face.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, drag = null, W2 = 0.45;
    var kt = k.seg("Demi-tours du ruban", [[0, "0 (anneau)"], [1, "1 (Möbius)"], [2, "2 (tour complet)"], [3, "3"]], 1, function(){ stop(); ua = 0; vis = 0; });
    var cut = k.toggle("Couper le long de la ligne médiane", false, function(){ stop(); cu = 0; }), rot = k.toggle("Rotation automatique", true), ant = k.toggle("Fourmi", true);
    var demo = D.demo(k, function(){ kt.set(1); dz = 0; de = 0; drive(0); }), ro = k.readouts(["Faces", "Bords", "Fourmi : tours effectués", "Après la découpe"]), nt = D.note(k);
    var ua = 0, vis = 0, cu = 0, sep = 0, ver = 0, bo = 0, az = -1.57, el = 0.95, dz = 0, de = 0;
    function stop(){ if (!demo.on) return; demo.stop(); az += dz; el = D.clamp(el + de, 0.05, 1.5); dz = de = 0; ver = 0; bo = 0; if (!cut.value){ cu = 0; sep = 0; } else { cu = TAU; sep = 0.3; } if (ua >= 2 * TAU - 0.01) ua = 0.001, vis = 2 * TAU; }
    var TI = [[0, "Combien de faces a ce ruban ?", ""], [3.2, "La fourmi en fait le tour", ""],
      [5.4, [["1 tour : "], ["elle est dessous", ORA]], ["sans traverser le papier ni passer par le bord", "sans jamais traverser le papier"]],
      [10.2, [["2 tours : "], ["une seule face", "#1a5fa8"]], ["tout est bleu ; et un seul bord, le trait orange", "et un seul bord : le trait orange"]],
      [14.7, "On le coupe au milieu", ""],
      [18.5, [["Coupé : "], ["un seul morceau", "#0f7a5c"]], ["un ruban deux fois plus long, et non deux anneaux", "un ruban deux fois plus long"]]];
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ ua = t < 5.4 ? TAU * D.u(t, 0.3, 5.4) : TAU + TAU * D.ease(D.u(t, 6.7, 10.2)) * 0.9999; vis = ua; bo = 2 * TAU * D.ease(D.u(t, 10.6, 13.6)) * (t < 14.7 ? 1 : 0); cu = TAU * D.u(t, 15, 18.4); sep = 0.30 * D.ease(D.u(t, 18.5, 20)); ver = 2 * TAU * D.ease(D.u(t, 19.8, 22));
      az = -1.5708 + 0.28 * Math.sin(t * 0.6) * (1 - D.u(t, 9.4, 10.2)) - TAU * D.ease(D.u(t, 10.4, 14.4)) - cu - 0.22 * Math.max(0, t - 18.4); el = 0.95 - 0.35 * Math.sin(Math.PI * D.u(t, 10.4, 14.4)); }
    /* ---- géométrie ---- */
    function P(n, u, v){ var a = n ? n * u / 2 : 1.5708, r = 1 + v * Math.cos(a); return [r * Math.cos(u), r * Math.sin(u), v * Math.sin(a)]; }
    function rep(n, u, v){ var e = 1e-3, p = P(n, u, v), q = P(n, u + e, v), s = P(n, u, v + e), t = [(q[0] - p[0]) / e, (q[1] - p[1]) / e, (q[2] - p[2]) / e], b = [(s[0] - p[0]) / e, (s[1] - p[1]) / e, (s[2] - p[2]) / e], l = Math.hypot(t[0], t[1], t[2]), g = n ? -1 : 1; t = [t[0] / l, t[1] / l, t[2] / l];
      return {p:p, t:t, b:b, n:[g * (t[1] * b[2] - t[2] * b[1]), g * (t[2] * b[0] - t[0] * b[2]), g * (t[0] * b[1] - t[1] * b[0])]}; }
    function cam(){ var A = az + dz, E = D.clamp(el + de + (V.W < 420 ? 0.22 : 0), 0.05, 1.5), ca = Math.cos(A), sa = Math.sin(A), ce = Math.cos(E), se = Math.sin(E); return function(p){ var x = p[0] * ca - p[1] * sa, y = p[0] * sa + p[1] * ca; return [x, y * ce - p[2] * se, y * se + p[2] * ce]; }; }
    function som(p, q, m){ return [p[0] + q[0] * m, p[1] + q[1] * m, p[2] + q[2] * m]; }
    /* ---- gestes : la fourmi se glisse, le vide fait tourner ---- */
    c.pointer(function(type, q){ var p = V.pt(q), f = G.f, h = f && Math.hypot(p.x - f[0], p.y - f[1]) < 34;
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "grab"; return; }
      if (type === "down"){ if (h){ stop(); drag = "f"; } else drag = [p.x, p.y]; }
      if (type === "drag" && drag === "f" && G.pos){ var b = ua, bd = 1e9, i, z, d; for (i = -24; i <= 24; i++){ z = ua + i * 0.03; if (z < 0) continue; d = G.pos(z); d = Math.hypot(d[0] - p.x, d[1] - p.y) + Math.abs(i) * 0.25; if (d < bd){ bd = d; b = z; } } ua = b; vis = Math.max(vis, ua); }
      else if (type === "drag" && drag){ dz += (p.x - drag[0]) * 0.01; de = D.clamp(el + de + (p.y - drag[1]) * 0.008, 0.05, 1.5) - el; drag = [p.x, p.y]; }
      if (type === "up") drag = null; });
    function coul(hex, l){ return l < 1 ? D.shade(hex, (l - 1) * 0.92) : D.shade(hex, Math.min(0.55, l - 1)); }
    function ciseaux(ctx, x, y, a, s, o){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.lineCap = "round"; [1, -1].forEach(function(g){ ctx.save(); ctx.rotate(g * o); ctx.fillStyle = D.lin(ctx, 0, -s * 0.1, 0, s * 0.1, [[0, "#f2f5f9"], [1, "#8b98a9"]]); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(s * 1.05, 0); ctx.lineTo(0, g * s * 0.13); ctx.lineTo(-s * 0.12, -g * s * 0.02); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.rotate(-g * o); ctx.strokeStyle = "#c8372d"; ctx.lineWidth = s * 0.15; ctx.beginPath(); ctx.moveTo(-s * 0.04, 0); ctx.lineTo(-s * 0.3, g * s * 0.08); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-s * 0.55, g * s * 0.16, s * 0.27, s * 0.18, -g * 0.25, 0, TAU); ctx.stroke(); ctx.restore(); }); D.disc(ctx, 0, 0, s * 0.07, "#5f6b7a"); ctx.restore(); }
    function fourmi(ctx, R, pj, s, T, al){ ctx.save(); ctx.globalAlpha *= al; var co = "#7c2a17", i, g; function w(a, b, h){ return pj(som(som(som(R.p, R.t, a), R.b, b), R.n, h)); } ctx.strokeStyle = "#4a170b"; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = Math.max(1.5, s * 0.014);
      for (g = -1; g <= 1; g += 2) for (i = 0; i < 3; i++){ var f = 0.035 * Math.sin(T * 13 + i * 2.1 + (g > 0 ? 3.1 : 0)), a = w(0.02 - i * 0.03, g * 0.015, 0.05), m = w(0.07 - i * 0.07 + f * 0.6, g * 0.09, 0.085), e = w(0.11 - i * 0.11 + f, g * 0.145, 0.002); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(m[0], m[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
      for (g = -1; g <= 1; g += 2){ var a1 = w(0.13, g * 0.02, 0.07), m1 = w(0.19, g * 0.045, 0.10), e1 = w(0.235 + 0.012 * Math.sin(T * 5 + g), g * 0.05, 0.05); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(m1[0], m1[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke(); }
      [[-0.13, 0.075, 0.06, 0.05], [-0.03, 0.03, 0.05, 0.03], [0.03, 0.036, 0.055, 0.03], [0.115, 0.047, 0.06, 0.012]].forEach(function(q){ var A = w(q[0] - q[3], 0, q[2]), B = w(q[0] + q[3], 0, q[2]), r = q[1] * s, L = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, x = (A[0] + B[0]) / 2, y = (A[1] + B[1]) / 2; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); ctx.beginPath(); ctx.ellipse(0, 0, r + L * 0.7, r, 0, 0, TAU); ctx.fillStyle = co; ctx.fill(); ctx.restore(); D.disc(ctx, x - r * 0.28, y - r * 0.38, r * 0.36, "rgba(255,255,255,.38)"); }); ctx.restore(); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, n = on ? 1 : +kt.value, odd = n % 2 === 1, co = cu > 0, fini = cu > TAU - 0.01, tr = odd ? 2 * TAU : TAU, cm = cam(), sc = Math.min(W / 3.04, 182), cx = W / 2, cy = 302, dk = D.dk(ctx), Lx = [-0.42, -0.72, 0.55];
      if (fini && sep > 0) sc *= 1 - 0.57 * sep; function pj(p){ var q = cm(p); return [cx + q[0] * sc, cy - q[2] * sc, q[1]]; }
      if (on && h[2]) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (on){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha = t < 1 ? 1 : D.u(t, h[0], h[0] + 0.3); var s1 = mob ? 23 : 29; while (D.tw(ctx, h[1], s1, 800) > W - 48) s1 -= 0.5; D.T(ctx, h[1], 24, 46, {s: s1, w: 800, a: "left"}); ctx.restore(); } else { var nm = n + (n > 1 ? " demi-tours : " : " demi-tour : "); if (fini) D.head(ctx, W, [[n === 2 ? "Coupé : " : "Coupé au milieu : "], [odd ? "un seul morceau" : n ? "deux anneaux enlacés" : "deux anneaux", odd ? "#0f7a5c" : ORA]], n === 1 ? ["deux fois plus long, vrillé de deux tours complets", "deux fois plus long"] : n === 3 ? ["deux fois plus long, et noué en trèfle", "deux fois plus long, et noué"] : n ? ["chacun garde la longueur du ruban de départ", "de même longueur que le départ"] : ["séparés, chacun de la longueur de départ", "séparés, de même longueur"]);
        else D.head(ctx, W, [[nm], [odd ? "une seule face" : "deux faces", odd ? "#1a5fa8" : ORA]], odd ? ["la fourmi passe partout en deux tours", "tout est visité en deux tours"] : ["la fourmi n'atteint jamais l'autre face", "l'autre face n'est jamais visitée"]); }
      /* ombre au sol */
      D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; [1.3, 1.17, 1.04, 0.91, 0.78, 0.65, 0.52, 0.39, 0.26].map(function(z){ return [z, 0.021]; }).forEach(function(z){ ctx.strokeStyle = dk ? "rgba(0,6,18," + z[1] * 2.4 + ")" : "rgba(30,45,75," + z[1] + ")"; ctx.lineWidth = z[0] * W2 * sc; ctx.beginPath(); for (var i = 0; i <= 48; i++){ var q = pj([1.05 * Math.cos(i / 48 * TAU), 1.05 * Math.sin(i / 48 * TAU), -0.92]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); } ctx.closePath(); ctx.stroke(); }); ctx.restore(); });
      /* surface : petits quadrilatères rangés du fond vers l'avant */
      var It = [], nu = odd ? 264 : 132, nv = 3, bands = odd ? [1] : [1, -1];
      bands.forEach(function(sg){ var prev = null, i, j; for (i = 0; i <= nu; i++){ var u = i / nu * tr, um = u % TAU, gp = co && (fini || um < cu || (i === nu && odd === false)) ? 0.022 : 0, row = []; for (j = 0; j <= nv; j++) row.push(pj(P(n, u, sg * (sep + gp + (W2 - gp) * j / nv)))); if (prev) for (j = 0; j < nv; j++){ var U = (i - 0.5) / nu * tr, R = rep(n, U, sg * (sep + W2 * (j + 0.5) / nv)), o = cm(R.n); It.push({d:(prev[j][2] + row[j + 1][2] + prev[j + 1][2] + row[j][2]) / 4, a:prev[j], b:row[j], c:row[j + 1], e:prev[j + 1], o:o, U:U, j:j, sg:sg, i:i, um:(U % TAU)}); } prev = row; } });
      var ft = !co && (on ? t < 14.7 : ant.value), fR = null, fU = ua % (odd ? 2 * TAU : TAU), dep = !co && ft;
      if (!on && fini && ant.value){ ft = true; fR = rep(n, ua % tr, sep + W2 / 2); } else if (ft) fR = rep(n, fU, 0);
      G.pos = ft ? function(z){ return pj(rep(n, z, co ? sep + W2 / 2 : 0).p); } : null; G.f = null; var face = 1;
      if (fR){ var q0 = pj(som(fR.p, fR.n, 0.05)), no = cm(fR.n); face = no[1] < 0 ? 1 : 0; G.f = q0; It.push({d:q0[2] - (face ? 0.24 : -0.12), f:1}); }
      var D0 = null; if (dep){ D0 = rep(n, 0.0, W2 * 0.72); var dq = pj(som(D0.p, D0.n, 0.2)); It.push({d:dq[2] - (cm(D0.n)[1] < 0 ? 0.3 : -0.1), g:1}); }
      It.sort(function(a, b){ return b.d - a.d; });
      D.raw(ctx, function(){ ctx.lineJoin = "round"; It.forEach(function(q){
        if (q.f){ fourmi(ctx, fR, pj, sc, drag === "f" ? 0 : ua * 2.2, 1); return; }
        if (q.g){ var a = pj(D0.p), b = pj(som(D0.p, D0.n, 0.34)), m = pj(som(D0.p, D0.n, 0.19)), e = pj(som(som(D0.p, D0.n, 0.265), D0.t, 0.17)); D.line(ctx, [a, b], "#5f6b7a", 2.6); ctx.fillStyle = "#c8372d"; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(m[0], m[1]); ctx.closePath(); ctx.fill(); return; }
        var fr = q.o[1] < 0, s = fr ? 1 : -1, l = Math.max(0, (q.o[0] * Lx[0] + q.o[1] * Lx[1] + q.o[2] * Lx[2]) * s), K = odd ? (fr ? q.U : (q.U + TAU) % (2 * TAU)) : fr ? q.U : 99, hx = co && !odd ? (q.sg > 0 ? BLEU : ORA) : co ? (q.U < ver ? VERT : BLEU) : K < vis ? BLEU : PAP, pa = hx === PAP;
        ctx.fillStyle = ctx.strokeStyle = coul(hx, (pa ? 0.74 : 0.64) + (pa ? 0.30 : 0.46) * l + (pa ? 0 : 0.34 * Math.pow(l, 9))); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(q.a[0], q.a[1]); ctx.lineTo(q.b[0], q.b[1]); ctx.lineTo(q.c[0], q.c[1]); ctx.lineTo(q.e[0], q.e[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
        /* bords, ligne médiane */
        if (q.j === nv - 1){ var tb = on && q.U < bo; D.line(ctx, [q.e, q.c], tb ? ORA : pa ? "#b39a6c" : D.shade(hx, -0.42), tb ? 5 : 2); }
        if (q.j === 0){ if (co && (fini || q.um < cu)) D.line(ctx, [q.a, q.b], D.shade(hx, -0.42), 2); else if (co && q.i % 4 < 2) D.line(ctx, [q.a, q.b], "#ffffff", 2.4); } }); });
      /* la fourmi vue à travers le papier quand elle est derrière */
      if (fR && !face) D.raw(ctx, function(){ fourmi(ctx, fR, pj, sc, ua * 2.2, 0.5); });
      if (fR && !on && ant.value) D.appel(ctx, G.f[0], G.f[1], 24, "#c8372d", T0);
      if (dep){ var fb = pj(P(n, 0, W2 + 0.17)); if (cm(D0.n)[1] < 0.1 && (G.f ? Math.hypot(G.f[0] - fb[0], G.f[1] - fb[1]) > 74 || on && t < 10.2 : 1)) D.tag(ctx, "départ", D.clamp(fb[0], 44, W - 44), D.clamp(fb[1], 100, H - 122), {s: 14, c: "#c8372d"}); }
      if (co && !fini){ var z0 = rep(n, cu, 0), p0 = pj(z0.p), p1 = pj(som(z0.p, z0.t, 0.1)); D.raw(ctx, function(){ ciseaux(ctx, p0[0], p0[1], Math.atan2(p1[1] - p0[1], p1[0] - p0[0]), sc * 0.30, 0.16 + 0.15 * Math.sin(T0 * 11)); }); }
      /* carte du bas */
      var y0 = H - 104, x0 = 12, w0 = W - 24, bx = x0 + 16, bw = w0 - 32, f0 = vis / (2 * TAU), pc = odd ? f0 : Math.min(0.5, f0); D.card(ctx, x0, y0, w0, 92);
      function bar(y, x, w, fr, col, hb){ D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x, y, w, hb, hb / 2); ctx.clip(); ctx.fillStyle = dk ? "#2a3a55" : "#e9e3d4"; ctx.fillRect(x, y, w, hb); ctx.fillStyle = col; ctx.fillRect(x, y, w * fr, hb); ctx.restore(); }); }
      if (!co){ D.T(ctx, "papier visité, dessus et dessous", bx, y0 + 21, {s: mob ? 14 : 15, a: "left", c: D.MUT}); D.T(ctx, D.fx(Math.floor(pc * 100 + 0.02), 0) + " %", bx + bw, y0 + 21, {s: 20, w: 800, a: "right", c: "#1a5fa8"}); bar(y0 + 38, bx, bw, pc, BLEU, 18); D.line(ctx, [[bx + bw / 2, y0 + 35], [bx + bw / 2, y0 + 59]], D.INK, 2); D.T(ctx, "1 tour", bx + bw / 2, y0 + 75, {s: 14}); D.T(ctx, odd ? "2 tours" : "jamais", bx + bw, y0 + 75, {s: 14, a: "right", c: odd ? D.INK : "#a85a00"}); }
      else { var lb = 62, lx = bx + lb, lw = bw - lb, g1 = odd ? (on ? ver / (2 * TAU) : 1) : 1; D.T(ctx, "avant", bx, y0 + 29, {s: 14.5, a: "left"}); bar(y0 + 20, lx, lw / 2, 1, BLEU, 18); D.T(ctx, "après", bx, y0 + 63, {s: 14.5, a: "left"}); if (fini && odd) bar(y0 + 54, lx, lw, g1, on ? VERT : BLEU, 18); else if (fini){ bar(y0 + 54, lx, lw / 2 - 4, 1, BLEU, 18); bar(y0 + 54, lx + lw / 2 + 4, lw / 2 - 4, 1, ORA, 18); } else D.T(ctx, "?", lx + 8, y0 + 63, {s: 20, w: 800, a: "left", c: D.MUT}); D.T(ctx, mob ? "longueur" : "longueur du ruban", lx + lw, y0 + 29, {s: 14, a: "right", c: D.MUT}); }
      V.end();
      /* cases et note */
      var lp = Math.floor(ua / TAU + 1e-3), su = !on || t >= 10.2, ap = on ? fini && t >= 18.5 : cut.value; ro.set(0, !su ? "?" : co ? (fini ? "2" + (odd ? "" : " par anneau") : "on coupe…") : odd ? "1 seule" : "2"); ro.set(1, !su ? "?" : co ? (fini ? "2" + (odd ? "" : " par anneau") : "on coupe…") : odd ? "1 seul" : "2");
      ro.set(2, co ? (on ? "—" : ant.value ? String(Math.floor(ua / tr + 1e-3)) + " du ruban coupé" : "—") : on || ant.value ? lp + (odd ? (lp % 2 ? " (elle est dessous)" : lp ? " (côté de départ)" : "") : lp ? " (même côté)" : "") : "—"); ro.set(3, ap ? (odd ? "1 morceau, 2 fois plus long" : n ? "2 anneaux enlacés" : "2 anneaux séparés") : "—");
      nt(on ? (t < 10.2 ? "La fourmi marche droit devant elle, sans franchir le bord. En bleu : le papier qu'elle a déjà visité." : t < 14.7 ? "Deux tours suffisent pour visiter tout le papier : « dessus » et « dessous » sont la même face." : "Chaque bord de la coupe se raccorde à l'autre après un tour : le ruban ne se sépare pas.") : co ? (odd ? "Après un tour, la moitié gauche se raccorde à la moitié droite : il n'y a donc qu'un seul morceau. Ce nouveau ruban a deux faces et deux bords." : "Chaque moitié se referme sur elle-même : on obtient deux anneaux" + (n ? ", passés l'un dans l'autre." : ".")) : odd ? "Nombre impair de demi-tours : après un tour, la fourmi est de l'autre côté du papier ; après deux tours, elle est revenue." : "Nombre pair de demi-tours : après un tour, la fourmi est revenue du même côté. Elle ne verra jamais l'autre face."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); if (cut.value) cut.set(false); } else { if (rot.value && !drag) az += dt * 0.3; if (ant.value && drag !== "f"){ ua += dt * 0.95; vis = Math.max(vis, ua); } if (!cut.value){ cu = 0; sep = 0; } else if (cu < TAU) cu = Math.min(TAU, cu + dt * 2.6); else sep = Math.min(0.3, sep + dt * 0.22); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c11-mobius> */

/* 19 ---------------------------------------------------------------- marche aléatoire */
/* <v8 um-c11-marche-aleatoire> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : une rue, un réverbère, des marcheurs ; la foule s'empile au-dessus de sa position, et dessous chaque trajet se trace dans la bande ±√n */
var H = 620, NW = 400, TM = 400, ORA = "#e8741a", ORT = "#b35200", VE = D.GREEN;
function mul(s){ return function(){ s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
SFA.sim({
  id: "um-c11-marche-aleatoire", ch: "c11", tag: "Probabilités · processus",
  titre: "La marche aléatoire : l'ivrogne et le √n",
  resume: "À chaque pas on part à gauche ou à droite au hasard : on s'éloigne en moyenne comme √n, et la foule dessine une cloche.",
  but: "400 marcheurs partent du même réverbère. Glisse le curseur vert sur le graphique pour avancer ou reculer dans le temps, compare leur étalement à ±√n, puis passe en 2 dimensions pour voir la foule dans les rues d'une ville.",
  aRetenir: "Après n pas de ±1 équiprobables, la position a pour moyenne 0 et pour variance n : l'écart typique est √n (et non n). L'histogramme est une loi binomiale qui tend vers la loi normale N(0 ; √n) (moyenne 0, écart-type √n). En 2 dimensions, ⟨r²⟩ = n exactement. Pólya (1921) : en dimension 1 et 2, on revient à l'origine avec probabilité 1 (« tous les chemins mènent à Rome »), en dimension 3 seulement avec la probabilité ≈ 0,34. Le nom « marche aléatoire » vient de Karl Pearson (1905) ; le lien avec le mouvement brownien est établi par Einstein (1905).",
  piege: "Une marche équilibrée n'est pas « ramenée » vers 0 : elle ne retourne vers l'origine que par hasard. La distance typique grandit, mais plus lentement que le nombre de pas (√n).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = false, X, Y, STA = [], nf = 0, cam = 20, marche = true;
    var mode = k.seg("Espace", [["1", "1 dimension"], ["2", "2 dimensions"]], "1", function(){ stop(); tirer(Math.random); nf = 0; marche = true; }), q = k.slider("Probabilité d'un pas vers la droite (1 dimension)", 0.3, 0.7, 0.01, 0.5, "", function(){ stop(); tirer(Math.random); }), sp = k.seg("Cadence", [[4, "lente"], [15, "normale"], [60, "rapide"]], 15, function(){ stop(); });
    k.button("▶ / ⏸", function(){ var on = demo.on; stop(); if (nf >= TM) nf = 0, marche = true; else marche = on ? false : !marche; }, true); k.button("Recommencer", function(){ stop(); tirer(Math.random); nf = 0; marche = true; }); k.button("+ 50 pas", function(){ stop(); nf = Math.min(TM, Math.floor(nf) + 50); });
    var demo = D.demo(k, function(){ debut(); }), ro = k.readouts(["Pas n", "Moyenne observée", "Écart-type observé", "Théorie", "Ont déjà revisité l'origine"]), nt = D.note(k);
    /* tous les trajets sont tirés d'un coup : X[marcheur × (TM + 1) + n] ; puis moyenne, écart-type et retours à l'origine pour chaque n */
    function tirer(R){ var two = mode.value === "2", w, i, o, x, y, z, p = two ? 0.5 : +q.value, ret = new Int32Array(TM + 2); X = new Int16Array(NW * (TM + 1)); Y = two ? new Int16Array(NW * (TM + 1)) : null; for (w = 0; w < NW; w++){ x = y = 0; o = w * (TM + 1); var vu = false; for (i = 1; i <= TM; i++){ z = R(); if (two){ if (z < 0.25) x++; else if (z < 0.5) x--; else if (z < 0.75) y++; else y--; Y[o + i] = y; } else x += z < p ? 1 : -1; X[o + i] = x; if (!vu && !x && !y){ vu = true; ret[i]++; } } }
      STA = []; var rc = 0; for (i = 0; i <= TM; i++){ var m = 0, my = 0, s = 0; for (w = 0; w < NW; w++){ x = X[w * (TM + 1) + i]; y = two ? Y[w * (TM + 1) + i] : 0; m += x; my += y; s += x * x + y * y; } rc += ret[i]; m /= NW; s /= NW; STA.push({m: m, my: my / NW, s: two ? Math.sqrt(s) : Math.sqrt(Math.max(0, s - m * m)), r2: s, rc: rc}); } }
    function debut(){ mode.set("1"); q.set(0.5); tirer(mul(GRAINE)); marche = true; drive(0); }
    var GRAINE = 35820;
    function stop(){ if (demo.on){ nf = demo.t < 7.7 ? 0 : Math.round(nf); marche = true; } demo.stop(); }
    function drive(t){ nf = t < 3.6 ? Math.max(0, (t - 0.4) * 2.8) : t < 7.2 ? 8.96 + 27.04 * Math.pow((t - 3.6) / 3.6, 1.3) : t < 7.7 ? 36 : t < 11.8 ? 100 * Math.pow(D.u(t, 8.2, 11.6), 1.7) : t < 15.6 ? 100 : t < 19.3 ? D.lerp(100, 400, D.u(t, 15.8, 19.1)) : 400; cam = t < 7.7 ? D.lerp(20, 36, D.ease(D.u(t, 3.8, 6.4))) : t < 15.6 ? D.lerp(36, 100, D.ease(D.u(t, 7.7, 9.4))) : D.lerp(100, 400, D.ease(D.u(t, 15.6, 18.6))); }
    var TI = [[0, "Marcher au hasard : où arrive-t-on ?", ""],
      [3.6, [["Un pas : "], ["gauche ou droite", ORT]], "à pile ou face, sans mémoire du pas précédent"],
      [7.7, "On lance 400 marcheurs", ""],
      [11.8, [["100 pas : "], ["10 pas d'écart", VE]], ["moyenne 0 : autant à gauche qu'à droite ; écart typique √100 = 10", "moyenne 0, écart typique √100 = 10"]],
      [15.6, "Et avec 4 fois plus de pas ?", ""],
      [19.3, [["400 pas : "], ["20 pas d'écart", VE]], ["4 fois plus de pas, seulement 2 fois plus loin : √400 = 20", "seulement 2 fois plus loin : √400 = 20"]],
      [23.8, [["Écart typique : "], ["√n pas du départ", VE]], ["n = nombre de pas ; et la foule dessine une cloche"]]];
    c.pointer(function(type, e){ var p = V.pt(e), A = G.A, h = A && p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 26; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ nf = D.clamp(Math.round(A.ix(p.x)), 0, TM); marche = false; } if (type === "up") drag = false; });
    /* marcheur de face, qui titube */
    function bonhomme(ctx, x, y, s, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(a * 0.5) * 0.10); ctx.lineCap = "round"; ctx.lineWidth = s * 0.115; ctx.strokeStyle = "#24364f"; ctx.beginPath(); var w = Math.sin(a) * 0.14; ctx.moveTo(0, -s * 0.44); ctx.lineTo(-s * (0.07 + w), 0); ctx.moveTo(0, -s * 0.44); ctx.lineTo(s * (0.07 + w), 0); ctx.stroke(); ctx.strokeStyle = D.shade(ORA, -0.16); ctx.lineWidth = s * 0.09; ctx.beginPath(); ctx.moveTo(-s * 0.11, -s * 0.74); ctx.lineTo(-s * 0.22, -s * (0.50 - w * 0.6)); ctx.moveTo(s * 0.11, -s * 0.74); ctx.lineTo(s * 0.22, -s * (0.50 + w * 0.6)); ctx.stroke(); D.rr(ctx, -s * 0.15, -s * 0.82, s * 0.30, s * 0.42, s * 0.10); ctx.fillStyle = ORA; ctx.fill(); D.disc(ctx, 0, -s * 0.93, s * 0.105, "#f0c39a"); ctx.beginPath(); ctx.arc(0, -s * 0.95, s * 0.11, Math.PI, 0); ctx.fillStyle = "#4a3020"; ctx.fill(); ctx.restore(); }
    function pos(w, nn, T){ var i = Math.floor(nn), f = nn - i, o = w * (TM + 1); return i >= TM ? T[o + TM] : D.lerp(T[o + i], T[o + i + 1], D.ease(f)); }
    function rue(ctx, W, y0, yS, y1, u, cx, dk){ var i, xr = W / 2 / u, C = dk ? ["#14223a", "#1b2d4a", "#22375a", "#ffd75e"] : ["#eaf2fa", "#d3dfec", "#c7d5e5", "#eef4fa"]; ctx.fillStyle = C[0]; ctx.fillRect(10, y0, W - 20, yS - y0); for (i = -8; i <= 8; i++){ var bx = i * 17 - 8.5, hh = 11 + 7 * Math.abs(Math.sin(i * 2.3 + 1)) + (i === 0 ? 2 : 0), x = cx + bx * u, w = 16 * u, t; if (x > W || x + w < 0) continue; hh = Math.min(hh * u * 0.85 + 30, yS - y0 - 26 - 12 * Math.abs(Math.sin(i * 1.7))); ctx.fillStyle = C[1 + (i & 1)]; ctx.fillRect(x, yS - hh, w, hh); var nc = u > 9 ? 5 : u > 5.5 ? 4 : 3, cw = w / (nc * 2 + 1), nl = Math.floor((hh - 18) / 34), j, l; for (j = 0; j < nc; j++) for (l = 0; l < nl; l++){ ctx.fillStyle = dk ? ((i * 7 + j * 3 + l * 5) % 4 === 0 ? "#b0904a" : "#2c4468") : C[3]; ctx.fillRect(x + cw * (1 + 2 * j), yS - hh + 14 + l * 34, cw, 17); } }
      ctx.fillStyle = dk ? "#3a4d6c" : "#aab6c5"; ctx.fillRect(10, yS, W - 20, y1 - yS); ctx.fillStyle = dk ? "#54698d" : "#e2e7ee"; ctx.fillRect(10, yS, W - 20, 7);
      var hl = Math.max(74, 9 * u), lx = cx; ctx.strokeStyle = dk ? "#8fa5c4" : "#4b5b72"; ctx.lineCap = "round"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx, yS); ctx.lineTo(lx, yS - hl); ctx.stroke(); ctx.fillStyle = D.rad(ctx, lx, yS - hl - 6, 2, 34, [[0, "rgba(255,205,90,.75)"], [1, "rgba(255,205,90,0)"]]); ctx.beginPath(); ctx.arc(lx, yS - hl - 6, 34, 0, 6.2832); ctx.fill(); D.disc(ctx, lx, yS - hl - 6, 8, "#ffcf5a"); ctx.fillStyle = dk ? "#8fa5c4" : "#4b5b72"; ctx.fillRect(lx - 7, yS - 5, 14, 5); }
    function rendu(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), two = mode.value === "2", p = two ? 0.5 : +q.value, n = Math.min(TM, Math.floor(nf + 1e-6)), st = STA[n], seul = on && t < 7.7, dr = 2 * p - 1, sg = 2 * Math.sqrt(p * (1 - p)), mu = dr * n, sn = sg * Math.sqrt(n), i, j, w, x, y, cx = W / 2, res = !on || t >= 11.8;
      if (on) D.head(ctx, W, h[1], h[2], null, t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [[D.fx(n, 0) + " pas : "], ["écart " + D.fx(st.s, 1), D.BLUE]], two ? ["on attend √n = √" + n + D.sg(Math.sqrt(n), 1) + D.nz(Math.sqrt(n), 1) + " pas du départ", "on attend √" + n + D.sg(Math.sqrt(n), 1) + D.nz(Math.sqrt(n), 1)] : p === 0.5 ? ["moyenne " + D.fx(st.m, 1) + " ; on attend 0 et √" + n + D.sg(sn, 1) + D.nz(sn, 1), "attendu : √" + n + D.sg(sn, 1) + D.nz(sn, 1)] : ["moyenne " + D.fx(st.m, 1) + " ; on attend " + D.nz(mu, 1) + " et un écart de " + D.fx(sn, 1), "attendu : moyenne " + D.nz(mu, 1) + ", écart " + D.fx(sn, 1)]);
      var y0 = 92, y1 = two ? (mob ? 408 : 424) : (mob ? 366 : 374), yS = y1 - 62, xr = 3.1 * Math.sqrt(cam) * sg + Math.abs(dr) * cam, u = (W / 2 - 24) / xr, pas = D.nice(xr / 3.2), sN = Math.sqrt(n);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip();
        if (!two){ rue(ctx, W, y0, yS, y1, u, cx, dk);
          /* règle au sol */
          for (i = -Math.floor(xr / pas) * pas; i <= xr; i += pas){ x = cx + i * u; if (x < 26 || x > W - 26) continue; D.line(ctx, [[x, yS + 8], [x, yS + 15]], dk ? "#dfe8f5" : "#33445c", 1.6); D.T(ctx, (i > 0 ? "+" : "") + D.fx(i, 0), x, yS + 25, {s: 13, w: 800, c: dk ? "#eef4fc" : "#1d2c42"}); }
          if (seul){ x = cx + pos(0, nf, X) * u; var ht = Math.min(112, 4.9 * u), dir = n < TM ? X[n + 1] - X[n] : 0, fr = nf - n; bonhomme(ctx, x, yS + 5, ht, nf * Math.PI); if (t > 0.4 && t < 7.2 && n < 14) [-1, 1].forEach(function(z){ ctx.save(); ctx.globalAlpha = z === dir ? 1 : 0.28; D.arrow(ctx, x + z * ht * 0.30, yS - ht * 0.62, x + z * (ht * 0.30 + 34), yS - ht * 0.62, ORA, 4, 12); D.T(ctx, "1/2", x + z * (ht * 0.30 + 16), yS - ht * 0.62 - 15, {s: 15, w: 800, c: dk ? "#ffb877" : ORT}); ctx.restore(); }); }
          else { /* la foule : un point par marcheur, empilé au-dessus de sa position */
            var cn = {}, mx = 1, d = Math.min(2 * u * 0.94, 9), dy, hv = yS - y0 - 34; for (w = 0; w < NW; w++){ x = X[w * (TM + 1) + n]; cn[x] = (cn[x] || 0) + 1; mx = Math.max(mx, cn[x]); } dy = Math.min(d * 0.94, hv / mx); d = D.clamp(dy * 1.12, Math.min(d, 5), d); var mc = {}, xs = X[n]; for (w = NW - 1; w >= 0; w--){ x = X[w * (TM + 1) + n]; j = mc[x] = (mc[x] || 0) + 1; var px = cx + x * u; if (px < 12 || px > W - 12) continue; D.disc(ctx, px, yS - (j - 0.5) * dy - 1, d / 2, w === 0 ? ORA : (j + w) % 3 ? (dk ? "#6aa6ee" : "#2f74c0") : (dk ? "#8abcf5" : "#4b8dd4")); }
            x = cx + xs * u; y = yS - cn[xs] * dy; D.disc(ctx, x, y + dy / 2 - 1, Math.max(4.4, d / 2 + 1.5), "#ffffff"); D.disc(ctx, x, y + dy / 2 - 1, Math.max(3, d / 2), ORA);
            if (n >= 16 && (!on || t > 23.8)){ var K = []; for (i = 0; i <= 100; i++){ var z = mu + (-3.1 + 6.2 * i / 100) * sn; K.push([cx + z * u, yS - NW * 2 * Math.exp(-0.5 * Math.pow((z - mu) / sn, 2)) / (sn * 2.5066283) * dy]); } D.line(ctx, K, dk ? "#f2f6fc" : "#13233a", 2.4, [7, 5]); } }
          /* écart typique */
          if (!seul && n > 3 && res){ var xa = cx + (mu - sn) * u, xb = cx + (mu + sn) * u, yv = yS + 46, g = dk ? "#5fe0ae" : "#0b6b4f"; [xa, xb].forEach(function(z){ D.line(ctx, [[z, yS - 2], [z, yS + 16]], g, 2.6); D.line(ctx, [[z, yv - 9], [z, yv + 9]], g, 2.6); }); D.arrow(ctx, cx + mu * u, yv, xa, yv, g, 3, 10); D.arrow(ctx, cx + mu * u, yv, xb, yv, g, 3, 10); var tz = p === 0.5 ? "±√n" + D.sg(sn, 1) + "±" + D.nz(sn, 1) : "moyenne ± " + D.fx(sn, 1), tw = D.tw(ctx, tz, 15, 800); if (tw + 48 < xb - xa) { D.rr(ctx, cx + mu * u - tw / 2 - 6, yv - 10, tw + 12, 20, 6); ctx.fillStyle = dk ? "#3a4d6c" : "#aab6c5"; ctx.fill(); D.T(ctx, tz, cx + mu * u, yv + 0.5, {s: 15, w: 800, c: g}); } else D.T(ctx, tz, xb + 10 + tw > W - 20 ? xa - 10 : xb + 10, yv + 0.5, {s: 15, w: 800, c: g, a: xb + 10 + tw > W - 20 ? "right" : "left"}); } }
        else { /* plan de la ville : carrefours aux positions entières (regroupés quand on dézoome) */
          var cy = (y0 + y1) / 2, R2 = 2.35 * Math.sqrt(cam), v = ((y1 - y0) / 2 - 10) / R2, kk = v > 7 ? 1 : v > 3.4 ? 2 : 5, a = Math.ceil(W / 2 / v / kk) + 1; ctx.fillStyle = dk ? "#101d33" : "#f3f6fa"; ctx.fillRect(10, y0, W - 20, y1 - y0); ctx.fillStyle = dk ? "#1c2f4e" : "#dbe5f0"; for (i = -a; i < a; i++) for (j = -a; j < a; j++){ var bs = kk * v, m = Math.max(1.2, Math.min(3.4, bs * 0.15)); x = cx + i * bs; y = cy + j * bs; if (y > y1 || y + bs < y0) continue; if ((i * 5 + j * 11 + 99) % 13 === 0) ctx.fillStyle = dk ? "#1c4038" : "#cfe6d2"; ctx.fillRect(x + m, y + m, bs - 2 * m, bs - 2 * m); ctx.fillStyle = dk ? "#1c2f4e" : "#dbe5f0"; }
          for (w = 1; w < NW; w++) D.disc(ctx, cx + pos(w, nf, X) * v, cy + pos(w, nf, Y) * v, Math.max(2.2, Math.min(3.6, v * 0.34)), dk ? "rgba(120,178,245,.85)" : "rgba(37,103,180,.72)"); var L2 = []; for (i = 0; i <= n; i++) L2.push([cx + X[i] * v, cy + Y[i] * v]); L2.push([cx + pos(0, nf, X) * v, cy + pos(0, nf, Y) * v]); D.line(ctx, L2, ORA, 2.2); D.disc(ctx, L2[n + 1][0], L2[n + 1][1], 6.5, "#ffffff"); D.disc(ctx, L2[n + 1][0], L2[n + 1][1], 5, ORA);
          ctx.strokeStyle = dk ? "#5fe0ae" : "#0b6b4f"; ctx.lineWidth = 2.8; ctx.setLineDash([8, 5]); ctx.beginPath(); ctx.arc(cx, cy, Math.sqrt(nf) * v, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); D.disc(ctx, cx, cy, 5, "#13233a"); D.disc(ctx, cx, cy, 2.6, "#ffcf5a"); if (n > 2){ var ya = cy - Math.sqrt(nf) * v - 15; D.T(ctx, "rayon √n" + D.sg(sN, 1) + D.nz(sN, 1), cx, ya < y0 + 14 ? cy + 20 : ya, {s: 15, w: 800, c: dk ? "#5fe0ae" : "#0b6b4f", halo: dk ? "#101d33" : "#ffffff", hw: 5}); } }
        ctx.restore(); });
      /* carte du bas */
      D.card(ctx, 10, y1 + 8, W - 20, H - y1 - 18); var T = y1 + 47, B = H - 42, L = mob ? 50 : 54, R = W - 30, x1 = cam, tx = D.nice(x1 / 4), XT = [], A; for (i = 0; i <= x1 + 1e-6; i += tx) XT.push([i, D.fx(i, 0)]);
      if (!two){ var py = D.nice(xr / 2.1); if (py > 0.88 * xr) py /= 2; A = G.A = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: 0, x1: x1, y0: -xr, y1: xr, xt: XT, yt: [[-py, "−" + D.fx(py, 0)], [0, "0"], [py, D.fx(py, 0)]]}); D.T(ctx, "position", 24, T - 21, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "nombre de pas n", R, B + 25, {s: 13.5, w: 700, c: D.MUT, a: "right"});
        var nm = on ? n : TM, hb = [], ba = [], ee = on && t < 11.8 ? D.u(t, 11, 11.8) : 1; if (ee > 0 && !seul){ for (i = 0; i <= 90; i++){ var z = Math.min(x1, on ? Math.max(nf, 1) : x1) * Math.pow(i / 90, 2); hb.push([A.X(z), A.Y(dr * z + sg * Math.sqrt(z))]); ba.push([A.X(z), A.Y(dr * z - sg * Math.sqrt(z))]); } ctx.save(); ctx.globalAlpha = ee; D.raw(ctx, function(){ ctx.beginPath(); hb.concat(ba.slice().reverse()).forEach(function(P, i){ ctx[i ? "lineTo" : "moveTo"](P[0], P[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(95,224,174,.16)" : "rgba(15,122,92,.13)"; ctx.fill(); }); D.line(ctx, hb, VE, 2.6); D.line(ctx, ba, VE, 2.6); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 6, A.R - A.L + 2, A.B - A.T + 12); ctx.clip(); ctx.lineWidth = 1.1; if (!seul) for (w = 1; w < 32; w++){ var PP = [], sa = Math.max(1, Math.floor(x1 / 200)); for (i = 0; i <= Math.min(n, x1 + 1); i += sa) PP.push([A.X(i), A.Y(X[w * (TM + 1) + i])]); if (PP.length > 1) D.line(ctx, PP, dk ? "rgba(120,178,245,.34)" : "rgba(37,103,180,.26)", 1.1); }
        var Q0 = []; for (i = 0; i <= Math.min(n, x1); i++) Q0.push([A.X(i), A.Y(X[i])]); Q0.push([A.X(Math.min(nf, x1)), A.Y(pos(0, nf, X))]); D.line(ctx, Q0, ORA, seul ? 3 : 2.2); ctx.restore(); D.disc(ctx, Q0[Q0.length - 1][0], Q0[Q0.length - 1][1], seul ? 6 : 4.5, ORA);
        if (ee > 0.5 && !seul){ var xm = on ? Math.min(nf, x1) : x1, xl = A.X(xm) - 4; if (p === 0.5){ D.T(ctx, "+√n", xl, A.Y(Math.sqrt(xm)) - 13, {s: 15, w: 800, c: VE, a: "right", halo: true}); D.T(ctx, "−√n", xl, A.Y(-Math.sqrt(xm)) + 14, {s: 15, w: 800, c: VE, a: "right", halo: true}); } } }
      else { var ym = x1 * 1.18, yy = D.nice(ym / 2.6), YT = []; for (i = 0; i <= ym; i += yy) YT.push([i, D.fx(i, 0)]); A = G.A = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: 0, x1: x1, y0: 0, y1: ym, xt: XT, yt: YT}); D.T(ctx, mob ? "moyenne de r²" : "moyenne du carré de la distance, ⟨r²⟩", 24, T - 21, {s: 14, w: 700, c: D.BLUE, a: "left"}); D.T(ctx, "nombre de pas n", R, B + 25, {s: 13.5, w: 700, c: D.MUT, a: "right"}); D.line(ctx, [[A.X(0), A.Y(0)], [A.X(x1), A.Y(x1)]], VE, 2, [6, 4]); D.T(ctx, "théorie : ⟨r²⟩ = n", A.R, T - 21, {s: 14, w: 800, c: VE, a: "right"}); var K2 = []; for (i = 0; i <= Math.min(n, x1); i++) K2.push([A.X(i), A.Y(Math.min(ym, STA[i].r2))]); if (K2.length > 1) D.line(ctx, K2, D.BLUE, 2.6); D.disc(ctx, K2[K2.length - 1][0], K2[K2.length - 1][1], 4.5, D.BLUE); }
      /* curseur du temps */
      var xn = A.X(Math.min(nf, x1)); D.line(ctx, [[xn, A.T - 2], [xn, A.B]], on ? D.MUT : VE, 1.5, [3, 3]); if (!on){ D.appel(ctx, xn, A.T, 8, VE, T0); D.dot(ctx, xn, A.T, VE, 7.5); }
      V.end();
      ro.set(0, seul ? n : n); ro.set(1, seul ? "?" : two ? "(" + D.fx(st.m, 1) + " ; " + D.fx(st.my, 1) + ")" : D.fx(st.m, 2)); ro.set(2, seul || (on && !res) ? "?" : two ? "√⟨r²⟩ = " + D.fx(st.s, 2) : D.fx(st.s, 2)); ro.set(3, on && !res ? "?" : two ? "√n = " + D.fx(Math.sqrt(n), 2) : "moy. " + D.nz(mu, 2) + " ; σ " + D.fx(sn, 2)); ro.set(4, seul ? "?" : D.pc(st.rc / NW, 0));
      nt(on && t < 7.7 ? "Un seul marcheur : son trajet est impossible à prévoir." : on && t < 11.8 ? "Un point = un marcheur, empilé au-dessus de sa position ; en orange, le marcheur suivi." : two ? "À chaque pas, un marcheur tire au hasard l'une des quatre rues. Le cercle vert a pour rayon √n." : p === 0.5 ? "Bande verte : ± √n. Environ 2 marcheurs sur 3 s'y trouvent quand n est grand ; l'écart double quand n est multiplié par 4." : "Pièce truquée : la foule dérive de 2p − 1 = " + D.nz(dr, 2) + " pas en moyenne à chaque pas, et s'étale quand même comme √n."); }
    debut(); k.draw(rendu);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } drive(demo.t); } else { if (marche && !drag && nf < TM) nf = Math.min(TM, nf + dt * sp.value); var c2 = nf <= 44 ? 50 : nf <= 92 ? 100 : nf <= 185 ? 200 : 400; if (!drag) cam += (c2 - cam) * Math.min(1, dt * 3); } rendu(); }).play();
  }
});
})();
/* </v8 um-c11-marche-aleatoire> */

/* 20 ---------------------------------------------------------------- Taylor */
var TF = {
  sin: {nom: "sin x", f: Math.sin, coef: function(kk, a){ return Math.sin(a + kk * PI / 2); }, ok: true},
  cos: {nom: "cos x", f: Math.cos, coef: function(kk, a){ return Math.cos(a + kk * PI / 2); }, ok: true},
  exp: {nom: "eˣ", f: Math.exp, coef: function(kk, a){ return Math.exp(a); }, ok: true},
  ln: {nom: "ln(1 + x)", f: function(x){ return x > -1 ? Math.log(1 + x) : NaN; }, c0: function(kk){ return kk === 0 ? 0 : (kk % 2 ? 1 : -1) / kk; }, ok: false},
  rat: {nom: "1/(1 + x²)", f: function(x){ return 1 / (1 + x * x); }, c0: function(kk){ return kk % 2 ? 0 : (kk / 2 % 2 ? -1 : 1); }, ok: false}
};
function fact(n){ var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
function taylorVal(fn, a, N, x){
  var s = 0, t = TF[fn], d = x - a, i;
  if (t.ok){ for (i = 0; i <= N; i++) s += t.coef(i, a) * Math.pow(d, i) / fact(i); }
  else { for (i = 0; i <= N; i++) s += t.c0(i) * Math.pow(x, i); }
  return s;
}
/* <v8 um-c11-taylor> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la formule se complète terme par terme, le polynôme épouse la courbe */
var M = D.M, H = 620;
/* fonctions : nom, valeur, k-ième coefficient de Taylor en a (dérivée divisée par k!), fenêtre du graphe */
var FN = {
  sin: {n:"sin *x*", v:function(x){ return "sin " + par(x); }, f:Math.sin, c:function(q, a){ return Math.sin(a + q * Math.PI / 2) / fa(q); }, x:[-7, 7], y:[-2, 2.45], xt:[-6, -4, -2, 2, 4, 6], yt:[-1, 1, 2], a:1, d:"!"},
  cos: {n:"cos *x*", v:function(x){ return "cos " + par(x); }, f:Math.cos, c:function(q, a){ return Math.cos(a + q * Math.PI / 2) / fa(q); }, x:[-7, 7], y:[-2, 2.45], xt:[-6, -4, -2, 2, 4, 6], yt:[-1, 1, 2], a:1, d:"!"},
  exp: {n:"e^{*x*}", v:function(x){ return "e^{" + D.nz(x, 2) + "}"; }, f:Math.exp, c:function(q, a){ return Math.exp(a) / fa(q); }, x:[-6, 4], xm:3.2, y:[-5, 25], xt:[-4, -2, 2, 4], yt:[10, 20], a:1, d:"!"},
  ln: {n:"ln(1 + *x*)", v:function(x){ return "ln(" + D.nz(1 + x, 2) + ")"; }, f:function(x){ return x > -1 ? Math.log(1 + x) : NaN; }, c:function(q){ return q ? (q % 2 ? 1 : -1) / q : 0; }, x:[-1.6, 3], y:[-3, 3], xt:[-1, 1, 2, 3], yt:[-2, -1, 1, 2], d:""},
  rat: {n:"1/(1 + *x*^{2})", v:function(x){ return "*f*(" + D.nz(x, 2) + ")"; }, f:function(x){ return 1 / (1 + x * x); }, c:function(q){ return q % 2 ? 0 : q / 2 % 2 ? -1 : 1; }, x:[-3.5, 3.5], y:[-1.5, 2], xt:[-3, -2, -1, 1, 2, 3], yt:[-1, 1], d:"1"}
};
function fa(n){ var f = 1, i; for (i = 2; i <= n; i++) f *= i; return f; }
function par(x){ return x < 0 ? "(" + D.nz(x, 2) + ")" : D.nz(x, 2); }
SFA.sim({
  id: "um-c11-taylor", ch: "c11", tag: "Analyse · approximation",
  titre: "Les polynômes de Taylor épousent la courbe de sin x",
  resume: "Un polynôme de degré N construit à partir des dérivées en un point colle de mieux en mieux à la fonction autour de ce point.",
  but: "Ajoute des termes : le polynôme (orange) colle à la courbe (bleu) sur un intervalle de plus en plus large. Glisse le point vert pour changer de centre a, le point rouge pour changer de x, et compare l'écart à la borne de Lagrange.",
  aRetenir: "T_N(x) = Σ f⁽ᵏ⁾(a)(x − a)ᵏ/k! pour k de 0 à N. Pour sin en a = 0 : x − x³/6 + x⁵/120 − x⁷/5040 + … L'erreur vérifie |f(x) − T_N(x)| ≤ M·|x − a|^(N+1)/(N+1)! où M majore |f^(N+1)| (reste de Lagrange) : pour sin, cos et e^x, elle tend vers 0 pour tout x. Mais pour ln(1 + x) et 1/(1 + x²) la série diverge pour |x| > 1 : le rayon de convergence est 1, même si la fonction 1/(1 + x²) est parfaitement lisse sur ℝ. Brook Taylor (1715) ; Colin Maclaurin pour le cas a = 0.",
  piege: "Un polynôme de Taylor n'est bon que près du centre a, et sa qualité dépend de la fonction : augmenter le degré n'élargit pas toujours l'intervalle où l'approximation est bonne (rayon de convergence).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, drag = null, wake = 5, nf = 5, A = 0, xv = 2;
    var fn = k.select("Fonction", [["sin", "sin x"], ["cos", "cos x"], ["exp", "eˣ"], ["ln", "ln(1 + x)  (centre 0)"], ["rat", "1/(1 + x²)  (centre 0)"]], "sin", function(){ stop(); var E = FN[fn.value]; x0.set(bx(+x0.value)); if (!E.a) a.set(0); lire(); });
    var N = k.slider("Degré N du polynôme", 0, 25, 1, 5, "", stop), a = k.slider("Centre a (sin, cos, exp)", -3.14, 3.14, 0.01, 0, "", function(){ stop(); if (!FN[fn.value].a) a.set(0); }), x0 = k.slider("Point d'essai x", -6, 6, 0.01, 2, "", stop);
    k.button("Ajouter un terme", function(){ stop(); var E = FN[fn.value], n = +N.value + 1; while (n < 25 && Math.abs(E.c(n, +a.value)) * fa(n) < 1e-9) n++; N.set(Math.min(25, n)); }, true);
    var demo = D.demo(k, function(){ fn.set("sin"); drive(0); }), ro = k.readouts(["f(x)", "T_N(x)", "Erreur |f − T_N|", "Borne de Lagrange"]), nt = D.note(k);
    function lire(){ var E = FN[fn.value]; A = E.a ? +a.value : 0; nf = +N.value; xv = bx(+x0.value); }
    function bx(x){ var E = FN[fn.value]; return D.clamp(x, fn.value === "ln" ? -0.95 : E.x[0] + 0.2, E.xm || E.x[1] - 0.2); }
    function stop(){ if (demo.on){ demo.stop(); if (nf < 1){ nf = 5; A = 0; xv = 2; } N.set(D.clamp(Math.floor(nf + 0.01), 1, 25)); a.set(Math.round(A * 100) / 100); x0.set(Math.round(xv * 100) / 100); } wake = 2; lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ nf = t < 2.6 ? -1 : va(t, [[2.6, 0], [3.2, 1], [5.1, 1], [5.8, 3], [7.6, 3], [8.3, 5], [10.1, 5], [11.3, 9], [14.8, 9], [15.5, 3], [20.2, 3], [21, 9]]); A = va(t, [[15.4, 0], [17, 2.5], [17.5, 2.5], [19.6, -2.2], [19.8, -2.2], [20.7, 0]]); xv = va(t, [[0, -6], [2.3, 2]]);
      N.set(D.clamp(Math.floor(nf + 0.01), 0, 25)); a.set(Math.round(A * 100) / 100); x0.set(Math.round(xv * 100) / 100); }
    var TI = [[0, [["Calculer "], ["sin 2", "BL"], [" avec + et × ?"]], ""],
      [3.2, [["Un terme : "], ["2", "OR"]], ["la tangente ; l'écart est encore de 1,09"]],
      [5.8, [["Deux termes : "], ["0,667", "OR"]], ["l'écart tombe à 0,24"]],
      [8.3, [["Trois termes : "], ["0,933", "OR"]], ["l'écart tombe à 0,024"]],
      [11.3, [["Cinq termes : "], ["0,9093", "OR"]], ["même arrondi que sin 2 à quatre décimales", "même arrondi que sin 2"]],
      [14.8, [["Il colle autour du "], ["centre *a*", "VE"]], ["avec les dérivées de la fonction en ce point", "avec les dérivées en ce point"]],
      [21, [["Oui : + et × suffisent"]], ["sin 2 ≈ 0,9093 avec cinq termes"]]];
    function tv(E, x){ var s = 0, d = x - A, i, n = Math.ceil(nf), p = 1; for (i = 0; i <= n; i++){ s += D.clamp(nf - i + 1, 0, 1) * E.c(i, A) * p; p *= d; } return s; }
    /* écart lisible : 2 chiffres significatifs ; m = écriture du canevas (exposant ^{…}), sinon exposant en caractères */
    function p10(e, m){ return m ? "10^{−" + e + "}" : "10⁻" + String(e).split("").map(function(z){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[z]; }).join(""); }
    function dec(v, m){ if (v < 1e-12) return "moins de " + p10(12, m); if (v < 1e-5){ var e = Math.ceil(-Math.log10(v)), z = v * Math.pow(10, e); if (z > 9.95){ z /= 10; e--; } return D.nz(z, 1) + "·" + p10(e, m); } return D.nz(v, v >= 1 ? 2 : Math.ceil(-Math.log10(v)) + 1); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), X = G.A, best = null, bd = 28; if (!X) return; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; } if (type === "up") drag = null;
      if (type === "drag" && drag){ var v = X.ix(p.x), E = FN[fn.value]; if (drag === "a") a.set(D.clamp(Math.round(v * 20) / 20, -3.14, 3.14)); else x0.set(D.clamp(bx(Math.round(v * 20) / 20), -6, 6)); lire(); } wake = 2; render(); });
    /* la formule développée au centre 0 */
    function formule(E, n){ var L = [], i, O = [[E.n, "BL"], " ≈ "]; for (i = 0; i <= n; i++){ var z = E.c(i, 0); if (Math.abs(z) * fa(i) < 1e-9) continue; L.push([i, z < 0]); } if (!L.length) return O.concat([["0", "OR"]]);
      var mx = V.W < 420 ? 4 : 5, cut = L.length > mx + 1; L.forEach(function(q, j){ if (cut && j > 2 && j < L.length - 1){ if (j === 3) O.push([" + …", "OR"]); return; } var i = q[0], s = j ? (q[1] ? " − " : " + ") : q[1] ? "−" : "", p = i === 0 ? "1" : i === 1 ? "*x*" : "*x*^{" + i + "}"; if (s) O.push([s, "OR"]); if (i < 2 || E.d === "1") O.push([p, "OR"]); else O.push({f:[[[p, "OR"]], [[i + E.d, "OR"]]], c:"OR"}); }); return O; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, E = FN[fn.value], n = Math.floor(nf + 0.01), fixe = Math.abs(nf - Math.round(nf)) < 1e-3, F = E.f(xv), P = tv(E, xv), er = Math.abs(F - P), c0 = Math.abs(A) < 1e-9, aff = nf > -0.5, gen = !c0 || on && t > 14.8 && t < 20.7;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], t < 1 ? 1 : D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Degré " + n + " : "], ["écart " + dec(er, 1), "RO"]], [E.v(xv) + " ≈ " + D.nz(F, 4) + " ; le polynôme donne " + D.nz(P, 4), E.v(xv) + " ≈ " + D.nz(F, 4) + " ; polynôme : " + D.nz(P, 4)]);
      /* formule */
      if (!aff) M.eq(ctx, [[E.n, "BL"], " ≈ ", ["?", "OR"]], W / 2, 122, {s: mob ? 34 : 40});
      else if (gen) M.eq(ctx, [["*T*_{" + n + "}(*x*)", "OR"], " = ", {g:"∑", b:"*k* = 0", h:String(n)}, " ", {f:[[["*f*^{ (*k*)}("], ["*a*", "VE"], [")"]], ["*k*!"]]}, " (*x* − ", ["*a*", "VE"], ")^{*k*}"], W / 2, 120, {s: mob ? 27 : 31, mx: W - 32});
      else M.eq(ctx, formule(E, Math.max(0, Math.ceil(nf - 1e-3))), W / 2, 122, {s: mob ? 34 : 40, mx: W - 32});
      if (!on || t < 14.8 || t > 21) { if (aff && fixe) M.eq(ctx, [["en "], ["*x* = " + D.nz(xv, 2), "RO"], [" :  "], [D.nz(P, 4), "OR"], ["  au lieu de  "], [D.nz(F, 4), "BL"]], W / 2, 176, {s: mob ? 17 : 19, mx: W - 32}); }
      else M.eq(ctx, [["ici "], ["*a* = " + D.fx(A, 2), "VE"]], W / 2, 184, {s: mob ? 17 : 19});
      /* graphe */
      var o = {L: 24, R: W - 30, T: 220, B: H - 66, x0: E.x[0], x1: E.x[1], y0: E.y[0], y1: E.y[1], quad: true, nx: "*x*", ny: "*y*"}, Lx = function(v){ return o.L + (v - o.x0) / (o.x1 - o.x0) * (o.R - o.L); }, Ly = function(v){ return o.B - (v - o.y0) / (o.y1 - o.y0) * (o.B - o.T); }, BO = [];
      function libre(b){ var q, x, y; for (q = 0; q < BO.length; q++) if (b[0] < BO[q][2] + 3 && b[2] > BO[q][0] - 3 && b[1] < BO[q][3] + 1 && b[3] > BO[q][1] - 1) return false; return [E.f].concat(aff ? [function(v){ return tv(E, v); }] : []).every(function(fc){ var z = null; for (x = b[0] - 2; x <= b[2] + 3; x += 2.5){ y = Ly(fc(o.x0 + (x - o.L) / (o.R - o.L) * (o.x1 - o.x0))); if (!isFinite(y)){ z = null; continue; } if (z === null) z = y; if (Math.max(y, z) > b[1] - 2 && Math.min(y, z) < b[3] + 2) return false; z = y; } return true; }); }
      function pose(t, s, L){ var w = M.w(ctx, t, s), q, b, r0 = null; for (q = 0; q < L.length; q++){ var x = D.clamp(L[q][0], w / 2 + 14, W - w / 2 - 14), y = D.clamp(L[q][1], o.T + 9, o.B - 9); b = [x - w / 2, y - s * 0.5, x + w / 2, y + s * 0.5]; if (!r0) r0 = [x, y, b]; if (libre(b) && !(b[0] < Lx(0) && b[2] > Lx(0))){ r0 = [x, y, b]; break; } } BO.push(r0[2]); return r0; }
      var vx = !on || t < 14.8 || t > 21, gx = Lx(xv), ga = Lx(A), gb = Ly(E.f(A)), gy = Ly(0), vy = Ly(F), vp = D.clamp(Ly(P), o.T, o.B), pe = E.f(A + 0.01) - E.f(A - 0.01), txx = "*x* = " + D.nz(xv, 2), txa = "*a* = " + D.nz(A, 2), txe = (mob ? "" : "écart ") + dec(er, 1), wa = M.w(ctx, txa, 17) / 2, we = M.w(ctx, txe, 17) / 2, Px = null, Pa = null, Pe = null;
      if (vx) BO.push([gx - 8, Math.min(vy, vp, gy) - 7, gx + 8, Math.max(vy, vp, gy) + 7]); if (aff) BO.push([ga - 9, gb - 9, ga + 9, gb + 9]);
      if (vx && (!on || t > 2.3)) Px = pose(txx, 17, [[gx, gy + 21], [gx, gy - 21], [gx + 42, gy + 21], [gx - 42, gy + 21], [gx + 42, gy - 21], [gx - 42, gy - 21], [gx, o.B - 10]]);
      if (aff) Pa = pose(txa, 17, (pe > 0 ? [[ga - 13 - wa, gb - 18], [ga + 13 + wa, gb + 18]] : [[ga + 13 + wa, gb - 18], [ga - 13 - wa, gb + 18]]).concat([[ga, gb - 24], [ga, gb + 24], [ga + 18 + wa, gb - 34], [ga - 18 - wa, gb - 34], [ga + 18 + wa, gb + 36], [ga, gb - 46], [ga, gb + 46]]));
      if (vx && aff && fixe){ var gm = (vy + vp) / 2, hau = Math.min(vy, vp) - 22, bas = Math.max(vy, vp, gy) + 40; Pe = pose(txe, 17, (Math.abs(vy - vp) > 46 ? [[gx + 12 + we, gm], [gx - 12 - we, gm], [gx + 12 + we, gm + 22], [gx + 12 + we, gm - 22], [gx - 12 - we, gm - 22]] : []).concat(F < 0 ? [[gx, Math.max(vy, vp) + 22], [gx, Math.max(vy, vp) + 40]] : []).concat([[gx, hau], [gx - 8, hau - 4], [gx - 14, hau - 10], [gx + 14 + we, hau], [gx - 14 - we, hau], [gx, hau - 22], [gx + 26 + we, hau - 30], [gx - 26 - we, hau - 30], [gx, bas], [gx + 14 + we, bas], [gx - 14 - we, bas], [gx, bas + 24], [gx, o.T + 12], [gx, o.B - 12], [W * 0.3, o.T + 12], [W * 0.75, o.B - 12], [W * 0.3, o.B - 12]])); }
      o.xt = E.xt.map(function(z){ var t1 = D.fx(z, 0), w = M.w(ctx, t1, 14.5) / 2; return [z, libre([Lx(z) - w, gy + 9, Lx(z) + w, gy + 21]) ? t1 : null]; }); o.yt = E.yt.map(function(z){ var t1 = D.fx(z, 0), w = M.w(ctx, t1, 14.5), ax0 = Lx(0); return [z, libre([ax0 - 9 - w, Ly(z) - 6, ax0 - 9, Ly(z) + 6]) ? t1 : null]; });
      var X = G.A = M.axes(ctx, o), px = X.X(xv), py = X.Y(F), y0 = X.ay;
      /* zone où l'écart reste sous 0,01 */
      if (aff){ var pas = (E.x[1] - E.x[0]) / 900, g = A, d = A; while (g > E.x[0] && Math.abs(E.f(g - pas) - tv(E, g - pas)) < 0.01) g -= pas; while (d < E.x[1] && Math.abs(E.f(d + pas) - tv(E, d + pas)) < 0.01) d += pas; if (d > g){ M.zone(ctx, function(x){ x.rect(X.X(g), X.T, X.X(d) - X.X(g), X.B - X.T); }, "VE", 0.10); M.line(ctx, [[X.X(g), y0], [X.X(d), y0]], "VE", 5); } }
      M.courbe(ctx, E.f, X, E.x[0], E.x[1], "BL", 3.2, 0, 220);
      if (aff) M.courbe(ctx, function(x){ return tv(E, x); }, X, E.x[0], E.x[1], "OR", 2.6, 0, 260);
      /* point x, écart */
      var yp = D.clamp(X.Y(P), X.T, X.B); if (vx){ M.line(ctx, [[px, y0], [px, py]], "RO", 1.3, [4, 4]); if (aff){ M.line(ctx, [[px, py], [px, yp]], "RO", 3.6); M.pt(ctx, px, yp, "OR", 5.5); } M.pt(ctx, px, py, "BL", 5.5); if (on) M.pt(ctx, px, y0, "RO", 5); else M.poi(ctx, px, y0, "RO", 8, T0);
        if (Px) M.T(ctx, txx, Px[0], Px[1], {s: 17, c: "RO", a: "center"}); if (Pe) M.T(ctx, txe, Pe[0], Pe[1], {s: 17, c: "RO", a: "center"}); }
      /* centre a */
      G.h = on ? [] : [["x", px, y0]]; if (aff){ if (on || !E.a) M.pt(ctx, ga, gb, "VE", 7); else { M.poi(ctx, ga, gb, "VE", 8.5); G.h.push(["a", ga, gb]); } M.T(ctx, txa, Pa[0], Pa[1], {s: 17, c: "VE", a: "center"}); }
      M.leg(ctx, W, H - 28, [[E.n, "BL"], aff ? ["polynôme de degré " + n, "OR"] : ["polynôme : ?", "OR"], ["zone où l'écart < 0,01", "VE"]].concat(mob && aff && vx ? [["écart", "RO"]] : []), mob ? 14.5 : 16); V.end();
      /* cases et note */
      var b = null, f6 = function(v){ return Math.abs(v) >= 1e5 ? D.fx(v, 0) : D.nz(v, 6); }; if (E.a) b = (fn.value === "exp" ? Math.exp(Math.max(A, xv)) : 1) * Math.pow(Math.abs(xv - A), n + 1) / fa(n + 1);
      ro.set(0, f6(F)); ro.set(1, aff && fixe ? f6(P) : "?"); ro.set(2, aff && fixe ? dec(er) : "?"); ro.set(3, !aff || !fixe ? "?" : b === null ? "—" : dec(b));
      if (!E.a) nt(Math.abs(xv) > 1 ? "Ici |x| > 1 : en dehors du rayon de convergence, la série diverge. Ajouter des termes finit par éloigner le polynôme de la fonction." : Math.abs(xv) === 1 ? "|x| = 1 : au bord du rayon de convergence, l'écart ne diminue que très lentement, ou pas du tout." : "|x| < 1 : dans le rayon de convergence, l'écart tend vers 0 quand N augmente.", Math.abs(xv) > 1 ? "warn" : ""); else if (!aff) nt("On remplace sin x par un polynôme : il ne demande que des additions et des multiplications."); else nt(on && t > 14.8 && t < 21 ? "Le polynôme de degré 3 a la même valeur et les mêmes dérivées première, deuxième et troisième que sin x au point a." : "L'écart réel reste sous la borne de Lagrange, |x − a|^(N+1)/(N+1)!" + (fn.value === "exp" ? " multiplié par la plus grande valeur de eˣ entre a et x." : ".")); }
    k.draw(function(){ if (!demo.on) lire(); wake = 2; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 um-c11-taylor> */

})();
