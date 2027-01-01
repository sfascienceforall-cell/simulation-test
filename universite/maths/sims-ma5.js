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
(function(){
/* Mathématiques BA1 · lot ME : accroissements finis (c03) et intégrales impropres (c04). Fichier autonome : aides préfixées m5. */
var P = SFA.draw.palette, F = SFA.fmt, D = SFA.draw, PI = Math.PI;
function m5cl(x, a, b){ return Math.max(a, Math.min(b, x)); }
/* canevas : rapport hauteur/largeur différent sur ordinateur et sur téléphone */
function m5lay(c, wide, tall){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? tall : wide; r0(); }; c.resize(); }
/* pas « rond » d'une graduation (jamais nul, jamais plus de ~10 traits) */
function m5step(span, n){ if (!(span > 0) || !isFinite(span)) return 1; var raw = span / (n || 5), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
function m5ticks(v0, v1, n, fmt){ var s = m5step(v1 - v0, n), out = [], k0 = Math.ceil(v0 / s - 1e-9); for (var k = k0; k * s <= v1 + 1e-9 * s && out.length < 14; k++){ var v = k * s; out.push([v, fmt ? fmt(v) : F(v, 3)]); } return out; }
/* nombres : espace fine entre les milliers */
function m5grp(x, d){ var s = F(x, d || 0); var m = /^(−?)(\d+)(,\d+)?$/.exec(s); if (!m) return s; return m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (m[3] || ""); }
/* repère dans une boîte, graduations données : o.xt / o.yt = [[valeur, "texte"], …] */
function m5axBox(c, b, o){
  var L = b.x + (o.l || 40), R = b.x + b.w - (o.r || 12), T = b.y + (o.t || 14), B = b.y + b.h - (o.b || 28), ctx = c.ctx;
  var ax = {x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, L: L, R: R, T: T, B: B};
  ax.X = function(x){ return L + (x - o.x0) / (o.x1 - o.x0) * (R - L); }; ax.Y = function(y){ return B - (y - o.y0) / (o.y1 - o.y0) * (B - T); };
  ax.ix = function(px){ return o.x0 + (px - L) / (R - L) * (o.x1 - o.x0); }; ax.iy = function(py){ return o.y0 + (B - py) / (B - T) * (o.y1 - o.y0); };
  if (o.bg){ ctx.save(); ctx.fillStyle = o.bg; ctx.fillRect(L, T, R - L, B - T); ctx.restore(); }
  ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = o.grid || "#eef1f5"; ctx.beginPath();
  (o.xt || []).forEach(function(t){ var p = Math.round(ax.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); });
  (o.yt || []).forEach(function(t){ var p = Math.round(ax.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
  ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(L, B + 0.5); ctx.lineTo(R, B + 0.5); ctx.moveTo(L + 0.5, T); ctx.lineTo(L + 0.5, B); ctx.stroke();
  ctx.font = "600 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#6b7684"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  var hasSup = function(s){ return /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/.test(s); }, rich = {size: 10.5, weight: 600, color: "#6b7684"};
  (o.xt || []).forEach(function(t){ if (!t[1]) return; if (hasSup(t[1])) m5rich(c, t[1], ax.X(t[0]), B + 11, rich); else ctx.fillText(t[1], ax.X(t[0]), B + 5); });
  ctx.textAlign = "right"; ctx.textBaseline = "middle"; (o.yt || []).forEach(function(t){ if (!t[1]) return; if (hasSup(t[1])) m5rich(c, t[1], L - 5, ax.Y(t[0]), {size: 10.5, weight: 600, color: "#6b7684", align: "right"}); else ctx.fillText(t[1], L - 5, ax.Y(t[0])); });
  ctx.font = "700 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e";
  if (o.yl){ ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(o.yl, L - (o.l || 40) + 6, T - 5); }
  ctx.restore(); return ax;
}
/* poignée qu'on attrape */
function m5hnd(c, x, y, col, r){ if (!isFinite(x) || !isFinite(y)) return; var ctx = c.ctx; D.glow(c, x, y, 18, col, 0.28); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, (r || 7) + 5, 0, 7); ctx.stroke(); ctx.restore(); D.dot(c, x, y, r || 7, col); }
function m5txt(c, s, x, y, o){ o = o || {}; D.text(c, s, x, y, {size: o.size || 11, color: o.color || P.ink, align: o.align || "center", weight: o.weight || 700, halo: o.halo === undefined ? "rgba(255,255,255,.95)" : o.halo, math: o.math, base: o.base}); }
function m5rnd(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function m5show(ctrl, on){ var p = ctrl && ctrl.el && ctrl.el.parentNode; if (p) p.style.display = on ? "" : "none"; }
function m5out(ctrl, html){ var p = ctrl && ctrl.el && ctrl.el.parentNode, o = p && p.querySelector("output"); if (o) o.innerHTML = html; }

/* =====================================================================================================
   1. Rolle et accroissements finis : le radar-tronçon
   position f(t) en km, t en minutes (0 → 12) ; vitesse = 60·f′(t) en km/h
   ===================================================================================================== */
var M5T = 12;
var M5M = {
  auto: {titre: "Radar-tronçon sur autoroute · limite 120 km/h", a: 2, b: 8,
    f: function(t){ return (100 * t - 55 / 0.6 * (Math.cos(0.6 * t - 1.1) - Math.cos(-1.1))) / 60; },
    d: function(t){ return (100 + 55 * Math.sin(0.6 * t - 1.1)) / 60; }},
  ar: {titre: "Aller-retour : la voiture repasse au même endroit", a: 2, b: 10,
    f: function(t){ var u = t / 12; return 12 * (u - 0.4 * u * u - 0.6 * u * u * u); },
    d: function(t){ var u = t / 12; return (1 - 0.8 * u - 1.8 * u * u); }},
  saut: {titre: "Relevé avec un saut : f n'est pas continue en t = 8 min", a: 3, b: 10, js: 8,
    f: function(t){ return 1.5 * t - (t >= 8 ? 12 : 0); },
    d: function(t){ return t === 8 ? NaN : 1.5; }},
  coin: {titre: "Rebond sur une barrière : f a un coin en t = 6 min", a: 2, b: 10, kc: 6,
    f: function(t){ return 9 - 1.5 * Math.abs(t - 6); },
    d: function(t){ return t === 6 ? NaN : (t < 6 ? 1.5 : -1.5); }}
};
/* zéros de g sur ]a ; b[ : {all: g ≡ 0, list: [...]} ; un « zéro » au saut de f′ (coin, saut) est rejeté */
function m5roots(g, a, b){
  var N = 480, xs = [], vs = [], all = true, out = [], i;
  for (i = 0; i < N; i++){ var x = a + (b - a) * (i + 0.5) / N, v = g(x); xs.push(x); vs.push(v); if (!(Math.abs(v) < 1e-9)) all = false; }
  if (all) return {all: true, list: []};
  for (i = 0; i < N - 1; i++){
    var v0 = vs[i], v1 = vs[i + 1]; if (!isFinite(v0) || !isFinite(v1)) continue;
    var r = null;
    if (v0 === 0) r = xs[i];
    else if (v0 * v1 < 0){ var lo = xs[i], hi = xs[i + 1], glo = v0; for (var q = 0; q < 60; q++){ var m = (lo + hi) / 2, gm = g(m); if (!isFinite(gm)) break; if (glo * gm <= 0) hi = m; else { lo = m; glo = gm; } } r = (lo + hi) / 2; if (!(Math.abs(g(r)) < 1e-6)) r = null; }
    if (r !== null && (!out.length || r - out[out.length - 1] > 1e-6)) out.push(r);
  }
  return {all: false, list: out};
}
/* voiture vue de profil ; x = centre, y = sol, L = longueur, dir = ±1, w = angle des roues */
function m5car(ctx, x, y, L, dir, w, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.translate(x, y);
  var sh = ctx.createRadialGradient(0, 0, 1, 0, 0, L * 0.6); sh.addColorStop(0, "rgba(10,15,25,.38)"); sh.addColorStop(1, "rgba(10,15,25,0)");
  ctx.save(); ctx.scale(1, 0.13); ctx.beginPath(); ctx.arc(0, 0, L * 0.62, 0, 7); ctx.fillStyle = sh; ctx.fill(); ctx.restore();
  ctx.scale(dir * L, L); ctx.lineWidth = 1.2 / L;
  /* carrosserie */
  var g = ctx.createLinearGradient(0, -0.5, 0, -0.08); g.addColorStop(0, "#ff8a73"); g.addColorStop(0.45, col); g.addColorStop(1, "#7a160c");
  ctx.beginPath(); ctx.moveTo(-0.5, -0.12); ctx.lineTo(-0.5, -0.27); ctx.quadraticCurveTo(-0.49, -0.33, -0.4, -0.34); ctx.lineTo(-0.27, -0.35);
  ctx.lineTo(-0.16, -0.52); ctx.quadraticCurveTo(-0.13, -0.55, -0.08, -0.55); ctx.lineTo(0.12, -0.55); ctx.quadraticCurveTo(0.17, -0.55, 0.2, -0.52); ctx.lineTo(0.31, -0.36);
  ctx.lineTo(0.44, -0.33); ctx.quadraticCurveTo(0.51, -0.31, 0.51, -0.24); ctx.lineTo(0.51, -0.12); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(60,10,5,.7)"; ctx.stroke();
  /* vitres */
  var gv = ctx.createLinearGradient(0, -0.52, 0, -0.36); gv.addColorStop(0, "#dfeefa"); gv.addColorStop(1, "#5b7896");
  ctx.beginPath(); ctx.moveTo(-0.235, -0.365); ctx.lineTo(-0.145, -0.505); ctx.lineTo(-0.03, -0.505); ctx.lineTo(-0.03, -0.365); ctx.closePath(); ctx.fillStyle = gv; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0.0, -0.365); ctx.lineTo(0.0, -0.505); ctx.lineTo(0.11, -0.505); ctx.lineTo(0.25, -0.365); ctx.closePath(); ctx.fill();
  /* reflet, poignée, feux */
  ctx.beginPath(); ctx.moveTo(-0.45, -0.3); ctx.lineTo(0.42, -0.3); ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 2 / L; ctx.stroke();
  ctx.fillStyle = "#ffe9a8"; ctx.fillRect(0.46, -0.29, 0.05, 0.05); ctx.fillStyle = "#b3121a"; ctx.fillRect(-0.5, -0.29, 0.04, 0.06);
  /* roues */
  [-0.31, 0.31].forEach(function(wx){
    ctx.beginPath(); ctx.arc(wx, -0.11, 0.11, 0, 7); ctx.fillStyle = "#1a1d22"; ctx.fill();
    var gr = ctx.createRadialGradient(wx - 0.02, -0.13, 0.005, wx, -0.11, 0.065); gr.addColorStop(0, "#f2f5f8"); gr.addColorStop(1, "#7d8692");
    ctx.beginPath(); ctx.arc(wx, -0.11, 0.062, 0, 7); ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = "#4a525c"; ctx.lineWidth = 1.4 / L; for (var k = 0; k < 5; k++){ var an = w * dir + k * 2 * PI / 5; ctx.beginPath(); ctx.moveTo(wx, -0.11); ctx.lineTo(wx + 0.058 * Math.cos(an), -0.11 + 0.058 * Math.sin(an)); ctx.stroke(); }
  });
  ctx.restore();
}
/* compteur de vitesse : −120 → 180 km/h sur 270° ; repère orange = vitesse moyenne */
function m5gauge(c, cx, cy, R, v, vm, lit){
  var ctx = c.ctx, V0 = -120, V1 = 180, ang = function(u){ return 0.75 * PI + (m5cl(u, V0, V1) - V0) / (V1 - V0) * 1.5 * PI; };
  ctx.save();
  if (lit > 0){ D.glow(c, cx, cy, R * 1.45, P.green, 0.5 * Math.min(1, lit)); }
  ctx.shadowColor = "rgba(10,20,35,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  var gb = ctx.createLinearGradient(cx, cy - R, cx, cy + R); gb.addColorStop(0, "#d9dee5"); gb.addColorStop(0.5, "#7d8794"); gb.addColorStop(1, "#2b323c");
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = gb; ctx.fill(); ctx.shadowColor = "transparent";
  var gf = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.35, R * 0.1, cx, cy, R * 0.92); gf.addColorStop(0, "#26354d"); gf.addColorStop(1, "#0b1422");
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, 0, 7); ctx.fillStyle = gf; ctx.fill();
  /* zones : marche arrière (gris) et au-delà de 120 km/h (rouge) */
  ctx.lineWidth = R * 0.08; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, ang(V0), ang(0)); ctx.strokeStyle = "rgba(160,172,188,.55)"; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, ang(120), ang(V1)); ctx.strokeStyle = "#d8432c"; ctx.stroke();
  for (var u = V0; u <= V1; u += 10){ var a = ang(u), big = u % 60 === 0, r0 = R * (big ? 0.66 : 0.72);
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * R * 0.85, cy + Math.sin(a) * R * 0.85); ctx.strokeStyle = big ? "#f3f6fa" : "rgba(220,228,238,.6)"; ctx.lineWidth = big ? 1.8 : 1; ctx.stroke();
    if (big && u > V0 && u < V1){ var gfs = Math.max(10, Math.round(R * 0.17)), gs = String(u).replace("-", "−");
      ctx.font = "700 " + gfs + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#e8eef5"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      /* le nombre entier reste à l'intérieur des grands traits (qui commencent à 0,66 R) : le « − » de −60 ne touche plus la graduation */
      var gw2 = ctx.measureText(gs).width / 2, gr2 = Math.max(R * 0.3, Math.min(R * 0.42, R * 0.6 - (Math.abs(Math.cos(a)) * gw2 + Math.abs(Math.sin(a)) * gfs / 2)));
      ctx.fillText(gs, cx + Math.cos(a) * gr2, cy + Math.sin(a) * gr2); } }
  /* repère de la vitesse moyenne */
  if (isFinite(vm)){ var am = ang(vm); ctx.beginPath(); ctx.moveTo(cx + Math.cos(am) * R * 0.9, cy + Math.sin(am) * R * 0.9); ctx.lineTo(cx + Math.cos(am + 0.11) * R * 1.07, cy + Math.sin(am + 0.11) * R * 1.07); ctx.lineTo(cx + Math.cos(am - 0.11) * R * 1.07, cy + Math.sin(am - 0.11) * R * 1.07); ctx.closePath(); ctx.fillStyle = "#f59a23"; ctx.fill(); ctx.strokeStyle = "#7a3d00"; ctx.lineWidth = 1; ctx.stroke(); }
  /* aiguille */
  if (isFinite(v)){ var av = ang(v); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 4;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(av) * R * 0.8, cy + Math.sin(av) * R * 0.8); ctx.lineTo(cx + Math.cos(av + PI / 2) * R * 0.05, cy + Math.sin(av + PI / 2) * R * 0.05); ctx.lineTo(cx - Math.cos(av) * R * 0.15, cy - Math.sin(av) * R * 0.15); ctx.lineTo(cx + Math.cos(av - PI / 2) * R * 0.05, cy + Math.sin(av - PI / 2) * R * 0.05); ctx.closePath();
    ctx.fillStyle = lit > 0 ? "#3ddc97" : "#ff4b3a"; ctx.fill(); ctx.shadowColor = "transparent"; }
  var gh = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, R * 0.12); gh.addColorStop(0, "#f4f6f9"); gh.addColorStop(1, "#59626e"); ctx.beginPath(); ctx.arc(cx, cy, R * 0.11, 0, 7); ctx.fillStyle = gh; ctx.fill();
  /* afficheur numérique */
  var s = isFinite(v) ? F(v, 0) : "—", fs = Math.max(9, Math.round(R * 0.22));
  ctx.font = "600 " + fs + "px 'JetBrains Mono', ui-monospace, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  var tw = ctx.measureText(s).width + 10; D.rrect(c, cx - tw / 2, cy + R * 0.3, tw, fs + 6, 4); ctx.fillStyle = lit > 0 ? "#cdf7e3" : "#e8f3ec"; ctx.fill();
  ctx.fillStyle = "#0b1422"; ctx.fillText(s, cx, cy + R * 0.3 + (fs + 6) / 2 + 1);
  ctx.font = "800 " + Math.max(7.5, Math.round(R * 0.13)) + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#c9d3df"; ctx.fillText("km/h", cx, cy + R * 0.72);
  ctx.restore();
}

/* <v8 ma-accroissements-finis> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une route, deux portiques, une voiture ; dessous, sa position f(t), la corde AB (vitesse moyenne) et la tangente (vitesse au compteur) */
var Q = D.Q, H = 620, VE = "#0f7a5c", BL = "#1a5fa8", RO = "#c8372d";
SFA.sim({
  id: "ma-accroissements-finis", ch: "c03", tag: "Rolle · accroissements finis",
  titre: "Rolle et les accroissements finis : le radar-tronçon",
  resume: "Une voiture passe sous deux portiques : sa vitesse moyenne est la pente de la corde, et le compteur affiche cette valeur à un instant c au moins. Mets les deux hauteurs égales (Rolle), puis casse une hypothèse pour voir le théorème tomber.",
  but: "Regarde la voiture rouler entre A et B : quand le compteur affiche la vitesse moyenne (en vert), c'est un instant c. Sur le graphe de la position, la tangente y est parallèle à la corde. Attrape A ou B sur le graphe pour changer le tronçon [a ; b], glisse ailleurs sur le graphe pour choisir l'instant t, tourne la maquette. En « Aller-retour », clique « Égaliser f(a) et f(b) » : c'est Rolle. Les modes « Saut » et « Rebond » retirent une hypothèse.",
  aRetenir: "<b>Accroissements finis</b> : si f est continue sur [a ; b] et dérivable sur ]a ; b[, il existe c ∈ ]a ; b[ tel que f′(c) = (f(b) − f(a))/(b − a) : la tangente en c est parallèle à la corde. Lecture cinématique : à un instant c, la vitesse instantanée vaut la vitesse moyenne. <b>Rolle</b> en est le cas f(a) = f(b) : il existe c avec f′(c) = 0. Le théorème dit qu'un tel c existe, pas combien il y en a ni où il est.",
  piege: "Chaque hypothèse compte. Sans continuité sur [a ; b] (saut), ou sans dérivabilité sur ]a ; b[ (coin), la conclusion peut tomber : avec le rebond, f(a) = f(b) mais la vitesse passe de +90 à −90 km/h sans jamais valoir 0. La dérivabilité n'est exigée que sur l'ouvert : un coin placé exactement en a ou en b ne gêne pas.",
  build: function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, T2 = 3.2, T3 = 6, T4 = 8.8, T5 = 12, T6 = 14.3, T7 = 20.3, T7b = 21.7, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), drag = null;
    var z = {t:0, a:2, b:8, play:true, hold:0, gel:0, msg:"", md:"auto"}, rng = {p0:0, p1:1}, cs = {all:false, list:[]}, ck = "";
    var md = k.seg("Situation", [["auto", "Autoroute"], ["ar", "Aller-retour"], ["saut", "Saut"], ["coin", "Rebond"]], "auto", function(v){ stop(); mode(v); });
    var gr = k.seg("Graphe", [["v", "Vitesse au compteur"], ["p", "Position et corde"]], "v", function(){ stop(); });
    var sa = k.slider("Entrée du tronçon a", 0, 11.5, 0.1, 2, "min", function(v){ stop(); pose("a", v); });
    var sb = k.slider("Sortie du tronçon b", 0.5, 12, 0.1, 8, "min", function(v){ stop(); pose("b", v); });
    var bp = k.button("Pause", function(){ var q = z.play; if (demo.on) q = true; stop(); z.play = !q; nom(); }, true);
    k.button("Égaliser f(a) et f(b) (Rolle)", function(){ stop(); egaliser(); });
    var demo = D.demo(k, function(){ md.set("auto"); mode("auto"); orb.remet(); z.play = true; nom(); drive(0); });
    var ro = k.readouts(["Vitesse moyenne (pente de la corde)", "Instant(s) c", "Compteur à l'instant t", "Hypothèses"]), nq = k.note("", ""), nv = "";
    function nom(){ bp.textContent = z.play ? "Pause" : "Lecture"; }
    function stop(){ demo.stop(); }
    function M(){ return M5M[z.md]; }
    function mode(v){ z.md = v; z.a = M5M[v].a; z.b = M5M[v].b; sa.set(z.a); sb.set(z.b); z.t = 0; z.hold = z.gel = 0; z.msg = ""; etendue(); }
    function etendue(){ var f = M().f, lo = 1e9, hi = -1e9, i, y; for (i = 0; i <= 600; i++){ y = f(M5T * i / 600); lo = Math.min(lo, y); hi = Math.max(hi, y); } if (z.md === "saut") hi = Math.max(hi, 12); rng = {p0:lo, p1:hi}; }
    function pose(q, v){ z.msg = ""; if (q === "a"){ z.a = D.clamp(v, 0, M5T - 0.5); if (z.a > z.b - 0.5) z.b = Math.min(M5T, z.a + 0.5); } else { z.b = D.clamp(v, 0.5, M5T); if (z.b < z.a + 0.5) z.a = Math.max(0, z.b - 0.5); } sa.set(z.a); sb.set(z.b); }
    function egaliser(){ var f = M().f, best = null; function scan(y, lo, hi){ var L = [], n = 600, i, t0, t1, l, h, m, j; for (i = 1; i <= n; i++){ t0 = lo + (hi - lo) * (i - 1) / n; t1 = lo + (hi - lo) * i / n; if ((f(t0) - y) * (f(t1) - y) <= 0 && f(t0) !== f(t1)){ l = t0; h = t1; for (j = 0; j < 60; j++){ m = (l + h) / 2; if ((f(l) - y) * (f(m) - y) <= 0) h = m; else l = m; } m = (l + h) / 2; if (Math.abs(f(m) - y) < 1e-6) L.push(m); } } return L; }
      scan(f(z.a), z.a + 0.5, M5T).forEach(function(r){ if (best === null || Math.abs(r - z.b) < Math.abs(best - z.b)) best = r; }); if (best !== null){ z.b = best; sb.set(best); z.msg = ""; return; }
      scan(f(z.b), 0, z.b - 0.5).forEach(function(r){ if (best === null || Math.abs(r - z.a) < Math.abs(best - z.a)) best = r; }); if (best !== null){ z.a = best; sa.set(best); z.msg = ""; return; }
      z.msg = z.md === "auto" ? "Impossible ici : f est strictement croissante (la voiture ne fait jamais demi-tour), elle ne reprend jamais deux fois la même valeur. Passe en « Aller-retour »." : "Impossible avec ce tronçon : aucun autre instant ne redonne la même position f(a) ou f(b). Déplace A ou B, puis réessaie."; }
    function racines(){ var q = [z.md, z.a, z.b].join(); if (q !== ck){ ck = q; var m = M(), s = (m.f(z.b) - m.f(z.a)) / (z.b - z.a); cs = m5roots(function(x){ return m.d(x) - s; }, z.a, z.b); } return cs; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    var C1 = 2.7291342, C2 = 6.1735202;
    function drive(t){ var v = t >= T6 && t < T7 ? "p" : "v"; if (gr.value !== v) gr.set(v); z.t = t < T7 ? va(t, [[0, 0.15], [T3, C1], [T4, C1], [T5, C2]]) : va(t, [[T7, 1.7], [T7b, C1]]); }
    /* un titre à tout instant, qui part avec son image ; la fin s'arrête sur l'instant où le compteur affiche la moyenne (4e valeur : arrivée du dernier morceau et de la phrase, en s) */
    var TI = [[0, [["Roule-t-on forcément à sa moyenne ?"]]], [T2, [["12,8 km en 6 min : "], ["128 km/h", VE]]], [T3, [["Un instant : "], ["128 km/h au compteur", RO]]], [T4, [["Puis il dépasse la moyenne"]]], [T5, [["Encore une fois : "], ["128 km/h", RO]]],
      [T6, [["Même pente, "], ["même vitesse", VE]], ["en c₁ et c₂, la tangente est parallèle à la corde", "tangente parallèle à la corde"]], [T7, [["Oui, "], ["forcément", RO], [" à un instant"]], ["théorème des accroissements finis"], T7b - T7]];
    function titre(ctx, W, h, t){ var n = D.dk(ctx), B = h[1], s = W < 420 ? 25 : 29, ss = W < 420 ? 15 : 16.5, F = function(q, w){ return w + " " + q + "px Mulish, system-ui, sans-serif"; }, a = t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.25), b = D.u(t, h[0] + (h[3] || 0), h[0] + (h[3] || 0) + 0.25), tw, x; D.raw(ctx, function(){ ctx.save(); ctx.textBaseline = "middle"; ctx.textAlign = "left"; var al = ctx.globalAlpha;
      do { ctx.font = F(s, 900); tw = B.reduce(function(q, p){ return q + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; B.forEach(function(p, i){ ctx.globalAlpha = al * (i && i === B.length - 1 ? Math.min(a, b) : a); ctx.fillStyle = n ? (p[1] ? D.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, 32); x += ctx.measureText(p[0]).width; });
      if (h[2]){ ctx.globalAlpha = al * Math.min(a, b); ctx.font = F(ss, 700); var L = h[2].filter(function(q){ return ctx.measureText(q).width <= W - 32; })[0] || h[2][h[2].length - 1]; ctx.textAlign = "center"; ctx.fillStyle = n ? "#b9cdea" : "#2c5d96"; ctx.fillText(L, W / 2, 60); } ctx.restore(); }); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, f = M().f, h = null; if (g){ var da = g.v ? (p.y < g.B + 14 ? Math.abs(p.x - g.X(z.a)) * 1.5 : 99) : Math.hypot(p.x - g.X(z.a), p.y - g.Y(f(z.a))), db = g.v ? (p.y < g.B + 14 ? Math.abs(p.x - g.X(z.b)) * 1.5 : 99) : Math.hypot(p.x - g.X(z.b), p.y - g.Y(f(z.b))); if (p.y < g.T - 22) da = db = 99; if (Math.min(da, db) < 22) h = da <= db ? "a" : "b"; else if (p.x > g.L - 8 && p.x < g.R + 10 && p.y > g.T - 10 && p.y < g.B + 22) h = "t"; }
      if (orb.geste(type, p, p.y > 404)) return; if (type === "move"){ c.cv.style.cursor = h === "t" ? "ew-resize" : h || p.y < 404 ? "grab" : "default"; return; }
      if (type === "down"){ drag = h; if (h) stop(); } if (drag && type !== "up"){ var v = D.clamp(g.ix(p.x), 0, M5T); if (drag === "t"){ z.t = v; z.hold = 0; z.gel = 0; } else pose(drag, Math.round(v * 10) / 10); } if (type === "up") drag = null; });
    /* ---- objets : voiture extrudée, portique, barrière ---- */
    var PF = [[-0.50, 0.07], [-0.505, 0.20], [-0.46, 0.245], [-0.30, 0.265], [-0.17, 0.405], [0.13, 0.405], [0.29, 0.270], [0.46, 0.225], [0.505, 0.17], [0.50, 0.07]];
    function roue(x, Y, a, b, kk, tour){ var r = 0.068 * kk; Y.plan(x, [a, b, r], [r, 0, 0], [0, 0, r], function(y){ y.fillStyle = Y.n ? "#0a1322" : "#1c2a3c"; y.beginPath(); y.arc(0, 0, 1, 0, 6.2832); y.fill(); y.fillStyle = Y.n ? "#9fb3d1" : "#dbe3ec"; y.beginPath(); y.arc(0, 0, 0.6, 0, 6.2832); y.fill(); y.strokeStyle = Y.n ? "#0a1322" : "#4b5c72"; y.lineWidth = 0.17; for (var i = 0; i < 5; i++){ var g = -tour / r + i * 1.25664; y.beginPath(); y.moveTo(0, 0); y.lineTo(0.56 * Math.cos(g), 0.56 * Math.sin(g)); y.stroke(); } }); }
    function auto(x, Y, a, s, kk, tour, al){ var L = 0.66 * kk, w = 0.15 * kk, n = Y.n, co = n ? "#c8473a" : "#e0503f", vi = n ? "#14243f" : "#21364f", i, P = PF.map(function(p){ return [a + s * p[0] * L, p[1] * L]; }), F = []; function cote(l, b, col){ Y.poly(x, l.map(function(p){ return [a + s * p[0] * L, b, p[1] * L]; }), col); }
      x.save(); x.globalAlpha *= al; Y.poly(x, [[a - L * 0.52, -w, 0.002], [a + L * 0.60, -w, 0.002], [a + L * 0.60, w * 1.5, 0.002], [a - L * 0.52, w * 1.5, 0.002]], "#0b1624", 0.3); [-0.3, 0.3].forEach(function(f){ roue(x, Y, a + s * f * L, -w + 0.02, kk, tour * s); });
      for (i = 0; i < P.length - 1; i++) F.push([P[i], P[i + 1], i]); F.sort(function(p, q){ return p[0][0] + p[1][0] - q[0][0] - q[1][0]; }); F.forEach(function(f){ var g = f[2], m = g === 3 || g === 5, t = g === 4 || g === 2 || g === 6, A = f[0], B = f[1]; Y.poly(x, [[A[0], -w, A[1]], [B[0], -w, B[1]], [B[0], w, B[1]], [A[0], w, A[1]]], m ? D.shade(co, 0.18) : t ? D.shade(co, 0.26) : D.shade(co, -0.24)); if (m) Y.poly(x, [[D.lerp(A[0], B[0], 0.08), -w + 0.02, D.lerp(A[1], B[1], 0.08)], [D.lerp(A[0], B[0], 0.9), -w + 0.02, D.lerp(A[1], B[1], 0.9)], [D.lerp(A[0], B[0], 0.9), w - 0.02, D.lerp(A[1], B[1], 0.9)], [D.lerp(A[0], B[0], 0.08), w - 0.02, D.lerp(A[1], B[1], 0.08)]], vi); });
      cote(PF, w, D.shade(co, -0.06)); cote([[-0.285, 0.275], [-0.175, 0.385], [-0.035, 0.385], [-0.035, 0.275]], w + 0.002, vi); cote([[0, 0.275], [0, 0.385], [0.115, 0.385], [0.245, 0.275]], w + 0.002, vi); cote([[-0.505, 0.115], [-0.505, 0.14], [0.505, 0.14], [0.505, 0.115]], w + 0.002, D.shade(co, -0.28));
      var fa = a + 0.505 * L + 0.002; [-w + 0.02, w - 0.065].forEach(function(b){ Y.poly(x, [[fa, b, 0.085 * kk], [fa, b + 0.045, 0.085 * kk], [fa, b + 0.045, 0.118 * kk], [fa, b, 0.118 * kk]], s > 0 ? "#ffe08a" : "#ff5a4a"); }); [-0.3, 0.3].forEach(function(f){ roue(x, Y, a + s * f * L, w + 0.008, kk, tour * s); }); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, m = M(), f = m.f, d = m.d, A = z.a, B = z.b, tt = z.t, R0 = racines(), s = (f(B) - f(A)) / (B - A), vm = 60 * s, vt = 60 * d(tt), i, dk = D.dk(ctx), bC = !!(m.js && A < m.js && B >= m.js), bD = !!(m.kc && A < m.kc && B > m.kc), eq = Math.abs(f(A) - f(B)) < 0.02, sv = D.nz(Math.round(vm), 0).replace("−0", "0"), pile = R0.list.some(function(q){ return Math.abs(q - tt) < 0.012; }) || (R0.all && tt > A && tt < B);
      Q.fond(ctx, c.W, c.H); var h = TI[0]; TI.forEach(function(q){ if (t >= q[0]) h = q; });
      if (on) titre(ctx, W, h, t);
      else if (bC) Q.head(ctx, W, [["Aucun instant c", RO]], ["la position saute : f n'est pas continue sur [a ; b]", "un saut : f n'est pas continue"]); else if (bD) Q.head(ctx, W, [["Aucun instant c", RO]], ["demi-tour instantané : f n'est pas dérivable en 6 min", "un coin : f n'est pas dérivable"]);
      else if (R0.all) Q.head(ctx, W, "Vitesse constante : " + sv + " km/h", "tous les instants du tronçon conviennent"); else if (eq) Q.head(ctx, W, [["f(a) = f(b) : "], ["vitesse nulle en c", RO]], ["Rolle : c ≈ " + D.nz(R0.list[0] || 0, 2) + " min, l'instant du demi-tour", "Rolle : c ≈ " + D.nz(R0.list[0] || 0, 2) + " min"]);
      else Q.head(ctx, W, [["Moyenne de A à B : "], [sv + " km/h", VE]], ["le compteur l'affiche à c ≈ " + R0.list.map(function(q){ return D.nz(q, 2); }).join(" et ") + " min", "c ≈ " + R0.list.map(function(q){ return D.nz(q, 2); }).join(" et ") + " min"]);
      /* ---- maquette ---- */
      var Y = Q.cadre(Math.min(W / 3.62, 120), W * 0.5, mob ? 252 : 252, dk, orb, [[-1.5, -0.5, 0.5], [1.5, -0.5, 0.5], [1.5, 0.62, -0.2], [-1.5, 0.62, -0.2], [1.5, -0.5, -0.2]], W, 92, 404), kk = 0.72, x0 = -1.12, x1 = 1.12, X = function(p){ return x0 + (p - rng.p0) / (rng.p1 - rng.p0) * (x1 - x0); }, xa = X(f(A)), xb = X(f(B)), xc = X(f(tt)), sens = isFinite(vt) && vt < -0.01 ? -1 : 1;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "r" + z.md + rng.p1.toFixed(2), function(x){ Y.socle(x, -1.5, 1.5, -0.5, 0.62, {sol:"herbe", ep:0.14}); var ga = dk ? "#22304a" : "#5d6878"; Y.poly(x, [[-1.5, -0.22, 0], [1.5, -0.22, 0], [1.5, 0.24, 0], [-1.5, 0.24, 0]], ga); [-0.20, 0.215].forEach(function(b){ Y.poly(x, [[-1.5, b, 0], [1.5, b, 0], [1.5, b + 0.014, 0], [-1.5, b + 0.014, 0]], "#f4f6f9"); }); for (i = 0; i < 13; i++) Y.poly(x, [[-1.46 + i * 0.235, 0.002, 0], [-1.34 + i * 0.235, 0.002, 0], [-1.34 + i * 0.235, 0.018, 0], [-1.46 + i * 0.235, 0.018, 0]], "#f4f6f9");
          Y.poly(x, [[-1.5, 0.42, 0], [1.5, 0.42, 0], [1.5, 0.62, 0], [-1.5, 0.62, 0]], dk ? "#22324c" : "#f6f9fc"); var st = D.nice((rng.p1 - rng.p0) / (mob ? 4.2 : 5)), v; for (v = Math.ceil(rng.p0 / st) * st; v <= rng.p1 + 1e-6 || X(v) < 1.42; v += st){ var xx = X(v); if (xx > 1.42) break; Y.poly(x, [[xx - 0.005, 0.42, 0], [xx + 0.005, 0.42, 0], [xx + 0.005, 0.49, 0], [xx - 0.005, 0.49, 0]], dk ? "#b9cdea" : "#10305c"); (function(v, xx){ Y.plan(x, [xx, 0.555, 0], [0.01, 0, 0], [0, 0.01, 0], function(y){ y.font = "800 " + (mob ? 12.5 : 11.5) + "px Mulish, system-ui, sans-serif"; y.textAlign = "center"; y.textBaseline = "middle"; y.fillStyle = dk ? "#dbe7f8" : "#10305c"; y.fillText(D.nz(v, 1) + (v === 0 ? " km" : ""), 0, 0); }); })(v, xx); } });
        var O = [[-1.34, -0.38, 0.40], [-0.86, -0.40, 0.30], [-0.28, -0.38, 0.42], [0.22, -0.41, 0.30], [0.72, -0.38, 0.38], [1.30, -0.38, 0.34]].map(function(q){ return [q[0], q[1], function(){ Y.arbre(ctx, q[0], q[1], q[2], T0); }]; }), hp = 0.60;
        [[xa, "A"], [xb, "B"]].forEach(function(g){ var cp = dk ? "#7f93b3" : "#8a97a8"; O.push([g[0], -0.29, function(){ Y.ombre(ctx, g[0], -0.29, 0.05, 0.2); Y.tige(ctx, [g[0], -0.29, 0], [g[0], -0.29, hp], 0.035, cp); }]); O.push([g[0], 0.31, function(){ Y.ombre(ctx, g[0], 0.31, 0.05, 0.2); Y.tige(ctx, [g[0], 0.31, 0], [g[0], 0.31, hp], 0.035, cp); Y.boite(ctx, g[0] - 0.03, -0.31, hp - 0.02, 0.06, 0.64, 0.05, dk ? "#5d7aa3" : "#b9c4d2"); Y.boite(ctx, g[0] - 0.05, -0.06, hp - 0.12, 0.10, 0.10, 0.10, dk ? "#e9eef6" : "#2b3b52");}]); });
        if (m.kc) O.push([X(9) + 0.33, 0, function(){ var bx = X(9) + 0.27; Y.ombre(ctx, bx, 0, 0.16, 0.2); Y.boite(ctx, bx, -0.2, 0, 0.06, 0.42, 0.24, dk ? "#8a8f9a" : "#e9edf2"); for (i = 0; i < 4; i++) Y.poly(ctx, [[bx + 0.061, -0.2 + i * 0.105, 0.05], [bx + 0.061, -0.15 + i * 0.105, 0.05], [bx + 0.061, -0.11 + i * 0.105, 0.2], [bx + 0.061, -0.16 + i * 0.105, 0.2]], "#d8433a"); }]);
        O.push([xc, 0, function(){ if (m.js && tt >= m.js && tt < m.js + 0.5) auto(ctx, Y, X(12), 1, kk, 0, 0.35 * (1 - (tt - m.js) * 2)); auto(ctx, Y, xc, sens, kk, (f(tt) - rng.p0) / (rng.p1 - rng.p0) * (x1 - x0), 1); }]);
        Y.trie(ctx, O); });
      var tp = Y.I(xc, 0, 0.28), col = pile ? RO : BL; Q.tag(ctx, tp[0] + (mob ? 54 : 72), Math.max(94, tp[1] - 0.68 * Y.vz - 8), [[(isFinite(vt) ? D.nz(Math.round(vt), 0) : "?") + " km/h", col, mob ? 16 : 18]], tp[0] + (mob ? 17 : 22), tp[1] + (mob ? 8 : 10), W);
      /* les lettres des portiques restent devant la pointe de l'étiquette */
      Q.scene(ctx, function(){ [[xa, "A", "#1a5fa8"], [xb, "B", "#6236c4"]].forEach(function(g){ var q = Y.I(g[0], 0.31, 0.75); D.disc(ctx, q[0], q[1], 13, "#ffffff"); D.disc(ctx, q[0], q[1], 11.5, g[2]); ctx.font = "900 15px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(g[1], q[0], q[1] + 0.5); }); }); if (!SFA.studio) orb.conseil(ctx, 96, 390, T0);
      /* ---- carte : position en fonction du temps ---- */
      var cx = 14, cy = 408, cw = W - 28, gv = gr.value === "v"; Q.carte(ctx, cx, cy, cw, H - cy - 12); D.T(ctx, (mob ? "moyenne " : "moyenne de A à B : ") + sv + " km/h", cx + 14, cy + 19, {s:mob ? 14 : 14.5, w:800, c:VE, a:"left"}); D.T(ctx, (mob ? "compteur " : "compteur : ") + (isFinite(vt) ? D.nz(Math.round(vt), 0) : "?") + " km/h", cx + cw - 14, cy + 19, {s:mob ? 14 : 14.5, w:800, c:col, a:"right"});
      var la = on && !gv ? D.ease(D.u(t, T6 + 0.8, T6 + 2.1)) : 0, fa = f(A), fb = f(B), co = function(q){ return la * (fa + s * (q - A)); }, fn = gv ? function(q){ return 60 * d(q); } : function(q){ return f(q) - co(q); }, u0 = 0, u1 = M5T, lo = 1e9, hi = -1e9, v, zo = on && !gv; if (zo){ u0 = 1; u1 = 9; } for (i = 0; i <= 200; i++){ v = fn(u0 + (u1 - u0) * i / 200); if (isFinite(v)){ lo = Math.min(lo, v); hi = Math.max(hi, v); } } if (gv){ lo = Math.min(lo, 0, vm); hi = Math.max(hi, vm, 20); } if (z.md === "saut" && !gv) hi = 12; var e = hi - lo, y0 = lo - (gv && lo === 0 ? 0 : (0.07 + 0.2 * la) * e), y1 = hi + (gv ? 0.13 : 0.07 + 0.2 * la) * e, st = D.nice(e / 3.4), yt = []; for (v = Math.ceil(y0 / st - 1e-6) * st; v <= y1; v += st) yt.push([v, la > 0 && la < 1 ? null : D.nz(v, 2)]);
      var xt = [0, 2, 4, 6, 8, 10, 12].filter(function(q){ return q >= u0 && q <= u1; }).map(function(q){ return [q, String(q) + (q === (zo ? 8 : 12) ? " min" : "")]; }), g = G.g = D.plot(ctx, {L:cx + 42, R:cx + cw - 32, T:cy + 54, B:H - 40, x0:u0, x1:u1, y0:y0, y1:y1, xt:xt, yt:yt}); g.v = gv;
      if (!gv || A > 0.9) D.T(ctx, gv ? "km/h" : la > 0.5 ? "position, écart avec la corde (km)" : "position f (km)", cx + 14, cy + 41, {s:13.5, w:700, c:D.MUT, a:"left"}); if (gv && lo < 0) D.line(ctx, [[g.L, g.Y(0)], [g.R, g.Y(0)]], D.MUT, 1.2);
      var sj = m.js || m.kc, pa = "#b4bfcc", enc = D.INK; function tr(t0, t1, cc, w){ t0 = Math.max(t0, u0); t1 = Math.min(t1, u1); if (t1 <= t0) return; var P = []; for (i = 0; i <= 140; i++){ var q = t0 + (t1 - t0) * i / 140; if (sj && Math.abs(q - sj) < 1e-9) q += t1 === sj ? -1e-6 : 1e-6; P.push([g.X(q), g.Y(fn(q))]); } D.line(ctx, P, cc, w); }
      if (sj){ tr(0, sj, pa, 2.6); tr(sj, M5T, pa, 2.6); tr(0, Math.min(tt, sj), enc, 3.2); tr(sj, tt, enc, 3.2); if (gv || m.js) [-1e-6, 1e-6].forEach(function(q){ D.dot(ctx, g.X(sj), g.Y(fn(sj + q)), D.INK, 4); }); } else { tr(0, M5T, pa, 2.6); tr(0, tt, enc, 3.2); }
      var ex = gv ? 0 : 0.1 * (B - A), sl = s * (1 - la), ga0 = fn(A), gb0 = fn(B); if (gv){ [A, B].forEach(function(q){ D.line(ctx, [[g.X(q), g.T - 4], [g.X(q), g.B]], q === A ? BL : "#6236c4", 1.6, [4, 4]); }); D.line(ctx, [[g.X(A), g.Y(vm)], [g.X(B), g.Y(vm)]], VE, 3.2); } else D.line(ctx, [[g.X(A - ex), g.Y(ga0 - sl * ex)], [g.X(B + ex), g.Y(gb0 + sl * ex)]], VE, 3);
      var sp = on ? 1.7 : Math.min(1.5, (B - A) * 0.35 + 0.4); if (!R0.all) R0.list.forEach(function(q, j){ if (on && tt < q - 0.005) return; var fc = fn(q), nm = (R0.list.length > 1 ? "c_{" + (j + 1) + "}" : "c") + " ≈ " + D.nz(q, 2); if (!gv) D.line(ctx, [[g.X(q - sp), g.Y(fc - sl * sp)], [g.X(q + sp), g.Y(fc + sl * sp)]], RO, 3); D.line(ctx, [[g.X(q), g.Y(fc)], [g.X(q), g.B]], RO, 1.3, [3, 3]); D.disc(ctx, g.X(q), g.Y(fc), 6, RO); D.T(ctx, nm, D.clamp(g.X(q) + 6, g.L, g.R - 60), g.B - 11, {s:14, w:800, c:RO, a:"left", halo:true}); });
      if (tt >= u0 && tt <= u1){ if (!gv && isFinite(vt) && !pile) D.line(ctx, [[g.X(tt - 1.1), g.Y(fn(tt) - (d(tt) - la * s) * 1.1)], [g.X(tt + 1.1), g.Y(fn(tt) + (d(tt) - la * s) * 1.1)]], BL, 2.6); var yc = fn(tt); if (isFinite(yc)) D.dot(ctx, g.X(tt), g.Y(yc), pile ? RO : BL, 6.5); }
      [[A, gv ? fa : ga0, BL, "A"], [B, gv ? fb : gb0, "#6236c4", "B"]].forEach(function(q){ var gx = g.X(q[0]), gy = gv ? g.T - 3 : g.Y(q[1]); D.dot(ctx, gx, gy, q[2], on ? 5 : 7.5); if (gv){ var ga = gx + 26 > g.R + 14 ? -15 : 15; D.T(ctx, q[3], gx + ga, g.T + 11, {s:15, w:900, c:q[2], halo:true}); } else D.T(ctx, q[3], gx - 4, gy - 16 < g.T - 4 ? gy + 17 : gy - 16, {s:15, w:900, c:q[2], halo:true}); }); V.end();
      /* cases et note */
      ro.set(0, D.fx(vm, 1) + " km/h"); ro.set(1, R0.all ? "tout c de ]a ; b[" : R0.list.length ? R0.list.map(function(q){ return D.fx(q, 2); }).join(" et ") + " min" : "aucun"); ro.set(2, isFinite(vt) ? D.nz(vt, 0) + " km/h" : "non définie"); ro.set(3, bC ? "pas continue (saut)" : bD ? "pas dérivable (coin)" : "vérifiées");
      var tx, kd = "", F1 = function(q, n){ return D.fx(q, n); };
      if (z.msg){ tx = z.msg; kd = "warn"; } else if (bC){ tx = "Le saut en t = 8 min est dans [a ; b] : f n'est pas continue. La corde a une pente de " + F1(vm, 0) + " km/h alors que le compteur indique toujours 90 km/h : <b>aucun c</b>, la conclusion tombe. Une vraie voiture ne se téléporte pas : sa position est continue."; kd = "bad"; }
      else if (bD){ tx = "Le coin en t = 6 min est dans ]a ; b[ : f n'y est pas dérivable. La vitesse saute de +90 à −90 km/h sans passer par " + F1(vm, 0) + " km/h : <b>aucun c</b>." + (eq ? " Même avec f(a) = f(b), Rolle ne s'applique pas." : ""); kd = "bad"; }
      else if (eq){ tx = "f(a) = f(b) : la corde est horizontale, la vitesse moyenne est nulle. <b>Rolle</b> : il existe c ∈ ]a ; b[ avec f′(c) = 0" + (R0.list.length ? " ; ici c ≈ " + F1(R0.list[0], 2) + " min, l'instant du demi-tour." : "."); kd = "ok"; }
      else if (R0.all){ tx = "Vitesse constante sur [a ; b] : la corde est confondue avec la courbe, et tout c de ]a ; b[ convient."; kd = "ok"; }
      else if (z.md === "auto"){ tx = "Pente de la corde : (f(b) − f(a))/(b − a) ≈ " + F1(fb - fa, 2) + " km / " + D.nz(B - A, 1) + " min ≈ " + F1(vm, 1) + " km/h. " + (vm > 120 ? "Plus de 120 km/h : le théorème garantit qu'à un instant c le compteur a indiqué cette vitesse. L'excès est prouvé sans avoir été vu." : "Le compteur a forcément indiqué cette vitesse à un instant c, mais rien ne prouve un excès au-delà de 120 km/h."); kd = vm > 120 ? "warn" : ""; }
      else tx = "Pente de la corde : " + F1(vm, 1) + " km/h. Il existe " + (R0.list.length > 1 ? R0.list.length + " instants c" : "un instant c") + " où le compteur indique exactement cette vitesse. Clique « Égaliser f(a) et f(b) » pour obtenir le cas de Rolle."; if (nv !== tx + kd){ nv = tx + kd; nq.set(tx, kd); } }
    etendue(); drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (z.play && !drag){ if (z.hold > 0){ z.hold -= dt; if (z.hold <= 0) z.t = 0; } else if (z.gel > 0) z.gel -= dt; else { var n = Math.min(M5T, z.t + M5T / 10 * Math.min(dt, 0.1)), q = racines(); if (!q.all) q.list.forEach(function(r){ if (z.t < r - 1e-9 && n >= r){ n = r; z.gel = 1.2; } }); z.t = n; if (n >= M5T) z.hold = 1.2; } }
      render(); }).play();
  }
});
})();
/* </v8 ma-accroissements-finis> */

/* =====================================================================================================
   2. Intégrales impropres : peindre une aire infinie avec une quantité finie de peinture ; rente perpétuelle
   ===================================================================================================== */
function m5A1(p, b){ return Math.abs(p - 1) < 1e-9 ? Math.log(b) : (Math.pow(b, 1 - p) - 1) / (1 - p); }
function m5A2(p, c){ return Math.abs(p - 1) < 1e-9 ? -Math.log(c) : (1 - Math.pow(c, 1 - p)) / (1 - p); }
function m5sup(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(q){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+q]; }); }
function m5big(x, d){ if (!isFinite(x)) return "+∞"; if (x < 100) return F(x, d == null ? 3 : d); if (x < 1e5) return m5grp(x, 0); var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (m >= 9.995){ m = 1; e++; } return F(m, 2) + "·10" + m5sup(e); }
/* au-delà du milliard : notation scientifique (« 5,09·10¹⁷ € »), jamais un nombre à 15 chiffres */
function m5eur(x){ return !isFinite(x) ? "+∞" : x < 1e6 ? m5grp(x, 0) + " €" : x < 1e9 ? F(x / 1e6, 2) + " M€" : m5big(x) + " €"; }
/* texte du canevas avec de VRAIS exposants : les caractères exposants Unicode (¹, ⁻, ᵖ, ʳ…) sont redessinés
   en petite police remontée (sinon certaines polices les font tomber en indices).
   o = {size, color, align, weight, math, mono, halo, bg, border, measure} ; renvoie la largeur */
var M5SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺⁽⁾ᵖʳᵍᵗᵀˣⁿ", M5NRM = "0123456789−+()prgtTxn";
function m5segs(s){ var out = [], cur = null; for (var i = 0; i < s.length; i++){ var j = M5SUP.indexOf(s[i]), up = j >= 0, ch = up ? M5NRM[j] : s[i]; if (!cur || cur.up !== up){ cur = {t: "", up: up}; out.push(cur); } cur.t += ch; } return out; }
function m5rich(c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = o.size || 11, wt = o.weight || 700, ss = Math.round(size * 7.2) / 10;
  var fam = o.math ? "'STIX Two Text', 'Cambria Math', serif" : o.mono ? "'JetBrains Mono', ui-monospace, monospace" : "Mulish, system-ui, sans-serif";
  var fB = wt + " " + size + "px " + fam, fS = wt + " " + ss + "px " + fam, sg = m5segs(String(s)), w = 0;
  ctx.save(); sg.forEach(function(q){ ctx.font = q.up ? fS : fB; q.w = ctx.measureText(q.t).width; w += q.w; });
  if (o.measure){ ctx.restore(); return w; }
  var x0 = o.align === "left" ? x : o.align === "right" ? x - w : x - w / 2;
  if (o.bg){ var ph = size + 8; D.rrect(c, x0 - 6, y - ph / 2, w + 12, ph, Math.min(7, ph / 2)); ctx.fillStyle = o.bg; ctx.fill(); if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1; ctx.stroke(); } }
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
  [0, 1].forEach(function(pass){ var xx = x0; sg.forEach(function(q){ ctx.font = q.up ? fS : fB; var yy = q.up ? y - size * 0.36 : y;
    if (pass === 0 && o.halo){ ctx.lineWidth = 3; ctx.strokeStyle = o.halo; ctx.strokeText(q.t, xx, yy); }
    if (pass === 1){ ctx.fillStyle = o.color || P.ink; ctx.fillText(q.t, xx, yy); } xx += q.w; }); });
  ctx.restore(); return w;
}
/* étiquette rouge posée sur la peinture : pastille rouge opaque, texte blanc */
function m5tag(c, s, x, y, size){ m5rich(c, s, x, y, {size: size || 11, color: "#ffffff", weight: 800, bg: P.red, border: "rgba(255,255,255,.85)"}); }
function m5tagW(c, s, size){ return m5rich(c, s, 0, 0, {size: size || 11, weight: 800, measure: true}) + 12; }
function m5pct(q){ var x = 100 * q; return x >= 99.95 ? F(x, 3) : x >= 99 ? F(x, 2) : F(x, 1); }
function m5PV(Fl, r, g, T){ var q = r - g; return Math.abs(q) < 1e-12 ? Fl * T : Fl * (1 - Math.exp(-q * T)) / q; }
/* peintre vu de face, pieds en (x, y), taille h ; (hx, hy) = point tenu par les mains */
function m5painter(ctx, x, y, h, hx, hy){
  ctx.save();
  var sh = ctx.createRadialGradient(x, y, 1, x, y, h * 0.3); sh.addColorStop(0, "rgba(20,25,35,.3)"); sh.addColorStop(1, "rgba(20,25,35,0)"); ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.2); ctx.beginPath(); ctx.arc(0, 0, h * 0.3, 0, 7); ctx.fillStyle = sh; ctx.fill(); ctx.restore();
  var u = h / 100;
  /* jambes et chaussures */
  ctx.fillStyle = "#e9edf2"; ctx.strokeStyle = "#9aa5b4"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x - 9 * u, y - 46 * u); ctx.lineTo(x - 11 * u, y - 3 * u); ctx.lineTo(x - 3 * u, y - 3 * u); ctx.lineTo(x, y - 40 * u); ctx.lineTo(x + 3 * u, y - 3 * u); ctx.lineTo(x + 11 * u, y - 3 * u); ctx.lineTo(x + 9 * u, y - 46 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3b2a1d"; D.rrect({ctx: ctx}, x - 13 * u, y - 5 * u, 10 * u, 5 * u, 2 * u); ctx.fill(); D.rrect({ctx: ctx}, x + 3 * u, y - 5 * u, 10 * u, 5 * u, 2 * u); ctx.fill();
  /* salopette */
  var go = ctx.createLinearGradient(x - 14 * u, 0, x + 14 * u, 0); go.addColorStop(0, "#ffffff"); go.addColorStop(1, "#c9d1db");
  ctx.beginPath(); ctx.moveTo(x - 13 * u, y - 76 * u); ctx.quadraticCurveTo(x, y - 80 * u, x + 13 * u, y - 76 * u); ctx.lineTo(x + 11 * u, y - 44 * u); ctx.lineTo(x - 11 * u, y - 44 * u); ctx.closePath(); ctx.fillStyle = go; ctx.fill(); ctx.strokeStyle = "#9aa5b4"; ctx.stroke();
  [[-5, -60, "#2a8fa0"], [4, -52, "#2a8fa0"], [6, -68, "#2a8fa0"]].forEach(function(s){ ctx.beginPath(); ctx.arc(x + s[0] * u, y + s[1] * u, 1.8 * u, 0, 7); ctx.fillStyle = s[2]; ctx.fill(); });
  /* bras vers les mains */
  ctx.strokeStyle = "#f0c9a5"; ctx.lineCap = "round"; ctx.lineWidth = 5 * u;
  ctx.beginPath(); ctx.moveTo(x - 11 * u, y - 72 * u); ctx.quadraticCurveTo(x - 16 * u, y - 58 * u, hx, hy + 6 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 11 * u, y - 72 * u); ctx.quadraticCurveTo(x + 6 * u, y - 60 * u, hx + 2 * u, hy - 6 * u); ctx.stroke();
  /* tête et chapeau de papier */
  var gh = ctx.createRadialGradient(x - 3 * u, y - 89 * u, 1, x, y - 87 * u, 9 * u); gh.addColorStop(0, "#fbe0c4"); gh.addColorStop(1, "#d9a67a");
  ctx.beginPath(); ctx.arc(x, y - 87 * u, 8.5 * u, 0, 7); ctx.fillStyle = gh; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 10 * u, y - 92 * u); ctx.lineTo(x, y - 106 * u); ctx.lineTo(x + 10 * u, y - 92 * u); ctx.closePath(); ctx.fillStyle = "#f7f3e8"; ctx.fill(); ctx.strokeStyle = "#b9b09a"; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = "#2c3a4e"; ctx.beginPath(); ctx.arc(x - 3 * u, y - 87 * u, 1.1 * u, 0, 7); ctx.arc(x + 3 * u, y - 87 * u, 1.1 * u, 0, 7); ctx.fill();
  ctx.restore();
}
/* rouleau : centre (x, y), largeur w */
function m5roller(ctx, x, y, w, col){
  var g = ctx.createLinearGradient(0, y - 5, 0, y + 5); g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, col); g.addColorStop(1, "#0b3a44");
  ctx.save(); D.rrect({ctx: ctx}, x - w / 2, y - 5, w, 10, 4); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
}
/* pot de peinture en volume ; lvl = part restante (0 → 1) */
function m5can(c, x, y, w, h, lvl, col){
  var ctx = c.ctx, ry = w * 0.16;
  ctx.save();
  var gb = ctx.createLinearGradient(x, 0, x + w, 0); gb.addColorStop(0, "#8f99a6"); gb.addColorStop(0.35, "#f3f6f9"); gb.addColorStop(0.7, "#bcc5d0"); gb.addColorStop(1, "#6d7784");
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.ellipse(x + w / 2, y + h, w / 2, ry, 0, PI, 0, true); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fillStyle = gb; ctx.fill();
  ctx.fillStyle = col; ctx.globalAlpha = 0.9; ctx.fillRect(x, y + h * 0.28, w, h * 0.38); ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, ry, 0, 0, 7); ctx.fillStyle = "#3d4651"; ctx.fill();
  if (lvl > 0.02){ ctx.beginPath(); ctx.ellipse(x + w / 2, y + 1, w / 2 - 2, ry - 1.5, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); }
  ctx.strokeStyle = "#596370"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, ry, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + 2, w * 0.55, PI * 1.1, PI * 1.9); ctx.stroke();
  ctx.restore();
}
/* tirelire ; lvl = remplissage (0 → 1) */
function m5pig(c, x, y, w, lvl){
  var ctx = c.ctx, h = w * 0.62, cx = x + w * 0.48, cy = y + h * 0.5;
  ctx.save();
  ctx.fillStyle = "#e58fa6"; [[0.25, 1], [0.62, 1]].forEach(function(l){ D.rrect(c, x + w * l[0], cy + h * 0.3, w * 0.1, h * 0.28, 3); ctx.fill(); });
  var g = ctx.createRadialGradient(cx - w * 0.12, cy - h * 0.2, 2, cx, cy, w * 0.5); g.addColorStop(0, "#ffd6e1"); g.addColorStop(1, "#e0869e");
  ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.42, h * 0.42, 0, 0, 7); ctx.fillStyle = g; ctx.fill();
  /* contenu : niveau de pièces */
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.36, h * 0.35, 0, 0, 7); ctx.clip();
  var top = cy + h * 0.35 - 2 * h * 0.35 * m5cl(lvl, 0, 1); var gc = ctx.createLinearGradient(0, top, 0, cy + h * 0.35); gc.addColorStop(0, "#ffe38a"); gc.addColorStop(1, "#c98b12"); ctx.fillStyle = gc; ctx.fillRect(cx - w * 0.4, top, w * 0.8, h); ctx.restore();
  ctx.strokeStyle = "#b5566f"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.42, h * 0.42, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx + w * 0.42, cy + h * 0.02, w * 0.07, h * 0.13, 0, 0, 7); ctx.fillStyle = "#f0a5b8"; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + w * 0.14, cy - h * 0.36); ctx.lineTo(cx + w * 0.24, cy - h * 0.56); ctx.lineTo(cx + w * 0.3, cy - h * 0.3); ctx.closePath(); ctx.fillStyle = "#e58fa6"; ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3a2430"; ctx.beginPath(); ctx.arc(cx + w * 0.25, cy - h * 0.1, 1.8, 0, 7); ctx.fill();
  ctx.fillStyle = "#6e2b3d"; D.rrect(c, cx - w * 0.12, cy - h * 0.43, w * 0.2, 3.5, 1.5); ctx.fill();
  ctx.restore();
}

/* <v8 ma-integrale-impropre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'aire sous la courbe se verse dans une colonne de largeur 1, à la même échelle ; la colonne plafonne (converge) ou monte sans fin (diverge) */
var M = D.M, H = 620;
SFA.sim({
  id: "ma-integrale-impropre", ch: "c04", tag: "Intégrales impropres",
  titre: "Une aire infinie peut être finie : 1/xᵖ jusqu'à l'infini",
  resume: "L'aire sous 1/xᵖ, de 1 jusqu'à b, se verse dans une colonne de largeur 1. Quand b part à l'infini, la colonne plafonne si p > 1 et monte sans fin sinon. Deux autres cas : la fonction non bornée en 0 et la rente perpétuelle.",
  but: "Attrape la borne b (poignée orange) et tire-la vers l'infini, ou glisse sur le graphe du bas : la colonne bleue a toujours la même aire que la région hachurée. Règle l'exposant p et cherche à partir de quand la colonne ne plafonne plus. L'onglet « Rente perpétuelle » remplace la courbe par un flux d'argent actualisé.",
  aRetenir: "Une intégrale impropre se définit par une limite : ∫<sub>1</sub><sup>+∞</sup> dx/xᵖ = lim<sub>b→+∞</sub> ∫<sub>1</sub><sup>b</sup> dx/xᵖ. Elle converge (vers 1/(p − 1)) si p &gt; 1 et diverge si p ≤ 1. Près de 0, c'est l'inverse : ∫<sub>0</sub><sup>1</sup> dx/xᵖ converge (vers 1/(1 − p)) si p &lt; 1 et diverge si p ≥ 1. p = 1 diverge dans les deux cas (la primitive est ln x).",
  piege: "Une fonction qui tend vers 0 ne suffit pas : 1/x tend vers 0 et pourtant son aire jusqu'à l'infini est infinie. Et n'évalue jamais la primitive directement en une borne interdite : écris toujours la limite.",
  build: function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T2 = 3.2, T3 = 5.8, T3b = 7, T4 = 9.8, T4b = 11.3, T5 = 15.2, T6 = 20.7, T7 = 23.6, T0 = 0, G = {}, drag = null, tenu = 0, auto = false, s = 0, y1 = 1.45, s0 = 0, px0 = 0;
    var md = k.seg("Situation", [["inf", "Borne infinie"], ["zero", "Fonction non bornée"], ["rente", "Rente perpétuelle"]], "inf", function(v){ stop(); mode(v); });
    var sp = k.slider("Exposant p", 0.2, 3, 0.05, 2, "", function(){ stop(); part(); });
    var ss = k.slider("Borne", 0, 4, 0.01, 0, "", function(v){ stop(); auto = false; s = v; });
    var sF = k.slider("Flux annuel F", 1000, 20000, 500, 5000, "€/an", function(){ stop(); }), sr = k.slider("Taux d'actualisation r", 1, 15, 0.5, 5, "%/an", function(){ stop(); }), sg = k.slider("Croissance du flux g", 0, 10, 0.5, 0, "%/an", function(){ stop(); });
    k.button("Partir vers la limite", function(){ stop(); part(); }, true);
    var demo = D.demo(k, function(){ md.set("inf"); mode("inf"); auto = false; drive(0); }), ro = k.readouts(["Borne", "Aire", "Limite", "Verdict"]), nq = k.note("", ""), nv = "", roL = ro.el.querySelectorAll("small");
    function stop(){ demo.stop(); }
    function part(){ s = 0; auto = true; tenu = 0; }
    function smax(){ return md.value === "rente" ? 2.5 : 4; }
    function mode(v){ if (v === "inf") sp.set(2); if (v === "zero") sp.set(0.5); ss.el.max = smax(); part(); m5show(sp, v !== "rente"); [sF, sr, sg].forEach(function(x){ m5show(x, v === "rente"); }); (v === "inf" ? ["Borne b", "Aire de 1 à b", "Limite si b → +∞", "Verdict"] : v === "zero" ? ["Borne c", "Aire de c à 1", "Limite si c → 0⁺", "Verdict"] : ["Horizon T", "Valeur sur [0 ; T]", "Rente F/(r − g)", "Part atteinte"]).forEach(function(t, i){ roL[i].textContent = t; }); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var l2 = Math.log10(2); sp.set(t < T5 ? 2 : 1); s = t < T5 ? va(t, [[0, 0.12], [3, l2], [T3, l2], [T3b, 1], [T4, 1], [T4b, 4]]) : va(t, [[T5, 0.12], [16.9, 0.3], [17.4, 0.3], [T6, 4]]); y1 = va(t, [[17.4, 1.45], [18.4, 3.05], [30, 3.05]]); ss.set(s); }
    /* un titre à tout instant : il part quand la borne part, l'aire s'y écrit quand la borne est arrivée (3e valeur, en s) */
    var TI = [[0, [["Une aire sans fin peut-elle être finie ?"]]], [T2, [["De 1 à 2 : "], ["aire 0,5", "BL"]]], [T3, [["De 1 à 10 : "], ["aire 0,9", "BL"]], T3b - T3], [T4, [["À l'infini : "], ["aire 1", "RO"], [", pas plus"]], T4b - T4], [T5, [["Et sous la courbe 1/*x* ?"]]], [T6, [["Cette fois : "], ["aucune limite", "RO"]]],
      [T7, [["Finie sous 1/*x*^{2}, "], ["infinie sous 1/*x*", "RO"]]]];
    function titre(ctx, W, h, t){ var P = h[1], s = W < 420 ? 25 : 29, x = 20, a = t < 0.3 ? 1 : D.u(t, h[0], h[0] + 0.25), b = D.u(t, h[0] + (h[2] || 0), h[0] + (h[2] || 0) + 0.25); function tw(){ return P.reduce(function(z, p){ return z + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5; P.forEach(function(p, i){ ctx.save(); ctx.globalAlpha *= i ? Math.min(a, b) : a; x += M.T(ctx, p[0], x, 38, {s:s, st:"b", c:p[1]}); ctx.restore(); }); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24 ? "b" : G.B && p.x > G.B.L - 10 && p.x < G.B.R + 12 && p.y > G.B.T - 10 && p.y < G.B.B + 22 ? "g" : null; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = h; if (h){ stop(); auto = false; s0 = s; px0 = p.x; } } if (drag && type !== "up"){ var x, v; if (drag === "g") v = G.B.ix(p.x); else if (G.off) v = s0 + (p.x - px0) / 90; else { x = G.A.ix(p.x); v = md.value === "zero" ? -Math.log10(D.clamp(x, 1e-4, 1)) : Math.log10(Math.max(1, x)); if (md.value !== "zero" && p.x > G.A.R - 8) v = s + 0.05; if (md.value === "zero" && p.x < G.A.L + 5) v = s + 0.05; } s = D.clamp(v, 0, smax()); ss.set(s); } if (type === "up") drag = null; });
    function nb(v){ return !isFinite(v) ? "+∞" : v >= 1e5 ? m5big(v) : D.nz(v, v >= 100 ? 0 : v >= 10 ? 2 : 4); }
    function ega(v){ return v < 1e5 && Math.abs(v * (v >= 100 ? 1 : v >= 10 ? 1e2 : 1e4) - Math.round(v * (v >= 100 ? 1 : v >= 10 ? 1e2 : 1e4))) < 1e-5 ? " = " : " ≈ "; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, mo = md.value, p = sp.value, un = Math.abs(p - 1) < 1e-9, F0 = sF.value, r = sr.value / 100, g = sg.value / 100, i, bn, ai, lim, conv, fx, Ao; s = D.clamp(s, 0, smax());
      if (mo === "inf"){ bn = Math.pow(10, s); ai = m5A1(p, bn); conv = p > 1 + 1e-9; lim = conv ? 1 / (p - 1) : Infinity; Ao = function(u){ return m5A1(p, Math.pow(10, u)); }; fx = function(x){ return Math.pow(x, -p); }; } else if (mo === "zero"){ bn = Math.pow(10, -s); ai = m5A2(p, bn); conv = p < 1 - 1e-9; lim = conv ? 1 / (1 - p) : Infinity; Ao = function(u){ return m5A2(p, Math.pow(10, -u)); }; fx = function(x){ return Math.pow(x, -p); }; } else { bn = Math.pow(10, s); ai = m5PV(F0, r, g, bn); conv = r > g + 1e-12; lim = conv ? F0 / (r - g) : Infinity; Ao = function(u){ return m5PV(F0, r, g, Math.pow(10, u)); }; fx = function(x){ return F0 * Math.exp(-(r - g) * x); }; }
      var pn = D.nz(p, 2), xp = un ? "*x*" : "*x*^{" + pn + "}", z = {inf:"*b*", zero:"*c*", rente:"*T*"}[mo], bt = mo === "zero" ? (bn >= 0.001 ? D.nz(bn, 4) : "10^{−" + D.nz(s, 1) + "}") : D.fx(bn, bn < 10 && mo !== "rente" ? 2 : bn < 100 ? 1 : 0).replace(/,0+$/, "");
      M.page(ctx, W, H); var h = TI[0]; TI.forEach(function(q){ if (t >= q[0]) h = q; }); var fin = on ? t >= T4b && t < T5 || t >= T6 : true;
      if (on) titre(ctx, W, h, t);
      else if (mo === "rente") M.head(ctx, W, conv ? [["Payée sans fin : "], [D.fx(lim, 0) + " €", "RO"]] : [["Valeur "], ["infinie", "RO"]], conv ? ["une valeur finie : les années lointaines comptent de moins en moins", "les années lointaines ne comptent presque plus"] : ["la croissance *g* compense ou dépasse le taux *r*", "*g* ≥ *r* : aucune limite"]);
      else M.head(ctx, W, conv ? [["Aire finie : "], [nb(lim), "RO"]] : [["Aire "], ["infinie", "RO"]], mo === "inf" ? "*p* = " + pn + (conv ? " > 1 : l'intégrale converge" : un ? " : l'intégrale diverge (cas limite)" : " < 1 : l'intégrale diverge") : "*p* = " + pn + (conv ? " < 1 : l'intégrale converge" : un ? " : l'intégrale diverge (cas limite)" : " > 1 : l'intégrale diverge"));
      /* la formule, avec ses nombres */
      var e1 = D.nz(Math.abs(1 - p), 2), pw = function(x, neg){ return e1 === "1" ? (neg ? {f:["1", [x, "OR"]]} : [x, "OR"]) : [x + "^{" + (neg ? "−" : "") + e1 + "}", "OR"]; }, num, L, va1 = mo === "rente" ? D.fx(ai, 0) + " €" : nb(ai), eg = mo === "rente" ? " ≈ " : ega(ai);
      if (mo === "rente") L = [{g:"∫", b:"0", h:"*T*", c:"EN"}, "*F* e^{−(*r*−*g*)*t*} d*t*", eg, [va1, "BL"]];
      else { num = mo === "inf" ? (un ? ["ln ", ["*b*", "OR"]] : conv ? ["1 − ", pw("*b*", 1)] : [pw("*b*"), " − 1"]) : un ? ["− ln ", ["*c*", "OR"]] : conv ? ["1 − ", pw("*c*")] : [pw("*c*", 1), " − 1"]; L = [{g:"∫", b:mo === "inf" ? "1" : "*c*", h:mo === "inf" ? "*b*" : "1"}, {f:["d*x*", xp]}, " = "].concat(un || e1 === "1" ? num : [{f:[num, e1]}], [eg, [va1, "BL"]]); }
      M.eq(ctx, L, W / 2, 125, {s:mob ? 26 : 30, mx:W - 44});
      if (fin) M.T(ctx, M.pick(ctx, [z + (mo === "zero" ? " → 0 : " : " → +∞ : ") + (conv ? "l'aire tend vers " + (mo === "rente" ? D.fx(lim, 0) + " €" : nb(lim)) : "l'aire dépasse toute valeur")], 17, "i", W - 40), W / 2, 179, {s:17, st:"i", c:"RO", a:"center"});
      /* ---- la courbe, l'aire, la colonne de même aire ---- */
      var x1 = mo === "inf" ? 6.4 : mo === "zero" ? 2.7 : D.clamp(1.2 * bn, 20, 110), cy1 = mo === "rente" ? 1.3 * F0 : y1, xt = [], yt = [], v, st = mo === "rente" ? D.nice(x1 / 5) : 1; for (v = st; v < x1; v += st) xt.push([v, D.nz(v, 1)]); st = mo === "rente" ? D.nice(cy1 / 3) : cy1 > 2.2 ? 1 : 0.5; for (v = st; v < cy1 * 0.97; v += st) yt.push([v, mo === "rente" ? D.nz(v / 1000, 1) + " k€" : D.nz(v, 1)]);
      var A = G.A = M.axes(ctx, {L:mo === "rente" ? 62 : 46, R:W - 32, T:212, B:388, x0:0, x1:x1, y0:0, y1:cy1, xt:mo === "zero" ? [[1, "1"]] : xt, yt:yt, nx:null}), X = A.X, Y = A.Y, off = G.off = mo !== "zero" && bn > x1 * 0.97, a0 = mo === "inf" ? 1 : mo === "zero" ? bn : 0, a1 = mo === "zero" ? 1 : Math.min(bn, x1);
      M.T(ctx, mo === "rente" ? "*t* (ans)" : "*x*", A.R + 16, A.B + (mo === "rente" ? 32 : 15), {s:16, a:"right"});
      var reg = function(x){ x.moveTo(X(a0), A.B); for (i = 0; i <= 140; i++){ var q = mo === "zero" ? a0 * Math.pow(a1 / a0, i / 140) : a0 + (a1 - a0) * i / 140; x.lineTo(X(q), Math.max(A.T - 6, Y(fx(q)))); } x.lineTo(X(a1), A.B); x.closePath(); };
      if (a1 > a0 + 1e-6){ M.zone(ctx, reg, "BL", 0.2); M.hach(ctx, reg, "BL", 7, [A.L, A.T - 8, A.R + 4, A.B]); }
      if (on && t >= T5) M.courbe(ctx, function(x){ return 1 / (x * x); }, A, 1, x1, M.pale(ctx, "EN", 0.6), 1.6, [4, 4]);
      if (mo === "zero") M.courbe(ctx, fx, A, 0.004, x1, "EN", 2.8, null, 500); else M.courbe(ctx, fx, A, a0, x1, "EN", 2.8);
      if (mo === "zero") M.T(ctx, "*y* = 1/" + xp, X(Math.pow(0.74 * cy1, -1 / p)) + 12, Y(0.74 * cy1), {s:18, c:"EN"}); else M.T(ctx, mo === "rente" ? "*F* e^{−(*r*−*g*)*t*}" : "*y* = 1/" + xp, W - 20, A.T + 2, {s:19, c:"EN", a:"right"});
      if (mo !== "rente"){ var k0 = mo === "inf" ? 0 : 1.45, hc = Math.min(ai, cy1 * 1.02), de = ai > cy1, xa = X(k0), xb = X(k0 + 1), col = function(x){ x.rect(xa, Y(hc), xb - xa, A.B - Y(hc)); }; if (ai > 1e-6){ M.zone(ctx, col, "BL", 0.34); M.hach(ctx, col, "BL", 7, [xa, A.T - 8, xb, A.B]); M.line(ctx, [[xa, A.B], [xa, Y(hc)]].concat(de ? [] : [[xb, Y(hc)], [xb, A.B]]), "BL", 2); if (de) M.line(ctx, [[xb, Y(hc)], [xb, A.B]], "BL", 2); }
        if (conv && lim < cy1 && fin) M.line(ctx, [[xa - (mo === "zero" ? 8 : 0), Y(lim)], [mo === "inf" ? A.R : xb + 12, Y(lim)]], "RO", 1.6, [6, 4]); if (conv && lim < cy1 && fin) M.T(ctx, "limite " + nb(lim), mo === "inf" ? X(4.85) : xb, Y(lim) - 12, {s:16, c:"RO", a:mo === "inf" ? "center" : "right"});
        if (de) M.fl(ctx, (xa + xb) / 2, Y(cy1 * 0.66), (xa + xb) / 2, Y(cy1 * 0.95), "RO", 3); else if (!(conv && lim < cy1 && fin && Y(ai) - Y(lim) < 30)) M.T(ctx, D.nz(ai, 2), (xa + xb) / 2 + (mo === "inf" ? 3 : 0), Y(hc) - 12, {s:17, c:"BL", a:"center"}); if (mo === "zero") M.T(ctx, "même aire", (xa + xb) / 2, A.B + 15, {s:14.5, st:"i", c:"BL", a:"center"}); }
      else if (conv && 1 / (r - g) < x1){ M.line(ctx, [[X(0), Y(F0)], [X(1 / (r - g)), Y(F0)], [X(1 / (r - g)), A.B]], "RO", 1.8, [6, 4]); M.T(ctx, "même aire que *F* × " + D.nz(1 / (r - g), 1) + " ans", X(0) + 12, Y(F0) - 13, {s:15.5, c:"RO"}); }
      /* la borne, à glisser */
      var xbn = off ? A.R - 2 : X(bn), rl = conv ? lim / cy1 : 0, hy = mo === "zero" ? 0 : (mo === "inf" && rl > 0.26 && rl < 0.62 && fin ? A.B - Y(lim) + 27 : 0.40 * (A.B - A.T)); if (mo !== "zero"){ M.line(ctx, [[xbn, A.B], [xbn, A.B - hy]], "OR", 1.8, [6, 4]); var tb = z + " = " + bt + (mo === "rente" ? " ans" : "") + (off ? " →" : ""), wb = M.w(ctx, tb, 18); M.T(ctx, tb, Math.min(xbn - (off ? 0 : 4), W - 18 - wb), A.B - hy - 13, {s:18, c:"OR"}); } else M.T(ctx, z + " = " + bt, Math.max(A.L - 6, Math.min(X(bn) - 4, X(1) - 84)), A.B + 32, {s:17, c:"OR"});
      G.h = [xbn, A.B]; if (on) M.pt(ctx, xbn, A.B, "OR", 5.5); else M.poi(ctx, xbn, A.B, "OR", 7.5, T0);
      /* ---- l'aire en fonction de la borne ---- */
      var Sm = smax(), yT = conv ? lim * 1.28 : Ao(Sm) * 1.1, yt2 = []; if (!(yT > 0)) yT = 1; st = D.nice(yT / 2.6); for (v = st; v <= yT * 0.98; v += st) yt2.push([v, mo === "rente" ? (v >= 1e6 ? m5big(v / 1000) : D.fx(v / 1000, 0)) : v >= 1e4 ? m5big(v) : D.nz(v, 2)]);
      var xt2 = (mo === "zero" ? [[0, "1"], [1, "0,1"], [2, "0,01"], [3, "10^{−3}"], [4, "10^{−4}"]] : [[0, "1"], [1, "10"], [2, "100"], [3, "1 000"], [4, "10^{4}"]]).slice(0, mo === "rente" ? 3 : 5), B = G.B = M.axes(ctx, {L:62, R:W - 32, T:456, B:556, x0:0, x1:Sm, y0:0, y1:yT, xt:xt2, yt:yt2}); M.T(ctx, mo === "rente" ? "valeur (k€) selon *T* (ans)" : mo === "inf" ? "aire de 1 à *b*, selon *b*" : "aire de *c* à 1, selon *c*", B.L + 12, B.T - 14, {s:15.5, st:"i", c:"BL"}); M.T(ctx, z, B.R + 7, B.B - 14, {s:17, c:"OR"});
      if (conv && fin) M.line(ctx, [[B.L, B.Y(lim)], [B.R, B.Y(lim)]], "RO", 1.6, [6, 4]); M.courbe(ctx, Ao, B, 0, s, "BL", 3); if (!on) M.courbe(ctx, Ao, B, s, Sm, M.pale(ctx, "BL", 0.65), 2); M.line(ctx, [[B.X(s), B.B], [B.X(s), B.Y(ai)]], "OR", 1.4, [4, 4]); M.pt(ctx, B.X(s), B.Y(ai), "BL", 6);
      M.leg(ctx, W, H - 22, mo === "rente" ? [["*F* : flux annuel", "EN"], ["*T* : horizon", "OR"], ["valeur présente", "BL"]] : [[z + " : borne", "OR"], ["aire = colonne bleue", "BL"], ["limite", "RO"]], mob ? 15 : 16.5); V.end();
      /* cases et note */
      if (mo === "inf"){ ro.set(0, m5grp(bn, bn < 100 ? 2 : 0)); ro.set(1, m5big(ai, 4)); ro.set(2, fin ? (conv ? D.nz(lim, 4) : "+∞") : "?"); ro.set(3, fin ? (conv ? "converge" : "diverge") : "?"); m5out(ss, "b = " + m5grp(bn, bn < 100 ? 2 : 0)); } else if (mo === "zero"){ var cc = bn >= 0.001 ? D.nz(bn, 4) : S.sci(bn, 2); ro.set(0, cc); ro.set(1, m5big(ai, 4)); ro.set(2, conv ? D.nz(lim, 4) : "+∞"); ro.set(3, conv ? "converge" : "diverge"); m5out(ss, "c = " + cc); } else { ro.set(0, m5grp(bn, bn < 10 ? 1 : 0) + " ans"); ro.set(1, m5eur(ai)); ro.set(2, conv ? m5eur(lim) : "+∞ (r ≤ g)"); ro.set(3, conv ? m5pct(ai / lim) + " %" : "—"); m5out(ss, "T = " + m5grp(bn, bn < 10 ? 1 : 0) + " ans"); }
      var ht, kd = conv ? "ok" : "bad";
      if (!fin){ ht = "L'aire hachurée, de 1 à b, est versée dans la colonne de largeur 1 : même échelle, même aire. On pousse ensuite la borne b vers l'infini."; kd = ""; }
      else if (mo === "inf") ht = conv ? "p = " + pn + " &gt; 1 : ∫<sub>1</sub><sup>b</sup> dx/x<sup>p</sup> = (1 − b<sup>1−p</sup>)/(p − 1) et b<sup>1−p</sup> → 0. La région est infiniment longue, mais son aire ne dépasse jamais " + D.nz(lim, 3) + "." : un ? "p = 1 : la primitive est ln x, et ln b tend vers +∞ (lentement : ln 10⁴ ≈ 9,21). C'est le cas critique : divergence." : "p = " + pn + " &lt; 1 : b<sup>1−p</sup> → +∞, l'aire grandit sans limite. La fonction tend vers 0, mais trop lentement.";
      else if (mo === "zero") ht = conv ? "p = " + pn + " &lt; 1 : ∫<sub>c</sub><sup>1</sup> dx/x<sup>p</sup> = (1 − c<sup>1−p</sup>)/(1 − p) et c<sup>1−p</sup> → 0. La fonction explose en 0, mais l'aire reste finie : " + D.nz(lim, 3) + "." : un ? "p = 1 : l'aire vaut −ln c, qui tend vers +∞ quand c → 0⁺. Divergence." : "p = " + pn + " &gt; 1 : c<sup>1−p</sup> → +∞, divergence. Près de 0, ce sont les petits exposants qui convergent : le critère est inversé.";
      else ht = conv ? "Valeur présente sur [0 ; T] : F(1 − e<sup>−(r−g)T</sup>)/(r − g). Quand T → +∞, elle tend vers F/(r − g) = " + m5grp(F0, 0) + "/" + D.nz(r - g, 3) + " = " + m5grp(lim, 0) + " €. Les années lointaines, écrasées par l'actualisation, ne comptent presque plus." : Math.abs(r - g) < 1e-12 ? "g = r : la croissance compense exactement l'actualisation, chaque année pèse F. La valeur sur [0 ; T] vaut F·T, qui tend vers +∞ : la rente n'a pas de valeur finie." : "g &gt; r : chaque année pèse plus que la précédente. La valeur sur [0 ; T] vaut F(e<sup>(g−r)T</sup> − 1)/(g − r) : elle tend vers +∞ de façon exponentielle. La rente n'a pas de valeur finie.";
      if (nv !== ht + kd){ nv = ht + kd; nq.set(ht, kd); } }
    k.draw(render); mode("inf"); auto = false; drive(0);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var mo = md.value, p = sp.value, li = mo === "inf" ? (p > 1 ? 1 / (p - 1) : 9) : p < 1 ? 1 / (1 - p) : 9, g = D.clamp(li * 1.4, 1.45, 3.05); y1 += (g - y1) * Math.min(1, dt * 4); if (auto && !drag){ if (tenu > 0){ tenu -= dt; if (tenu <= 0) auto = false; } else { s = Math.min(smax(), s + dt * smax() / 7); if (s >= smax()) tenu = 1; } ss.set(s); } }
      render(); }).play();
  }
});
})();
/* </v8 ma-integrale-impropre> */
})();
