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
/* Mathématiques BA1 · chapitre c12 « Fondements : ensembles, preuves, nombres réels » — simulations SFA originales (lot MA1).
   Fichier autonome : toutes les aides sont privées (préfixe ma1). */
(function(){
"use strict";
var D = SFA.draw, F = SFA.fmt, PI = Math.PI;
var FONT = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif", MATH = "'STIX Two Text', 'Cambria Math', serif";
var INK = "#0f1b2d", GREY = "#5f6b7a", GREEN = "#2e7d4f", RED = "#b42318", AMBER = "#B45309", BLUE = "#1e3f8f", GOLD = "#d4a017";

/* ---------- aides communes ---------- */
function ma1Shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function ma1Rgba(hex, a){ var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
function ma1RR(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath();
}
function ma1Font(size, w, math){ return (w || 700) + " " + size + "px " + (math ? MATH : FONT); }
/* texte : taille réduite jusqu'à tenir dans maxW */
function ma1Text(ctx, s, x, y, o){
  o = o || {}; var size = o.size || 13; ctx.save(); ctx.font = ma1Font(size, o.weight, o.math);
  if (o.maxW){ while (size > 8 && ctx.measureText(s).width > o.maxW){ size -= 0.5; ctx.font = ma1Font(size, o.weight, o.math); } }
  ctx.textAlign = o.align || "center"; ctx.textBaseline = o.base || "middle";
  if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || INK; ctx.fillText(s, x, y); ctx.restore(); return size;
}
/* coupe une phrase en lignes de largeur maxW */
function ma1Wrap(ctx, s, maxW, font){
  ctx.save(); ctx.font = font; var words = s.split(" "), lines = [], cur = "";
  words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); ctx.restore(); return lines;
}
function ma1Shadow(ctx, x, y, rx, ry, a){
  var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(40,25,10," + (a || 0.32) + ")"); g.addColorStop(1, "rgba(40,25,10,0)");
  ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, 7); ctx.fill(); ctx.restore();
}
function ma1Ball(ctx, x, y, r, hex){
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.06, x, y, r * 1.05);
  g.addColorStop(0, ma1Shade(hex, 0.7)); g.addColorStop(0.5, hex); g.addColorStop(1, ma1Shade(hex, -0.45));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function ma1Arrow(ctx, x0, y0, x1, y1, col, w){
  var a = Math.atan2(y1 - y0, x1 - x0), L = 7 + (w || 2) * 1.6; ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * L * 0.6, y1 - Math.sin(a) * L * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - L * Math.cos(a - 0.42), y1 - L * Math.sin(a - 0.42)); ctx.lineTo(x1 - L * Math.cos(a + 0.42), y1 - L * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill(); ctx.restore();
}
/* hauteur du canevas selon la largeur (téléphone : plus haut) */
function ma1Ratio(c, wide, tall){ var r0 = c.resize; c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 480 ? tall : wide; r0(); }; c.resize(); }
function ma1Mobile(c){ return c.W < 480; }

/* décor : mur, plinthe, parquet en perspective */
function ma1Room(ctx, W, H, yWall){
  var g = ctx.createLinearGradient(0, 0, 0, yWall); g.addColorStop(0, "#f6f1e7"); g.addColorStop(1, "#e6dccb"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, yWall);
  g = ctx.createLinearGradient(0, yWall, 0, H); g.addColorStop(0, "#b98a5e"); g.addColorStop(1, "#d8ad7f"); ctx.fillStyle = g; ctx.fillRect(0, yWall, W, H - yWall);
  ctx.save(); ctx.strokeStyle = "rgba(90,55,25,.22)"; ctx.lineWidth = 1; var vx = W / 2, vy = yWall - (H - yWall) * 2.2, i;
  for (i = -8; i <= 8; i++){ var xb = W / 2 + i * W / 9; var t = (yWall - vy) / (H - vy); ctx.beginPath(); ctx.moveTo(vx + (xb - vx) * t, yWall); ctx.lineTo(xb, H); ctx.stroke(); }
  for (i = 1; i < 6; i++){ var yy = yWall + (H - yWall) * Math.pow(i / 6, 1.4); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
  ctx.restore();
  g = ctx.createLinearGradient(0, yWall - 7, 0, yWall + 2); g.addColorStop(0, "#fbf8f2"); g.addColorStop(1, "#c9b89e"); ctx.fillStyle = g; ctx.fillRect(0, yWall - 7, W, 9);
  g = ctx.createLinearGradient(0, yWall, 0, yWall + 18); g.addColorStop(0, "rgba(60,35,15,.25)"); g.addColorStop(1, "rgba(60,35,15,0)"); ctx.fillStyle = g; ctx.fillRect(0, yWall + 2, W, 18);
}
/* tableau noir */
function ma1Board(ctx, x, y, w, h){
  ma1Shadow(ctx, x + w / 2, y + h + 6, w * 0.5, 7, 0.18);
  var g = ctx.createLinearGradient(0, y - 6, 0, y + h + 6); g.addColorStop(0, "#9b6b3f"); g.addColorStop(1, "#6e4626"); ctx.fillStyle = g; ma1RR(ctx, x - 6, y - 6, w + 12, h + 12, 5); ctx.fill();
  g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, "#2f4a3f"); g.addColorStop(0.55, "#263d34"); g.addColorStop(1, "#1d3029"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.globalAlpha = 0.06; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(x + w * 0.3, y + h * 0.35, w * 0.25, h * 0.3, -0.3, 0, 7); ctx.fill(); ctx.restore();
  g = ctx.createLinearGradient(0, y + h + 2, 0, y + h + 8); g.addColorStop(0, "#a77a4d"); g.addColorStop(1, "#5e3b1f"); ctx.fillStyle = g; ctx.fillRect(x - 2, y + h + 2, w + 4, 6);
  ctx.fillStyle = "#f4f1e8"; ctx.fillRect(x + w * 0.7, y + h + 1, 14, 3); ctx.fillStyle = "#f3d27a"; ctx.fillRect(x + w * 0.76, y + h + 1, 10, 3);
}

/* =====================================================================
   1. ∀∃ ou ∃∀ : l'ordre des quantificateurs
   ===================================================================== */
var Q_SHIRT = ["#2563eb", "#dc2626", "#059669", "#d97706", "#7c3aed", "#db2777"], Q_HAIR = ["#3b2a1e", "#1f1a17", "#7a4a22", "#c59b5f", "#2b2320", "#5a3825"], Q_SKIN = ["#f1c9a5", "#d9a27c", "#f5d3b8", "#a86f4c", "#eec09c", "#c98e68"];
var Q_LET = ["A", "B", "C", "D", "E", "F"];
function qPerson(ctx, x, yF, h, i, mood, glow, lab){
  var s = h / 100, shirt = Q_SHIRT[i % 6], skin = Q_SKIN[i % 6], hair = Q_HAIR[i % 6];
  ma1Shadow(ctx, x, yF, 20 * s, 5 * s, 0.3);
  if (glow){ ctx.save(); var gg = ctx.createRadialGradient(x, yF - 50 * s, 5, x, yF - 50 * s, 62 * s); gg.addColorStop(0, "rgba(255,214,102,.55)"); gg.addColorStop(1, "rgba(255,214,102,0)"); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, yF - 50 * s, 62 * s, 0, 7); ctx.fill(); ctx.restore(); }
  /* jambes */
  var g = ctx.createLinearGradient(x - 10 * s, 0, x + 10 * s, 0); g.addColorStop(0, "#2a3447"); g.addColorStop(1, "#465673"); ctx.fillStyle = g;
  ma1RR(ctx, x - 9 * s, yF - 38 * s, 8 * s, 36 * s, 3 * s); ctx.fill(); ma1RR(ctx, x + 1 * s, yF - 38 * s, 8 * s, 36 * s, 3 * s); ctx.fill();
  ctx.fillStyle = "#1b1b1f"; ma1RR(ctx, x - 11 * s, yF - 5 * s, 11 * s, 5 * s, 2 * s); ctx.fill(); ma1RR(ctx, x + 1 * s, yF - 5 * s, 11 * s, 5 * s, 2 * s); ctx.fill();
  /* bras */
  ctx.save(); ctx.strokeStyle = ma1Shade(shirt, -0.15); ctx.lineCap = "round"; ctx.lineWidth = 7 * s;
  ctx.beginPath(); ctx.moveTo(x - 13 * s, yF - 68 * s); ctx.lineTo(x - 17 * s, yF - 42 * s); ctx.moveTo(x + 13 * s, yF - 68 * s); ctx.lineTo(x + 17 * s, yF - 42 * s); ctx.stroke();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(x - 17 * s, yF - 40 * s, 3.6 * s, 0, 7); ctx.arc(x + 17 * s, yF - 40 * s, 3.6 * s, 0, 7); ctx.fill(); ctx.restore();
  /* buste */
  g = ctx.createLinearGradient(x - 16 * s, 0, x + 16 * s, 0); g.addColorStop(0, ma1Shade(shirt, 0.25)); g.addColorStop(0.6, shirt); g.addColorStop(1, ma1Shade(shirt, -0.35)); ctx.fillStyle = g;
  ma1RR(ctx, x - 15 * s, yF - 74 * s, 30 * s, 40 * s, 8 * s); ctx.fill();
  ma1Text(ctx, lab || String(i + 1), x, yF - 54 * s, {size:Math.max(9, 15 * s), color:"#fff", weight:800, math:!!lab});
  /* tête */
  ctx.fillStyle = ma1Shade(skin, -0.1); ctx.fillRect(x - 3.5 * s, yF - 80 * s, 7 * s, 7 * s);
  ma1Ball(ctx, x, yF - 89 * s, 12 * s, skin.length === 7 ? skin : "#f1c9a5");
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x, yF - 91 * s, 12.5 * s, PI * 1.02, PI * 1.98); ctx.quadraticCurveTo(x + 4 * s, yF - 95 * s, x - 12 * s, yF - 88 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#1b1b1f"; ctx.beginPath(); ctx.arc(x - 4.2 * s, yF - 89 * s, 1.5 * s, 0, 7); ctx.arc(x + 4.2 * s, yF - 89 * s, 1.5 * s, 0, 7); ctx.fill();
  ctx.save(); ctx.strokeStyle = "#5a2a1a"; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.lineCap = "round"; ctx.beginPath();
  if (mood > 0) ctx.arc(x, yF - 86 * s, 4.5 * s, 0.2 * PI, 0.8 * PI); else if (mood < 0) ctx.arc(x, yF - 79.5 * s, 4.5 * s, 1.2 * PI, 1.8 * PI); else { ctx.moveTo(x - 3.5 * s, yF - 83 * s); ctx.lineTo(x + 3.5 * s, yF - 83 * s); }
  ctx.stroke(); ctx.restore();
}
function qChair(ctx, x, yF, h, j, st){
  var s = h / 100, wood = "#a0643a", seatY = yF - 48 * s;
  ma1Shadow(ctx, x + 4 * s, yF - 2 * s, 34 * s, 8 * s, 0.3);
  if (st === "win"){ ctx.save(); var gg = ctx.createRadialGradient(x, yF - 55 * s, 4, x, yF - 55 * s, 70 * s); gg.addColorStop(0, "rgba(255,206,70,.75)"); gg.addColorStop(1, "rgba(255,206,70,0)"); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, yF - 55 * s, 70 * s, 0, 7); ctx.fill(); ctx.restore(); }
  /* pieds arrière */
  ctx.fillStyle = ma1Shade(wood, -0.35); ctx.fillRect(x - 20 * s, seatY - 6 * s, 4 * s, 50 * s); ctx.fillRect(x + 16 * s, seatY - 6 * s, 4 * s, 50 * s);
  /* dossier */
  var g = ctx.createLinearGradient(x - 22 * s, 0, x + 22 * s, 0); g.addColorStop(0, ma1Shade(wood, 0.15)); g.addColorStop(1, ma1Shade(wood, -0.25));
  ctx.fillStyle = ma1Shade(wood, -0.2); ctx.fillRect(x - 22 * s, yF - 100 * s, 5 * s, 56 * s); ctx.fillRect(x + 17 * s, yF - 100 * s, 5 * s, 56 * s);
  ctx.fillStyle = g; ma1RR(ctx, x - 22 * s, yF - 102 * s, 44 * s, 26 * s, 5 * s); ctx.fill();
  /* assise (dessus en perspective) */
  ctx.fillStyle = ma1Shade(wood, 0.25); ctx.beginPath(); ctx.moveTo(x - 20 * s, seatY - 8 * s); ctx.lineTo(x + 20 * s, seatY - 8 * s); ctx.lineTo(x + 25 * s, seatY + 2 * s); ctx.lineTo(x - 25 * s, seatY + 2 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = ma1Shade(wood, -0.25); ctx.fillRect(x - 25 * s, seatY + 2 * s, 50 * s, 5 * s);
  /* pieds avant */
  g = ctx.createLinearGradient(x - 25 * s, 0, x + 25 * s, 0); g.addColorStop(0, ma1Shade(wood, 0.05)); g.addColorStop(1, ma1Shade(wood, -0.3)); ctx.fillStyle = g;
  ctx.fillRect(x - 24 * s, seatY + 6 * s, 5 * s, yF - seatY - 6 * s); ctx.fillRect(x + 19 * s, seatY + 6 * s, 5 * s, yF - seatY - 6 * s);
  /* étiquette */
  var bc = st === "win" ? GOLD : st === "bad" ? RED : "#fffaf0";
  ma1Ball(ctx, x, yF - 89 * s, 12 * s, bc === "#fffaf0" ? "#fdf6e3" : bc);
  ma1Text(ctx, Q_LET[j], x, yF - 89 * s, {size:Math.max(10, 16 * s), color:st ? "#fff" : "#6e4626", weight:800});
  return {x:x, y:seatY - 3 * s};
}
/* relations prédéfinies (n élèves × m chaises) */
function qPreset(key, n, m, rnd){
  var R = [], i, j; for (i = 0; i < 6; i++){ R.push([]); for (j = 0; j < 6; j++) R[i].push(false); }
  var perm = [2, 0, 4, 1, 5, 3].filter(function(v){ return v < m; });
  if (key === "varie" || key === "difficile"){
    for (i = 0; i < n; i++){ R[i][perm[i % m]] = true; R[i][perm[(i + 2) % m]] = true; }
    if (key === "difficile"){ for (j = 0; j < 6; j++) R[Math.min(2, n - 1)][j] = false; }
  } else if (key === "commune"){
    var cj = perm[1]; for (i = 0; i < n; i++){ R[i][cj] = true; R[i][perm[(i + 3) % m]] = true; }
  } else if (key === "hasard"){
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) R[i][j] = rnd() < 0.4;
  }
  return R;
}
function qRng(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* <v8 ma-quantificateurs-ordre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la classe en miniature ; chaque élève va s'asseoir, puis on présente les chaises une à une à toute la classe */
var Q = D.Q, H = 620, COU = ["#2f6fb8", "#d1402e", "#16906b", "#d98f2c", "#6b4fc0", "#c2477f"], LET = ["A", "B", "C", "D", "E", "F"], VER = "#0f7a5c", ROU = "#c8372d", BLE = "#1a5fa8", PAS = 1.15, UV = 0.315;
SFA.sim({
  id:"ma-quantificateurs-ordre", ch:"c12", tag:"Logique · quantificateurs",
  titre:"∀∃ ou ∃∀ : l'ordre qui change tout",
  resume:"Dans une classe, « chaque élève trouve une chaise qui lui convient » et « il y a une chaise qui convient à tous » n'ont pas le même sens : échanger ∀ et ∃ change l'énoncé.",
  but:"La carte du bas dit quels élèves x acceptent quelles chaises y (case verte : R(x ; y) est vrai). Clique sur une case pour la changer, et glisse la maquette pour la tourner. Avec « ∀x ∃y », chaque élève va vers sa propre chaise : le y peut changer d'un élève à l'autre. Avec « ∃y ∀x », on présente chaque chaise à toute la classe, et il en faut une seule qui convienne à tout le monde. Essaie de rendre le premier énoncé vrai et le second faux. L'univers « Nombres réels » reprend l'exemple y > x.",
  aRetenir:"Dans ∀x ∃y R(x ; y), le y a le droit de dépendre de x. Dans ∃y ∀x R(x ; y), un même y doit convenir pour tous les x : c'est plus exigeant. On a toujours (∃y ∀x R) ⇒ (∀x ∃y R), mais la réciproque est fausse en général. Pour nier, tu gardes l'ordre des variables, tu changes chaque ∀ en ∃ et chaque ∃ en ∀, puis tu nies la propriété R : non(∀x ∃y R) ⟺ ∃x ∀y non R.",
  piege:"Lire « ∀x ∃y » et « ∃y ∀x » comme la même phrase. C'est l'erreur qui fait rater les définitions de limite : dans « ∀ε > 0 ∃N », le rang N dépend de ε. Un seul contre-exemple suffit pour montrer qu'un énoncé « ∀ » est faux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), seed = 7, R = qPreset("varie", 5, 5), tau = 0, reel = {x:1.2, y:2, hold:0};
    var univ = k.seg("Univers", [["salle", "Salle de classe"], ["reels", "Nombres réels"]], "salle", function(){ stop(); montre(); });
    var mode = k.seg("Ordre des quantificateurs", [["AE", "∀x ∃y"], ["EA", "∃y ∀x"]], "AE", stop);
    var pre = k.select("Relation R(x ; y)", [["varie", "Goûts variés"], ["commune", "Une chaise plaît à tous"], ["difficile", "Un élève difficile"], ["hasard", "Au hasard"], ["perso", "Ton tableau (modifié à la souris)"]], "varie", function(v){ stop(); if (v === "hasard") seed++; if (v !== "perso") R = qPreset(v, sn.value, sm.value, qRng(seed)); });
    function taille(){ stop(); if (pre.value !== "perso") R = qPreset(pre.value, sn.value, sm.value, qRng(seed)); }
    var sn = k.slider("Nombre d'élèves (x)", 3, 6, 1, 5, "", taille), sm = k.slider("Nombre de chaises (y)", 3, 6, 1, 5, "", taille), tneg = k.toggle("Écrire la négation au tableau", false);
    k.button("↺ Recommencer la recherche", function(){ stop(); }, true);
    var demo = D.demo(k, function(){ univ.set("salle"); montre(); pre.set("varie"); sn.set(5); sm.set(5); tneg.set(false); R = qPreset("varie", 5, 5); orb.remet(); mode.set("AE"); }), ro = k.readouts(["∀x ∃y R(x ; y)", "∃y ∀x R(x ; y)", "Témoin"]), nt = D.note(k);
    function montre(){ var on = univ.value === "salle"; [pre.el, sn.el, sm.el].forEach(function(e){ var d = e.closest ? e.closest(".ctl") : e.parentNode; if (d) d.style.display = on ? "" : "none"; }); }
    function stop(){ demo.stop(); tau = 0; }
    /* ce qui est vrai : une chaise acceptée pour chacun (distinctes si possible), une chaise commune */
    function verite(n, m){ var i, j, lib = [], ch = [], mal = -1, win = -1; for (j = 0; j < m; j++) lib.push(-1); function cherche(i, vu){ for (var j = 0; j < m; j++) if (R[i][j] && !vu[j]){ vu[j] = 1; if (lib[j] < 0 || cherche(lib[j], vu)){ lib[j] = i; return true; } } return false; } for (i = 0; i < n; i++) cherche(i, {});
      for (i = 0; i < n; i++){ var f = -1, s = false; for (j = 0; j < m; j++) if (lib[j] === i){ f = j; s = true; } if (f < 0) for (j = 0; j < m; j++) if (R[i][j]){ f = j; break; } ch.push({j:f, s:s}); if (f < 0 && mal < 0) mal = i; }
      for (j = 0; j < m; j++){ var t = true; for (i = 0; i < n; i++) if (!R[i][j]) t = false; if (t){ win = j; break; } } return {ae:mal < 0, ea:win >= 0, ch:ch, mal:mal, win:win}; }
    var TI = [[0, "Chacun sa chaise, ou une pour tous ?", ""],
      [3, "Pour chaque élève, une chaise", ["∀x ∃y : la chaise y peut changer avec l'élève x", "∀x ∃y : le y peut changer avec x"]],
      [7.3, [["Vrai : ", VER], ["chacun a la sienne"]], ["cinq élèves, cinq chaises différentes"]],
      [10.2, "Une seule chaise pour tous ?", ["∃y ∀x : le même y doit convenir à chaque x", "∃y ∀x : le même y pour chaque x"]],
      [17.1, [["Faux : ", ROU], ["chaque chaise a un refus"]], ["il suffit d'un seul non pour l'éliminer"]],
      [20.8, [["Chacun la sienne ≠ une pour tous"]], ["échanger ∀ et ∃ change le sens de la phrase", "échanger ∀ et ∃ change le sens"]]];
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, ce = null, pr = false; if (univ.value === "salle"){ if (g && p.x > g.x && p.x < g.x + g.w * g.m && p.y > g.y && p.y < g.y + g.h * g.n) ce = [Math.floor((p.y - g.y) / g.h), Math.floor((p.x - g.x) / g.w)]; } else pr = G.pi && Math.abs(p.x - G.pi[0]) < 30 && p.y > G.pi[1] - 92 && p.y < G.pi[1] + 24;
      if (orb.geste(type, p, pr || p.y > G.y0 - 4)) return; if (type === "move"){ c.cv.style.cursor = ce ? "pointer" : pr ? "ew-resize" : p.y < G.y0 ? "grab" : "default"; return; }
      if (type === "down" && ce){ stop(); R[ce[0]][ce[1]] = !R[ce[0]][ce[1]]; pre.set("perso"); } if (type === "down" && pr) drag = true; if (type === "up") drag = false;
      if (drag && G.Y && (type === "down" || type === "drag")){ var v = Math.round(G.Y.inv(p.x, p.y + 30, 0)[0] / UV * 10) / 10; if (mode.value === "AE") reel.x = D.clamp(v, -5, 4); else reel.y = D.clamp(v, -4.5, 4.5); reel.hold = 4; } k.redraw(); });
    /* ---- personnes et chaises ---- */
    function eleve(x, Y, a, b, z, col, num, assis){ var s = Y.S, v = Y.vz, p = Y.I(a, b, z), n = Y.n; if (n) col = D.shade(col, 0.16); var jb = n ? "#6d81a6" : "#3a475e"; x.save();
      if (assis){ [-0.045, 0.045].forEach(function(d){ Y.tige(x, [a + d, b, z + 0.035], [a + d, b + 0.15, z + 0.035], 0.062, jb); Y.tige(x, [a + d, b + 0.155, z + 0.03], [a + d, b + 0.155, z - 0.17], 0.055, jb); }); } else { Y.ombre(x, a, b, 0.09, 0.2); [-0.036, 0.036].forEach(function(d){ x.strokeStyle = jb; x.lineWidth = 0.058 * s; x.lineCap = "round"; x.beginPath(); x.moveTo(p[0] + d * s, p[1] - 0.03 * v); x.lineTo(p[0] + d * s, p[1] - 0.24 * v); x.stroke(); }); }
      var y0 = p[1] - (assis ? 0.01 : 0.22) * v, h = 0.25 * v, w = 0.088 * s, g = D.lin(x, p[0] - w, 0, p[0] + w, 0, [[0, D.shade(col, 0.16)], [0.45, col], [1, D.shade(col, -0.28)]]); x.fillStyle = g; x.beginPath(); x.moveTo(p[0] - w * 0.82, y0); x.lineTo(p[0] - w * 1.08, y0 - h * 0.72); x.quadraticCurveTo(p[0] - w, y0 - h, p[0] - w * 0.4, y0 - h); x.lineTo(p[0] + w * 0.4, y0 - h); x.quadraticCurveTo(p[0] + w, y0 - h, p[0] + w * 1.08, y0 - h * 0.72); x.lineTo(p[0] + w * 0.82, y0); x.quadraticCurveTo(p[0], y0 + w * 0.3, p[0] - w * 0.82, y0); x.fill();
      var yh = y0 - h - 0.052 * s, r = 0.066 * s; D.disc(x, p[0], yh, r, D.shade(col, -0.2)); x.save(); x.beginPath(); x.arc(p[0], yh, r, 0, 6.2832); x.clip(); D.disc(x, p[0] - r * 0.18, yh - r * 0.2, r * 0.97, D.shade(col, 0.2)); D.disc(x, p[0] - r * 0.34, yh - r * 0.4, r * 0.4, D.shade(col, 0.5)); x.restore(); D.T(x, num, p[0], y0 - h * 0.48, {s:Math.max(13, 0.135 * s), w:900, c:"#ffffff"}); x.restore(); return [p[0], yh - r]; }
    function chaise(x, Y, a, b, z, et){ var n = Y.n, w = et === "ok" ? (n ? "#2f9e6f" : "#3aa777") : et === "non" ? (n ? "#a8564c" : "#d98b80") : n ? "#8f6a43" : "#d3a06a", d = D.shade(w, -0.16); if (!z) Y.poly(x, [[a - 0.13, b - 0.1, 0], [a + 0.2, b - 0.1, 0], [a + 0.2, b + 0.19, 0], [a - 0.13, b + 0.19, 0]], n ? "#000814" : "#5a3f22", 0.16); else Y.disque(x, a, b, 0, 0.2, n ? "#000814" : "#5a3f22", 0.22);
      [[-0.13, -0.12], [0.1, -0.12], [-0.13, 0.09], [0.1, 0.09]].forEach(function(q){ Y.boite(x, a + q[0], b + q[1], z, 0.03, 0.03, 0.20, d); }); Y.boite(x, a - 0.13, b - 0.12, z + 0.24, 0.26, 0.03, 0.06, d); Y.boite(x, a - 0.13, b - 0.12, z + 0.34, 0.26, 0.03, 0.11, w); Y.boite(x, a - 0.13, b - 0.12, z + 0.2, 0.26, 0.24, 0.04, w); }
    function coche(x, X, Y, ok){ D.disc(x, X, Y, 11.5, "#ffffff"); D.disc(x, X, Y, 10, ok ? "#16906b" : "#d1402e"); x.strokeStyle = "#ffffff"; x.lineWidth = 2.8; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); if (ok){ x.moveTo(X - 4.5, Y + 0.3); x.lineTo(X - 1.2, Y + 3.8); x.lineTo(X + 4.8, Y - 3.6); } else { x.moveTo(X - 3.6, Y - 3.6); x.lineTo(X + 3.6, Y + 3.6); x.moveTo(X + 3.6, Y - 3.6); x.lineTo(X - 3.6, Y + 3.6); } x.stroke(); }
    function ecrit(x, t, X, Y, s, col, al){ x.font = "600 " + s + "px 'SFA Math','STIX Two Text','Cambria Math',Cambria,Georgia,serif"; x.textAlign = al || "center"; x.textBaseline = "middle"; x.fillStyle = col; x.fillText(t, X, Y); }
    function vue(W, a1, b0, b1, h, haut, bas, dk){ var lar = (2 * a1 + b1 - b0) * 0.866, hau = (2 * a1 + b1 - b0) * 0.5 + h + 0.22, S0 = Math.min((W - 22) / lar, (bas - haut) / hau, 150), CY = (haut + bas) / 2 - hau * S0 / 2 + ((a1 - b0) * 0.5 + h) * S0; return Q.cadre(S0, W / 2 + (b1 + b0) * 0.433 * S0, CY, dk, orb, [[-a1, b0, h], [a1, b0, h], [-a1, b1, h], [a1, b0, -0.2], [a1, b1, -0.24], [-a1, b1, -0.24]], W, haut, bas); }

    /* ---- la salle de classe ---- */
    function salle(ctx, W, mob, dk){ var on = demo.on, t = demo.t, n = sn.value, m = sm.value, tr = verite(n, m), md = on ? (t < 11 || t >= 20.8 ? "AE" : "EA") : mode.value, i, j, h = D.titre(t, TI), yc = G.y0 = 416, pr = [], ta, cur = -1, fini, marques = false, et = [];
      if (on && mode.value !== md) mode.set(md);
      if (md === "AE"){ for (i = 0; i < n; i++) pr.push(on ? (t >= 20.8 ? D.ease(D.u(t, 20.9, 22.2)) : t > 9.8 ? 1 - D.ease(D.u(t, 9.9, 11)) : D.ease(D.u(t, 1 + i * 1.05, 2.4 + i * 1.05))) : D.ease(D.u(tau, 0.2 + i * 0.65, 1.3 + i * 0.65))); fini = on ? t > 6.7 && t < 9.9 || t > 22.2 : tau > 1.3 + (n - 1) * 0.65; }
      else { ta = on ? t - 11.2 : tau - 0.2; var jx = tr.ea ? tr.win : m - 1; cur = Math.max(0, Math.min(jx, Math.floor(ta / PAS))); fini = ta >= (jx + 1) * PAS; marques = ta > 0 && (fini ? tr.ea : ta - cur * PAS > 0.28); for (i = 0; i < n; i++) pr.push(0); for (j = 0; j < m; j++) et.push(j < cur || fini && !tr.ea || j === cur && marques && !tr.ea ? "non" : j === cur && marques ? (tr.win === j ? "ok" : "non") : null); if (ta <= 0) cur = -1; }
      var verd = md === "AE" ? tr.ae : tr.ea, ec = md === "AE" ? "∀x ∃y" : "∃y ∀x";
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], t < 1 ? 1 : D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [[ec + " : "], [fini ? (verd ? "vrai" : "faux") : "on cherche…", fini ? (verd ? VER : ROU) : BLE]], !fini ? (md === "AE" ? ["chaque élève cherche une chaise qui lui convient"] : ["on présente chaque chaise à toute la classe"]) : md === "AE" ? (tr.ae ? ["chaque élève a trouvé une chaise qu'il accepte"] : ["l'élève " + (tr.mal + 1) + " refuse toutes les chaises"]) : tr.ea ? ["la chaise " + LET[tr.win] + " convient à toute la classe"] : ["chaque chaise est refusée par au moins un élève", "chaque chaise a au moins un refus"]);
      var A1 = 1.32, B0 = -0.72, B1 = 0.74, HM = 0.74, Y = vue(W, A1, B0, B1, HM, 82, yc - 6, dk), bH = -0.26, bC = 0.32, xa = function(i, n){ return (i - (n - 1) / 2) * Math.min(0.5, 2.3 / n); }, tete = [], sous = {};
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, ["s", ec, fini && !on || on && fini, verd, tneg.value].join(), function(x){ Y.socle(x, -A1, A1, B0, B1, {sol:"parquet", ep:0.14}); Y.murs(x, -A1, A1, B0, B1, HM); Y.fenetre(x, -A1, 0.02, 0.28, 0.5, 0.34);
          Y.tableau(x, B0 + 0.002, -0.98, 0.66, 1.96, 0.33, function(z, l, hh){ var ne = tneg.value, f = md === "AE" ? "∀x ∃y  R(x ; y)" : "∃y ∀x  R(x ; y)", nn = md === "AE" ? "non : ∃x ∀y  non R(x ; y)" : "non : ∀y ∃x  non R(x ; y)"; ecrit(z, ne ? nn : f, ne || !fini ? l / 2 : l * 0.39, hh * 0.53, ne ? 15.5 : 20, ne ? "#f3d27a" : "#f4f8f2"); if (fini && !ne) ecrit(z, verd ? "vrai" : "faux", l * 0.86, hh * 0.53, 19, verd ? "#8ee6a8" : "#ffab9c"); }); });
        /* chaise présentée : lumière au sol, et un trait vers chaque élève */
        if (cur >= 0 && !(fini && !tr.ea)){ Y.disque(ctx, xa(cur, m), bC, 0, 0.27, marques ? (tr.win === cur ? "#3ecf95" : "#f08a7c") : "#ffd75e", 0.55); if (marques) for (i = 0; i < n; i++){ var p0 = Y.I(xa(i, n), bH + 0.07, 0.01), p1 = Y.I(xa(cur, m), bC - 0.16, 0.01); D.line(ctx, [p0, p1], R[i][cur] ? "#16906b" : "#d1402e", R[i][cur] ? 3.2 : 2.2, R[i][cur] ? null : [5, 5]); } }
        var L = [[-1.2, -0.6, function(){ Y.plante(ctx, -1.2, -0.6, 0.78); }]];
        for (j = 0; j < m; j++) (function(j){ var a = xa(j, m), up = cur === j && !(fini && !tr.ea) ? 0.10 * D.ease(D.u(on ? (t - 11.2) - j * PAS : tau - 0.2 - j * PAS, 0, 0.25)) : 0, qui = -1; for (i = 0; i < n; i++) if (tr.ch[i].j === j && tr.ch[i].s && pr[i] > 0.9) qui = i; L.push([a, bC, function(){ chaise(ctx, Y, a, bC, up, et[j] || (qui >= 0 && fini ? "ok" : null)); if (qui >= 0) tete[qui] = eleve(ctx, Y, a, bC + 0.01, 0.24, COU[qui], String(qui + 1), true); }]); })(j);
        for (i = 0; i < n; i++) (function(i){ var q = tr.ch[i], a0 = xa(i, n), a = a0, b = bH, z = 0; if (q.j >= 0 && pr[i] > 0){ if (q.s && pr[i] > 0.9) return; var a1 = xa(q.j, m), b1 = bC - 0.22; if (!q.s){ var nb = sous[q.j] = (sous[q.j] || 0) + 1; a1 += nb % 2 ? 0.21 : -0.21; b1 = bC - (nb < 3 ? 0.04 : 0.29); if (nb > 4) a1 = xa(q.j, m); } var u = q.s ? Math.min(1, pr[i] / 0.9) : pr[i]; var l1 = 0.24, l2 = Math.abs(a1 - a0), l3 = b1 + 0.02, lg = (l1 + l2 + l3) * u; a = lg < l1 ? a0 : a0 + Math.sign(a1 - a0) * Math.min(l2, lg - l1); b = lg < l1 ? bH + lg : Math.max(-0.02, lg - l1 - l2 - 0.02); z = u > 0 && u < 1 ? 0.018 * Math.abs(Math.sin(T0 * 11 + i)) : 0; } z += 0.006 * (1 + Math.sin(T0 * 1.9 + i * 1.7)) * (pr[i] === 0 ? 1 : 0); L.push([a, b, function(){ tete[i] = eleve(ctx, Y, a, b, z, COU[i], String(i + 1), false); }]); })(i);
        Y.trie(ctx, L);
        /* lettres des chaises, au sol devant elles */
        for (j = 0; j < m; j++){ var pl = Y.I(xa(j, m), bC + 0.29, 0), cl = et[j] === "ok" ? "#16906b" : et[j] === "non" ? "#d1402e" : "#ffffff"; D.disc(ctx, pl[0], pl[1], 12.5, dk ? "#0c1830" : "#8a6a44"); D.disc(ctx, pl[0], pl[1], 11, cl); D.T(ctx, LET[j], pl[0], pl[1] + 0.8, {s:15, w:900, c:et[j] ? "#ffffff" : "#6e4626"}); }
        /* avis des élèves */
        if (marques) for (i = 0; i < n; i++) if (tete[i]) coche(ctx, tete[i][0], tete[i][1] - 13, R[i][cur]); if (md === "AE" && fini) for (i = 0; i < n; i++) if (tr.ch[i].j < 0 && tete[i]) coche(ctx, tete[i][0], tete[i][1] - 13, false);
      });
      if (marques && !(fini && !tr.ea)){ var oui = 0; for (i = 0; i < n; i++) if (R[i][cur]) oui++; var pc = Y.I(xa(cur, m), bC + 0.29, 0); Q.tag(ctx, mob ? 62 : 72, yc - 42, [["chaise " + LET[cur], "#6e4626", 14.5], [oui === n ? "oui partout" : (n - oui) + " refus", oui === n ? VER : ROU, 15.5]], pc[0] - 12, pc[1] + 4, W); }
      if (!SFA.studio) orb.conseil(ctx, W - 92, yc - 18, T0);
      /* carte du bas : la relation R */
      Q.carte(ctx, 14, yc, W - 28, H - yc - 14); var cw = Math.min(54, (W - 28 - 84 - 52) / m), ch = Math.min(24, 116 / n), gx = 14 + 76 + (W - 28 - 76 - 46 - cw * m) / 2, gy = yc + 48; G.g = {x:gx, y:gy, w:cw, h:ch, n:n, m:m}; D.fit(ctx, ["case verte : l'élève x accepte la chaise y (clique pour changer)", "case verte : l'élève x accepte la chaise y"], W / 2, yc + 15, W - 52, {s:14, c:D.MUT});
      for (j = 0; j < m; j++) D.T(ctx, LET[j], gx + (j + 0.5) * cw, yc + 36, {s:15, w:900, c:cur === j ? "#a85a00" : "#6e4626"});
      for (i = 0; i < n; i++){ var yy = gy + (i + 0.5) * ch, q = tr.ch[i], ar = md === "AE" && pr[i] > 0.9 && q.j >= 0; D.raw(ctx, function(){ D.disc(ctx, gx - 69, yy, 5.5, dk ? D.shade(COU[i], 0.16) : COU[i]); }); D.T(ctx, "élève " + (i + 1), gx - 8, yy + 0.5, {s:14, w:800, a:"right"});
        for (j = 0; j < m; j++) D.raw(ctx, function(){ var x0 = gx + j * cw + 2, y0 = gy + i * ch + 1.5, w0 = cw - 4, h0 = ch - 3, v = R[i][j]; if (cur === j && !fini || cur === j && tr.ea){ ctx.fillStyle = dk ? "rgba(255,190,60,.20)" : "rgba(255,190,60,.34)"; ctx.fillRect(gx + j * cw, gy + i * ch, cw, ch); } D.rr(ctx, x0, y0, w0, h0, 5); ctx.fillStyle = v ? (ar && q.j === j ? "#0f7a5c" : dk ? "#2b7f62" : "#7fcfae") : dk ? "#22324c" : "#e9edf3"; ctx.fill(); if (ar && q.j === j){ ctx.strokeStyle = dk ? "#ffffff" : "#10305c"; ctx.lineWidth = 2; ctx.stroke(); } if (v){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round"; var xm = x0 + w0 / 2, e = Math.min(5, h0 * 0.26); ctx.beginPath(); ctx.moveTo(xm - e, y0 + h0 / 2); ctx.lineTo(xm - e * 0.25, y0 + h0 / 2 + e * 0.8); ctx.lineTo(xm + e, y0 + h0 / 2 - e * 0.8); ctx.stroke(); } });
        if (md === "AE" && (ar || fini && q.j < 0)) D.T(ctx, q.j >= 0 ? "→ " + LET[q.j] : "aucune", gx + m * cw + 8, yy + 0.5, {s:q.j >= 0 ? 15 : 13, w:800, a:"left", c:q.j >= 0 ? D.GREEN : D.RED}); }
      if (md === "EA"){ for (j = 0; j < m; j++) if (et[j]) D.T(ctx, et[j] === "ok" ? "oui" : "non", gx + (j + 0.5) * cw, gy + n * ch + 11, {s:14, w:800, c:et[j] === "ok" ? D.GREEN : D.RED}); D.T(ctx, "tous ?", gx - 8, gy + n * ch + 11, {s:14, w:800, a:"right", c:D.MUT}); }
      /* cases et note */
      var su1 = !on || t >= 7.3, su2 = !on || t >= 17.1, li = tr.ch.slice(0, n).map(function(v, z){ return (z + 1) + "→" + (v.j < 0 ? "?" : LET[v.j]); }); ro.set(0, su1 ? (tr.ae ? "vrai" : "faux") : "?"); ro.set(1, su2 ? (tr.ea ? "vrai" : "faux") : "?"); ro.set(2, md === "AE" ? (!su1 ? "?" : tr.ae ? li.join(" ") : "x = " + (tr.mal + 1) + " n'a aucune chaise") : !su2 ? "?" : tr.ea ? "la chaise " + LET[tr.win] + " convient à tous" : "aucune chaise commune");
      if (on && t < 20.8) nt(t < 10 ? "∀x ∃y : on prend un élève, puis on lui cherche une chaise. On recommence pour le suivant." : "∃y ∀x : on choisit d'abord la chaise, puis on demande l'avis de toute la classe."); else nt(tr.ea ? "<b>Les deux énoncés sont vrais.</b> La chaise " + LET[tr.win] + " convient à tous les élèves ; a fortiori, chaque élève a une chaise. ∃y ∀x entraîne toujours ∀x ∃y." : tr.ae ? "<b>∀x ∃y vrai, ∃y ∀x faux.</b> Chaque élève trouve une chaise, mais pas la même : le y dépend du x (" + li.join(", ") + "). Aucune chaise ne convient à tous." : "<b>Les deux énoncés sont faux.</b> L'élève " + (tr.mal + 1) + " n'accepte aucune chaise : c'est le contre-exemple qui fait tomber ∀x ∃y (et donc aussi ∃y ∀x).", tr.ae ? "" : "warn"); }

    /* ---- les nombres réels : deux personnes sur la droite ---- */
    function reels(ctx, W, mob, dk){ var ae = mode.value === "AE", yc = G.y0 = 474, x, y, v, tx = reel.hold > 0 || drag, ok; if (ae){ x = tx ? reel.x : Math.round(36 * Math.sin(tau * 0.55)) / 10; reel.x = x; y = x + 1; ok = true; } else { y = reel.y; var xe = Math.min(5, y + 1.5), tt = tau % 7; x = Math.round(Math.min(xe, -5 + (xe + 5) * tt / 4.5) * 10) / 10; ok = y > x; } var f = function(z){ return D.fx(z, 1); };
      Q.fond(ctx, c.W, c.H); if (ae) Q.head(ctx, W, [["Pour chaque x, "], ["un y plus grand", VER]], ["∀x ∃y : y > x est vrai, car y = x + 1 convient", "∀x ∃y : vrai, avec y = x + 1"]); else Q.head(ctx, W, ok ? [["Un seul y "], ["pour tous les x ?", BLE]] : [["Faux : "], ["x = " + f(x) + " n'est pas dépassé", ROU]], ok ? ["∃y ∀x : y > x ; ici y = " + f(y) + ", et x avance", "∃y ∀x : ici y = " + f(y)] : ["quel que soit y, le réel x = y le met en défaut", "x = y suffit à le mettre en défaut"]);
      var A1 = 1.78, B1 = 0.42, Y = G.Y = vue(W, A1, -B1, B1, 0.5, 92, yc - 8, dk), bx = 0.16, by = -0.16, px, py;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "r", function(z){ Y.socle(z, -A1, A1, -B1, B1, {sol:dk ? "#2a3d5e" : "#f4ead6", ep:0.14}); });
        if (!ae){ Y.poly(ctx, [[-A1, -B1, 0], [y * UV, -B1, 0], [y * UV, B1, 0], [-A1, B1, 0]], "#3ecf95", 0.34); Y.poly(ctx, [[y * UV, -B1, 0], [A1, -B1, 0], [A1, B1, 0], [y * UV, B1, 0]], "#f08a7c", 0.42); }
        var en = dk ? "#dbe7f8" : "#5b3a1a"; D.line(ctx, [Y.I(-A1 + 0.05, 0, 0), Y.I(A1 - 0.1, 0, 0)], en, 2.4); Y.fleche(ctx, [A1 - 0.2, 0, 0], [A1 - 0.03, 0, 0], 2.4, en); for (v = -5; v <= 5; v++){ D.line(ctx, [Y.I(v * UV, -0.06, 0), Y.I(v * UV, 0.06, 0)], en, 2); var pt = Y.I(v * UV, 0.335, 0); D.T(ctx, D.fx(v, 0), pt[0], pt[1], {s:mob ? 13 : 14.5, w:800, c:en}); }
        D.line(ctx, [Y.I(x * UV, 0, 0.005), Y.I(x * UV, bx, 0.005)], COU[0], 2.4); D.line(ctx, [Y.I(y * UV, 0, 0.005), Y.I(y * UV, by, 0.005)], "#16906b", 2.4);
        Y.trie(ctx, [[y * UV, by, function(){ py = eleve(ctx, Y, y * UV, by, 0, "#16906b", "y", false); }], [x * UV, bx, function(){ px = eleve(ctx, Y, x * UV, bx, 0, COU[0], "x", false); }]]); });
      G.pi = Y.I((ae ? x : y) * UV, ae ? bx : by, 0); D.appel(ctx, G.pi[0], G.pi[1] - 0.25 * Y.vz, 24, ae ? D.BLUE : D.GREEN, T0);
      var pa = x > y - 0.4; Q.tag(ctx, py[0] + (pa ? -44 : 34), py[1] - 46, [["y = " + f(y), VER, 15]], py[0], py[1] - 3, W); Q.tag(ctx, px[0] + (pa ? 62 : -52), px[1] - (pa ? 8 : 24), [["x = " + f(x), pa ? ROU : BLE, 15]], px[0] + (pa ? 9 : -5), px[1] + (pa ? 8 : -1), W); if (!SFA.studio) orb.conseil(ctx, 92, yc - 20, T0);
      Q.carte(ctx, 14, yc, W - 28, H - yc - 14); D.seg(ctx, ae ? [["y = x + 1 = " + f(y), D.GREEN], ["  >  "], [f(x) + " = x", D.BLUE]] : [["y = " + f(y), D.GREEN], [ok ? "  >  " : "  ≤  ", ok ? D.INK : D.RED], ["x = " + f(x), D.BLUE]], W / 2, yc + 34, mob ? 20 : 23, "center"); D.T(ctx, tneg.value ? (ae ? "non : ∃x ∀y, y ≤ x" : "non : ∀y ∃x, y ≤ x") : ae ? "le y suit le x : il en dépend" : "le y est choisi avant les x", W / 2, yc + 68, {s:16, c:tneg.value ? D.OTX : D.INK}); D.fit(ctx, ae ? ["attrape x et promène-le : y reste 1 devant", "attrape x et promène-le"] : ["attrape y : où qu'il se place, x finit par le rejoindre", "attrape y et déplace-le"], W / 2, yc + 98, W - 52, {s:14, c:D.MUT});
      ro.set(0, "vrai"); ro.set(1, "faux"); ro.set(2, "x = " + f(x) + " ; y = " + f(y)); nt(ae ? "Pour x = " + f(x) + ", le réel y = " + f(y) + " vérifie y > x. Le y change avec x : c'est permis dans ∀x ∃y." : "Quel que soit le y choisi (ici y = " + f(y) + "), le réel x = y (ou n'importe quel x ≥ y) rend « y > x » faux. Aucun y ne marche pour tous les x à la fois : ∃y ∀x est faux.", ae ? "" : "warn"); }

    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx); if (univ.value === "salle") salle(ctx, W, mob, dk); else reels(ctx, W, mob, dk); V.end(); }
    montre(); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (reel.hold > 0) reel.hold -= dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else tau += dt; render(); }).play();
  }
});
})();
/* </v8 ma-quantificateurs-ordre> */

/* =====================================================================
   2. La récurrence : une rangée de dominos (3D tournable)
   ===================================================================== */
var DM_H = 1, DM_T = 0.16, DM_W = 0.52, DM_SP = 0.55, DM_GAP = 1.32, DM_N = 14;
/* formules à vérifier : u(k) terme, R(n) membre de droite */
var DM_F = {
  imp:{nom:"1 + 3 + … + (2n − 1) = n²", u:function(k){ return 2 * k - 1; }, R:function(n){ return n * n; }, rs:function(n){ return n + "²"; }},
  car:{nom:"1² + 2² + … + n² = n(n + 1)(2n + 1)/6", u:function(k){ return k * k; }, R:function(n){ return n * (n + 1) * (2 * n + 1) / 6; }, rs:function(n){ return n + "·" + (n + 1) + "·" + (2 * n + 1) + "/6"; }, ts:function(k){ return k + "²"; }},
  ent:{nom:"1 + 2 + … + n = n(n + 1)/2", u:function(k){ return k; }, R:function(n){ return n * (n + 1) / 2; }, rs:function(n){ return n + "·" + (n + 1) + "/2"; }},
  f1:{nom:"1 + 2 + … + n = (n² + n + 2)/2", u:function(k){ return k; }, R:function(n){ return (n * n + n + 2) / 2; }, rs:function(n){ return "(" + n + "² + " + n + " + 2)/2"; }},
  f2:{nom:"1 + 2 + … + n = 2n − 1", u:function(k){ return k; }, R:function(n){ return 2 * n - 1; }, rs:function(n){ return "2·" + n + " − 1"; }}
};
function dmS(f, n){ var s = 0; for (var k = 1; k <= n; k++) s += f.u(k); return s; }
function dmTerms(f, n){ var ts = f.ts || function(k){ return String(f.u(k)); }, a = [], k; if (n <= 4){ for (k = 1; k <= n; k++) a.push(ts(k)); return a.join(" + "); } return ts(1) + " + " + ts(2) + " + … + " + ts(n); }
/* polygones convexes 2D : se chevauchent-ils ? (axes séparateurs) */
function dmOverlap(A, B){
  var polys = [A, B], p, i;
  for (p = 0; p < 2; p++){ var P = polys[p]; for (i = 0; i < P.length; i++){ var q = P[(i + 1) % P.length], nx = -(q[1] - P[i][1]), ny = q[0] - P[i][0], a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    A.forEach(function(v){ var d = v[0] * nx + v[1] * ny; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }); B.forEach(function(v){ var d = v[0] * nx + v[1] * ny; b0 = Math.min(b0, d); b1 = Math.max(b1, d); });
    if (a1 <= b0 + 1e-9 || b1 <= a0 + 1e-9) return false; } }
  return true;
}
/* profil (x, z) d'un domino de pivot p incliné de θ */
function dmQuad(p, th){ var c = Math.cos(th), s = Math.sin(th); return [[-DM_T, 0], [0, 0], [0, DM_H], [-DM_T, DM_H]].map(function(q){ return [p + q[0] * c + q[1] * s, -q[0] * s + q[1] * c]; }); }
function dmMaxAngle(p, pn, thn, hi){
  if (pn == null) return hi; var B = dmQuad(pn, thn); if (!dmOverlap(dmQuad(p, hi), B)) return hi;
  var lo = 0, h2 = hi, it; for (it = 0; it < 26; it++){ var m = (lo + h2) / 2; if (dmOverlap(dmQuad(p, m), B)) h2 = m; else lo = m; } return lo;
}

SFA.sim({
  id:"ma-recurrence-dominos", ch:"c12", tag:"Preuves · récurrence",
  titre:"La récurrence : une rangée de dominos",
  resume:"Pour faire tomber toute la rangée, il faut deux choses : pousser le premier domino (initialisation) et que chaque domino fasse tomber le suivant (hérédité). Il en manque une, et la preuve s'écroule.",
  but:"Regarde la rangée tomber, puis coupe l'initialisation (personne ne pousse le premier domino) ou casse l'hérédité à un rang n₀ (le domino n₀ est trop loin du suivant). Clique sur un domino pour casser l'hérédité juste après lui, et glisse sur la scène pour tourner la vue. En mode « Vérifier une formule », le tableau calcule la formule au rang n et au rang n + 1, et les dominos s'écartent là où l'hérédité est fausse.",
  aRetenir:"Pour prouver P(n) pour tout n ≥ 1 : (1) initialisation, on vérifie P(1) ; (2) hérédité, on suppose P(n) vraie pour un n quelconque et on en déduit P(n + 1). Les deux ensemble donnent P(n) pour tout n ≥ 1. L'une sans l'autre ne prouve rien.",
  piege:"Oublier l'initialisation. La formule 1 + 2 + … + n = (n² + n + 2)/2 a une hérédité parfaitement juste, et pourtant elle est fausse pour tout n : P(1) donne 1 = 2. À l'inverse, vérifier P(1), P(2), P(3) sur des exemples n'est pas une preuve.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.95}); ma1Ratio(c, 0.98, 1.3);
    var view = {az:0.95, el:0.36};
    var mode = k.seg("Mode", [["libre", "Dominos"], ["formule", "Vérifier une formule"]], "libre", function(){ showCtl(); reset(); });
    var tIni = k.toggle("Initialisation : on pousse le domino 1 (P(1) vraie)", true, function(){ reset(); });
    var tHer = k.toggle("Hérédité : chaque domino touche le suivant", true, function(){ reset(); });
    var sBrk = k.slider("Hérédité cassée après le rang n₀ (0 : jamais)", 0, 12, 1, 0, "", function(){ reset(); });
    var fsel = k.select("Formule P(n)", [["imp", "1 + 3 + … + (2n − 1) = n²"], ["car", "1² + 2² + … + n² = n(n + 1)(2n + 1)/6"], ["ent", "1 + 2 + … + n = n(n + 1)/2"], ["f1", "1 + 2 + … + n = (n² + n + 2)/2"], ["f2", "1 + 2 + … + n = 2n − 1"]], "imp", function(){ reset(); });
    var sN = k.slider("Rang n vérifié au tableau", 1, 12, 1, 4, "");
    k.button("▶ Pousser à nouveau", function(){ reset(); }, true);
    var ro = k.readouts(["Dominos tombés", "Initialisation", "Hérédité", "Conclusion"]);
    var nt = k.note("", "ok");
    function showCtl(){ var f = mode.value === "formule"; [[tIni, !f], [tHer, !f], [sBrk, !f], [fsel, f], [sN, f]].forEach(function(q){ var e = q[0].el || null; var box = e ? (e.closest ? e.closest(".ctl") : e.parentNode) : null; if (box) box.style.display = q[1] ? "" : "none"; }); }
    /* les toggles n'exposent pas leur élément : on les retrouve par leur texte */
    function findToggle(txt){ var lab = [].slice.call(k.ctrl.querySelectorAll(".ctl.tg")).filter(function(d){ return d.textContent.indexOf(txt) >= 0; })[0]; return lab; }
    tIni.el = findToggle("Initialisation") && findToggle("Initialisation").querySelector("input"); tHer.el = findToggle("Hérédité :") && findToggle("Hérédité :").querySelector("input");
    /* modèle logique : initialisation et liens n → n + 1 */
    function logic(){
      var L = [], i, ini;
      if (mode.value === "formule"){ var f = DM_F[fsel.value], P = function(n){ return dmS(f, n) === f.R(n); }; ini = P(1); for (i = 1; i < DM_N; i++) L.push(!P(i) || P(i + 1)); }
      else { ini = tIni.value; for (i = 1; i < DM_N; i++) L.push(tHer.value && i !== sBrk.value); }
      var reach = 0; if (ini){ reach = 1; while (reach < DM_N && L[reach - 1]) reach++; }
      return {ini:ini, L:L, reach:reach, firstBreak:L.indexOf(false) + 1};
    }
    var st = null, lg = null, T = 0, still = 0, phase = "wait";
    function reset(){
      lg = logic(); var p = 0, i; st = [];
      for (i = 0; i < DM_N; i++){ st.push({p:p, th:0, om:0, on:false}); if (i < DM_N - 1) p += lg.L[i] ? DM_SP : DM_GAP; }
      T = 0; still = 0; phase = "wait";
    }
    reset();
    function step(dt){
      var i, moved = 0;
      for (i = DM_N - 1; i >= 0; i--){
        var d = st[i]; if (!d.on) continue;
        d.om += (6.5 * Math.sin(d.th) + 1.4) * dt; var phi = Math.min(PI / 2, d.th + d.om * dt), nx = i < DM_N - 1 ? st[i + 1] : null;
        var mx = dmMaxAngle(d.p, nx ? nx.p : null, nx ? nx.th : 0, phi);
        if (phi >= PI / 2 - 1e-6 && mx >= PI / 2 - 1e-6){ d.om = 0; }
        if (mx < phi - 1e-7){ if (nx && !nx.on){ nx.on = true; nx.om = Math.max(0.9, d.om * 0.7); } d.om = Math.min(d.om, Math.max(0, (mx - d.th) / dt)); }
        moved += Math.abs(mx - d.th); d.th = mx;
      }
      /* un domino déjà penché suit le suivant qui s'éloigne */
      for (i = DM_N - 2; i >= 0; i--){ var e = st[i], n2 = st[i + 1]; if (e.on && e.om === 0 && e.th < PI / 2 - 1e-6){ var m2 = dmMaxAngle(e.p, n2.p, n2.th, Math.min(PI / 2, e.th + 0.02)); if (m2 > e.th){ moved += m2 - e.th; e.th = m2; } } }
      return moved;
    }
    var lp = k.loop(function(dt){
      T += dt;
      if (phase === "wait" && T > 0.9){ phase = "push"; T = 0; }
      if (phase === "push"){ if (T > 0.45){ phase = "run"; T = 0; if (lg.ini){ st[0].on = true; st[0].om = 1.3; } } }
      if (phase === "run"){ var mv = 0, n = 4; for (var q = 0; q < n; q++) mv += step(dt / n); still = mv < 1e-4 ? still + dt : 0; if (still > 1.2 || T > 14){ phase = "hold"; T = 0; } }
      if (phase === "hold" && T > 2.4) reset();
      k.redraw();
    });
    /* projection 3D (perspective légère) */
    var cam = {S:40, ox:0, oy:0, cx:0, cz:0};
    function P3(x, y, z){
      var X0 = x - cam.cx, Z0 = z - cam.cz, ca = Math.cos(view.az), sa = Math.sin(view.az), ce = Math.cos(view.el), se = Math.sin(view.el);
      var xr = X0 * ca - y * sa, yr = X0 * sa + y * ca, zs = Z0 * ce + yr * se, dep = yr * ce - Z0 * se, f = 1 / Math.max(0.4, 1 + dep * 0.075);
      return {x:cam.ox + xr * cam.S * f, y:cam.oy - zs * cam.S * f, d:dep, f:f};
    }
    function depthVec(){ return [Math.sin(view.az) * Math.cos(view.el), Math.cos(view.az) * Math.cos(view.el), -Math.sin(view.el)]; }
    function corner(d, u, v, y){ var c0 = Math.cos(d.th), s0 = Math.sin(d.th); return [d.p + u * c0 + v * s0, y, -u * s0 + v * c0]; }
    var LIGHT = (function(){ var l = [-0.45, -0.55, 0.7], n = Math.hypot(l[0], l[1], l[2]); return [l[0] / n, l[1] / n, l[2] / n]; })();
    function drawDomino(ctx, d, idx, alpha, tint, hl){
      var c0 = Math.cos(d.th), s0 = Math.sin(d.th), eu = [c0, 0, -s0], ev = [s0, 0, c0], ey = [0, 1, 0], dv = depthVec(), w2 = DM_W / 2;
      var faces = [
        {n:[-eu[0], -eu[1], -eu[2]], q:[[-DM_T, 0, -w2], [-DM_T, DM_H, -w2], [-DM_T, DM_H, w2], [-DM_T, 0, w2]], big:true},
        {n:eu, q:[[0, 0, -w2], [0, DM_H, -w2], [0, DM_H, w2], [0, 0, w2]], big:true},
        {n:ev, q:[[-DM_T, DM_H, -w2], [0, DM_H, -w2], [0, DM_H, w2], [-DM_T, DM_H, w2]]},
        {n:[-ev[0], -ev[1], -ev[2]], q:[[-DM_T, 0, -w2], [0, 0, -w2], [0, 0, w2], [-DM_T, 0, w2]]},
        {n:[0, -1, 0], q:[[-DM_T, 0, -w2], [0, 0, -w2], [0, DM_H, -w2], [-DM_T, DM_H, -w2]]},
        {n:ey, q:[[-DM_T, 0, w2], [0, 0, w2], [0, DM_H, w2], [-DM_T, DM_H, w2]]}
      ];
      ctx.save(); ctx.globalAlpha = alpha;
      var base = tint || [244, 239, 227];
      faces.forEach(function(fc){
        var vis = fc.n[0] * dv[0] + fc.n[1] * dv[1] + fc.n[2] * dv[2]; if (vis >= 0) return;
        var pts = fc.q.map(function(q){ var w = corner(d, q[0], q[1], q[2]); return P3(w[0], w[1], w[2]); });
        var lam = Math.max(0, fc.n[0] * LIGHT[0] + fc.n[1] * LIGHT[1] + fc.n[2] * LIGHT[2]), br = 0.58 + 0.45 * lam;
        ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath();
        ctx.fillStyle = "rgb(" + Math.min(255, Math.round(base[0] * br)) + "," + Math.min(255, Math.round(base[1] * br)) + "," + Math.min(255, Math.round(base[2] * br)) + ")"; ctx.fill();
        ctx.strokeStyle = hl ? AMBER : "rgba(60,45,30,.55)"; ctx.lineWidth = hl ? 2.4 : 0.9; ctx.stroke();
        if (fc.big){
          /* numéro et trait central sur la grande face visible, dans le bon sens de lecture */
          var u0 = fc.q[0][0], A = corner(d, u0, DM_H, -w2), B = corner(d, u0, DM_H, w2), pa = P3(A[0], A[1], A[2]), pb = P3(B[0], B[1], B[2]), lft = pa.x <= pb.x ? -w2 : w2, rgt = -lft;
          var TL = P3.apply(null, corner(d, u0, DM_H, lft)), TR = P3.apply(null, corner(d, u0, DM_H, rgt)), BL = P3.apply(null, corner(d, u0, 0, lft));
          var ax = (TR.x - TL.x) / 52, ay = (TR.y - TL.y) / 52, bx = (BL.x - TL.x) / 100, by = (BL.y - TL.y) / 100;
          if (Math.abs(ax * by - ay * bx) > 0.004){
            ctx.save(); ctx.transform(ax, ay, bx, by, TL.x, TL.y); ctx.fillStyle = "rgba(40,30,20,.75)"; ctx.fillRect(5, 49, 42, 2.5);
            ctx.fillStyle = hl ? "#9a3412" : "#2b2117"; ctx.font = "800 30px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(idx + 1), 26, 27);
            ctx.beginPath(); ctx.arc(16, 70, 4.5, 0, 7); ctx.arc(36, 84, 4.5, 0, 7); ctx.fill(); ctx.restore();
          }
        }
      });
      ctx.restore();
    }
    function shadow(ctx, d, alpha){
      var w2 = DM_W / 2, pts = [], u, v, y; for (u = 0; u < 2; u++) for (v = 0; v < 2; v++) for (y = 0; y < 2; y++){ var w = corner(d, u ? 0 : -DM_T, v ? DM_H : 0, y ? w2 : -w2), s = w[2] / LIGHT[2]; pts.push(P3(w[0] - LIGHT[0] * s, w[1] - LIGHT[1] * s, 0)); }
      pts.sort(function(a, b){ return a.x - b.x || a.y - b.y; }); var cr = function(o, a, b){ return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }, lo = [], hi = [];
      pts.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
      pts.slice().reverse().forEach(function(p){ while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); });
      var hull = lo.slice(0, -1).concat(hi.slice(0, -1)); ctx.save(); ctx.globalAlpha = 0.2 * alpha; ctx.fillStyle = "#2a1a0c"; ctx.beginPath(); hull.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    /* souris : glisser = tourner ; clic sur un domino = choisir le rang */
    var drag = null; c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    function pick(pp){ var best = -1, bd = 26; st.forEach(function(d, i){ var w = corner(d, -DM_T / 2, DM_H * 0.55, 0), q = P3(w[0], w[1], w[2]), dd = Math.hypot(q.x - pp.x, q.y - pp.y); if (dd < bd){ bd = dd; best = i; } }); return best; }
    c.pointer(function(t, pp){
      if (t === "down"){ drag = {x:pp.x, y:pp.y, x0:pp.x, y0:pp.y}; c.cv.style.cursor = "grabbing"; }
      else if (t === "drag" && drag){ view.az += (pp.x - drag.x) * 0.008; view.el = Math.max(0.12, Math.min(1.25, view.el + (pp.y - drag.y) * 0.006)); drag.x = pp.x; drag.y = pp.y; k.redraw(); }
      else if (t === "up"){ if (drag && Math.hypot(pp.x - drag.x0, pp.y - drag.y0) < 5){ var i = pick(pp); if (i >= 0){ if (mode.value === "formule"){ sN.set(Math.max(1, Math.min(12, i + 1))); } else if (i < 12){ sBrk.set(sBrk.value === i + 1 ? 0 : i + 1); if (!tHer.value && tHer.el){ tHer.el.checked = true; } reset(); } } } drag = null; c.cv.style.cursor = "grab"; k.redraw(); }
      else if (t === "move"){ c.cv.style.cursor = pick(pp) >= 0 ? "pointer" : "grab"; }
    });

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = ma1Mobile(c), fm = mode.value === "formule", f = DM_F[fsel.value], i, n = sN.value;
      if (!st) return; c.clear();
      /* décor : mur + tableau */
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f4efe6"); g.addColorStop(0.55, "#e9dfcf"); g.addColorStop(1, "#d9c9b0"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var bh = H * (fm ? (mob ? 0.35 : 0.33) : (mob ? 0.2 : 0.19)), bx = 10, bw = W - 20, by = 8; ma1Board(ctx, bx + 4, by + 4, bw - 8, bh - 8);
      var big = mob ? 13.5 : 16, sm = mob ? 10.5 : 12.5, OK = "#8ee6a8", KO = "#ff9a8a", CH = "#f4f1e8";
      if (!fm){
        var ini = tIni.value, her = tHer.value && sBrk.value === 0;
        ma1Text(ctx, "Initialisation : P(1)  " + (ini ? "✓" : "✗") + "     Hérédité : P(n) ⇒ P(n + 1)  " + (her ? "✓" : "✗"), W / 2, by + bh * 0.36, {size:big, color:CH, math:true, maxW:bw - 30});
        var concl = lg.reach >= DM_N ? "⟹  P(n) est vraie pour tout n ≥ 1" : lg.reach === 0 ? "⟹  rien n'est prouvé (personne ne pousse)" : "⟹  prouvé seulement pour n ≤ " + lg.reach;
        ma1Text(ctx, concl, W / 2, by + bh * 0.7, {size:big, color:lg.reach >= DM_N ? OK : KO, math:true, maxW:bw - 30});
      } else {
        var Sn = dmS(f, n), Rn = f.R(n), Rn1 = f.R(n + 1), r1 = dmS(f, 1) === f.R(1), Pn = Sn === Rn, Pn1 = Sn + f.u(n + 1) === Rn1, alg = Rn + f.u(n + 1) === Rn1;
        /* hérédité au rang n : l'implication P(n) ⇒ P(n + 1) ; si P(n) est fausse, elle est vraie d'office */
        var hTxt = (Pn || alg) ? "Hérédité " + n + " → " + (n + 1) + " : " + F(Rn, 0) + " + " + f.u(n + 1) + " = " + F(Rn + f.u(n + 1), 0) + " ; formule " + f.rs(n + 1) + " = " + F(Rn1, 0) + ((!Pn || Pn1) ? "  ✓" : "  ✗")
                               : "Hérédité " + n + " → " + (n + 1) + " : P(" + n + ") est fausse, donc « P(" + n + ") ⇒ P(" + (n + 1) + ") » est vraie";
        var lines = [["P(n) :  " + f.nom, CH, big],
          ["Initialisation : P(1) donne " + dmS(f, 1) + " = " + f.R(1) + (r1 ? "  ✓" : "  ✗ faux"), r1 ? OK : KO, sm],
          ["Contrôle au rang " + n + " (ce n'est pas une preuve) :", "#dfe8e2", sm - 0.5],
          [dmTerms(f, n) + " = " + Sn + " ; formule " + f.rs(n) + " = " + Rn + (Pn ? "  ✓" : "  ✗"), Pn ? OK : KO, sm],
          [hTxt, (!Pn || Pn1) ? (Pn || alg ? OK : "#f3d27a") : KO, sm]];
        lines.forEach(function(l, q){ ma1Text(ctx, l[0], W / 2, by + bh * (0.16 + 0.165 * q), {size:l[2], color:l[1], math:q === 0, weight:q === 2 ? 600 : 700, maxW:bw - 26}); });
      }
      /* caméra : on cadre la rangée sous le tableau */
      var top = by + bh + 6, last = st[DM_N - 1].p; cam.cx = (last - 1.3) / 2; cam.cz = 0.3; cam.S = 1; cam.ox = 0; cam.oy = 0;
      var ext = [[-1.9, -0.8, 0], [last + 0.5, -0.8, 0], [-1.9, 0.6, 0], [last + 0.5, 0.6, 0], [-1.9, 0, 1.35], [last + 0.5, 0, 1.1], [0, -0.8, 1.1], [last, 0.6, 1.1]].map(function(q){ return P3(q[0], q[1], q[2]); });
      var x0 = Math.min.apply(null, ext.map(function(q){ return q.x; })), x1 = Math.max.apply(null, ext.map(function(q){ return q.x; })), y0 = Math.min.apply(null, ext.map(function(q){ return q.y; })), y1 = Math.max.apply(null, ext.map(function(q){ return q.y; }));
      var aw = W - 16, ah = H - top - 10; cam.S = Math.min(aw / Math.max(1e-3, x1 - x0), ah / Math.max(1e-3, y1 - y0)); cam.ox = 8 + (aw - (x1 - x0) * cam.S) / 2 - x0 * cam.S; cam.oy = top + (ah - (y1 - y0) * cam.S) / 2 - y0 * cam.S;
      /* table en bois (dessus + chant) */
      ctx.save(); ctx.beginPath(); ctx.rect(0, top - 4, W, H - top + 4); ctx.clip(); var tx0 = -2.6, tx1 = last + 1.4, ty = 1.5, tz = -0.18, T4 = [[tx0, -ty, 0], [tx1, -ty, 0], [tx1, ty, 0], [tx0, ty, 0]].map(function(q){ return P3(q[0], q[1], q[2]); });
      var dv = depthVec();
      function poly(pts, fill){ ctx.beginPath(); pts.forEach(function(q, j){ if (j) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      ma1Shadow(ctx, (T4[0].x + T4[2].x) / 2, (T4[0].y + T4[2].y) / 2 + 18, Math.abs(T4[1].x - T4[3].x) * 0.55 + 20, 22, 0.18);
      if (-dv[1] > 0) poly([[tx0, -ty, 0], [tx1, -ty, 0], [tx1, -ty, tz], [tx0, -ty, tz]].map(function(q){ return P3(q[0], q[1], q[2]); }), "#7a4b26");
      if (dv[1] > 0) poly([[tx0, ty, 0], [tx1, ty, 0], [tx1, ty, tz], [tx0, ty, tz]].map(function(q){ return P3(q[0], q[1], q[2]); }), "#7a4b26");
      if (-dv[0] > 0) poly([[tx0, -ty, 0], [tx0, ty, 0], [tx0, ty, tz], [tx0, -ty, tz]].map(function(q){ return P3(q[0], q[1], q[2]); }), "#6a3f1f");
      if (dv[0] > 0) poly([[tx1, -ty, 0], [tx1, ty, 0], [tx1, ty, tz], [tx1, -ty, tz]].map(function(q){ return P3(q[0], q[1], q[2]); }), "#6a3f1f");
      g = ctx.createLinearGradient(T4[0].x, T4[0].y, T4[2].x, T4[2].y); g.addColorStop(0, "#c8935e"); g.addColorStop(1, "#a8723f"); poly(T4, g);
      ctx.save(); ctx.strokeStyle = "rgba(90,50,20,.16)"; ctx.lineWidth = 1; for (i = 1; i < 7; i++){ var yy = -ty + 2 * ty * i / 7, a = P3(tx0, yy, 0), b = P3(tx1, yy, 0); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } ctx.restore();
      /* numéros et marques sur la table, devant chaque domino */
      var placed = [], fade = function(j){ return j < DM_N - 4 ? 1 : Math.max(0.18, 1 - (j - (DM_N - 4) + 1) * 0.2); };
      function freeBox(b){ for (var q = 0; q < placed.length; q++){ var o = placed[q]; if (Math.abs(b.x - o.x) < (b.w + o.w) / 2 + 3 && Math.abs(b.y - o.y) < (b.h + o.h) / 2 + 2) return false; } return true; }
      /* croix de l'hérédité cassée : là où le domino couché n'atteint pas le suivant (loin des numéros posés devant) (calculées d'abord : prioritaires sur les numéros) */
      var crosses = [], firstX = true;
      for (i = 0; i < DM_N - 1; i++){
        if (lg.L[i]) continue;
        var dX = st[i], gp = P3(dX.p + DM_GAP - DM_T - 0.1, 0, 0.02), csz = Math.max(9, Math.min(mob ? 14 : 16, 14 * gp.f * cam.S / 34)), cb = {x:gp.x, y:gp.y, w:csz * 0.75, h:csz * 0.8};
        if (!firstX && !freeBox(cb)) continue;
        firstX = false; placed.push(cb); crosses.push([gp, csz, i]);
      }
      for (i = 0; i < DM_N; i++){
        var d = st[i], lab = P3(d.p - DM_T / 2, -DM_W / 2 - 0.38, 0), proven = i < lg.reach, fallen = d.th > 0.25;
        var col = fm ? (dmS(f, i + 1) === f.R(i + 1) ? GREEN : RED) : (proven ? GREEN : "#6b5a48");
        var ls = fallen ? "P(" + (i + 1) + ")" : String(i + 1), lsz = Math.max(9, Math.min(13, 12 * lab.f * cam.S / 34)); ctx.save(); ctx.font = ma1Font(lsz, 800); var lw = ctx.measureText(ls).width; ctx.restore();
        var lb = {x:lab.x, y:lab.y, w:lw + 4, h:lsz + 3};
        if (lab.x - lw / 2 < 2 || lab.x + lw / 2 > W - 2 || !freeBox(lb)) continue;
        placed.push(lb); ctx.save(); ctx.globalAlpha = fade(i); ma1Text(ctx, ls, lab.x, lab.y, {size:lsz, color:col, weight:800, halo:"rgba(255,240,220,.85)"}); ctx.restore();
      }
      st.forEach(function(d, j){ shadow(ctx, d, fade(j)); });
      /* dominos du plus loin au plus proche */
      var order = st.map(function(d, j){ var w = corner(d, -DM_T / 2, DM_H / 2, 0); return [j, P3(w[0], w[1], w[2]).d]; }).sort(function(a, b){ return b[1] - a[1]; });
      order.forEach(function(o){ var j = o[0], d = st[j], tint = null; if (fm){ tint = dmS(f, j + 1) === f.R(j + 1) ? [226, 244, 230] : [250, 222, 216]; } drawDomino(ctx, d, j, fade(j), tint, fm && (j === n - 1 || j === n)); });
      crosses.forEach(function(q){ ctx.save(); ctx.globalAlpha = fade(q[2]); ma1Text(ctx, "✗", q[0].x, q[0].y, {size:q[1], color:RED, weight:800, halo:"rgba(255,240,220,.95)"}); ctx.restore(); });
      var lastP = P3(last + 1.2, 0, 0.3); ma1Text(ctx, "…", Math.max(14, Math.min(W - 14, lastP.x)), Math.max(top + 10, Math.min(H - 24, lastP.y)), {size:mob ? 16 : 20, color:"#5b3a1a", weight:800});
      /* la main qui pousse le premier domino */
      var push = phase === "push" ? Math.min(1, T / 0.45) : phase === "wait" ? 0 : 1, tipX = -DM_T - 0.36 + (lg.ini ? 0.36 : 0.1) * push, tip = P3(tipX, 0, 0.8), base = P3(tipX - 0.42, 0, 0.84), sc = tip.f * cam.S / 75;
      var ang = Math.atan2(tip.y - base.y, tip.x - base.x), len = Math.hypot(tip.x - base.x, tip.y - base.y) / sc;
      ctx.save(); ctx.translate(base.x, base.y); ctx.rotate(ang); ctx.scale(sc, sc);
      var gs = ctx.createLinearGradient(0, -30, 0, 22); gs.addColorStop(0, "#5b8fd6"); gs.addColorStop(1, "#22508f"); ctx.fillStyle = gs; ma1RR(ctx, -70, -20, 52, 36, 9); ctx.fill();
      ctx.fillStyle = "#f4f6fa"; ma1RR(ctx, -24, -18, 8, 32, 3); ctx.fill();
      var gk = ctx.createLinearGradient(0, -20, 0, 18); gk.addColorStop(0, "#f6d2b3"); gk.addColorStop(1, "#c98e68"); ctx.fillStyle = gk;
      ctx.beginPath(); ctx.ellipse(-2, 0, 19, 15, 0, 0, 7); ctx.fill();
      ma1RR(ctx, 6, -9, Math.max(14, len - 4), 9, 4.5); ctx.fill();
      ctx.fillStyle = "#e8b48f"; [4, 9].forEach(function(yy, q){ ma1RR(ctx, 6, yy - 2 + q, 14, 7, 3.5); ctx.fill(); });
      ctx.fillStyle = "#f3c7a4"; ctx.beginPath(); ctx.ellipse(2, -13, 10, 5, -0.25, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(120,70,40,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(len - 4, -8); ctx.lineTo(len - 4, -1); ctx.stroke();
      ctx.restore(); ctx.restore();
      if (!lg.ini){ ma1Text(ctx, "✗ P(1) fausse : personne ne pousse le domino 1", 10, H - 28, {size:mob ? 11 : 12.5, color:RED, weight:800, align:"left", halo:"rgba(255,248,238,.92)", maxW:W - 20}); }
      ma1Text(ctx, "Glisse pour tourner · clique un domino", W - 8, H - 9, {size:mob ? 9.5 : 10.5, color:"#6b5a48", weight:700, align:"right"});
      /* lectures */
      var nf = st.filter(function(d){ return d.th > 0.25; }).length;
      ro.set(0, nf + " / " + DM_N);
      ro.set(1, lg.ini ? "P(1) vraie" : "P(1) fausse");
      ro.set(2, lg.firstBreak === 0 ? "vraie pour tout n" : "fausse de " + lg.firstBreak + " à " + (lg.firstBreak + 1));
      ro.set(3, lg.reach >= DM_N ? "P(n) pour tout n ≥ 1" : lg.reach === 0 ? "rien n'est prouvé" : "seulement n ≤ " + lg.reach);
      var msg;
      if (fm){
        var fk = fsel.value;
        msg = fk === "f1" ? "<b>Hérédité juste, initialisation fausse.</b> Si la formule était vraie au rang n, elle le serait au rang n + 1 ; mais P(1) donne 1 = 2. Aucun domino n'est poussé : la formule est fausse pour tout n." :
              fk === "f2" ? "<b>Initialisation juste, hérédité fausse.</b> P(1) et P(2) sont vraies, mais P(3) est fausse (1 + 2 + 3 = 6 ≠ 5) : l'implication P(2) ⇒ P(3) est fausse, le domino 2 ne fait pas tomber le 3. En général, (2n − 1) + (n + 1) = 3n ≠ 2n + 1 dès n ≥ 2 : l'hérédité ne se démontre pas. Des exemples vrais ne prouvent rien." :
              "<b>Initialisation et hérédité sont justes</b> : on ajoute le terme suivant au membre de droite et on retrouve la formule au rang n + 1. Toute la rangée tombe : P(n) est vraie pour tout n ≥ 1.";
      } else msg = lg.reach >= DM_N ? "Le premier domino est poussé et chacun fait tomber le suivant : <b>toute la rangée tombe</b>, aussi loin qu'elle aille." : lg.reach === 0 ? "<b>Sans initialisation, rien ne tombe</b>, même si chaque domino est assez proche du suivant : l'hérédité seule ne prouve rien." : "<b>L'hérédité est cassée après le rang " + lg.reach + "</b> : le domino " + lg.reach + " tombe sans toucher le suivant. On n'a prouvé P(n) que pour n ≤ " + lg.reach + ".";
      nt.set(msg, lg.reach >= DM_N ? "ok" : "warn");
    });
    showCtl(); lp.play();
  }
});

/* =====================================================================
   3. Le supremum, c'est le plus bas des plafonds
   ===================================================================== */
var SB = "₀₁₂₃₄₅₆₇₈₉";
function spSub(n){ return String(n).split("").map(function(ch){ return SB[+ch] || ch; }).join(""); }
var SP_SETS = {
  suite:{nom:"A = {2 − 2/(n + 1) : n ≥ 1}", kind:"seq", u:function(n){ return 2 - 2 / (n + 1); }, vmin:0, vmax:2.6, s:2, max:null, sTxt:"2"},
  alt:{nom:"A = {1 + (−1)ⁿ/n : n ≥ 1}", kind:"seq", u:function(n){ return 1 + (n % 2 ? -1 : 1) / n; }, vmin:-0.3, vmax:2.1, s:1.5, max:1.5, maxN:2, sTxt:"1,5"},
  ouvert:{nom:"A = [0,5 ; 2[", kind:"int", a:0.5, b:2, ca:true, cb:false, vmin:0, vmax:2.6, s:2, max:null, sTxt:"2"},
  ferme:{nom:"A = [0,5 ; 2]", kind:"int", a:0.5, b:2, ca:true, cb:true, vmin:0, vmax:2.6, s:2, max:2, sTxt:"2"},
  union:{nom:"A = ]0 ; 1[ ∪ {1,5}", kind:"int", a:0, b:1, ca:false, cb:false, iso:1.5, vmin:-0.3, vmax:2.1, s:1.5, max:1.5, sTxt:"1,5"},
  racine:{nom:"A = {x > 0 : x² < 2}", kind:"int", a:0, b:Math.SQRT2, ca:false, cb:false, vmin:-0.3, vmax:2.1, s:Math.SQRT2, max:null, sTxt:"√2 ≈ 1,4142", bTxt:"√2"},
  nat:{nom:"A = {1, 2, 3, …} (non majorée)", kind:"seq", u:function(n){ return n; }, vmin:0, vmax:4.6, s:null, max:null, sTxt:"n'existe pas"}
};
/* premier élément de A strictement au-dessus de m (suite : plus petit n) ; null s'il n'y en a pas */
/* deux nombres écrits avec assez de décimales pour qu'on voie lequel est le plus grand */
/* petit écart positif écrit avec deux chiffres significatifs au moins (jamais « 0 ») */
function spSmall(x){ var d = x > 0 ? Math.max(3, Math.min(11, Math.ceil(-Math.log10(x)) + 1)) : 3; return F(x, d); }
function spPair(x, m){ var d = 4; while (d < 9 && F(x, d) === F(m, d)) d++; return [F(x, d), F(m, d)]; }
function spAbove(S, m){
  if (S.s !== null && m >= S.s - 1e-12) return null;
  if (S.kind === "seq"){ for (var n = 1; n < 2000000; n++) if (S.u(n) > m + 1e-12) return {n:n, x:S.u(n)}; return null; }
  if (S.max !== null) return {x:S.max};
  var lo = Math.max(m, S.a); return {x:(lo + S.b) / 2};
}
SFA.sim({
  id:"ma-sup-plafond", ch:"c12", tag:"Nombres réels · borne supérieure",
  titre:"Le supremum, c'est le plus bas des plafonds",
  resume:"Un plafond posé au-dessus d'un ensemble A est un majorant. Descends-le : il se bloque au supremum, le plus petit des majorants, qui n'est pas forcément un élément de A.",
  but:"Attrape le plafond et descends-le. Il reste vert tant qu'aucun élément de A ne dépasse (c'est un majorant) ; en dessous du supremum, un élément le perce et il devient rouge, puis il remonte au plus bas possible quand tu le lâches. La bande orange de hauteur ε sous le plafond montre la caractérisation : au supremum, elle contient toujours un élément de A, si petit que soit ε. Compare une suite, un intervalle ouvert ou fermé, et un ensemble non majoré.",
  aRetenir:"M est un majorant de A si x ≤ M pour tout x de A. Le supremum sup A est le plus petit des majorants. Caractérisation : s = sup A si et seulement si s majore A et, pour tout ε > 0, il existe x ∈ A avec x > s − ε. Si sup A appartient à A, c'est le maximum ; sinon A n'a pas de maximum. Dans ℝ, toute partie non vide et majorée a un supremum (axiome de la borne supérieure).",
  piege:"Confondre supremum et maximum : [0,5 ; 2[ a pour supremum 2, mais pas de maximum, car 2 n'est pas dans l'ensemble. Et un majorant n'est pas unique : tout réel au-dessus du supremum en est un.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1}); ma1Ratio(c, 1.0, 1.32);
    var M = 2.55, auto = true, tA = 0, back = null, dragging = false;
    var sel = k.select("Ensemble A", [["suite", "Suite qui monte : 2 − 2/(n + 1)"], ["alt", "Suite alternée : 1 + (−1)ⁿ/n"], ["ouvert", "Intervalle [0,5 ; 2["], ["ferme", "Intervalle [0,5 ; 2]"], ["union", "]0 ; 1[ ∪ {1,5}"], ["racine", "{x > 0 : x² < 2}"], ["nat", "{1, 2, 3, …} (non majorée)"]], "suite", function(){ var Sd = SP_SETS[sel.value]; M = Sd.vmax - 0.05; tA = 0; auto = true; setBtn(); showCtl(); });
    var se = k.slider("Largeur ε de la bande", 0.01, 1, 0.01, 0.3, "", function(){ auto = false; setBtn(); });
    var tb = k.toggle("Montrer la bande ε sous le plafond", true);
    var bA = k.button("⏸ Pause", function(){ auto = !auto; if (auto){ tA = 3.2; } setBtn(); }, true);
    var bDown = k.button("⤓ Descendre au plus bas", function(){ var Sd = SP_SETS[sel.value]; if (Sd.s !== null) back = {from:M, to:Sd.s, t:0}; });
    function setBtn(){ bA.textContent = auto ? "⏸ Pause" : "▶ Animation"; }
    /* {1, 2, 3, …} n'a pas de supremum : ε, la bande et « Descendre » n'ont pas d'objet, on les cache */
    var tbBox = [].slice.call(k.ctrl.querySelectorAll(".ctl.tg")).filter(function(d){ return d.textContent.indexOf("bande ε") >= 0; })[0];
    function showCtl(){ var on = SP_SETS[sel.value].s !== null, seBox = se.el.closest ? se.el.closest(".ctl") : se.el.parentNode; [seBox, tbBox, bDown].forEach(function(e){ if (e) e.style.display = on ? "" : "none"; }); }
    var ro = k.readouts(["Plafond M", "M est un majorant ?", "sup A", "max A", "Témoin dans ]M − ε ; M]"]);
    var nt = k.note("", "ok");
    var geo = null; showCtl();
    var lp = k.loop(function(dt){
      var Sd = SP_SETS[sel.value];
      if (back){ back.t += dt / 0.6; var e = Math.min(1, back.t); M = back.from + (back.to - back.from) * (1 - Math.pow(1 - e, 3)); if (e >= 1){ M = back.to; back = null; } }
      else if (auto && !dragging){
        tA += dt;
        if (Sd.s === null){ M = 2.4 + 1.9 * (0.5 + 0.5 * Math.sin(tA * 0.7)); }
        else if (tA < 3.2){ var u = tA / 3.2, top = Sd.vmax - 0.05; M = top + (Sd.s - top) * (1 - Math.pow(1 - u, 3)); }
        else { M = Sd.s; var ph = ((tA - 3.2) / 9) % 1, w = ph < 0.5 ? ph * 2 : 2 - ph * 2; se.set(Math.max(0.01, Math.round(Math.exp(Math.log(0.8) + (Math.log(0.01) - Math.log(0.8)) * w) * 100) / 100)); }
      }
      k.redraw();
    });
    c.cv.style.touchAction = "none";
    function nearPlank(p){ return geo && p.x > geo.xs - 4 && Math.abs(p.y - (geo.Y(M) - 9)) < 26; }
    c.pointer(function(t, p){
      if (!geo) return; var Sd = SP_SETS[sel.value];
      if (t === "down" && nearPlank(p)){ dragging = true; auto = false; back = null; setBtn(); geo.off = p.y - geo.Y(M); c.cv.style.cursor = "grabbing"; }
      else if (t === "drag" && dragging){ var v = geo.iY(p.y - geo.off); v = Math.max(Sd.vmin + 0.05, Math.min(Sd.vmax - 0.02, v)); if (Sd.s !== null && Math.abs(geo.Y(v) - geo.Y(Sd.s)) < 6) v = Sd.s; M = v; k.redraw(); }
      else if (t === "up" && dragging){ dragging = false; c.cv.style.cursor = "grab"; if (Sd.s !== null && M < Sd.s) back = {from:M, to:Sd.s, t:0}; }
      else if (t === "move") c.cv.style.cursor = nearPlank(p) ? "grab" : "default";
    });

    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = ma1Mobile(c), Sd = SP_SETS[sel.value], eps = se.value, i;
      c.clear();
      var yTop = 54, yFl = H - 46, Y = function(v){ return yFl - (v - Sd.vmin) / (Sd.vmax - Sd.vmin) * (yFl - yTop); }, iY = function(py){ return Sd.vmin + (yFl - py) / (yFl - yTop) * (Sd.vmax - Sd.vmin); };
      var rx0 = mob ? 6 : 10, rw = mob ? 44 : 46, xs = rx0 + rw + (mob ? 12 : 18), xe = W - (mob ? 34 : 44);
      geo = {Y:Y, iY:iY, xs:xs, off:geo ? geo.off : 0};
      /* décor : mur d'atelier, sol */
      var g = ctx.createLinearGradient(0, 0, 0, yFl); g.addColorStop(0, "#e9eef4"); g.addColorStop(1, "#d5dde7"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, yFl);
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; for (var by = yFl - 26; by > 0; by -= 26){ var off = Math.round((yFl - by) / 26) % 2 ? 0 : 30; ctx.beginPath(); ctx.moveTo(0, by); ctx.lineTo(W, by); ctx.stroke(); for (var bx = off; bx < W; bx += 60){ ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 26); ctx.stroke(); } } ctx.restore();
      g = ctx.createLinearGradient(0, yFl, 0, H); g.addColorStop(0, "#8d939c"); g.addColorStop(1, "#b8bec6"); ctx.fillStyle = g; ctx.fillRect(0, yFl, W, H - yFl);
      g = ctx.createLinearGradient(0, 0, 0, 28); g.addColorStop(0, "#4a525e"); g.addColorStop(1, "#7d8796"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 26); ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(0, 26, W, 3);
      /* règle verticale graduée */
      var rg = ctx.createLinearGradient(rx0, 0, rx0 + rw, 0); rg.addColorStop(0, "#f3dcab"); rg.addColorStop(0.6, "#e2bf82"); rg.addColorStop(1, "#b98c4f");
      ma1Shadow(ctx, rx0 + rw / 2 + 4, yFl + 4, rw * 0.7, 5, 0.3); ctx.fillStyle = rg; ma1RR(ctx, rx0, yTop - 16, rw, yFl - yTop + 22, 4); ctx.fill();
      var tyM = Y(M) - 8, span = Sd.vmax - Sd.vmin, st1 = span > 3 ? 0.5 : 0.25, labStep = span > 3 ? 1 : 0.5, v;
      for (v = Math.ceil(Sd.vmin / st1) * st1; v <= Sd.vmax + 1e-9; v += st1){ var yy = Y(v), major = Math.abs(v / labStep - Math.round(v / labStep)) < 1e-9; ctx.strokeStyle = "#5b3a1a"; ctx.lineWidth = major ? 1.6 : 1; ctx.beginPath(); ctx.moveTo(rx0 + rw, yy); ctx.lineTo(rx0 + rw - (major ? 12 : 7), yy); ctx.stroke(); if (major && Math.abs(yy - tyM) >= 15) ma1Text(ctx, F(v, 1), rx0 + rw - 15, yy, {size:mob ? 10 : 11, color:"#4a2f12", weight:800, align:"right"}); }
      /* les éléments de A */
      var showN = Math.max(8, Math.min(26, Math.floor((xe - xs) / (mob ? 17 : 19)))), dxp = (xe - xs) / (showN + 1);
      var cand = spAbove(Sd, M), isMaj = cand === null, wit = (Sd.s !== null && M - eps < Sd.s - 1e-12) ? spAbove(Sd, M - eps) : null;
      if (wit && (wit.x > M + 1e-12 || !isMaj)) wit = null;
      function onRuler(v2, col, wdt){ if (v2 > Sd.vmax || v2 < Sd.vmin) return; ctx.strokeStyle = col; ctx.lineWidth = wdt || 2; ctx.beginPath(); ctx.moveTo(rx0 + 3, Y(v2)); ctx.lineTo(rx0 + 13, Y(v2)); ctx.stroke(); }
      /* bande ε sous le plafond */
      if (tb.value && Sd.s !== null){
        var yM = Y(M), ye = Math.min(yFl - 2, Y(Math.max(Sd.vmin, M - eps))); ctx.fillStyle = wit ? "rgba(245,166,35,.28)" : "rgba(180,35,24,.16)"; ctx.fillRect(xs - 6, yM, xe - xs + 12, ye - yM);
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = wit ? AMBER : RED; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(xs - 6, ye); ctx.lineTo(xe + 6, ye); ctx.stroke(); ctx.restore();
        var bxr = W - (mob ? 18 : 24); ctx.strokeStyle = AMBER; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(bxr - 5, yM); ctx.lineTo(bxr, yM); ctx.lineTo(bxr, ye); ctx.lineTo(bxr - 5, ye); ctx.stroke();
        ma1Text(ctx, "ε", bxr + (mob ? 8 : 11), Math.min(yFl - 9, ye - yM < 14 ? yM - 9 : (yM + ye) / 2), {size:mob ? 13 : 15, color:AMBER, math:true, weight:700});
      }
      /* le plafond (planche suspendue par deux câbles) */
      var yM2 = Y(M), pl = xs - 10, pr = xe + 8, ph2 = 16, okc = isMaj ? GREEN : RED;
      ctx.strokeStyle = "#3c4450"; ctx.lineWidth = 1.6; [0.22, 0.78].forEach(function(f2){ var cx = pl + (pr - pl) * f2; ctx.beginPath(); ctx.moveTo(cx, 30); ctx.lineTo(cx, yM2 - ph2); ctx.stroke(); ma1Ball(ctx, cx, 31, 5, "#9aa4b1"); });
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
      g = ctx.createLinearGradient(0, yM2 - ph2, 0, yM2); g.addColorStop(0, ma1Shade(okc, 0.35)); g.addColorStop(1, ma1Shade(okc, -0.2)); ctx.fillStyle = g; ma1RR(ctx, pl, yM2 - ph2, pr - pl, ph2, 4); ctx.fill(); ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(pl + 4, yM2 - ph2 + 2, pr - pl - 8, 2);
      ctx.strokeStyle = ma1Shade(okc, -0.45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(pl, yM2); ctx.lineTo(pr, yM2); ctx.stroke();
      ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = okc; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(rx0 + rw, yM2); ctx.lineTo(pl, yM2); ctx.stroke(); ctx.restore();
      function pillar(px, v2, hot, wt, lab){
        var top = Math.max(yTop - 8, Y(v2)), clip = Y(v2) < yTop - 8;
        ma1Shadow(ctx, px + 3, yFl + 2, 8, 2.5, 0.35);
        var pg = ctx.createLinearGradient(px - 2, 0, px + 2, 0); pg.addColorStop(0, "#c9d2dd"); pg.addColorStop(1, "#7c8796"); ctx.fillStyle = pg; ctx.fillRect(px - 1.6, top, 3.2, yFl - top);
        var col = hot ? RED : wt ? GOLD : BLUE; if (hot){ ctx.save(); var hg = ctx.createRadialGradient(px, top, 1, px, top, 16); hg.addColorStop(0, "rgba(220,40,30,.5)"); hg.addColorStop(1, "rgba(220,40,30,0)"); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(px, top, 16, 0, 7); ctx.fill(); ctx.restore(); }
        ma1Ball(ctx, px, top, mob ? 5 : 6, col); if (wt){ ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, top, 10, 0, 7); ctx.stroke(); }
        if (clip) ma1Text(ctx, "↑", px, top + 14, {size:12, color:RED, weight:800});
        if (lab) ma1Text(ctx, lab, px, yFl + 12, {size:mob ? 9 : 10, color:"#2b3440", weight:800});
      }
      if (Sd.kind === "seq"){
        for (i = 1; i <= showN; i++){ var uv = Sd.u(i); onRuler(uv, uv > M + 1e-12 ? RED : "rgba(30,63,143,.75)", 2); }
        for (i = 1; i <= showN; i++){ var u2 = Sd.u(i), lab = (i <= 3 || i % 5 === 0) ? String(i) : ""; pillar(xs + i * dxp, u2, u2 > M + 1e-12, wit && wit.n === i, lab); }
        ma1Text(ctx, "…", xe - dxp * 0.2 + (mob ? 4 : 6), yFl - 8, {size:16, color:"#2b3440", weight:800});
      } else {
        /* intervalle : liquide dans un tube de verre */
        var tx = xs + (xe - xs) * 0.38, tw2 = mob ? 13 : 16, ya = Y(Sd.a), yb = Y(Sd.b);
        ma1Shadow(ctx, tx + 4, yFl + 2, tw2 * 1.6, 4, 0.35);
        ctx.fillStyle = "rgba(255,255,255,.45)"; ma1RR(ctx, tx - tw2, yTop - 4, tw2 * 2, yFl - yTop + 4, tw2); ctx.fill(); ctx.strokeStyle = "rgba(90,110,140,.55)"; ctx.lineWidth = 1.3; ctx.stroke();
        var lg2 = ctx.createLinearGradient(tx - tw2, 0, tx + tw2, 0); lg2.addColorStop(0, "#7fb2ff"); lg2.addColorStop(0.45, "#2f6fd6"); lg2.addColorStop(1, "#173f86");
        ctx.fillStyle = lg2; ctx.fillRect(tx - tw2 + 3, yb, tw2 * 2 - 6, ya - yb);
        if (M < Sd.b){ var rg2 = ctx.createLinearGradient(tx - tw2, 0, tx + tw2, 0); rg2.addColorStop(0, "#ff9a8a"); rg2.addColorStop(0.5, "#d6342a"); rg2.addColorStop(1, "#8e1a12"); ctx.fillStyle = rg2; ctx.fillRect(tx - tw2 + 3, yb, tw2 * 2 - 6, Math.max(0, Math.min(ya, Y(M)) - yb)); }
        ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(tx - tw2 + 5, yTop, 3, yFl - yTop - 4);
        function cap(yv, closed, val, txt){ ctx.save(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.fillStyle = closed ? INK : "#ffffff"; ctx.beginPath(); ctx.arc(tx, yv, 6.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); ma1Text(ctx, (txt || F(val, 4)) + (closed ? " ∈ A" : " ∉ A"), tx + tw2 + 8, yv + (Math.abs(yv - (Y(M) - 8)) < 20 ? 22 : 0), {size:mob ? 10 : 11.5, color:closed ? INK : RED, weight:800, align:"left", halo:"rgba(233,238,244,.95)"}); }
        cap(ya, Sd.ca, Sd.a, Sd.aTxt); cap(yb, Sd.cb, Sd.b, Sd.bTxt);
        ctx.lineWidth = 6; ctx.strokeStyle = "rgba(30,63,143,.75)"; ctx.beginPath(); ctx.moveTo(rx0 + 8, ya); ctx.lineTo(rx0 + 8, Math.max(yb, Y(Math.max(Sd.a, M)))); ctx.stroke(); if (M < Sd.b){ ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(rx0 + 8, Math.min(ya, Y(M))); ctx.lineTo(rx0 + 8, yb); ctx.stroke(); }
        if (Sd.iso != null){ onRuler(Sd.iso, Sd.iso > M + 1e-12 ? RED : "rgba(30,63,143,.75)", 3); pillar(xs + (xe - xs) * 0.64, Sd.iso, Sd.iso > M + 1e-12, wit && Math.abs(wit.x - Sd.iso) < 1e-12, "point isolé"); }
        if (wit && Sd.iso == null){ var wy = Y(wit.x); ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(tx, wy, 9, 0, 7); ctx.stroke(); }
      }
      var atS = Sd.s !== null && Math.abs(M - Sd.s) < 1e-9;
      var fsz = mob ? 10.5 : 12, mtx = "M = " + F(M, 3), stx = atS ? "M = sup A ✓" : isMaj ? "majorant ✓" : "percé ✗";
      ctx.save(); ctx.font = ma1Font(fsz, 800); var sw = ctx.measureText(stx).width + 12; ctx.restore();
      ctx.fillStyle = ma1Shade(okc, -0.12); ma1RR(ctx, pr - 3 - sw, yM2 - ph2 + 1.5, sw, ph2 - 3, 4); ctx.fill();
      ma1Text(ctx, stx, pr - 9, yM2 - ph2 / 2, {size:fsz, color:"#fff", weight:800, align:"right"});
      /* curseur M sur la règle */
      var ty0 = yM2 - ph2 / 2, tl = rx0 - 3, tr = rx0 + rw + 4;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1; ctx.fillStyle = okc; ctx.beginPath(); ctx.moveTo(tl + 3, ty0 - 9); ctx.lineTo(tr, ty0 - 9); ctx.lineTo(tr + 8, ty0); ctx.lineTo(tr, ty0 + 9); ctx.lineTo(tl + 3, ty0 + 9); ctx.quadraticCurveTo(tl, ty0 + 9, tl, ty0 + 6); ctx.lineTo(tl, ty0 - 6); ctx.quadraticCurveTo(tl, ty0 - 9, tl + 3, ty0 - 9); ctx.closePath(); ctx.fill(); ctx.restore();
      ma1Text(ctx, mtx, (tl + tr) / 2 + 1, ty0, {size:mob ? 10 : 11, color:"#fff", weight:800, maxW:tr - tl - 4});
      if (!isMaj && cand && Sd.kind === "seq" && cand.n <= showN){ var cxp = xs + cand.n * dxp, cyp = Math.max(yTop - 8, Y(cand.x)); ctx.strokeStyle = RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(cxp, cyp, 10, 0, 7); ctx.stroke(); }
      /* légende du témoin, posée au sol */
      var wp = wit ? spPair(wit.x, M - eps) : null;
      var wtxt = wit ? (wit.n ? "témoin : u" + spSub(wit.n) + " = " + wp[0] : "témoin : x = " + wp[0]) + " > M − ε = " + wp[1] : (Sd.s === null ? "A n'est pas majorée : aucun plafond ne tient" : isMaj ? "bande vide : M n'est pas le plus petit majorant" : (cand.n ? "u" + spSub(cand.n) + " = " + F(cand.x, 3) : "x = " + F(cand.x, 3)) + " > M : le plafond est percé");
      if (wtxt) ma1Text(ctx, wtxt, W / 2, H - 14, {size:mob ? 10.5 : 12, color:wit ? "#7a4a00" : RED, weight:800, maxW:W - 16});
      ma1Text(ctx, Sd.nom, W / 2, 13, {size:mob ? 12 : 13.5, color:"#ffffff", weight:800, math:true, maxW:W - 20});
      if (Sd.kind === "seq") ma1Text(ctx, "n :", xs + dxp * 0.5 - 6, yFl + 12, {size:mob ? 9.5 : 10.5, color:"#2b3440", weight:800, align:"right"});
      /* lectures */
      ro.set(0, F(M, 4)); ro.set(1, isMaj ? "oui" : "non"); ro.set(2, Sd.sTxt);
      ro.set(3, Sd.max !== null ? F(Sd.max, 2) + (Sd.maxN ? " (n = " + Sd.maxN + ")" : "") : "n'existe pas");
      ro.set(4, Sd.s === null ? "—" : wit ? (wit.n ? "u" + spSub(wit.n) + " = " + wp[0] : "x = " + wp[0]) : isMaj ? "aucun" : "—");
      var msg;
      if (Sd.s === null) msg = "<b>A n'est pas majorée</b> : quel que soit M, l'entier n = ⌊M⌋ + 1 est dans A et dépasse M. Pas de majorant, donc pas de supremum.";
      else if (!isMaj) msg = "<b>M = " + F(M, 3) + " n'est pas un majorant</b> : " + (cand.n ? "u" + spSub(cand.n) + " = " + F(cand.x, 3) : "x = " + F(cand.x, 3)) + " dépasse le plafond. Lâche-le : il remonte au plus bas possible, sup A.";
      else if (atS) msg = "<b>M = sup A</b> : c'est un majorant, et la bande ]M − ε ; M] contient un élément de A pour tout ε > 0 (ici ε = " + F(eps, 3) + "). " + (Sd.max !== null ? "Le supremum appartient à A : c'est le maximum." : "Le supremum n'appartient pas à A : A n'a pas de maximum.");
      else if (!wit) msg = "<b>M est un majorant, mais pas le plus petit</b> : avec ε = " + F(eps, 3) + ", la bande ]M − ε ; M] ne contient aucun élément de A. Descends le plafond.";
      else msg = "<b>M est un majorant</b>, et la bande contient un élément pour ce ε ; mais pour ε < M − sup A = " + spSmall(M - Sd.s) + ", elle serait vide : M n'est pas le supremum.";
      nt.set(msg, isMaj ? "ok" : "warn");
    });
    lp.play();
  }
});
})();
