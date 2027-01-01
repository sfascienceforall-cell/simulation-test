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
/* Mathématiques BA1 · chapitre 13 « Suites et séries » (lot MB, novembre 2026)
   ma-suite-bande-epsilon · ma-etau-gendarmes · ma-series-sommes-partielles
   Fichier autonome : toutes les aides sont préfixées mb, rien d'externe. */
(function(){
var D = SFA.draw, F = SFA.fmt, TAU = 2 * Math.PI;
var MBC = {ink:"#0f1b2d", blue:"#1e3f8f", sky:"#3b82f6", red:"#b42318", green:"#2e6b55", lime:"#15803d", amber:"#B45309", gold:"#f4c542", grey:"#5f6b7a", light:"#e3e7ed", violet:"#5B21B6", teal:"#0f766e", orange:"#ea7a1a"};
var MBFONT = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
function mbFx(x, d){ return F(x, d == null ? 2 : d); }
var MBSUB = {"0":"₀", "1":"₁", "2":"₂", "3":"₃", "4":"₄", "5":"₅", "6":"₆", "7":"₇", "8":"₈", "9":"₉"};
function mbSub(n){ return String(n).replace(/[0-9]/g, function(c){ return MBSUB[c]; }); }
/* canevas : rapport largeur/hauteur différent sur téléphone (jamais de hauteur nulle : largeur ≥ 260 dans le moteur) */
function mbRatio(c, wide, tall){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? tall : wide; r0(); }; c.resize(); }
function mbRR(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath(); }
function mbRGB(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function mbShade(h, f, a){ var c = Array.isArray(h) ? h : mbRGB(h), m = function(v){ return Math.max(0, Math.min(255, Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f))); }; return "rgba(" + m(c[0]) + "," + m(c[1]) + "," + m(c[2]) + "," + (a == null ? 1 : a) + ")"; }
/* bille en volume : dégradé radial, reflet, ombre portée facultative */
function mbBall(ctx, x, y, r, col, shadowY){
  if (!isFinite(x) || !isFinite(y)) return;
  if (shadowY != null){ ctx.save(); ctx.fillStyle = "rgba(15,27,45,.16)"; ctx.beginPath(); ctx.ellipse(x + r * 0.25, shadowY, r * 1.05, r * 0.32, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.12, x, y, r);
  g.addColorStop(0, mbShade(col, 1.75)); g.addColorStop(0.45, mbShade(col, 1)); g.addColorStop(1, mbShade(col, 0.55));
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  if (r > 3){ ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.42, r * 0.28, r * 0.17, -0.6, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* personnage dessiné (pieds en (x, y), hauteur h) : o = {coat, pants, cap, helmet, stripes, walk, phase, dir, hold} */
function mbPerson(ctx, x, y, h, o){
  o = o || {}; var s = h / 100, ph = o.phase || 0, sw = o.walk ? Math.sin(ph) : 0, coat = o.coat || "#2563eb";
  if (!(s > 0) || !isFinite(x) || !isFinite(y)) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  ctx.fillStyle = "rgba(15,27,45,.22)"; ctx.beginPath(); ctx.ellipse(0, 0, 21, 5, 0, 0, TAU); ctx.fill();
  ctx.translate(0, o.walk ? -Math.abs(Math.cos(ph)) * 2.5 : 0);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  /* jambes et chaussures */
  ctx.strokeStyle = o.pants || "#1f2a3d"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-4, -46); ctx.lineTo(-4 + sw * 9, -5); ctx.moveTo(4, -46); ctx.lineTo(4 - sw * 9, -5); ctx.stroke();
  ctx.fillStyle = "#141a24"; ctx.beginPath(); ctx.ellipse(-1 + sw * 9, -3.5, 7.5, 3.8, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(7 - sw * 9, -3.5, 7.5, 3.8, 0, 0, TAU); ctx.fill();
  /* bras arrière */
  ctx.strokeStyle = mbShade(coat, 0.7); ctx.lineWidth = 7.5;
  ctx.beginPath(); ctx.moveTo(-9, -76); ctx.lineTo(-11 - sw * 7, -50); ctx.stroke();
  /* buste */
  var g = ctx.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, mbShade(coat, 1.3)); g.addColorStop(0.55, mbShade(coat, 1)); g.addColorStop(1, mbShade(coat, 0.68));
  mbRR(ctx, -13, -84, 26, 42, 9); ctx.fillStyle = g; ctx.fill();
  if (o.stripes){ ctx.save(); mbRR(ctx, -13, -84, 26, 42, 9); ctx.clip(); ctx.fillStyle = "rgba(20,24,32,.78)"; for (var q = 0; q < 5; q++) ctx.fillRect(-14, -80 + q * 8.4, 28, 4); ctx.restore(); }
  if (o.belt){ ctx.fillStyle = "#1b1f27"; ctx.fillRect(-13, -50, 26, 4.5); ctx.fillStyle = o.belt; ctx.fillRect(-2.5, -50.5, 5, 5.5); }
  /* bras avant (ou bras levé qui tient un mât) */
  ctx.strokeStyle = mbShade(coat, 0.85); ctx.lineWidth = 7.5; ctx.beginPath(); ctx.moveTo(8, -76);
  if (o.hold) ctx.lineTo(19, -68); else ctx.lineTo(10 + sw * 7, -50);
  ctx.stroke();
  ctx.fillStyle = "#e9b48f"; ctx.beginPath(); ctx.arc(o.hold ? 20 : 10 + sw * 7, o.hold ? -67 : -48, 4, 0, TAU); ctx.fill();
  /* tête */
  var gh = ctx.createRadialGradient(-3, -96, 2, 0, -92, 12); gh.addColorStop(0, "#f8d2b4"); gh.addColorStop(1, "#d99a72");
  ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(0, -93, 11.5, 0, TAU); ctx.fill();
  ctx.fillStyle = "#1b1f27"; ctx.beginPath(); ctx.arc(6, -95, 1.6, 0, TAU); ctx.fill();
  if (o.cap){ /* képi */
    var gc = ctx.createLinearGradient(-11, 0, 11, 0); gc.addColorStop(0, "#334a8a"); gc.addColorStop(1, "#0f1d45");
    ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(-11, -100); ctx.lineTo(-10, -113); ctx.lineTo(10, -113); ctx.lineTo(11, -100); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#d4a72c"; ctx.fillRect(-11, -103.5, 22, 3);
    ctx.fillStyle = "#0b1430"; ctx.beginPath(); ctx.ellipse(9, -100, 8, 2.6, 0.15, 0, TAU); ctx.fill();
  } else if (o.helmet){
    ctx.fillStyle = o.helmet; ctx.beginPath(); ctx.arc(0, -98, 12.5, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillRect(-14, -99, 28, 3); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.ellipse(-4, -105, 4, 2, -0.4, 0, TAU); ctx.fill();
  } else { ctx.fillStyle = o.hair || "#3b2a20"; ctx.beginPath(); ctx.arc(-1, -96, 11.5, Math.PI * 1.02, Math.PI * 1.95); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
/* étiquette sur pastille, police réduite jusqu'à tenir dans maxW */
function mbTag(c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = o.size || 12, mw = o.maxW || 1e9;
  ctx.save(); while (size > 8){ ctx.font = (o.weight || 800) + " " + size + "px " + (o.math ? "'STIX Two Text', 'Cambria Math', serif" : MBFONT); if (ctx.measureText(s).width + 10 <= mw) break; size -= 0.5; } ctx.restore();
  D.text(c, s, x, y, {size:size, color:o.color || MBC.ink, align:o.align || "center", base:o.base, weight:o.weight || 800, math:o.math, bg:o.bg === false ? null : (o.bg || "rgba(255,255,255,.92)"), halo:o.bg === false ? (o.halo || true) : null});
  ctx.save(); ctx.font = (o.weight || 800) + " " + size + "px " + (o.math ? "'STIX Two Text', 'Cambria Math', serif" : MBFONT); var w = ctx.measureText(s).width + 10; ctx.restore(); return w;
}
var MBSUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
/* très petits nombres en notation scientifique (2,98·10⁻⁸) pour ne jamais afficher un faux « 0 » */
function mbNum(x, d){ if (x !== 0 && isFinite(x) && Math.abs(x) < Math.pow(10, -d) / 2){ var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995){ m /= 10; e += 1; } return F(m, 2) + "·10" + String(e).replace(/[-0-9]/g, function(ch){ return MBSUP[ch]; }); } return F(x, d); }
/* décimales de sₙ : assez pour que sₙ ne s'affiche jamais égal à S */
function mbDig(sv, Sm, d0){ if (Sm == null) return d0; var g = Math.abs(Sm - sv); return g > 0 ? Math.max(d0, Math.min(12, Math.ceil(-Math.log10(g)) + 1)) : d0; }
function mbNice(span, n){ var raw = span / Math.max(1, n), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
function mbHide(ctl){ return function(show){ var e = ctl.el ? ctl.el.parentNode : null; if (e) e.style.display = show ? "" : "none"; }; }

/* ======================================================================================
   1. Converger : la bande ε et le rang N
   ====================================================================================== */
var SQ1 = {
  inv:{nom:"uₙ = 1 + 1/n", f:function(n){ return 1 + 1 / n; }, L:1, inv:function(r){ return Math.ceil(1 / r - 1e-9); }, lo:0.55, hi:2.15, maj:"⌈1/ε⌉", exact:true},
  alt:{nom:"uₙ = 1 + 1,5·(−1)ⁿ/n (alternée amortie)", f:function(n){ return 1 + 1.5 * (n % 2 ? -1 : 1) / n; }, L:1, inv:function(r){ return Math.ceil(1.5 / r - 1e-9); }, lo:-0.65, hi:2.05, maj:"⌈1,5/ε⌉", exact:true},
  geo:{nom:"uₙ = 1 − 0,8ⁿ (géométrique)", f:function(n){ return 1 - Math.pow(0.8, n); }, L:1, inv:function(r){ return Math.max(1, Math.ceil(Math.log(r) / Math.log(0.8) - 1e-9)); }, lo:0, hi:1.4, maj:"⌈ln ε / ln 0,8⌉", exact:true},
  sin:{nom:"uₙ = 1 + sin(n)/√n (bruit amorti)", f:function(n){ return 1 + Math.sin(n) / Math.sqrt(n); }, L:1, inv:function(r){ return Math.ceil(1 / (r * r) - 1e-9); }, lo:0.35, hi:2.05, maj:"⌈1/ε²⌉", exact:false},
  osc:{nom:"uₙ = (−1)ⁿ (aucune limite)", f:function(n){ return n % 2 ? -1 : 1; }, L:null, lo:-1.75, hi:1.75}
};
var MB_CAP = 200000;
/* plus petit N tel que |uₙ − u| ≤ ε pour tout n ≥ N (null s'il n'existe pas) */
function mbFindN(sq, u, eps){
  var tol = 1e-9, bad = function(n){ return Math.abs(sq.f(n) - u) > eps + tol; }, n;
  if (sq.L == null) return (!bad(1) && !bad(2)) ? {N:1} : {N:null, why:"osc"};
  var d = Math.abs(u - sq.L), r = eps - d, M, edge = false;
  if (r < -tol) return {N:null, why:"far", d:d};
  if (r <= tol){ M = MB_CAP; edge = true; } else M = Math.min(MB_CAP, sq.inv(r));
  /* au-delà de M, |uₙ − u| ≤ |uₙ − ℓ| + |ℓ − u| ≤ majorant + d ≤ ε : on ne cherche le dernier terme hors bande qu'avant M */
  for (n = M; n >= 1; n--) if (bad(n)) break;
  if (edge && n > MB_CAP / 2) return {N:null, why:"edge", d:d};
  return {N:n + 1, d:d};
}
function mbFirstBad(sq, u, eps, from, to){ for (var n = from; n <= to; n++) if (Math.abs(sq.f(n) - u) > eps + 1e-9) return n; return null; }

/* <v8 ma-suite-bande-epsilon> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la définition en grand, trois couleurs (terme bleu, marge ε orange, rang N vert) ; on resserre ε, N recule */
var M = D.M, H = 620;
SFA.sim({
  id:"ma-suite-bande-epsilon", ch:"c13", titre:"Converger : la bande ε et le rang N", tag:"Définition ε-N",
  resume:"On impose une marge ε autour de la limite : à partir d'un rang N, tous les termes y restent. Resserre ε et regarde N reculer.",
  but:"Attrape le bord orange de la bande pour changer ε, ou la ligne noire pour tester une autre limite u. La ligne verte marque le plus petit rang N à partir duquel tous les termes restent dans la bande : plus la bande est fine, plus N est grand. Tu peux aussi placer N toi-même.",
  aRetenir:"uₙ → u signifie : ∀ε > 0, ∃N, ∀n ≥ N : |uₙ − u| ≤ ε. La tolérance ε est imposée, le rang N se choisit ensuite et dépend de ε. Ce qui se passe avant N ne compte pas. La limite est unique : un autre candidat finit toujours par sortir d'une bande assez fine.",
  piege:"Trouver un N pour un ε ne prouve rien : il en faut un pour chaque ε > 0. Une suite bornée comme (−1)ⁿ tient dans une bande large (ε ≥ 1) mais dans aucune bande plus fine : elle ne converge pas.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T2 = 3.2, T3 = 7, T4 = 11.1, T5 = 12.6, T6 = 15.9, T6b = 17.1, T7 = 20.4, T0 = 0, G = {}, drag = null, res = {}, auto = 0;
    var z = {key:"inv", e:0.15, u:1, nv:24, zy:1, Nu:4, app:9};
    var sel = k.select("Suite étudiée", Object.keys(SQ1).map(function(q){ return [q, SQ1[q].nom]; }), "inv", function(){ var q = SQ1[sel.value]; stop(); z.key = sel.value; su.el.min = q.lo + 0.1; su.el.max = q.hi - 0.1; z.u = q.L == null ? 0 : q.L; su.set(z.u); se.el.max = q.L == null ? 1.2 : 0.6; z.e = Math.min(0.15, z.e < 0.02 ? 0.15 : z.e); se.set(z.e); z.app = 0; });
    var se = k.slider("Marge ε (demi-largeur de la bande)", 0.01, 0.6, 0.005, 0.15, "", function(v){ stop(); z.e = v; });
    var su = k.slider("Limite testée u", SQ1.inv.lo + 0.1, SQ1.inv.hi - 0.1, 0.01, 1, "", function(v){ stop(); z.u = v; });
    var td = k.toggle("Je place le rang N moi-même", false, function(v){ stop(); if (v) z.Nu = 2; });
    k.button("Resserrer ε", function(){ stop(); auto = 1; }, true);
    k.button("u = vraie limite", function(){ stop(); var q = SQ1[z.key]; z.u = q.L == null ? 0 : q.L; su.set(z.u); });
    var demo = D.demo(k, function(){ td.set(false); auto = 0; if (z.key !== "inv"){ z.key = "inv"; sel.set("inv"); su.el.min = SQ1.inv.lo + 0.1; su.el.max = SQ1.inv.hi - 0.1; se.el.max = 0.6; } drive(0); });
    var ro = k.readouts(["Marge ε", "Limite testée u", "Rang N (le plus petit)", "Écart au rang N", "N par la majoration"]), nt = D.note(k), roL = ro.el.querySelectorAll("small");
    function stop(){ if (demo.on){ z.e = Math.round(z.e * 200) / 200; se.set(z.e); su.set(z.u); z.app = 9; } demo.stop(); auto = 0; }
    function N0(){ var q = z.key + "|" + z.e + "|" + z.u; if (res.q !== q) res = {q:q, r:mbFindN(SQ1[z.key], z.u, z.e)}; return res.r; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = L[i - 1][1] * Math.pow(L[i][1] / L[i - 1][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function zoomY(e){ return Math.min(1, Math.sqrt(e / 0.15)); }
    function drive(t){ z.u = 1; z.app = 9; z.e = va(t, [[T2, 0.15], [T4, 0.15], [T5, 0.05], [T6, 0.05], [T6b, 0.02]]); z.nv = va(t, [[T4, 24], [T5, 31], [T6, 31], [T6b, 74]]); z.zy = zoomY(z.e); se.set(z.e); su.set(1); }
    /* étapes de la démo : bo bande ouverte, fx réponse affichée (valeurs stables) */
    function etape(t){ return {bo:D.ease(D.u(t, T2, T2 + 1)), ok:t >= T3 && t < T4 || t >= T5 && t < T6 || t >= T6b, e:t > 4.1 && t < T4 || t >= T5 && t < T6 || t >= T6b}; }
    var TI = [[0, "Que veut dire « converger » ?"], [T2, [["On impose une marge : "], ["0,15", "OR"]]], [T3, [["Dès "], ["le 7e", "VE"], [", tous sont dedans"]], ["le 6e est encore dehors : son écart vaut 0,167", "le 6e est encore dehors"]],
      [T4, "On resserre la marge"], [T5, [["Marge 0,05", "OR"], [" : "], ["dedans dès le 20e", "VE"]]], [T6, [["Marge 0,02", "OR"], [" : "], ["dedans dès le 50e", "VE"]], "", T6b - T6],
      [T7, [["Converger : "], ["finir par rester dedans", "RO"]], "même dans une marge minuscule"]];
    /* titre en deux temps : la marge dès que la bande bouge, le rang (dernier morceau) quand la bande est en place */
    function titre(ctx, W, P, a, b){ var s = W < 420 ? 25 : 29, x = 20; function tw(){ return P.reduce(function(z, p){ return z + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5; P.forEach(function(p, i){ ctx.save(); ctx.globalAlpha *= i === P.length - 1 ? Math.min(a, b) : a; x += M.T(ctx, p[0], x, 34, {s:s, st:"b", c:p[1]}); ctx.restore(); }); }
    /* ---- gestes ---- */
    function vise(p){ var A = G.A; if (!A || p.x < A.L - 30 || p.x > A.R + 30 || p.y < A.T - 20 || p.y > A.B + 24) return null; if (td.value && !demo.on && Math.abs(p.x - G.xN) < 15) return "N"; var dU = Math.abs(p.y - A.Y(z.u)), dE = Math.min(Math.abs(p.y - A.Y(z.u + z.e)), Math.abs(p.y - A.Y(z.u - z.e))), m = Math.min(dU, dE); if (Math.hypot(p.x - G.hu[0], p.y - G.hu[1]) < 18) return "u"; if (Math.hypot(p.x - G.he[0], p.y - G.he[1]) < 20) return "e"; return m > 12 ? null : dE <= dU ? "e" : "u"; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h; if (!A) return; if (type === "move"){ h = vise(p); c.cv.style.cursor = h === "N" ? "ew-resize" : h ? "ns-resize" : "default"; return; }
      if (type === "down"){ drag = vise(p); if (drag) stop(); } if (type === "drag" && drag){ var v = A.iy(p.y); if (drag === "e"){ z.e = D.clamp(Math.round(Math.abs(v - z.u) * 200) / 200, 0.01, +se.el.max); se.set(z.e); } else if (drag === "u"){ z.u = D.clamp(Math.round(v * 100) / 100, +su.el.min, +su.el.max); su.set(z.u); } else z.Nu = D.clamp(Math.round(A.ix(p.x) + 0.5), 1, Math.floor(z.nv)); } if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), q = SQ1[z.key], E = on ? etape(t) : {bo:1, ok:true, e:true}, u = z.u, e = z.e, r = N0(), N = r.N, moi = td.value && !on, Nv = moi ? z.Nu : N, d = q.L == null ? 0 : Math.abs(u - q.L), i, f4 = function(v, n){ return mbFx(v, n == null ? 3 : n); };
      M.page(ctx, W, H);
      if (on && h[3]) titre(ctx, W, h[1], D.u(t, h[0], h[0] + 0.25), D.u(t, h[0] + h[3], h[0] + h[3] + 0.25)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (moi){ var bon = N && z.Nu >= N, fb = bon ? null : mbFirstBad(q, u, e, z.Nu, N ? N - 1 : z.Nu + 400); M.head(ctx, W, [["*N* = " + z.Nu, "VE"], [bon ? " convient" : " ne convient pas"]], bon ? "le plus petit rang qui convient est " + N : fb ? "*u*_{" + fb + "} est encore dehors" : "des termes restent dehors, aussi loin qu'on aille"); }
      else if (q.L == null) M.head(ctx, W, N ? [["*ε* = " + f4(e), "OR"], [" : ça tient…"]] : [["(−1)^{*n*} : "], ["aucun *N*", "RO"]], N ? ["… mais plus dès que *ε* < 1 : la suite ne converge pas", "… mais plus dès que *ε* < 1"] : ["la bande ne peut pas contenir à la fois 1 et −1", "jamais 1 et −1 à la fois"]);
      else if (!N) M.head(ctx, W, [["*u* = " + f4(u, 2) + " : "], ["aucun *N*", "RO"]], ["les termes finissent dehors : ce n'est pas la limite", "ce n'est pas la limite"]);
      else if (d > 1e-9) M.head(ctx, W, [["*ε* = " + f4(e), "OR"], [" : ça passe…"]], ["… mais plus aucun *N* dès que *ε* < " + f4(d, 2), "… mais pas pour *ε* < " + f4(d, 2)]);
      else M.head(ctx, W, [["*ε* = " + f4(e), "OR"], [" : "], ["*N* = " + D.fx(N, 0), "VE"]], ["à partir du rang " + D.fx(N, 0) + ", tous les termes sont dans la bande", "ensuite, tous sont dans la bande"]);
      /* la définition, puis les mêmes signes avec leurs nombres */
      M.eq(ctx, [["|*u*_{*n*} − *u*|", "BL"], " ≤ ", ["*ε*", "OR"], "   pour tout  ", ["*n* ≥ *N*", "VE"]], W / 2, 114, {s:mob ? 29 : 33, mx:W - 44});
      var sN = E.ok ? (Nv ? D.fx(Nv, 0) : "?") : "?", sb = mob ? 17 : 19, L2 = [[Math.abs(u) < 1e-9 ? "|*u*_{*n*}|" : "|*u*_{*n*} " + (u < 0 ? "+ " : "− ") + f4(Math.abs(u), 2) + "|", "BL"], " ≤ ", [E.e ? f4(e) : "…", "OR"], "   pour tout  ", ["*n* ≥ " + sN, E.ok && !Nv ? "RO" : "VE"]]; if (!on || t > 3.3){ ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 3.3, 3.7); M.eq(ctx, L2, W / 2, 152, {s:sb, mx:W - 40}); ctx.restore(); }
      /* axes ; la fenêtre se resserre avec la bande, mais moins vite qu'elle */
      var zy = z.zy, lo = u - (u - q.lo) * zy, hi = u + (q.hi - u) * zy; if (zy > 0.999){ lo = q.lo; hi = q.hi; }
      var st = D.nice((hi - lo) / 5), yt = [], v, nm = Math.floor(z.nv + 0.5), sx = z.nv <= 31 ? 5 : z.nv <= 75 ? 10 : 20, xt = []; for (v = Math.ceil(lo / st) * st; v <= hi; v += st) yt.push([v - lo, Math.abs(v - lo) < st * 0.12 ? null : D.nz(v, 3)]); for (v = sx; v <= nm; v += sx) if (v < z.nv * 0.955) xt.push([v, String(v)]);
      var A = G.A = M.axes(ctx, {L:54, R:W - 42, T:196, B:H - 76, x0:0, x1:z.nv + 0.7, y0:0, y1:hi - lo, xt:xt, yt:yt, nx:"*n*", nxb:true}), X = A.X, Y = function(v){ return AY(v - lo); }, AY = A.Y, AI = A.iy; A.Y = Y; A.iy = function(p){ return AI(p) + lo; }; M.T(ctx, "*u*_{*n*}", A.L - 9, A.T - 11, {s:17, a:"right"}); var pas = X(1) - X(0), R = D.clamp(pas * 0.34, 1.9, 6);
      ctx.save(); ctx.beginPath(); ctx.rect(A.L - 1, A.T - 4, A.R - A.L + 12, A.B - A.T + 4); ctx.clip();
      /* rang N : zone verte, qui avance depuis la droite dans la démo */
      var xN = Nv ? X(Nv - 0.5) : null; if (on && xN != null && t > 5.4 && t < 7.2) xN = D.lerp(A.R + 10, xN, D.ease(D.u(t, 5.4, 6.9))); if (on && t <= 5.4) xN = null; G.xN = xN; if (xN != null && xN < A.R) M.zone(ctx, function(x){ x.rect(xN, A.T - 4, A.R + 10 - xN, A.B - A.T + 4); }, "VE", 0.07);
      /* bande */
      var eb = e * E.bo, yT = Y(u + eb), yB = Y(u - eb); if (E.bo > 0){ M.zone(ctx, function(x){ x.rect(A.L, yT, A.R + 8 - A.L, yB - yT); }, "OR", 0.17); M.line(ctx, [[A.L, yT], [A.R + 8, yT]], "OR", 1.8); M.line(ctx, [[A.L, yB], [A.R + 8, yB]], "OR", 1.8); }
      M.line(ctx, [[A.L, Y(u)], [A.R + 8, Y(u)]], "EN", 1.5); if (q.L != null && d > 1e-9) M.line(ctx, [[A.L, Y(q.L)], [A.R + 8, Y(q.L)]], "GR", 1.3, [5, 4]);
      if (xN != null) M.line(ctx, [[xN, A.T - 4], [xN, A.B]], "VE", 2, [6, 4]);
      /* termes : bleus dedans, cerclés de rouge dehors */
      var tri = !on || t > 4.3; for (i = 1; i <= nm + 1; i++){ var val = q.f(i), x = X(i), y = Y(val), ap = z.app >= 9 ? 1 : D.u(z.app * 30, i, i + 3); if (ap <= 0 || x > A.R + 8) continue; y = A.T - 10 + (y - A.T + 10) * ap * ap; if (tri && Math.abs(val - u) > e + 1e-9){ M.cercle(ctx, x, y, R, "RO", Math.max(1.4, R * 0.36), true); } else M.pt(ctx, x, y, "BL", R); }
      /* écart au dernier terme dehors, et au terme suivi pendant la question */
      var ni = on && t < 3.3 ? 1 + Math.floor(D.u(t, 0, 3.2) * 22.9) : on && t > T3 + 0.1 && t < T4 ? N - 1 : 0; if (ni){ var xi = X(ni); M.line(ctx, [[xi, Y(u)], [xi, Y(q.f(ni)) + (t < 3.3 ? R : R + 1)]], t < 3.3 ? "BL" : "RO", 2.4); if (t < 3.3) M.cercle(ctx, xi, Y(q.f(ni)), R + 4, "BL", 1.6); }
      ctx.restore();
      if (ni && t < 3.3) M.T(ctx, "écart à 1 : " + D.fx(1 / ni, 2), W - 38, A.T + 16, {s:18, c:"BL", a:"right"});
      /* noms */
      M.T(ctx, "*u*", A.R + 13, Y(u), {s:18, a:"left"}); var lg = yB - yT; if (E.bo > 0.9){ var haut = yT - 12 > A.T - 6, bas = yB + 13 < A.B - 4; if (haut) M.T(ctx, "*u* + *ε*", A.R + 8, yT - 12, {s:16, c:"OR", a:"right"}); if (bas) M.T(ctx, "*u* − *ε*", A.R + 8, yB + 13, {s:16, c:"OR", a:"right"}); }
      if (E.ok && xN != null && xN < A.R - 4){ var tN = "*N* = " + D.fx(Nv, 0), wN = M.w(ctx, tN, 20); M.T(ctx, tN, xN + 9 + wN > W - 14 ? xN - 9 - wN : xN + 9, A.T + 12, {s:20, c:"VE"}); } else if (E.ok && Nv && xN >= A.R - 4) M.T(ctx, "*N* = " + D.fx(Nv, 0) + " : plus loin →", W - 20, A.T + 12, {s:18, c:"VE", a:"right"});
      /* loupe sur le passage : le dernier terme dehors, le premier dedans */
      var rl = mob ? 50 : 60, lx = Math.min(A.R - rl - 2, Math.max(A.L + rl + (mob ? 60 : 90), xN == null ? 0 : (on ? A.L + (A.R - A.L) * 0.66 : Math.min(A.R - rl - 2, xN + rl + 26)))), ly = A.T + 46 + rl, vu = E.ok && Nv && Nv === N && N > 1 && xN != null && X(N) < A.R && yT - 26 > ly + rl && (!on || t > 7.3); if (on) lx = A.R - rl - 4;
      if (vu){ var px = X(N - 0.5), py = Y((q.f(N) + q.f(N - 1)) / 2), g = D.u(t, 7.3, 7.9), hy = Math.max(Math.abs(q.f(N - 1) - q.f(N)) * 1.5, e * 0.05), cv = (q.f(N) + q.f(N - 1)) / 2, lX = function(n){ return lx + (n - N + 0.5) / 1.62 * rl; }, lY = function(v){ return ly - (v - cv) / hy * rl; }; ctx.save(); if (on && t < 8) ctx.globalAlpha *= g;
        var dl = Math.hypot(lx - px, ly - py), rp = D.clamp(pas * 1.5, 9, 15); M.line(ctx, [[px + (lx - px) / dl * rp, py + (ly - py) / dl * rp], [lx - (lx - px) / dl * rl, ly - (ly - py) / dl * rl]], "GR", 1.3); M.cercle(ctx, px, py, rp, "GR", 1.5); M.cercle(ctx, lx, ly, rl, "GR", 1.6, true);
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rl - 1, 0, 6.2832); ctx.clip(); var b0 = D.clamp(lY(u + e), ly - rl - 9, ly + rl + 9), b1 = D.clamp(lY(u - e), ly - rl - 9, ly + rl + 9); M.zone(ctx, function(x){ x.rect(lx - rl, b0, 2 * rl, b1 - b0); }, "OR", 0.17); [b0, b1].forEach(function(b){ M.line(ctx, [[lx - rl, b], [lx + rl, b]], "OR", 2); }); if (Math.abs(lY(u) - ly) < rl) M.line(ctx, [[lx - rl, lY(u)], [lx + rl, lY(u)]], "EN", 1.5); M.line(ctx, [[lX(N - 0.5), ly - rl], [lX(N - 0.5), ly + rl]], "VE", 1.6, [5, 4]);
        for (i = N - 1; i <= N + 1; i++){ if (Math.abs(q.f(i) - u) > e + 1e-9) M.cercle(ctx, lX(i), lY(q.f(i)), 6, "RO", 2.2, true); else M.pt(ctx, lX(i), lY(q.f(i)), "BL", 6); }
        ctx.restore(); var s1 = lY(q.f(N - 1)) < ly ? 1 : -1; M.T(ctx, "*u*_{" + (N - 1) + "}", lX(N - 1) + 1, lY(q.f(N - 1)) - 18 * s1, {s:16, c:"RO", a:"center"}); M.T(ctx, "*u*_{" + N + "}", lX(N) + 1, lY(q.f(N)) + 18 * s1, {s:16, c:"BL", a:"center"}); ctx.restore(); }
      /* poignées */
      G.hu = [A.L, Y(u)]; G.he = [A.L + (A.R - A.L) * 0.62, Y(u + e) > A.T ? Y(u + e) : Y(u - e)]; if (!on){ M.poi(ctx, G.hu[0], G.hu[1], "EN", 6.5); M.poi(ctx, G.he[0], G.he[1], "OR", 7.5, T0); if (moi && xN < A.R + 8) M.poi(ctx, xN, A.B, "VE", 7.5, T0); }
      M.leg(ctx, W, H - 24, [["*u*_{*n*} : terme", "BL"], ["*ε* : marge imposée", "OR"], ["*N* : rang", "VE"]], mob ? 15 : 16.5); V.end();
      /* cases et note */
      roL[2].textContent = moi ? "Ton rang N" : "Rang N (le plus petit)"; roL[3].textContent = Nv ? "Écart |u" + mbSub(Nv) + " − u|" : "Écart au rang N";
      var mq = on && !E.ok; ro.set(0, on && !E.e ? "…" : f4(e)); ro.set(1, f4(u, 2)); ro.set(2, mq ? "?" : Nv ? D.fx(Nv, 0) : "aucun"); ro.set(3, mq ? "?" : Nv ? f4(Math.abs(q.f(Nv) - u), 4) : "—"); ro.set(4, mq ? "?" : moi ? "—" : q.L != null && d < 1e-9 ? q.maj + " = " + D.fx(q.inv(e), 0) : "—"); if (mq) roL[3].textContent = "Écart au rang N";
      var tx, kd = "ok"; if (mq){ tx = "uₙ = 1 + 1/n. On impose d'abord la marge ε, puis on cherche le rang N à partir duquel aucun terme ne sort de la bande."; kd = ""; }
      else if (moi){ if (N && z.Nu >= N) tx = "À partir du rang " + z.Nu + ", tous les termes restent dans la bande. Le plus petit rang qui convient est " + N + " ; tout rang plus grand convient aussi."; else { kd = "warn"; tx = fb ? "u" + mbSub(fb) + " = " + f4(q.f(fb), 4) + " est à " + f4(Math.abs(q.f(fb) - u), 4) + " de u, plus que ε = " + f4(e) + ". Recule N vers la droite." : "Aucun rang ne convient pour cette bande."; if (!N) tx += " Ici, aucun N ne peut marcher : il y a toujours des termes dehors plus loin."; } }
      else if (q.L == null){ kd = N ? "warn" : "bad"; tx = N ? "Avec ε = " + f4(e) + ", la bande contient à la fois 1 et −1 : ce ε-là passe. Mais la définition exige tous les ε : dès que ε < 1, c'est impossible." : "Les termes valent 1 aux rangs pairs et −1 aux rangs impairs. Avec ε < 1, aucune limite u ne garde les deux valeurs dans la bande : (−1)ⁿ est bornée mais ne converge pas."; if (!N && e >= 1) tx = "Pour garder 1 et −1 dans la bande, il faut |1 − u| ≤ ε et |−1 − u| ≤ ε : rapproche u de 0. Et dès que ε < 1, plus aucun u ne convient."; }
      else if (!N){ kd = "bad"; tx = "u = " + f4(u, 2) + " est à " + f4(d, 2) + " de la vraie limite 1, " + (Math.abs(d - e) < 1e-9 ? "et les termes restent du mauvais côté" : "plus que ε") + " : des termes sortent de la bande aussi loin qu'on aille. Aucun N ne convient, u n'est pas la limite (elle est unique)."; }
      else if (d > 1e-9){ kd = "warn"; tx = "Pour ε = " + f4(e) + ", u = " + f4(u, 2) + " passe le test avec N = " + N + ", mais la définition demande tous les ε : avec ε < " + f4(d, 2) + ", plus aucun N ne convient. Seule la vraie limite résiste à toutes les bandes."; }
      else tx = "Avec ε = " + f4(e) + ", tous les termes à partir du rang N = " + D.fx(N, 0) + " sont dans [u − ε ; u + ε]. " + (q.exact ? "Ici N = " + q.maj + "." : "La majoration |sin n|/√n ≤ 1/√n donne N = " + D.fx(q.inv(e), 0) + " : un rang valable, pas forcément le plus petit.") + " Resserre ε : N grandit.";
      nt(tx, kd); }
    k.draw(render); drive(0);
    k.loop(function(){ var dt = tick(), g; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { if (z.app < 9) z.app += dt * (1 + z.nv / 40); if (z.app > 5) z.app = 9; if (auto){ z.e = Math.max(0.01, z.e * Math.exp(-0.5 * dt)); if (z.e <= 0.0101) auto = 0; se.set(z.e); if (!auto) z.e = 0.01; } var q = SQ1[z.key], r = N0(), n = td.value ? Math.max(z.Nu + 8, (r.N || 0) * 1.3) : r.N ? r.N * 1.35 + 4 : 30; g = D.clamp(n, 24, 138); if (drag !== "N") z.nv += (g - z.nv) * Math.min(1, dt * 3); var zz = q.L != null && Math.abs(z.u - q.L) < 1e-9 ? zoomY(z.e) : 1; if (!drag) z.zy += (zz - z.zy) * Math.min(1, dt * 3); if (Math.abs(zz - z.zy) < 0.002) z.zy = zz; }
      render(); }).play();
  }
});
})();
/* </v8 ma-suite-bande-epsilon> */

/* ======================================================================================
   2. Le théorème de l'étau (des gendarmes)
   ====================================================================================== */
var ET2 = {
  sinn:{nom:"−1/n ≤ sin(n)/n ≤ 1/n", v:function(n){ return -1 / n; }, u:function(n){ return Math.sin(n) / n; }, w:function(n){ return 1 / n; }, L:0, nMax:40, lo:-1.1, hi:1.1},
  asym:{nom:"1 − 1/n ≤ 1 − (1 + cos n)/(2n) ≤ 1 + 1/n²", v:function(n){ return 1 - 1 / n; }, u:function(n){ return 1 - (1 + Math.cos(n)) / (2 * n); }, w:function(n){ return 1 + 1 / (n * n); }, L:1, nMax:40, lo:-0.1, hi:2.1},
  rac:{nom:"1 − 1/√n ≤ 1 + sin(3n)/√n ≤ 1 + 1/√n", v:function(n){ return 1 - 1 / Math.sqrt(n); }, u:function(n){ return 1 + Math.sin(3 * n) / Math.sqrt(n); }, w:function(n){ return 1 + 1 / Math.sqrt(n); }, L:1, nMax:60, lo:-0.1, hi:2.1},
  casse:{nom:"−1/n ≤ (1 + sin n)/2 ≤ 1 + 1/n (un gendarme part ailleurs)", v:function(n){ return -1 / n; }, u:function(n){ return (1 + Math.sin(n)) / 2; }, w:function(n){ return 1 + 1 / n; }, L:null, Lv:0, Lw:1, nMax:40, lo:-1.1, hi:2.1}
};
var EF2 = {
  x2:{nom:"−x² ≤ x²·sin(1/x) ≤ x², quand x → 0", v:function(x){ return -x * x; }, u:function(x){ return x * x * Math.sin(1 / x); }, w:function(x){ return x * x; }, L:0, x0:1, lo:-1.1, hi:1.1, delta:function(e){ return Math.sqrt(e); }, ds:"√ε"},
  sinc:{nom:"cos x ≤ sin(x)/x ≤ 1, quand x → 0", v:function(x){ return Math.cos(x); }, u:function(x){ return Math.sin(x) / x; }, w:function(){ return 1; }, L:1, x0:2, lo:-0.6, hi:1.3, delta:function(e){ return Math.acos(1 - e); }, ds:"arccos(1 − ε)"},
  casse:{nom:"−1 ≤ sin(1/x) ≤ 1, quand x → 0 (l'étau ne se ferme pas)", v:function(){ return -1; }, u:function(x){ return Math.sin(1 / x); }, w:function(){ return 1; }, L:null, Lv:-1, Lw:1, x0:1, lo:-1.25, hi:1.25}
};
/* rang à partir duquel g(n) reste dans [ℓ − ε ; ℓ + ε] (dernier rang hors bande + 1, cherché jusqu'à 100 000) */
function mbRank(g, L, eps){ for (var n = 100000; n >= 1; n--) if (Math.abs(g(n) - L) > eps + 1e-9) return n + 1; return 1; }
function mbTree(ctx, P, a, b, s){
  var f = P(a, b, 0), t = P(a, b, 1.1 * s), hp = f.y - t.y, rr = 0.55 * s * f.k;
  ctx.fillStyle = "rgba(15,27,45,.16)"; ctx.beginPath(); ctx.ellipse(f.x + rr * 0.3, f.y, rr * 1.1, rr * 0.4, 0, 0, TAU); ctx.fill();
  if (hp > 6){ ctx.strokeStyle = "#6b4423"; ctx.lineWidth = Math.max(2, rr * 0.28); ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(t.x, t.y); ctx.stroke(); }
  var cx = t.x, cy = hp > 6 ? t.y : f.y, g = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.1, cx, cy, rr);
  g.addColorStop(0, "#7cc576"); g.addColorStop(1, "#2f6b33"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, TAU); ctx.fill();
}
SFA.sim({
  id:"ma-etau-gendarmes", ch:"c13", titre:"Le théorème de l'étau (des gendarmes)", tag:"Théorème de l'étau",
  resume:"Deux gendarmes vₙ et wₙ encadrent un suspect uₙ sur une route : s'ils arrivent à la même borne ℓ, le suspect y est conduit.",
  but:"Sur la route, la position de chaque marcheur en travers de la route est la valeur de sa suite, et le rang n avance avec ses pas : les traces dessinent les trois suites. Fais tourner la route à la souris, ou passe en vue de dessus : c'est le graphe. Règle ε : le drapeau marque le rang N à partir duquel les deux gendarmes sont dans la bande ℓ ± ε, et le suspect avec eux. Choisis « un gendarme part ailleurs » pour voir ce qui casse, ou l'onglet Fonctions.",
  aRetenir:"Si vₙ ≤ uₙ ≤ wₙ pour tout n ≥ N₀, et si vₙ → ℓ et wₙ → ℓ, alors uₙ → ℓ. Preuve : pour ε > 0, vₙ est dans la bande ℓ ± ε dès le rang N₁, wₙ dès le rang N₂ ; on prend N = max(N₀ ; N₁ ; N₂) ; pour n ≥ N, ℓ − ε ≤ vₙ ≤ uₙ ≤ wₙ ≤ ℓ + ε. Même énoncé pour les fonctions : g(x) ≤ f(x) ≤ h(x) près de a, g et h → ℓ, alors f(x) → ℓ.",
  piege:"Vérifie que les deux gendarmes ont la même limite : si l'un tend vers 0 et l'autre vers 1, le théorème ne dit rien. Vérifie aussi l'encadrement vₙ ≤ uₙ ≤ wₙ. Tu n'as pas à calculer uₙ : le théorème te dit à la fois que la limite existe et qu'elle vaut ℓ.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:0.66}); mbRatio(c, 0.66, 0.95);
    var st = {t:0, hold:0, az:0.24, el:1.0, taz:0.24, tel:1.0, paused:false, drag:null, cache:"", NN:null};
    var mode = k.seg("Objet", [["s", "Suites"], ["f", "Fonctions"]], "s", function(){ showSel(); restart(); });
    var ss = k.select("Encadrement", Object.keys(ET2).map(function(key){ return [key, ET2[key].nom]; }), "sinn", function(){ restart(); });
    var sf = k.select("Encadrement (fonctions)", Object.keys(EF2).map(function(key){ return [key, EF2[key].nom]; }), "x2", function(){ restart(); });
    var se = k.slider("Tolérance ε (bande autour de ℓ)", 0.02, 0.5, 0.01, 0.2, "");
    var sv = k.slider("Vitesse de marche", 0.5, 6, 0.5, 2, " rangs/s");
    var vue = k.seg("Vue", [["3d", "Route en 3D"], ["top", "Vue de dessus (graphe)"]], "3d", function(v){ if (v === "top"){ st.taz = 0; st.tel = Math.PI / 2; } else { st.taz = 0.24; st.tel = 1.0; } });
    var lp = k.loop(function(dt){ step(dt); k.redraw(); });
    k.button("↺ Recommencer la marche", function(){ restart(); st.paused = false; bp.textContent = "⏸ Pause"; }, true);
    var bp = k.button("⏸ Pause", function(){ st.paused = !st.paused; bp.textContent = st.paused ? "▶ Reprendre" : "⏸ Pause"; });
    var ro = k.readouts(["Rang n", "vₙ (gendarme du bas)", "uₙ (suspect)", "wₙ (gendarme du haut)", "Écart wₙ − vₙ", "Rang N pour ε"]);
    var roLab = ro.el.querySelectorAll("small"), nt = k.note("", "ok");
    function showSel(){ mbHide(ss)(mode.value === "s"); mbHide(sf)(mode.value === "f"); }
    showSel();
    function restart(){ st.t = 0; st.hold = 0; }
    function cur(){ return mode.value === "s" ? ET2[ss.value] : EF2[sf.value]; }
    function step(dt){
      st.az += (st.taz - st.az) * Math.min(1, dt * 4); st.el += (st.tel - st.el) * Math.min(1, dt * 4);
      if (st.paused) return;
      var E = cur(), dur = mode.value === "s" ? (E.nMax - 1) / sv.value : 6 / (sv.value / 2);
      if (st.t < dur) st.t = Math.min(dur, st.t + dt); else { st.hold += dt; if (st.hold > 2.2) restart(); }
    }
    /* N (suites) ou δ (fonctions) pour ε, avec cache */
    function ranks(){
      var E = cur(), key = mode.value + ss.value + sf.value + se.value;
      if (key === st.cache) return st.NN;
      st.cache = key; var e = se.value;
      if (E.L == null) st.NN = null;
      else if (mode.value === "s"){ var a = mbRank(E.v, E.L, e), b = mbRank(E.w, E.L, e), cu = mbRank(E.u, E.L, e); st.NN = {N1:a, N2:b, N:Math.max(a, b), Nu:cu}; }
      else { var d = E.delta(e); st.NN = {delta:d}; }
      return st.NN;
    }
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, pp){
      if (t === "down"){ st.drag = pp; c.cv.style.cursor = "grabbing"; }
      else if (t === "drag" && st.drag){ st.taz = st.az = st.az + (pp.x - st.drag.x) * 0.008; st.tel = st.el = Math.max(0.5, Math.min(Math.PI / 2, st.el + (pp.y - st.drag.y) * 0.008)); st.drag = pp; vue.set(Math.abs(st.el - Math.PI / 2) < 0.02 && Math.abs(st.az) < 0.02 ? "top" : "3d"); k.redraw(); }
      else if (t === "up"){ st.drag = null; c.cv.style.cursor = "grab"; }
    });
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, E = cur(), isS = mode.value === "s", eps = se.value, NN = ranks();
      var Lr = 12, Wr = 3.4, mid = (E.lo + E.hi) / 2, kb = 2 * Wr / (E.hi - E.lo), Dc = 24, hum = 1.8, zf = hum * 1.18 / Math.max(0.25, Math.cos(st.el));
      var B = function(v){ return (v - mid) * kb; };
      var nMax = isS ? E.nMax : 0, A = isS ? function(n){ return (n - 1) / (nMax - 1) * Lr; } : function(x){ return (1 - x / E.x0) * Lr; };
      var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se2 = Math.sin(st.el);
      function raw(a, b, z){ var x = a - Lr / 2, X = x * ca - b * sa, Yd = x * sa + b * ca, d = Yd * ce - z * se2, kp = Dc / (Dc + d); return {x:X * kp, y:-(z * ce + Yd * se2) * kp, k:kp, d:d}; }
      /* cadrage automatique : la route, les marcheurs et la porte tiennent toujours dans le cadre */
      var pts = [[-1.1, -Wr - 0.75, 0], [Lr + 1.2, -Wr - 0.75, 0], [-1.1, Wr + 0.5, 0], [Lr + 1.2, Wr + 0.5, 0], [0, -Wr, 0.6], [0, Wr * 0.5, zf], [Lr, Wr * 0.5, zf], [Lr + 0.75, Wr * 0.3, 2.4], [0, Wr + 0.25, 1.75], [Lr, Wr + 0.25, 1.75]], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      pts.forEach(function(q){ var r = raw(q[0], q[1], q[2]); x0 = Math.min(x0, r.x); x1 = Math.max(x1, r.x); y0 = Math.min(y0, r.y); y1 = Math.max(y1, r.y); });
      var top = 36, bot = 6, Sc = Math.min((W - 16) / (x1 - x0), (H - top - bot) / (y1 - y0)), ox = W / 2 - (x0 + x1) / 2 * Sc, oy = top + (H - top - bot) / 2 - (y0 + y1) / 2 * Sc;
      function P(a, b, z){ var r = raw(a, b, z); return {x:ox + r.x * Sc, y:oy + r.y * Sc, k:r.k * Sc, d:r.d}; }
      c.clear();
      /* décor : pré tondu, brume d'horizon */
      var gg = ctx.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, "#a9d18e"); gg.addColorStop(1, "#6fae5a"); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = 0.07; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 14; for (var q = -1; q < 12; q++){ var s0 = P(q * 1.2, Wr + 3, 0), s1 = P(q * 1.2, -Wr - 3, 0); ctx.beginPath(); ctx.moveTo(s0.x, s0.y); ctx.lineTo(s1.x, s1.y); ctx.stroke(); } ctx.restore();
      var hz = ctx.createLinearGradient(0, 0, 0, H * 0.35); hz.addColorStop(0, "rgba(226,240,252," + (0.85 * ce).toFixed(3) + ")"); hz.addColorStop(1, "rgba(226,240,252,0)"); ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H * 0.35);
      /* route */
      var c0 = P(-0.4, -Wr, 0), c1 = P(Lr + 0.4, -Wr, 0), c2 = P(Lr + 0.4, Wr, 0), c3 = P(-0.4, Wr, 0);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(c0.x, c0.y); ctx.lineTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y); ctx.closePath();
      var ga = ctx.createLinearGradient(c0.x, c0.y, c2.x, c2.y); ga.addColorStop(0, "#5b6474"); ga.addColorStop(1, "#4a5262"); ctx.fillStyle = ga; ctx.fill(); ctx.restore();
      var ln = function(a0, b0, a1, b1, col, w, dash){ var p0 = P(a0, b0, 0), p1 = P(a1, b1, 0); D.line(c, p0.x, p0.y, p1.x, p1.y, col, w, dash); };
      ln(-0.4, -Wr, Lr + 0.4, -Wr, "#f8fafc", 2.2); ln(-0.4, Wr, Lr + 0.4, Wr, "#f8fafc", 2.2);
      /* graduations en travers (valeurs) */
      var stp = mbNice(E.hi - E.lo, 6), v;
      for (v = Math.ceil(E.lo / stp) * stp; v <= E.hi + 1e-9; v += stp){ ln(-0.4, B(v), Lr + 0.4, B(v), "rgba(255,255,255,.16)", 1); var pl = P(-0.75, B(v), 0); ctx.save(); ctx.font = "800 10.5px " + MBFONT; var gtw = ctx.measureText(F(v, 2)).width; ctx.restore(); D.text(c, F(v, 2), Math.max(pl.x, gtw + 6), pl.y, {size:10.5, color:"#14301a", halo:"rgba(220,240,210,.9)", align:"right"}); }
      /* bande ε autour de ℓ */
      var lim = E.L, aN = null;
      if (lim != null){
        if (isS) aN = NN.N <= nMax ? A(NN.N) - 0.5 * Lr / (nMax - 1) : null; else aN = NN.delta < E.x0 ? A(NN.delta) : 0;
        var quad = function(a0, a1, al){ var q0 = P(a0, B(lim - eps), 0), q1 = P(a1, B(lim - eps), 0), q2 = P(a1, B(lim + eps), 0), q3 = P(a0, B(lim + eps), 0); ctx.fillStyle = "rgba(250,204,21," + al + ")"; ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.lineTo(q3.x, q3.y); ctx.closePath(); ctx.fill(); };
        quad(-0.4, Lr + 0.4, 0.13); if (aN != null) quad(aN, Lr + 0.4, 0.3);
        ln(-0.4, B(lim + eps), Lr + 0.4, B(lim + eps), "rgba(250,204,21,.85)", 1.3, [6, 5]); ln(-0.4, B(lim - eps), Lr + 0.4, B(lim - eps), "rgba(250,204,21,.85)", 1.3, [6, 5]);
        ln(-0.4, B(lim), Lr + 0.4, B(lim), "#fde68a", 1.6, [10, 8]);
      }
      /* bornes de rang */
      if (isS){ var sN = nMax > 45 ? 10 : 5, pa = P(A(nMax - sN), -Wr - 0.5, 0), pb = P(A(nMax), -Wr - 0.5, 0), gap = Math.hypot(pb.x - pa.x, pb.y - pa.y), ml = 1; while (gap * ml < 48 && ml < 8) ml++; sN *= ml; for (var n = sN; n <= nMax; n += sN){ ln(A(n), -Wr, A(n), -Wr + 0.25, "#f8fafc", 2); var pk = P(A(n), -Wr - 0.5, 0); D.text(c, "n = " + n, pk.x, pk.y, {size:10.5, color:"#14301a", halo:"rgba(220,240,210,.9)"}); } }
      else { [1, 0.75, 0.5, 0.25].forEach(function(f){ var xv = E.x0 * f, pk = P(A(xv), -Wr - 0.5, 0); ln(A(xv), -Wr, A(xv), -Wr + 0.25, "#f8fafc", 2); D.text(c, "x = " + F(xv, 2), pk.x, pk.y, {size:10.5, color:"#14301a", halo:"rgba(220,240,210,.9)"}); }); var pz = P(Lr, -Wr - 0.5, 0); D.text(c, "x → 0", pz.x, pz.y, {size:10.5, color:"#14301a", halo:"rgba(220,240,210,.9)"}); }
      /* position courante */
      var dur = isS ? (nMax - 1) / sv.value : 6 / (sv.value / 2), prog = Math.min(1, st.t / dur);
      var nf = isS ? 1 + prog * (nMax - 1) : 0, xf = isS ? 0 : E.x0 * (1 - prog * 0.985), n0 = Math.floor(nf + 1e-9);
      var at = function(g){ if (!isS) return g(xf); var a = g(n0), b = n0 < nMax ? g(n0 + 1) : a, fr = nf - n0, e = fr * fr * (3 - 2 * fr); return a + (b - a) * e; };
      var aCur = isS ? A(nf) : A(xf);
      /* traces : points (suites) ou courbes peintes (fonctions) */
      var foot = function(a, val, col){ var p = P(a, B(val), 0.01), rx = Math.max(2.2, 0.11 * p.k), ry = rx * Math.max(0.3, se2); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(p.x, p.y, rx, ry, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 0.8; ctx.stroke(); };
      if (isS){ for (n = 1; n <= n0; n++){ foot(A(n), E.v(n), "#1e3a8a"); foot(A(n), E.w(n), "#1e3a8a"); foot(A(n), E.u(n), "#ea7a1a"); } }
      else {
        var path = function(g, col, w){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath(); var m = 900, first = true; for (var i = 0; i <= m; i++){ var qq = i / m, sp = 1 - (1 - qq) * (1 - qq), x = E.x0 * (1 - sp * 0.985); if (x < xf - 1e-12) break; var p = P(A(x), B(g(x)), 0.01); if (first){ ctx.moveTo(p.x, p.y); first = false; } else ctx.lineTo(p.x, p.y); } ctx.stroke(); };
        path(E.v, "#1e3a8a", 2.6); path(E.w, "#1e3a8a", 2.6); path(E.u, "#ea7a1a", 2.2);
      }
      /* arbres au loin (côté opposé) */
      var trees = [0.6, 3.4, 6.2, 9.1, 11.8].map(function(a, i){ return {a:a, b:Wr + 1.5 + (i % 2) * 0.45}; });
      /* porte(s) d'arrivée */
      var gate = function(val, lab){ var b = B(val), g0 = P(Lr + 0.75, b - 0.65, 0), g1 = P(Lr + 0.75, b + 0.65, 0), h0 = P(Lr + 0.75, b - 0.65, 2.0), h1 = P(Lr + 0.75, b + 0.65, 2.0), pw = Math.max(3, 0.16 * g0.k);
        ctx.lineCap = "round"; ctx.strokeStyle = "#8b7355"; ctx.lineWidth = pw; ctx.beginPath(); ctx.moveTo(g0.x, g0.y); ctx.lineTo(h0.x, h0.y); ctx.moveTo(g1.x, g1.y); ctx.lineTo(h1.x, h1.y); ctx.stroke();
        ctx.strokeStyle = "#5b4636"; ctx.lineWidth = pw * 1.2; ctx.beginPath(); ctx.moveTo(h0.x, h0.y); ctx.lineTo(h1.x, h1.y); ctx.stroke();
        /* l'étiquette reste dans le cadre (« lim v = −1 » était coupé à droite) */
        var hm = P(Lr + 0.75, b, 2.35), tw = mbTag(c, lab, -999, -999, {size:11, math:true}), hx = Math.max(tw / 2 + 4, Math.min(W - tw / 2 - 4, hm.x)), hy = Math.max(12, Math.min(H - 12, hm.y));
        mbTag(c, lab, hx, hy, {size:11, math:true, color:"#3b2a1a", bg:"rgba(255,251,235,.95)"}); };
      /* marcheurs (triés par profondeur) */
      var vv = at(E.v), uu = at(E.u), ww = at(E.w), ph = st.t * 9 * (st.paused ? 0 : 1), moving = prog < 1 && !st.paused;
      var dirp = P(aCur + 0.3, 0, 0), dir0 = P(aCur, 0, 0), dir = dirp.x >= dir0.x ? 1 : -1;
      var objs = trees.map(function(tr){ return {d:P(tr.a, tr.b, 0).d, f:function(){ mbTree(ctx, P, tr.a, tr.b, 1); }}; });
      if (E.L != null) objs.push({d:P(Lr + 0.75, B(E.L), 0).d, f:function(){ gate(E.L, "ℓ = " + F(E.L, 2)); }});
      else { objs.push({d:P(Lr + 0.75, B(E.Lv), 0).d, f:function(){ gate(E.Lv, "lim v = " + F(E.Lv, 2)); }}); objs.push({d:P(Lr + 0.75, B(E.Lw), 0).d, f:function(){ gate(E.Lw, "lim w = " + F(E.Lw, 2)); }}); }
      var walker = function(val, o, tok){ return {d:P(aCur, B(val), 0).d, f:function(){ var f0 = P(aCur, B(val), 0), hp = hum * f0.k;
        if (st.el < 1.3){ o.walk = moving; o.phase = ph + (o.off || 0); o.dir = dir; mbPerson(ctx, f0.x, f0.y, hp, o); }
        else { mbBall(ctx, f0.x, f0.y, Math.max(6, 0.2 * f0.k), tok); } }}; };
      objs.push(walker(vv, {coat:"#1e3a8a", cap:true, belt:"#d4a72c", pants:"#14213d", off:0}, "#1e3a8a"));
      objs.push(walker(ww, {coat:"#1e3a8a", cap:true, belt:"#d4a72c", pants:"#14213d", off:1.3}, "#1e3a8a"));
      objs.push(walker(uu, {coat:"#f59e0b", stripes:true, pants:"#3f3f46", off:2.6}, "#ea7a1a"));
      /* corde tendue entre les gendarmes */
      var r0 = P(aCur, B(vv), hum * 0.55), r1 = P(aCur, B(ww), hum * 0.55);
      objs.sort(function(p, q){ return q.d - p.d; });
      var drawnRope = false, ropeD = P(aCur, B((vv + ww) / 2), 0).d;
      objs.forEach(function(o){ if (!drawnRope && o.d < ropeD){ ctx.strokeStyle = "#a16207"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(r0.x, r0.y); ctx.quadraticCurveTo((r0.x + r1.x) / 2, (r0.y + r1.y) / 2 + 8, r1.x, r1.y); ctx.stroke(); drawnRope = true; } o.f(); });
      /* drapeau N (ou δ) sur le bas-côté */
      if (aN != null){ var f0 = P(aN, Wr + 0.2, 0), f1 = P(aN, Wr + 0.2, 1.6), fl = isS ? "N = " + NN.N : "δ = " + F(NN.delta, 3);
        ctx.strokeStyle = "#5b4636"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.stroke();
        var fw = mbTag(c, fl, -999, -999, {size:11}), wv = Math.sin(st.t * 5) * 1.5, rt = f1.x + fw < W - 4, fx0 = rt ? f1.x : f1.x - fw;
        ctx.fillStyle = "#ca8a04"; ctx.beginPath(); ctx.moveTo(fx0, f1.y); ctx.lineTo(fx0 + fw, f1.y + wv); ctx.lineTo(fx0 + fw, f1.y + 15 + wv); ctx.lineTo(fx0, f1.y + 15); ctx.closePath(); ctx.fill();
        D.text(c, fl, fx0 + fw / 2, f1.y + 7.5 + wv / 2, {size:11, color:"#fff", weight:800}); }
      /* énoncé en haut */
      var hud = E.L != null ? (isS ? "vₙ ≤ uₙ ≤ wₙ et vₙ, wₙ → " + F(E.L, 2) + "  ⇒  uₙ → " + F(E.L, 2) : "g ≤ f ≤ h et g, h → " + F(E.L, 2) + "  ⇒  f(x) → " + F(E.L, 2)) : (isS ? "vₙ → 0 mais wₙ → 1 : l'étau ne se ferme pas" : "g = −1 et h = 1 : l'étau ne se ferme pas");
      mbTag(c, hud, 8, 18, {size:13.5, math:true, align:"left", maxW:W - 16, color:E.L != null ? "#1e293b" : "#991b1b"});
      /* lectures */
      var labs = isS ? ["Rang n", "vₙ (gendarme du bas)", "uₙ (suspect)", "wₙ (gendarme du haut)", "Écart wₙ − vₙ", "Rang N pour ε"] : ["x", "g(x) (gendarme du bas)", "f(x) (suspect)", "h(x) (gendarme du haut)", "Écart h(x) − g(x)", "δ pour ε"];
      labs.forEach(function(s, i){ roLab[i].textContent = s; });
      if (isS){ var nn = Math.max(1, n0); ro.set(0, String(nn)); ro.set(1, mbFx(E.v(nn), 4)); ro.set(2, mbFx(E.u(nn), 4)); ro.set(3, mbFx(E.w(nn), 4)); ro.set(4, mbFx(E.w(nn) - E.v(nn), 4)); ro.set(5, NN ? "max(" + NN.N1 + " ; " + NN.N2 + ") = " + NN.N : "sans objet"); }
      else { ro.set(0, mbFx(xf, 3)); ro.set(1, mbFx(E.v(xf), 4)); ro.set(2, mbFx(E.u(xf), 4)); ro.set(3, mbFx(E.w(xf), 4)); ro.set(4, mbFx(E.w(xf) - E.v(xf), 4)); ro.set(5, NN ? E.ds + " = " + mbFx(NN.delta, 4) : "sans objet"); }
      /* pas de limite commune : le curseur ε n'a pas d'effet, on le grise */
      var noL = E.L == null, seBox = se.el.parentNode; se.el.disabled = noL; if (seBox) seBox.style.opacity = noL ? "0.45" : "";
      var txt, kind = "ok";
      if (noL){ kind = "bad"; txt = (isS ? "Le gendarme du bas va vers 0, celui du haut vers 1 : l'écart wₙ − vₙ ne tend pas vers 0. Le suspect reste coincé entre eux mais erre entre 0 et 1 sans se fixer : le théorème ne s'applique pas, et ici uₙ n'a pas de limite." : "g = −1 et h = 1 ne se rejoignent pas : sin(1/x) oscille de plus en plus vite entre −1 et 1 quand x → 0 et n'a pas de limite. L'étau exige la même limite des deux côtés.") + " Pas de limite ℓ commune : la tolérance ε est sans objet ici (curseur grisé)."; }
      else if (isS){ txt = "Avec ε = " + mbFx(eps, 2) + " : vₙ est dans la bande à partir du rang N₁ = " + NN.N1 + ", wₙ à partir du rang N₂ = " + NN.N2 + ". L'encadrement vaut dès n = 1 (N₀ = 1), donc N = max(N₀ ; N₁ ; N₂) = " + NN.N + " : pour n ≥ N, ℓ − ε ≤ vₙ ≤ uₙ ≤ wₙ ≤ ℓ + ε, le suspect est dans la bande lui aussi" + (NN.Nu < NN.N ? " (il y est même dès le rang " + NN.Nu + ", mais seul l'encadrement le garantit)." : ".") + (NN.N > nMax ? " Ce rang est plus loin que la route dessinée." : ""); }
      else { txt = "Avec ε = " + mbFx(eps, 2) + " : dès que 0 < |x| ≤ δ = " + mbFx(NN.delta, 4) + ", g(x) et h(x) sont à au plus ε de " + F(E.L, 2) + ", donc f(x) aussi. Le suspect est conduit à la porte : f(x) → " + F(E.L, 2) + " quand x → 0. La route ne montre que x > 0 ; pour x < 0, c'est le même calcul."; }
      nt.set(txt, kind);
    });
    lp.play();
  }
});

/* ======================================================================================
   3. Une série, c'est une suite de sommes partielles
   ====================================================================================== */
var SR3 = {
  geo:{nom:"Géométrique : aᵢ = aⁱ (raison a réglable)", t:function(i, r){ return Math.pow(r, i); }, nMax:25},
  harm:{nom:"Harmonique : aᵢ = 1/i", t:function(i){ return 1 / i; }, nMax:60, S:null},
  inv2:{nom:"aᵢ = 1/i²", t:function(i){ return 1 / (i * i); }, nMax:40, S:Math.PI * Math.PI / 6},
  tele:{nom:"Télescopique : aᵢ = 1/(i(i + 1)) = 1/i − 1/(i + 1)", t:function(i){ return 1 / (i * (i + 1)); }, nMax:40, S:1},
  rac:{nom:"aᵢ = 1/√i", t:function(i){ return 1 / Math.sqrt(i); }, nMax:40, S:null}
};
var MB_BR = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];
function mbBrick(ctx, x1, x2, yb, h, dx, dy, col, alpha){
  var w = x2 - x1; if (!isFinite(w)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  if (w < 1.2){ ctx.strokeStyle = mbShade(col, 0.7); ctx.lineWidth = Math.max(0.6, w); ctx.beginPath(); ctx.moveTo(x1 + w / 2, yb); ctx.lineTo(x1 + w / 2, yb - h); ctx.lineTo(x1 + w / 2 + dx, yb - h + dy); ctx.stroke(); ctx.restore(); return; }
  var g = ctx.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, mbShade(col, 1.25)); g.addColorStop(1, mbShade(col, 0.82));
  ctx.fillStyle = g; ctx.fillRect(x1, yb - h, w, h);
  ctx.fillStyle = mbShade(col, 1.45); ctx.beginPath(); ctx.moveTo(x1, yb - h); ctx.lineTo(x2, yb - h); ctx.lineTo(x2 + dx, yb - h + dy); ctx.lineTo(x1 + dx, yb - h + dy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mbShade(col, 0.6); ctx.beginPath(); ctx.moveTo(x2, yb); ctx.lineTo(x2, yb - h); ctx.lineTo(x2 + dx, yb - h + dy); ctx.lineTo(x2 + dx, yb + dy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(15,27,45,.28)"; ctx.lineWidth = 0.7; ctx.strokeRect(x1, yb - h, w, h);
  ctx.restore();
}
/* <v8 ma-series-sommes-partielles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : chaque terme est une planche du pont ; la rive d'en face est à la distance L. Limite = rive jamais atteinte, divergence = toute rive franchie */
var Q = D.Q, H = 620, CO = ["#e6bd80", "#a8703c"], CB = ["#6fa3da", "#1a5fa8"], BO = ["#e0b376", "#c48a4b"];
var SR = {
  geo:{nom:"Géométrique : aᵢ = aⁱ (raison a réglable)", t:function(i, r){ return Math.pow(r, i); }, nMax:25},
  harm:{nom:"Harmonique : aᵢ = 1/i", t:function(i){ return 1 / i; }, nMax:100, S:null, L:4},
  inv2:{nom:"aᵢ = 1/i²", t:function(i){ return 1 / (i * i); }, nMax:40, S:Math.PI * Math.PI / 6},
  tele:{nom:"Télescopique : aᵢ = 1/(i(i + 1)) = 1/i − 1/(i + 1)", t:function(i){ return 1 / (i * (i + 1)); }, nMax:40, S:1},
  rac:{nom:"aᵢ = 1/√i", t:function(i){ return 1 / Math.sqrt(i); }, nMax:40, S:null, L:10}
};
function ind(n){ return String(n).replace(/\d/g, function(q){ return "₀₁₂₃₄₅₆₇₈₉"[+q]; }); }
SFA.sim({
  id:"ma-series-sommes-partielles", ch:"c13", titre:"Une série, c'est une suite de sommes partielles", tag:"Séries",
  resume:"Un pont se construit planche après planche, de plus en plus courtes : la somme sₙ s'approche d'une limite, ou franchit n'importe quelle rivière.",
  but:"Chaque terme aᵢ est une planche de aᵢ mètres posée au bout des précédentes : le bout du pont est à la distance sₙ = a₁ + … + aₙ. Glisse l'anneau de la rive d'en face pour changer la largeur L de la rivière, glisse sur le graphe pour choisir n, et tourne la maquette. Compare la géométrique (la rive S n'est jamais atteinte) et l'harmonique (toute rive finit par être franchie).",
  aRetenir:"La somme d'une série est, par définition, la limite de la suite des sommes partielles sₙ = a₁ + a₂ + … + aₙ, quand elle existe. Si la série converge, alors aₙ → 0 ; la réciproque est fausse (série harmonique). Série géométrique : Σ aⁱ (i ≥ 1) = a/(1 − a) si |a| < 1, divergente sinon.",
  piege:"« aₙ → 0 donc la série converge » est faux : les planches de l'harmonique rapetissent, et pourtant le pont va aussi loin qu'on veut (s₂ᵏ ≥ 1 + k/2). Ne confonds pas la suite des termes aₙ et la suite des sommes sₙ.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T7 = 23, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), joue = false, tenu = 0;
    var z = {key:"geo", r:0.5, L:1, lim:true, nf:1}, cache = {};
    var sel = k.select("Série étudiée", Object.keys(SR).map(function(q){ return [q, SR[q].nom]; }), "geo", function(){ demo.stop(); z.key = sel.value; z.r = +sa.value; rive(); part(); });
    var sa = k.slider("Raison a (géométrique)", -1, 1.2, 0.05, 0.5, "", function(v){ stop(); z.r = v; rive(); part(); });
    var sn = k.slider("Nombre de planches n", 0, 25, 1, 1, "", function(v){ stop(); joue = false; z.nf = v; });
    var sL = k.slider("Largeur L de la rivière", 0.1, 10, 0.01, 1, "m", function(v){ stop(); poseL(v); });
    var tp = k.toggle("Paquets de l'harmonique en deux tons (chacun fait au moins 1/2)", false, function(){ stop(); }), tpB = k.ctrl.lastElementChild;
    var tl = k.toggle("Graphe en échelle logarithmique de n", false, function(){ stop(); }), tlB = k.ctrl.lastElementChild;
    k.button("Rive à la distance S (la limite)", function(){ stop(); var s = som(); if (s != null) rive(); });
    k.button("Ajouter les planches", function(){ stop(); part(); }, true);
    var demo = D.demo(k, function(){ orb.remet(); drive(0); montre(); });
    var ro = k.readouts(["Nombre de termes n", "Dernier terme aₙ", "Somme partielle sₙ", "Limite S = lim sₙ", "Reste S − sₙ"]), nt = D.note(k);
    function som(){ return z.key === "geo" ? (Math.abs(z.r) < 1 - 1e-9 ? z.r / (1 - z.r) : null) : SR[z.key].S; }
    function nm(){ return z.key === "geo" && z.r > 1.001 ? 12 : SR[z.key].nMax; }
    function rive(){ var s = som(); z.lim = s != null && Math.abs(s) > 0.02; z.L = z.lim ? Math.abs(s) : s != null ? 0.5 : SR[z.key].L || (z.r < 0 ? 1.5 : 10); sL.set(z.L); }
    function poseL(v){ var s = som(); z.lim = s != null && Math.abs(Math.abs(s) - v) < 0.0051; z.L = z.lim ? Math.abs(s) : v; sL.set(v); }
    function part(){ z.nf = 0; joue = true; tenu = 0; montre(); }
    function montre(){ sa.el.parentNode.style.display = z.key === "geo" ? "" : "none"; tpB.style.display = tlB.style.display = z.key === "harm" ? "" : "none"; sn.el.max = nm(); }
    function stop(){ if (demo.on){ sel.set ? sel.set(z.key) : (sel.el.value = z.key); sa.set(z.r); sL.set(z.L); z.nf = Math.round(z.nf); sn.el.max = nm(); sn.set(z.nf); joue = false; if (z.key === "harm") tp.set(true); montre(); } demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ if (t < 12.2){ z.key = "geo"; z.r = 0.5; z.L = 1; z.lim = true; z.nf = va(t, [[0.5, 1], [3.2, 3], [6.4, 6], [8.8, 10]]); } else { z.key = "harm"; z.L = 4; z.lim = false; z.nf = va(t, [[13, 1], [15.4, 4], [18, 14], [20.2, 31]]); } }
    var TI = [[0, "Ajouter sans fin : jusqu'où ?"], [3.4, "Chaque planche : la moitié du reste"],
      [9, [["La somme tend vers ", 0], ["1", "#c8372d"]], ["après 10 planches, il manque moins de 1 mm", "il manque moins de 1 mm"]],
      [12.2, "Et avec 1, 1/2, 1/3, 1/4… ?"], [15.4, "Chaque paquet : au moins 1/2 m"],
      [20.3, [["31 planches : ", 0], ["4 m franchis", "#0f7a5c"]]],
      [T7, [["Jusqu'à 1", "#c8372d"], [", ou ", 0], ["sans limite", "#1a5fa8"]], ["des planches de plus en plus petites ne suffisent pas", "des planches plus petites ne suffisent pas"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, hL = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24, hg = g && p.y > g.T - 14 && p.y < g.B + 20 && p.x > g.L - 16 && p.x < g.R + 14;
      if (orb.geste(type, p, hL || p.y > 420)) return; if (type === "move"){ c.cv.style.cursor = hL ? "grab" : hg ? "ew-resize" : p.y < 420 ? "grab" : "default"; return; }
      if (type === "down"){ drag = hL ? "L" : hg ? "n" : null; if (drag){ stop(); joue = false; G.u0 = G.u; } }
      if (drag === "n" && type !== "up"){ z.nf = D.clamp(Math.round(g.in(p.x)), 0, nm()); sn.set(z.nf); }
      if (drag === "L" && type === "drag"){ var a = G.Y.inv(p.x, p.y, 0.22)[0]; poseL(D.clamp(Math.round((a + 1.05) / G.u0 * 20) / 20, 0.1, 10)); }
      if (type === "up") drag = null; });
    function suite(){ var cl = z.key + z.r, i; if (cache.k !== cl){ cache = {k:cl, a:[0], s:[0]}; for (i = 1; i <= 101; i++){ cache.a.push(SR[z.key].t(i, z.r)); cache.s.push(cache.s[i - 1] + cache.a[i]); } } return cache; }
    /* nombre de décimales qui ne confond pas sₙ avec sa limite */
    function dec(v, s, d){ while (d < 8 && s != null && Math.abs(v - s) > 1e-12 && v.toFixed(d) === s.toFixed(d)) d++; return d; }
    function nb(v, s, d){ d = dec(v, s, d == null ? 4 : d); return (Math.abs(v - +v.toFixed(d)) < 1e-10 ? "= " : "≈ ") + D.nz(v, d); }
    function manque(v){ return v < 1e-5 ? "moins de 0,01 mm" : v < 1e-3 ? D.nz(v * 1000, 2) + " mm" : D.nz(v, v < 0.1 ? 4 : 3) + " m"; }
    function paquet(i){ return i === 1 ? 0 : Math.ceil(Math.log2(i) - 1e-9); }
    /* ---- objets ---- */
    function bonhomme(x, Y, a, b, h, m){ var n = Y.n, w = Math.sin(m * 9) * 0.045, J = n ? "#31496d" : "#2b3f5c"; Y.disque(x, a, b, h + 0.001, 0.06, "#000", 0.18); Y.tige(x, [a + w, b - 0.02, h], [a, b - 0.02, h + 0.13], 0.034, J); Y.tige(x, [a - w, b + 0.02, h], [a, b + 0.02, h + 0.13], 0.034, J); Y.tige(x, [a, b, h + 0.15], [a, b, h + 0.25], 0.078, "#e5781e"); Y.tige(x, [a + 0.01, b + 0.045, h + 0.25], [a - w * 0.8, b + 0.055, h + 0.14], 0.026, "#e5781e"); Y.bille(x, a, b, h + 0.335, 0.042, n ? "#c99a72" : "#e3b48c"); var p = Y.I(a, b, h + 0.35), R = 0.047 * Y.S * 1.1; x.fillStyle = "#f4c430"; x.beginPath(); x.ellipse(p[0], p[1] - R * 0.1, R * 1.05, R * 0.95, 0, Math.PI, 0); x.fill(); x.fillRect(p[0] - R * 1.3, p[1] - R * 0.2, R * 2.6, R * 0.28); }
    function termes(n){ var K = z.key, ha = K === "geo" && Math.abs(z.r - 0.5) < 1e-9, T = function(i){ return K === "geo" ? (ha ? {f:["1", String(Math.pow(2, i))]} : i === 1 ? "a" : "a^{" + i + "}") : i === 1 && K !== "tele" ? "1" : {f:["1", K === "harm" ? String(i) : K === "inv2" ? String(i * i) : K === "tele" ? String(i * (i + 1)) : "√{" + i + "}"]}; }, L = [], i; for (i = 1; i <= Math.min(n, n <= 4 ? 4 : 3); i++){ if (i > 1) L.push(" + "); L.push(T(i)); } if (n > 4) L.push(" + … + ", T(n)); return L; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), A = suite(), Sm = som(), N = nm(), nf = Math.min(z.nf, N), n = Math.min(N, Math.floor(nf + 0.5)), p = nf - n, sg = z.key === "geo" && z.r < 0 ? -1 : 1, tomb = D.u(p, 0, 0.5), marche = p < 0 ? D.ease((p + 0.5) / 0.5) : 1, sn0 = A.s[n], sTip = p < 0 && n ? D.lerp(A.s[n - 1], sn0, marche) : sn0, pq = z.key === "harm" && (on || tp.value), L = z.L, pas = !z.lim && Math.abs(sn0) >= L - 1e-9, i;
      Q.fond(ctx, c.W, c.H);
      var nc = 0; if (pas) for (nc = 1; Math.abs(A.s[nc]) < L - 1e-9; nc++);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (sg < 0) Q.head(ctx, W, z.r > -0.999 ? [["Le bout du pont "], ["oscille autour de S", "#c8372d"]] : [["−1, 0, −1, 0… : "], ["pas de limite", "#c8372d"]], z.r > -0.999 ? ["termes de signes contraires : une planche posée, une retirée", "une planche posée, une retirée"] : ["les termes ne tendent pas vers 0"]);
      else if (Sm === 0) Q.head(ctx, W, "Tous les termes sont nuls", "S = 0 : le pont n'avance pas");
      else if (z.lim) Q.head(ctx, W, [["La rive S " + nb(Sm, null, 3) + " : "], ["jamais atteinte", "#c8372d"]], n ? ["après " + n + " planche" + (n > 1 ? "s" : "") + ", il manque " + manque(Sm - sn0), "il manque " + manque(Sm - sn0)] : "ajoute des planches");
      else if (pas) Q.head(ctx, W, [[D.nz(L, 2) + " m franchis : "], [nc + " planche" + (nc > 1 ? "s" : ""), "#0f7a5c"]], Sm == null ? ["la série diverge : toute rivière finit par être franchie", "toute rivière finit par être franchie"] : ["la limite S " + nb(Sm, null, 3) + " est plus loin que la rive", "S est plus loin que la rive"]);
      else if (Sm != null && Sm < L) Q.head(ctx, W, [["Rive à " + D.nz(L, 2) + " m : "], ["jamais", "#c8372d"]], ["le pont ne dépasse pas S " + nb(Sm, null, 3) + " m", "le pont s'arrête avant S"]);
      else Q.head(ctx, W, [["Le pont fait "], [D.nz(sn0, 2) + " m", "#1a5fa8"]], ["la rive est à " + D.nz(L, 2) + " m : ajoute des planches", "la rive est à " + D.nz(L, 2) + " m"]);
      /* vue ; u = mètres → unités de la maquette, dézoom si le pont dépasse la rive */
      var A0 = -1.05, u = Math.min((z.lim && sg < 0 ? 1.3 : 2) / L, 2.4 / Math.max(1e-6, Math.abs(sTip), Math.abs(sn0))); if (sg < 0) u = Math.min(u, 2.2 / Math.abs(z.r)); G.u = u; var X = function(v){ return A0 + sg * v * u; }, hb = 0.22, e = 0.045, bw = 0.15, B1 = 0.42;
      var Y = G.Y = Q.cadre(Math.min(W / 3.62, 122), W * 0.5, mob ? 250 : 246, dk, orb, [[-1.5, -0.45, 0.6], [1.5, -0.45, 0.6], [1.5, 0.62, -0.2], [-1.5, 0.62, -0.2], [1.5, -0.45, -0.2]], W, 78, 420), aL = sg < 0 ? 9 : X(sg * L);
      var terre = function(x, a0, a1){ if (a1 - a0 < 0.01) return; Y.boite(x, a0, -0.45, 0, a1 - a0, 0.45 + B1, hb, dk ? ["#2c5a3c", "#4b3826", "#3c2c1e"] : ["#a9d08a", "#b98d5f", "#a0764b"]); Y.poly(x, [[a0, B1, hb - 0.05], [a1, B1, hb - 0.05], [a1, B1, hb], [a0, B1, hb]], dk ? "#244a31" : "#86b868"); Y.poly(x, [[a1, -0.45, hb - 0.05], [a1, B1, hb - 0.05], [a1, B1, hb], [a1, -0.45, hb]], dk ? "#1e3f2a" : "#77a95b"); };
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s" + [u.toFixed(4), sg, L.toFixed(3), c.W].join(), function(x){ Y.socle(x, -1.5, 1.5, -0.45, 0.62, {sol:"eau", ep:0.15});
          terre(x, -1.5, A0);
          /* réglette graduée, devant */
          Y.poly(x, [[-1.5, 0.44, 0], [1.5, 0.44, 0], [1.5, 0.62, 0], [-1.5, 0.62, 0]], dk ? "#22324c" : "#f6f9fc"); var mx = 2.5 / u, st = D.nice(mx / (mob ? 5.5 : 7)), v; for (v = 0; v <= mx + 1e-9; v += st / 5){ var M5 = Math.abs(v / st - Math.round(v / st)) < 1e-6, xa = A0 + v * u; if (xa > 1.49) break; Y.poly(x, [[xa - 0.004, 0.44, 0], [xa + 0.004, 0.44, 0], [xa + 0.004, M5 ? 0.505 : 0.475, 0], [xa - 0.004, M5 ? 0.505 : 0.475, 0]], dk ? "#b9cdea" : "#10305c"); }
          for (v = 0; v <= mx + 1e-9; v += st) if (A0 + v * u < 1.42) (function(v){ Y.plan(x, [A0 + v * u, 0.565, 0], [0.01, 0, 0], [0, 0.01, 0], function(y){ y.font = "800 " + (mob ? 12.5 : 11) + "px Mulish, system-ui, sans-serif"; y.textAlign = "center"; y.textBaseline = "middle"; y.fillStyle = dk ? "#dbe7f8" : "#10305c"; y.fillText(D.nz(sg * v, 3) + (v === 0 ? " m" : ""), 0, 0); }); })(v);
          /* ondes de l'eau */
          x.strokeStyle = dk ? "rgba(190,220,250,.18)" : "rgba(255,255,255,.6)"; x.lineWidth = 1.4; x.lineCap = "round"; for (i = 0; i < 15; i++){ var wa = A0 + 0.1 + (i * 0.618 % 1) * 2.3, wb = -0.4 + (i * 0.377 % 1) * 0.72, q0 = Y.I(wa, wb, 0), q1 = Y.I(wa + 0.13, wb, 0); if (wa + 0.16 > aL) continue; x.beginPath(); x.moveTo(q0[0], q0[1]); x.quadraticCurveTo((q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2 - 3, q1[0], q1[1]); x.stroke(); } });
        Y.trie(ctx, [[-1.38, -0.28, function(){ up(function(){ Y.arbre(ctx, -1.38, -0.28, 0.25, T0); }); }], [-1.38, 0.20, function(){ up(function(){ Y.arbre(ctx, -1.38, 0.20, 0.28, T0 + 2); }); }]]);
        function up(fn){ ctx.save(); ctx.translate(0, -hb * Y.vz); fn(); ctx.restore(); }
        /* ombre du pont sur l'eau, pieux, rive d'en face */
        var xt = X(sTip), posee = Math.max(xt, X(sn0)), fin = Math.min(posee, aL); if (fin > A0) Y.poly(ctx, [[A0, -bw + 0.06, 0], [fin, -bw + 0.06, 0], [fin, bw + 0.08, 0], [A0, bw + 0.08, 0]], "#0b2a44", 0.2);
        var pc = dk ? "#5b452f" : "#8a5f3b", der = A0; for (i = 1; i <= n; i++){ var xi = Math.max(X(A.s[i]), X(A.s[i - 1])); if (xi - der > 0.16 && xi < aL - 0.02){ der = xi; [-bw + 0.03, bw - 0.03].forEach(function(b){ Y.tige(ctx, [xi - 0.03, b, 0], [xi - 0.03, b, hb], 0.035, pc); }); } }
        if (aL < 1.49){ terre(ctx, aL, 1.5); if (1.5 - aL > 0.24) up(function(){ Y.arbre(ctx, 1.34, -0.30, 0.34, T0 + 1); }); }
        /* planches : avancer sur la couche du bas, reculer (terme de signe contraire) sur la couche du haut, en rouge */
        function planche(i, dz, al){ var x0 = X(A.s[i - 1]), x1 = X(A.s[i]), rec = sg * A.a[i] < 0, lo = Math.min(x0, x1), w = Math.abs(x1 - x0), cw = rec ? "#cf4a3a" : pq ? CO[paquet(i) % CO.length] : BO[i % 2]; if (dk) cw = D.shade(cw, -0.18); ctx.save(); ctx.globalAlpha *= al; var g = Math.min(0.012, w * 0.12); if (w > 0.006) Y.boite(ctx, lo + g / 2, -bw, hb + (rec ? e + 0.004 : 0) + dz, Math.max(0.004, w - g), 2 * bw, rec ? 0.02 : e, cw); if (w > 0.09 && !rec) [-bw + 0.035, bw - 0.035].forEach(function(b){ [lo + 0.04, lo + w - 0.04].forEach(function(a){ var q = Y.I(a, b, hb + e + dz); D.disc(ctx, q[0], q[1], 1.3, "rgba(60,35,12,.6)"); }); }); ctx.restore(); }
        for (i = 1; i <= n; i++) planche(i, 0, 1); if (p > 0 && n < N) planche(n + 1, 0.5 * (1 - tomb) * (1 - tomb), Math.min(1, tomb * 3));
        /* mât de la limite S */ G.dr = null;
        if (Sm != null && Math.abs(Sm) > 1e-9 && (!z.lim || sg < 0)){ var xs = X(Sm); if (xs < 1.48){ G.dr = Y.I(xs, -bw - 0.06, 0.66); var m0 = Y.I(xs, -bw - 0.06, 0), m1 = Y.I(xs, -bw - 0.06, 0.66); D.line(ctx, [m0, m1], "#c8372d", 3); ctx.fillStyle = "#c8372d"; ctx.beginPath(); ctx.moveTo(m1[0], m1[1]); ctx.lineTo(m1[0] + 26, m1[1] + 8); ctx.lineTo(m1[0], m1[1] + 16); ctx.fill(); ctx.font = "900 13px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("S", m1[0] + 8, m1[1] + 8); } }
        bonhomme(ctx, Y, xt - (n ? Math.min(0.05, Math.abs(X(sn0) - A0) * 0.5) * (sg < 0 && n % 2 === 0 ? 0 : 1) : 0.1), 0, hb + e * (n ? 1 : 0), p < 0 ? T0 * 1.4 : 0);
      });
      /* cote de sₙ, à la surface de l'eau */
      var q0 = Y.I(A0, 0.34, 0.02), q1 = Y.I(Math.min(X(sn0), 1.5), 0.34, 0.02); Q.scene(ctx, function(){ if (Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) > 14){ var xb = X(sn0), zc = xb > aL ? hb + 0.02 : 0.02, f0 = Y.I(A0, 0.34, zc), f1 = Y.I(xb, 0.34, zc); D.line(ctx, [f0, f1], "rgba(255,255,255,.85)", 7); D.arrow(ctx, f0[0], f0[1], f1[0], f1[1], "#1a5fa8", 4, 13); } });
      var tip = Y.I(X(sTip), 0, hb + 0.42), lab = "s" + ind(n) + " " + nb(sn0, Sm, 4) + " m", ty = Math.max(mob ? 98 : 100, tip[1] - 36); if (G.dr && Math.abs(G.dr[0] - tip[0]) < 86 && Math.abs(G.dr[1] + 8 - ty) < 26) ty = Math.max(92, G.dr[1] - 20); if (n) Q.tag(ctx, tip[0] - (mob ? 10 : 0), ty, [[lab, "#1a5fa8", mob ? 15 : 17]], tip[0], tip[1] - 4, W);
      /* poignée de la rive */
      if (aL < 1.49){ var hL = Y.I(aL, 0.30, hb); G.h = hL; var tb = Y.I(Math.min(1.3, Math.max(aL + 0.27, pas ? -9 : 0.95)), 0.04, hb); Q.tag(ctx, on ? tb[0] + 6 : Math.max(tb[0] + 6, hL[0] + 70), tb[1] + 2, [["rive : " + D.nz(L, z.lim ? 3 : 2) + " m", "#0f7a5c", mob ? 14 : 15]], null, null, W - 2); if (!on){ D.appel(ctx, hL[0], hL[1], 9, "#0f7a5c", T0); D.dot(ctx, hL[0], hL[1], "#0f7a5c", 8); } } else G.h = null;
      if (!SFA.studio) orb.conseil(ctx, 96, 405, T0);
      /* ---- carte : l'addition, puis les sommes partielles ---- */
      var cx = 14, cy = 424, cw = W - 28; Q.carte(ctx, cx, cy, cw, H - cy - 12);
      D.eq(ctx, n ? [["s_{" + n + "}", D.BLUE], " = "].concat(termes(n), n === 1 && A.s[1] === 1 ? [] : [[" " + nb(sn0, Sm, 4), D.BLUE]]) : [["s_{0}", D.BLUE], " = 0 : aucune planche"], W / 2, cy + 25, {s:mob ? 15 : 16, a:"center", mx:cw - 28});
      var nx = on ? (z.key === "geo" ? 12 : 34) : N, lo = 0, hi = z.lim && sg > 0 ? L : Math.min(L, 1e9); if (sg < 0){ lo = -Math.abs(z.r) * 1.12; hi = z.r * z.r; } hi = Math.max(hi, A.s[n], A.a[1]); hi *= 1.1; var lg = z.key === "harm" && tl.value && !on, st = D.nice((hi - lo) / 2.4), yt = [], v; for (v = Math.ceil(lo / st) * st; v <= hi; v += st) yt.push([v, D.nz(v, 2)]);
      var gL = cx + 46, gR = cx + cw - 20, gx = lg ? function(m){ return Math.log(Math.max(1, m)) / Math.LN10; } : function(m){ return m; }, xt2 = lg ? [[0, "1"], [Math.log10(2), "2"], [Math.log10(5), "5"], [1, "10"], [Math.log10(20), "20"], [Math.log10(50), "50"], [2, "100"]] : []; if (!lg){ var sx = D.nice(nx / 5); for (v = 0; v <= nx; v += sx) xt2.push([v, String(v)]); }
      var P = D.plot(ctx, {L:gL, R:gR, T:cy + 72, B:H - 42, x0:lg ? -0.04 : 0, x1:lg ? 2.03 : nx + 0.6, y0:lo, y1:hi, xt:xt2, yt:yt}); G.g = {L:P.L, R:P.R, T:P.T, B:P.B, in:function(px){ var w = P.ix(px); return lg ? Math.pow(10, w) : w; }};
      D.T(ctx, "s_{n}, somme", gL, cy + 59, {s:14, w:800, c:D.BLUE, a:"left"}); D.T(ctx, "a_{n}, dernière planche", gL + 104, cy + 59, {s:14, w:800, c:D.OTX, a:"left"}); D.T(ctx, "n", P.R + 10, P.B + 1, {s:15, w:800, c:D.MUT});
      var yl = sg * L; if (sg > 0) D.line(ctx, [[P.L, P.Y(yl)], [P.R, P.Y(yl)]], z.lim ? D.RED : D.GREEN, 1.8, [6, 4]); if (Sm != null && !(z.lim && sg > 0) && P.Y(Sm) > P.T) D.line(ctx, [[P.L, P.Y(Sm)], [P.R, P.Y(Sm)]], D.RED, 1.8, [6, 4]);
      var esp = (P.R - P.L) / nx, ba = lg ? 3 : D.clamp(esp * 0.45, 2, 11), rp = lg ? 3 : D.clamp(esp * 0.3, 2.2, 5.2);
      if (sg < 0) D.line(ctx, [[P.L, P.Y(0)], [P.R, P.Y(0)]], D.MUT, 1.2);
      for (i = 1; i <= n; i++){ var xg = P.X(gx(i)), y0 = P.Y(0), y1 = P.Y(A.a[i]); ctx.fillStyle = D.ORANGE; ctx.fillRect(xg - ba / 2, Math.min(y0, y1), ba, Math.max(1, Math.abs(y1 - y0))); }
      for (i = 1; i <= n; i++) D.disc(ctx, P.X(gx(i)), P.Y(A.s[i]), i === n ? rp + 1.6 : rp, pq ? CB[paquet(i) % CB.length] : D.BLUE); if (n) D.dot(ctx, P.X(gx(n)), P.Y(A.s[n]), D.BLUE, rp + 2.2);
      /* conclusion de la démo : les deux sommes sur le même graphe */
      if (on && t >= T7){ var mg = Math.round(31 * D.u(t, T7, T7 + 1.2)); D.line(ctx, [[P.L, P.Y(1)], [P.R, P.Y(1)]], D.RED, 1.8, [6, 4]); for (i = 1; i <= mg; i++) D.disc(ctx, P.X(i), P.Y(1 - Math.pow(0.5, i)), rp, D.RED); D.T(ctx, "1/2 + 1/4 + 1/8 + … tend vers 1", P.R - 2, P.Y(1) - 11, {s:14, w:800, c:D.RED, a:"right"}); D.T(ctx, "1 + 1/2 + 1/3 + …", P.R - 2, P.Y(2.75), {s:14, w:800, c:D.BLUE, a:"right"}); }
      V.end();
      /* cases et note */
      ro.set(0, String(n)); ro.set(1, n ? nb(A.a[n], 0, 5).replace("= ", "") : "—"); ro.set(2, nb(sn0, Sm, 5).replace("= ", "")); ro.set(3, Sm != null ? nb(Sm, null, 5).replace("= ", "") : sg < 0 ? "pas de limite" : "diverge (+∞)"); ro.set(4, Sm != null ? nb(Sm - sn0, 0, 5).replace("= ", "") : "—");
      var r = D.nz(z.r, 2), K = z.key;
      nt(K === "geo" ? (Sm === 0 ? "Raison a = 0 : tous les termes sont nuls, donc sₙ = 0 pour tout n." : Sm != null && z.r > 0 ? "Raison a = " + r + " : sₙ = a(1 − aⁿ)/(1 − a) et aⁿ → 0, donc sₙ → a/(1 − a) " + nb(Sm, null, 4) + ". La suite (sₙ) croît sans jamais atteindre S." : Sm != null ? "Raison a = " + r + " : les termes changent de signe, les sommes passent d'un côté puis de l'autre de S = a/(1 − a) " + nb(Sm, null, 4) + ", de plus en plus près (planche rouge = longueur retirée)." : z.r >= 1 - 1e-9 ? "Raison a = " + r + " ≥ 1 : les termes ne tendent pas vers 0, donc la série diverge : sₙ → +∞." : "Raison a = −1 : sₙ vaut −1, 0, −1, 0… Les termes ne tendent pas vers 0, la série diverge sans tendre vers l'infini.")
        : K === "harm" ? "aₙ = 1/n → 0, et pourtant sₙ → +∞, très lentement : 1/3 + 1/4 ≥ 1/2, 1/5 + … + 1/8 ≥ 1/2, etc., donc s₂ᵏ ≥ 1 + k/2. Pour 4 m il faut 31 planches, pour 10 m il en faut 12 367." : K === "inv2" ? "aₙ = 1/n² décroît assez vite : la série converge vers π²/6 ≈ 1,6449 (Euler). Le reste S − sₙ vaut environ 1/n." : K === "tele" ? "aᵢ = 1/i − 1/(i + 1) : tout se simplifie deux à deux, il reste sₙ = 1 − 1/(n + 1) → 1. Le reste vaut exactement 1/(n + 1)." : "aₙ = 1/√n → 0, mais chaque terme de sₙ vaut au moins 1/√n, donc sₙ ≥ n·(1/√n) = √n → +∞ : la série diverge.", Sm == null ? "warn" : ""); }
    k.draw(render); montre(); drive(0);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); sn.set(Math.round(z.nf)); }
      else if (joue){ var A = suite(), N = nm(), fini = z.nf >= N || (!z.lim && Math.abs(A.s[Math.floor(z.nf)]) >= z.L && z.nf >= Math.floor(z.nf) && som() == null); if (!fini){ z.nf = Math.min(N, z.nf + dt * (z.nf < 6 ? 1.3 : N > 45 ? 6 : 2.6)); if (!z.lim && som() == null){ var q = Math.floor(z.nf); if (Math.abs(A.s[q]) >= z.L) z.nf = q; } } else { z.nf = Math.floor(z.nf); joue = false; } sn.set(Math.round(z.nf)); } render(); }).play();
  }
});
})();
/* </v8 ma-series-sommes-partielles> */
})();
