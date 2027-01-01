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
/* Mathématiques BA1 · chapitre 3 (dérivées) · lot MD (novembre 2026)
   ma-microscope-derivabilite · ma-chaine-engrenages · ma-elasticite-demande
   Fichier autonome : toutes les aides sont préfixées md. Aucune ressource externe. */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, D = SFA.draw, PI = Math.PI;
function mdCl(x, a, b){ return Math.max(a, Math.min(b, x)); }
/* pas de graduation « rond » (1, 2, 5 × 10ⁿ), jamais nul */
function mdStep(span, n){ if (!(span > 0) || !isFinite(span)) return 1; var r = span / (n || 5), e = Math.pow(10, Math.floor(Math.log10(r))), m = r / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
/* nombre avec espaces des milliers (1 000) */
function mdBig(x, d){ var s = F(x, d || 0), p = s.split(","), i = p[0].replace("−", ""), g = ""; while (i.length > 3){ g = " " + i.slice(-3) + g; i = i.slice(0, -3); } return (x < 0 ? "−" : "") + i + g + (p[1] ? "," + p[1] : ""); }
/* canevas dont le rapport hauteur/largeur dépend de la largeur (large / téléphone) */
function mdRatio(c, wide, tall, xwide){ var r0 = c.resize; c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w < 460 ? tall : (w >= 700 && xwide) ? xwide : wide; r0(); }; c.resize(); }
/* plateau de bureau en bois */
function mdWood(ctx, x, y, w, h){
  var g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, "#b98a5c"); g.addColorStop(1, "#8d6440");
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.lineWidth = 1;
  for (var i = 0; i < 16; i++){ var yy = y + (i + 0.5) * h / 16; ctx.strokeStyle = i % 3 ? "rgba(70,40,15,.10)" : "rgba(255,230,190,.10)"; ctx.beginPath(); ctx.moveTo(x, yy);
    for (var xx = x; xx <= x + w; xx += 24) ctx.lineTo(xx, yy + 3 * Math.sin(xx * 0.013 + i * 1.7) + 2 * Math.sin(xx * 0.041 + i)); ctx.stroke(); }
  ctx.restore();
}
/* feuille de papier avec ombre */
function mdPaper(ctx, x, y, w, h){
  ctx.save(); ctx.shadowColor = "rgba(30,15,0,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#fdfbf5"; ctx.fillRect(x, y, w, h); ctx.restore();
  var g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, "rgba(255,255,255,.0)"); g.addColorStop(1, "rgba(120,100,60,.07)"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
/* prix toujours à deux décimales : 3,40 */
function mdEur(x){ return (Math.round(x * 100) / 100).toFixed(2).replace("-", "−").replace(".", ","); }
/* variation en % signée ; « 0 % » quand elle s'arrondit à zéro */
function mdPct(v){ return Math.abs(v) < 0.005 ? "0\u00a0%" : (v > 0 ? "+" : "") + F(v, 2) + "\u00a0%"; }
/* écriture scientifique pour le canevas : 6·10⁻⁵ (exposant en exposant Unicode) */
function mdSciT(x, d){ if (!isFinite(x) || x === 0) return F(x, d || 2); var e = Math.floor(Math.log10(Math.abs(x)) + 1e-12), m = x / Math.pow(10, e), sup = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  if (Math.abs(m) >= 9.995){ m /= 10; e += 1; } return F(m, d === undefined ? 2 : d) + "·10" + String(e).split("").map(function(ch){ return ch === "-" ? "⁻" : sup[+ch]; }).join(""); }
function mdTxt(c, s, x, y, col, size, al, o){ o = o || {}; D.text(c, s, x, y, {size: size || 11, color: col || P.ink, align: al || "center", weight: o.w || 700, math: o.math, halo: o.halo, bg: o.bg, base: o.base}); }

/* =====================================================================
   1 ---- Au microscope : une courbe dérivable devient une droite ----
   ===================================================================== */
var MD1 = {
  lisse: {n: "f(x) = x³/4 − x", f: function(x){ return x * x * x / 4 - x; }, d: function(x){ return 0.75 * x * x - 1; }, a0: 1.8, y0: -1.6, y1: 1.6, sp: null},
  abs:   {n: "f(x) = |x|", f: Math.abs, d: function(x){ return x > 0 ? 1 : -1; }, a0: 0, y0: -0.5, y1: 2.8, sp: 0},
  cbrt:  {n: "f(x) = ∛x", f: Math.cbrt, d: function(x){ var c = Math.cbrt(x); return 1 / (3 * c * c); }, a0: 0, y0: -1.6, y1: 1.6, sp: 0},
  saut:  {n: "f(x) = x/2 (x < 0) ; x/2 + 1 (x ≥ 0)", f: function(x){ return x >= 0 ? x / 2 + 1 : x / 2; }, d: function(){ return 0.5; }, a0: 0, y0: -1.5, y1: 2.5, sp: 0}
};
SFA.sim({
  id: "ma-microscope-derivabilite", ch: "c03", tag: "Dérivabilité",
  titre: "Au microscope : une courbe dérivable devient une droite",
  resume: "Promène la loupe d'un microscope sur la courbe et grossis : là où f est dérivable, la courbe devient sa tangente. Au coin de |x| le coin reste, pour ∛x la courbe se redresse jusqu'à la verticale.",
  but: "Glisse la loupe le long de la courbe (ou règle a). Dans l'oculaire, le grossissement monte et descend tout seul ; glisse verticalement dans l'oculaire ou sur la molette pour le régler toi-même. Les sécantes à gauche (orange) et à droite (violette) utilisent un pas h qui rapetisse avec le champ : compare leurs pentes.",
  aRetenir: "f est dérivable en a quand les dérivées à gauche et à droite, limites des taux d'accroissement [f(a + h) − f(a)]/h pour h → 0⁻ et h → 0⁺, existent, sont finies et coïncident. Au microscope, la courbe devient alors une droite : sa tangente y = f(a) + f′(a)(x − a). Dérivable en a ⇒ continue en a (la réciproque est fausse).",
  piege: "Continue ne veut pas dire dérivable : |x| est continue en 0 mais garde un coin (pentes −1 et +1), et ∛x est continue en 0 et son graphe y est lisse (sans coin), mais sa tangente y est verticale (taux → +∞) : pas de dérivée. Une fonction qui saute n'est jamais dérivable au point de saut.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 1.2}); mdRatio(c, 1.2, 1.5, 0.62); c.cv.style.touchAction = "none";
    var st = {t: 0, auto: true, n: 0, grab: null, py: 0, n0: 0};
    var fs = k.select("Fonction", [["lisse", "x³/4 − x (lisse)"], ["abs", "|x| (point anguleux en 0)"], ["cbrt", "∛x (tangente verticale en 0)"], ["saut", "fonction qui saute en 0"]], "lisse", function(v){ as.set(MD1[v].a0); });
    var as = k.slider("Position a de la loupe", -2.4, 2.4, 0.01, 1.8, "");
    var gs = k.slider("Grossissement : exposant n (×10ⁿ)", 0, 4, 0.05, 0, "", function(){ st.auto = false; au.set(false); });
    var au = k.toggle("Zoom automatique (avant / arrière)", true, function(v){ st.auto = v; if (v) st.t = 0; });
    k.button("Loupe sur le point spécial (0)", function(){ as.set(0); });
    var ro = k.readouts(["Grossissement", "Pente sécante à gauche", "Pente sécante à droite", "En a"]), nt = k.note("", "");
    var lp = k.loop(function(dt){ if (st.auto){ st.t += dt; var T = 11, s = 0.5 - 0.5 * Math.cos(2 * PI * st.t / T); s = mdCl(1.3 * s - 0.15, 0, 1); gs.set(4 * s * s * (3 - 2 * s)); } k.redraw(); });
    var G1 = null, E1 = null;
    function fa(T, a){ return T.f(a); }
    c.pointer(function(t, p){
      if (t === "down"){ st.grab = null;
        if (E1 && (Math.hypot(p.x - E1.cx, p.y - E1.cy) < E1.R + 8 || (E1.kx && Math.abs(p.x - E1.kx) < 20 && Math.abs(p.y - E1.cy) < E1.kh / 2 + 10))){ st.grab = "zoom"; st.py = p.y; st.n0 = gs.value; st.auto = false; au.set(false); }
        else if (G1 && p.y < G1.yB + 10) st.grab = "loupe"; }
      if ((t === "down" || t === "drag") && st.grab === "loupe" && G1){ var T = MD1[fs.value], a = (p.x - G1.ox) / G1.sc; if (T.sp !== null && Math.abs(a - T.sp) < 0.06) a = T.sp; as.set(Math.round(mdCl(a, -2.4, 2.4) * 100) / 100); k.redraw(); }
      if (t === "drag" && st.grab === "zoom"){ gs.set(mdCl(st.n0 + (st.py - p.y) / 70, 0, 4)); k.redraw(); }
      if (t === "up") st.grab = null;
      if (t === "move") c.cv.style.cursor = (E1 && Math.hypot(p.x - E1.cx, p.y - E1.cy) < E1.R + 8) ? "ns-resize" : (G1 && p.y < G1.yB) ? "grab" : "default";
    });
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, T = MD1[fs.value], f = T.f, a = as.value, n = gs.value, G = Math.pow(10, n), w = 1 / G, h = 0.6 * w;
      c.clear(); mdWood(ctx, 0, 0, W, H);
      var wide = W >= 700, top = wide ? {x: 0, y: 0, w: Math.round(W * 0.5), h: H} : {x: 0, y: 0, w: W, h: Math.round(H * (W < 460 ? 0.43 : 0.41))};
      var bot = wide ? {x: top.w, y: 0, w: W - top.w, h: H} : {x: 0, y: top.h, w: W, h: H - top.h};
      /* ---- la feuille et la courbe ---- */
      var px0 = top.x + 10, py0 = top.y + 10, pw = top.w - 20, ph = top.h - 16; mdPaper(ctx, px0, py0, pw, ph);
      var gx0 = px0 + 10, gw = pw - 20, gy0 = py0 + 24, gh = ph - 34, sc = Math.min(gw / 5.2, gh / (T.y1 - T.y0)), ox = gx0 + gw / 2, oy = gy0 + gh / 2 + (T.y1 + T.y0) / 2 * sc;
      var X = function(x){ return ox + x * sc; }, Y = function(y){ return oy - y * sc; };
      G1 = {ox: ox, sc: sc, yB: py0 + ph};
      ctx.save(); ctx.beginPath(); ctx.rect(px0, py0, pw, ph); ctx.clip();
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(70,120,190,.13)"; ctx.beginPath();
      for (var gx = Math.ceil((px0 - ox) / (sc / 4)); ox + gx * sc / 4 < px0 + pw; gx++){ var q = Math.round(ox + gx * sc / 4) + 0.5; ctx.moveTo(q, py0); ctx.lineTo(q, py0 + ph); }
      for (var gy = Math.ceil((oy - py0 - ph) / (sc / 4)); oy - gy * sc / 4 > py0; gy++){ q = Math.round(oy - gy * sc / 4) + 0.5; ctx.moveTo(px0, q); ctx.lineTo(px0 + pw, q); } ctx.stroke();
      ctx.strokeStyle = "rgba(70,120,190,.3)"; ctx.beginPath();
      for (gx = -3; gx <= 3; gx++){ q = Math.round(X(gx)) + 0.5; ctx.moveTo(q, py0); ctx.lineTo(q, py0 + ph); }
      for (gy = Math.ceil(T.y0 - 1); gy <= T.y1 + 1; gy++){ q = Math.round(Y(gy)) + 0.5; ctx.moveTo(px0, q); ctx.lineTo(px0 + pw, q); } ctx.stroke();
      ctx.strokeStyle = "#5b6574"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(px0 + 4, Y(0)); ctx.lineTo(px0 + pw - 4, Y(0)); ctx.moveTo(X(0), py0 + 4); ctx.lineTo(X(0), py0 + ph - 4); ctx.stroke();
      ctx.font = "600 9.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#6b7584"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      [-2, -1, 1, 2].forEach(function(v){ ctx.fillText(F(v, 0), X(v), Y(0) + 3); });
      /* courbe à l'encre */
      ctx.strokeStyle = "#1d3270"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); var on = false, prv = null;
      for (var i = 0; i <= 600; i++){ var xx = -2.6 + 5.2 * i / 600, yy = f(xx); if (prv !== null && Math.abs(yy - prv) > 0.5){ on = false; } if (!on){ ctx.moveTo(X(xx), Y(yy)); on = true; } else ctx.lineTo(X(xx), Y(yy)); prv = yy; }
      ctx.stroke();
      if (fs.value === "saut"){ ctx.beginPath(); ctx.arc(X(0), Y(0), 4, 0, 7); ctx.fillStyle = "#fdfbf5"; ctx.fill(); ctx.lineWidth = 1.8; ctx.stroke(); ctx.beginPath(); ctx.arc(X(0), Y(1), 4, 0, 7); ctx.fillStyle = "#1d3270"; ctx.fill(); }
      ctx.restore();
      mdTxt(c, T.n, px0 + 10, py0 + 13, "#1d3270", 12, "left", {math: true, halo: "#fdfbf5"});
      /* la loupe : vraie taille du champ (2w), avec un minimum pour rester visible */
      var lx = X(a), ly = Y(f(a)), rTrue = w * sc, rL = Math.max(15, Math.min(rTrue, 0.45 * sc));
      ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = "#2a1a08"; ctx.beginPath(); ctx.ellipse(lx + 7, ly + 9, rL + 5, rL + 5, 0, 0, 7); ctx.fill();
      var hx = lx + (rL + 4) * 0.7071, hy = ly + (rL + 4) * 0.7071; ctx.lineCap = "round"; ctx.lineWidth = 10; ctx.strokeStyle = "#2a1a08"; ctx.beginPath(); ctx.moveTo(hx + 7, hy + 9); ctx.lineTo(hx + 7 + 40, hy + 9 + 40); ctx.stroke(); ctx.restore();
      var hg = ctx.createLinearGradient(hx, hy - 6, hx + 6, hy + 6); hg.addColorStop(0, "#7a4a22"); hg.addColorStop(0.5, "#c98a4b"); hg.addColorStop(1, "#5d3515");
      ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 10; ctx.strokeStyle = hg; ctx.beginPath(); ctx.moveTo(hx + 3, hy + 3); ctx.lineTo(hx + 40, hy + 40); ctx.stroke(); ctx.restore();
      var gl = ctx.createRadialGradient(lx - rL * 0.35, ly - rL * 0.35, 1, lx, ly, rL); gl.addColorStop(0, "rgba(255,255,255,.35)"); gl.addColorStop(1, "rgba(150,200,235,.22)");
      ctx.beginPath(); ctx.arc(lx, ly, rL, 0, 7); ctx.fillStyle = gl; ctx.fill();
      var rg = ctx.createLinearGradient(lx - rL, ly - rL, lx + rL, ly + rL); rg.addColorStop(0, "#f2f4f7"); rg.addColorStop(0.45, "#8e98a6"); rg.addColorStop(1, "#4a5361");
      ctx.lineWidth = 5; ctx.strokeStyle = rg; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rL - 4, PI * 1.08, PI * 1.42); ctx.lineWidth = 2.2; ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.stroke(); ctx.restore();
      if (rTrue < rL - 2){ ctx.save(); ctx.strokeStyle = "rgba(192,50,29,.85)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(lx, ly, Math.max(1.5, rTrue), 0, 7); ctx.stroke(); ctx.restore(); }
      D.dot(c, lx, ly, 3.2, P.red);
      /* étiquette « a = … » : au-dessus ou au-dessous de la loupe, sans recouvrir les graduations de l'axe */
      var aLab = "a = " + F(a, 2); ctx.font = "700 10.5px Mulish, system-ui, sans-serif"; var alw = ctx.measureText(aLab).width + 10, alh = 16;
      var ticks = [-2, -1, 1, 2].map(function(v){ return {x: X(v) - 8, y: Y(0) + 1, w: 16, h: 14}; }), lbx = mdCl(lx, px0 + 44, px0 + pw - 44), lby = null;
      [ly - rL - 12, ly + rL + 14, ly - rL - 30, ly + rL + 32].some(function(yc){ if (yc < py0 + 26 || yc > py0 + ph - 10) return false;
        var r = {x: lbx - alw / 2, y: yc - alh / 2, w: alw, h: alh}; if (ticks.some(function(q){ return r.x < q.x + q.w && q.x < r.x + r.w && r.y < q.y + q.h && q.y < r.y + r.h; })) return false; lby = yc; return true; });
      if (lby === null) lby = ly - rL - 12 < py0 + 26 ? Math.min(ly + rL + 14, py0 + ph - 10) : ly - rL - 12;
      mdTxt(c, aLab, lbx, lby, P.red, 10.5, "center", {bg: "rgba(255,255,255,.88)"});
      /* ---- l'oculaire ---- */
      var tH = 20, bH = 22, R = Math.max(40, Math.min(bot.w / 2 - 46, (bot.h - tH - bH) / 2 - 12)), cx = bot.x + bot.w / 2 - (bot.w > 2 * R + 120 ? 0 : 10), cy = bot.y + tH + (bot.h - tH - bH) / 2;
      var kx = cx + R + 30, kh = Math.min(120, R * 1.1); if (kx + 12 > bot.x + bot.w - 2) kx = 0;
      E1 = {cx: cx, cy: cy, R: R, kx: kx, kh: kh};
      mdTxt(c, "OCULAIRE  ×" + mdBig(G, G < 10 ? 1 : 0) + "   ·   pas des sécantes h = " + (h >= 0.001 ? F(h, 4) : mdSciT(h)), bot.x + bot.w / 2, bot.y + 12, "#fff6e8", 11, "center", {halo: "rgba(60,35,15,.6)"});
      /* corps du tube et ombre */
      ctx.save(); ctx.shadowColor = "rgba(20,10,0,.55)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.beginPath(); ctx.arc(cx, cy, R + 14, 0, 7); ctx.fillStyle = "#2b2f36"; ctx.fill(); ctx.restore();
      var mg = ctx.createLinearGradient(cx - R - 14, cy - R - 14, cx + R + 14, cy + R + 14); mg.addColorStop(0, "#e9edf2"); mg.addColorStop(0.35, "#9aa4b1"); mg.addColorStop(0.7, "#4d5663"); mg.addColorStop(1, "#272c33");
      ctx.beginPath(); ctx.arc(cx, cy, R + 13, 0, 7); ctx.fillStyle = mg; ctx.fill();
      ctx.save(); ctx.strokeStyle = "rgba(20,24,30,.35)"; ctx.lineWidth = 1; for (var m = 0; m < 72; m++){ var an = m * PI / 36; ctx.beginPath(); ctx.moveTo(cx + (R + 9) * Math.cos(an), cy + (R + 9) * Math.sin(an)); ctx.lineTo(cx + (R + 13) * Math.cos(an), cy + (R + 13) * Math.sin(an)); ctx.stroke(); } ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, R + 2, 0, 7); ctx.fillStyle = "#14171c"; ctx.fill();
      /* champ de vision : repère centré en (a, f(a)), même échelle en x et en y */
      var ya = fa(T, a), k1 = R / w, U = function(x){ return cx + (x - a) * k1; }, V = function(y){ return cy - (y - ya) * k1; };
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
      ctx.fillStyle = "#fbf8ef"; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      var stp = mdStep(2 * w, 6); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(70,120,190,.20)"; ctx.beginPath();
      var i0 = Math.ceil((a - w) / stp), i1 = Math.floor((a + w) / stp); for (i = i0; i <= i1 && i - i0 < 40; i++){ q = Math.round(U(i * stp)) + 0.5; ctx.moveTo(q, cy - R); ctx.lineTo(q, cy + R); }
      i0 = Math.ceil((ya - w) / stp); i1 = Math.floor((ya + w) / stp); for (i = i0; i <= i1 && i - i0 < 40; i++){ q = Math.round(V(i * stp)) + 0.5; ctx.moveTo(cx - R, q); ctx.lineTo(cx + R, q); } ctx.stroke();
      /* sécantes (pas h = 0,6 × demi-champ) et tangente */
      var fl = f(a - h), fr = f(a + h), sl = (ya - fl) / h, sr = (fr - ya) / h, isSp = T.sp !== null && Math.abs(a - T.sp) < 1e-9;
      var kind = !isSp ? "ok" : fs.value === "abs" ? "coin" : fs.value === "cbrt" ? "vert" : "saut";
      var LL = 2.2 * w;
      function sline(sl0, col, wd, dash){ var dx = LL / Math.sqrt(1 + sl0 * sl0), dy = sl0 * dx; D.line(c, U(a - dx), V(ya - dy), U(a + dx), V(ya + dy), col, wd, dash); }
      if (kind === "ok") sline(T.d(a), "rgba(36,119,90,.9)", 2.2, [7, 5]);
      if (kind === "vert") D.line(c, cx, cy - R, cx, cy + R, "rgba(36,119,90,.9)", 2.2, [7, 5]);
      if (isFinite(sl)) sline(sl, "rgba(224,122,31,.95)", 2.2); if (isFinite(sr)) sline(sr, "rgba(98,54,196,.9)", 2.2);
      ctx.strokeStyle = "#1d3270"; ctx.lineWidth = 3.4; ctx.lineJoin = "round"; ctx.beginPath(); on = false; prv = null;
      for (i = 0; i <= 400; i++){ xx = a - 1.1 * w + 2.2 * w * i / 400; yy = f(xx); var pyy = V(yy); if (prv !== null && Math.abs(pyy - prv) > R) on = false; pyy = mdCl(pyy, cy - 3 * R, cy + 3 * R); if (!on){ ctx.moveTo(U(xx), pyy); on = true; } else ctx.lineTo(U(xx), pyy); prv = pyy; }
      ctx.stroke();
      if (Math.abs(V(fl) - cy) < R) D.dot(c, U(a - h), V(fl), 5, P.orange); if (Math.abs(V(fr) - cy) < R) D.dot(c, U(a + h), V(fr), 5, P.violet);
      D.dot(c, cx, cy, 5.5, P.red);
      /* barre d'échelle */
      var bl = stp * k1, bxl = cx - bl / 2, byl = cy + R * 0.78; D.line(c, bxl, byl, bxl + bl, byl, "#2c3a4e", 2); D.line(c, bxl, byl - 4, bxl, byl + 4, "#2c3a4e", 2); D.line(c, bxl + bl, byl - 4, bxl + bl, byl + 4, "#2c3a4e", 2);
      mdTxt(c, stp >= 0.001 ? F(stp, Math.max(0, -Math.floor(Math.log10(stp) + 1e-9))) : mdSciT(stp, 0), cx, byl - 10, "#2c3a4e", 10, "center", {halo: "#fbf8ef"});
      /* vignettage et reflet */
      var vg = ctx.createRadialGradient(cx, cy, R * 0.62, cx, cy, R); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(10,10,20,.42)"); ctx.fillStyle = vg; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, PI * 1.1, PI * 1.38); ctx.lineWidth = R * 0.06; ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.stroke();
      ctx.restore();
      /* ∛x en 0, fort grossissement : la pente explose */
      if (kind === "vert" && n >= 2) mdTxt(c, "pente → ∞", cx + R * 0.42, cy - R * 0.5, P.red, Math.max(12, Math.min(16, R * 0.11)), "center", {w: 800, bg: "rgba(255,255,255,.9)"});
      /* molette de mise au point (grossissement) */
      if (kx){ var kg = ctx.createLinearGradient(kx - 11, 0, kx + 11, 0); kg.addColorStop(0, "#3a414b"); kg.addColorStop(0.45, "#c9d0d9"); kg.addColorStop(1, "#30363f");
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; D.rrect(c, kx - 11, cy - kh / 2, 22, kh, 7); ctx.fillStyle = kg; ctx.fill(); ctx.restore();
        ctx.save(); D.rrect(c, kx - 11, cy - kh / 2, 22, kh, 7); ctx.clip(); ctx.strokeStyle = "rgba(20,24,30,.45)"; ctx.lineWidth = 1.2; var off = (n * 40) % 7;
        for (var yk = cy - kh / 2 - 7 + off; yk < cy + kh / 2 + 7; yk += 7){ ctx.beginPath(); ctx.moveTo(kx - 11, yk); ctx.lineTo(kx + 11, yk); ctx.stroke(); } ctx.restore();
        var ky = cy + kh / 2 - n / 4 * kh; D.line(c, kx - 15, ky, kx + 15, ky, P.yellow, 3);
        mdTxt(c, "zoom", kx, cy - kh / 2 - 10, "#fff6e8", 10, "center", {halo: "rgba(60,35,15,.6)"}); }
      /* légende sous l'oculaire */
      var lgY = bot.y + bot.h - 11, items = [["#ff9a3c", "sécante gauche"], ["#b59bff", "sécante droite"], ["#5fd6a0", "tangente"]], tw = 0; ctx.font = "700 10.5px Mulish, system-ui, sans-serif";
      items.forEach(function(it){ tw += ctx.measureText(it[1]).width + 30; }); var lx0 = bot.x + (bot.w - tw) / 2;
      ctx.save(); ctx.fillStyle = "rgba(25,18,10,.72)"; D.rrect(c, lx0 - 8, lgY - 9, tw + 6, 18, 9); ctx.fill(); ctx.restore();
      items.forEach(function(it){ D.line(c, lx0, lgY, lx0 + 16, lgY, it[0], 3, it[0] === "#5fd6a0" ? [5, 3] : null); mdTxt(c, it[1], lx0 + 20, lgY, "#fff6e8", 10.5, "left"); lx0 += ctx.measureText(it[1]).width + 30; });
      /* écart à la tangente dans le champ (en % du champ) */
      var dev = 0; if (kind === "ok"){ var dA = T.d(a); for (i = 0; i <= 200; i++){ xx = a - w + 2 * w * i / 200; dev = Math.max(dev, Math.abs(f(xx) - ya - dA * (xx - a))); } dev = dev / (2 * w) * 100; }
      ro.set(0, "×" + mdBig(G, G < 10 ? 1 : 0));
      ro.set(1, isFinite(sl) ? (Math.abs(sl) >= 1000 ? S.sci(sl) : F(sl, 3)) : "—"); ro.set(2, isFinite(sr) ? (Math.abs(sr) >= 1000 ? S.sci(sr) : F(sr, 3)) : "—");
      ro.set(3, kind === "ok" ? "dérivable, f′(a) = " + F(T.d(a), 3) : kind === "coin" ? "point anguleux" : kind === "vert" ? "tangente verticale" : "discontinue");
      if (kind === "ok") nt.set("Au grossissement ×" + mdBig(G, G < 10 ? 1 : 0) + ", l'écart entre la courbe et sa tangente (verte) " + (dev >= 0.1 ? "vaut au plus " + F(dev, 1) : "est inférieur à 0,1") + " % de la largeur du champ. Plus on grossit, plus elle se confond avec la droite de pente f′(" + F(a, 2) + ") = " + F(T.d(a), 3) + " : les deux sécantes tendent vers la même pente.", dev < 1 ? "ok" : "");
      else if (kind === "coin") nt.set("|x| en 0 : à n'importe quel grossissement, on voit le même coin. Taux à gauche = −1, taux à droite = +1, quel que soit h : f′<sub>g</sub>(0) = −1 ≠ f′<sub>d</sub>(0) = 1. Continue, mais pas dérivable en 0.", "warn");
      else if (kind === "vert") nt.set("∛x en 0 : la fonction est continue et sa courbe sans coin, mais en grossissant elle se redresse : les pentes des sécantes valent 1/∛h² = " + (sl >= 1000 ? S.sci(sl) : F(sl, 2)) + " et explosent quand h → 0. Tangente verticale : pas de dérivée.", "warn");
      else nt.set("Saut en 0 : f(0) = 1 mais à gauche la courbe arrive en 0. Taux à droite = 1/2, taux à gauche = 1/2 + 1/h → +∞ : un morceau quitte le champ. Pas continue, donc pas dérivable (dérivable ⇒ continue).", "bad");
    });
    lp.play();
  }
});

/* =====================================================================
   2 ---- Règle de la chaîne : des engrenages qui multiplient les vitesses ----
   Engrenages non circulaires exacts : angle de la roue 1 = k·x, de la roue 2 = k·f(x),
   de la roue 3 = k·g(f(x)). Roulement sans glissement : r₁/r₂ = f′(x) au contact (r₁ + r₂ = d).
   ===================================================================== */
var MD2 = {
  rac: {n: "f(x) = x² et g(u) = √u", fn: "x²", gn: "√u", f: function(x){ return x * x; }, df: function(x){ return 2 * x; }, g: Math.sqrt, dg: function(u){ return 0.5 / Math.sqrt(u); }, x0: 0.5, x1: 1.7, xd: 1.1, cst: false},
  aff: {n: "f(x) = 2x et g(u) = u/3", fn: "2x", gn: "u/3", f: function(x){ return 2 * x; }, df: function(){ return 2; }, g: function(u){ return u / 3; }, dg: function(){ return 1 / 3; }, x0: 0, x1: 1.5, xd: 0.6, cst: true},
  sin: {n: "f(x) = sin x et g(u) = eᵘ", fn: "sin x", gn: "eᵘ", f: Math.sin, df: Math.cos, g: Math.exp, dg: Math.exp, x0: 0, x1: 1.3, xd: 0.5, cst: false},
  ln:  {n: "f(x) = ln x et g(u) = (u + 1)²", fn: "ln x", gn: "(u + 1)²", f: Math.log, df: function(x){ return 1 / x; }, g: function(u){ return (u + 1) * (u + 1); }, dg: function(u){ return 2 * (u + 1); }, x0: 1, x1: 3, xd: 1.6, cst: false}
};
/* profil d'une paire de roues (corps : points [x, y] dans le repère de chaque roue) */
function mdPair(ang1, ang2, ratio, t0, t1, k, d, A1, A2, sgn, full, p0){
  var r1 = [], r2 = [], ph1 = [], ph2 = [], ss = [0], i, N, a10 = ang1(t0), a20 = ang2(t0);
  function tw(z){ return mdCl(1.8 * Math.sin(2 * PI * z), -1, 1); }
  if (full){
    var rho = ratio(t0), R1 = d * rho / (1 + rho), R2 = d / (1 + rho), ns = Math.max(8, Math.round(2 * PI * Math.min(R1, R2) / p0)), p = 2 * PI * Math.min(R1, R2) / ns, Am = 0.32 * p;
    N = Math.round(2 * PI * Math.max(R1, R2) / p * 16);
    var o1 = [], o2 = [];
    for (i = 0; i < N; i++){ var u = i / N * 2 * PI, s1 = R1 * u, s2 = R2 * u, q1 = R1 + Am * tw(s1 / p), q2 = R2 - Am * tw(s2 / p), f1 = A1 - sgn * u, f2 = A2 + sgn * u;
      o1.push([q1 * Math.cos(f1), q1 * Math.sin(f1)]); o2.push([q2 * Math.cos(f2), q2 * Math.sin(f2)]); }
    return {g1: o1, g2: o2, rmax1: R1 + Am, rmax2: R2 + Am, A: Am};
  }
  /* secteurs dentés : échantillonnage fin, longueur d'arc commune */
  var Nc = 400; N = Nc; var tt = [];
  for (i = 0; i <= N; i++){ var t = t0 + (t1 - t0) * i / N, rh = ratio(t); tt.push(t); r1.push(d * rh / (1 + rh)); r2.push(d / (1 + rh)); ph1.push(A1 - sgn * k * (ang1(t) - a10)); ph2.push(A2 + sgn * k * (ang2(t) - a20)); }
  for (i = 1; i <= N; i++){ var l1 = Math.hypot(r1[i] * Math.cos(ph1[i]) - r1[i - 1] * Math.cos(ph1[i - 1]), r1[i] * Math.sin(ph1[i]) - r1[i - 1] * Math.sin(ph1[i - 1])), l2 = Math.hypot(r2[i] * Math.cos(ph2[i]) - r2[i - 1] * Math.cos(ph2[i - 1]), r2[i] * Math.sin(ph2[i]) - r2[i - 1] * Math.sin(ph2[i - 1])); ss.push(ss[i - 1] + (l1 + l2) / 2); }
  var Ltot = ss[N], nt = Math.max(4, Math.round(Ltot / p0)), pp = Ltot / nt, Am2 = 0.32 * pp;
  /* rééchantillonnage : 16 points par dent */
  var M = nt * 16, g1 = [], g2 = [], j = 0, mn1 = 9, mn2 = 9, mx1 = 0, mx2 = 0;
  for (i = 0; i <= M; i++){ var sv = Ltot * i / M; while (j < N - 1 && ss[j + 1] < sv) j++; var fr = (sv - ss[j]) / Math.max(1e-12, ss[j + 1] - ss[j]);
    var R1i = r1[j] + (r1[j + 1] - r1[j]) * fr, R2i = r2[j] + (r2[j + 1] - r2[j]) * fr, F1 = ph1[j] + (ph1[j + 1] - ph1[j]) * fr, F2 = ph2[j] + (ph2[j + 1] - ph2[j]) * fr, tv = tw(sv / pp);
    var Q1 = R1i + Am2 * tv, Q2 = R2i - Am2 * tv; g1.push([Q1 * Math.cos(F1), Q1 * Math.sin(F1)]); g2.push([Q2 * Math.cos(F2), Q2 * Math.sin(F2)]);
    mn1 = Math.min(mn1, R1i); mn2 = Math.min(mn2, R2i); mx1 = Math.max(mx1, Q1); mx2 = Math.max(mx2, Q2); }
  /* fermeture du corps par un arc de petit rayon */
  function close(g, f0, f1, rb){ var dir = f1 > f0 ? 1 : -1, end = f0 + dir * 2 * PI, nA = 60; for (var q = 1; q < nA; q++){ var an = f1 + (end - f1) * q / nA; g.push([rb * Math.cos(an), rb * Math.sin(an)]); } }
  close(g1, ph1[0], ph1[N], Math.max(0.1, mn1 - 2.2 * Am2)); close(g2, ph2[0], ph2[N], Math.max(0.1, mn2 - 2.2 * Am2));
  return {g1: g1, g2: g2, rmax1: mx1, rmax2: mx2, A: Am2};
}
function mdShade(hex, f){ var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, c = function(v){ return Math.max(0, Math.min(255, Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f))); }; return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")"; }
SFA.sim({
  id: "ma-chaine-engrenages", ch: "c03", tag: "Règle de la chaîne",
  titre: "La règle de la chaîne : des engrenages qui multiplient les vitesses",
  resume: "Trois roues dentées en 3D : la roue 1 tourne de x, la roue 2 de f(x), la roue 3 de g(f(x)). La roue 2 va f′(x) fois plus vite que la 1, la roue 3 g′(f(x)) fois plus vite que la 2 : les rapports se multiplient.",
  but: "Tourne la manivelle rouge de la roue 1 à la souris (ou laisse-la tourner) ; glisse ailleurs dans la scène pour faire pivoter le montage. La roue 1 tourne d'un angle k·x ; la roue 2 tourne de k·f(x) en sens inverse (deux roues engrenées tournent en sens contraires), la roue 3 de k·g(f(x)) dans le sens de la roue 1, avec le même k. Le montage suppose f′ > 0 et g′ > 0 (f et g croissantes), sinon une roue devrait changer de sens. Les roues ne sont pas rondes : là où f′(x) est grand, la roue 1 est grande au contact et la roue 2 petite, donc la 2 tourne vite. Compare les trois pentes en bas.",
  aRetenir: "Règle de la chaîne : (g ∘ f)′(x) = g′(f(x)) · f′(x). On dérive la fonction extérieure g au point image f(x), puis on multiplie par la dérivée de la fonction intérieure f. Les taux de variation s'enchaînent comme les rapports de vitesses d'un train d'engrenages : |ω₂|/|ω₁| = f′(x), |ω₃|/|ω₂| = g′(f(x)), donc |ω₃|/|ω₁| = g′(f(x)) · f′(x).",
  piege: "La dérivée extérieure s'évalue en f(x), pas en x : avec f(x) = x² et g(u) = √u, g′(x) · f′(x) = 2x/(2√x) = √x, alors que (√(x²))′ = 1 pour x > 0 : il faut g′(f(x)) · f′(x) = 2x/(2x) = 1. Et l'on multiplie les dérivées, on ne les additionne pas.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.98}); mdRatio(c, 0.98, 1.5, 0.82); c.cv.style.touchAction = "none";
    var st = {yaw: -0.55, pitch: 0.78, grab: null, px: 0, py: 0, a0: 0, x0: 0, ph: 0.25, dir: 1, geo: null, key: ""};
    var ps = k.select("Fonctions f (intérieure) et g (extérieure)", [["rac", "f(x) = x², g(u) = √u"], ["aff", "f(x) = 2x, g(u) = u/3 (roues rondes)"], ["sin", "f(x) = sin x, g(u) = eᵘ"], ["ln", "f(x) = ln x, g(u) = (u + 1)²"]], "rac", function(v){ var T = MD2[v]; xs.el.min = T.x0; xs.el.max = T.x1; xs.set(T.xd); st.ph = (T.xd - T.x0) / (T.x1 - T.x0) / 2; });
    var xs = k.slider("x (angle de la roue 1 : k·x)", 0.5, 1.7, 0.01, 1.1, "");
    var au = k.toggle("La manivelle tourne toute seule", true);
    k.button("Vue de dessus", function(){ st.yaw = -0.0001; st.pitch = 1.5; }); k.button("Vue en 3D", function(){ st.yaw = -0.55; st.pitch = 0.78; });
    var ro = k.readouts(["x → u = f(x) → y = g(u)", "f′(x) = |ω₂|/|ω₁|", "g′(f(x)) = |ω₃|/|ω₂|", "(g ∘ f)′(x) = |ω₃|/|ω₁|"]), nt = k.note("", "");
    var labs = [], Dd = 1, ZA = 0.56, ZB = 0.3, TH = 0.1, O = [[-Dd, 0], [0, 0], [Dd, 0]], cam = {}, sceneH = 0, crank = null;
    function geo(){ var key = ps.value; if (st.key === key && st.geo) return st.geo; var T = MD2[key], u0 = T.f(T.x0), u1 = T.f(T.x1), y0 = T.g(u0), y1 = T.g(u1);
      var kk = 0.9 * 2 * PI / Math.max(T.x1 - T.x0, u1 - u0, y1 - y0);
      var mA = mdPair(function(x){ return x; }, T.f, T.df, T.x0, T.x1, kk, Dd, 0, PI, 1, T.cst, 0.105);
      var mB = mdPair(function(u){ return u; }, T.g, T.dg, u0, u1, kk, Dd, 0, PI, -1, T.cst, 0.105);
      st.key = key; st.geo = {k: kk, u0: u0, y0: y0, mA: mA, mB: mB}; return st.geo; }
    function camSet(x, y, w, h){ var cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch), Dc = 8; var f = Math.min(w * 0.97 / 3.95, h * 0.96 / (2.6 * sp + 0.75 * cp)) * Dc;
      cam = {cx: x + w / 2, cy: y + h * 0.5 + 0.1 * cp * f / Dc, f: f, Dc: Dc, cyw: cy, syw: sy, cp: cp, sp: sp}; }
    function pr(x, y, z){ var C = cam, xr = x * C.cyw - y * C.syw, yr = x * C.syw + y * C.cyw, dep = C.Dc + yr * C.cp - (z - 0.3) * C.sp, s = C.f / Math.max(0.5, dep); return [C.cx + xr * s, C.cy - ((z - 0.3) * C.cp + yr * C.sp) * s, dep]; }
    function unpr(X, Y, h){ var C = cam, a = (X - C.cx) / C.f, b = (C.cy - Y) / C.f, z = h - 0.3, den = C.sp - b * C.cp; if (Math.abs(den) < 1e-6) return null; var yr = (b * (C.Dc - z * C.sp) - z * C.cp) / den, dep = C.Dc + yr * C.cp - z * C.sp, xr = a * dep; return [xr * C.cyw + yr * C.syw, -xr * C.syw + yr * C.cyw]; }
    function world(pts, o, rot){ var cr = Math.cos(rot), sr = Math.sin(rot); return pts.map(function(q){ return [o[0] + q[0] * cr - q[1] * sr, o[1] + q[0] * sr + q[1] * cr]; }); }
    function path(ctx, w2, z){ ctx.beginPath(); for (var i = 0; i < w2.length; i++){ var q = pr(w2[i][0], w2[i][1], z); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.closePath(); }
    function cyl(ctx, x, y, z0, z1, r, col){ var a = pr(x, y, z0), b = pr(x, y, z1), s = Math.abs(pr(x + r, y, z1)[0] - pr(x - r, y, z1)[0]) / 2 + 1.2, rr = Math.max(s, Math.hypot(pr(x + r * cam.cyw, y - r * cam.syw, z1)[0] - b[0], 0)), ey = rr * cam.sp;
      var g = ctx.createLinearGradient(b[0] - rr, 0, b[0] + rr, 0); g.addColorStop(0, mdShade(col, 0.45)); g.addColorStop(0.4, mdShade(col, 1.35)); g.addColorStop(1, mdShade(col, 0.4));
      ctx.beginPath(); ctx.moveTo(a[0] - rr, a[1]); ctx.lineTo(b[0] - rr, b[1]); ctx.ellipse(b[0], b[1], rr, Math.max(0.5, ey), 0, PI, 0, false); ctx.lineTo(a[0] + rr, a[1]); ctx.ellipse(a[0], a[1], rr, Math.max(0.5, ey), 0, 0, PI, false); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.ellipse(b[0], b[1], rr, Math.max(0.5, ey), 0, 0, 7); ctx.fillStyle = mdShade(col, 1.2); ctx.fill(); }
    function gear(ctx, pts, o, rot, z0, z1, col, lab, labCol){ var w2 = world(pts, o, rot), L = 6, i;
      for (i = 0; i <= L; i++){ path(ctx, w2, z0 + (z1 - z0) * i / L); ctx.fillStyle = mdShade(col, 0.42 + 0.22 * i / L); ctx.fill(); }
      var a = pr(o[0] - 0.9, o[1] + 0.9, z1), b = pr(o[0] + 0.9, o[1] - 0.9, z1), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, mdShade(col, 1.45)); g.addColorStop(0.5, col); g.addColorStop(1, mdShade(col, 0.72));
      path(ctx, w2, z1); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 0.8; ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.stroke();
      /* gorge décorative et moyeu */
      ctx.save(); ctx.beginPath(); for (i = 0; i <= 40; i++){ var an = i / 40 * 2 * PI, q = pr(o[0] + 0.115 * Math.cos(an), o[1] + 0.115 * Math.sin(an), z1); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.fillStyle = mdShade(col, 0.6); ctx.fill(); ctx.restore();
      cyl(ctx, o[0], o[1], z1, z1 + 0.05, 0.05, "#8e99a8");
      /* repère tournant (trait radial) pour voir la rotation */
      var m1 = pr(o[0] + 0.13 * Math.cos(rot), o[1] + 0.13 * Math.sin(rot), z1), m2 = pr(o[0] + 0.3 * Math.cos(rot), o[1] + 0.3 * Math.sin(rot), z1); D.line(c, m1[0], m1[1], m2[0], m2[1], "rgba(255,255,255,.85)", 2.4);
      if (lab){ var t = pr(o[0], o[1], z1 + 0.05); labs.push([lab, t[0], t[1] - 13, labCol]); } }
    function shadow(ctx, pts, o, rot, z){ var w2 = world(pts, o, rot).map(function(q){ return [q[0] + 0.22 * z, q[1] - 0.16 * z]; }); path(ctx, w2, 0.001); ctx.fillStyle = "rgba(40,20,5,.22)"; ctx.fill(); }
    /* arc fléché (vitesse) autour d'un axe, sur la face du dessus */
    function speedArc(ctx, o, z, r, rel, sens, col){ var span = mdCl(0.6 * Math.abs(rel), 0.12, 5.2), a0 = 1.9, n = 30, pts = []; for (var i = 0; i <= n; i++){ var an = a0 + sens * span * i / n; pts.push(pr(o[0] + r * Math.cos(an), o[1] + r * Math.sin(an), z)); }
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 6; ctx.beginPath(); pts.forEach(function(q, i){ i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); var e = pts[n], e0 = pts[n - 2]; D.arrow(c, e0[0], e0[1], e[0] + (e[0] - e0[0]) * 0.6, e[1] + (e[1] - e0[1]) * 0.6, col, 3); }
    /* petit graphe avec point et tangente */
    function mini(b, fn, dfn, a0, a1, t, title, sub, col){ var ctx = c.ctx; D.panel(c, b.x + 3, b.y + 3, b.w - 6, b.h - 6, {shadow: false, fill: "rgba(255,255,255,.97)"});
      var L = b.x + 30, R = b.x + b.w - 10, T = b.y + 34, B = b.y + b.h - 22, lo = 1e9, hi = -1e9, i, v;
      for (i = 0; i <= 80; i++){ v = fn(a0 + (a1 - a0) * i / 80); lo = Math.min(lo, v); hi = Math.max(hi, v); } var pad = (hi - lo) * 0.12 + 1e-6; lo -= pad; hi += pad;
      var X = function(x){ return L + (x - a0) / (a1 - a0) * (R - L); }, Y = function(y){ return B - (y - lo) / (hi - lo) * (B - T); };
      ctx.save(); ctx.strokeStyle = "#e6eaf0"; ctx.lineWidth = 1; ctx.beginPath(); var sx = mdStep(a1 - a0, 3), sy = mdStep(hi - lo, 3);
      ctx.font = "600 9.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#7b8694"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (v = Math.ceil(a0 / sx - 1e-9) * sx; v <= a1 + 1e-9; v += sx){ ctx.moveTo(X(v), T); ctx.lineTo(X(v), B); ctx.fillText(F(v, sx < 1 ? 1 : 0), X(v), B + 3); }
      ctx.textAlign = "right"; ctx.textBaseline = "middle"; for (v = Math.ceil(lo / sy - 1e-9) * sy; v <= hi + 1e-9; v += sy){ ctx.moveTo(L, Y(v)); ctx.lineTo(R, Y(v)); ctx.fillText(F(v, sy < 1 ? 1 : 0), L - 4, Y(v)); }
      ctx.stroke(); ctx.strokeStyle = "#a3adba"; ctx.beginPath(); ctx.moveTo(L, T - 2); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      ctx.beginPath(); ctx.rect(L, T - 4, R - L, B - T + 8); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); for (i = 0; i <= 120; i++){ var xx = a0 + (a1 - a0) * i / 120; i ? ctx.lineTo(X(xx), Y(fn(xx))) : ctx.moveTo(X(xx), Y(fn(xx))); } ctx.stroke();
      var ft = fn(t), sl = dfn(t), hw = (a1 - a0) * 0.22; D.line(c, X(t - hw), Y(ft - sl * hw), X(t + hw), Y(ft + sl * hw), P.amber, 2.2); ctx.restore();
      D.dot(c, X(t), Y(ft), 4.8, P.red);
      mdTxt(c, title, b.x + 12, b.y + 15, col, 11, "left", {math: true}); mdTxt(c, sub, b.x + 12, b.y + 28, P.amber, 10, "left"); }
    var lp = k.loop(function(dt){ if (au.value && st.grab !== "crank"){ var T = MD2[ps.value], g0 = geo(), span = T.x1 - T.x0, v = 0.6 / g0.k / span; st.ph += dt * v * st.dir; if (st.ph > 1){ st.ph = 1; st.dir = -1; } if (st.ph < 0){ st.ph = 0; st.dir = 1; } xs.set(T.x0 + span * (0.02 + 0.96 * st.ph)); } k.redraw(); });
    c.pointer(function(t, p){ var T = MD2[ps.value], g0 = geo();
      if (t === "down"){ st.grab = "view"; st.px = p.x; st.py = p.y;
        if (crank && Math.hypot(p.x - crank[0], p.y - crank[1]) < 26) st.grab = "crank";
        else { var q = unpr(p.x, p.y, ZA + TH / 2); if (q && Math.hypot(q[0] - O[0][0], q[1] - O[0][1]) < g0.mA.rmax1 + 0.05) st.grab = "crank"; }
        if (p.y > sceneH) st.grab = null;
        if (st.grab === "crank"){ var q2 = unpr(p.x, p.y, ZA + TH / 2 + 0.08); st.a0 = q2 ? Math.atan2(q2[1] - O[0][1], q2[0] - O[0][0]) : 0; st.x0 = xs.value; au.set(false); } }
      else if (t === "drag" && st.grab === "view"){ st.yaw += (p.x - st.px) * 0.008; st.pitch = mdCl(st.pitch + (p.y - st.py) * 0.006, 0.35, 1.5); st.px = p.x; st.py = p.y; }
      else if (t === "drag" && st.grab === "crank"){ var q3 = unpr(p.x, p.y, ZA + TH / 2 + 0.08); if (q3){ var an = Math.atan2(q3[1] - O[0][1], q3[0] - O[0][0]), da = an - st.a0; while (da > PI) da -= 2 * PI; while (da < -PI) da += 2 * PI; st.a0 = an; var nx = mdCl(xs.value + da / g0.k, T.x0, T.x1); st.dir = da >= 0 ? 1 : -1; xs.set(nx); st.ph = (nx - T.x0) / (T.x1 - T.x0); } }
      else if (t === "up") st.grab = null;
      if (t === "move") c.cv.style.cursor = crank && Math.hypot(p.x - crank[0], p.y - crank[1]) < 26 ? "grab" : p.y < sceneH ? "move" : "default";
      if (t !== "move") k.redraw(); });
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, T = MD2[ps.value], g0 = geo(), x = mdCl(xs.value, T.x0, T.x1), u = T.f(x), y = T.g(u), fp = T.df(x), gp = T.dg(u), kk = g0.k;
      var mob = W < 460, gH = mob ? Math.round(H * 0.42) : Math.round(H * 0.3); sceneH = H - gH; c.clear(); labs = [];
      /* décor : mur d'atelier (panneau perforé) */
      var bg = ctx.createLinearGradient(0, 0, 0, sceneH); bg.addColorStop(0, "#3d4f66"); bg.addColorStop(1, "#24303f"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, sceneH);
      ctx.fillStyle = "rgba(255,255,255,.06)"; for (var py = 14; py < sceneH; py += 18) for (var px = 10 + (py / 18 % 2) * 9; px < W; px += 18){ ctx.beginPath(); ctx.arc(px, py, 1.6, 0, 7); ctx.fill(); }
      camSet(0, 26, W, sceneH - 30);
      /* plateau en bois (boîte) */
      var bx0 = -2.05, bx1 = 2.05, by0 = -1.05, by1 = 1.05, bz0 = -0.1, bz1 = 0, cn = [[bx0, by0], [bx1, by0], [bx1, by1], [bx0, by1]];
      var sides = [[0, 1], [1, 2], [2, 3], [3, 0]].map(function(e){ var a = cn[e[0]], b = cn[e[1]], m = pr((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.05); return {e: e, dep: m[2]}; }).sort(function(p1, p2){ return p2.dep - p1.dep; });
      sides.forEach(function(sd){ var a = cn[sd.e[0]], b = cn[sd.e[1]], q = [pr(a[0], a[1], bz0), pr(b[0], b[1], bz0), pr(b[0], b[1], bz1), pr(a[0], a[1], bz1)]; ctx.beginPath(); q.forEach(function(v, i){ i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]); }); ctx.closePath(); ctx.fillStyle = "#6b4526"; ctx.fill(); });
      var tq = cn.map(function(v){ return pr(v[0], v[1], bz1); }), wg = ctx.createLinearGradient(tq[0][0], tq[0][1], tq[2][0], tq[2][1]); wg.addColorStop(0, "#d3a56f"); wg.addColorStop(1, "#a57444");
      ctx.beginPath(); tq.forEach(function(v, i){ i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]); }); ctx.closePath(); ctx.fillStyle = wg; ctx.fill();
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(90,50,20,.16)"; ctx.lineWidth = 1; for (var gi = 0; gi < 14; gi++){ var yy = by0 + (by1 - by0) * (gi + 0.5) / 14; ctx.beginPath(); for (var xx = bx0; xx <= bx1 + 0.01; xx += 0.2){ var q = pr(xx, yy + 0.02 * Math.sin(xx * 3 + gi), 0); xx === bx0 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke(); } ctx.restore();
      /* rotations des roues */
      var r1 = kk * (x - T.x0), r2 = -kk * (u - g0.u0), r3 = kk * (y - g0.y0);
      shadow(ctx, g0.mB.g1, O[1], r2, ZB); shadow(ctx, g0.mB.g2, O[2], r3, ZB); shadow(ctx, g0.mA.g1, O[0], r1, ZA); shadow(ctx, g0.mA.g2, O[1], r2, ZA);
      /* étage bas : roue 2 (couronne B), roue 3, axe de la roue 1 */
      var low = [{o: O[1], d: function(){ cyl(ctx, 0, 0, 0, ZB - TH / 2, 0.05, "#8e99a8"); gear(ctx, g0.mB.g1, O[1], r2, ZB - TH / 2, ZB + TH / 2, "#93a3b6"); }},
        {o: O[2], d: function(){ cyl(ctx, Dd, 0, 0, ZB - TH / 2, 0.05, "#8e99a8"); gear(ctx, g0.mB.g2, O[2], r3, ZB - TH / 2, ZB + TH / 2, "#c4743f", "3", "#8f4a1f"); }},
        {o: O[0], d: function(){ cyl(ctx, -Dd, 0, 0, ZA - TH / 2, 0.05, "#8e99a8"); }}];
      low.sort(function(a, b){ return pr(b.o[0], b.o[1], 0)[2] - pr(a.o[0], a.o[1], 0)[2]; }).forEach(function(o){ o.d(); });
      /* rayons au contact (étage bas) */
      var cB = g0.mB, rcB = Dd * gp / (1 + gp), pc = pr(rcB, 0, ZB + TH / 2), p2 = pr(0, 0, ZB + TH / 2), p3 = pr(Dd, 0, ZB + TH / 2);
      D.line(c, p2[0], p2[1], pc[0], pc[1], "rgba(244,197,66,.95)", 2.4); D.line(c, pc[0], pc[1], p3[0], p3[1], "rgba(120,220,255,.95)", 2.4); D.glow(c, pc[0], pc[1], 12, "#f4c542", 0.7);
      speedArc(ctx, O[2], ZB + TH / 2, 0.2, fp * gp, st.dir, "#ffcf8a");
      /* étage haut : roue 1 (manivelle), roue 2 (couronne A) */
      cyl(ctx, 0, 0, ZB + TH / 2, ZA - TH / 2, 0.05, "#8e99a8");
      var high = [{o: O[0], d: function(){ gear(ctx, g0.mA.g1, O[0], r1, ZA - TH / 2, ZA + TH / 2, "#cfa64a", "1", "#7a5a12");
          /* manivelle */
          var ca = r1 + PI * 0.75, Lc = Math.min(0.42, g0.mA.rmax1 * 0.9 + 0.12), e = [O[0][0] + Lc * Math.cos(ca), O[0][1] + Lc * Math.sin(ca)], zc = ZA + TH / 2 + 0.07;
          var q0 = pr(O[0][0], O[0][1], zc), q1 = pr(e[0], e[1], zc); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#3a414b"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); ctx.strokeStyle = "#9aa4b1"; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
          cyl(ctx, e[0], e[1], zc, zc + 0.2, 0.055, "#c0392b"); var kt = pr(e[0], e[1], zc + 0.2); crank = kt; D.glow(c, kt[0], kt[1], 18, "#f4c542", 0.35); }},
        {o: O[1], d: function(){ gear(ctx, g0.mA.g2, O[1], r2, ZA - TH / 2, ZA + TH / 2, "#a9b8ca", "2", "#3f4e61"); }}];
      high.sort(function(a, b){ return pr(b.o[0], b.o[1], 0)[2] - pr(a.o[0], a.o[1], 0)[2]; }).forEach(function(o){ o.d(); });
      var rcA = Dd * fp / (1 + fp), qa = pr(-Dd + rcA, 0, ZA + TH / 2), qo1 = pr(-Dd, 0, ZA + TH / 2), qo2 = pr(0, 0, ZA + TH / 2);
      D.line(c, qo1[0], qo1[1], qa[0], qa[1], "rgba(244,197,66,.95)", 2.4); D.line(c, qa[0], qa[1], qo2[0], qo2[1], "rgba(120,220,255,.95)", 2.4); D.glow(c, qa[0], qa[1], 12, "#f4c542", 0.7);
      speedArc(ctx, O[0], ZA + TH / 2, 0.2, 1, st.dir, "#ffe08a"); speedArc(ctx, O[1], ZA + TH / 2, 0.2, fp, -st.dir, "#cfe3ff");
      labs.forEach(function(l){ mdTxt(c, l[0], l[1], l[2], "#fff", 11, "center", {bg: l[3]}); });
      /* vitesses de rotation près des roues (valeurs absolues : les sens alternent) */
      var wl = [["|ω₁| = 1", O[0], ZA, "right", "#7a5a12"], ["|ω₂| = f′(x)", O[1], ZA, "center", "#3f4e61"], ["|ω₃| = g′(f(x))·f′(x)", O[2], ZB, "left", "#8f4a1f"]];
      var wfs = mob ? 9.5 : 10.5, wPlaced = [], yMax = sceneH - (W < 700 ? 32 : 20) - 9; ctx.font = "700 " + wfs + "px Mulish, system-ui, sans-serif";
      /* sous le moyeu, sinon au-dessus ; jamais sur une autre étiquette ni sur la légende du bas */
      wl.forEach(function(it){ var q = pr(it[1][0], it[1][1], it[2] + TH / 2 + 0.05), dx = it[3] === "right" ? 14 : it[3] === "left" ? -14 : 0, tw = ctx.measureText(it[0]).width + 10;
        [q[1] + 20, q[1] - 34, q[1] + 40].some(function(yy){ var x0 = it[3] === "right" ? q[0] + dx - tw : it[3] === "left" ? q[0] + dx : q[0] - tw / 2, r = {x: x0 - 2, y: yy - 10, w: tw + 4, h: 20};
          if (yy > yMax || yy < 34 || r.x < 2 || r.x + r.w > W - 2 || wPlaced.some(function(o){ return r.x < o.x + o.w && o.x < r.x + r.w && r.y < o.y + o.h && o.y < r.y + r.h; })) return false;
          wPlaced.push(r); mdTxt(c, it[0], q[0] + dx, yy, "#fff", wfs, it[3], {bg: "rgba(20,28,40,.78)"}); return true; }); });
      /* bandeau du haut : les trois valeurs */
      var chips = [["1", "x = " + F(x, 3), "#7a5a12"], ["2", "u = " + T.fn + " = " + F(u, 3), "#3f4e61"], ["3", "y = " + T.gn + " = " + F(y, 3), "#8f4a1f"]];
      ctx.font = "700 11px Mulish, system-ui, sans-serif"; var tot = 0, ws = chips.map(function(ch){ var wv = ctx.measureText(ch[1]).width + 30; tot += wv; return wv; }), gap = 6, sc = Math.min(1, (W - 12 - gap * 2) / tot), cx0 = (W - (tot * sc + gap * 2)) / 2;
      chips.forEach(function(ch, i){ var wv = ws[i] * sc; ctx.save(); D.rrect(c, cx0, 5, wv, 20, 10); ctx.fillStyle = "rgba(255,255,255,.93)"; ctx.fill(); ctx.restore(); D.dot(c, cx0 + 10, 15, 7, ch[2]); mdTxt(c, ch[0], cx0 + 10, 15.5, "#fff", 9.5); mdTxt(c, ch[1], cx0 + 21, 15, ch[2], sc < 1 ? 10 : 11, "left"); cx0 += wv + gap; });
      var cap1 = "rayons au contact : r₁/r₂ = f′(x)", cap2 = "flèches : vitesses (les sens alternent, seules les vitesses comptent)";
      if (W < 700){ mdTxt(c, cap1, W / 2, sceneH - 23, "#e9eef5", mob ? 9.5 : 10.5, "center", {halo: "rgba(20,28,40,.8)"}); mdTxt(c, cap2, W / 2, sceneH - 9, "#e9eef5", mob ? 9.5 : 10.5, "center", {halo: "rgba(20,28,40,.8)"}); }
      else mdTxt(c, cap1 + "  ·  " + cap2, W / 2, sceneH - 10, "#e9eef5", 10.5, "center", {halo: "rgba(20,28,40,.8)"});
      /* graphes */
      var gy = sceneH, b1, b2, b3; ctx.fillStyle = "#eef2f7"; ctx.fillRect(0, gy, W, gH);
      if (mob){ var hh = gH / 2; b1 = {x: 0, y: gy, w: W / 2, h: hh}; b2 = {x: W / 2, y: gy, w: W / 2, h: hh}; b3 = {x: 0, y: gy + hh, w: W, h: gH - hh}; }
      else { b1 = {x: 0, y: gy, w: W / 3, h: gH}; b2 = {x: W / 3, y: gy, w: W / 3, h: gH}; b3 = {x: 2 * W / 3, y: gy, w: W - 2 * W / 3, h: gH}; }
      mini(b1, T.f, T.df, T.x0, T.x1, x, "u = f(x) = " + T.fn, "pente f′(x) = " + F(fp, 3), "#5a6f8c");
      mini(b2, T.g, T.dg, g0.u0, T.f(T.x1), u, "y = g(u) = " + T.gn, "pente g′(u) = " + F(gp, 3), "#8f4a1f");
      mini(b3, function(t){ return T.g(T.f(t)); }, function(t){ return T.dg(T.f(t)) * T.df(t); }, T.x0, T.x1, x, "y = g(f(x))", "pente = " + F(gp, 3) + " × " + F(fp, 3) + " ≈ " + F(gp * fp, 3), "#24775a");
      ro.set(0, F(x, 3) + " → " + F(u, 3) + " → " + F(y, 3)); ro.set(1, F(fp, 3)); ro.set(2, F(gp, 3)); ro.set(3, F(gp * fp, 3));
      var extra = ps.value === "rac" ? " Ici g(f(x)) = √(x²) = x : la roue 3 suit exactement la roue 1, alors que la roue 2 accélère et ralentit." : ps.value === "aff" ? " Fonctions affines : rapports constants, ce sont des engrenages ordinaires (roues rondes)." : "";
      nt.set("Roue 2 : f′(x) = " + F(fp, 3) + " fois la vitesse de la roue 1. Roue 3 : g′(f(x)) = g′(" + F(u, 3) + ") = " + F(gp, 3) + " fois la vitesse de la roue 2. Donc (g ∘ f)′(" + F(x, 3) + ") = " + F(gp, 3) + " × " + F(fp, 3) + " ≈ " + F(gp * fp, 3) + "." + extra, "");
    });
    lp.play();
  }
});

/* =====================================================================
   3 ---- L'élasticité de la demande : quand baisser le prix rapporte ----
   ===================================================================== */
/* repère simple dans une boîte : graduations « rondes », jamais de pas nul */
function mdAx(c, b, x0, x1, y0, y1, xl, yl, o){ o = o || {}; var ctx = c.ctx, L = b.x + (o.l || 40), R = b.x + b.w - (o.r || 12), T = b.y + (o.t || 18), B = b.y + b.h - (o.b || 22), ax = {L: L, R: R, T: T, B: B};
  ax.X = function(x){ return L + (x - x0) / (x1 - x0) * (R - L); }; ax.Y = function(y){ return B - (y - y0) / (y1 - y0) * (B - T); }; ax.ix = function(px){ return x0 + (px - L) / (R - L) * (x1 - x0); };
  var sx = mdStep(x1 - x0, o.nx || 5), sy = mdStep(y1 - y0, o.ny || 4), v, n = 0; ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "#edf0f4"; ctx.beginPath();
  ctx.font = "600 9.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#7b8694"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  for (v = Math.ceil(x0 / sx - 1e-9) * sx; v <= x1 + 1e-9 && n < 60; v += sx, n++){ ctx.moveTo(ax.X(v), T); ctx.lineTo(ax.X(v), B); if (!o.noXlab && (!xl || ax.X(v) < R - 34)) ctx.fillText(F(v, sx < 1 ? 1 : 0), ax.X(v), B + 3); }
  ctx.textAlign = "right"; ctx.textBaseline = "middle"; n = 0;
  for (v = Math.ceil(y0 / sy - 1e-9) * sy; v <= y1 + 1e-9 && n < 60; v += sy, n++){ ctx.moveTo(L, ax.Y(v)); ctx.lineTo(R, ax.Y(v)); ctx.fillText(mdBig(v, sy < 1 ? 1 : 0), L - 4, ax.Y(v)); }
  ctx.stroke(); ctx.strokeStyle = "#9aa5b3"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(L, T - 4); ctx.lineTo(L, B); ctx.lineTo(R + 4, B); ctx.stroke();
  ctx.font = "700 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(yl, L + 6, T - 3);
  if (xl){ ctx.textAlign = "right"; ctx.textBaseline = "top"; ctx.fillText(xl, R + 4, B + 3); } ctx.restore(); return ax; }
/* un client (silhouette en volume) ; s = échelle, ph = phase du balancement */
function mdPerson(ctx, x, y, s, col, skin, ph, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha = al; var b = Math.sin(ph) * 1.5 * s;
  ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x, y, 9 * s, 2.6 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#2f3542"; ctx.fillRect(x - 5 * s, y - 15 * s, 3.6 * s, 15 * s); ctx.fillRect(x + 1.4 * s, y - 15 * s, 3.6 * s, 15 * s);
  var g = ctx.createLinearGradient(x - 8 * s, 0, x + 8 * s, 0); g.addColorStop(0, mdShade(col, 1.25)); g.addColorStop(1, mdShade(col, 0.7));
  ctx.fillStyle = g; D.rrect({ctx: ctx}, x - 7.5 * s, y - 33 * s + b, 15 * s, 20 * s, 6 * s); ctx.fill();
  var hg = ctx.createRadialGradient(x - 2 * s, y - 40 * s + b, 1, x, y - 38 * s + b, 7 * s); hg.addColorStop(0, mdShade(skin, 1.2)); hg.addColorStop(1, mdShade(skin, 0.8));
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(x, y - 38.5 * s + b, 5.8 * s, 0, 7); ctx.fill();
  ctx.fillStyle = "#3b2a1e"; ctx.beginPath(); ctx.arc(x, y - 40 * s + b, 5.9 * s, PI * 1.05, PI * 1.95); ctx.fill(); ctx.restore(); }
/* <v8 ma-elasticite-demande> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : la recette est un rectangle ambre sous la droite de demande (largeur = prix, hauteur = quantité) ; l'étal montre ce qui se vend */
var H = 620, OR = "#e9a83a", VE = "#0f7a5c", RO = "#c8372d";
SFA.sim({
  id: "ma-elasticite-demande", ch: "c03", tag: "Élasticité",
  titre: "L'élasticité de la demande : quand baisser le prix rapporte",
  resume: "La recette d'un marchand est l'aire d'un rectangle : sa largeur est le prix, sa hauteur la quantité vendue. En montant le prix, on gagne une bande à droite et on en perd une en haut ; la recette est maximale quand l'élasticité vaut −1.",
  but: "Glisse le point rouge ou l'étiquette de prix : le rectangle s'élargit et s'aplatit. La bande verte est ce que rapporte une hausse de prix, la bande rouge ce qu'elle fait perdre en ventes. Sur la droite de demande, la partie verte est inélastique, la partie rouge élastique.",
  aRetenir: "Élasticité-prix de la demande : e(p) = p · D′(p) / D(p), un nombre sans unité ; e = −2 signifie que la demande recule d'environ 2 % quand le prix monte de 1 %. |e| < 1 : demande inélastique, monter le prix augmente la recette totale. |e| > 1 : demande élastique, monter le prix fait perdre de la recette. La recette R(p) = p · D(p) est maximale là où e = −1 (élasticité unitaire), car R′(p) = D(p) · (1 + e(p)).",
  piege: "L'élasticité n'est pas la pente : sur une droite de demande la pente est constante, mais l'élasticité varie de 0 à −∞ le long de la droite et vaut −1 au milieu. Seule la demande isoélastique D(p) = k · p^(−α) a une élasticité constante (−α).",
  build: function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.8, T2 = 3.2, T3 = 6.2, T4 = 8.9, T5 = 12.5, T6 = 17.5, T6b = 18.8, T7 = 22.4, T7b = 23.8, T0 = 0, G = null, drag = null, wake = 5;
    var ms = k.seg("Demande (valeurs d'exemple)", [["aff", "Affine : D(p) = 200 − 40p"], ["iso", "Isoélastique : D(p) = k · p^(−α)"]], "aff", function(v){ var q = ps.value; stop(); ps.el.min = v === "aff" ? 0.2 : 1; ps.set(D.clamp(q, +ps.el.min, 4.8)); voir(); });
    var ps = k.slider("Prix p de la barquette", 0.2, 4.8, 0.01, 2, "€", function(){ stop(); });
    var as = k.slider("α (demande isoélastique)", 0.3, 2.5, 0.05, 0.6, "", function(){ stop(); });
    var rs = k.slider("Hausse de prix testée", 1, 30, 1, 10, "%", function(){ stop(); });
    var demo = D.demo(k, function(){ ms.set("aff"); ps.el.min = 0.2; rs.set(10); voir(); drive(0); });
    var ro = k.readouts(["Prix p → demande q = D(p)", "Recette totale R = p · q", "Élasticité-prix e(p)", "Si le prix monte de 10 %"]), nt = D.note(k), roL = ro.el.querySelectorAll("small"), pr = 2;
    function voir(){ as.el.parentNode.style.display = ms.value === "iso" ? "" : "none"; }
    function stop(){ demo.stop(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ pr = va(t, [[T2, 1], [T3, 2.5], [T4, 2.5], [11.3, 4], [T6, 4], [T6b, 1], [T7, 1], [T7b, 2.5]]); if (t < T2) pr = 1 + 0.3 * Math.sin(t / T2 * Math.PI * 2) * (1 - t / T2); ps.set(pr); }
    /* un titre à tout instant : il part avec son image ; son dernier morceau et sa phrase arrivent quand l'image les montre (4e valeur, en s) */
    var TI = [[0, [["Vendre plus cher rapporte-t-il plus ?"]]], [T2, [["La recette grimpe avec le prix…"]]], [T3, [["Maximum à 2,50 € : "], ["250 €", "#a85a00"]]], [T4, [["… puis elle "], ["chute", RO]]],
      [T5, [["+10 % de prix : "], ["−40 % de ventes", RO]], ["les ventes chutent 4 fois plus vite que le prix ne monte", "elles chutent 4 fois plus vite que le prix ne monte", "4 fois plus vite que le prix ne monte"], 0.5], [T6, [["Et à 1 € ? "], ["−2,5 % de ventes", VE]], ["les ventes baissent 4 fois moins vite que le prix ne monte", "4 fois moins vite que le prix ne monte"], T6b - T6 + 0.4],
      [T7, [["Oui, jusqu'à "], ["2,50 €", "#a85a00"]], ["au-delà, on perd trop de ventes"], T7b - T7]];
    function titre(ctx, W, h, t){ var mob = W < 420, s = mob ? 23 : 27, a = t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.25), b = D.u(t, h[0] + (h[3] || 0), h[0] + (h[3] || 0) + 0.25), x = 24, B = h[1]; D.card(ctx, 10, 10, W - 20, 72); while (s > 15 && D.segW(ctx, B, s) > W - 48) s -= 0.5;
      B.forEach(function(p, i){ ctx.save(); ctx.globalAlpha *= i ? Math.min(a, b) : a; x += D.T(ctx, p[0], x, h[2] ? 37.5 : 46, {s:s, w:800, c:p[1], a:"left"}); ctx.restore(); }); if (h[2]){ ctx.save(); ctx.globalAlpha *= Math.min(a, b); D.fit(ctx, h[2], 24, 65, W - 46, {s:mob ? 13.5 : 15, w:700, a:"left"}); ctx.restore(); } }
    function modele(){ var a = as.value, kk = 100 * Math.pow(2.5, a); if (ms.value === "aff") return {D:function(p){ return Math.max(0, 200 - 40 * p); }, e:function(p){ return -40 * p / (200 - 40 * p); }, pmin:0.2, q1:210, R1:300, u:20, kk:0, a:0}; var Rm = Math.max(kk, kk * Math.pow(5, 1 - a)); return {D:function(p){ return kk * Math.pow(p, -a); }, e:function(){ return -a; }, pmin:1, q1:Math.max(kk * 1.06, kk * Math.pow(3, -a) * 2), R1:Rm * 1.2, u:D.nice(kk / 11), kk:kk, a:a}; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (!G) return; var p = V.pt(q), g1 = p.x > G.A.L - 10 && p.x < G.A.R + 12 && p.y > G.A.T - 10 && p.y < G.B.B + 20, et = D.inBox(G.et, p, 8); if (type === "move"){ c.cv.style.cursor = et ? "ew-resize" : g1 ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = et ? [p.x, ps.value] : g1 ? "g" : null; if (drag){ stop(); } } if (drag && type !== "up"){ var v = drag === "g" ? G.A.ix(p.x) : drag[1] + (p.x - drag[0]) / 45; ps.set(D.clamp(Math.round(v * 20) / 20, +ps.el.min, 4.8)); } if (type === "up") drag = null; wake = 2; });
    /* ---- dessin ---- */
    function barquette(ctx, x, y, w){ var h = w * 0.34, i; [[0.2, 0], [0.5, 0], [0.8, 0], [0.35, -0.16], [0.65, -0.16]].forEach(function(f){ var X = x + f[0] * w, Y = y - h - w * 0.07 + f[1] * w; D.disc(ctx, X, Y, w * 0.155, "#d8332f"); D.disc(ctx, X - w * 0.04, Y - w * 0.05, w * 0.045, "rgba(255,255,255,.55)"); ctx.fillStyle = "#3f8f4a"; ctx.fillRect(X - w * 0.06, Y - w * 0.18, w * 0.12, w * 0.05); }); D.rr(ctx, x, y - h, w, h, w * 0.07); ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y, [[0, "#ecc68d"], [1, "#c8965a"]]); ctx.fill(); ctx.strokeStyle = "rgba(110,70,25,.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x + 1, y - h * 0.5); ctx.lineTo(x + w - 1, y - h * 0.5); ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, M = modele(), aff = ms.value === "aff", i, j; if (!on) pr = D.clamp(ps.value, M.pmin, 4.8); var q = M.D(pr), R = pr * q, e = M.e(pr), r = rs.value / 100, p1 = pr * (1 + r), q1 = M.D(p1), R1 = p1 * q1, dq = (q1 - q) / q * 100, dR = (R1 - R) / R * 100;
      var h = TI[0]; TI.forEach(function(z){ if (t >= z[0]) h = z; }); var uni = Math.abs(e + 1) < 0.005, test = on ? Math.max(D.u(t, T5, T5 + 0.5) * (1 - D.u(t, T6 - 0.2, T6)), D.u(t, T6b, T6b + 0.4) * (1 - D.u(t, T7 - 0.2, T7))) : 1;
      if (on) titre(ctx, W, h, t); else D.head(ctx, W, [["À " + mdEur(pr) + " € : "], [D.fx(R, 0) + " € par jour", "#a85a00"]], uni ? (aff ? "e = −1 : la recette est maximale" : "e = −1 partout : la recette ne change pas") : Math.abs(e) < 1 ? ["e " + D.sg(e, 2).trim() + " " + D.nz(e, 2) + " : monter un peu le prix rapporte", "e " + D.sg(e, 2).trim() + " " + D.nz(e, 2) + " : monter le prix rapporte"] : ["e " + D.sg(e, 2).trim() + " " + D.nz(e, 2) + " : monter le prix fait perdre de la recette", "e " + D.sg(e, 2).trim() + " " + D.nz(e, 2) + " : monter le prix fait perdre"]);
      /* ---- la demande et le rectangle de recette ---- */
      var y1 = 92, h1 = 326; D.card(ctx, 10, y1, W - 20, h1); var L = 60, Rr = W - 28, xt = [0, 1, 2, 3, 4, 5].map(function(v){ return [v, String(v)]; }), tg = mdEur(pr) + " €", tw = D.tagW(ctx, tg, 15), X0 = function(v){ return L + v / 5 * (Rr - L); }, txx = D.clamp(X0(pr), L + tw / 2 - 20, Rr - tw / 2 + 16), xt1 = xt.map(function(q){ return [q[0], Math.abs(X0(q[0]) - txx) < tw / 2 + 7 ? null : q[1]]; }), st = aff ? 50 : D.nice(M.q1 / 4.2), yt = []; for (i = 0; i <= M.q1; i += st) yt.push([i, D.fx(i, 0)]);
      var A = D.plot(ctx, {L:L, R:Rr, T:y1 + 42, B:y1 + h1 - 54, x0:0, x1:5, y0:0, y1:M.q1, xt:xt1, yt:yt}), X = A.X, Y = A.Y; D.T(ctx, mob ? "barquettes par jour q" : "barquettes vendues par jour, q", 22, y1 + 20, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "prix p (€)", Rr, A.B + 39, {s:14, w:700, c:D.MUT, a:"right"}); D.T(ctx, mob ? "aire = recette" : "aire du rectangle = recette", L, A.B + 39, {s:14, w:700, c:"#a85a00", a:"left"});
      /* la recette : une surface ambre unie, avec son montant écrit dedans */
      var nuit = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = nuit ? "#8a5f1c" : "#f6cf85"; ctx.fillRect(X(0), Y(q), X(pr) - X(0), A.B - Y(q)); }); ctx.strokeStyle = "#a85a00"; ctx.lineWidth = 2; ctx.strokeRect(X(0), Y(q), X(pr) - X(0), A.B - Y(q));
      /* hausse testée : colonne gagnée, rangées perdues */
      if (test > 0.01){ ctx.save(); ctx.globalAlpha *= test; ctx.fillStyle = D.rgba(RO, 0.62); ctx.fillRect(X(0), Y(q), X(pr) - X(0), Y(q1) - Y(q)); ctx.fillStyle = D.rgba(VE, 0.72); ctx.fillRect(X(pr), Y(q1), X(Math.min(5, p1)) - X(pr), A.B - Y(q1)); D.line(ctx, [[X(0), Y(q1)], [X(Math.min(5, p1)), Y(q1)], [X(Math.min(5, p1)), A.B]], D.INK, 1.6, [4, 3]); ctx.restore(); }
      var lw = X(pr) - X(0), hb0 = A.B - Y(q), hb = D.lerp(hb0, A.B - Y(q1), test), tr = D.fx(R, 0) + " €", sr = Math.min(mob ? 26 : 32, hb * 0.62, (lw - 12) / D.tw(ctx, tr, 1, 800)); if (sr >= 13) D.raw(ctx, function(){ D.T(ctx, tr, X(0) + lw / 2, A.B - hb / 2, {s:sr, w:800, c:nuit ? "#ffe9c2" : "#7a4300"}); });
      /* courbe de demande : verte puis rouge */
      var P1 = [], P2 = []; for (i = 0; i <= 120; i++){ var x = M.pmin + (5 - M.pmin) * i / 120, el = aff ? (x < 2.5) : M.a < 1 - 1e-9; (el ? P1 : P2).push([X(x), Y(M.D(x))]); } if (aff && P2.length) P1.push(P2[0]); var cu = !aff && Math.abs(M.a - 1) < 1e-9 ? "#a85a00" : RO; if (P1.length > 1) D.line(ctx, P1, VE, 4); if (P2.length > 1) D.line(ctx, P2, cu, 4);
      /* étal : ce qui se vend, et l'étiquette de prix */
      var ew = (Rr - L) * (mob ? 0.47 : 0.42), ex = Rr - ew + 8, ey = A.T + (mob ? 92 : 100), un = aff ? 10 : D.nice(M.kk / 20), nb = Math.round(q / un), bw = ew / 5.6, iso = !aff && Y(M.D(2.45)) < ey + 12; if (iso){ ew *= 0.8; bw *= 0.8; ex = Rr - ew + 8; ey = A.T + 72; }
      if (!iso || M.a < 3) D.raw(ctx, function(){ var bl = D.dk(ctx) ? "#2f4463" : "#e4ebf3"; for (i = 0; i < Math.min(20, nb); i++) barquette(ctx, ex + 3 + (i % 5) * (ew - 6) / 5, ey - Math.floor(i / 5) * bw * 0.66, bw * 0.92); ctx.fillStyle = D.lin(ctx, 0, ey, 0, ey + 7, [[0, "#c99a5f"], [1, "#9c6d38"]]); D.rr(ctx, ex - 3, ey, ew + 6, 7, 2); ctx.fill(); });
      D.T(ctx, "1 dessin = " + D.fx(un, 0), ex + ew + 2, ey + 20, {s:13, w:700, c:D.MUT, a:"right"}); G = {};
      /* point sur la demande et étiquette de prix */
      var px = X(pr), py = Y(q); D.line(ctx, [[px, A.B], [px, A.B + 5]], D.INK, 2); G.et = [txx - tw / 2, A.B + 2, txx + tw / 2, A.B + 28]; D.tag(ctx, tg, txx, A.B + 16, {s:15, c:D.BLUE});
      if (!on) D.appel(ctx, px, py, 8, RO, T0); D.dot(ctx, px, py, uni ? "#a85a00" : Math.abs(e) < 1 ? VE : RO, 8); var et = "e " + D.sg(e, 2).trim() + " " + D.nz(e, 2); D.tag(ctx, (mob ? "" : "élasticité ") + et, W - 20, y1 + 20, {s:14.5, c:uni ? "#a85a00" : Math.abs(e) < 1 ? VE : RO, a:"right"});
      /* ---- la recette ---- */
      var y2 = y1 + h1 + 8, h2 = H - y2 - 12; D.card(ctx, 10, y2, W - 20, h2); var s2 = aff ? 100 : D.nice(M.R1 / 3), yt2 = []; for (i = 0; i <= M.R1; i += s2) yt2.push([i, D.fx(i, 0)]); var B = D.plot(ctx, {L:L, R:Rr, T:y2 + 38, B:y2 + h2 - 26, x0:0, x1:5, y0:0, y1:M.R1, xt:xt, yt:yt2}); G.A = A; G.B = B;
      D.T(ctx, "recette R = p × q (€ par jour)", 22, y2 + 18, {s:14, w:700, c:"#a85a00", a:"left"}); var vu = on ? (t < 11.2 ? [Math.min(0.7, pr), t < 3.2 ? 1.3 : Math.max(1.3, pr)] : t < 27 ? [0.2, t < 23 ? 4.6 : 5] : [0.2, 5]) : [M.pmin, 5], PR = []; if (on && t >= 11.2) vu = [0.2, 5]; for (i = 0; i <= 120; i++){ x = D.lerp(vu[0], vu[1], i / 120); PR.push([B.X(x), B.Y(x * M.D(x))]); } D.line(ctx, PR, "#c26a0c", 3.4);
      if (aff && (!on || t > 6.2)){ D.line(ctx, [[B.X(2.5), B.B], [B.X(2.5), B.Y(250)]], D.MUT, 1.4, [5, 4]); if (!(Math.abs(pr - 2.5) < 0.01)) D.dot(ctx, B.X(2.5), B.Y(250), D.MUT, 4); if (Math.abs(pr - 2.5) > 0.9) D.T(ctx, "max 250 €", B.X(2.5), B.Y(250) - 13, {s:14, w:800, c:D.MUT}); }
      if (test > 0.01 && p1 <= 5){ ctx.save(); ctx.globalAlpha *= test; D.arrow(ctx, B.X(pr), B.Y(R), B.X(p1), B.Y(R1), dR >= 0 ? VE : RO, 3, 10); ctx.restore(); }
      D.dot(ctx, B.X(pr), B.Y(R), "#a85a00", 7); var lr = D.fx(R, 0) + " €", wl = D.tagW(ctx, lr, 15), dr = pr < 2.5, lx = B.X(pr) + (dr ? -14 : 14), fl = -6; if (dr && lx - wl < L + 4){ dr = false; lx = B.X(pr) + 8; fl = 20; } else if (!dr && lx + wl > W - 14){ dr = true; lx = B.X(pr) - 8; fl = 20; } var haut = Math.abs(pr - 2.5) < 0.9 || !aff; D.tag(ctx, lr, haut ? D.clamp(B.X(pr), L + wl / 2 + 4, W - 16 - wl / 2) : lx, haut ? (B.Y(R) + 24 < B.B - 6 ? B.Y(R) + 24 : B.Y(R) - 20) : Math.min(B.Y(R) + fl, B.B - 16), {s:15, c:"#a85a00", a:haut ? "center" : dr ? "right" : "left"});
      V.end();
      /* cases et note */
      ro.set(0, mdEur(pr) + " € → " + D.nz(q, 1) + " barquettes"); ro.set(1, D.fx(R, 0) + " €"); var reg = uni ? "unitaire" : Math.abs(e) < 1 ? "inélastique" : "élastique"; ro.set(2, D.nz(e, 3) + " (" + reg + ")"); roL[3].textContent = "Si le prix monte de " + rs.value + " %"; ro.set(3, "q\u00a0" + mdPct(dq) + ", R\u00a0" + mdPct(dR));
      var tx = "e(" + mdEur(pr) + ")" + D.sg(e, 3) + D.nz(e, 3) + " : quand le prix monte de 1 %, la demande recule d'environ " + D.nz(Math.abs(e), 2) + " %. ";
      if (uni && !aff) tx += "α = 1 : la recette R = p · D(p) = k = " + D.fx(M.kk, 0) + " € ne dépend pas du prix."; else if (uni) tx += "Élasticité unitaire : la recette est maximale (250 €) ; ni hausse ni baisse du prix ne l'augmente.";
      else if (reg === "inélastique") tx += "Demande inélastique : la bande gagnée (verte) pèse plus que la bande perdue (rouge), une petite hausse de prix augmente la recette" + (aff ? " (jusqu'à 2,50 €)." : ".") + (dR < 0 ? " Mais +" + rs.value + " % porte le prix à " + mdEur(p1) + " €, au-delà de 2,50 € : la recette baisse. L'élasticité ne prédit que l'effet d'une petite variation." : ""); else tx += "Demande élastique : les ventes reculent plus vite (en pourcentage) que le prix ne monte, la recette baisse. Mieux vaut baisser le prix" + (aff ? " (jusqu'à 2,50 €)." : "."); if (!aff && !uni) tx += " Demande isoélastique : e = −α = " + D.nz(-M.a, 2) + " à tous les prix.";
      nt(tx, uni ? "ok" : reg === "inélastique" ? "" : "warn"); }
    k.draw(function(){ wake = 2; render(); }); voir(); drive(0);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 ma-elasticite-demande> */

})();
