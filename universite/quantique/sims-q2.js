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
/* Physique quantique · lot Q2 (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   pq01 : pq-desintegration-neutron · pq-zoom-matiere-interactions · pq-accelerateur-energie-impulsion · pq-lorentz-horloges
   pq02 : pq-corps-noir-catastrophe-uv · pq-compton
   Aucune ressource externe : la 3D est une projection faite main (faces et sprites triés par profondeur).
   Fichier autonome : toutes les aides portent le préfixe w (W3 pour le moteur 3D). */
(function(){
var PI = Math.PI, TAU = 2 * PI;
/* ---------- constantes (CODATA 2018, PDG 2024) ---------- */
var HP = 6.62607015e-34, HB = HP / TAU, ME = 9.1093837015e-31, QE = 1.602176634e-19, CL = 2.99792458e8, KB = 1.380649e-23;
var HBARC = 197.3269804;               /* MeV·fm */
var ALPHA = 1 / 137.035999084;
var MN_MEV = 939.56542052, MP_MEV = 938.27208816, ME_MEV = 0.51099895000;

/* ---------- petites aides (préfixe w) ---------- */
function wrgb(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function wshade(col, f){
  var c = typeof col === "string" ? wrgb(col) : col;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function wa(col, a){ var c = typeof col === "string" ? wrgb(col) : col; return "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + a + ")"; }
function wfz(c, b){ return c.W < 440 ? Math.max(9.5, b - 1.5) : b; }
function wN(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d == null ? 2 : d);
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
var WSUP = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
function wsup(e){ return String(e).split("").map(function(ch){ return WSUP[ch]; }).join(""); }
/* notation scientifique : d chiffres après la virgule de la mantisse (html : exposant en <sup>) */
function wsci(x, d, html){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(+m.toFixed(d)) >= 10){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return wN(x, Math.max(0, d - e));
  return wN(m, d) + "·10" + (html ? "<sup>" + String(e).replace("-", "−") + "</sup>" : wsup(e));
}
function wT(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
function wrr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function wball(ctx, x, y, r, col, alpha){
  if (!isFinite(x) || !isFinite(y) || !(r > 0)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, wshade(col, 0.75)); g.addColorStop(0.45, wshade(col, 0)); g.addColorStop(1, wshade(col, -0.55));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, TAU); ctx.fill(); ctx.restore();
}
function wglow(ctx, x, y, r, col, a){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, wa(col, a == null ? 0.8 : a)); g.addColorStop(1, wa(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
function wclamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
/* flèche à pointe pleine, sur un contexte quelconque */
function warrow(ctx, x1, y1, x2, y2, col, w){
  var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (!(L > 0.5)) return;
  var a = Math.atan2(dy, dx), h = Math.min(7 + w * 2, L * 0.55);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42));
  ctx.lineTo(x2 - h * 0.7 * Math.cos(a), y2 - h * 0.7 * Math.sin(a)); ctx.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); ctx.closePath(); ctx.fill();
  ctx.restore();
}
/* graduation « ronde » : pas proche de span/n (jamais nul) */
function wstep(span, n){ if (!(span > 0) || !isFinite(span)) return 1; var s = span / n, p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
/* fond de laboratoire sombre */
function wlab(ctx, W, H, top, bot){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top || "#1c2740"); g.addColorStop(1, bot || "#090e1a");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  var v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.2, W / 2, H * 0.5, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(255,255,255,0.05)"); v.addColorStop(1, "rgba(0,0,0,0.35)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
/* étiquette claire sur fond sombre, bornée au cadre ; renvoie la boîte */
function wtag(S, c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = wfz(c, o.size || 12);
  ctx.save(); ctx.font = (o.weight || 800) + " " + size + "px Mulish, system-ui, sans-serif";
  var w = ctx.measureText(s).width + 12, h = size + 8; ctx.restore();
  var al = o.align || "center", bx = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  bx = Math.max(3, Math.min(c.W - w - 3, bx)); var by = Math.max(3, Math.min(c.H - h - 3, y - h / 2));
  ctx.save(); ctx.fillStyle = o.bg || "rgba(8,14,28,.74)"; wrr(ctx, bx, by, w, h, 6); ctx.fill();
  if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.restore();
  wT(S, c, s, bx + w / 2, by + h / 2 + 0.5, {size:size, color:o.color || "#eef3fb", weight:o.weight || 800});
  return {x:bx, y:by, w:w, h:h};
}
/* étiquette qui évite celles déjà posées (liste placed) : décalée verticalement si besoin */
function wtagA(S, c, s, x, y, o, placed){
  o = o || {}; var size = wfz(c, o.size || 12), w = wmeas(c.ctx, s, size, o.weight || 800) + 12, h = size + 8, yy = y;
  var al = o.align || "center";
  function box(y0){ var bx = al === "left" ? x : al === "right" ? x - w : x - w / 2; bx = Math.max(3, Math.min(c.W - w - 3, bx)); return {x:bx, y:Math.max(3, Math.min(c.H - h - 3, y0 - h / 2)), w:w, h:h}; }
  function hit(b){ for (var i = 0; i < placed.length; i++){ var q = placed[i]; if (b.x < q.x + q.w + 2 && q.x < b.x + b.w + 2 && b.y < q.y + q.h + 2 && q.y < b.y + b.h + 2) return true; } return false; }
  /* essais de plus en plus loin, en haut puis en bas ; la position retenue est celle de la boîte déjà ramenée dans le cadre */
  var tries = [0, -1, 1, -2, 2, -3, 3, 4, -4, 5, -5, 6, -6];
  for (var t = 0; t < tries.length; t++){ var cand = box(y + tries[t] * (h + 3)); if (!hit(cand)){ yy = cand.y + h / 2; break; } }
  var r = wtag(S, c, s, x, yy, o); placed.push(r); return r;
}
/* largeur d'un texte */
function wmeas(ctx, s, size, weight){ ctx.save(); ctx.font = (weight || 700) + " " + size + "px Mulish, system-ui, sans-serif"; var w = ctx.measureText(s).width; ctx.restore(); return w; }
/* tirage gaussien */
function wgauss(){ var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }

/* ---------- moteur 3D minimal : vue orbitale, faces planes éclairées, sprites, tri par profondeur ---------- */
function W3(){ this.a = -0.5; this.b = 0.35; this.sc = 40; this.cx = 0; this.cy = 0; this.f = 14; this.L = []; this.set(); }
W3.prototype.set = function(){ this.ca = Math.cos(this.a); this.sa = Math.sin(this.a); this.cb = Math.cos(this.b); this.sb = Math.sin(this.b); };
/* monde (x, y vers le haut, z) → vue (x à droite, y en haut, z vers toi) */
W3.prototype.rot = function(x, y, z){
  var x1 = x * this.ca + z * this.sa, z1 = -x * this.sa + z * this.ca;
  return [x1, y * this.cb - z1 * this.sb, y * this.sb + z1 * this.cb];
};
W3.prototype.pv = function(v){ var s = this.f ? this.f / Math.max(0.2, this.f - v[2]) : 1; return {x:this.cx + v[0] * this.sc * s, y:this.cy - v[1] * this.sc * s, z:v[2], s:s}; };
W3.prototype.p = function(x, y, z){ return this.pv(this.rot(x, y, z)); };
W3.prototype.clear = function(){ this.L = []; };
W3.prototype.face = function(pts, col, o){ this.L.push({t:0, pts:pts, col:col, o:o || {}}); };
W3.prototype.sprite = function(x, y, z, fn, dz){ var v = this.rot(x, y, z); this.L.push({t:1, z:v[2] + (dz || 1e-3), fn:fn, v:v}); };
W3.prototype.box = function(x0, y0, z0, x1, y1, z1, col, o){
  o = o || {}; var c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], q = {c:c, cull:true, alpha:o.alpha, line:o.line, glow:o.glow};
  var P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function(f, i){
    var cc = o.cols ? o.cols[i] || col : col, qq = q;
    if (o.after && o.afterFace === i) qq = {c:c, cull:true, alpha:o.alpha, line:o.line, after:o.after};
    this.face(f.map(function(j){ return P[j]; }), cc, qq);
  }, this);
};
/* cylindre de l'axe p0 → p1, rayon r (r1 au bout), n côtés */
W3.prototype.cyl = function(p0, p1, r, n, col, o){
  o = o || {}; n = n || 14;
  var ax = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], la = Math.hypot(ax[0], ax[1], ax[2]) || 1; ax = [ax[0] / la, ax[1] / la, ax[2] / la];
  var t = Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  var u = [ax[1] * t[2] - ax[2] * t[1], ax[2] * t[0] - ax[0] * t[2], ax[0] * t[1] - ax[1] * t[0]], lu = Math.hypot(u[0], u[1], u[2]); u = [u[0] / lu, u[1] / lu, u[2] / lu];
  var w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
  var r1 = o.r1 == null ? r : o.r1, c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2], q = {c:c, cull:!o.nocull, alpha:o.alpha, glow:o.glow};
  var A = [], B = [], i;
  for (i = 0; i < n; i++){
    var th = i / n * TAU, cs = Math.cos(th), sn = Math.sin(th);
    A.push([p0[0] + r * (cs * u[0] + sn * w[0]), p0[1] + r * (cs * u[1] + sn * w[1]), p0[2] + r * (cs * u[2] + sn * w[2])]);
    B.push([p1[0] + r1 * (cs * u[0] + sn * w[0]), p1[1] + r1 * (cs * u[1] + sn * w[1]), p1[2] + r1 * (cs * u[2] + sn * w[2])]);
  }
  for (i = 0; i < n; i++){ var j = (i + 1) % n; this.face([A[i], A[j], B[j], B[i]], col, q); }
  if (!o.open){ this.face(A.slice(), o.cap0 || col, {c:c, cull:true, alpha:o.alpha, glow:o.capGlow}); this.face(B.slice(), o.cap1 || col, {c:c, cull:true, alpha:o.alpha, glow:o.capGlow}); }
};
/* anneau épais (tore grossier) d'axe x, centre (x0, 0, 0) — bobines */
W3.prototype.ring = function(x0, R, r, col, n, m){
  n = n || 28; m = m || 8;
  for (var i = 0; i < n; i++) for (var j = 0; j < m; j++){
    var P = [];
    [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].forEach(function(ij){
      var a = ij[0] / n * TAU, b = ij[1] / m * TAU, rr = R + r * Math.cos(b);
      P.push([x0 + r * Math.sin(b), rr * Math.cos(a), rr * Math.sin(a)]);
    });
    var a0 = (i + 0.5) / n * TAU, cR = [x0, R * Math.cos(a0), R * Math.sin(a0)];
    this.face(P, col, {c:cR, cull:true});
  }
};
W3.prototype.render = function(ctx){
  var self = this, L = this.L, Lt = [-0.42, 0.62, 0.66], i;
  for (i = 0; i < L.length; i++){
    var it = L[i]; if (it.t) continue;
    var V = it.pts.map(function(p){ return self.rot(p[0], p[1], p[2]); });
    var a = V[0], b = V[1], c = V[2];
    var n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
    var ln = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / ln, n[1] / ln, n[2] / ln];
    var zc = 0, m = [0, 0, 0]; V.forEach(function(v){ zc += v[2]; m[0] += v[0]; m[1] += v[1]; m[2] += v[2]; }); zc /= V.length; m = [m[0] / V.length, m[1] / V.length, m[2] / V.length];
    if (it.o.c){ var cc = self.rot(it.o.c[0], it.o.c[1], it.o.c[2]); if ((m[0] - cc[0]) * n[0] + (m[1] - cc[1]) * n[1] + (m[2] - cc[2]) * n[2] < 0) n = [-n[0], -n[1], -n[2]]; }
    var eye = self.f ? [-m[0], -m[1], self.f - m[2]] : [0, 0, 1];
    it.back = n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2] < 0;
    it.V = V; it.n = n; it.z = zc + (it.o.dz || 0);
  }
  var D = L.filter(function(it){ return it.t || !(it.back && it.o.cull); });
  D.sort(function(p, q){ return p.z - q.z; });
  for (i = 0; i < D.length; i++){
    var d = D[i];
    if (d.t){ d.fn(ctx, self.pv(d.v)); continue; }
    var nn = d.back ? [-d.n[0], -d.n[1], -d.n[2]] : d.n;
    var dif = Math.max(0, nn[0] * Lt[0] + nn[1] * Lt[1] + nn[2] * Lt[2]) / Math.hypot(Lt[0], Lt[1], Lt[2]);
    var fill = d.o.glow ? d.col : wshade(d.col, -0.5 + 0.72 * dif);
    ctx.save(); if (d.o.alpha != null) ctx.globalAlpha = d.o.alpha;
    ctx.beginPath();
    d.V.forEach(function(v, j){ var p = self.pv(v); if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    ctx.lineJoin = "round"; ctx.lineWidth = d.o.line ? 1.2 : 0.7; ctx.strokeStyle = d.o.line || fill; ctx.stroke();
    ctx.restore();
    if (d.o.after) d.o.after(ctx, d);
  }
};
/* glisser pour tourner la vue ; onDrag("down", p) peut renvoyer false pour garder la main */
function worbit(c, v, k, lim, onDrag){
  var st = {lx:null, own:false};
  c.cv.style.cursor = "grab"; c.cv.style.touchAction = "none";
  c.pointer(function(type, p){
    if (type === "down"){
      st.own = !!(onDrag && onDrag("down", p) === false);
      if (!st.own){ st.lx = p.x; st.ly = p.y; c.cv.style.cursor = "grabbing"; }
    }
    if (type === "drag"){
      if (st.own){ if (onDrag) onDrag("drag", p); return; }
      if (st.lx == null) return;
      v.a += (p.x - st.lx) * 0.01; v.b = Math.max(lim ? lim[0] : -1.4, Math.min(lim ? lim[1] : 1.4, v.b + (p.y - st.ly) * 0.01));
      st.lx = p.x; st.ly = p.y; v.set(); v.user = true; k.redraw();
    }
    if (type === "move" && onDrag) onDrag("move", p);
    if (type === "up"){ if (st.own && onDrag) onDrag("up", p); st.lx = null; st.own = false; c.cv.style.cursor = "grab"; }
  });
  return st;
}

/* =====================================================================
   1. Désintégration β⁻ du neutron (pq01)
   ===================================================================== */
var NU_TAU = 878.4;   /* durée de vie moyenne du neutron (s), moyenne PDG 2024 */
/* énergie cinétique maximale de l'électron (MeV) : antineutrino d'énergie nulle, proton + ν̄ de masse invariante m_p */
var NU_T0 = (MN_MEV * MN_MEV + ME_MEV * ME_MEV - MP_MEV * MP_MEV) / (2 * MN_MEV) - ME_MEV;
/* spectre permis : N(T) ∝ p·E·(T0 − T)²·F(E), F = fonction de Fermi non relativiste (Z = 1) */
function nuSpec(T){
  if (T <= 0 || T >= NU_T0) return 0;
  var E = T + ME_MEV, p = Math.sqrt(T * T + 2 * T * ME_MEV), eta = ALPHA * E / p, F = TAU * eta / (1 - Math.exp(-TAU * eta));
  return p * E * Math.pow(NU_T0 - T, 2) * F;
}
var NU_MAX = (function(){ var m = 0; for (var i = 1; i < 2000; i++) m = Math.max(m, nuSpec(i / 2000 * NU_T0)); return m * 1.02; })();
var NU_Z = (function(){ var z = 0; for (var i = 0; i < 4000; i++) z += nuSpec((i + 0.5) / 4000 * NU_T0) * NU_T0 / 4000; return z; })();
var NU_MEAN = (function(){ var s = 0, z = 0; for (var i = 0; i < 4000; i++){ var T = (i + 0.5) / 4000 * NU_T0, f = nuSpec(T); s += T * f; z += f; } return s / z; })();
function nuDraw(){ for (var t = 0; t < 5000; t++){ var T = Math.random() * NU_T0; if (Math.random() * NU_MAX < nuSpec(T)) return T; } return NU_MEAN; }
var NXL = 3.7;
/* position d'un quark dans le nucléon (rayon 0,78), triangle qui tourne */
function nuQuark(rot, j){ var a = rot + j * TAU / 3, tilt = 0.55; return [0.78 * Math.cos(a), 0.78 * Math.sin(a) * Math.cos(tilt) + 0.06 * Math.sin(rot * 3 + j), 0.78 * Math.sin(a) * Math.sin(tilt)]; }
function nuRandDir(){ var u = 2 * Math.random() - 1, ph = Math.random() * TAU, s = Math.sqrt(1 - u * u); return [s * Math.cos(ph), u, s * Math.sin(ph)]; }
/* cinématique complète : renvoie impulsions (MeV/c) et énergies de e⁻, ν̄, p (conservation exacte de E et de p) */
function nuKin(withNu){
  var T = withNu ? nuDraw() : NU_T0, Ee = T + ME_MEV, pe = Math.sqrt(T * T + 2 * T * ME_MEV), de = nuRandDir();
  var Pe = [pe * de[0], pe * de[1], pe * de[2]], Pn = [0, 0, 0], En = 0;
  if (withNu){
    var dn = nuRandDir(), ct = de[0] * dn[0] + de[1] * dn[1] + de[2] * dn[2], A = MN_MEV - Ee;
    En = (A * A - MP_MEV * MP_MEV - pe * pe) / (2 * (A + pe * ct));
    if (En < 0) En = 0;
    Pn = [En * dn[0], En * dn[1], En * dn[2]];
  }
  var Pp = [-Pe[0] - Pn[0], -Pe[1] - Pn[1], -Pe[2] - Pn[2]], pp = Math.hypot(Pp[0], Pp[1], Pp[2]);
  var Tp = pp * pp / (Math.sqrt(MP_MEV * MP_MEV + pp * pp) + MP_MEV);   /* = √(m² + p²) − m, sans perte de chiffres */
  return {T:T, Ee:Ee, pe:pe, Pe:Pe, En:En, Pn:Pn, Pp:Pp, pp:pp, Tp:Tp};
}

SFA.sim({
  id:"pq-desintegration-neutron", ch:"pq01", tag:"Interaction faible",
  titre:"Désintégration β⁻ du neutron et neutrino invisible",
  resume:"Un neutron (u, d, d) devient un proton : un quark d se change en u et émet un électron et un antineutrino qu'aucun détecteur ne voit.",
  but:"Regarde le neutron se désintégrer au hasard (temps accéléré), puis l'histogramme des énergies de l'électron se remplir. Passe à l'hypothèse « sans neutrino » pour voir la raie qu'on attendrait. Glisse sur la scène pour tourner autour de la chambre.",
  aRetenir:"n → p + e⁻ + ν̄ₑ : l'énergie se partage à trois, d'où un spectre continu pour l'électron.",
  piege:"Sans l'antineutrino, l'électron aurait toujours la même énergie et le nombre leptonique ne serait pas conservé.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 330 : 390), f = k.canvas(phone ? 230 : 250);
    var mode = "nu";
    var hS = k.seg("Hypothèse", [["nu", "Avec antineutrino (réel)"], ["sans", "Sans neutrino"]], "nu", function(v){ mode = v; last = null; newNeutron(); });
    var rS = k.seg("Désintégrations ajoutées à l'histogramme", [["1", "Celle qu'on voit"], ["20", "20 par s"], ["200", "200 par s"]], "20");
    var aS = k.slider("Accélération du temps", 100, 1000, 50, 400, "×");
    k.button("Vider les histogrammes", function(){ hist[0] = new Float64Array(NB); hist[1] = new Float64Array(NB); nTot = [0, 0]; sumT = [0, 0]; });
    var ro = k.readouts(["Énergie libérée Q", "Électron : T", "Antineutrino : E", "Recul du proton", "Désintégrations comptées", "T moyen de l'histogramme"]);
    var nt = k.note("", "ok");
    var NB = 45, TMAXH = 0.9, hist = [new Float64Array(NB), new Float64Array(NB)], nTot = [0, 0], sumT = [0, 0], acc = 0;
    var cur = null, last = null;   /* neutron suivi ; dernière désintégration (pour les afficheurs) */
    function hidx(){ return mode === "nu" ? 0 : 1; }
    function addHist(T){ var j = hidx(), b = Math.floor(T / TMAXH * NB); if (b >= 0 && b < NB) hist[j][b]++; nTot[j]++; sumT[j] += T; }
    function newNeutron(){
      var u = 1 - Math.random();
      cur = {age:0, td:-NU_TAU * Math.log(u), dec:null, s:0, fade:0, e:null, which:Math.random() < 0.5 ? 1 : 2, rot:Math.random() * TAU, o0:[0, 0, 0], base:[0, 0, 0]};
    }
    newNeutron();
    /* ---- vue 3D ---- */
    var v = new W3(); v.a = -0.42; v.b = 0.3; v.f = 18; v.set();
    worbit(c, v, k, [-0.5, 1.2]);
    var lp = k.loop(function(dt, t){
      var A = aS.value;
      cur.rot += dt * (cur.dec ? 0.25 : 0.9);
      if (!cur.dec){
        cur.age += dt * A; cur.fade = Math.min(1, cur.fade + dt * 2.5);
        if (cur.age >= cur.td){
          var kin = nuKin(mode === "nu"); cur.dec = kin; cur.s = 0; last = kin;
          addHist(kin.T); /* la désintégration qu'on regarde compte toujours */
          /* trajectoires : électron guidé par le champ (hélice le long de x) vers un détecteur, proton lent, ν̄ en ligne droite */
          var dir = kin.Pe[0] >= 0 ? 1 : -1;
          cur.o0 = nuQuark(cur.rot, cur.which); cur.base = [cur.o0[0] * 2.3, cur.o0[1] * 2.3, cur.o0[2] * 2.3];
          var vx = 2.2 * (0.45 + kin.pe / 1.3);
          cur.e = {dir:dir, vx:vx, r:0.15 + 0.25 * Math.hypot(kin.Pe[1], kin.Pe[2]) / kin.pe, ph:Math.atan2(kin.Pe[2], kin.Pe[1]), sHit:0.3 + (NXL - dir * cur.base[0]) / vx};
        }
      } else {
        cur.s += dt;
        if (cur.s > 3.4) newNeutron();
      }
      /* désintégrations d'autres neutrons du faisceau, comptées sans être montrées */
      var rate = +rS.value;
      if (rate > 1){ acc += dt * rate; while (acc >= 1){ acc -= 1; addHist(mode === "nu" ? nuDraw() : NU_T0); } }
      if (!v.user){ v.a = -0.42 + 0.2 * Math.sin(t * 0.21); v.set(); }
      k.redraw();
    });
    lp.play();
    var COLU = "#ff7a45", COLD = "#3fa4ff", COLE = "#5ad1ff", COLNU = "#e9e3ff", COLP = "#ff5a6e";
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, i;
      wlab(ctx, W, H, "#1b2742", "#070b16");
      v.sc = Math.min(W / (phone ? 10.0 : 10.6), H / 6.0); v.cx = W * 0.5; v.cy = H * 0.56; v.clear();
      var XL = NXL, RC = 2.2, d = cur.dec, s = cur.s;
      var hitI = d && s >= cur.e.sHit ? Math.max(0, 1 - (s - cur.e.sHit) / 0.9) : 0;
      /* chambre : bobines du champ guide et tube à vide (anneaux) */
      [-2.9, -1.75, 1.75, 2.9].forEach(function(x){ v.ring(x, RC + 0.16, 0.12, "#b8742e", 28, 6); });
      [-3.3, -2.3, 2.3, 3.3].forEach(function(x){ v.ring(x, RC, 0.03, "#7d8aa0", 28, 4); });
      /* détecteurs d'électrons (scintillateurs) aux deux bouts */
      [-1, 1].forEach(function(sg){
        var hit = d && cur.e && cur.e.dir === sg ? hitI : 0;
        var col = hit > 0 ? "#9ff3ff" : "#2c5c7a";
        v.cyl([sg * XL, 0, 0], [sg * (XL + 0.35), 0, 0], RC * 0.95, 24, "#4a5568", {cap0:col, cap1:"#2a3140", capGlow:hit > 0});
        v.box(sg * (XL + 0.35), -RC * 0.5, -0.4, sg * (XL + 1.1), RC * 0.5, 0.4, "#39414f");
      });
      /* socle */
      v.box(-XL - 0.9, -RC - 0.75, -1.0, XL + 0.9, -RC - 0.55, 1.0, "#3a4252");
      [-2.9, 2.9].forEach(function(x){ v.box(x - 0.15, -RC - 0.55, -0.15, x + 0.15, -RC - 0.2, 0.15, "#59657a"); });
      /* neutron (ou proton) : coquille + trois quarks reliés par des gluons */
      var Rn = 1.62, Q = [0, 1, 2].map(function(j){ return nuQuark(cur.rot, j); });
      var qBox = [], wPos = null;   /* positions à l'écran des quarks et du W⁻, pour placer les étiquettes après le rendu */
      var flav = ["u", "d", "d"], recoil = [0, 0, 0];
      if (d){
        flav[cur.which] = s < 0.28 ? (Math.floor(s * 20) % 2 ? "u" : "d") : "u";
        /* recul du proton, exagéré pour être visible (il est en réalité 2000 fois plus lent que l'électron) */
        var kr = Math.min(1, s / 3) * 0.55 / Math.max(0.05, d.pp);
        recoil = [d.Pp[0] * kr * 0.6, d.Pp[1] * kr * 0.6, d.Pp[2] * kr * 0.6];
      }
      var alphaN = cur.fade * (d && s > 3.0 ? Math.max(0, (3.4 - s) / 0.4) : 1);
      var cpos = [recoil[0], recoil[1], recoil[2]];
      v.sprite(cpos[0], cpos[1], cpos[2], function(g, q){
        var r = Rn * v.sc * q.s;
        g.save(); g.globalAlpha = alphaN;
        var col = d && s > 0.28 ? COLP : "#9aa8c0";
        var gr = g.createRadialGradient(q.x - r * 0.3, q.y - r * 0.35, r * 0.1, q.x, q.y, r);
        gr.addColorStop(0, wa(col, 0.20)); gr.addColorStop(0.75, wa(col, 0.10)); gr.addColorStop(1, wa(col, 0.34));
        g.fillStyle = gr; g.beginPath(); g.arc(q.x, q.y, r, 0, TAU); g.fill();
        g.strokeStyle = wa(col, 0.55); g.lineWidth = 1.4; g.stroke();
        g.restore();
      }, -0.001);
      /* gluons : ressorts entre quarks */
      for (i = 0; i < 3; i++){
        (function(a, b){
          var A = [cpos[0] + Q[a][0], cpos[1] + Q[a][1], cpos[2] + Q[a][2]], B = [cpos[0] + Q[b][0], cpos[1] + Q[b][1], cpos[2] + Q[b][2]];
          var m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2];
          v.sprite(m[0], m[1], m[2], function(g){
            var P = v.p(A[0], A[1], A[2]), R = v.p(B[0], B[1], B[2]), dx = R.x - P.x, dy = R.y - P.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
            g.save(); g.globalAlpha = alphaN * 0.9; g.strokeStyle = "#ffe066"; g.lineWidth = 1.6; g.beginPath();
            for (var j = 0; j <= 40; j++){ var u = j / 40, w = Math.sin(u * TAU * 5 + performance.now() / 120) * 3.2 * Math.sin(PI * u); var X = P.x + dx * u + nx * w, Y = P.y + dy * u + ny * w; if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }
            g.stroke(); g.restore();
          }, -0.0005);
        })(i, (i + 1) % 3);
      }
      Q.forEach(function(q3, j){
        v.sprite(cpos[0] + q3[0], cpos[1] + q3[1], cpos[2] + q3[2], function(g, q){
          var r = 0.33 * v.sc * q.s, col = flav[j] === "u" ? COLU : COLD;
          if (d && j === cur.which && s < 0.6) wglow(g, q.x, q.y, r * 3.2, "#fff2a8", 0.7 * (1 - s / 0.6));
          g.save(); g.globalAlpha = alphaN; wball(g, q.x, q.y, r, col); g.restore();
          if (r > 7){ g.save(); g.globalAlpha = alphaN; wT(S, c, flav[j], q.x, q.y + 0.5, {size:Math.min(15, r * 0.95), color:"#fff", weight:800}); g.restore(); }
          if (alphaN > 0.3) qBox.push({x:q.x - r * 0.6, y:q.y - r * 0.6, w:r * 1.2, h:r * 1.2});
        });
      });
      /* produits de la désintégration */
      var o0 = cur.o0;
      if (d){
        /* W⁻ virtuel : trait ondulé qui sort du quark puis disparaît */
        if (s < 0.45){
          var u0 = Math.min(1, s / 0.3), wx = o0[0] * (1 + 1.3 * u0), wy = o0[1] * (1 + 1.3 * u0), wz = o0[2] * (1 + 1.3 * u0);
          v.sprite(wx, wy, wz, function(g, q){
            var P = v.p(o0[0], o0[1], o0[2]);
            g.save(); g.strokeStyle = "#ffd34d"; g.lineWidth = 2.2; g.beginPath();
            var dx = q.x - P.x, dy = q.y - P.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
            for (var j = 0; j <= 24; j++){ var uu = j / 24, w = Math.sin(uu * TAU * 3) * 4; var X = P.x + dx * uu + nx * w, Y = P.y + dy * uu + ny * w; if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }
            g.stroke(); wglow(g, q.x, q.y, 16, "#ffd34d", 0.8); g.restore();
            wPos = {x:q.x, y:q.y - 22};
          }, 0.5);
        }
        var se = Math.max(0, s - 0.3);
        if (s >= 0.3){
          var base = cur.base, vx = cur.e.vx;
          /* électron : hélice autour d'une ligne de champ, vers le détecteur */
          var xe = base[0] + cur.e.dir * vx * se, done = Math.abs(xe) >= XL;
          if (done) xe = cur.e.dir * XL;
          var ang = cur.e.ph + se * 6 * cur.e.dir, ye = base[1] * 0.6 + cur.e.r * Math.cos(ang), ze = base[2] * 0.6 + cur.e.r * Math.sin(ang);
          var trail = [];
          for (i = 0; i <= 80; i++){ var ss = se * i / 80, xx = base[0] + cur.e.dir * vx * ss; if (Math.abs(xx) > XL) break; var aa = cur.e.ph + ss * 6 * cur.e.dir; trail.push([xx, base[1] * 0.6 + cur.e.r * Math.cos(aa), base[2] * 0.6 + cur.e.r * Math.sin(aa)]); }
          v.sprite(xe, ye, ze, function(g, q){
            g.save(); g.strokeStyle = wa(COLE, 0.55); g.lineWidth = 1.5; g.beginPath();
            trail.forEach(function(p, j){ var P = v.p(p[0], p[1], p[2]); if (j) g.lineTo(P.x, P.y); else g.moveTo(P.x, P.y); }); g.stroke(); g.restore();
            if (!done){ wglow(g, q.x, q.y, 14 * q.s, COLE, 0.8); wball(g, q.x, q.y, 4.5 * q.s, COLE); }
            else wglow(g, q.x, q.y, 40 * q.s * (0.3 + hitI), "#bff7ff", 0.3 + 0.6 * hitI);
          }, 0.3);
          /* antineutrino : ligne droite qui traverse tout (rien ne l'arrête) */
          if (mode === "nu" && d.En > 0){
            var dn = [d.Pn[0] / d.En, d.Pn[1] / d.En, d.Pn[2] / d.En], dist = se * 4.5;
            var xn = [base[0] + dn[0] * dist, base[1] + dn[1] * dist, base[2] + dn[2] * dist];
            if (dist < 9) v.sprite(xn[0], xn[1], xn[2], function(g, q){
              var P = v.p(base[0], base[1], base[2]);
              g.save(); g.setLineDash([3, 5]); g.strokeStyle = wa(COLNU, 0.45); g.lineWidth = 1.4; g.beginPath(); g.moveTo(P.x, P.y); g.lineTo(q.x, q.y); g.stroke(); g.restore();
              wglow(g, q.x, q.y, 12 * q.s, COLNU, 0.55); g.save(); g.globalAlpha = 0.55; wball(g, q.x, q.y, 3.5 * q.s, COLNU); g.restore();
            }, 0.3);
          }
          /* flèches d'impulsion au point de désintégration (échelle commune) */
          if (s < 2.9){
            var ka = 1.6 / Math.max(d.pe, d.En, d.pp, 0.4);
            var vecs = [[d.Pe, COLE, "pₑ"], [d.Pp, COLP, "pₚ"]];
            if (mode === "nu" && d.En > 0) vecs.push([d.Pn, COLNU, "p_ν̄"]);
            vecs.forEach(function(vv){
              var tip = [vv[0][0] * ka, vv[0][1] * ka, vv[0][2] * ka];
              v.sprite(tip[0] * 0.5, tip[1] * 0.5, tip[2] * 0.5, function(g){
                var P = v.p(0, 0, 0), T2 = v.p(tip[0], tip[1], tip[2]);
                g.save(); g.globalAlpha = Math.min(1, (2.9 - s) * 2); warrow(g, P.x, P.y, T2.x, T2.y, vv[1], 2.6); g.restore();
              }, 0.8);
            });
          }
        }
      }
      v.render(ctx);
      /* ---- étiquettes : d'abord les fixes (horloge, aide, compteurs, détecteur), puis les mobiles qui les évitent ---- */
      var placed = qBox.slice();
      var clk = d ? "désintégré à " + wN(cur.td, 0) + " s" : "âge du neutron : " + wN(cur.age, 0) + " s";
      placed.push(wtag(S, c, clk, W - 8, 16, {size:11, align:"right", color:"#ffe9a8"}));
      var hint = "temps accéléré ×" + wN(aS.value, 0) + " · glisse pour tourner", hfz = wfz(c, 10.5), hy = phone ? H - 12 : 38;
      wT(S, c, hint, W - 10, hy, {size:hfz, color:"rgba(210,222,240,.75)", align:"right", weight:600});
      var hw = wmeas(ctx, hint, hfz, 600);
      placed.push({x:W - 10 - hw, y:hy - hfz * 0.7, w:hw, h:hfz * 1.4});
      /* compteurs de conservation */
      var ok3 = mode === "nu", rows = [
        ["charge", "0 → +1 − 1" + (ok3 ? " + 0" : "") + " = 0", true],
        ["n. baryonique", "1 → 1 + 0" + (ok3 ? " + 0" : "") + " = 1", true],
        ["n. leptonique", ok3 ? "0 → 0 + 1 − 1 = 0" : "0 → 0 + 1 = 1", ok3]
      ];
      var fz = wfz(c, 11), yb = 8;
      rows.forEach(function(r){
        var bx = wtag(S, c, r[0] + " : " + r[1] + (r[2] ? "  ✓" : "  ✗"), 8, yb + 10, {size:fz, align:"left", color:r[2] ? "#a8f0c0" : "#ff9a9a", border:r[2] ? "rgba(120,220,160,.35)" : "rgba(255,120,120,.6)"});
        placed.push(bx); yb += bx.h + 4;
      });
      var dl = v.p(XL + 0.5, RC * 0.95 + 0.4, 0);
      wtagA(S, c, "détecteur d'électrons", dl.x, dl.y, {size:10.5, align:"right", color:"#bfefff"}, placed);
      var c0 = v.p(cpos[0], cpos[1] + Rn + 0.25, cpos[2]);
      wtagA(S, c, d && s > 0.28 ? "proton (u u d)" : "neutron (u d d)", c0.x, c0.y, {size:12, color:d && s > 0.28 ? "#ffb3bd" : "#dfe6f2"}, placed);
      if (wPos) wtagA(S, c, "W⁻ virtuel", wPos.x, wPos.y, {size:11, color:"#ffd34d"}, placed);
      if (d && s > 0.6 && s < 3.0){
        var pe0 = v.p(0, -2.0, 0);
        wtagA(S, c, "e⁻ : " + wN(d.T * 1000, 0) + " keV", pe0.x, pe0.y, {size:11, color:COLE}, placed);
        if (mode === "nu" && d.En > 0){
          var dn2 = [d.Pn[0] / d.En, d.Pn[1] / d.En, d.Pn[2] / d.En], ln = Math.min(8.5, (s - 0.3) * 4.5);
          var pn = v.p(cur.base[0] + dn2[0] * ln, cur.base[1] + dn2[1] * ln, cur.base[2] + dn2[2] * ln);
          wtagA(S, c, "ν̄ₑ : traverse tout, invisible", pn.x, pn.y + 16, {size:10.5, color:COLNU}, placed);
        }
      }

      /* ---- histogramme des énergies de l'électron ---- */
      var g = f.ctx, FW = f.W, FH = f.H, j = hidx();
      g.fillStyle = "#f6f8fb"; g.fillRect(0, 0, FW, FH);
      var mx = 46, mr = 14, top = 30, bot = 34, pw = FW - mx - mr, ph = FH - top - bot;
      wT(S, f, mode === "nu" ? "Énergie cinétique de l'électron (mesure)" : "Hypothèse n → p + e⁻ (sans neutrino)", mx - 36, 14, {size:wfz(f, 12.5), color:"#13233a", align:"left"});
      wT(S, f, nTot[j] + " électron" + (nTot[j] > 1 ? "s" : ""), FW - mr, 14, {size:wfz(f, 11.5), color:"#2f6fd6", align:"right"});
      /* graduations */
      g.strokeStyle = "#d9dee6"; g.lineWidth = 1;
      var stp = phone ? 0.2 : 0.1;
      for (var xv = 0; xv <= TMAXH + 1e-9; xv += stp){
        var X = mx + xv / TMAXH * pw; g.beginPath(); g.moveTo(X + 0.5, top); g.lineTo(X + 0.5, top + ph); g.stroke();
        wT(S, f, wN(xv, 1), X, top + ph + 11, {size:wfz(f, 10.5), color:"#5f6b7a", weight:600});
      }
      wT(S, f, "T (MeV)", FW - mr, top + ph + 25, {size:wfz(f, 10.5), color:"#5f6b7a", align:"right"});
      var mxh = 0; for (i = 0; i < NB; i++) mxh = Math.max(mxh, hist[j][i]);
      /* courbe prévue (normalisée au nombre de comptes) */
      var bwT = TMAXH / NB, curveMax = nTot[j] * bwT * NU_MAX / NU_Z;
      var topv = Math.max(1, mxh, mode === "nu" ? curveMax : 0) * 1.1, bwp = pw / NB;
      /* fond : la mesure réelle reste visible en grisé dans l'hypothèse sans neutrino */
      if (j === 1){
        var mx0 = 0; for (i = 0; i < NB; i++) mx0 = Math.max(mx0, hist[0][i]);
        if (mx0 > 0) for (i = 0; i < NB; i++){ var h0 = hist[0][i] / mx0 * ph * 0.55; g.fillStyle = "rgba(47,111,214,.18)"; g.fillRect(mx + i * bwp + 0.5, top + ph - h0, Math.max(1, bwp - 1), h0); }
      }
      for (i = 0; i < NB; i++){
        var hb = hist[j][i] / topv * ph; if (hb <= 0) continue;
        var gr = g.createLinearGradient(0, top + ph - hb, 0, top + ph); gr.addColorStop(0, j ? "#ef6a5b" : "#4f8ff0"); gr.addColorStop(1, j ? "#a8322a" : "#2457a8");
        g.fillStyle = gr; g.fillRect(mx + i * bwp + 0.5, top + ph - hb, Math.max(1, bwp - 1), hb);
      }
      if (mode === "nu" && nTot[0] > 0){
        g.save(); g.beginPath();
        for (i = 0; i <= 200; i++){ var T = i / 200 * TMAXH, y = nTot[0] * bwT * nuSpec(T) / NU_Z, px = mx + T / TMAXH * pw, py = top + ph - y / topv * ph; if (i) g.lineTo(px, py); else g.moveTo(px, py); }
        g.strokeStyle = "#e0662a"; g.lineWidth = 2; g.stroke(); g.restore();
      }
      /* raie attendue sans neutrino */
      var XT0 = mx + NU_T0 / TMAXH * pw, XB0 = mx + Math.floor(NU_T0 / TMAXH * NB) * bwp;
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = "#c0321d"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(XT0, top + 4); g.lineTo(XT0, top + ph); g.stroke(); g.restore();
      wT(S, f, (phone ? "" : "sans ν : ") + "raie à " + wN(NU_T0, 3) + " MeV", XB0 - 4, top + 8, {size:wfz(f, 10.5), color:"#c0321d", align:"right", halo:true});
      g.strokeStyle = "#a3adba"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(mx, top + ph + 0.5); g.lineTo(mx + pw, top + ph + 0.5); g.moveTo(mx + 0.5, top); g.lineTo(mx + 0.5, top + ph); g.stroke();
      wT(S, f, "nombre", mx - 6, top + 6, {size:wfz(f, 10.5), color:"#5f6b7a", align:"right"});
      if (mode === "nu") wT(S, f, "— prévu", mx + 8, top + 8, {size:wfz(f, 10.5), color:"#e0662a", align:"left", halo:true});
      else wT(S, f, "en bleu pâle : la mesure réelle", mx + 8, top + 8, {size:wfz(f, 10.5), color:"#2f6fd6", align:"left", halo:true});

      /* ---- afficheurs ---- */
      var Qv = MN_MEV - MP_MEV - ME_MEV;
      ro.set(0, wN(Qv, 3) + " MeV");
      ro.set(1, last ? wN(last.T * 1000, 0) + " keV" : "—");
      ro.set(2, last ? (mode === "nu" ? wN(last.En * 1000, 0) + " keV" : "pas de ν̄") : "—");
      ro.set(3, last ? wN(last.Tp * 1e6, 0) + " eV" : "—");
      ro.set(4, String(nTot[j]));
      ro.set(5, nTot[j] ? wN(sumT[j] / nTot[j] * 1000, 0) + " keV" : "—");
      nt.set("Durée de vie moyenne τ = " + wN(NU_TAU, 1) + " s (demi-vie τ·ln 2 = " + wN(NU_TAU * Math.LN2, 0) + " s ; mesures en faisceau : ≈ 888 s, écart encore inexpliqué). " +
        (mode === "nu" ? "Q = (mₙ − mₚ − mₑ)c² se partage entre l'électron, l'antineutrino et le recul du proton : T va de 0 à " + wN(NU_T0 * 1000, 0) + " keV, en moyenne " + wN(NU_MEAN * 1000, 0) + " keV."
          : "À deux corps, l'électron aurait toujours T = " + wN(NU_T0 * 1000, 0) + " keV : une raie. On mesure un spectre continu, d'où le neutrino proposé par Pauli en 1930."),
        mode === "nu" ? "ok" : "warn");
    });
  }
});

/* =====================================================================
   2. De la goutte d'eau au quark (pq01)
   ===================================================================== */
/* potentiels de Yukawa entre deux protons : V = α·ħc·e^(−r/a)/r (modèle d'ordre de grandeur) */
var ZM_HBARC_EVM = HBARC * 1e6 * 1e-15;   /* ħc en eV·m */
var ZM_INT = [
  {id:"forte", nom:"forte", col:"#e0533d", al:1, a:HBARC / 139.57039 * 1e-15, port:"≈ 1,4 fm (pion)"},
  {id:"em", nom:"électromagnétique", col:"#2f80ed", al:ALPHA, a:Infinity, port:"infinie"},
  {id:"faible", nom:"faible", col:"#9b51e0", al:ALPHA / 0.23121, a:HBARC / 91187.6 * 1e-15, port:"≈ 2,2·10⁻³ fm (boson Z)"},
  {id:"grav", nom:"gravitation", col:"#27ae60", al:6.67430e-11 * Math.pow(1.67262192369e-27, 2) / (HB * CL), a:Infinity, port:"infinie"}
];
/* log10 de V (en eV) à la distance r (m) ; −Infinity si négligeable */
function zmLogV(I, r){ var x = isFinite(I.a) ? r / I.a : 0; return Math.log10(I.al * ZM_HBARC_EVM / r) - x / Math.LN10; }
/* étages : diamètre caractéristique (m) */
var ZM_LEV = [
  {nom:"goutte d'eau", L:4e-3, tient:"électromagnétique (liaisons entre molécules)", ti:1},
  {nom:"eau liquide", L:1e-6, tient:"électromagnétique (liaisons entre molécules)", ti:1},
  {nom:"molécule H₂O", L:2.8e-10, tient:"électromagnétique (liaisons covalentes)", ti:1},
  {nom:"atome d'oxygène", L:1.2e-10, tient:"électromagnétique (électrons ↔ noyau)", ti:1},
  {nom:"noyau d'oxygène 16", L:6.0e-15, tient:"forte (résiduelle, entre nucléons)", ti:0},
  {nom:"proton (u u d)", L:1.7e-15, tient:"forte (gluons entre quarks)", ti:0},
  {nom:"quark u", L:1e-18, tient:"aucune structure connue", ti:-1}
];
/* nucléons du noyau ¹⁶O : un au centre, 5 sur une couche interne, 10 sur une couche externe (fm) */
var ZM_NUC = (function(){
  var P = [[0, 0, 0, 1]], i, n;
  for (i = 0; i < 5; i++){ var a = i / 5 * TAU; P.push([1.25 * Math.cos(a), 0.45 * (i % 2 ? 1 : -1), 1.25 * Math.sin(a), i % 2]); }
  for (i = 0; i < 10; i++){ var y = 1 - (i + 0.5) / 10 * 2, rr = Math.sqrt(1 - y * y), ph = i * 2.39996; P.push([2.15 * rr * Math.cos(ph), 2.15 * y, 2.15 * rr * Math.sin(ph), (i + 1) % 2]); }
  return P;   /* [x, y, z, proton?] : 8 protons, 8 neutrons */
})();
/* molécules voisines (Å) : positions pseudo-aléatoires reproductibles, espacement ≈ 3 Å */
var ZM_CROWD = (function(){
  var P = [], seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var t = 0; t < 4000 && P.length < 70; t++){
    var p = [(rnd() - 0.5) * 22, (rnd() - 0.5) * 14, (rnd() - 0.5) * 12];
    if (Math.hypot(p[0], p[1], p[2]) < 3.0) continue;
    var ok = true; for (var j = 0; j < P.length; j++) if (Math.hypot(p[0] - P[j][0], p[1] - P[j][1], p[2] - P[j][2]) < 2.9){ ok = false; break; }
    if (ok) P.push([p[0], p[1], p[2], rnd() * TAU, rnd() * TAU]);
  }
  return P;
})();
/* fondu entre deux tailles en pixels (0 → 1), log */
function zmFade(P, a, b){ if (P <= a) return 0; if (P >= b) return 1; var u = Math.log(P / a) / Math.log(b / a); return u * u * (3 - 2 * u); }

/* <v8 pq-zoom-matiere-interactions> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un seul zoom continu de la goutte au quark ; à chaque étage, le lien dessiné a la couleur de la force qui tient (bleu électrique, rouge forte) */
var H = 620, TAU2 = 6.283185307, CF = {em:"#1a5fa8", fo:"#c8372d", fa:"#8a4bd0", gr:"#1f8a5b", vi:"#7d8aa0"};
SFA.sim({
  id:"pq-zoom-matiere-interactions", ch:"pq01", tag:"Échelles et interactions",
  titre:"De la goutte d'eau au quark : quelle force tient chaque étage ?",
  resume:"Un zoom continu de la goutte au quark : la force électrique tient les molécules et l'atome, la force forte tient le noyau et le proton.",
  but:"Regarde le zoom descendre de la goutte jusqu'aux quarks. Glisse ensuite l'anneau sur l'échelle des tailles (ou choisis un étage) : en dessous, les forces forte et électrique entre deux protons se comparent à cette distance (la faible et la gravitation sont dans la note). Glisse sur la scène pour tourner l'objet.",
  aRetenir:"Électromagnétisme de l'atome à la goutte, interaction forte dans le noyau et le nucléon : chaque étage a sa force.",
  piege:"La gravitation est 10³⁶ fois plus faible que la force électrique entre deux protons ; elle ne gagne qu'à grande échelle, où les charges se compensent.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 31, T0 = 0, G = {}, drag = null, rot = 0, z = -2.5, zc = null;
    var ET = [["-2.5", "Goutte"], ["-4", "Paramécie"], ["-6", "Bactérie"], ["-6.85", "Virus"], ["-9.5", "Molécule"], ["-10.25", "Atome"], ["-14.5", "Noyau"], ["-15.05", "Proton"]];
    var eS = k.seg("Étage", ET, "-2.5", function(v){ stop(); zc = +v; }), zS = k.slider("Échelle r = 10^x m : exposant x", -18, -2, 0.1, -2.5, "", function(){ stop(); zc = null; z = +zS.value; });
    var demo = D.demo(k, function(){ zc = null; drive(0); }), ro = k.readouts(["Échelle r", "Ce que tu vois", "V électrique entre deux protons", "V fort / V électrique"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ z = va(t, [[1.5, -2.5], [3.1, -4.0], [4.3, -4.0], [5.3, -6.0], [6.3, -6.0], [7.0, -6.85], [8.0, -6.85], [8.9, -8.55], [9.6, -8.55], [10.4, -9.5], [13, -9.5], [14, -10.25], [15.8, -10.25], [17.9, -14.5], [21.4, -14.5], [22.4, -15.05], [25.4, -15.05], [26.8, -14.16]]); zS.set(Math.round(z * 10) / 10); }
    var TI = [[0, "Quelle force tient la matière ?"],
      [3, [["Cellule, virus : "], ["force électrique", CF.em]], ["elle tient ensemble toutes leurs molécules"]],
      [10.2, [["Molécules : "], ["force électrique", CF.em]], ["elle attire les molécules entre elles"]],
      [13.8, [["Atome : "], ["encore l'électrique", CF.em]], ["le noyau retient les électrons"]],
      [17.1, [["Noyau : "], ["la force forte", CF.fo]], ["elle bat la répulsion entre protons"]],
      [22, [["Proton : "], ["encore la forte", CF.fo]], ["elle retient trois quarks"]],
      [25.4, [["Électrique", CF.em], [" dehors, "], ["forte", CF.fo], [" dedans"]], ["le noyau marque la frontière"]]];
    /* ---- nombres ---- */
    var SUP = {"-":"⁻", "0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹"};
    function sup(n){ return String(n).split("").map(function(q){ return SUP[q]; }).join(""); }
    function sci(l, d){ var e = Math.floor(l + 1e-9), m = Math.pow(10, l - e); if (+m.toFixed(d) >= 10){ m = 1; e++; } if (e >= 0 && e < 3) return D.nz(Math.pow(10, l), e > 0 ? 0 : 1); return D.nz(m, d) + "·10" + sup(e); }
    function lg(l){ var P = [[-3, "mm"], [-6, "µm"], [-9, "nm"], [-12, "pm"], [-15, "fm"], [-18, "am"]], i; for (i = 0; i < 5; i++) if (l >= P[i][0] - (i === 4 ? 0.5 : 1e-6)) break; var v = Math.pow(10, l - P[i][0]); return D.nz(v, v < 10 ? 1 : 0) + " " + P[i][1]; }
    function niv(z){ var B = [-3.3, -5, -6.45, -7.8, -9, -9.95, -11, -13.7, -14.8, -16.4], i; for (i = 0; i < 10; i++) if (z > B[i]) return i; return 10; }
    var FE = "force électrique", NV = [["Goutte : ", FE, "em", "elle attire les molécules d'eau entre elles", "goutte d'eau", "goutte d'eau, 4 mm"], ["Cellule : ", FE, "em", "une paramécie nage dans la goutte", "paramécie", "paramécie, 0,2 mm"], ["Bactérie : ", FE, "em", "avalée par la paramécie, avec trois virus dessus", "bactérie", "bactérie, 2 µm"], ["Virus : ", FE, "em", "il ne s'attaque qu'aux bactéries", "virus (bactériophage)", "virus, 0,2 µm"], ["ADN : ", FE, "em", "la double hélice, rangée dans la tête du virus", "ADN du virus", "ADN, 2 nm de large"], ["Molécules : ", FE, "em", "deux molécules d'eau voisines : 0,28 nm", "molécules H₂O", "molécules d'eau, 0,3 nm"], ["Atome : ", FE, "em", "oxygène : 0,12 nm de diamètre", "atome d'oxygène", "atome, 0,12 nm"], ["Presque du vide", "", "em", "le noyau est 20 000 fois plus petit que l'atome", "intérieur de l'atome", "dans l'atome : presque du vide"], ["Noyau : ", "force forte", "fo", "oxygène 16 : 8 protons et 8 neutrons, 6 fm", "noyau d'oxygène 16", "noyau d'oxygène, 6 fm"], ["Proton : ", "force forte", "fo", "deux quarks u et un quark d, 1,7 fm", "proton (u u d)", "proton, 1,7 fm"], ["Quark : ", "aucune structure connue", "vi", "s'il a une taille, elle est sous 10⁻¹⁸ m", "quark", "quark"]];
    /* ---- petit monde de la goutte : paramécie, vacuole, bactéries, virus, ADN (longueurs en m) ---- */
    function bez(P, t){ var q = 1 - t; return [0, 1].map(function(i){ return q * q * q * P[0][i] + 3 * q * q * t * P[1][i] + 3 * q * t * t * P[2][i] + t * t * t * P[3][i]; }); }
    var PAR = [[[-1, 0.05], [-1, -0.75], [-0.45, -1], [0.05, -0.92]], [[0.05, -0.92], [0.45, -0.85], [0.80, -0.85], [1, -0.15]], [[1, -0.15], [1.06, 0.35], [0.75, 0.95], [0.25, 1]], [[0.25, 1], [-0.30, 1.02], [-0.95, 0.85], [-1, 0.05]]], HZ = function(i, j){ var v = Math.sin(i * 12.9898 + j * 4.37) * 43758.5453; return v - Math.floor(v); };
    function paramecie(x, u, dk){ var a = 110e-6 * u, b = 38e-6 * u, i, j, P; x.save(); x.rotate(-0.42); x.translate(-20e-6 * u, 4e-6 * u); function trace(){ x.beginPath(); PAR.forEach(function(q, n){ if (!n) x.moveTo(q[0][0] * a, q[0][1] * b); x.bezierCurveTo(q[1][0] * a, q[1][1] * b, q[2][0] * a, q[2][1] * b, q[3][0] * a, q[3][1] * b); }); x.closePath(); }
      if (a < 1600 && a > 20){ x.strokeStyle = dk ? "#8fb86e" : "#7da45c"; x.lineWidth = Math.max(0.8, 0.9e-6 * u); x.beginPath(); PAR.forEach(function(q, n){ for (j = 0; j < 26; j++){ var t = j / 26, p = bez(q, t), p2 = bez(q, t + 0.01), dx = (p2[0] - p[0]) * a, dy = (p2[1] - p[1]) * b, l = Math.hypot(dx, dy) || 1, w = 0.55 * Math.sin(T0 * 7 - (n * 26 + j) * 0.55), h = 9e-6 * u, nx = dy / l, ny = -dx / l, X = p[0] * a, Y = p[1] * b; x.moveTo(X, Y); x.quadraticCurveTo(X + nx * h * 0.6, Y + ny * h * 0.6, X + (nx - ny * w) * h, Y + (ny + nx * w) * h); } }); x.stroke(); }
      trace(); x.fillStyle = D.lin(x, 0, -b, 0, b, dk ? [[0, "#8db06a"], [0.5, "#6f9450"], [1, "#4c6d35"]] : [[0, "#eaf4cf"], [0.5, "#cfe3a8"], [1, "#a8c97d"]]); x.fill(); x.strokeStyle = dk ? "#b6d892" : "#6b9148"; x.lineWidth = Math.max(1.2, 1.3e-6 * u); x.stroke();
      function ov(X, Y, A, B, col, st, ro){ x.beginPath(); x.ellipse(X * a, Y * b, A * b, B * b, ro || 0, 0, TAU2); x.fillStyle = col; x.fill(); if (st){ x.strokeStyle = st; x.lineWidth = Math.max(1, 1e-6 * u); x.stroke(); } }
      for (i = 0; i < 46; i++) ov(-0.8 + 1.6 * HZ(i, 1), -0.6 + 1.2 * HZ(i, 2), 0.022 + 0.02 * HZ(i, 3), 0.022 + 0.02 * HZ(i, 3), dk ? "rgba(30,50,15,.45)" : "rgba(95,130,55,.40)");
      ov(-0.30, 0.02, 0.62, 0.40, D.rad(x, -0.36 * a, -0.1 * b, 0, 0.66 * b, [[0, "#f0b98c"], [1, "#c8794a"]]), "#a85f36", 0.25); ov(-0.055, 0.34, 0.13, 0.10, "#b0623a", "#8d4a28");
      [[-0.74, -0.05], [0.72, 0.05]].forEach(function(q, n){ var pu = 0.8 + 0.2 * Math.sin(T0 * 1.8 + n * 2.4); x.strokeStyle = dk ? "#d6ecf8" : "#ffffff"; x.lineWidth = Math.max(1, 2e-6 * u); x.beginPath(); for (i = 0; i < 7; i++){ var g = i * TAU2 / 7; x.moveTo(q[0] * a, q[1] * b); x.lineTo(q[0] * a + Math.cos(g) * 0.42 * b, q[1] * b + Math.sin(g) * 0.42 * b); } x.stroke(); ov(q[0], q[1], 0.20 * pu, 0.20 * pu, dk ? "#cfe8f6" : "#f4fbff", "#8fb7cf"); });
      [[0.02, -0.55, 0.16], [0.42, 0.45, 0.17], [0.44, -0.42, 0.14], [-0.62, 0.45, 0.13], [-0.55, -0.55, 0.12]].forEach(function(q){ ov(q[0], q[1], q[2], q[2], dk ? "#a7c26e" : "#b9cf7c", "#7f9a45"); ov(q[0] - 0.01, q[1], q[2] * 0.34, q[2] * 0.16, "#4f9c86", null, 0.6); ov(q[0] + 0.015, q[1] + 0.05, q[2] * 0.30, q[2] * 0.15, "#4f9c86", null, -0.7); });
      x.restore(); }
    function bacterie(x, X, Y, an, u, dk, det){ var l = 1e-6 * u, w = 0.45e-6 * u, i; x.save(); x.translate(X, Y); x.rotate(an); var co = dk ? ["#8fdcc4", "#3f9c84", "#256a5a"] : ["#b4ecd9", "#58b79d", "#2f8571"]; x.strokeStyle = dk ? "#6fb7a4" : "#4f9c86"; x.lineCap = "round"; x.lineWidth = Math.max(0.8, 0.035e-6 * u);
      if (l > 6){ x.beginPath(); for (i = 0; i <= 40; i++){ var s = i / 40; x[i ? "lineTo" : "moveTo"](-l - s * 2.1 * l, Math.sin(s * 15 - T0 * 8) * w * 0.42 * Math.min(1, s * 4)); } x.stroke(); }
      var pl = 1 - D.u(l, 380, 640); if (det && l > 40 && pl > 0){ x.save(); x.globalAlpha *= pl; x.lineWidth = Math.max(0.8, 0.018e-6 * u); x.beginPath(); for (i = 0; i < 44; i++){ var q = -0.95 + 1.9 * i / 43, g = i % 2 ? 1 : -1, xx = q * (l - w * 0.3), yy = g * w * (Math.abs(q) > 0.72 ? 0.8 : 1); x.moveTo(xx, yy * 0.96); x.lineTo(xx + (HZ(i, 7) - 0.5) * w * 0.5, yy + g * w * (0.18 + 0.16 * HZ(i, 8))); } x.stroke(); x.restore(); }
      D.rr(x, -l, -w, 2 * l, 2 * w, w); x.fillStyle = D.lin(x, 0, -w, 0, w, [[0, co[0]], [0.45, co[1]], [1, co[2]]]); x.fill(); x.strokeStyle = co[2]; x.lineWidth = Math.max(1, 0.045e-6 * u); x.stroke();
      if (det && l > 30){ x.strokeStyle = dk ? "#d9fff2" : "#1f6a59"; x.globalAlpha *= 0.75; x.lineWidth = Math.max(1, 0.04e-6 * u); x.beginPath(); for (i = 0; i <= 220; i++){ var t = i / 220, q9 = TAU2 * 10 * t; x[i ? "lineTo" : "moveTo"]((-0.56 + 1.12 * t) * l + 0.10 * l * Math.cos(q9), (0.36 + 0.10 * Math.sin(t * 19)) * w * Math.sin(q9) + 0.18 * w * Math.sin(TAU2 * 1.5 * t)); } x.stroke(); x.fillStyle = co[2]; for (i = 0; i < 70; i++){ x.beginPath(); x.arc((-0.86 + 1.72 * HZ(i, 4)) * l, (-0.72 + 1.44 * HZ(i, 5)) * w, Math.max(0.8, 0.013e-6 * u), 0, TAU2); x.fill(); } }
      x.restore(); }
    /* brin d'ADN vertical d'axe X (px), nm = pixels par nanomètre */
    function adn(x, X, y0, y1, nm, ph, dk){ var w = nm, pas = 3.4 * nm, i, y; if (nm < 4){ x.strokeStyle = dk ? "#8fb4e6" : "#4f7db8"; x.lineWidth = Math.max(0.8, 1.5 * nm); x.beginPath(); x.moveTo(X, y0); x.lineTo(X, y1); x.stroke(); return; }
      /* deux brins d'une hélice droite : les moitiés arrière, les paires de bases, puis les moitiés avant */
      var BR = [[2.4, dk ? "#e39a66" : "#d9793c"], [0, dk ? "#8fb4e6" : "#3f78bd"]]; function demi(av){ x.lineJoin = "round"; x.lineCap = "butt"; BR.forEach(function(b){ [[0.50, dk ? "#2b2a22" : "#fffaf0"], [0.34, b[1]]].forEach(function(z){ if (z[0] > 0.4 && nm < 12) return; x.strokeStyle = av || z[0] > 0.4 ? z[1] : D.shade(z[1], dk ? -0.28 : 0.30); x.lineWidth = z[0] * nm; x.beginPath(); var k = Math.PI, n0 = Math.ceil((y0 / pas * TAU2 + ph + b[0]) / k - 1.5), n1 = Math.ceil((y1 / pas * TAU2 + ph + b[0]) / k + 0.5), n, j; for (n = n0; n <= n1; n++){ if ((Math.abs(n) % 2 === 0) !== !!av) continue; for (j = 0; j <= 8; j++){ var a = n * k + Math.PI / 2 + k * (j / 8) * 1.0 + (j === 0 ? -0.04 : j === 8 ? 0.04 : 0); x[j ? "lineTo" : "moveTo"](X + Math.sin(a) * w, (a - ph - b[0]) / TAU2 * pas); } } x.stroke(); }); }); }
      demi(0); if (nm > 9){ x.lineCap = "round"; for (y = Math.floor(y0 / (0.34 * nm)) * 0.34 * nm; y < y1; y += 0.34 * nm){ var s = Math.sin(y / pas * TAU2 + ph), s2 = Math.sin(y / pas * TAU2 + ph + 2.4); x.strokeStyle = Math.round(y / (0.34 * nm)) % 2 ? (dk ? "#d3b06a" : "#e2b45c") : (dk ? "#79b99b" : "#7cc3a2"); x.lineWidth = 0.15 * nm; x.beginPath(); x.moveTo(X + s * w, y); x.lineTo(X + s2 * w, y); x.stroke(); } } demi(1); }
    function phage(x, X, Y, an, u, dk, h){ var nm = 1e-9 * u, i, P = [[0, -55], [41, -29], [41, 29], [0, 55], [-41, 29], [-41, -29]], co = dk ? ["#ffd98f", "#d79a3c", "#8f5f1c"] : ["#ffe6ae", "#eeb04a", "#b97a22"]; x.save(); x.translate(X, Y); x.rotate(an); x.lineJoin = "round"; x.lineCap = "round";
      if (41 * nm < 900){ /* pattes, queue, plaque */ x.strokeStyle = co[2]; x.lineWidth = Math.max(0.9, 3.4 * nm); x.beginPath(); [-1, 1].forEach(function(g){ [[30, 118, 52, 153], [48, 124, 76, 154], [16, 128, 26, 154]].forEach(function(q){ x.moveTo(g * 6 * nm, 148 * nm); x.lineTo(g * q[0] * nm, q[1] * nm); x.lineTo(g * q[2] * nm, q[3] * nm); }); }); x.stroke(); x.fillStyle = D.lin(x, -10 * nm, 0, 10 * nm, 0, [[0, co[2]], [0.4, co[0]], [1, co[2]]]); x.fillRect(-10 * nm, 58 * nm, 20 * nm, 88 * nm); if (nm > 0.35){ x.strokeStyle = co[2]; x.lineWidth = Math.max(0.7, 1.4 * nm); x.beginPath(); for (i = 0; i < 15; i++){ x.moveTo(-10 * nm, (62 + i * 6) * nm); x.lineTo(10 * nm, (62 + i * 6) * nm); } x.stroke(); } x.fillStyle = co[1]; D.rr(x, -15 * nm, 53 * nm, 30 * nm, 7 * nm, 2 * nm); x.fill(); D.rr(x, -19 * nm, 143 * nm, 38 * nm, 9 * nm, 3 * nm); x.fill(); }
      function hx(){ x.beginPath(); P.forEach(function(p, n){ x[n ? "lineTo" : "moveTo"](p[0] * nm, p[1] * nm); }); x.closePath(); } var ouv = h ? D.u(Math.log(41 * nm), Math.log(150), Math.log(330)) : 0;
      hx(); x.fillStyle = dk ? "#4b4636" : "#fdf3dc"; x.fill();
      if (ouv > 0){ x.save(); hx(); x.clip(); x.globalAlpha = ouv; var ht = Math.min(55 * nm, 420), vx = Math.min(41, 330 / nm); for (i = -12; i < 12; i++){ var c0 = (i + 0.5) * 3.4; if (Math.abs(c0) < vx + 1.5) adn(x, c0 * nm, -ht, ht, nm, i * 1.9 + T0 * 0.25, dk); } x.restore(); }
      if (ouv < 1){ x.save(); x.globalAlpha *= 1 - ouv; var I = [[0, -33], [27, 17], [-27, 17]]; [[P[0], P[1], I[0], 0.18], [P[1], I[1], I[0], -0.05], [P[1], P[2], I[1], -0.20], [P[2], P[3], I[1], -0.34], [P[3], I[2], I[1], -0.24], [P[3], P[4], I[2], -0.18], [P[4], P[5], I[2], 0.02], [P[5], I[0], I[2], 0.22], [P[5], P[0], I[0], 0.36], [I[0], I[1], I[2], 0.10]].forEach(function(f){ x.fillStyle = x.strokeStyle = D.shade(co[1], f[3]); x.lineWidth = 0.8; x.beginPath(); x.moveTo(f[0][0] * nm, f[0][1] * nm); x.lineTo(f[1][0] * nm, f[1][1] * nm); x.lineTo(f[2][0] * nm, f[2][1] * nm); x.closePath(); x.fill(); x.stroke(); }); x.restore(); }
      hx(); x.strokeStyle = co[2]; x.lineWidth = Math.max(0.9, 2.6 * nm); x.stroke(); x.restore(); }
    function vivant(x, W, cx, cy, u, X0, Y0, w, h, dk, f){ var Lp = 220e-6 * u, i, aP = f(Lp, 9, 34); if (aP < 0.01 || 1e-10 * u > 34) return; x.save();
      var dy = 450e-9 * (1 - D.ease(D.u(-z, 6.05, 6.8))) + 50e-9 * D.ease(D.u(-z, 6.05, 6.8)) * (1 - D.ease(D.u(-z, 7, 8.1))); x.translate(cx, cy - dy * u); x.globalAlpha = aP;
      if (Lp < 9000) paramecie(x, u, dk); else { x.fillStyle = dk ? "#6f9450" : "#cfe3a8"; x.fillRect(-900, -900 , 1800, 1800); }
      /* grains du cytoplasme autour de la vacuole */
      var va0 = 7.5e-6 * u; if (Lp > 500 && va0 < 900){ x.fillStyle = dk ? "rgba(30,50,15,.45)" : "rgba(95,130,55,.34)"; for (i = 0; i < 130; i++){ var g = HZ(i, 11) * TAU2, d = va0 * (1.12 + 3.4 * HZ(i, 12)); if (d > 560) continue; x.beginPath(); x.arc(Math.cos(g) * d, Math.sin(g) * d, Math.max(0.7, (0.10 + 0.28 * HZ(i, 13)) * 1e-6 * u), 0, TAU2); x.fill(); } }
      if (va0 < 1600){ x.beginPath(); x.arc(0, 0, va0, 0, TAU2); x.fillStyle = D.rad(x, -va0 * 0.3, -va0 * 0.3, va0 * 0.1, va0 * 1.3, dk ? [[0, "#5b7480"], [1, "#33474f"]] : [[0, "#ffffff"], [1, "#d3ebe9"]]); x.fill(); x.strokeStyle = dk ? "#9fc07a" : "#86a95c"; x.lineWidth = Math.max(1.4, 0.35e-6 * u); x.stroke(); } else { x.fillStyle = dk ? "#4a606a" : "#edf6f6"; x.fillRect(-900, -900, 1800, 1800); }
      if (u < 7e9){ var q = function(a, b){ return [a * 1e-6 * u, b * 1e-6 * u]; }; x.save(); x.rotate(-0.14); if (1e-6 * u < 420) [[-3.9, -2.2, 0.5], [3.3, -3.4, -0.7], [4.3, 1.5, 1.2], [-4.4, 2.3, -0.3], [0.9, 4.9, 0.15], [-1.2, -5.1, -0.1]].forEach(function(b){ var p = q(b[0], b[1]); bacterie(x, p[0], p[1], b[2] + 0.06 * Math.sin(T0 + b[0]), u, dk, 0); }); var c0 = q(0, 0.605); bacterie(x, c0[0], c0[1], 0, u, dk, 1); x.restore(); }
      var nm = 1e-9 * u; x.save(); x.rotate(-0.14); if (55 * nm > 2.5 && nm < 5) [-430, 400].forEach(function(d){ phage(x, d * nm, 0, 0, u, dk, 0); }); if (41 * nm > 1400){ x.restore(); x.fillStyle = dk ? "#4b4636" : "#fdf3dc"; x.fillRect(-900, -900, 1800, 1800); x.save(); x.rotate(-0.14); var aa = 1 - f(1e-10 * u, 20, 32); x.globalAlpha = aa; for (i = -12; i < 12; i++) if (Math.abs((i + 0.5) * 3.4 * nm) < 340 + 1.5 * nm) adn(x, (i + 0.5) * 3.4 * nm, -260, 260, nm, i * 1.9 + T0 * 0.25, dk); } else if (55 * nm > 2.5) phage(x, 0, 0, 0, u, dk, 1); x.restore(); x.restore(); }
    /* ---- molécules : une au centre, quatre voisines liées (O–O 2,8 Å), puis la foule ---- */
    var HA = 52.25 * Math.PI / 180, MO = [], LI = [];
    (function(){ var s = Math.sin(HA), q = Math.cos(HA), d1 = [s, -q, 0], d2 = [-s, -q, 0]; function rz(v, a){ return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]]; } function rx(v, a){ return [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)]; } function f(v, m){ return [v[0] * m, v[1] * m, v[2] * m]; }
      MO.push([[0, 0, 0], d1, d2, 1]); [d1, d2].forEach(function(e){ MO.push([f(e, 2.8), rz(e, HA), rz(e, -HA), 1]); LI.push([f(e, 1.15), f(e, 2.25)]); });
      [1, -1].forEach(function(g){ var u = [g * 0.62, 0.62, -0.48], n = Math.hypot(u[0], u[1], u[2]); u = f(u, 1 / n); MO.push([f(u, 2.8), f(u, -1), rz(f(u, -1), g * 2 * HA), 1]); LI.push([f(u, 0.55), f(u, 1.65)]); });
      var sd = 11, N = 0; function r(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
      for (var i = 0; i < 9000 && N < 150; i++){ var p = [(r() - 0.5) * 44, (r() - 0.5) * 24, -7.5 + r() * 7]; if (!MO.every(function(m){ return Math.hypot(m[0][0] - p[0], m[0][1] - p[1], m[0][2] - p[2]) > 2.75 && (!m[3] || Math.hypot(m[0][0] - p[0], m[0][1] - p[1]) > 2.1); })) continue; var a = r() * TAU2; MO.push([p, rz([1, 0, 0], a), rz([1, 0, 0], a + 2 * HA), 0]); N++; } })();
    /* électrons : points tirés selon une densité qui décroît avec la distance */
    var EL = []; (function(){ var sd = 5; function r(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; } for (var i = 0; i < 420; i++){ var q = 0.10 - Math.log(1 - r() * 0.93) * 0.30, ct = 2 * r() - 1, f = r() * TAU2, st = Math.sqrt(1 - ct * ct); EL.push([q * st * Math.cos(f), q * ct, q * st * Math.sin(f)]); } })();
    var SP = {}; function spr(col){ if (SP[col]) return SP[col]; var v = document.createElement("canvas"), x; v.width = v.height = 128; x = v.getContext("2d"); x._raw = true; var g = x.createRadialGradient(46, 42, 4, 64, 64, 63); g.addColorStop(0, D.shade(col, 0.72)); g.addColorStop(0.34, D.shade(col, 0.18)); g.addColorStop(0.8, D.shade(col, -0.1)); g.addColorStop(1, D.shade(col, -0.34)); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 63, 0, TAU2); x.fill(); return (SP[col] = v); }
    function bil(x, X, Y, R, col, al){ if (R < 0.4 || al < 0.01) return; x.globalAlpha = al; x.drawImage(spr(col), X - R, Y - R, 2 * R, 2 * R); x.globalAlpha = 1; }
    /* lien ondulé entre deux points, à la couleur de la force */
    function onde(x, A, B, am, n, col, w, al, ph){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, i, m = 44; x.save(); x.globalAlpha = al; x.strokeStyle = col; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); for (i = 0; i <= m; i++){ var u = i / m, s = Math.sin(u * TAU2 * n + ph) * am * Math.sin(Math.PI * u); x[i ? "lineTo" : "moveTo"](A[0] + dx * u - dy / L * s, A[1] + dy * u + dx / L * s); } x.stroke(); x.restore(); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), E = G.E; if (!E) return; var ech = p.y > E.y - 26 && p.y < E.y + 40, sc = p.y > 90 && p.y < 410;
      if (type === "move"){ c.cv.style.cursor = ech ? "ew-resize" : sc ? "grab" : "default"; return; }
      if (type === "down"){ drag = ech ? "e" : sc ? "s" : null; G.x = p.x; G.y = p.y; }
      if (drag === "e" && type !== "up"){ stop(); zc = null; z = D.clamp(-2 - (p.x - E.x0) / (E.x1 - E.x0) * 16, -18, -2); zS.set(Math.round(z * 10) / 10); }
      if (drag === "s" && type === "drag"){ rot += (p.x - G.x) * 0.012; G.x = p.x; if (Math.abs(p.y - G.y) > 3){ stop(); zc = null; z = D.clamp(z - (p.y - G.y) * 0.02, -18, -2); zS.set(Math.round(z * 10) / 10); G.y = p.y; } }
      if (type === "up") drag = null; });
    /* ---- la scène ---- */
    function scene(x, W, dk){ var X0 = 10, Y0 = 90, w = W - 20, h = 320, cx = W / 2, cy = 250, u = 128 / Math.pow(10, z), lin = D.u, f = function(P, a, b){ return zmFade(P, a, b); }, i, a0 = T0 * 0.3 + rot, ca = Math.cos(a0), sa = Math.sin(a0);
      function R3(p){ var x1 = p[0] * ca + p[2] * sa, z1 = -p[0] * sa + p[2] * ca; return [x1, p[1] * 0.955 - z1 * 0.296, p[1] * 0.296 + z1 * 0.955]; }
      var Pd = 4e-3 * u, A1 = 1e-10 * u, Pat = 1.2e-10 * u, Pnu = 6e-15 * u, fm = 1e-15 * u, nuit = function(q){ return dk ? D.mix(q, "#0c1626", 0.80) : q; };
      x.save(); D.rr(x, X0, Y0, w, h, 14); x.clip();
      /* fond, du bleu de l'eau au blanc rosé du noyau */
      var k1 = D.u(-z, 9.6, 10.3), k2 = D.u(-z, 13, 14.4), b0 = D.mix(D.mix("#bfe0f4", "#e4edfa", k1), "#fbeee9", k2), b1 = D.mix(D.mix("#8cc4e6", "#c5d8f2", k1), "#f3d5cb", k2); x.fillStyle = D.rad(x, cx, cy, 0, Math.max(w, h) * 0.66, [[0, nuit(b0)], [1, nuit(b1)]]); x.fillRect(X0, Y0, w, h);
      /* vide de l'atome : cercles de repère */
      var aV = f(Pat, 2600, 5200) * (1 - f(Pnu, 6, 30));
      if (aV > 0.01){ x.save(); for (i = Math.floor(z) - 2; i <= z + 2; i++){ var rr = Math.pow(10, i) * u / 2; if (rr < 16 || rr > 420) continue; var al = aV * Math.min(1, (rr - 16) / 30) * (1 - D.u(rr, 250, 420)); x.globalAlpha = al * 0.7; x.strokeStyle = dk ? "#9cc3ee" : "#2c5d96"; x.lineWidth = 1.6; x.setLineDash([7, 6]); x.beginPath(); x.arc(cx, cy, rr, 0, TAU2); x.stroke(); if (rr > 40 && rr < 138){ x.globalAlpha = al; D.T(x, lg(i), cx, cy - rr - 11, {s:14, w:800, c:dk ? "#cfe2fa" : "#1b4a80"}); } } x.restore(); }
      /* feuille, goutte et loupe */
      var aD = 1 - f(Pd, 900, 2600);
      if (aD > 0.01){ x.save(); x.globalAlpha = aD; var mm = 1e-3 * u; x.fillStyle = D.lin(x, 0, Y0, W, Y0 + h, dk ? [[0, "#1c4a2c"], [0.55, "#2c6a3a"], [1, "#153a22"]] : [[0, "#6db96a"], [0.5, "#8fd083"], [1, "#4fa257"]]); x.fillRect(X0, Y0, w, h); x.lineCap = "round";
        var nv = function(q, al, lw, o){ x.strokeStyle = "rgba(235,255,215," + al + ")"; x.lineWidth = Math.max(0.8, lw * mm); x.beginPath(); q.forEach(function(p){ x.moveTo(cx + p[0] * mm, cy + p[1] * mm); x.quadraticCurveTo(cx + p[2] * mm, cy + p[3] * mm, cx + p[4] * mm, cy + p[5] * mm); }); x.stroke(); }, n1 = [], n2 = [];
        for (i = -5; i <= 5; i++){ var bx = i * 1.9, by = -bx * 0.35 + 0.9; n1.push([bx, by, bx + 1.5, by - 2, bx + 2.4, by - 5.4]); n1.push([bx, by, bx + 1.9, by + 1.6, bx + 3.9, by + 4.2]); for (var j = 1; j < 4; j++) n2.push([bx + 0.62 * j, by - 1.25 * j, bx + 0.62 * j + 0.8, by - 1.25 * j - 0.1, bx + 0.62 * j + 1.7, by - 1.25 * j + 0.3]); }
        nv(n2, 0.20, 0.05); nv(n1, 0.42, 0.11); nv([[-9, 4.05, 0, 0.9, 9, -2.25]], 0.66, 0.30);
        var rd = Pd / 2, el = function(dx, dy, a, b){ x.beginPath(); x.ellipse(cx + dx * rd, cy + dy * rd, a * rd, b * rd, 0, 0, TAU2); };
        x.fillStyle = "rgba(10,50,25,.30)"; el(0.16, 0.20, 1.04, 0.90); x.fill(); x.fillStyle = D.rad(x, cx + rd * 0.28, cy + rd * 0.34, rd * 0.05, rd * 1.25, [[0, "rgba(255,255,235,.78)"], [0.35, "rgba(190,235,225,.55)"], [0.78, "rgba(70,160,150,.55)"], [1, "rgba(12,84,84,.72)"]]); el(0, 0, 1, 0.88); x.fill();
        x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = Math.max(1, rd * 0.022); x.beginPath(); x.ellipse(cx, cy, rd * 0.95, rd * 0.83, 0, Math.PI * 0.12, Math.PI * 0.55); x.stroke(); x.fillStyle = "rgba(255,255,255,.95)"; x.save(); x.translate(cx - rd * 0.42, cy - rd * 0.42); x.rotate(-0.7); x.beginPath(); x.ellipse(0, 0, rd * 0.22, rd * 0.11, 0, 0, TAU2); x.fill(); x.restore(); D.disc(x, cx - rd * 0.66, cy - rd * 0.10, rd * 0.045, "rgba(255,255,255,.9)");
        var R = 0.86 * Pd; if (R < 560){ x.save(); x.translate(cx, cy); x.rotate(0.72); x.fillStyle = D.lin(x, 0, -R * 0.1, 0, R * 0.1, [[0, "#56657d"], [0.4, "#2f3b4f"], [1, "#1c2534"]]); D.rr(x, R * 1.04, -R * 0.095, R * 1.3, R * 0.19, R * 0.06); x.fill(); x.restore(); x.strokeStyle = D.lin(x, cx - R, cy - R, cx + R, cy + R, [[0, "#f4f7fb"], [0.45, "#9fadc0"], [0.6, "#dfe6ef"], [1, "#74839a"]]); x.lineWidth = R * 0.085; x.beginPath(); x.arc(cx, cy, R, 0, TAU2); x.stroke(); x.strokeStyle = "rgba(255,255,255,.30)"; x.lineWidth = R * 0.10; x.beginPath(); x.arc(cx, cy, R * 0.82, -2.7, -1.9); x.stroke(); }
        x.restore(); }
      /* paramécie, bactérie, virus, ADN ; puis l'eau autour de l'ADN */
      vivant(x, W, cx, cy, u, X0, Y0, w, h, dk, f); var aB = f(A1, 9, 24); if (aB > 0 && A1 < 400){ x.save(); x.globalAlpha = aB; x.fillStyle = D.rad(x, cx, cy, 0, Math.max(w, h) * 0.66, [[0, nuit(b0)], [1, nuit(b1)]]); x.fillRect(X0, Y0, w, h); x.restore(); }
      /* molécules d'eau, liaisons bleues entre voisines */
      var aM = f(A1, 9, 22) * (1 - f(Pat, 150, 260));
      if (aM > 0.01){ var sw = Math.sin(T0 * 0.5) * 0.10 + Math.sin(rot) * 0.5, cw = Math.cos(sw), ss = Math.sin(sw), pj = function(p){ return [cx + (p[0] * cw + p[2] * ss) * A1, cy - p[1] * A1, -p[0] * ss + p[2] * cw]; }, B = [];
        MO.forEach(function(m, n){ var bo = m[3] ? 0 : 0.06, o = [m[0][0] + bo * Math.sin(T0 * 2.1 + n), m[0][1] + bo * Math.cos(T0 * 1.7 + n * 2), m[0][2]], q = pj(o), al = aM * (m[3] ? 1 : D.clamp(0.72 + o[2] * 0.07, 0.22, 0.72)); if (q[0] < -60 || q[0] > W + 60 || q[1] < Y0 - 60 || q[1] > Y0 + h + 60) return; B.push([q, 0.66 * A1, "#e2533f", al]); [1, 2].forEach(function(e){ B.push([pj([o[0] + m[e][0] * 0.957, o[1] + m[e][1] * 0.957, o[2] + m[e][2] * 0.957]), 0.40 * A1, "#f2f5fa", al]); }); });
        B.sort(function(a, b){ return a[0][2] - b[0][2]; }); B.forEach(function(b){ bil(x, b[0][0], b[0][1], b[1], b[2], b[3]); });
        x.save(); x.strokeStyle = dk ? "#8ec2ff" : CF.em; x.lineCap = "round"; x.lineWidth = Math.max(2, 0.10 * A1); x.setLineDash([0.02 * A1, 0.22 * A1]); x.lineDashOffset = -T0 * 9; x.globalAlpha = aM; LI.forEach(function(l){ var a = pj(l[0]), b = pj(l[1]); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }); x.restore(); }
      /* atome : nuage d'électrons attiré par le noyau */
      var aA = f(Pat, 130, 240) * (1 - f(Pat, 1100, 4200));
      if (aA > 0.01){ var ra = Pat / 2; x.save(); x.globalAlpha = aA; x.fillStyle = D.rad(x, cx, cy, 0, ra * 1.25, dk ? [[0, "rgba(110,170,255,.60)"], [0.5, "rgba(70,130,230,.26)"], [1, "rgba(60,110,210,0)"]] : [[0, "rgba(35,105,200,.52)"], [0.5, "rgba(60,130,220,.24)"], [1, "rgba(60,130,220,0)"]]); x.beginPath(); x.arc(cx, cy, ra * 1.25, 0, TAU2); x.fill(); x.restore();
        EL.forEach(function(p, n){ var q = R3(p), X = cx + q[0] * ra, Y = cy - q[1] * ra; if (X < 0 || X > W || Y < Y0 || Y > Y0 + h) return; x.globalAlpha = aA * (0.5 + 0.35 * q[2]); D.disc(x, X, Y, 2.4 + q[2] * 0.8, dk ? "#a9d0ff" : "#1f66bb"); }); x.globalAlpha = 1;
        if (Pat < 900){ for (i = 0; i < 6; i++){ var an = i * TAU2 / 6 + 0.35, d = 0.94 - 0.16 * ((T0 * 0.7) % 1), e0 = ra * d, e1 = ra * (d - 0.30); x.save(); x.globalAlpha = aA * (1 - f(Pat, 420, 800)) * Math.sin(Math.PI * ((T0 * 0.7) % 1)); D.arrow(x, cx + Math.cos(an) * e0, cy + Math.sin(an) * e0, cx + Math.cos(an) * e1, cy + Math.sin(an) * e1, dk ? "#8ec2ff" : CF.em, 3.4, 12); x.restore(); } } }
      /* le noyau, d'abord un point */
      if (aA > 0.01 || (Pat > 900 && Pnu < 40)){ var ap = Math.max(aA, 1 - f(Pnu, 14, 40)); x.save(); x.globalAlpha = ap; D.disc(x, cx, cy, 10, "rgba(200,55,45,.20)"); D.disc(x, cx, cy, 4.2, CF.fo); x.restore(); if (Pat > 900 && Pnu < 9){ x.globalAlpha = f(Pat, 900, 2400) * (1 - f(Pnu, 3, 9)); D.T(x, "noyau", cx + 15, cy + 15, {s:15, w:800, c:dk ? "#ffb3a8" : CF.fo, a:"left"}); x.globalAlpha = 1; } }
      /* noyau d'oxygène 16 : liens rouges entre nucléons voisins */
      var aN = f(Pnu, 12, 40), aP = f(Pnu, 420, 820), ou = 1 - f(Pnu, 330, 640);
      if (aN > 0.01 && ou > 0.01){ var vib = 0.05 * Math.sin(T0 * 7), NB = ZM_NUC.map(function(q, j){ var p = R3(q); return [[cx + p[0] * fm * (1 + vib * 0.4), cy - p[1] * fm * (1 + vib * 0.4), p[2]], q[3], j]; }); NB.sort(function(a, b){ return a[0][2] - b[0][2]; });
        x.save(); x.globalAlpha = aN * ou; x.fillStyle = D.rad(x, cx, cy, Pnu * 0.2, Pnu * 0.82, [[0, "rgba(220,60,45," + (0.42 + 0.14 * Math.sin(T0 * 4)).toFixed(3) + ")"], [1, "rgba(220,60,45,0)"]]); x.beginPath(); x.arc(cx, cy, Pnu * 0.82, 0, TAU2); x.fill(); x.restore();
        NB.forEach(function(b, i){ bil(x, b[0][0], b[0][1], 0.82 * fm, b[1] ? "#f0904e" : "#93a1b6", aN * (b[2] ? ou : ou * (1 - aP))); }); }
        if (Pnu > 110 && Pnu < 640 && !(demo.on && demo.t > 26.3)){ var ph = (T0 * 0.7) % 1; for (i = 0; i < 6; i++){ var an2 = i * TAU2 / 6 + 0.35, e2 = Pnu * (0.86 - 0.09 * ph); x.save(); x.globalAlpha = ou * Math.sin(Math.PI * ph) * (demo.on ? 1 - D.u(demo.t, 25.8, 26.3) : 1); D.arrow(x, cx + Math.cos(an2) * e2, cy + Math.sin(an2) * e2, cx + Math.cos(an2) * (e2 - Pnu * 0.19), cy + Math.sin(an2) * (e2 - Pnu * 0.19), dk ? "#ff8a7d" : CF.fo, 5, 15); x.restore(); } }
      /* proton : trois quarks, liens rouges (gluons) */
      var aQ = f(Pnu, 420, 820), aF = f(fm, 1100, 5200);
      if (aQ > 0.01){ var q0 = T0 * 0.45 + rot, hr = 0.46, qq = [["u", 0], ["u", 1], ["d", 2]].map(function(q){ var a = q0 + q[1] * TAU2 / 3, b = 1 + 0.10 * Math.sin(T0 * 2.3 + q[1] * 2), ofs = aF > 0 ? f(fm, 700, 2600) : 0, ox = ofs * Math.cos(q0) * hr, oy = ofs * Math.sin(q0) * hr * 0.9; return [q[0], cx + (Math.cos(a) * hr * b - ox) * fm, cy + (Math.sin(a) * hr * 0.9 * b - oy) * fm]; }), rp = 0.85 * fm, oo = 1 - f(fm, 700, 2600);
        if (oo > 0.01){ x.save(); x.globalAlpha = aQ * oo; x.fillStyle = D.rad(x, cx - rp * 0.3, cy - rp * 0.34, rp * 0.08, rp * 1.3, dk ? [[0, "rgba(255,170,130,.30)"], [0.7, "rgba(240,130,80,.24)"], [1, "rgba(255,150,100,.55)"]] : [[0, "rgba(255,255,255,.85)"], [0.55, "rgba(250,190,150,.45)"], [1, "rgba(226,112,52,.62)"]]); x.beginPath(); x.arc(cx, cy, rp, 0, TAU2); x.fill(); x.strokeStyle = "rgba(214,100,44,.75)"; x.lineWidth = 2; x.stroke(); x.restore(); }
        var wl = D.clamp(fm * 0.030, 3, 5), rq = D.clamp(fm * 0.155, 5, 26); [[0, 1], [1, 2], [2, 0]].forEach(function(p){ var A = qq[p[0]], B = qq[p[1]]; onde(x, [A[1], A[2]], [B[1], B[2]], Math.min(13, fm * 0.055), fm > 800 ? 9 : 4, CF.fo, wl, aQ, T0 * 9); });
        qq.forEach(function(q){ if (q[1] < -60 || q[1] > W + 60 || q[2] < 20 || q[2] > 400) return; bil(x, q[1], q[2], rq, q[0] === "u" ? "#e6a51e" : "#2e9e74", aQ); if (rq > 12){ x.globalAlpha = aQ; D.T(x, q[0], q[1], q[2] - 1, {s:rq * 0.95, w:800, c:"#ffffff"}); x.globalAlpha = 1; } }); }
      /* dernière scène : on s'arrête au bord du noyau, rouge dedans, bleu dehors */
      var fr = demo.on ? D.ease(D.u(demo.t, 26.3, 27.3)) : 0; if (fr > 0) (function(){ var Rb = 3e-15 * u + 50, bl = dk ? "#8ec2ff" : CF.em, ro2 = dk ? "#ff8a7d" : CF.fo, a, d; x.save(); D.rr(x, 10, 90, W - 20, 320, 14); x.clip(); x.globalAlpha = fr; x.fillStyle = dk ? "rgba(40,96,170,.55)" : "rgba(110,165,230,.55)"; x.beginPath(); x.rect(10, 90, W - 20, 320); x.arc(cx, cy, Rb, 0, TAU2, true); x.fill(); x.strokeStyle = ro2; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, Rb, 0, TAU2); x.stroke();
        for (i = 0; i < 6; i++){ if (i === 2 || i === 5) continue; a = i * TAU2 / 6 + TAU2 / 12 - TAU2 / 6; d = 1 - 0.35 * ((T0 * 0.7) % 1); x.globalAlpha = fr * Math.sin(Math.PI * ((T0 * 0.7) % 1)); D.arrow(x, cx + Math.cos(a) * (Rb + 52 * d), cy + Math.sin(a) * (Rb + 52 * d), cx + Math.cos(a) * (Rb + 52 * d - 26), cy + Math.sin(a) * (Rb + 52 * d - 26), bl, 4, 12); }
        x.globalAlpha = fr; D.T(x, "électrique", W - 24, 114, {s:19, w:800, a:"right", c:dk ? "#cfe2fa" : "#0f4a8a", halo:dk ? "rgba(16,30,52,.8)" : "rgba(255,255,255,.85)"}); D.T(x, "forte", cx, cy + Rb - 19, {s:19, w:800, c:ro2, halo:dk ? "rgba(40,16,14,.8)" : "rgba(255,255,255,.85)"}); x.restore(); })();
      var nl = NV[niv(z)][5], nw = D.tw(x, nl, 15, 800) + 20; x.fillStyle = dk ? "rgba(12,22,38,.82)" : "rgba(255,255,255,.90)"; D.rr(x, X0 + 8, Y0 + 8, nw, 28, 9); x.fill(); D.T(x, nl, X0 + 18, Y0 + 22.5, {s:15, w:800, a:"left", c:dk ? "#ffffff" : D.INK});
      /* règle de longueur r */
      var rx = X0 + 14, ry = Y0 + h - 18, tl = "r = " + lg(z), tw = D.tw(x, tl, 15, 800); x.fillStyle = dk ? "rgba(12,22,38,.80)" : "rgba(255,255,255,.86)"; D.rr(x, rx - 7, ry - 27, Math.max(142, tw + 14), 38, 9); x.fill(); D.line(x, [[rx, ry - 5], [rx, ry + 5]], dk ? "#ffffff" : D.INK, 2.2); D.line(x, [[rx + 128, ry - 5], [rx + 128, ry + 5]], dk ? "#ffffff" : D.INK, 2.2); D.line(x, [[rx, ry], [rx + 128, ry]], dk ? "#ffffff" : D.INK, 2.2); D.T(x, tl, rx + 64, ry - 14, {s:15, w:800, c:dk ? "#ffffff" : D.INK});
      x.restore(); }
    /* ---- image ---- */
    function render(){ var x = c.ctx, W = V.begin(), on = demo.on, t = demo.t, dk = D.dk(x), h = D.titre(t, TI), L = niv(z), N = NV[L], mob = W < 420, r = Math.pow(10, z), i;
      if (on) D.head(x, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(x, W, [[N[0]], [N[1], CF[N[2]]]], N[3]);
      D.raw(x, function(){ scene(x, W, dk); });
      /* carte : échelle des tailles colorée par la force qui tient, puis les deux forces en barres */
      var y0 = 418, bx = 10, bw = W - 20, x0 = bx + 24, x1 = bx + bw - 22, X = function(q){ return x0 + (-2 - q) / 16 * (x1 - x0); }, yb = y0 + 56; D.card(x, bx, y0, bw, H - y0 - 10); G.E = {x0:x0, x1:x1, y:yb};
      var vu = !on ? -18 : t < 3 ? -2 : t < 22.4 ? z : D.lerp(-15.05, -17, D.ease(D.u(t, 22.4, 23.4))), bf = -14;
      D.raw(x, function(){ x.save(); D.rr(x, x0 - 4, yb - 12, x1 - x0 + 8, 24, 12); x.clip(); x.fillStyle = dk ? "#263650" : "#dfe5ee"; x.fillRect(x0 - 4, yb - 12, x1 - x0 + 8, 24); if (vu < -2.01){ x.fillStyle = dk ? "#3f86d8" : CF.em; x.fillRect(x0 - 4, yb - 12, X(Math.max(vu, bf)) - x0 + 4, 24); } if (vu < bf){ x.fillStyle = dk ? "#e0574a" : CF.fo; x.fillRect(X(bf), yb - 12, X(Math.max(vu, -17)) - X(bf), 24); } if (vu < -17){ x.fillStyle = dk ? "#55657f" : "#9aa6b8"; x.fillRect(X(-17), yb - 12, 90, 24); } x.restore();
        if (vu < (mob ? -9.4 : -7.9)) D.T(x, "force électrique", (x0 + X(Math.max(vu, bf))) / 2, yb + 0.5, {s:mob ? 14 : 15.5, w:800, c:"#ffffff"}); if (vu < -16.9) D.T(x, "forte", (X(bf) + X(Math.max(vu, -17))) / 2 , yb + 0.5, {s:mob ? 14 : 15.5, w:800, c:"#ffffff"}); });
      [[-2.5, "goutte"], [-6, "bactérie"], [-10, "atome"], [-14.5, "noyau"]].forEach(function(q){ D.T(x, q[1], X(q[0]), yb - 37, {s:mob ? 14 : 15.5, w:800, c:D.INK}); });
      [[-3, "1 mm"], [-6, "1 µm"], [-9, "1 nm"], [-12, "1 pm"], [-15, "1 fm"]].forEach(function(q){ D.line(x, [[X(q[0]), yb + 13], [X(q[0]), yb + 18]], D.MUT, 1.3); D.T(x, q[1], X(q[0]), yb + 28, {s:13.5, w:700, c:D.MUT}); });
      if (!on) D.appel(x, X(z), yb - 18, 9, D.ORANGE, T0); D.line(x, [[X(z), yb - 12], [X(z), yb - 7]], D.ORANGE, 3.4); D.dot(x, X(z), yb - 18, D.ORANGE, 7);
      var ve = ZM_INT.map(function(I){ return zmLogV(I, r); }), mx = Math.max.apply(null, ve), gr = on ? D.ease(D.u(t, 3, 4)) : 1, yr = y0 + 100; D.line(x, [[bx + 16, yr], [bx + bw - 16, yr]], "rgba(120,135,160,.28)", 1); if (!on) D.fit(x, ["Entre deux protons, à la distance r (échelle log)", "Entre deux protons (échelle log)"], bx + 16, yr + 17, bw - 32, {s:14, w:800, a:"left", c:D.INK});
      ZM_INT.forEach(function(I, j){ if (j > 1) return; var y = on ? yr + 24 + j * 34 : yr + 42 + j * 28, rel = ve[j] - mx, col = [CF.fo, CF.em, CF.fa, CF.gr][j], a = bx + (mob ? 92 : 112), b = bx + bw - (mob ? 126 : 150), f = isFinite(rel) ? Math.max(0, 1 + rel / 42) : 0, eg = Math.abs(ve[0] - ve[1]) < 0.06, tx = eg ? "à égalité" : rel > -0.004 ? "la plus forte" : rel < -60 || !isFinite(rel) ? "≈ 0" : rel > -2.95 ? "≈ " + D.fx(Math.pow(10, -rel), 0) + " fois moins" : "10" + sup(Math.round(-rel)) + " fois moins", fo = eg || rel > -0.004;
        D.T(x, ["forte", "électrique", "faible", "gravitation"][j], bx + 16, y, {s:mob ? 14.5 : 17, w:800, a:"left", c:col}); D.raw(x, function(){ D.rr(x, a, y - 8, b - a, 16, 8); x.fillStyle = dk ? "#263650" : "#e6ebf2"; x.fill(); if (f * gr > 0.01){ D.rr(x, a, y - 8, Math.max(16, (b - a) * f * gr), 16, 8); x.fillStyle = D.nt(x, col); x.fill(); } }); if (gr > 0.6) D.T(x, tx, bx + bw - 14, y, {s:mob ? 13.5 : 15, w:fo ? 800 : 700, a:"right", c:fo ? col : D.MUT}); });
      V.end();
      function moins(d){ return d > -0.004 ? "la plus forte" : d < -60 || !isFinite(d) ? "pratiquement nulle" : d > -2.95 ? "≈ " + D.fx(Math.pow(10, -d), 0) + " fois plus petite que la plus forte" : "10" + sup(Math.round(-d)) + " fois plus petite que la plus forte"; }
      ro.set(0, sci(z, 1) + " m"); ro.set(1, N[4]); ro.set(2, sci(ve[1], 1) + " eV"); var ra = ve[0] - ve[1]; ro.set(3, ra < -60 ? "≈ 0" : ra > -2 && ra < 3 ? D.nz(Math.pow(10, ra), ra > 1 ? 0 : 2) : sci(ra, 1));
      nt("Ordres de grandeur : V = α·ħc·e^(−r/a)/r. Forte : α ≈ 1, portée a = 1,4 fm. Électrique : 1/137, portée infinie. Faible : portée 0,0022 fm. Gravitation : 6·10⁻³⁹. À cette distance, la faible est " + moins(ve[2] - mx) + " et la gravitation " + moins(ve[3] - mx) + "." + (z < -17.4 ? " Ici la faible rattrape l'électrique : c'est l'unification électrofaible." : z < -15.6 ? " Entre quarks, ce modèle ne suffit plus : la force ne faiblit pas quand ils s'écartent (confinement)." : ""), z < -15.6 ? "warn" : ""); }
    k.draw(function(){ if (!demo.on && zc == null && !drag) z = Math.abs(z - zS.value) > 0.051 ? +zS.value : z; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (zc != null){ var d = zc - z; z += d * Math.min(1, dt * 2.4); if (Math.abs(d) < 0.01){ z = zc; zc = null; } zS.set(Math.round(z * 10) / 10); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 pq-zoom-matiere-interactions> */

/* =====================================================================
   3. Un proton dans l'accélérateur (pq01)
   ===================================================================== */
var AC_P = {
  p:{nom:"proton", m:MP_MEV * 1e6, col:"#ff6b5a", lo:4, hi:13},
  e:{nom:"électron", m:ME_MEV * 1e6, col:"#5ad1ff", lo:3, hi:11}
};
var AC_C = 26659;   /* circonférence de l'anneau (m), celle du LHC */
/* T, E, pc en eV ; β = pc/E (calcul sans perte de chiffres quand T ≪ mc²) */
function acKin(m, T){ var E = m + T, pc = Math.sqrt(T * (T + 2 * m)), g = E / m; return {T:T, E:E, pc:pc, b:pc / E, g:g, bN:Math.sqrt(2 * T / m)}; }
function acDom(T, m){ var x = T / m; return x < 0.1 ? 0 : x <= 10 ? 1 : 2; }
var AC_DOM = [["non relativiste", "#2e9e6a"], ["relativiste", "#e0a020"], ["ultrarelativiste", "#d9483b"]];
/* énergie lisible : eV, keV, MeV, GeV, TeV */
function acE(x){
  var u = [["TeV", 1e12], ["GeV", 1e9], ["MeV", 1e6], ["keV", 1e3], ["eV", 1]];
  for (var i = 0; i < u.length; i++) if (Math.abs(x) >= u[i][1] * 0.9995){ var v = x / u[i][1]; return wN(v, v < 10 ? 3 : v < 100 ? 2 : 1) + " " + u[i][0]; }
  return wN(x, 2) + " eV";
}
/* β très proche de 1 : 0,999 999 99 → affichage « 1 − 1,1·10⁻⁸ » */
function acBeta(b, g){
  if (b < 0.9999) return wN(b, b < 0.1 ? 5 : 4);
  var d = 1 / (g * g * (1 + b));   /* 1 − β = 1/(γ²(1 + β)) sans annulation */
  return "1 − " + wsci(d, 2, true);
}

SFA.sim({
  id:"pq-accelerateur-energie-impulsion", ch:"pq01", tag:"Relativité restreinte",
  titre:"Un proton dans l'accélérateur : E = mc² + T et v qui plafonne à c",
  resume:"Un paquet de protons reçoit une poussée à chaque tour : son énergie grimpe sans fin, sa vitesse plafonne sous c.",
  but:"Regarde le paquet accélérer : à chaque passage dans la cavité, il gagne de l'énergie. Sa vitesse monte puis plafonne, alors que E continue de grimper sur l'hyperbole E² = (pc)² + (mc²)². Règle T toi-même, change de particule, et glisse sur l'anneau pour le faire tourner.",
  aRetenir:"E = mc² + T et E² = (pc)² + (mc²)² : quand T ≫ mc², E ≈ pc et v ≈ c.",
  piege:"½mv² ne vaut que si T ≪ mc² : appliquée au LHC, elle donnerait une vitesse de plus de cent fois c.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 320 : 380), f = k.canvas(phone ? 360 : 260);
    var auto = true, kind = "p", phi = 0, flash = 0, lastPass = 0, tCyc = 0;
    var pS = k.seg("Particule", [["p", "Proton"], ["e", "Électron"]], "p", function(v){ kind = v; tS.el.min = AC_P[v].lo; tS.el.max = AC_P[v].hi; tS.set(wclamp(tS.value, AC_P[v].lo, AC_P[v].hi)); if (auto) tCyc = 0; });
    var tS = k.slider("Énergie cinétique T = 10^x eV : exposant x", 4, 13, 0.05, 9, "", function(){ auto = false; });
    var nT = k.toggle("Fantôme « Newton » (v calculée avec ½mv²)", false);
    k.button("Relancer l'accélération", function(){ auto = true; tCyc = 0; }, true);
    var ro = k.readouts(["Énergie cinétique T", "Énergie totale E = mc² + T", "Impulsion p", "Vitesse v/c", "Facteur γ = E/mc²", "½mv² donnerait v/c ="]);
    var nt = k.note("", "ok");
    var v = new W3(); v.a = 0.5; v.b = 0.62; v.f = 20; v.set();
    worbit(c, v, k, [0.2, 1.25]);
    var NS = 32, RR = 3.0;
    var lp = k.loop(function(dt, t){
      var P = AC_P[kind];
      /* cycle : une décade toutes les 3 s, pause de 2 s au sommet puis on recommence */
      if (auto){ tCyc += dt; var span = P.hi - P.lo, dur = span * 3; var x = tCyc < dur ? P.lo + tCyc / 3 : P.hi; if (tCyc > dur + 2.5) tCyc = 0; tS.set(Math.round(x * 100) / 100); }
      var K = acKin(P.m, Math.pow(10, tS.value));
      var w = TAU / 2.4;   /* 1 tour en 2,4 s quand v = c (ralenti) */
      var old = phi; phi += K.b * w * dt; phiN += Math.min(K.bN, 60) * w * dt;
      if (Math.floor(phi / TAU) !== Math.floor(old / TAU)) flash = 1;
      flash = Math.max(0, flash - dt * 2.5);
      if (!v.user){ v.a = 0.5 + t * 0.05; v.set(); }
      k.redraw();
    });
    var phiN = 0;
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, P = AC_P[kind], T = Math.pow(10, tS.value), K = acKin(P.m, T), dom = acDom(T, P.m), i;
      wlab(ctx, W, H, "#25324a", "#0c111c");
      v.sc = Math.min(W / 8.2, H / (phone ? 5.4 : 5.0)); v.cx = W * (phone ? 0.5 : 0.47); v.cy = H * 0.55; v.clear();
      /* dalle du tunnel */
      v.box(-4.2, -0.62, -4.2, 4.2, -0.5, 4.2, "#4b5263");
      v.render(ctx); v.clear();   /* la dalle d'abord : elle est sous tout le reste */
      /* anneau : tube à vide, aimants dipolaires (bleus), quadripôles (rouges), cavité accélératrice (cuivre) à l'angle 0 */
      for (i = 0; i < NS; i++){
        var a0 = (i + 0.06) / NS * TAU, a1 = (i + 0.94) / NS * TAU, am = (i + 0.5) / NS * TAU;
        var p0 = [RR * Math.cos(a0), 0, RR * Math.sin(a0)], p1 = [RR * Math.cos(a1), 0, RR * Math.sin(a1)];
        if (i === 0 || i === NS - 1) continue;
        if (i % 4 === 2) v.cyl(p0, p1, 0.2, 10, "#c83a32");
        else {
          var cs = Math.cos(am), sn = Math.sin(am), hw = RR * Math.sin(PI / NS) * 0.9;
          /* dipôle : boîte orientée le long de l'anneau */
          var cen = [RR * cs, 0, RR * sn], tx = [-sn, 0, cs], nx = [cs, 0, sn];
          var Q = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(function(q){
            return [cen[0] + tx[0] * q[0] * hw + nx[0] * q[2] * 0.28, q[1] * 0.26, cen[2] + tx[2] * q[0] * hw + nx[2] * q[2] * 0.28]; });
          [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function(fc){ v.face(fc.map(function(j){ return Q[j]; }), "#2f6fd6", {c:cen, cull:true}); });
        }
        /* pied */
        v.box(RR * Math.cos(am) - 0.08, -0.5, RR * Math.sin(am) - 0.08, RR * Math.cos(am) + 0.08, -0.26, RR * Math.sin(am) + 0.08, "#6b7486");
      }
      /* cavité RF (à l'angle 0) */
      var ca0 = -1 / NS * TAU * 0.94, ca1 = 1 / NS * TAU * 0.94;
      v.cyl([RR * Math.cos(ca0), 0, RR * Math.sin(ca0)], [RR * Math.cos(ca1), 0, RR * Math.sin(ca1)], 0.36, 16, flash > 0.05 ? wshade("#d08a4a", flash * 0.6) : "#b8743a", {cap0:"#8a5428", cap1:"#8a5428"});
      /* paquet : traînée lumineuse le long de l'anneau */
      var L = Math.min(0.9, 0.12 + 0.8 * K.b);
      for (i = 0; i < 10; i++){
        (function(j){
          var a = phi - j * L / 10 / RR * 2.2, x = RR * Math.cos(a), zz = RR * Math.sin(a);
          v.sprite(x, 0, zz, function(g, q){ wglow(g, q.x, q.y, (24 - j) * q.s, P.col, 0.85 * (1 - j / 10)); if (!j){ wglow(g, q.x, q.y, 9 * q.s, "#ffffff", 0.9); wball(g, q.x, q.y, 6 * q.s, P.col); } }, 0.4);
        })(i);
      }
      if (nT.value){
        var aN = phiN, gx = RR * Math.cos(aN), gz = RR * Math.sin(aN);
        v.sprite(gx, 0.45, gz, function(g, q){ g.save(); g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 2; g.beginPath(); g.arc(q.x, q.y, 7 * q.s, 0, TAU); g.stroke(); wglow(g, q.x, q.y, 14, "#ffffff", 0.5); g.restore(); }, 0.5);
      }
      v.render(ctx);
      /* éclair de la cavité */
      var cp = v.p(RR, 0.5, 0), cq = v.p(RR, -0.5, 0);
      if (flash > 0.05) wglow(ctx, cp.x, cp.y, 40 * flash, "#ffd27a", 0.8 * flash);
      wtag(S, c, "cavité accélératrice", Math.min(cq.x, W - (phone ? 70 : 110)), Math.min(cq.y + 16, H - 34), {size:10.5, color:"#ffd9a8"});
      if (nT.value) wtag(S, c, "○ fantôme Newton : v = " + wN(K.bN, K.bN < 1 ? 3 : K.bN < 10 ? 1 : 0) + " c" + (K.bN > 1 ? " !" : ""), 8, 68, {size:11, align:"left", color:"#fff", border:"rgba(255,255,255,.55)"});
      /* compteur de vitesse (v/c) */
      var gr = phone ? 34 : 44, gxc = W - gr - 14, gyc = gr + 20;
      ctx.save(); var gg = ctx.createRadialGradient(gxc - gr * 0.3, gyc - gr * 0.3, 2, gxc, gyc, gr * 1.1); gg.addColorStop(0, "#fbfcfe"); gg.addColorStop(1, "#c4ccd8");
      ctx.fillStyle = "#1a2232"; ctx.beginPath(); ctx.arc(gxc, gyc, gr + 5, 0, TAU); ctx.fill(); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gxc, gyc, gr, 0, TAU); ctx.fill();
      var A0 = PI * 0.8, A1 = PI * 2.2;
      ctx.lineWidth = 4; ctx.strokeStyle = "#d9483b"; ctx.beginPath(); ctx.arc(gxc, gyc, gr * 0.82, A1 - 0.06, A1 + 0.02); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = "#5f6b7a";
      for (i = 0; i <= 10; i++){ var aa = A0 + (A1 - A0) * i / 10; ctx.beginPath(); ctx.moveTo(gxc + Math.cos(aa) * gr * 0.68, gyc + Math.sin(aa) * gr * 0.68); ctx.lineTo(gxc + Math.cos(aa) * gr * (i % 5 ? 0.78 : 0.86), gyc + Math.sin(aa) * gr * (i % 5 ? 0.78 : 0.86)); ctx.stroke(); }
      var an = A0 + (A1 - A0) * K.b;
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(gxc, gyc); ctx.lineTo(gxc + Math.cos(an) * gr * 0.82, gyc + Math.sin(an) * gr * 0.82); ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(gxc, gyc, 3, 0, TAU); ctx.fill(); ctx.restore();
      wT(S, c, "c", gxc + Math.cos(A1) * gr * 0.5, gyc + Math.sin(A1) * gr * 0.5 - 1, {size:wfz(c, 11), color:"#c0321d", weight:800});
      wT(S, c, "0", gxc + Math.cos(A0) * gr * 0.5, gyc + Math.sin(A0) * gr * 0.5 - 1, {size:wfz(c, 10.5), color:"#5f6b7a"});
      wtag(S, c, "v = " + (K.b < 0.9999 ? wN(K.b, 4) : "0,9999…") + " c", gxc, gyc + gr + 18, {size:11, color:"#fff"});
      /* étiquettes */
      wtag(S, c, P.nom + " · T = " + acE(T), 8, 16, {size:12.5, align:"left", color:"#fff"});
      wtag(S, c, AC_DOM[dom][0], 8, 42, {size:11, align:"left", color:"#fff", bg:wa(AC_DOM[dom][1], 0.9)});
      wT(S, c, "ralenti : 1 tour en 2,4 s à v = c · glisse pour tourner", W / 2, H - 12, {size:wfz(c, 10.5), color:"rgba(215,225,240,.75)", weight:600});

      /* ---- graphe E(pc) et barre d'énergie ---- */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f6f8fb"; g.fillRect(0, 0, FW, FH);
      var p = K.pc / P.m, e = K.E / P.m;
      var X1 = Math.max(2, p * 1.25), st = wstep(X1, 4); X1 = Math.ceil(X1 / st) * st; var Y1 = X1 + 1;
      var gx0 = 46, gy0 = 24, gw = phone ? FW - gx0 - 14 : FW * 0.56 - gx0, gh = (phone ? FH * 0.6 : FH) - gy0 - 34;
      function GX(x){ return gx0 + x / X1 * gw; } function GY(y){ return gy0 + gh - y / Y1 * gh; }
      wT(S, f, "E² = (pc)² + (mc²)²", gx0, 11, {size:wfz(f, 12), color:"#13233a", align:"left"});
      g.save(); g.fillStyle = "#fff"; g.fillRect(gx0, gy0, gw, gh); g.strokeStyle = "#e3e7ed"; g.lineWidth = 1;
      var sy = wstep(Y1, 4), tfz = wfz(f, 10);
      /* graduation : notation scientifique dès 10⁴, pour rester lisible sur téléphone */
      function tk(x, dd){ return x >= 1e4 ? wsci(x, 1).replace(",0·", "·") : wN(x, dd); }
      for (i = 0; i <= X1 + 1e-9; i += st){ g.beginPath(); g.moveTo(GX(i) + 0.5, gy0); g.lineTo(GX(i) + 0.5, gy0 + gh); g.stroke(); var tl = tk(i, st < 1 ? 1 : 0), tw = wmeas(g, tl, tfz, 600); wT(S, f, tl, Math.min(GX(i), FW - tw / 2 - 3), gy0 + gh + 10, {size:tfz, color:"#5f6b7a", weight:600}); }
      for (i = 0; i <= Y1 + 1e-9; i += sy){ g.beginPath(); g.moveTo(gx0, GY(i) + 0.5); g.lineTo(gx0 + gw, GY(i) + 0.5); g.stroke(); wT(S, f, tk(i, sy < 1 ? 1 : 0), gx0 - 5, GY(i), {size:tfz, color:"#5f6b7a", align:"right", weight:600}); }
      g.beginPath(); g.rect(gx0, gy0, gw, gh); g.clip();
      /* photon : E = pc */
      g.setLineDash([5, 4]); g.strokeStyle = "#e0a020"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(GX(0), GY(0)); g.lineTo(GX(X1), GY(X1)); g.stroke(); g.setLineDash([]);
      /* hyperbole, colorée par domaine (T/mc² = E/mc² − 1) */
      var N = 300, prev = null;
      for (i = 0; i <= N; i++){
        var pp = X1 * i / N, ee = Math.sqrt(1 + pp * pp), d = (ee - 1) < 0.1 ? 0 : (ee - 1) <= 10 ? 1 : 2, pt = [GX(pp), GY(ee)];
        if (prev){ g.strokeStyle = AC_DOM[d][1]; g.lineWidth = 3; g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(pt[0], pt[1]); g.stroke(); }
        prev = pt;
      }
      /* E = mc² au repos */
      g.setLineDash([2, 3]); g.strokeStyle = "#8a95a3"; g.lineWidth = 1; g.beginPath(); g.moveTo(gx0, GY(1)); g.lineTo(gx0 + gw, GY(1)); g.stroke(); g.setLineDash([]);
      g.restore();
      S.draw.dot(f, GX(p), GY(e), 6, P.col);
      g.strokeStyle = "#a3adba"; g.strokeRect(gx0 + 0.5, gy0 + 0.5, gw, gh);
      wT(S, f, "E/mc²", gx0 + 4, gy0 + 9, {size:wfz(f, 10.5), color:"#13233a", align:"left", halo:true});
      wT(S, f, "pc/mc²", gx0 + gw, gy0 + gh + 24, {size:wfz(f, 10.5), color:"#5f6b7a", align:"right"});
      wT(S, f, "- - photon : E = pc", gx0 + gw - 6, gy0 + gh - 12, {size:wfz(f, 10.5), color:"#b07a10", align:"right", halo:true});
      /* barre d'énergie : part de mc² et part de T dans E */
      var bx, by, bw, bh;
      if (phone){ bx = 14; by = gy0 + gh + 52; bw = FW - 28; bh = 22; }
      else { bx = FW * 0.56 + 40; by = 34; bw = FW - bx - 16; bh = 26; }
      wT(S, f, "E = mc² + T", bx, by - 12, {size:wfz(f, 12), color:"#13233a", align:"left"});
      var fm = P.m / K.E;
      g.save(); wrr(g, bx, by, bw, bh, 6); g.clip();
      g.fillStyle = "#7d8aa0"; g.fillRect(bx, by, bw * fm, bh);
      var gT = g.createLinearGradient(bx, 0, bx + bw, 0); gT.addColorStop(0, wshade(P.col, 0.2)); gT.addColorStop(1, P.col); g.fillStyle = gT; g.fillRect(bx + bw * fm, by, bw * (1 - fm), bh);
      g.restore();
      var fz = wfz(f, 10.5);
      wT(S, f, "mc² : " + wN(fm * 100, fm < 0.01 ? 3 : 1) + " %", bx, by + bh + 12, {size:fz, color:"#5f6b7a", align:"left"});
      wT(S, f, "T : " + wN((1 - fm) * 100, 1 - fm < 0.01 ? 3 : 1) + " %", bx + bw, by + bh + 12, {size:fz, color:wshade(P.col, -0.35), align:"right"});
      /* domaines */
      var dy = by + bh + 36;
      AC_DOM.forEach(function(D, j){
        var yy = phone ? dy : dy + j * 22, xx = phone ? bx + j * bw / 3 : bx;
        g.fillStyle = D[1]; wrr(g, xx, yy - 6, 12, 12, 3); g.fill();
        if (j === dom){ g.strokeStyle = "#13233a"; g.lineWidth = 2; wrr(g, xx - 2, yy - 8, 16, 16, 4); g.stroke(); }
        wT(S, f, D[0], xx + 17, yy, {size:fz, color:j === dom ? "#13233a" : "#7b8694", align:"left", weight:j === dom ? 800 : 600});
        if (!phone) wT(S, f, ["T < 0,1 mc²", "0,1 mc² ≤ T ≤ 10 mc²", "T > 10 mc²"][j], bx + bw, yy, {size:fz, color:"#7b8694", align:"right", weight:600});
      });

      /* ---- afficheurs ---- */
      ro.set(0, acE(T));
      ro.set(1, acE(K.E));
      ro.set(2, acE(K.pc) + "/c");
      ro.set(3, acBeta(K.b, K.g));
      ro.set(4, K.g < 1.001 ? wN(K.g, 6) : K.g < 100 ? wN(K.g, 3) : wsci(K.g, 3, true));
      ro.set(5, wN(K.bN, K.bN < 1 ? 4 : K.bN < 10 ? 2 : 0) + (K.bN > 1 ? " : impossible" : ""));
      var lap = K.b * CL / AC_C;
      nt.set("mc² = " + acE(P.m) + (P.nom === "électron" ? " pour l'" : " pour le ") + P.nom + ". Dans un anneau de 26,7 km (le LHC), ce paquet ferait " + (lap >= 1000 ? wN(Math.round(lap), 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : wN(lap, 1)) + " tours par seconde ; au-delà de T ≈ 10 mc², il en ajoute à peine, alors que E continue de monter.", dom === 0 ? "ok" : "warn");
    });
  }
});

/* =====================================================================
   4. Le train relativiste : horloges et transformation de Lorentz (pq01)
   ===================================================================== */
var LZ_CUS = CL * 1e-6;          /* c en m/µs (299,79…) */
var LZ_L0 = 400, LZ_X0 = -150, LZ_X1 = 1050, LZ_CT0 = -150, LZ_CT1 = 650;
var LZ_PLAT = [0, 200, 400, 600, 800, 1000], LZ_TR = [0, 200, 400];
function lzG(b){ return 1 / Math.sqrt(1 - b * b); }
/* coordonnées dans le train (origines communes : arrière du train en x = 0 à t = 0) */
function lzPrime(b, x, ct){ var g = lzG(b); return [g * (x - b * ct), g * (ct - b * x)]; }

/* <v8 pq-lorentz-horloges> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la gare, le train contracté et ses horloges ; dessous, le diagramme d'espace-temps du même instant */
var Q = D.Q, H = 620, BLEU = "#1a5fa8", VERT = "#0f7a5c", ROUGE = "#c8372d", N = D.nz;
SFA.sim({
  id:"pq-lorentz-horloges", ch:"pq01", tag:"Relativité restreinte",
  titre:"Le train relativiste : horloges et transformation de Lorentz",
  resume:"Un train de 400 m file devant un quai à 60 % de la vitesse de la lumière : vu du quai, il mesure 320 m et son horloge de tête retarde sur celle de queue.",
  but:"Règle β = v/c et lis sur la règle au sol la longueur du train. Glisse la maquette pour la tourner. Déplace la balise rouge, ou le point E du diagramme, pour choisir un événement : ses coordonnées dans les deux référentiels s'affichent dans les cases. La ligne verte du diagramme fait défiler le temps.",
  aRetenir:"x′ = γ(x − βct) et ct′ = γ(ct − βx), avec γ = 1/√(1 − β²) : durées dilatées, longueurs contractées, simultanéité relative.",
  piege:"Deux événements simultanés pour le quai, mais à deux endroits différents de la voie, ne le sont pas pour le train : vue du quai, l'horloge de tête du train retarde sur celle de queue.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, vu = "E", G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var bS = k.slider("Vitesse du train β = v/c", 0, 0.95, 0.01, 0.6, "", function(){ stop(); vu = "E"; }), spS = k.seg("Défilement", [["0.5", "Lent"], ["1", "Normal"], ["0", "Pause"]], "1", function(){ stop(); vu = "ct"; });
    k.button("Événement au centre du quai", function(){ stop(); vu = "E"; ev = {x:500, ct:300}; });
    var demo = D.demo(k, function(){ ev = {x:600, ct:450}; spS.set("1"); orb.remet(); drive(0); }), ro = k.readouts(["Facteur γ", "Longueur du train vue du quai (400 m au repos)", "Événement (quai) : x ; t", "Événement (train) : x′ ; t′", "1 µs du train dure, pour le quai", "Retard de l'horloge de tête"]), nt = D.note(k), ct = -150, b = 0.6, ev = {x:600, ct:450};
    function stop(){ if (demo.on) bS.set(Math.round(bS.value * 100) / 100); demo.stop(); b = bS.value; }
    function lin(t, L){ var i; for (i = 1; i < L.length; i++) if (t <= L[i][0]) return D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return L[L.length - 1][1]; }
    var C125 = 1.25 * LZ_CUS;
    /* scénario : 1 question, 2 longueur, 3 à 90 %, 4 diagramme, 5 tête en retard, 6 et 7 dilatation des durées */
    var CO = [0, 10.6, 15, 19, TF];
    function drive(t){ ct = t < 10.6 ? lin(t, [[0, -150], [10.6, 610]]) : t < 15 ? lin(t, [[10.6, -150], [15, 480]]) : t < 19 ? lin(t, [[15, -150], [19, 520]]) : lin(t, [[19, -150], [22.4, C125]]); b = t < 10.6 ? 0.6 + 0.3 * D.ease(D.u(t, 6.6, 8.6)) : t < 15 ? 0.3 + 0.6 * D.ease(D.u(t, 11.4, 14)) : 0.6; bS.set(b); }
    function fondu(t){ var m = 1; CO.forEach(function(z){ if (z > 0) m = Math.min(m, D.u(Math.abs(t - z), 0, 0.3)); }); return m; }
    var TI = [[0, "Un train lancé est-il plus court ?"],
      [3.2, [["Vu du quai : ", 0], ["320 m", BLEU]], ["il est contracté : 400 m ÷ 1,25"]],
      [6.4, [["À 90 % de la lumière : ", 0], ["?", BLEU]]],
      [8.6, [["À 90 % de la lumière : ", 0], ["174 m", BLEU]]],
      [10.6, "Plus vite, ses axes se referment", ["sur la ligne de la lumière"]],
      [15, [["La tête retarde de ", 0], ["0,80 µs", BLEU]], ["vue du quai, sur l'horloge de queue"]],
      [19, "Suis l'horloge de queue"],
      [22.6, [["1 µs", BLEU], [" du train = ", 0], ["1,25 µs", VERT], [" du quai", 0]], ["vue du quai, elle bat plus lentement"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.dg ? G.A : null, best = null, bas = p.y > G.yc; if (!G.lp) return; if (Math.hypot(p.x - G.lp[0], p.y - G.lp[1]) < 26) best = "lampe"; else if (!A) best = null; else if (bas && Math.hypot(p.x - A.X(ev.x), p.y - A.Y(ev.ct)) < 24) best = "E"; else if (bas && p.x > A.L - 10 && p.x < A.R + 60 && Math.abs(p.y - A.Y(ct)) < 16) best = "ct"; else if (bas && p.x > A.L && p.x < A.R && p.y > A.T && p.y < A.B) best = "pose";
      if (orb.geste(type, p, bas || best)) return; if (type === "move"){ c.cv.style.cursor = best === "ct" ? "ns-resize" : best === "pose" ? "crosshair" : best ? "grab" : bas ? "default" : "grab"; return; }
      if (type === "down" && best){ stop(); drag = best === "pose" ? "E" : best; vu = drag === "ct" ? "ct" : "E"; }
      if (drag && (type === "down" || type === "drag")){ if (drag === "lampe") ev.x = D.clamp(Math.round((450 + 400 * G.Y.inv(p.x, p.y, 0.25)[0]) / 10) * 10, LZ_X0, LZ_X1); else if (drag === "E") ev = {x:D.clamp(Math.round(A.ix(p.x) / 10) * 10, LZ_X0, LZ_X1), ct:D.clamp(Math.round(A.iy(p.y) / 10) * 10, LZ_CT0, LZ_CT1)}; else ct = D.clamp(A.iy(p.y), LZ_CT0, LZ_CT1); } if (type === "up") drag = null; render(); });
    function xa(x){ return (x - 450) / 400; }
    /* solide convexe étiré en largeur : profil [[a, c], …] dans le sens horaire vu de l'élève, de b0 à b1 ; seules les faces tournées vers l'œil sont peintes */
    function etire(x, Y, P, b0, b1, col, face){ var i, n = P.length, ce = Y.vz / Y.rx, se = Y.ry / Y.rx; for (i = 0; i < n; i++){ var p = P[i], q = P[(i + 1) % n], na = -(q[1] - p[1]), nc = q[0] - p[0], l = Math.hypot(na, nc) || 1; na /= l; nc /= l; if (Y.prof(na, 0) / Y.rx * ce + nc * se > 0.001) Y.poly(x, [[p[0], b0, p[1]], [q[0], b0, q[1]], [q[0], b1, q[1]], [p[0], b1, p[1]]], D.shade(col, D.clamp(0.16 * nc - 0.24 * Math.max(0, na) - 0.02 * Math.max(0, -na), -0.3, 0.3))); } Y.poly(x, P.map(function(p){ return [p[0], b1, p[1]]; }), face); }
    /* cadran debout, face au quai ; un tour = 1 µs */
    function cadran(x, Y, a, bb, z, r, t, bord, dk){ var fi = (Math.PI / 4 + (Y.orb ? Y.orb.a : 0)) * 0.62; Y.plan(x, [a, bb, z], [Math.cos(fi), -Math.sin(fi), 0], [0, 0, -1], function(g){ g.fillStyle = D.shade(bord, -0.35); g.beginPath(); g.arc(-0.012, 0.004, r, 0, 6.2832); g.fill(); g.fillStyle = bord; g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.fill(); g.fillStyle = dk ? "#dfe9f6" : "#ffffff"; g.beginPath(); g.arc(0, 0, r * 0.80, 0, 6.2832); g.fill(); g.fillStyle = "rgba(26,95,168,.20)"; var an = t * 2 * Math.PI, f = ((t % 1) + 1) % 1; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 0.72, -Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI); g.closePath(); g.fill(); g.strokeStyle = "#5f6b7a"; g.lineWidth = r * 0.07; for (var i = 0; i < 4; i++){ var w = i * Math.PI / 2; g.beginPath(); g.moveTo(Math.cos(w) * r * 0.62, Math.sin(w) * r * 0.62); g.lineTo(Math.cos(w) * r * 0.76, Math.sin(w) * r * 0.76); g.stroke(); } g.strokeStyle = "#13233a"; g.lineWidth = r * 0.17; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(an) * r * 0.64, -Math.cos(an) * r * 0.64); g.stroke(); }); }
    function ecrit(x, Y, t, a, bb, s, col){ Y.plan(x, [a, bb, 0.002], [s / 40, 0, 0], [0, s / 40, 0], function(g){ g.font = "800 40px Mulish, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(t, 0, 0); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), i; if (!on) b = bS.value; var g = lzG(b), L = LZ_L0 / g, tq = ct / LZ_CUS, ret = b * LZ_L0 / LZ_CUS, xr = b * ct, xf = xr + L, Pp = lzPrime(b, ev.x, ev.ct), al = D.u(ct, LZ_CT0, LZ_CT0 + 30) * (1 - D.u(ct, LZ_CT1 - 20, LZ_CT1)); if (!on && +spS.value === 0) al = 1; var sc = !on ? 0 : t < 10.6 ? 1 : t < 15 ? 4 : t < 19 ? 5 : 6, fo = on ? fondu(t) : 1; al *= on && sc === 6 && t > 22 ? 1 : fo;
      function C(j, n){ return dk ? n : j; } function mu(z){ return D.fx(z, 2) + " µs"; }
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, b < 0.005 ? "Train à l'arrêt : 400 m" : [["À " + N(b * 100, 0) + " % de c : ", 0], [N(L, 0) + " m", BLEU], [" au lieu de 400", 0]], b < 0.005 ? "toutes les horloges marquent la même heure" : ["γ = " + D.fx(g, 2) + " ; l'horloge de tête retarde de " + D.fx(ret, 2) + " µs", "γ = " + D.fx(g, 2) + " ; tête en retard de " + D.fx(ret, 2) + " µs"]);
      /* cadrage suivant la vue */
      var yc = G.yc = on ? 404 + 42 * (1 - D.ease(D.u(t, 10.3, 10.9)) * (1 - D.ease(D.u(t, 14.7, 15.3)))) : 404, Y1 = Q.vue(1, 0, 0, dk, orb), bx = [1e9, 1e9, -1e9, -1e9], a0 = -1.52, a1 = 1.52, b0 = -0.54, b1 = 0.56; [[a0, b0, 0.52], [a0, b1, 0], [a1, -0.19, 0.63], [a0, b1, -0.14], [a1, b0, -0.14], [a1, b1, -0.14]].forEach(function(p){ var q = Y1.I(p[0], p[1], p[2]); bx = [Math.min(bx[0], q[0]), Math.min(bx[1], q[1]), Math.max(bx[2], q[0]), Math.max(bx[3], q[1])]; });
      var ht = 90, hb = yc - 16, SS = Math.min((W - 28) / (bx[2] - bx[0]), (hb - ht) / (bx[3] - bx[1]), 128), Y = G.Y = Q.vue(SS, W / 2 - SS * (bx[0] + bx[2]) / 2, (ht + hb) / 2 - SS * (bx[1] + bx[3]) / 2, dk, orb), I = Y.I;
      var aq = xa(800);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "g" + SS.toFixed(2), function(x){ Y.socle(x, a0, a1, b0, b1, {sol:"herbe", ep:0.14, pas:0.19});
          /* voie : ballast, traverses, rails */
          Y.poly(x, [[a0, -0.10, 0], [a1, -0.10, 0], [a1, 0.27, 0], [a0, 0.27, 0]], C("#b9b2a6", "#3b4252")); for (i = 0; i < 51; i++) Y.boite(x, a0 + 0.01 + i * 0.06, -0.06, 0, 0.026, 0.29, 0.012, C("#8a6b4c", "#4b3d30")); [0.0, 0.17].forEach(function(r){ Y.boite(x, a0, r - 0.01, 0.012, a1 - a0, 0.02, 0.022, C("#8796a8", "#8fa5c4")); });
          /* règle au sol, en mètres */
          Y.poly(x, [[a0, 0.31, 0], [a1, 0.31, 0], [a1, 0.40, 0], [a0, 0.40, 0]], C("#ffffff", "#9fb4d0")); for (i = -1; i <= 10; i++) Y.poly(x, [[xa(i * 100) - 0.005, 0.355 + (i % 2 ? 0.02 : 0), 0], [xa(i * 100) + 0.005, 0.355 + (i % 2 ? 0.02 : 0), 0], [xa(i * 100) + 0.005, 0.40, 0], [xa(i * 100) - 0.005, 0.40, 0]], "#13233a"); for (i = 0; i <= 5; i++) ecrit(x, Y, i === 5 ? "1000 m" : String(i * 200), xa(i * 200) - (i === 5 ? 0.04 : 0), 0.475, 0.115, C("#1f4a2c", "#dfe9f6"));
          /* quai, gare et auvent */
          Y.boite(x, a0, b0, 0, a1 - a0, 0.40, 0.08, C("#dcd3c4", "#4a566c")); Y.poly(x, [[a0, -0.175, 0.081], [a1, -0.175, 0.081], [a1, -0.155, 0.081], [a0, -0.155, 0.081]], C("#f0b92e", "#c98a30")); for (i = 1; i < 16; i++) D.line(x, [I(a0 + i * 0.19, b0, 0.081), I(a0 + i * 0.19, -0.18, 0.081)], C("rgba(120,105,80,.22)", "rgba(0,0,0,.2)"), 1);
          Y.trie(x, [[-1.3, -0.4, function(){ Y.boite(x, -1.48, -0.52, 0.08, 0.42, 0.20, 0.30, C("#e9b98a", "#6b4a33")); Y.boite(x, -1.50, -0.54, 0.38, 0.46, 0.24, 0.035, C("#c8553a", "#7a3324")); for (var n = 0; n < 4; n++) Y.poly(x, [[-1.45 + n * 0.098, -0.32, 0.17], [-1.39 + n * 0.098, -0.32, 0.17], [-1.39 + n * 0.098, -0.32, 0.30], [-1.45 + n * 0.098, -0.32, 0.30]], C("#6fa6d2", "#ffd75e")); }],
            [0.2, -0.4, function(){ for (var n = 0; n < 5; n++) Y.boite(x, -0.72 + n * 0.46, -0.42, 0.08, 0.025, 0.025, 0.32, C("#5f7088", "#8fa5c4")); Y.boite(x, -0.84, -0.53, 0.40, 2.08, 0.22, 0.03, C("#8fb0d6", "#3a5580")); for (n = 0; n < 3; n++) Y.boite(x, -0.60 + n * 0.72, -0.40, 0.08, 0.22, 0.07, 0.05, C("#a9794c", "#4b3826")); }]]); });
        /* longueur du train, reportée sur la règle */
        ctx.save(); ctx.globalAlpha *= al; Y.poly(ctx, [[xa(xf), 0.312, 0.002], [xa(Math.min(xr + LZ_L0, LZ_X1)), 0.312, 0.002], [xa(Math.min(xr + LZ_L0, LZ_X1)), 0.35, 0.002], [xa(xf), 0.35, 0.002]], C("#a9c8ea", "#3f6a9c")); Y.poly(ctx, [[xa(xr), 0.312, 0.002], [xa(xf), 0.312, 0.002], [xa(xf), 0.35, 0.002], [xa(xr), 0.35, 0.002]], BLEU); [xr, xf].forEach(function(z){ D.line(ctx, [I(xa(z), 0.19, 0.01), I(xa(z), 0.35, 0.002)], BLEU, 1.6, [4, 3]); }); ctx.restore();
        /* une seule horloge du quai */
        Y.ombre(ctx, aq, -0.20, 0.05, 0.2); Y.tige(ctx, [aq, -0.20, 0.08], [aq, -0.20, 0.50], 0.026, C("#4c6180", "#8fa5c4")); cadran(ctx, Y, aq, -0.19, 0.60, 0.125, tq, VERT, dk);
        /* le train : tout est comprimé dans le sens du mouvement */
        ctx.save(); ctx.globalAlpha *= al; var ta = xa(xr), tl = L / 400, hg = 0.36, z0 = 0.055, nl = 0.19 / g, bm = -0.035, bM = 0.215, blanc = C("#eef3f8", "#a9bad0"); Y.poly(ctx, [[ta, -0.03, 0.036], [ta + tl, -0.03, 0.036], [ta + tl + 0.03, 0.24, 0.036], [ta + 0.03, 0.24, 0.036]], "#0b1830", 0.28); for (i = 0; i < 9; i++) Y.boite(ctx, ta + tl * (0.06 + i * 0.105), bm + 0.01, 0.034, 0.05 / g, bM - bm - 0.02, 0.03, "#2b3342");
        etire(ctx, Y, [[ta, z0], [ta, z0 + 0.05], [ta + nl * 0.45, hg * 0.80], [ta + nl, hg], [ta + tl - nl, hg], [ta + tl - nl * 0.45, hg * 0.80], [ta + tl, z0 + 0.05], [ta + tl, z0]], bm, bM, blanc, D.shade(blanc, -0.07));
        function cote(u0, u1, c0, c1, col, o){ Y.poly(ctx, [[ta + tl * u0, bM + 0.001, c0], [ta + tl * u1, bM + 0.001, c0], [ta + tl * u1, bM + 0.001, c1], [ta + tl * u0, bM + 0.001, c1]], col, o); } cote(0, 1, z0, z0 + 0.045, C("#1a5fa8", "#2f6fae")); cote(0.005, 0.995, z0 + 0.052, z0 + 0.064, "#e0452f"); for (i = 0; i < 8; i++){ var u0 = 0.145 + i * 0.091; for (var j = 0; j < 2; j++) cote(u0 + j * 0.039, u0 + j * 0.039 + 0.028, 0.205, 0.285, C("#274a6e", "#ffd75e")); if (i) cote(u0 - 0.014, u0 - 0.009, z0 + 0.07, hg - 0.004, C("#b4c1d1", "#7388a6")); }
        Y.poly(ctx, [[ta + tl - nl * 0.47, bm + 0.03, hg * 0.795], [ta + tl - nl * 0.47, bM - 0.03, hg * 0.795], [ta + tl - nl * 0.86, bM - 0.035, hg * 0.962], [ta + tl - nl * 0.86, bm + 0.035, hg * 0.962]], C("#274a6e", "#ffd75e")); D.disc(ctx, I(ta + tl, 0.14, z0 + 0.055)[0], I(ta + tl, 0.14, z0 + 0.055)[1], SS * 0.016, "#ffe27a"); D.disc(ctx, I(ta + tl, 0.02, z0 + 0.055)[0], I(ta + tl, 0.02, z0 + 0.055)[1], SS * 0.016, "#ffe27a");
        /* horloges du train, sur le toit : t′ = γ(t − βx/c) */
        var rh = D.clamp((tl - 2 * nl) * 0.52, 0.07, 0.125); G.h = [0, 400].map(function(xp){ var x = xr + xp / g, a = xa(x) + (xp ? xp === 400 ? -nl : 0 : nl), tp = g * (ct - b * (xr + xp / g)) / LZ_CUS; Y.tige(ctx, [a, 0.09, hg], [a, 0.09, hg + 0.06], 0.024, "#5f7088"); cadran(ctx, Y, a, 0.095, hg + 0.04 + rh, rh, tp, "#2f7fd1", dk); return [I(a, 0.095, hg + 0.045 + 2 * rh), tp]; }); ctx.restore();
        /* balise de l'événement E */
        var ae = xa(ev.x), dE = Math.abs(ct - ev.ct), fl = !on && dE < 45 ? 1 - dE / 45 : 0; Y.ombre(ctx, ae, 0.43, 0.05, 0.25); Y.cyl(ctx, ae, 0.43, 0, 0.035, 0.03, "#5f7088"); Y.tige(ctx, [ae, 0.43, 0.03], [ae, 0.43, 0.2], 0.022, C("#4c6180", "#8fa5c4")); G.lp = I(ae, 0.43, 0.25); if (fl > 0){ ctx.save(); ctx.globalAlpha = fl; var rf = SS * (0.16 + 0.34 * (1 - fl)); ctx.fillStyle = D.rad(ctx, G.lp[0], G.lp[1], 0, rf, [[0, "rgba(255,246,190,.95)"], [0.4, "rgba(255,206,80,.6)"], [1, "rgba(255,190,60,0)"]]); ctx.beginPath(); ctx.arc(G.lp[0], G.lp[1], rf, 0, 6.2832); ctx.fill(); ctx.restore(); } Y.bille(ctx, ae, 0.43, 0.25, 0.055, fl > 0.05 ? "#ffcf3f" : ROUGE); if (!on) D.appel(ctx, G.lp[0], G.lp[1], SS * 0.075, ROUGE, T0);
      });
      /* étiquettes : les noms pendant la démo, avec les heures ensuite */
      var ft = mob ? 13.5 : 15, lg = on ? (mob ? 62 : 70) : mob ? 112 : 126, dxe = on ? 24 : mob ? 46 : 62, q0 = G.h[0], q2 = G.h[1], pq = I(aq, -0.19, 0.725), hy = mob ? 34 : 38, qx = Math.min(W - lg / 2 - 10, pq[0] + 14), qy = Math.max(100, pq[1] - (mob ? 32 : 36)), hx = Math.min(q2[0][0] + dxe, pq[0] - lg / 2 - 4), ty = Math.max(100, q2[0][1] - hy), kx = Math.max(lg / 2 + 10, Math.min(q0[0][0] - dxe, hx - 20)), ky = Math.max(98, q0[0][1] - hy); if (!on || sc === 5){ if (hx - kx < lg && Math.abs(ty - ky) < 31){ ky = ty - 31; if (ky < 96){ ky = 96; ty = 127; } } } if (al > 0.5 && !on && qx - hx < lg && Math.abs(ty - qy) < 31) qy = Math.max(96, ty - 31);
      function nom(n, v){ return on ? n : n + " " + mu(v); }
      if (al > 0.5 && (!on || sc > 4)) Q.tag(ctx, kx, ky, [[nom("queue", q0[1]), BLEU, ft]], q0[0][0], q0[0][1] - 1, W); if (al > 0.5 && (!on || sc === 5)) Q.tag(ctx, hx, ty, [[nom("tête", q2[1]), BLEU, ft]], q2[0][0], q2[0][1] - 1, W); if (!on || sc === 6) Q.tag(ctx, qx, qy, [[nom("quai", tq), VERT, ft]], pq[0], pq[1] - 1, W); if (!SFA.studio) orb.conseil(ctx, 92, hb - 2, T0);
      /* ---- carte : longueurs, cadrans ou diagramme, une seule chose à la fois ---- */
      var x0 = 12, w0 = W - 24, hc = H - yc - 12; G.dg = !on || sc === 4; Q.carte(ctx, x0, yc, w0, hc); ctx.save(); ctx.globalAlpha *= fo;
      if (sc === 1) longueurs(ctx, x0 + 18, yc + hc / 2 - 81, w0 - 36, L, t, mob, dk); else if (sc > 4) cadrans(ctx, x0, yc + hc / 2, w0, sc === 5 ? [["queue", q0[1], "#2f7fd1", BLEU], ["tête", q2[1], "#2f7fd1", BLEU]] : [["train", q0[1], "#2f7fd1", BLEU], ["quai", tq, VERT, VERT]], on && t > 22.6, mob, dk, mu); else diagramme(ctx, W, x0, w0, yc, on, mob, dk, g, L, xr, xf, Pp); ctx.restore();
      V.end();
      var q = function(z, t1){ return on && t < t1 ? "?" : z; }, nq = on ? sc : vu; ro.set(0, D.fx(g, 4)); ro.set(1, q(D.fx(L, 1) + " m", 3.2)); ro.set(2, N(ev.x, 0) + " m ; " + D.fx(ev.ct / LZ_CUS, 3) + " µs"); ro.set(3, D.fx(Pp[0], 1) + " m ; " + D.fx(Pp[1] / LZ_CUS, 3) + " µs"); ro.set(4, q(D.fx(g, 4) + " µs", 22.6)); ro.set(5, q(D.fx(ret, 3) + " µs", 15));
      nt(nq === 1 ? "Au repos, le train mesure 400 m. Vu du quai, sa longueur est divisée par γ ; dans le train, rien ne change." : nq === 4 ? "ct′ et x′ sont les axes du train. Plus il va vite, plus ils se referment sur la ligne de la lumière." : nq === 5 ? "Les deux horloges sont réglées ensemble dans le train. Vues du quai, elles sont décalées. Un tour de cadran vaut 1 µs." : nq === 6 ? "Un tour de cadran vaut 1 µs. Vue du quai, l'horloge du train bat γ = 1,25 fois plus lentement." : nq === "ct" ? "Ligne verte : événements simultanés pour le quai ; pointillés bleus : simultanés pour le train. Le trait épais est le train à cet instant du quai." : "E est repéré par (x ; ct) pour le quai. Les pointillés rouges, parallèles aux axes du train, donnent x′ et ct′. " + (b > 0.85 ? "Près de c, les axes ct′ et x′ se referment sur la ligne de la lumière." : "Augmente β : ces axes se referment vers la ligne de la lumière."), "ok"); }
    /* deux barres : 400 m au repos, puis la longueur vue du quai */
    function longueurs(ctx, x, y, w, L, t, mob, dk){ var s = mob ? 15 : 16.5, r = D.ease(D.u(t, 2.4, 3.2)), l = L * r, su = t >= 3.2, gr = dk ? "#8fa5c4" : "#8796a8"; D.T(ctx, "vitesse : " + N(b * 100, 0) + " % de celle de la lumière", x, y + 24, {s:s, w:700, c:D.INK, a:"left"});
      D.seg(ctx, [["au repos : ", D.MUT], ["400 m", D.INK]], x, y + 55, s + 1, "left"); D.raw(ctx, function(){ D.rr(ctx, x, y + 68, w, 15, 4); ctx.fillStyle = gr; ctx.fill(); });
      D.seg(ctx, [["vu du quai : ", D.MUT], [su ? N(l, 0) + " m" : "?", BLEU]], x, y + 107, s + 1, "left"); D.raw(ctx, function(){ D.rr(ctx, x, y + 120, w, 15, 4); ctx.fillStyle = dk ? "rgba(122,178,255,.16)" : "rgba(26,95,168,.13)"; ctx.fill(); D.rr(ctx, x, y + 120, w * l / LZ_L0, 15, 4); ctx.fillStyle = dk ? "#4d8fd6" : BLEU; ctx.fill(); }); }
    /* deux grands cadrans ; un tour = 1 µs */
    function cadrans(ctx, x, ym, w, L, fin, mob, dk, mu){ var r = mob ? 31 : 46, gv = mob ? 18.5 : 26; L.forEach(function(o, j){ var tx = Math.max(D.tw(ctx, o[0], mob ? 15 : 17, 800), D.tw(ctx, "−0,00 µs", gv, 800)), xc = x + w * (j ? 0.75 : 0.25) - (2 * r + (mob ? 9 : 12) + tx) / 2 + r, an = o[1] * 2 * Math.PI, f = ((o[1] % 1) + 1) % 1, i; if (fin) D.appel(ctx, xc, ym, r + 2, o[3], T0);
        D.raw(ctx, function(){ D.disc(ctx, xc, ym, r, o[2]); D.disc(ctx, xc, ym, r * 0.86, dk ? "#dfe9f6" : "#ffffff"); ctx.fillStyle = "rgba(26,95,168,.18)"; ctx.beginPath(); ctx.moveTo(xc, ym); ctx.arc(xc, ym, r * 0.78, -Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI); ctx.closePath(); ctx.fill(); for (i = 0; i < 10; i++){ var z = i * Math.PI / 5, e = i % 5 ? 0.72 : 0.64; D.line(ctx, [[xc + Math.sin(z) * r * e, ym - Math.cos(z) * r * e], [xc + Math.sin(z) * r * 0.8, ym - Math.cos(z) * r * 0.8]], "#5f6b7a", i % 5 ? 1.2 : 2); } D.line(ctx, [[xc, ym], [xc + Math.sin(an) * r * 0.66, ym - Math.cos(an) * r * 0.66]], "#13233a", 3.4); D.disc(ctx, xc, ym, 4, "#13233a"); });
        D.T(ctx, o[0], xc + r + (mob ? 9 : 12), ym - (mob ? 15 : 18), {s:mob ? 15 : 17, w:800, c:D.MUT, a:"left"}); D.T(ctx, mu(o[1]), xc + r + (mob ? 9 : 12), ym + (mob ? 10 : 12), {s:gv, w:800, c:o[3], a:"left"}); }); }
    /* diagramme d'espace-temps, échelles égales ; on ne montre que les lignes de ce qu'on regarde : démo = les axes ; vu "E" = l'événement ; vu "ct" = la simultanéité */
    function diagramme(ctx, W, x0, w0, yc, on, mob, dk, g, L, xr, xf, Pp){ var eE = !on && vu === "E", eC = !on && vu === "ct", Tt = yc + 30, eq = eE && mob, Bb = H - (eq ? 58 : 38), u = Math.min((Bb - Tt) / 800, (w0 - (mob ? 148 : 190)) / 1200), L0 = x0 + 48, A; Bb = Tt + 800 * u; A = G.A = D.plot(ctx, {L:L0, R:L0 + 1200 * u, T:Tt, B:Bb, x0:LZ_X0, x1:LZ_X1, y0:LZ_CT0, y1:LZ_CT1, xt:[[0, null], [200, null], [400, null], [600, null], [800, null], [1000, null]], yt:[[0, null], [200, null], [400, null], [600, null]]});
      (mob ? [0, 400] : [0, 400, 800]).forEach(function(z){ D.T(ctx, String(z), A.X(z), Bb + 13, {s:14, w:600, c:D.MUT}); }); [0, 400].forEach(function(z){ D.T(ctx, String(z), A.L - 8, A.Y(z), {s:14, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, "x (m)", A.R + 8, Bb + 13, {s:14, w:700, c:D.MUT, a:"right"}); D.T(ctx, "ct (m)", A.L - 2, Tt - 15, {s:14, w:700, c:D.MUT});
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 3, A.R - A.L, A.B - A.T + 3); ctx.clip(); if (eC) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(122,178,255,.16)" : "rgba(26,95,168,.12)"; ctx.beginPath(); [[b * LZ_CT0, LZ_CT0], [b * LZ_CT1, LZ_CT1], [b * LZ_CT1 + L, LZ_CT1], [b * LZ_CT0 + L, LZ_CT0]].forEach(function(p, j){ ctx[j ? "lineTo" : "moveTo"](A.X(p[0]), A.Y(p[1])); }); ctx.closePath(); ctx.fill(); });
      D.line(ctx, [[A.X(0), A.T], [A.X(0), A.B]], D.MUT, 1); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1); if (!eC) D.line(ctx, [[A.X(-150), A.Y(-150)], [A.X(650), A.Y(650)]], D.ORANGE, on ? 3 : 2, [6, 4]);
      D.line(ctx, [[A.X(b * LZ_CT0), A.Y(LZ_CT0)], [A.X(b * LZ_CT1), A.Y(LZ_CT1)]], BLEU, on ? 3.4 : 2.6); D.line(ctx, [[A.X(LZ_X0), A.Y(b * LZ_X0)], [A.X(LZ_X1), A.Y(b * LZ_X1)]], BLEU, on ? 3.4 : 2.6);
      if (!on) D.line(ctx, [[A.L, A.Y(ct)], [A.R, A.Y(ct)]], VERT, eC ? 2.4 : 1.2); if (eC){ D.line(ctx, [[A.X(xr - 2000), A.Y(ct - b * 2000)], [A.X(xr + 2000), A.Y(ct + b * 2000)]], "#4d8fd6", 2, [5, 4]); D.line(ctx, [[A.X(xr), A.Y(ct)], [A.X(xf), A.Y(ct)]], D.INK, 5); }
      /* E : parallèles aux axes du train */
      var EX = A.X(ev.x), EY = A.Y(ev.ct); if (eE){ D.line(ctx, [[EX, EY], [A.X(g * Pp[0]), A.Y(g * b * Pp[0])]], ROUGE, 1.8, [3, 3]); D.line(ctx, [[EX, EY], [A.X(g * b * Pp[1]), A.Y(g * Pp[1])]], ROUGE, 1.8, [3, 3]); } ctx.restore();
      if (b > 0.1){ var yy = 600, xx = Math.min(880, 640 / b); D.T(ctx, "ct′", A.X(b * yy) - 9, A.Y(yy) + 2, {s:15, w:800, c:BLEU, a:"right", halo:true}); D.T(ctx, "x′", A.X(xx) + (xx < 880 ? 12 : 3), A.Y(b * xx) + (xx < 880 ? 5 : 15), {s:15, w:800, c:BLEU, halo:true}); }
      if (eE){ D.appel(ctx, EX, EY, 7, ROUGE, T0); D.T(ctx, "E", EX + 13, EY - 9, {s:15, w:800, c:ROUGE, halo:true}); } if (!on){ if (eE) D.dot(ctx, EX, EY, ROUGE, 5.5); D.dot(ctx, A.R, A.Y(ct), VERT, 5); }
      var lx = A.R + (mob ? 14 : 26), ly = Tt + 8; function li(j, t, c, ct, d, w){ var y = ly + j * 25; D.line(ctx, [[lx, y], [lx + 17, y]], c, w || 2.6, d); D.T(ctx, t, lx + 23, y, {s:14, w:700, c:ct || c, a:"left"}); }
      if (on){ li(0, mob ? "axes" : "axes du train", BLEU, null, null, 3.4); li(1, "lumière", D.ORANGE, D.OTX, [6, 4], 3); D.T(ctx, "vitesse", lx, ly + 66, {s:15, w:700, c:D.MUT, a:"left"}); D.T(ctx, N(b * 100, 0) + " %", lx, ly + 92, {s:mob ? 27 : 34, w:900, c:BLEU, a:"left"}); }
      else if (eC){ li(0, mob ? "quai" : "maintenant, quai", VERT); li(1, mob ? "train" : "maintenant, train", "#4d8fd6", BLEU, [5, 4]); }
      else { li(0, mob ? "axes" : "axes du train", BLEU); li(1, "lumière", D.ORANGE, D.OTX, [6, 4]); var f1 = "x′ = γ(x − βct)", f2 = "ct′ = γ(ct − βx)"; if (mob) D.T(ctx, f1 + "     " + f2, W / 2, H - 25, {s:14, w:700, c:D.INK}); else { D.T(ctx, f1, lx, ly + 86, {s:16, w:800, c:D.INK, a:"left"}); D.T(ctx, f2, lx, ly + 114, {s:16, w:800, c:D.INK, a:"left"}); } } }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag !== "ct"){ ct += dt * 90 * (+spS.value); if (ct > LZ_CT1) ct = LZ_CT0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 pq-lorentz-horloges> */

/* =====================================================================
   5. Le four et la catastrophe ultraviolette (pq02)
   ===================================================================== */
var BB_SIG = 5.670374419e-8, BB_A = 4 * BB_SIG / CL, BB_WIEN = 2.897771955e-3, BB_XN = 2.821439372;
var BB_K = 8 * PI * HP / (CL * CL * CL);
/* densité spectrale d'énergie (J·m⁻³·Hz⁻¹) : Planck et Rayleigh-Jeans */
function bbP(nu, T){ if (!(nu > 0)) return 0; var x = HP * nu / (KB * T); if (x > 700) return 0; return BB_K * nu * nu * nu / (x < 1e-6 ? x : Math.expm1(x)); }
function bbRJ(nu, T){ return 8 * PI * nu * nu * KB * T / (CL * CL * CL); }
/* fonctions colorimétriques CIE 1931 : ajustement analytique par sommes de gaussiennes dissymétriques */
function bbG(l, m, s1, s2){ var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-0.5 * t * t); }
function bbXYZ(l){
  return [1.056 * bbG(l, 599.8, 37.9, 31.0) + 0.362 * bbG(l, 442.0, 16.0, 26.7) - 0.065 * bbG(l, 501.1, 20.4, 26.2),
          0.821 * bbG(l, 568.8, 46.9, 40.5) + 0.286 * bbG(l, 530.9, 16.3, 31.1),
          1.217 * bbG(l, 437.0, 11.8, 36.0) + 0.681 * bbG(l, 459.0, 26.0, 13.8)];
}
/* couleur (sRGB normalisée) et luminance relative Y d'un corps noir à T */
function bbColor(T){
  var X = 0, Y = 0, Z = 0;
  for (var l = 380; l <= 780; l += 5){ var lm = l * 1e-9, B = 1 / (Math.pow(lm, 5) * Math.expm1(HP * CL / (lm * KB * T))), q = bbXYZ(l); X += B * q[0]; Y += B * q[1]; Z += B * q[2]; }
  var r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z, g = -0.9689 * X + 1.8758 * Y + 0.0415 * Z, b = 0.0557 * X - 0.2040 * Y + 1.0570 * Z;
  var m = Math.max(r, g, b); r = Math.max(0, r / m); g = Math.max(0, g / m); b = Math.max(0, b / m);
  function gam(v){ return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; }
  return {rgb:[Math.round(255 * gam(r)), Math.round(255 * gam(g)), Math.round(255 * gam(b))], Y:Y};
}
var BB_Y800 = bbColor(800).Y, BB_Y3000 = bbColor(3000).Y;
/* éclat perçu (0-1), échelle logarithmique : presque noir vers 700 K */
function bbBright(Y){ return wclamp((Math.log10(Y) - Math.log10(BB_Y800)) / (Math.log10(BB_Y3000) - Math.log10(BB_Y800)) * 0.85 + 0.12, 0, 1); }
function bbName(T){ return T < 750 ? "noir à l'œil (infrarouge seulement)" : T < 1000 ? "rouge sombre" : T < 1400 ? "rouge cerise" : T < 1900 ? "orange" : T < 3200 ? "jaune" : T < 5500 ? "blanc chaud" : T <= 6500 ? "blanc" : "blanc bleuté"; }
/* fréquence d'un photon tiré au hasard dans le spectre de Planck (nombre de photons ∝ x²/(eˣ − 1)) */
function bbDrawNu(T){ for (var t = 0; t < 400; t++){ var x = Math.random() * 12; if (Math.random() * 0.65 < x * x / Math.expm1(Math.max(x, 1e-6))) return x * KB * T / HP; } return 1.6 * KB * T / HP; }

SFA.sim({
  id:"pq-corps-noir-catastrophe-uv", ch:"pq02", tag:"Rayonnement thermique",
  titre:"Le four et la catastrophe ultraviolette",
  resume:"L'orifice d'un four passe du rouge sombre au blanc bleuté ; la loi de Planck suit la mesure, la loi classique file vers l'infini dans l'UV.",
  but:"Monte la température du four (curseur, ou glisse verticalement sur le four) et regarde la couleur de l'orifice. Sur le graphe, compare la loi de Planck à la loi classique de Rayleigh-Jeans, garde une courbe pour comparer, et survole le graphe pour lire les valeurs.",
  aRetenir:"u(ν, T) = (8πhν³/c³)/(e^(hν/kT) − 1) : le pic suit la loi de Wien et l'énergie totale vaut aT⁴.",
  piege:"Le pic en fréquence (ν_max = 2,82 kT/h) ne correspond pas au pic en longueur d'onde (λ_max = b/T) : c/ν_max ≠ λ_max.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 320 : 380), f = k.canvas(phone ? 290 : 290);
    var tS = k.slider("Température du four T", 500, 7000, 50, 1800, "K");
    var rjT = k.toggle("Loi classique (Rayleigh-Jeans : k<sub>B</sub>T par mode)", true);
    var fxT = k.toggle("Échelle verticale fixe (celle de 7 000 K)", false);
    var pins = [];
    k.button("Garder cette courbe", function(){ if (pins.indexOf(tS.value) < 0){ pins.push(tS.value); if (pins.length > 3) pins.shift(); } }, true);
    k.button("Effacer", function(){ pins = []; });
    var ro = k.readouts(["Couleur de l'orifice", "Pic en fréquence ν<sub>max</sub>", "Pic en longueur d'onde λ<sub>max</sub>", "Puissance émise σT⁴", "Énergie volumique aT⁴", "Énergie totale classique"]);
    var nt = k.note("", "ok");
    var ph = [], sp = [], accP = 0, accS = 0, hov = null, drag = null, col = bbColor(1800), colT = 1800;
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "ns-resize";
    c.pointer(function(type, p){
      if (type === "down") drag = {y:p.y, T:tS.value};
      if (type === "drag" && drag){ tS.set(Math.round(wclamp(drag.T + (drag.y - p.y) * 12, 500, 7000) / 50) * 50); k.redraw(); }
      if (type === "up") drag = null;
    });
    f.pointer(function(type, p){ if (type === "move" || type === "drag" || type === "down") { hov = p.x; k.redraw(); } });
    f.cv.addEventListener("pointerleave", function(){ hov = null; k.redraw(); });
    var G = {};
    var lp = k.loop(function(dt, t){
      var T = tS.value;
      accP += dt * (6 + 10 * Math.min(1, T / 3000)); while (accP >= 1){ accP -= 1; ph.push({s:0, nu:bbDrawNu(T), a:(Math.random() - 0.5) * 0.9}); }
      for (var i = ph.length - 1; i >= 0; i--){ ph[i].s += dt * 0.55; if (ph[i].s > 1) ph.splice(i, 1); }
      accS += dt * 10 * Math.min(1.5, T / 2000); while (accS >= 1){ accS -= 1; sp.push({x:(Math.random() - 0.5) * 0.5, y:0, vx:(Math.random() - 0.5) * 0.15, vy:0.4 + Math.random() * 0.5, life:1}); }
      for (i = sp.length - 1; i >= 0; i--){ var q = sp[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy -= 0.05 * dt; q.life -= dt * 0.7; if (q.life <= 0) sp.splice(i, 1); }
      k.redraw();
    });
    lp.play();
    var t0 = performance.now();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, T = tS.value, i, tt = (performance.now() - t0) / 1000;
      if (colT !== T){ col = bbColor(T); colT = T; }
      var br = bbBright(col.Y), fl = 1 + 0.04 * Math.sin(tt * 13) + 0.03 * Math.sin(tt * 7.3);
      var rgb = col.rgb;
      /* atelier : mur de planches, sol de terre battue */
      var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#2a1e17"); gw.addColorStop(0.7, "#3b2a1f"); gw.addColorStop(1, "#1d1510");
      ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(0,0,0,.28)"; ctx.lineWidth = 1; for (i = 0; i < W; i += 38){ ctx.beginPath(); ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H * 0.74); ctx.stroke(); }
      var yF = H * 0.78; var gf = ctx.createLinearGradient(0, yF, 0, H); gf.addColorStop(0, "#4a3a2c"); gf.addColorStop(1, "#231a12"); ctx.fillStyle = gf; ctx.fillRect(0, yF, W, H - yF);
      /* four en briques : face avant, côté en perspective, cheminée */
      var fw = W * (phone ? 0.52 : 0.47), fh = H * 0.62, fx = W * (phone ? 0.42 : 0.45), fy = yF - fh, dpx = fw * 0.16, dpy = -fh * 0.1;
      /* reflet de la lumière du four sur le mur et le sol */
      if (br > 0.05) wglow(ctx, fx + fw * 0.45, fy + fh * 0.55, Math.max(W, H) * 0.55 * fl, rgb, 0.22 * br);
      ctx.save();
      /* côté droit */
      ctx.fillStyle = "#5a2e1e"; ctx.beginPath(); ctx.moveTo(fx + fw, fy); ctx.lineTo(fx + fw + dpx, fy + dpy); ctx.lineTo(fx + fw + dpx, yF + dpy); ctx.lineTo(fx + fw, yF); ctx.closePath(); ctx.fill();
      /* dessus */
      ctx.fillStyle = "#8a4a32"; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + dpx, fy + dpy); ctx.lineTo(fx + fw + dpx, fy + dpy); ctx.lineTo(fx + fw, fy); ctx.closePath(); ctx.fill();
      /* cheminée */
      var cx0 = fx + fw * 0.6, cw = fw * 0.22; var gc = ctx.createLinearGradient(cx0, 0, cx0 + cw, 0); gc.addColorStop(0, "#6a3524"); gc.addColorStop(1, "#45220f");
      ctx.fillStyle = gc; ctx.fillRect(cx0 + dpx * 0.5, 0, cw, fy + dpy * 0.5 + 2);
      /* face avant en briques */
      var gF = ctx.createLinearGradient(fx, fy, fx + fw, yF); gF.addColorStop(0, "#9b4f35"); gF.addColorStop(1, "#6e3423"); ctx.fillStyle = gF; ctx.fillRect(fx, fy, fw, fh);
      ctx.strokeStyle = "rgba(40,18,10,.55)"; ctx.lineWidth = 1.2;
      var bh = fh / 9; for (i = 0; i <= 9; i++){ ctx.beginPath(); ctx.moveTo(fx, fy + i * bh); ctx.lineTo(fx + fw, fy + i * bh); ctx.stroke(); }
      for (i = 0; i < 9; i++){ var off = i % 2 ? fw / 10 : 0; for (var j = off; j < fw; j += fw / 5){ ctx.beginPath(); ctx.moveTo(fx + j, fy + i * bh); ctx.lineTo(fx + j, fy + (i + 1) * bh); ctx.stroke(); } }
      ctx.restore();
      /* orifice : cavité vue par un petit trou (couleur du corps noir à T) */
      var ox = fx + fw * 0.42, oy = fy + fh * 0.5, orr = Math.min(fw, fh) * 0.16;
      G.ox = ox; G.oy = oy;
      ctx.save(); ctx.fillStyle = "#1a0d08"; ctx.beginPath(); ctx.arc(ox, oy, orr * 1.22, 0, TAU); ctx.fill();
      var inner = wa(rgb, 0.08 + 0.92 * br), go = ctx.createRadialGradient(ox, oy, 0, ox, oy, orr);
      go.addColorStop(0, br > 0.9 ? "#ffffff" : wa(rgb.map(function(v){ return Math.min(255, v * (0.3 + 0.8 * br)); }), 1)); go.addColorStop(0.85, wa(rgb.map(function(v){ return v * (0.15 + 0.8 * br); }), 1)); go.addColorStop(1, "#1a0d08");
      ctx.fillStyle = go; ctx.beginPath(); ctx.arc(ox, oy, orr, 0, TAU); ctx.fill(); ctx.restore();
      if (br > 0.05){ ctx.save(); ctx.globalCompositeOperation = "lighter"; wglow(ctx, ox, oy, orr * (2.2 + 1.8 * br) * fl, rgb, 0.55 * br); ctx.restore(); }
      /* étincelles qui montent de la cheminée */
      sp.forEach(function(q){ var X = cx0 + dpx * 0.5 + cw / 2 + q.x * cw * 2, Y = -q.y * H * 0.5 + fy * 0.2; if (Y < -5) return; wglow(ctx, X, Y + 6, 4, "#ffb347", 0.9 * q.life); });
      /* photons qui sortent de l'orifice vers le spectromètre (à gauche) */
      var sx = W * (phone ? 0.12 : 0.13), sy = H * 0.42;
      ph.forEach(function(q){
        var lam = CL / q.nu * 1e9, vis = lam >= 380 && lam <= 780, cc = vis ? bbWl(lam) : lam > 780 ? [150, 40, 30] : [170, 120, 255];
        var X = ox + (sx + 30 - ox) * q.s, Y = oy + (sy - oy) * q.s + q.a * 40 * Math.sin(q.s * PI), ang = Math.atan2(sy - oy, sx + 30 - ox);
        ctx.save(); ctx.globalAlpha = vis ? 0.95 : 0.55; ctx.strokeStyle = wa(cc, 1); ctx.lineWidth = 1.6; ctx.beginPath();
        var kk = 0.9e-14 * q.nu;   /* nombre d'ondulations visible ∝ fréquence */
        for (var j = 0; j <= 18; j++){ var u = (j - 9) * 1.4, w = Math.sin(j / 18 * TAU * kk) * 3.5 * Math.exp(-Math.pow((j - 9) / 6, 2)); var XX = X + Math.cos(ang) * u - Math.sin(ang) * w, YY = Y + Math.sin(ang) * u + Math.cos(ang) * w; if (j) ctx.lineTo(XX, YY); else ctx.moveTo(XX, YY); }
        ctx.stroke(); ctx.restore();
      });
      /* spectromètre sur trépied */
      ctx.save(); ctx.strokeStyle = "#20252e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy + 16); ctx.lineTo(sx - 18, yF + 10); ctx.moveTo(sx, sy + 16); ctx.lineTo(sx + 16, yF + 10); ctx.moveTo(sx, sy + 16); ctx.lineTo(sx + 2, yF + 4); ctx.stroke();
      var gs = ctx.createLinearGradient(0, sy - 16, 0, sy + 16); gs.addColorStop(0, "#8d97a8"); gs.addColorStop(0.5, "#4a5468"); gs.addColorStop(1, "#262c38");
      ctx.fillStyle = gs; wrr(ctx, sx - 30, sy - 15, 62, 30, 6); ctx.fill(); ctx.fillStyle = "#11151d"; ctx.beginPath(); ctx.ellipse(sx + 32, sy, 4, 10, 0, 0, TAU); ctx.fill(); ctx.restore();
      wtag(S, c, "spectromètre", sx, sy - 30, {size:10.5});
      /* thermomètre du four */
      var tx = fx + fw * 0.84, ty0 = fy + fh * 0.15, tlen = fh * 0.7;
      ctx.save(); ctx.fillStyle = "#e9edf3"; wrr(ctx, tx - 6, ty0, 12, tlen, 6); ctx.fill();
      var fr = (T - 500) / 6500, gT = ctx.createLinearGradient(0, ty0 + tlen, 0, ty0); gT.addColorStop(0, "#c0321d"); gT.addColorStop(1, "#ff8a5c");
      ctx.fillStyle = gT; wrr(ctx, tx - 3, ty0 + tlen * (1 - fr) + 2, 6, tlen * fr - 2, 3); ctx.fill(); wball(ctx, tx, ty0 + tlen + 4, 8, "#c0321d"); ctx.restore();
      wtag(S, c, wN(T, 0) + " K", tx, ty0 - 12, {size:12, color:"#ffd9a8"});
      wtag(S, c, "orifice : " + (phone && T < 750 ? "noir à l'œil (IR)" : bbName(T)), ox, Math.min(oy + orr * 1.6 + 14, yF - 12), {size:phone ? 10.5 : 11.5, color:"#fff"});
      wT(S, c, phone ? "glisse ↕ sur le four : T" : "glisse verticalement sur le four pour changer T", W - 8, H - 12, {size:wfz(c, 10.5), color:"rgba(240,225,210,.8)", align:"right", weight:600});
      wT(S, c, "photons IR : en rouge sombre", 8, H - 12, {size:wfz(c, 10.5), color:"rgba(240,180,160,.85)", align:"left", weight:600});

      /* ---- graphe u(ν, T) ---- */
      f.clear(); var g = f.ctx; g.fillStyle = "#fbfcfe"; g.fillRect(0, 0, f.W, f.H);
      var N1 = 15e14, umax = bbP(BB_XN * KB * (fxT.value ? 7000 : T) / HP, fxT.value ? 7000 : T);
      var top = fxT.value ? umax * 1.1 : umax * 1.7, e = Math.floor(Math.log10(top)), un = Math.pow(10, e);
      var ax = S.draw.axes(f, {x0:0, x1:15, y0:0, y1:top / un, l:44, b:44, t:24, r:12, stepX:phone ? 5 : 1, xl:"ν (10¹⁴ Hz)", yl:"u (10" + wsup(e) + " J·m⁻³·Hz⁻¹)"});
      /* bande visible */
      var v0 = CL / 780e-9 / 1e14, v1 = CL / 380e-9 / 1e14;
      for (i = 0; i < 60; i++){ var nuv = v0 + (v1 - v0) * i / 60, lv = CL / (nuv * 1e14) * 1e9; g.fillStyle = wa(bbWl(lv), 0.13); g.fillRect(ax.X(nuv), ax.T, ax.X(v0 + (v1 - v0) * (i + 1) / 60) - ax.X(nuv) + 0.5, ax.B - ax.T); g.fillStyle = wa(bbWl(lv), 1); g.fillRect(ax.X(nuv), ax.B + 22, ax.X(v0 + (v1 - v0) * (i + 1) / 60) - ax.X(nuv) + 0.5, 5); }
      wT(S, f, "visible", ax.X((v0 + v1) / 2), ax.B + 35, {size:wfz(f, 10), color:"#5f6b7a", weight:600});
      wT(S, f, "UV →", ax.X(Math.min(14.2, v1 + 1.2)), ax.B + 35, {size:wfz(f, 10), color:"#7b5cc8", weight:700});
      if (!phone) wT(S, f, "← IR", ax.X(1.3), ax.B + 35, {size:wfz(f, 10), color:"#a33", weight:700});
      /* courbes gardées */
      pins.forEach(function(Tp){ S.draw.fn(f, ax, function(x){ return bbP(x * 1e14, Tp) / un; }, "#9aa5b5", 1.6, [4, 3]); });
      /* aire sous Planck */
      g.save(); g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); for (i = 0; i <= 300; i++){ var xx = 15 * i / 300; g.lineTo(ax.X(xx), ax.Y(Math.min(top / un * 1.02, bbP(xx * 1e14, T) / un))); } g.lineTo(ax.X(15), ax.Y(0)); g.closePath();
      g.fillStyle = wa(rgb, 0.22); g.fill(); g.restore();
      if (rjT.value) S.draw.fn(f, ax, function(x){ return bbRJ(x * 1e14, T) / un; }, "#7b5cc8", 2.2, [6, 4]);
      S.draw.fn(f, ax, function(x){ return bbP(x * 1e14, T) / un; }, "#c0321d", 2.6);
      var numx = BB_XN * KB * T / HP;
      if (numx / 1e14 < 15){ g.save(); g.setLineDash([3, 3]); g.strokeStyle = "#c0321d"; g.lineWidth = 1; g.beginPath(); g.moveTo(ax.X(numx / 1e14), ax.Y(bbP(numx, T) / un)); g.lineTo(ax.X(numx / 1e14), ax.B); g.stroke(); g.restore(); S.draw.dot(f, ax.X(numx / 1e14), ax.Y(bbP(numx, T) / un), 5, "#c0321d"); }
      /* étiquettes des courbes gardées, posées après les courbes pour rester lisibles */
      pins.forEach(function(Tp){ var xm = BB_XN * KB * Tp / HP / 1e14, ym = bbP(xm * 1e14, Tp) / un; if (xm < 15 && ym < top / un) wT(S, f, wN(Tp, 0) + " K", ax.X(xm), ax.Y(ym) - 9, {size:wfz(f, 10), color:"#6b7686", halo:"#fff"}); });
      /* légende */
      var lgx = ax.R - 6, lgy = ax.T + 10, fz = wfz(f, 10.5);
      wT(S, f, "— Planck", lgx, lgy, {size:fz, color:"#c0321d", align:"right", halo:true});
      if (rjT.value){
        wT(S, f, "- - classique (→ ∞)", lgx, lgy + 15, {size:fz, color:"#7b5cc8", align:"right", halo:true});
        /* où la loi classique sort du cadre */
        var nuOut = Math.sqrt(top * CL * CL * CL / (8 * PI * KB * T)) / 1e14;
        if (nuOut < 15) wT(S, f, "↑ catastrophe UV", Math.min(ax.X(nuOut) + 4, ax.R - 70), ax.T + 44, {size:fz, color:"#7b5cc8", align:"left", halo:true, weight:800});
      }
      /* lecture au survol */
      if (hov != null && hov >= ax.L && hov <= ax.R){
        var nh = ax.ix(hov) * 1e14, uP = bbP(nh, T), uR = bbRJ(nh, T);
        g.save(); g.strokeStyle = "rgba(19,35,58,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(hov + 0.5, ax.T); g.lineTo(hov + 0.5, ax.B); g.stroke(); g.restore();
        var txt = "ν = " + wN(nh / 1e14, 2) + "·10¹⁴ Hz : classique/Planck = " + (uP > 0 ? wsci(uR / uP, 2) : "∞");
        var tw = wmeas(g, txt, fz, 700) + 10, tx2 = wclamp(hov - tw / 2, 2, f.W - tw - 2);
        wT(S, f, txt, tx2 + 5, ax.T + 60, {size:fz, color:"#13233a", align:"left", bg:"rgba(255,255,255,.92)"});
      }

      /* ---- afficheurs ---- */
      ro.set(0, bbName(T));
      ro.set(1, wN(numx / 1e14, 2) + "·10<sup>14</sup> Hz");
      var lm = BB_WIEN / T;
      ro.set(2, lm >= 1e-6 ? wN(lm * 1e6, 3) + " µm" : wN(lm * 1e9, 0) + " nm");
      var P = BB_SIG * Math.pow(T, 4);
      ro.set(3, P >= 1e6 ? wN(P / 1e6, 2) + " MW/m²" : wN(P / 1e3, 1) + " kW/m²");
      ro.set(4, wsci(BB_A * Math.pow(T, 4), 3, true) + " J/m³");
      ro.set(5, "infinie");
      nt.set("La loi classique donne k<sub>B</sub>T à chacun des modes du four, et ils sont de plus en plus nombreux vers l'UV : l'énergie totale diverge. Planck : un mode de fréquence ν n'échange que des quanta hν, si bien que les modes où hν ≫ k<sub>B</sub>T restent vides. " +
        "À " + wN(T, 0) + " K, c/ν<sub>max</sub> = " + wN(CL / numx * 1e6, 2) + " µm mais λ<sub>max</sub> = " + wN(lm * 1e6, 2) + " µm.", T < 750 ? "warn" : "ok");
    });
  }
});
/* couleur perçue d'une longueur d'onde visible (nm) */
function bbWl(nm){
  var r = 0, g = 0, b = 0;
  if (nm < 440){ r = (440 - nm) / 60; b = 1; } else if (nm < 490){ g = (nm - 440) / 50; b = 1; } else if (nm < 510){ g = 1; b = (510 - nm) / 20; }
  else if (nm < 580){ r = (nm - 510) / 70; g = 1; } else if (nm < 645){ r = 1; g = (645 - nm) / 65; } else r = 1;
  var f = nm < 420 ? 0.35 + 0.65 * (nm - 380) / 40 : nm > 700 ? 0.35 + 0.65 * (780 - nm) / 80 : 1;
  return [Math.round(255 * Math.pow(r * f, 0.8)), Math.round(255 * Math.pow(g * f, 0.8)), Math.round(255 * Math.pow(b * f, 0.8))];
}

/* =====================================================================
   6. Effet Compton (pq02)
   ===================================================================== */
var CP_LC = HP / (ME * CL) * 1e12;          /* longueur d'onde de Compton (pm) = 2,426 */
var CP_HC = HP * CL / QE * 1e12 / 1e3;      /* hc en keV·pm = 1239,84 */
var CP_MC2 = ME * CL * CL / QE / 1e3;       /* mₑc² en keV = 511,0 */
function cpKin(lam, thDeg){
  var th = thDeg * PI / 180, d = CP_LC * (1 - Math.cos(th)), l2 = lam + d, E = CP_HC / lam, E2 = CP_HC / l2;
  /* recul de l'électron : cot φ = (1 + E/mₑc²)·tan(θ/2) */
  var phi = thDeg < 1e-9 ? PI / 2 : Math.atan2(1, (1 + E / CP_MC2) * Math.tan(th / 2));
  var p = E, p2 = E2, pe = Math.sqrt(p * p + p2 * p2 - 2 * p * p2 * Math.cos(th));   /* impulsions en keV/c */
  return {th:th, d:d, l2:l2, E:E, E2:E2, T:E - E2, phi:phi, p:p, p2:p2, pe:pe};
}
/* section efficace de Klein-Nishina (relative) : (λ/λ′)²·(λ/λ′ + λ′/λ − sin²θ) */
function cpKN(lam, thDeg){ var K = cpKin(lam, thDeg), r = lam / K.l2, s = Math.sin(K.th); return r * r * (r + 1 / r - s * s); }

SFA.sim({
  id:"pq-compton", ch:"pq02", tag:"Photon",
  titre:"Effet Compton : un photon X rebondit sur un électron",
  resume:"Un photon X frappe un électron au repos ; le détecteur, qu'on fait tourner autour de la cible, mesure une longueur d'onde allongée.",
  but:"Attrape le détecteur et fais-le tourner autour de la cible : l'écart Δλ = λ′ − λ grandit avec l'angle θ. Change λ pour voir que Δλ n'en dépend pas. Le spectre mesuré se remplit en dessous ; le triangle des impulsions montre la conservation de p. Glisse ailleurs sur la scène pour tourner la vue.",
  aRetenir:"λ′ − λ = (h/mₑc)(1 − cos θ), avec h/mₑc = 2,43 pm : le photon cède énergie et impulsion à l'électron, comme une bille.",
  piege:"Δλ ne dépend pas de λ : l'effet n'est visible qu'avec des longueurs d'onde de quelques pm à quelques dizaines de pm (rayons X ou γ).",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 330 : 390), f = k.canvas(phone ? 300 : 230);
    var lS = k.slider("Longueur d'onde des rayons X λ", 1, 100, 0.5, 10, "pm", function(){ resetSpec(); });
    var thS = k.slider("Angle du détecteur θ", 0, 165, 1, 90, "°", function(){ resetSpec(); });
    var triT = k.toggle("Triangle des impulsions", true);
    var ro = k.readouts(["λ incident", "λ′ diffusé", "Δλ = λ′ − λ", "Énergie du photon : E → E′", "Électron : énergie cinétique", "Électron : angle de recul φ"]);
    var nt = k.note("", "ok");
    var NB = 70, hist = new Float64Array(NB), nTot = 0, ev = [], acc = 0, range = null;
    function resetSpec(){ hist = new Float64Array(NB); nTot = 0; range = null; }
    /* fenêtre du spectre (pm) : autour de λ et de λ′ max */
    function rng(){ var l = lS.value, sg = 0.35 + 0.012 * l, K = cpKin(l, thS.value), a = Math.max(0, l - 1.2 - 4 * sg), b = K.l2 + 1.2 + 4 * sg; return [a, b]; }
    /* vue 3D */
    var v = new W3(); v.a = -0.15; v.b = 0.6; v.f = 20; v.set();
    var RD = 2.55, dragD = false;
    function detPos(th, y){ var t = th * PI / 180; return [RD * Math.cos(t), y, RD * Math.sin(t)]; }
    worbit(c, v, k, [0.15, 1.3], function(type, p){
      if (type === "down"){ var q = v.p.apply(v, detPos(thS.value, 0.45)); if (Math.hypot(p.x - q.x, p.y - q.y) < 34){ dragD = true; return false; } return true; }
      if (type === "drag" && dragD){
        var best = 0, bd = 1e9; for (var a = 0; a <= 165; a++){ var q2 = v.p.apply(v, detPos(a, 0.45)), d = Math.hypot(p.x - q2.x, p.y - q2.y); if (d < bd){ bd = d; best = a; } }
        if (best !== thS.value){ thS.set(best); resetSpec(); } k.redraw();
      }
      if (type === "move"){ var q3 = v.p.apply(v, detPos(thS.value, 0.45)); c.cv.style.cursor = Math.hypot(p.x - q3.x, p.y - q3.y) < 34 ? "pointer" : "grab"; }
      if (type === "up") dragD = false;
    });
    var lp = k.loop(function(dt, t){
      acc += dt * 1.6;
      if (acc >= 1){ acc -= 1; ev.push({s:0, shifted:Math.random() < 0.75, sgn:Math.random()}); }
      for (var i = ev.length - 1; i >= 0; i--){ ev[i].s += dt * 0.7; if (ev[i].s >= 1) ev.splice(i, 1); }
      /* comptage au détecteur (bien plus de photons que ceux qu'on dessine) */
      var l = lS.value, K = cpKin(l, thS.value), R = rng(), kn = cpKN(l, thS.value) / cpKN(l, 90);
      var n = Math.round(dt * 160);
      for (var j = 0; j < n; j++){
        var shifted = Math.random() < 0.72 * kn / (0.72 * kn + 0.28), x = (shifted ? K.l2 : l) + wgauss() * (shifted ? 0.35 + 0.012 * l : 0.25 + 0.01 * l);
        var b = Math.floor((x - R[0]) / (R[1] - R[0]) * NB); if (b >= 0 && b < NB){ hist[b]++; nTot++; }
      }
      if (!v.user){ v.a = -0.15 + 0.18 * Math.sin(t * 0.2); v.set(); }
      k.redraw();
    });
    lp.play();
    function wave(g, A, B, lamPx, col, amp, alpha){
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy); if (L < 2) return; var ux = dx / L, uy = dy / L;
      g.save(); g.globalAlpha = alpha; g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
      for (var s = 0; s <= L; s += 1.5){ var env = Math.sin(PI * s / L), w = Math.sin(s / lamPx * TAU) * amp * env; var X = A.x + ux * s - uy * w, Y = A.y + uy * s + ux * w; if (s) g.lineTo(X, Y); else g.moveTo(X, Y); }
      g.stroke(); g.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, l = lS.value, th = thS.value, K = cpKin(l, th), i;
      wlab(ctx, W, H, "#1c2638", "#0a0e17");
      v.sc = Math.min(W / (phone ? 9.6 : 10.0), H / 5.8); v.cx = W * (phone ? 0.55 : 0.52); v.cy = H * 0.5;
      /* table et plateau gradué (dessinés d'abord : sous tout le reste) */
      v.clear();
      v.box(-4.6, -0.95, -3.3, 3.4, -0.8, 3.3, "#6b4a2e", {cols:[null, null, null, "#8a6240"]});
      v.render(ctx); v.clear();
      v.cyl([0, -0.8, 0], [0, -0.62, 0], 3.0, 48, "#8d97a8", {cap1:"#b9c2cf"});
      v.render(ctx); v.clear();
      /* graduations tous les 10° sur le bord du plateau */
      ctx.save(); ctx.strokeStyle = "rgba(30,40,55,.8)"; ctx.lineWidth = 1;
      for (i = 0; i <= 36; i++){ var a = i * 10 * PI / 180, r0 = i % 9 === 0 ? 2.55 : 2.75, P0 = v.p(r0 * Math.cos(a), -0.62, r0 * Math.sin(a)), P1 = v.p(2.95 * Math.cos(a), -0.62, 2.95 * Math.sin(a)); ctx.beginPath(); ctx.moveTo(P0.x, P0.y); ctx.lineTo(P1.x, P1.y); ctx.stroke(); }
      /* arc de l'angle θ */
      ctx.strokeStyle = "#ffd34d"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (i = 0; i <= 40; i++){ var aa = th * PI / 180 * i / 40, P = v.p(1.1 * Math.cos(aa), -0.6, 1.1 * Math.sin(aa)); if (i) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); }
      ctx.stroke(); ctx.restore();
      [0, 90].forEach(function(a){ var P = v.p(3.25 * Math.cos(a * PI / 180), -0.62, 3.25 * Math.sin(a * PI / 180)); wT(S, c, a + "°", P.x, P.y, {size:wfz(c, 10.5), color:"#dfe6f2", weight:700, halo:"rgba(0,0,0,.5)"}); });
      /* tube à rayons X et collimateur (axe x) */
      v.cyl([-4.5, 0, 0], [-3.2, 0, 0], 0.5, 18, "#9aa5b8", {cap0:"#5c6678", cap1:"#3a4252"});
      v.cyl([-3.2, 0, 0], [-1.9, 0, 0], 0.16, 12, "#4a5568", {cap1:"#0b0f16"});
      v.box(-4.1, -0.8, -0.3, -3.6, -0.5, 0.3, "#3a4252");
      v.box(-2.7, -0.62, -0.12, -2.5, -0.16, 0.12, "#3a4252");
      /* cible de graphite sur son support */
      v.box(-0.18, -0.62, -0.1, 0.18, -0.35, 0.1, "#59657a");
      v.box(-0.22, -0.35, -0.22, 0.22, 0.35, 0.22, "#2a2d33", {line:"#4a4f58"});
      /* bras et détecteur à l'angle θ (vers −z) */
      var dp = detPos(th, 0), t = th * PI / 180, u = [Math.cos(t), 0, Math.sin(t)];
      var armA = [0.3 * u[0], -0.58, 0.3 * u[2]], armB = [dp[0], -0.58, dp[2]];
      v.cyl(armA, armB, 0.07, 8, "#c9d0dc");
      v.box(dp[0] - 0.12, -0.6, dp[2] - 0.12, dp[0] + 0.12, -0.25, dp[2] + 0.12, "#4a5568");
      var d0 = [dp[0] - 0.25 * u[0], 0, dp[2] - 0.25 * u[2]], d1 = [dp[0] + 0.55 * u[0], 0, dp[2] + 0.55 * u[2]];
      v.cyl(d0, d1, 0.3, 16, dragD ? "#ffbf3c" : "#d9a23b", {cap0:"#1b1f27", cap1:"#7a5a20"});
      /* événements : photon incident → cible → photon diffusé (vers le détecteur) + électron */
      var lamv = function(lpm){ return 0.11 + 0.38 * Math.sqrt(lpm / 100); };   /* longueur d'onde dessinée (unités de scène), croissante avec λ */
      ev.forEach(function(e){
        var s = e.s;
        if (s < 0.45){
          var q = s / 0.45, xh = -1.9 + 1.9 * q;
          v.sprite(xh, 0, 0, function(g){ var A = v.p(Math.max(-1.9, xh - 0.9), 0, 0), B = v.p(xh, 0, 0); wave(g, A, B, lamv(l) * v.sc, "#c9b3ff", 5, 0.95); wglow(g, B.x, B.y, 8, "#c9b3ff", 0.6); }, 0.2);
        } else {
          var q2 = (s - 0.45) / 0.55, L2 = e.shifted ? K.l2 : l, rr = 0.25 + q2 * (RD - 0.5);
          var hx = rr * u[0], hz = rr * u[2];
          v.sprite(hx, 0, hz, function(g){ var A = v.p(Math.max(0.25, rr - 0.9) * u[0], 0, Math.max(0.25, rr - 0.9) * u[2]), B = v.p(hx, 0, hz); wave(g, A, B, lamv(L2) * v.sc, e.shifted ? "#ff9fd0" : "#c9b3ff", 5, 0.95 * (1 - Math.max(0, q2 - 0.85) / 0.15)); }, 0.2);
          if (e.shifted){
            /* électron éjecté (de l'autre côté), vitesse croissante avec son énergie */
            var re = 0.25 + q2 * (0.8 + 2.2 * Math.min(1, K.pe / K.p)), ex = re * Math.cos(K.phi), ez = -re * Math.sin(K.phi);
            v.sprite(ex, 0, ez, function(g, pq){ var A = v.p(0.25 * Math.cos(K.phi), 0, -0.25 * Math.sin(K.phi)); g.save(); g.strokeStyle = "rgba(90,209,255,.45)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(pq.x, pq.y); g.stroke(); g.restore(); wglow(g, pq.x, pq.y, 12 * pq.s, "#5ad1ff", 0.8); wball(g, pq.x, pq.y, 4 * pq.s, "#5ad1ff"); }, 0.2);
          }
          if (q2 < 0.15){ v.sprite(0, 0, 0, function(g, pq){ wglow(g, pq.x, pq.y, 30 * (1 - q2 / 0.15), "#ffffff", 0.8); }, 0.6); }
        }
      });
      v.render(ctx);
      /* repère 180° : devant le tube (sinon le tube le cache) */
      var P180 = v.p(-3.25, -0.62, 0.75), f180 = wfz(c, 10.5), w180 = wmeas(ctx, "180°", f180, 700);
      wT(S, c, "180°", P180.x, P180.y, {size:f180, color:"#dfe6f2", weight:700, halo:"rgba(0,0,0,.5)"});
      /* étiquettes (sans chevauchement) */
      var placed = [{x:P180.x - w180 / 2 - 2, y:P180.y - f180 * 0.7, w:w180 + 4, h:f180 * 1.4}];
      if (triT.value) placed.push({x:phone ? W - 104 : W - 150, y:10, w:phone ? 96 : 140, h:phone ? 92 : 118});
      var pt = v.p(-3.85, 0.62, 0), pc = v.p(0, 0.7, 0), pd = v.p(dp[0] * 1.08, 0.75, dp[2] * 1.08), pa = v.p(1.45 * Math.cos(t / 2), -0.6, 1.45 * Math.sin(t / 2));
      wtagA(S, c, "θ = " + th + "°", pa.x, pa.y, {size:12, color:"#ffd34d"}, placed);
      wtagA(S, c, "détecteur" + (phone ? "" : " · attrape-moi"), pd.x, pd.y, {size:10.5, color:"#ffd34d", border:"rgba(255,211,77,.6)"}, placed);
      wtagA(S, c, "cible (graphite)", pc.x, pc.y, {size:10.5}, placed);
      wtagA(S, c, "tube à rayons X", pt.x, pt.y, {size:10.5}, placed);
      var pe = v.p(1.9 * Math.cos(K.phi), 0.3, -1.9 * Math.sin(K.phi));
      if (th > 0) wtagA(S, c, "e⁻ (φ = " + wN(K.phi * 180 / PI, 0) + "°)", pe.x, pe.y, {size:10.5, color:"#9fe6ff"}, placed);
      /* triangle des impulsions : p = p′ + pₑ */
      if (triT.value){
        var bx = phone ? W - 104 : W - 150, by = 10, bw = phone ? 96 : 140, bh = phone ? 92 : 118;
        ctx.save(); ctx.fillStyle = "rgba(8,14,28,.78)"; wrr(ctx, bx, by, bw, bh, 8); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.15)"; ctx.stroke(); ctx.restore();
        wT(S, c, "p = p′ + pₑ", bx + bw / 2, by + 11, {size:wfz(c, 10.5), color:"#fff"});
        /* p horizontal ; p′ à l'angle θ ; triangle ajusté et centré dans l'encart */
        var tp = [[0, 0], [K.p, 0], [K.p2 * Math.cos(t), -K.p2 * Math.sin(t)]];
        var mnx = Math.min(tp[0][0], tp[1][0], tp[2][0]), mxx = Math.max(tp[0][0], tp[1][0], tp[2][0]), mny = Math.min(tp[0][1], tp[1][1], tp[2][1]), mxy = Math.max(tp[0][1], tp[1][1], tp[2][1]);
        var sc = Math.min((bw - 30) / Math.max(1e-9, mxx - mnx), (bh - 44) / Math.max(1e-9, mxy - mny));
        var ox = bx + bw / 2 - (mnx + mxx) / 2 * sc, oy = by + 24 + (bh - 44) / 2 - (mny + mxy) / 2 * sc + 4;
        var A = {x:ox, y:oy}, Bp = {x:ox + tp[1][0] * sc, y:oy}, Cp = {x:ox + tp[2][0] * sc, y:oy + tp[2][1] * sc};
        warrow(ctx, A.x, A.y, Bp.x, Bp.y, "#c9b3ff", 2.2);
        warrow(ctx, A.x, A.y, Cp.x, Cp.y, "#ff9fd0", 2.2);
        warrow(ctx, Cp.x, Cp.y, Bp.x, Bp.y, "#5ad1ff", 2.2);
        var fzz = wfz(c, 10.5);
        wT(S, c, "p", (A.x + Bp.x) / 2, A.y + 10 * (th > 0 ? 1 : 1), {size:fzz, color:"#c9b3ff"});
        wT(S, c, "p′", (A.x + Cp.x) / 2 - 8, (A.y + Cp.y) / 2 - 2, {size:fzz, color:"#ff9fd0"});
        wT(S, c, "pₑ", (Cp.x + Bp.x) / 2 + 9, (Cp.y + Bp.y) / 2, {size:fzz, color:"#5ad1ff"});
      }
      wT(S, c, phone ? "glisse pour tourner la vue" : "glisse ailleurs pour tourner la vue", 10, H - 12, {size:wfz(c, 10.5), color:"rgba(210,222,240,.75)", align:"left", weight:600});

      /* ---- spectre mesuré et Δλ(θ) ---- */
      var g = f.ctx, FW = f.W, FH = f.H, R = rng();
      g.fillStyle = "#f6f8fb"; g.fillRect(0, 0, FW, FH);
      var sx0 = 40, sy0 = 26, sw = phone ? FW - sx0 - 12 : FW * 0.62 - sx0, sh = (phone ? FH * 0.56 : FH) - sy0 - 34;
      wT(S, f, "Spectre au détecteur (θ = " + th + "°)", 8, 12, {size:wfz(f, 12), color:"#13233a", align:"left"});
      wT(S, f, nTot + " photons", sx0 + sw, 12, {size:wfz(f, 11), color:"#2f6fd6", align:"right"});
      var mx = 1; for (i = 0; i < NB; i++) mx = Math.max(mx, hist[i]);
      g.fillStyle = "#fff"; g.fillRect(sx0, sy0, sw, sh);
      var stp = wstep(R[1] - R[0], phone ? 4 : 5);
      g.strokeStyle = "#e3e7ed"; g.lineWidth = 1;
      for (var xv = Math.ceil(R[0] / stp) * stp; xv <= R[1] + 1e-9; xv += stp){ var X = sx0 + (xv - R[0]) / (R[1] - R[0]) * sw; g.beginPath(); g.moveTo(X + 0.5, sy0); g.lineTo(X + 0.5, sy0 + sh); g.stroke(); wT(S, f, wN(xv, stp < 1 ? 1 : 0), X, sy0 + sh + 10, {size:wfz(f, 10), color:"#5f6b7a", weight:600}); }
      wT(S, f, "λ (pm)", sx0 + sw, sy0 + sh + 24, {size:wfz(f, 10.5), color:"#5f6b7a", align:"right"});
      var bw2 = sw / NB;
      for (i = 0; i < NB; i++){ var hb = hist[i] / mx * (sh - 18); if (hb <= 0) continue; var gr = g.createLinearGradient(0, sy0 + sh - hb, 0, sy0 + sh); gr.addColorStop(0, "#9a7ce8"); gr.addColorStop(1, "#5a3eb0"); g.fillStyle = gr; g.fillRect(sx0 + i * bw2 + 0.5, sy0 + sh - hb, Math.max(1, bw2 - 1), hb); }
      /* repères λ et λ′ */
      [[l, "λ", "#5f6b7a"], [K.l2, "λ′", "#c0327a"]].forEach(function(m, j){
        var X = sx0 + (m[0] - R[0]) / (R[1] - R[0]) * sw;
        g.save(); g.setLineDash([3, 3]); g.strokeStyle = m[2]; g.lineWidth = 1.3; g.beginPath(); g.moveTo(X, sy0 + 4); g.lineTo(X, sy0 + sh); g.stroke(); g.restore();
        var close = Math.abs(K.d) / (R[1] - R[0]) * sw < 26;
        wT(S, f, m[1], X + (close ? (j ? 9 : -9) : 0), sy0 + 10, {size:wfz(f, 11.5), color:m[2], weight:800, halo:"#fff"});
      });
      g.strokeStyle = "#a3adba"; g.strokeRect(sx0 + 0.5, sy0 + 0.5, sw, sh);
      if (!phone || true){
        /* Δλ(θ) */
        var dx0, dy0, dw, dh;
        if (phone){ dx0 = 40; dy0 = sy0 + sh + 46; dw = FW - dx0 - 12; dh = FH - dy0 - 26; }
        else { dx0 = FW * 0.62 + 42; dy0 = 26; dw = FW - dx0 - 12; dh = FH - dy0 - 34; }
        wT(S, f, "Δλ (pm)", dx0, dy0 - 12, {size:wfz(f, 11), color:"#13233a", align:"left"});
        g.fillStyle = "#fff"; g.fillRect(dx0, dy0, dw, dh);
        function DX(a){ return dx0 + a / 180 * dw; } function DY(d){ return dy0 + dh - d / 5.2 * dh; }
        g.strokeStyle = "#e3e7ed"; for (i = 0; i <= 180; i += 45){ g.beginPath(); g.moveTo(DX(i) + 0.5, dy0); g.lineTo(DX(i) + 0.5, dy0 + dh); g.stroke(); wT(S, f, i + "°", DX(i), dy0 + dh + 10, {size:wfz(f, 10), color:"#5f6b7a", weight:600}); }
        [0, 2.43, 4.85].forEach(function(d){ g.beginPath(); g.moveTo(dx0, DY(d) + 0.5); g.lineTo(dx0 + dw, DY(d) + 0.5); g.stroke(); wT(S, f, wN(d, d ? 2 : 0), dx0 - 4, DY(d), {size:wfz(f, 10), color:"#5f6b7a", align:"right", weight:600}); });
        g.beginPath(); for (i = 0; i <= 90; i++){ var a2 = i * 2, d2 = CP_LC * (1 - Math.cos(a2 * PI / 180)); if (i) g.lineTo(DX(a2), DY(d2)); else g.moveTo(DX(a2), DY(d2)); } g.strokeStyle = "#c0327a"; g.lineWidth = 2.2; g.stroke();
        g.strokeStyle = "#a3adba"; g.lineWidth = 1; g.strokeRect(dx0 + 0.5, dy0 + 0.5, dw, dh);
        S.draw.dot(f, DX(th), DY(K.d), 5, "#c0327a");
        wT(S, f, "θ", dx0 + dw, dy0 + dh + 22, {size:wfz(f, 10.5), color:"#5f6b7a", align:"right"});
      }

      /* ---- afficheurs ---- */
      ro.set(0, wN(l, 1) + " pm");
      ro.set(1, wN(K.l2, 2) + " pm");
      ro.set(2, wN(K.d, 3) + " pm");
      ro.set(3, wN(K.E, 1) + " → " + wN(K.E2, 1) + " keV");
      ro.set(4, wN(K.T, K.T < 10 ? 2 : 1) + " keV");
      ro.set(5, th === 0 ? "—" : wN(K.phi * 180 / PI, 1) + "°");
      nt.set("h/mₑc = " + wN(CP_LC, 3) + " pm. À θ = " + th + "°, Δλ/λ = " + wN(K.d / l * 100, 1) + " % : " + (K.d / l < 0.05 ? "un petit écart, mesuré par Compton en 1923 avec λ ≈ 71 pm." : "un écart bien visible, car λ est courte.") +
        " Le pic non décalé vient des électrons très liés : c'est alors l'atome entier qui recule. Hauteurs des pics indicatives.", "ok");
    });
  }
});

})();
