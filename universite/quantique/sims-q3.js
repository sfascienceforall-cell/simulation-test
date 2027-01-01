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
/* Physique quantique · lot Q3 (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   pq03 : pq-paquet-ondes-libre · pq-paquet-2d-fentes · pq-etats-stationnaires-horloges
   pq04 : pq-chambre-brouillard · pq-heisenberg-mesure · pq-photon-polariseur
   Aucune ressource externe : la 3D est une projection faite main (faces triées par profondeur). Aides préfixées « z ». */
(function(){
var PI = Math.PI, TAU = 2 * PI;
/* ---------- constantes (CODATA 2018) ---------- */
var HP = 6.62607015e-34, HB = HP / TAU, ME = 9.1093837015e-31, QE = 1.602176634e-19, CL = 2.99792458e8;
var HBM_NM2FS = HB / ME * 1e3;          /* ħ/mₑ en nm²/fs = 0,115768 */
var MEC2 = 0.51099895, MPC2 = 938.27208816, MAC2 = 3727.3794066, MMUC2 = 105.6583755;  /* MeV */

/* ---------- petites aides ---------- */
function zrgb(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function zshade(col, f){
  var c = typeof col === "string" ? zrgb(col) : col;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function za(col, a){ var c = typeof col === "string" ? zrgb(col) : col; return "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + a + ")"; }
function zfz(c, b){ return c.W < 440 ? Math.max(9.5, b - 1.5) : b; }
function zN(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d == null ? 2 : d);
  if (d > 0) s = s.replace(/\.?0+$/, "");
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
/* d décimales gardées (zéros compris) */
function zF(x, d){ if (!isFinite(x)) return "—"; var s = Number(x).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace("-", "−").replace(".", ","); }
var SUPD = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
function zsci(x, d, html){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(+m.toFixed(d)) >= 10){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return zF(x, Math.max(0, d - e));
  return zF(m, d) + "·10" + (html ? "<sup>" + String(e).replace("-", "−") + "</sup>" : String(e).split("").map(function(ch){ return SUPD[ch]; }).join(""));
}
function zT(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
function zrr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function zball(ctx, x, y, r, col, alpha){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, zshade(col, 0.75)); g.addColorStop(0.45, zshade(col, 0)); g.addColorStop(1, zshade(col, -0.55));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
function zglow(ctx, x, y, r, col, a){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, za(col, a == null ? 0.8 : a)); g.addColorStop(1, za(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
/* couleur de phase (cercle chromatique) : 0 → rouge, π/2 → jaune-vert, π → cyan, −π/2 → violet */
var ZPH = (function(){
  var a = [];
  for (var i = 0; i < 360; i++){
    var h = i / 60, x = 1 - Math.abs(h % 2 - 1), r = 0, g = 0, b = 0;
    if (h < 1){ r = 1; g = x; } else if (h < 2){ r = x; g = 1; } else if (h < 3){ g = 1; b = x; }
    else if (h < 4){ g = x; b = 1; } else if (h < 5){ r = x; b = 1; } else { r = 1; b = x; }
    a.push([Math.round(40 + 215 * r), Math.round(40 + 215 * g), Math.round(40 + 215 * b)]);
  }
  return a;
})();
function zphc(ph){ var d = Math.round((ph / TAU * 360) % 360); if (d < 0) d += 360; return ZPH[d % 360]; }
/* petit disque des couleurs de phase */
function zphaseKey(S, c, x, y, r){
  var ctx = c.ctx;
  for (var i = 0; i < 72; i++){
    var a0 = i / 72 * TAU, a1 = (i + 1.2) / 72 * TAU;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -a1, -a0); ctx.closePath(); ctx.fillStyle = za(zphc(a0), 1); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x, y, r * 0.42, 0, TAU); ctx.fillStyle = "#0d1424"; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  zT(S, c, "phase", x, y + r + 9, {size:zfz(c, 10), color:"rgba(220,230,245,.8)", weight:700});
}
function zstep(span, n){ var s = span / n, p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
function zgauss(){ var u = 0, v = 0; while (u === 0) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }

/* ---------- moteur 3D minimal : vue orbitale, faces planes éclairées, triées par profondeur ---------- */
function Z3(){ this.a = -0.5; this.b = 0.35; this.sc = 40; this.cx = 0; this.cy = 0; this.f = 14; this.L = []; this.set(); }
Z3.prototype.set = function(){ this.ca = Math.cos(this.a); this.sa = Math.sin(this.a); this.cb = Math.cos(this.b); this.sb = Math.sin(this.b); };
/* monde (x, y vers le haut, z) → vue (x à droite, y en haut, z vers toi) */
Z3.prototype.rot = function(x, y, z){
  var x1 = x * this.ca + z * this.sa, z1 = -x * this.sa + z * this.ca;
  return [x1, y * this.cb - z1 * this.sb, y * this.sb + z1 * this.cb];
};
Z3.prototype.pv = function(v){ var s = this.f ? this.f / (this.f - v[2]) : 1; return {x:this.cx + v[0] * this.sc * s, y:this.cy - v[1] * this.sc * s, z:v[2], s:s}; };
Z3.prototype.p = function(x, y, z){ return this.pv(this.rot(x, y, z)); };
Z3.prototype.clear = function(){ this.L = []; };
Z3.prototype.face = function(pts, col, o){ this.L.push({t:0, pts:pts, col:col, o:o || {}}); };
Z3.prototype.sprite = function(x, y, z, fn, dz){ var v = this.rot(x, y, z); this.L.push({t:1, z:v[2] + (dz || 1e-3), fn:fn, v:v}); };
Z3.prototype.box = function(x0, y0, z0, x1, y1, z1, col, o){
  o = o || {}; var c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
  var P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function(f, i){
    var q = {c:c, cull:true, alpha:o.alpha, line:o.line, glow:o.glow};
    if (o.after && o.afterFace === i) q.after = o.after;
    this.face(f.map(function(j){ return P[j]; }), o.cols ? o.cols[i] || col : col, q);
  }, this);
};
Z3.prototype.cyl = function(p0, p1, r, n, col, o){
  o = o || {}; n = n || 14;
  var ax = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], la = Math.hypot(ax[0], ax[1], ax[2]); ax = [ax[0] / la, ax[1] / la, ax[2] / la];
  var t = Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  var u = [ax[1] * t[2] - ax[2] * t[1], ax[2] * t[0] - ax[0] * t[2], ax[0] * t[1] - ax[1] * t[0]], lu = Math.hypot(u[0], u[1], u[2]); u = [u[0] / lu, u[1] / lu, u[2] / lu];
  var w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
  var r1 = o.r1 == null ? r : o.r1, c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2], q = {c:c, cull:!o.open, alpha:o.alpha, glow:o.glow, line:o.line};
  var A = [], B = [];
  for (var i = 0; i < n; i++){
    var th = i / n * TAU, cs = Math.cos(th), sn = Math.sin(th);
    A.push([p0[0] + r * (cs * u[0] + sn * w[0]), p0[1] + r * (cs * u[1] + sn * w[1]), p0[2] + r * (cs * u[2] + sn * w[2])]);
    B.push([p1[0] + r1 * (cs * u[0] + sn * w[0]), p1[1] + r1 * (cs * u[1] + sn * w[1]), p1[2] + r1 * (cs * u[2] + sn * w[2])]);
  }
  for (i = 0; i < n; i++){ var j = (i + 1) % n; this.face([A[i], A[j], B[j], B[i]], col, q); }
  if (!o.open){ this.face(A.slice(), o.cap0 || col, {c:c, cull:true, alpha:o.alpha, after:o.after0}); this.face(B.slice(), o.cap1 || col, {c:c, cull:true, alpha:o.alpha, after:o.after1}); }
};
Z3.prototype.render = function(ctx){
  var self = this, L = this.L, Lt = [-0.42, 0.62, 0.66], Ln = Math.hypot(Lt[0], Lt[1], Lt[2]), i;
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
    var dif = Math.max(0, nn[0] * Lt[0] + nn[1] * Lt[1] + nn[2] * Lt[2]) / Ln;
    var fill = d.o.glow ? d.col : zshade(d.col, -0.5 + 0.72 * dif);
    ctx.save(); if (d.o.alpha != null) ctx.globalAlpha = d.o.alpha;
    ctx.beginPath();
    d.V.forEach(function(v, j){ var p = self.pv(v); if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (!d.o.noline){ ctx.lineJoin = "round"; ctx.lineWidth = d.o.line ? 1.2 : 0.7; ctx.strokeStyle = d.o.line || fill; ctx.stroke(); }
    ctx.restore();
    if (d.o.after) d.o.after(ctx, d);
  }
};
/* point de l'écran → point du plan horizontal y = y0 (Newton, la perspective est faible) */
Z3.prototype.unprojY = function(px, py, y0, gx, gz){
  var x = gx || 0, z = gz || 0;
  for (var it = 0; it < 6; it++){
    var p = this.p(x, y0, z), px1 = this.p(x + 0.01, y0, z), pz1 = this.p(x, y0, z + 0.01);
    var a = (px1.x - p.x) / 0.01, b = (pz1.x - p.x) / 0.01, c = (px1.y - p.y) / 0.01, d = (pz1.y - p.y) / 0.01, det = a * d - b * c;
    if (Math.abs(det) < 1e-9) break;
    var ex = px - p.x, ey = py - p.y; x += (d * ex - b * ey) / det; z += (-c * ex + a * ey) / det;
  }
  return [x, z];
};
/* glisser pour tourner la vue ; onDrag("down", p) peut capturer le geste (renvoie true) */
function zorbit(c, v, k, lim, onDrag){
  var st = {lx:null, own:false};
  c.cv.style.cursor = "grab"; c.cv.style.touchAction = "none";
  c.pointer(function(type, p){
    if (type === "down"){
      st.own = !!(onDrag && onDrag("down", p));
      if (!st.own){ st.lx = p.x; st.ly = p.y; c.cv.style.cursor = "grabbing"; }
      return;
    }
    if (type === "drag"){
      if (st.own){ onDrag("drag", p); return; }
      if (st.lx == null) return;
      v.a += (p.x - st.lx) * 0.01; v.b = Math.max(lim ? lim[0] : -1.4, Math.min(lim ? lim[1] : 1.4, v.b + (p.y - st.ly) * 0.01));
      if (lim && lim[2] != null) v.a = Math.max(lim[2], Math.min(lim[3], v.a));
      st.lx = p.x; st.ly = p.y; v.set(); v.user = true; k.redraw();
    }
    if (type === "move" && onDrag){ var h = onDrag("hover", p); c.cv.style.cursor = h ? "pointer" : "grab"; }
    if (type === "up"){ if (st.own && onDrag) onDrag("up", p); st.lx = null; st.own = false; c.cv.style.cursor = "grab"; }
  });
  return st;
}
function zlab(ctx, W, H, top, bot){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top || "#1c2740"); g.addColorStop(1, bot || "#090e1a");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  var v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.2, W / 2, H * 0.5, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(255,255,255,0.05)"); v.addColorStop(1, "rgba(0,0,0,0.35)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
/* étiquette claire sur fond sombre, bornée au cadre ; renvoie sa boîte */
function ztag(S, c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = zfz(c, o.size || 12);
  ctx.save(); ctx.font = (o.weight || 800) + " " + size + "px Mulish, system-ui, sans-serif";
  var w = ctx.measureText(s).width + 12, h = size + 8; ctx.restore();
  var al = o.align || "center", bx = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  bx = Math.max(3, Math.min(c.W - w - 3, bx)); var by = Math.max(3, Math.min(c.H - h - 3, y - h / 2));
  ctx.save(); ctx.fillStyle = o.bg || "rgba(8,14,28,.74)"; zrr(ctx, bx, by, w, h, 6); ctx.fill();
  if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
  zT(S, c, s, bx + w / 2, by + h / 2 + 0.5, {size:size, color:o.color || "#eef3fb", weight:o.weight || 800});
  return {x:bx, y:by, w:w, h:h};
}
/* largeur d'un texte */
function zW(c, s, size, weight){ var ctx = c.ctx; ctx.save(); ctx.font = (weight || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var w = ctx.measureText(s).width; ctx.restore(); return w; }
/* table de laboratoire (plateau bois) */
function zbench(v, x0, x1, z0, z1, y){
  v.box(x0, y - 0.18, z0, x1, y, z1, "#7a5232", {cols:[null, null, null, "#9c6b40"]});
}
/* tracé d'un petit repère 2D clair : cadre, graduations ; renvoie {X, Y} */
function zframe(S, c, x, y, w, h, x0, x1, y0, y1, o){
  o = o || {}; var g = c.ctx;
  g.save(); g.fillStyle = o.bg || "#ffffff"; zrr(g, x, y, w, h, 8); g.fill(); g.strokeStyle = "#dfe4ec"; g.lineWidth = 1; g.stroke(); g.restore();
  var L = x + (o.l == null ? 34 : o.l), R = x + w - (o.r == null ? 10 : o.r), T = y + (o.t == null ? 22 : o.t), B = y + h - (o.b == null ? 24 : o.b);
  var ax = {L:L, R:R, T:T, B:B, X:function(u){ return L + (u - x0) / (x1 - x0) * (R - L); }, Y:function(u){ return B - (u - y0) / (y1 - y0) * (B - T); }};
  g.save(); g.strokeStyle = "#a3adba"; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B + 0.5); g.lineTo(R, B + 0.5); g.stroke();
  if (o.sx){
    var n = 0;
    for (var u = Math.ceil(x0 / o.sx - 1e-9) * o.sx; u <= x1 + 1e-9 && n < 60; u += o.sx, n++){
      var X = ax.X(u); g.beginPath(); g.moveTo(X, B); g.lineTo(X, B + 4); g.stroke();
      zT(S, c, zN(u, o.dx == null ? 1 : o.dx), X, B + 12, {size:zfz(c, 10), color:"#5f6b7a", weight:600});
    }
  }
  g.restore();
  if (o.title) zT(S, c, o.title, x + 10, y + 12, {size:zfz(c, 11.5), color:"#13233a", align:"left"});
  if (o.xl) zT(S, c, o.xl, R, B + (o.sx ? 23 : 12), {size:zfz(c, 10), color:"#5f6b7a", align:"right", weight:700});
  return ax;
}

/* =====================================================================
   1. Paquet d'ondes libre (pq03)
   ===================================================================== */
var PL_PART = {
  e:{nom:"électron", r:1, src:"canon à électrons", col:"#7fd4ff"},
  mu:{nom:"muon", r:206.768283, src:"faisceau de muons", col:"#c9a6ff"},
  p:{nom:"proton", r:1836.15267343, src:"source de protons", col:"#ff9f7a"}
};
var PL_L = 40, PL_X0 = 6, PL_XEND = 34;   /* domaine (nm), départ et arrivée du centre */
SFA.sim({
  id:"pq-paquet-ondes-libre", ch:"pq03", tag:"Paquet d'ondes",
  titre:"Construire un paquet d'ondes et le regarder s'étaler",
  resume:"Des ondes planes s'additionnent en un paquet : il avance à la vitesse de groupe, ses crêtes deux fois moins vite, et il s'étale.",
  but:"Regarde les ondes planes s'additionner, puis le paquet partir dans le tube. Change k₀, la largeur de départ σ₀, la particule ou le nombre d'ondes. Glisse sur la scène pour tourner autour du tube.",
  aRetenir:"Le paquet avance à v_g = ħk₀/m, ses crêtes à v_φ = ħk₀/2m (énergie comptée sans l'énergie de masse : v_φ n'est pas observable), et plus il est étroit au départ, plus il s'étale vite.",
  piege:"La vitesse de la particule est la vitesse de groupe du paquet, pas la vitesse de ses crêtes.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 300 : 380), g = k.canvas(phone ? 330 : 230);
    var nS = k.slider("Ondes planes additionnées N", 1, 81, 2, 1, "", function(){ auto = false; restart(false); });
    var kS = k.slider("Nombre d'onde moyen k₀", 3, 8, 0.1, 5, "nm⁻¹", function(){ restart(false); });
    var aS = k.slider("Largeur de départ σ₀", 0.6, 3, 0.1, 1, "nm", function(){ restart(false); });
    var pS = k.seg("Particule", [["e", "Électron"], ["mu", "Muon"], ["p", "Proton"]], "e", function(){ restart(false); });
    k.button("Rejouer", function(){ auto = true; restart(true); }, true);
    var pB = k.button("Pause", function(){ paused = !paused; pB.textContent = paused ? "Reprendre" : "Pause"; });
    var ro = k.readouts(["Longueur d'onde λ₀ = 2π/k₀", "Vitesse de groupe ħk₀/m", "Vitesse de phase ħk₀/2m", "Largeur σ(t)", "Temps t"]);
    var nt = k.note("", "ok");
    var auto = true, paused = false, phase = "build", hold = 0, tfs = 0, Nsh = 1, bt = 0, xc = PL_X0;
    var NX = phone ? 420 : 560, re = new Float64Array(NX), im = new Float64Array(NX), rho = new Float64Array(NX);
    function P(){
      var pr = PL_PART[pS.value], hm = HBM_NM2FS / pr.r, k0 = kS.value, s0 = aS.value;
      var vg = hm * k0, tau = 2 * s0 * s0 / hm, tend = (PL_XEND - PL_X0) / vg;
      return {pr:pr, hm:hm, k0:k0, s0:s0, vg:vg, vp:vg / 2, tau:tau, tend:tend};
    }
    /* composantes : k_j régulièrement espacés sur ±5σ_k, poids gaussiens, somme des poids = 1 */
    function comps(p, N){
      var sk = 1 / (2 * p.s0), dk = N > 1 ? 10 * sk / (N - 1) : 0, ks = [], cs = [], Z = 0;
      for (var j = 0; j < N; j++){ var kj = p.k0 + (j - (N - 1) / 2) * dk, cj = Math.exp(-Math.pow((kj - p.k0) * p.s0, 2)); ks.push(kj); cs.push(cj); Z += cj; }
      for (j = 0; j < N; j++) cs[j] /= Z;
      return {k:ks, c:cs, dk:dk};
    }
    function psiAt(p, C, x, t){
      var r = 0, i = 0;
      for (var j = 0; j < C.k.length; j++){ var ph = C.k[j] * (x - PL_X0) - p.hm * C.k[j] * C.k[j] / 2 * t; r += C.c[j] * Math.cos(ph); i += C.c[j] * Math.sin(ph); }
      return [r, i];
    }
    function field(p, C, t){
      var dx = PL_L / (NX - 1), j, i;
      for (i = 0; i < NX; i++){ re[i] = 0; im[i] = 0; }
      for (j = 0; j < C.k.length; j++){
        var kj = C.k[j], ph0 = kj * (0 - PL_X0) - p.hm * kj * kj / 2 * t;
        var zr = C.c[j] * Math.cos(ph0), zi = C.c[j] * Math.sin(ph0), wr = Math.cos(kj * dx), wi = Math.sin(kj * dx);
        for (i = 0; i < NX; i++){
          re[i] += zr; im[i] += zi;
          var nr = zr * wr - zi * wi; zi = zr * wi + zi * wr; zr = nr;
        }
      }
      for (i = 0; i < NX; i++) rho[i] = re[i] * re[i] + im[i] * im[i];
    }
    function sigT(p, t){ return p.s0 * Math.sqrt(1 + Math.pow(t / p.tau, 2)); }
    /* suit une crête (phase nulle) par la méthode de Newton */
    function trackCrest(p, C, t){
      var xg = PL_X0 + p.vg * t, sg = sigT(p, t), lam = TAU / p.k0;
      if (xc < xg - 1.4 * sg) xc += Math.ceil((xg + 0.6 * sg - xc) / lam) * lam;
      if (xc > xg + 2 * sg) xc = xg;
      for (var it = 0; it < 3; it++){
        var a = psiAt(p, C, xc, t), b = psiAt(p, C, xc + 0.01, t);
        var f0 = Math.atan2(a[1], a[0]), f1 = Math.atan2(b[1], b[0]), kd = (((f1 - f0 + PI) % TAU + TAU) % TAU - PI) / 0.01;
        if (!(kd > 0.3)) kd = p.k0;
        xc -= f0 / kd;
      }
    }
    function restart(build){
      tfs = 0; xc = PL_X0; hold = 0;
      if (build){ phase = "build"; Nsh = 1; bt = 0; nS.set(1); }
      else { phase = "wait"; Nsh = nS.value; }
      k.redraw();
    }
    var v = new Z3(); v.a = -0.42; v.b = 0.3; v.f = 30; v.set();
    zorbit(c, v, k, [-0.25, 1.2]);
    var lp = k.loop(function(dt, t){
      var p = P();
      if (!paused){
        if (phase === "build"){
          bt += dt;
          var n = Math.min(81, 1 + 2 * Math.floor(bt / 0.085));
          if (n !== Nsh){ Nsh = n; nS.set(n); }
          if (n >= 81){ phase = "wait"; hold = 0; }
        } else if (phase === "wait"){ hold += dt; if (hold > 1.1) phase = "run"; }
        else if (phase === "run"){
          tfs += dt * p.tend / 7;
          if (tfs >= p.tend){ tfs = p.tend; phase = "end"; hold = 0; }
        } else if (phase === "end"){ hold += dt; if (hold > 1.6){ tfs = 0; xc = PL_X0; phase = "wait"; hold = 0.4; } }
      }
      if (!v.user){ v.a = -0.42 + 0.12 * Math.sin(t * 0.22); v.set(); }
      k.redraw();
    });
    lp.play();
    var GX = function(x){ return (x - PL_L / 2) / 4; };   /* nm → unités de la scène */
    k.draw(function(){
      var p = P(), C = comps(p, phase === "build" ? Nsh : nS.value), ctx = c.ctx, W = c.W, H = c.H, i;
      field(p, C, tfs);
      if (phase === "run" || phase === "end") trackCrest(p, C, tfs); else xc = PL_X0;
      var A = 1.38, xg = PL_X0 + p.vg * tfs, sg = sigT(p, tfs);
      zlab(ctx, W, H, "#1d2843", "#0a0f1c");
      v.sc = Math.min(W / (phone ? 14.6 : 13.0), H / 5.2); v.cx = W * 0.5 + (phone ? 4 : 14); v.cy = H * 0.49; v.clear();
      /* table, supports */
      zbench(v, -7.2, 6.4, -2.6, 2.2, -2.05);
      [-4.2, 0, 4.2].forEach(function(xx){ v.box(xx - 0.18, -2.05, -0.22, xx + 0.18, -1.5, 0.22, "#5d6878"); v.box(xx - 0.3, -1.62, -0.5, xx + 0.3, -1.5, 0.5, "#6c7686"); });
      /* tableau de mesure derrière le tube : |ψ|² */
      v.box(-5.4, -1.85, -2.45, 5.4, 1.75, -2.3, "#26324a", {line:"#46546e", afterFace:1, after:function(cx2){
        var X0 = v.p(GX(0), -1.55, -2.3), pts = [], pk = 0;
        for (i = 0; i < NX; i += 2) pk = Math.max(pk, rho[i]);
        cx2.save(); cx2.beginPath();
        for (i = 0; i < NX; i += 2){ var q = v.p(GX(i / (NX - 1) * PL_L), -1.55 + 2.9 * rho[i], -2.3); pts.push(q); if (i) cx2.lineTo(q.x, q.y); else cx2.moveTo(q.x, q.y); }
        var Xe = v.p(GX(PL_L), -1.55, -2.3);
        cx2.lineTo(Xe.x, Xe.y); cx2.lineTo(X0.x, X0.y); cx2.closePath(); cx2.fillStyle = "rgba(255,170,60,.28)"; cx2.fill();
        cx2.beginPath(); pts.forEach(function(q, j){ if (j) cx2.lineTo(q.x, q.y); else cx2.moveTo(q.x, q.y); }); cx2.strokeStyle = "#ffb14a"; cx2.lineWidth = 1.6; cx2.stroke();
        cx2.strokeStyle = "rgba(255,255,255,.18)"; cx2.lineWidth = 1; cx2.beginPath(); cx2.moveTo(X0.x, X0.y); cx2.lineTo(Xe.x, Xe.y); cx2.stroke();
        cx2.restore();
      }});
      v.box(-0.12, -2.05, -2.5, 0.12, -1.85, -2.25, "#4a5566");
      /* canon et détecteur */
      v.cyl([-6.9, 0, 0], [-5.9, 0, 0], 0.75, 18, "#5d6b80", {cap0:"#3a4556"});
      v.cyl([-5.9, 0, 0], [-5.4, 0, 0], 0.38, 14, "#9aa7b8", {cap1:"#0b0f16"});
      v.box(-6.7, -2.05, -0.3, -6.1, -0.7, 0.3, "#4a5566");
      v.cyl([5.4, 0, 0], [5.75, 0, 0], 1.5, 22, "#2f6b4a", {cap0:"#163a26"});
      v.box(5.45, -2.05, -0.3, 5.7, -1.45, 0.3, "#4a5566");
      /* axe du tube */
      v.cyl([-5.4, 0, 0], [5.4, 0, 0], 0.025, 6, "#8090a8", {glow:true, open:true});
      /* ruban ψ(x, t) : rayon = |ψ|, orientation = phase */
      var step = 1;
      for (i = 0; i < NX - 1; i += step){
        var m0 = Math.sqrt(rho[i]), m1 = Math.sqrt(rho[i + 1]);
        if (m0 < 0.006 && m1 < 0.006) continue;
        var x0 = GX(i / (NX - 1) * PL_L), x1 = GX((i + 1) / (NX - 1) * PL_L), col = zphc(Math.atan2(im[i], re[i]));
        v.face([[x0, 0, 0], [x0, A * re[i], A * im[i]], [x1, A * re[i + 1], A * im[i + 1]], [x1, 0, 0]], "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")", {glow:true, alpha:0.92});
      }
      /* marqueurs : centre du paquet (v_g) et une crête (v_φ) */
      if (xg <= PL_L) v.sprite(GX(xg), 0, 0, function(cx2, q){ zglow(cx2, q.x, q.y, 16 * q.s, "#4f9dff", 0.6); zball(cx2, q.x, q.y, 6 * q.s, "#3d8bff"); }, 0.6);
      if (phase !== "build"){
        var a0 = psiAt(p, C, xc, tfs), mc = Math.hypot(a0[0], a0[1]);
        v.sprite(GX(xc), A * mc, 0, function(cx2, q){ zglow(cx2, q.x, q.y, 14 * q.s, "#ff4b4b", 0.6); zball(cx2, q.x, q.y, 5.5 * q.s, "#ff3b3b"); }, 0.6);
      }
      /* tube de verre */
      v.cyl([-5.4, 0, 0], [5.4, 0, 0], 1.5, 22, "#bfe3ff", {glow:true, alpha:0.06, open:true});
      v.render(ctx);
      /* reflets du verre */
      var t1 = v.p(-5.2, 1.42, 0.45), t2 = v.p(5.2, 1.42, 0.45);
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(t1.x, t1.y); ctx.lineTo(t2.x, t2.y); ctx.stroke(); ctx.restore();
      /* étiquettes */
      var gq = v.p(-6.6, 0.95, 0), dq = v.p(5.6, 1.85, 0), bq = v.p(-4.6, 1.95, -2.35);
      ztag(S, c, p.pr.src, gq.x, gq.y - 6, {size:11});
      if (!phone) ztag(S, c, "détecteur", dq.x, dq.y - 6, {size:11});
      ztag(S, c, "|ψ|² (densité)", bq.x, bq.y, {size:10.5, color:"#ffcf8a"});
      zT(S, c, "glisse pour tourner", W - 10, 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      /* légende */
      var ly = H - 16, lx = 10, l1 = "● centre (v_g)", l2 = "● une crête (v_φ)";
      var b1 = ztag(S, c, l1, lx, ly, {size:10.5, align:"left", color:"#8cc0ff"});
      if (phase !== "build") ztag(S, c, l2, b1.x + b1.w + 6, ly, {size:10.5, align:"left", color:"#ff8a8a"});
      zphaseKey(S, c, W - 26, H - 38, phone ? 13 : 15);
      var nb = phase === "build" ? Nsh : nS.value;
      ztag(S, c, nb === 1 ? "1 onde plane" : nb + " ondes planes", 10, 18, {size:11.5, align:"left", color:"#ffd34d"});

      /* ---- graphe |ψ|²(x) et relation de dispersion ω(k) ---- */
      var gx = g.ctx, GW = g.W, GH = g.H;
      gx.fillStyle = "#f4f6fa"; gx.fillRect(0, 0, GW, GH);
      var wa = phone ? GW - 12 : Math.round(GW * 0.62), ha = phone ? Math.round(GH * 0.52) : GH - 12;
      var ax = zframe(S, g, 6, 6, wa, ha, 0, PL_L, 0, 1.3, {sx:phone ? 10 : 5, dx:0, xl:"x (nm)", title:"Densité de probabilité |ψ(x, t)|²", l:12, t:36});
      /* départ en pointillé */
      var r0 = function(x){ return Math.exp(-Math.pow(x - PL_X0, 2) / (2 * p.s0 * p.s0)); };
      gx.save(); gx.setLineDash([4, 4]); gx.strokeStyle = "#9aa6b6"; gx.lineWidth = 1.3; gx.beginPath();
      for (i = 0; i <= 200; i++){ var xx = i / 200 * PL_L, yy = ax.Y(r0(xx)); if (i) gx.lineTo(ax.X(xx), yy); else gx.moveTo(ax.X(xx), yy); }
      gx.stroke(); gx.restore();
      gx.save(); gx.beginPath(); gx.moveTo(ax.X(0), ax.Y(0));
      for (i = 0; i < NX; i++) gx.lineTo(ax.X(i / (NX - 1) * PL_L), ax.Y(Math.min(1.3, rho[i])));
      gx.lineTo(ax.X(PL_L), ax.Y(0)); gx.closePath(); gx.fillStyle = "rgba(255,160,50,.30)"; gx.fill();
      gx.beginPath(); for (i = 0; i < NX; i++){ var yv = ax.Y(Math.min(1.3, rho[i])); if (i) gx.lineTo(ax.X(i / (NX - 1) * PL_L), yv); else gx.moveTo(ax.X(0), yv); }
      gx.strokeStyle = "#e0662a"; gx.lineWidth = 1.8; gx.stroke(); gx.restore();
      function vline(x, col){ if (x < 0 || x > PL_L) return; var X = ax.X(x); gx.save(); gx.strokeStyle = col; gx.lineWidth = 1.6; gx.beginPath(); gx.moveTo(X, ax.T); gx.lineTo(X, ax.B); gx.stroke(); gx.restore(); }
      vline(xg, "#2f6fd6"); if (phase !== "build") vline(xc, "#d33a3a");
      zT(S, g, "départ", ax.X(PL_X0), ax.T - 2, {size:zfz(g, 10), color:"#7b8694", weight:700});
      /* ω(k) */
      var bx = phone ? 6 : wa + 12, by = phone ? ha + 12 : 6, bw = phone ? GW - 12 : GW - wa - 18, bh = phone ? GH - ha - 18 : GH - 12;
      var kmx = 11, wmx = p.hm * kmx * kmx / 2;
      var bx2 = zframe(S, g, bx, by, bw, bh, 0, kmx, 0, wmx * 1.05, {sx:2, dx:0, xl:"k (nm⁻¹)", title:"Dispersion ω = ħk²/2m", l:12});
      /* poids des ondes planes */
      var cmax = 0; C.c.forEach(function(cc){ cmax = Math.max(cmax, cc); });
      C.k.forEach(function(kk, j){ if (kk < 0 || kk > kmx) return; var X = bx2.X(kk), hh = C.c[j] / cmax * (bx2.B - bx2.T) * 0.33; gx.fillStyle = "rgba(255,160,50,.75)"; gx.fillRect(X - 1, bx2.B - hh, 2, hh); });
      gx.save(); gx.beginPath(); for (i = 0; i <= 80; i++){ var kk = i / 80 * kmx, Y = bx2.Y(p.hm * kk * kk / 2); if (i) gx.lineTo(bx2.X(kk), Y); else gx.moveTo(bx2.X(kk), Y); }
      gx.strokeStyle = "#13233a"; gx.lineWidth = 2; gx.stroke();
      gx.beginPath(); gx.rect(bx2.L, bx2.T, bx2.R - bx2.L, bx2.B - bx2.T); gx.clip();
      var w0 = p.hm * p.k0 * p.k0 / 2;
      gx.strokeStyle = "#2f6fd6"; gx.lineWidth = 1.6; gx.beginPath(); gx.moveTo(bx2.X(p.k0 - 3), bx2.Y(w0 - 3 * p.vg)); gx.lineTo(bx2.X(p.k0 + 3), bx2.Y(w0 + 3 * p.vg)); gx.stroke();
      gx.strokeStyle = "#d33a3a"; gx.setLineDash([5, 4]); gx.beginPath(); gx.moveTo(bx2.X(0), bx2.Y(0)); gx.lineTo(bx2.X(p.k0), bx2.Y(w0)); gx.stroke(); gx.setLineDash([]);
      gx.restore();
      S.draw.dot(g, bx2.X(p.k0), bx2.Y(w0), 5, "#13233a");
      zT(S, g, "pente v_g", bx2.L + 6, bx2.T + 6, {size:zfz(g, 10.5), color:"#2f6fd6", align:"left"});
      zT(S, g, "pente v_φ", bx2.L + 6, bx2.T + 20, {size:zfz(g, 10.5), color:"#d33a3a", align:"left"});

      /* ---- afficheurs ---- */
      var ps = p.tend > 3000, tu = ps ? "ps" : "fs", tf = ps ? 1e-3 : 1;
      ro.set(0, zN(TAU / p.k0, 2) + " nm");
      ro.set(1, zsci(p.vg * 1e6, 2, true) + " m/s");
      ro.set(2, zsci(p.vp * 1e6, 2, true) + " m/s");
      var nb2 = phase === "build" ? Nsh : nS.value;
      ro.set(3, nb2 === 1 ? "infinie (onde plane)" : zN(sg, 2) + " nm");
      ro.set(4, zN(tfs * tf, tfs * tf < 10 ? 2 : 1) + " " + tu);
      if (phase === "build" || nb2 < 31) nt.set(nb2 === 1 ? "Une seule onde plane : |ψ| est le même partout, la particule n'est localisée nulle part." :
        "Avec " + nb2 + " ondes planes de k voisins, elles s'additionnent près du départ et se détruisent ailleurs" + (nb2 < 31 ? " ; avec peu d'ondes, le motif se répète tous les 2π/Δk = " + zN(TAU / C.dk, 0) + " nm." : "."), "warn");
      else nt.set("Le centre (bleu) avance à v_g, la crête (rouge) deux fois moins vite : les crêtes glissent vers l'arrière du paquet. Étalement : σ(t) = σ₀√(1 + (t/τ)²), τ = 2mσ₀²/ħ = " + zN(p.tau * tf, 2) + " " + tu + ".", "ok");
    });
  }
});

/* =====================================================================
   2. Paquet d'ondes 2D contre une fente, deux fentes, un réseau (pq03)
   Schéma explicite de Visscher (parties réelle et imaginaire décalées d'un demi-pas),
   unités de grille : ħ = mₑ = 1, maille 0,1 nm, pas de temps 0,25 (= 0,0216 fs).
   ===================================================================== */
var F2 = {NX:240, NY:200, DX:0.1, WALL:110, WT:3, SCR:214, X0:55, SX:15, SY:45, DT:0.25, ABS:16, XA:133, NA:181};
var F2_TU = ME * 1e-20 / HB * 1e15;   /* unité de temps de grille en fs (m dx²/ħ) = 0,0864 fs */
var F2_LE = HP / Math.sqrt(2 * ME * QE) * 1e9;   /* λ (nm) = 1,2264/√E(eV) pour l'électron (non relativiste) */
function f2Mask(kind, d, a){
  /* tableau NY : 1 = ouvert dans le mur */
  var o = new Uint8Array(F2.NY), c = F2.NY / 2, w = Math.round(a / F2.DX), cs = [];
  if (kind === "une") cs = [0];
  else if (kind === "deux") cs = [-d / 2, d / 2];
  else cs = [-2 * d, -d, 0, d, 2 * d];
  cs.forEach(function(y){ var j0 = Math.round(c + y / F2.DX - w / 2); for (var j = j0; j < j0 + w; j++) if (j >= 0 && j < F2.NY) o[j] = 1; });
  return o;
}
SFA.sim({
  id:"pq-paquet-2d-fentes", ch:"pq03", tag:"Diffraction",
  titre:"Un paquet d'ondes de matière contre une fente, deux fentes, un réseau",
  resume:"Un paquet d'électrons en 2D fonce vers un mur percé : il se diffracte, se partage entre les ouvertures et ses morceaux interfèrent.",
  but:"Regarde le paquet frapper le mur : une petite partie passe, se diffracte et ses morceaux interfèrent. Choisis une fente, deux fentes ou un réseau, change l'écart et l'énergie, et glisse sur la scène pour tourner la vue.",
  aRetenir:"Derrière deux fentes, les morceaux du paquet interfèrent : maxima dans les directions sin θ = nλ/d, avec λ = h/p.",
  piege:"Le paquet ne se coupe pas en deux électrons : c'est une seule onde de probabilité qui passe par les deux fentes.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 330 : 420), g = k.canvas(phone ? 200 : 190);
    var mode = "deux";
    var oS = k.seg("Mur", [["une", "Une fente"], ["deux", "Deux fentes"], ["reseau", "Réseau (5 fentes)"]], "deux", function(v){ mode = v; showSl(); restart(); });
    var dS = k.slider("Écart entre fentes d", 2, 4, 0.1, 3, "nm", function(){ restart(); });
    var aS = k.slider("Largeur de la fente a", 1, 3, 0.1, 2, "nm", function(){ restart(); });
    var eS = k.slider("Énergie de l'électron E", 0.5, 3, 0.1, 1, "eV", function(){ restart(); });
    var amT = k.toggle("Relief amplifié ×4 derrière le mur", true);
    k.button("Relancer le paquet", function(){ restart(); }, true);
    var ro = k.readouts(["Longueur d'onde λ = h/p", "Ouverture", "Premier maximum (sin θ = λ/d)", "Probabilité passée", "Temps t"]);
    var nt = k.note("", "ok");
    function showSl(){ dS.el.parentNode.style.display = mode === "une" ? "none" : ""; aS.el.parentNode.style.display = mode === "une" ? "" : "none"; }
    showSl();
    var NX = F2.NX, NY = F2.NY, N = NX * NY, NA = F2.NA;
    var R = new Float64Array(N), I = new Float64Array(N), T1 = new Float64Array(N), M = new Float64Array(N), Wm = new Uint8Array(N);
    var ang = new Float64Array(NA), CS = new Float64Array(NA * NY), SN = new Float64Array(NA * NY);
    var st = {n:0, k0:0, N0:1, absR:0, done:0, op:null};
    for (var j0 = 0; j0 < NY; j0++) for (var i0 = 0; i0 < NX; i0++){
      var dd = Math.min(i0, NX - 1 - i0, j0, NY - 1 - j0), m = 1;
      if (dd < F2.ABS){ var u = (F2.ABS - dd) / F2.ABS; m = 1 - 0.06 * u * u; }
      M[j0 * NX + i0] = m;
    }
    function aOpen(){ return mode === "une" ? aS.value : 0.6; }
    function lam(){ return F2_LE / Math.sqrt(eS.value); }
    function restart(){
      var op = f2Mask(mode, dS.value, aOpen()), i, j, a;
      st.op = op;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) Wm[j * NX + i] = (i >= F2.WALL && i < F2.WALL + F2.WT && !op[j]) ? 1 : 0;
      var k0 = TAU / (lam() / F2.DX), El = 1 - Math.cos(k0), n0 = 0, cy = NY / 2;
      st.k0 = k0;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++){
        var id = j * NX + i, env = Math.exp(-Math.pow(i - F2.X0, 2) / (4 * F2.SX * F2.SX) - Math.pow(j - cy, 2) / (4 * F2.SY * F2.SY));
        var ph = k0 * (i - F2.X0);
        R[id] = Wm[id] ? 0 : env * Math.cos(ph); I[id] = Wm[id] ? 0 : env * Math.sin(ph - El * F2.DT / 2);
        n0 += R[id] * R[id] + I[id] * I[id];
      }
      /* table des ondes planes de sortie : k_y = k₀ sin θ, θ de −90° à 90° */
      for (a = 0; a < NA; a++){ var ky = k0 * Math.sin((a / (NA - 1) - 0.5) * PI); for (j = 0; j < NY; j++){ CS[a * NY + j] = Math.cos(ky * (j - cy)); SN[a * NY + j] = Math.sin(ky * (j - cy)); } }
      ang = new Float64Array(NA);
      st.N0 = n0; st.n = 0; st.absR = 0; st.done = 0;
      k.redraw();
    }
    function Hf(f, out){
      for (var j = 0; j < NY; j++){
        var r = j * NX;
        for (var i = 0; i < NX; i++){
          var id = r + i; if (Wm[id]){ out[id] = 0; continue; }
          var s = -4 * f[id];
          if (i > 0) s += f[id - 1]; if (i < NX - 1) s += f[id + 1];
          if (j > 0) s += f[id - NX]; if (j < NY - 1) s += f[id + NX];
          out[id] = -0.5 * s;
        }
      }
    }
    function step(){
      var dt = F2.DT, id, j, a;
      Hf(I, T1); for (id = 0; id < N; id++) R[id] += dt * T1[id];
      Hf(R, T1); for (id = 0; id < N; id++) I[id] -= dt * T1[id];
      for (id = 0; id < N; id++){
        var m = M[id]; if (m === 1) continue;
        if (id % NX > F2.WALL){ st.absR += (R[id] * R[id] + I[id] * I[id]) * (1 - m * m); }
        R[id] *= m; I[id] *= m;
      }
      /* directions de sortie : transformée de Fourier en y sur la colonne XA, accumulée dans le temps */
      if (st.n % 2 === 0){
        for (a = 0; a < NA; a++){
          var sr = 0, si = 0, o = a * NY;
          for (j = 0; j < NY; j++){ var q = j * NX + F2.XA, cc = CS[o + j], sn = SN[o + j]; sr += R[q] * cc + I[q] * sn; si += I[q] * cc - R[q] * sn; }
          ang[a] += sr * sr + si * si;
        }
      }
      st.n++;
    }
    function passed(){
      var s = 0;
      for (var j = 0; j < NY; j++) for (var i = F2.WALL + F2.WT; i < NX; i++){ var id = j * NX + i; s += R[id] * R[id] + I[id] * I[id]; }
      return (s + st.absR) / st.N0;
    }
    function left(){ var s = 0; for (var id = 0; id < N; id++) s += R[id] * R[id] + I[id] * I[id]; return s / st.N0; }
    restart();
    var v = new Z3(); v.a = 0.55; v.b = 0.6; v.f = 34; v.set();
    zorbit(c, v, k, [0.25, 1.25]);
    var hold = 0, tex = document.createElement("canvas"); tex.width = NX; tex.height = NY;
    var tctx = tex.getContext("2d"), img = tctx.createImageData(NX, NY), Pd = 0, Lf = 1;
    var lp = k.loop(function(dt, t){
      if (st.done){ hold += dt; if (hold > 2.2){ hold = 0; restart(); } }
      else {
        var nst = Math.max(2, Math.min(7, Math.round(2.3 / st.k0)));
        for (var s = 0; s < nst; s++) step();
        if (st.n % 12 < nst){ Pd = passed(); Lf = left(); }
        if (Lf < 0.03 || st.n > 9000) st.done = 1;
      }
      if (!v.user){ v.a = 0.55 + 0.1 * Math.sin(t * 0.2); v.set(); }
      k.redraw();
    });
    lp.play();
    var SXs = 12 / NX, SZs = 10 / NY;
    function WX(i){ return -6 + i * SXs; }
    function WZ(j){ return -5 + j * SZs; }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, i, j, id, amp = amT.value ? 4 : 1, l = lam(), d = mode === "une" ? 0 : dS.value;
      zlab(ctx, W, H, "#1b2640", "#080d18");
      v.sc = Math.min(W / (phone ? 15.5 : 14.2), H / 8.2); v.cx = W * 0.5; v.cy = H * (phone ? 0.5 : 0.52);
      var leftNear = v.rot(-6, 0, 0)[2] > v.rot(6, 0, 0)[2], zNear = v.rot(0, 0, 1)[2] > v.rot(0, 0, -1)[2];
      var op = st.op, xw0 = WX(F2.WALL), xw1 = WX(F2.WALL + F2.WT) + 0.02, xs = WX(F2.SCR) + 0.05;
      function gun(){ v.clear(); v.cyl([-7.6, 0.55, 0], [-6.5, 0.55, 0], 0.5, 16, "#6b7a8e", {cap1:"#0b0f16"}); v.box(-7.3, -0.75, -0.25, -6.8, 0.1, 0.25, "#4a5566"); v.render(ctx); }
      function wall(){
        v.clear(); var jj = 0;
        while (jj < NY){
          if (op[jj]){ jj++; continue; }
          var j1 = jj; while (j1 < NY && !op[j1]) j1++;
          v.box(xw0, 0, WZ(jj), xw1, 1.15, WZ(j1), "#9aa6b8", {line:"#c3ccd8"});
          jj = j1;
        }
        v.render(ctx);
      }
      function screen(){
        v.clear();
        v.box(xs, 0, -5, xs + 0.14, 2.3, 5, "#173323", {afterFace:4, after:function(cx2){
          cx2.save(); cx2.beginPath();
          for (j = 0; j < NY; j++){ var q0 = j * NX + F2.SCR, rh = (R[q0] * R[q0] + I[q0] * I[q0]) * amp, q = v.p(xs, 0.06 + Math.min(2.1, 9 * rh), WZ(j)); if (j) cx2.lineTo(q.x, q.y); else cx2.moveTo(q.x, q.y); }
          cx2.strokeStyle = "#7dffb0"; cx2.lineWidth = 1.8; cx2.shadowColor = "#3dff8a"; cx2.shadowBlur = 8; cx2.stroke(); cx2.restore();
        }});
        v.render(ctx);
      }
      /* socle */
      v.clear(); v.box(-6.4, -0.75, -5.4, 6.6, -0.02, 5.4, "#2a3346", {cols:[null, null, null, "#1a2132"]}); v.render(ctx);
      if (!leftNear) gun();
      /* plan texturé : couleur = phase, luminosité = √densité */
      var D = img.data;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++){
        id = j * NX + i; var p4 = ((NY - 1 - j) * NX + i) * 4;
        if (Wm[id]){ D[p4] = 120; D[p4 + 1] = 130; D[p4 + 2] = 145; D[p4 + 3] = 255; continue; }
        var rh = (R[id] * R[id] + I[id] * I[id]) * (i > F2.WALL ? amp : 1), b = Math.min(1, Math.sqrt(rh) * 1.25);
        var col = zphc(Math.atan2(I[id], R[id]));
        D[p4] = 12 + col[0] * b; D[p4 + 1] = 18 + col[1] * b; D[p4 + 2] = 32 + col[2] * b; D[p4 + 3] = 255;
      }
      tctx.putImageData(img, 0, 0);
      var A0 = v.p(-6, 0, -5), A1 = v.p(6, 0, -5), A2 = v.p(-6, 0, 5), dpr = ctx.canvas.width / W;
      ctx.save(); ctx.setTransform(dpr * (A1.x - A0.x) / NX, dpr * (A1.y - A0.y) / NX, dpr * (A0.x - A2.x) / NY, dpr * (A0.y - A2.y) / NY, dpr * A2.x, dpr * A2.y);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(tex, 0, 0); ctx.restore();
      /* directions des maxima prévus, au sol */
      if (mode !== "une" && l < d){
        var L0 = (F2.SCR - F2.WALL - F2.WT) * F2.DX;
        ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "rgba(255,230,120,.75)"; ctx.lineWidth = 1.3;
        [-1, 1].forEach(function(n){
          var th = Math.asin(n * l / d), yy = L0 * Math.tan(th), jy = NY / 2 + yy / F2.DX;
          var xe = jy < 0 || jy > NY ? WX(F2.WALL + F2.WT) + (NY / 2 * F2.DX) / Math.abs(Math.tan(th)) * 10 * SXs : xs, je = Math.max(0, Math.min(NY, jy));
          var q0 = v.p(xw1, 0.01, 0), q1 = v.p(xe, 0.01, WZ(je)); ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q1.x, q1.y); ctx.stroke();
        });
        ctx.restore();
      }
      /* relief : profils le long de x, en deux moitiés (de part et d'autre du mur) */
      var rows = [], Hs = 1.5, stp = phone ? 4 : 3;
      for (j = 2; j < NY; j += phone ? 5 : 4) rows.push(j);
      if (!zNear) rows.reverse();
      function relief(i0, i1){
        ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
        rows.forEach(function(jr){
          var z = WZ(jr), pts = [], any = false;
          for (i = i0; i <= i1; i += stp){
            id = jr * NX + Math.min(i, NX - 1); var rh = Wm[id] ? 0 : (R[id] * R[id] + I[id] * I[id]) * (i > F2.WALL ? amp : 1);
            var h = Hs * Math.min(1.7, rh); if (h > 0.025) any = true;
            pts.push([i, h, Math.atan2(I[id], R[id])]);
          }
          if (!any) return;
          ctx.beginPath(); var b0 = v.p(WX(pts[0][0]), 0, z); ctx.moveTo(b0.x, b0.y);
          pts.forEach(function(q){ var pp = v.p(WX(q[0]), q[1], z); ctx.lineTo(pp.x, pp.y); });
          var b1 = v.p(WX(pts[pts.length - 1][0]), 0, z); ctx.lineTo(b1.x, b1.y); ctx.closePath();
          ctx.fillStyle = "rgba(9,14,27,.86)"; ctx.fill();
          for (var q = 0; q < pts.length - 1; q++){
            var a = pts[q], b = pts[q + 1]; if (a[1] < 0.025 && b[1] < 0.025) continue;
            var p1 = v.p(WX(a[0]), a[1], z), p2 = v.p(WX(b[0]), b[1], z), col = zphc(a[2]);
            ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.strokeStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")"; ctx.lineWidth = phone ? 1.4 : 1.8; ctx.stroke();
          }
        });
        ctx.restore();
      }
      if (leftNear){ screen(); relief(F2.WALL + F2.WT, NX - 1); wall(); relief(0, F2.WALL); gun(); }
      else { relief(0, F2.WALL); wall(); relief(F2.WALL + F2.WT, NX - 1); screen(); }
      /* étiquettes */
      var wq = v.p((xw0 + xw1) / 2, 1.5, -4.4), sq = v.p(xs, 2.65, -3.8), gq = v.p(-7.0, 1.25, 0);
      ztag(S, c, mode === "une" ? "une fente" : mode === "deux" ? "deux fentes" : "réseau", wq.x, wq.y, {size:11});
      ztag(S, c, "écran", sq.x, sq.y, {size:11, color:"#9dffc4"});
      if (!phone) ztag(S, c, "canon à électrons", gq.x, gq.y, {size:11});
      zT(S, c, "glisse pour tourner", W - 10, 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      if (amT.value) ztag(S, c, "relief ×4 derrière le mur", 8, H - 16, {size:10.5, align:"left", color:"#ffd34d"});
      zphaseKey(S, c, W - 26, H - 38, phone ? 13 : 15);

      /* ---- graphe : directions de sortie (comme sur un écran très éloigné) ---- */
      var gx = g.ctx, GW = g.W, GH = g.H, a, am = 0, P = new Float64Array(NA);
      for (a = 0; a < NA; a++){ var th0 = (a / (NA - 1) - 0.5) * PI; P[a] = ang[a] * Math.cos(th0) * Math.cos(th0); am = Math.max(am, P[a]); }
      gx.fillStyle = "#f4f6fa"; gx.fillRect(0, 0, GW, GH);
      var ax = zframe(S, g, 6, 6, GW - 12, GH - 12, -90, 90, 0, 1.18, {sx:phone ? 45 : 15, dx:0, xl:"direction θ (°)", title:"Directions de sortie (écran très éloigné)", l:12});
      if (am > 0){
        gx.save(); gx.beginPath(); gx.moveTo(ax.X(-90), ax.Y(0));
        for (a = 0; a < NA; a++) gx.lineTo(ax.X(a / (NA - 1) * 180 - 90), ax.Y(P[a] / am));
        gx.lineTo(ax.X(90), ax.Y(0)); gx.closePath(); gx.fillStyle = "rgba(47,180,110,.25)"; gx.fill();
        gx.beginPath(); for (a = 0; a < NA; a++){ var yv = ax.Y(P[a] / am); if (a) gx.lineTo(ax.X(a / (NA - 1) * 180 - 90), yv); else gx.moveTo(ax.X(-90), yv); }
        gx.strokeStyle = "#1f9a5a"; gx.lineWidth = 2; gx.stroke(); gx.restore();
      }
      var marks = [], lab = "";
      if (mode !== "une"){ for (var n = -3; n <= 3; n++) if (Math.abs(n * l / d) < 1) marks.push(Math.asin(n * l / d) * 180 / PI); lab = "- - - maxima prévus : sin θ = nλ/d"; }
      else { for (n = -3; n <= 3; n++) if (n && Math.abs(n * l / aS.value) < 1) marks.push(Math.asin(n * l / aS.value) * 180 / PI); lab = marks.length ? "- - - minima prévus : sin θ = nλ/a" : "λ > a : pas de minimum"; }
      marks.forEach(function(th1){ var Xp = ax.X(th1); gx.save(); gx.setLineDash([4, 4]); gx.strokeStyle = "#d9a21b"; gx.lineWidth = 1.3; gx.beginPath(); gx.moveTo(Xp, ax.T); gx.lineTo(Xp, ax.B); gx.stroke(); gx.restore(); });
      zT(S, g, lab, GW - 14, phone ? 34 : 18, {size:zfz(g, 10.5), color:"#b9860f", align:"right", bg:"rgba(255,255,255,.92)"});

      /* ---- afficheurs ---- */
      ro.set(0, zN(l, 2) + " nm");
      ro.set(1, mode === "une" ? "a = " + zN(aS.value, 1) + " nm" : "d = " + zN(dS.value, 1) + " nm, a = 0,6 nm");
      if (mode === "une") ro.set(2, "—"); else ro.set(2, l < d ? "θ = " + zN(Math.asin(l / d) * 180 / PI, 1) + "°" : "aucun (λ > d)");
      ro.set(3, zN(100 * Pd, 1) + " %");
      ro.set(4, zN(st.n * F2.DT * F2_TU, 1) + " fs");
      var msg = mode === "une" ? "Une fente de largeur a : la tache centrale s'élargit quand a diminue." :
        mode === "deux" ? "Les deux morceaux qui sortent des fentes se recouvrent : là où leurs phases (couleurs) s'opposent, la densité s'annule." :
        "Avec 5 fentes, les maxima restent aux mêmes angles que pour deux fentes, mais ils sont plus fins.";
      nt.set(msg + " L'essentiel du paquet est réfléchi par le mur.", "ok");
    });
  }
});

/* =====================================================================
   3. États stationnaires : une phase qui tourne, une densité immobile (pq03)
   Puits infini de largeur L : ψₙ = √(2/L) sin(nπx/L), Eₙ = n²h²/(8mL²).
   ===================================================================== */
var ES_COL = ["#ff5a5a", "#ffb43c", "#4fd27a", "#5aa8ff"];
/* ⟨a|x|b⟩ dans le puits [0, L] (a ≠ b) */
function esXab(a, b, L){ if (a === b) return L / 2; return (a + b) % 2 ? -8 * a * b * L / (PI * PI * Math.pow(a * a - b * b, 2)) : 0; }
function esClock(S, c, x, y, r, ang, col, on, lab, sub){
  var ctx = c.ctx;
  ctx.save();
  var g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r * 1.15);
  g.addColorStop(0, "#f4f6fa"); g.addColorStop(0.55, "#9aa6b8"); g.addColorStop(1, "#3a4556");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.fill();
  var f = ctx.createRadialGradient(x, y - r * 0.3, r * 0.1, x, y, r);
  f.addColorStop(0, on ? "#ffffff" : "#d9dee6"); f.addColorStop(1, on ? "#e6ebf2" : "#aeb7c4");
  ctx.fillStyle = f; ctx.beginPath(); ctx.arc(x, y, r * 0.95, 0, TAU); ctx.fill();
  if (on){ ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1;
  for (var i = 0; i < 12; i++){ var a = i / 12 * TAU, r0 = i % 3 ? r * 0.8 : r * 0.7; ctx.beginPath(); ctx.moveTo(x + r0 * Math.cos(a), y + r0 * Math.sin(a)); ctx.lineTo(x + r * 0.9 * Math.cos(a), y + r * 0.9 * Math.sin(a)); ctx.stroke(); }
  /* aiguille : angle mathématique = phase (sens trigonométrique), l'écran a y vers le bas */
  var hx = x + r * 0.78 * Math.cos(ang), hy = y - r * 0.78 * Math.sin(ang);
  ctx.strokeStyle = on ? col : "#8a94a3"; ctx.lineWidth = Math.max(2, r * 0.13); ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(hx, hy); ctx.stroke();
  zball(ctx, x, y, r * 0.12, "#2a3446");
  ctx.restore();
  if (lab) zT(S, c, lab, x, y + r * 1.12 + 9, {size:zfz(c, 10.5), color:on ? "#eef3fb" : "#8d99ab", weight:800});
  if (sub) zT(S, c, sub, x, y + r * 1.12 + 22, {size:zfz(c, 9.5), color:on ? "#c3d0e4" : "#748196", weight:600});
}
SFA.sim({
  id:"pq-etats-stationnaires-horloges", ch:"pq03", tag:"États stationnaires",
  titre:"États stationnaires : une phase qui tourne, une densité immobile",
  resume:"Un électron dans une boîte : chaque état stationnaire tourne en phase comme une horloge, mais sa densité reste immobile, jusqu'à ce qu'on en mélange deux.",
  but:"Regarde l'onde tourner dans la boîte comme une corde à sauter : la densité au fond ne bouge pas. Mélange un deuxième état avec le curseur : la densité se met à osciller d'un bord à l'autre. Glisse sur la scène pour tourner la vue.",
  aRetenir:"Un état stationnaire évolue en e^(−iEt/ħ) : sa densité est constante ; un mélange de deux états oscille à la fréquence (E_B − E_A)/h.",
  piege:"La phase d'un seul état ne se voit pas : seule la différence de phase entre deux états fait bouger la densité.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 360 : 410), g = k.canvas(phone ? 330 : 210);
    var aS = k.seg("État A", [["1", "n = 1"], ["2", "n = 2"], ["3", "n = 3"], ["4", "n = 4"]], "1", function(){ hist = []; });
    var bS = k.seg("État B", [["1", "n = 1"], ["2", "n = 2"], ["3", "n = 3"], ["4", "n = 4"]], "2", function(){ hist = []; });
    var wS = k.slider("Part de l'état B dans le mélange", 0, 100, 1, 0, "%", function(){ hist = []; });
    var lS = k.slider("Largeur de la boîte L", 0.5, 2, 0.05, 1, "nm", function(){ hist = []; });
    k.button("Mélange 50 / 50", function(){ wS.set(50); hist = []; }, true);
    k.button("État pur", function(){ wS.set(0); hist = []; });
    var ro = k.readouts(["Énergie E_A", "Énergie E_B", "Période de la densité h/|E_B − E_A|", "Position moyenne de l'électron", "Temps t"]);
    var nt = k.note("", "ok");
    var tfs = 0, hist = [], NX = phone ? 120 : 160;
    function P(){
      var L = lS.value, a = +aS.value, b = +bS.value, w = wS.value / 100;
      if (a === b) w = 0;
      var E1 = HP * HP / (8 * ME * L * L * 1e-18) / QE;   /* eV */
      var Ea = a * a * E1, Eb = b * b * E1;
      return {L:L, a:a, b:b, ca:Math.sqrt(1 - w), cb:Math.sqrt(w), w:w, E1:E1, Ea:Ea, Eb:Eb, T1:HP / (E1 * QE) * 1e15};
    }
    function om(E){ return E * QE / HB * 1e-15; }   /* rad/fs */
    function psi(p, u, t){
      var pa = -om(p.Ea) * t, pb = -om(p.Eb) * t, sa = Math.sin(p.a * PI * u), sb = Math.sin(p.b * PI * u);
      return [p.ca * sa * Math.cos(pa) + p.cb * sb * Math.cos(pb), p.ca * sa * Math.sin(pa) + p.cb * sb * Math.sin(pb)];
    }
    function xmean(p, t){ return p.L / 2 + 2 * p.ca * p.cb * Math.cos((om(p.Eb) - om(p.Ea)) * t) * esXab(p.a, p.b, p.L); }
    var v = new Z3(); v.a = -0.5; v.b = 0.36; v.f = 26; v.set();
    zorbit(c, v, k, [-0.1, 1.2]);
    var lp = k.loop(function(dt, t){
      var p = P();
      tfs += dt * p.T1 / 4;            /* une période de l'état n = 1 en 4 s */
      hist.push([tfs, xmean(p, tfs) / p.L]); while (hist.length && tfs - hist[0][0] > p.T1 * 2.2) hist.shift();
      if (!v.user){ v.a = -0.5 + 0.14 * Math.sin(t * 0.25); v.set(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var p = P(), ctx = c.ctx, W = c.W, H = c.H, i, A = 1.25;
      zlab(ctx, W, H, "#1d2843", "#0a0f1c");
      /* ---- horloges ---- */
      var ncl = 5, rc = phone ? 17 : 22, top = phone ? 30 : 36, gap = Math.min(phone ? 70 : 104, (W - 30) / ncl);
      var x0 = W / 2 - gap * (ncl - 1) / 2;
      for (i = 1; i <= 4; i++){
        var on = (i === p.a && p.ca > 0.001) || (i === p.b && p.cb > 0.001);
        esClock(S, c, x0 + (i - 1) * gap, top, rc, -om(i * i * p.E1) * tfs, ES_COL[i - 1], on, "n = " + i, zN(i * i * p.E1, 2) + " eV");
      }
      var mix = p.cb > 0.001 && p.ca > 0.001;
      var xr = x0 + 4 * gap;
      esClock(S, c, xr, top, rc, mix ? -(om(p.Eb) - om(p.Ea)) * tfs : 0, "#c9a6ff", mix, "B − A", mix ? "phase relative" : "état pur");
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.15)"; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(xr - gap / 2, top - rc - 4); ctx.lineTo(xr - gap / 2, top + rc + 22); ctx.stroke(); ctx.restore();
      /* ---- boîte en 3D ---- */
      var top3 = top + rc + (phone ? 32 : 34);
      v.sc = Math.min(W / (phone ? 10.6 : 12.5), (H - top3) / 5.0); v.cx = W * 0.5; v.cy = top3 + (H - top3) * 0.5; v.clear();
      v.box(-5.6, -2.3, -2.2, 5.6, -1.75, 2.2, "#3b4a66", {cols:[null, null, null, "#4a5b7c"]});
      /* barrières (murs de potentiel infinis) */
      v.box(-4.55, -1.75, -1.9, -4.1, 2.0, 1.9, "#d08a3c", {alpha:0.92, line:"#f0b46a"});
      v.box(4.1, -1.75, -1.9, 4.55, 2.0, 1.9, "#d08a3c", {alpha:0.92, line:"#f0b46a"});
      /* densité au fond de la boîte */
      var U = [], Rr = [], Ii = [];
      for (i = 0; i <= NX; i++){ var u = i / NX, q = psi(p, u, tfs); U.push(u); Rr.push(q[0]); Ii.push(q[1]); }
      v.face([[-4.1, -1.74, -1.9], [4.1, -1.74, -1.9], [4.1, -1.74, 1.9], [-4.1, -1.74, 1.9]], "#1a2235", {glow:true, after:function(cx2){
        cx2.save(); cx2.beginPath();
        for (var j = 0; j <= NX; j++){ var rr = Rr[j] * Rr[j] + Ii[j] * Ii[j], q = v.p(-4.1 + 8.2 * U[j], -1.74, -0.9 * rr); if (j) cx2.lineTo(q.x, q.y); else cx2.moveTo(q.x, q.y); }
        for (j = NX; j >= 0; j--){ var r2 = Rr[j] * Rr[j] + Ii[j] * Ii[j], q2 = v.p(-4.1 + 8.2 * U[j], -1.74, 0.9 * r2); cx2.lineTo(q2.x, q2.y); }
        cx2.closePath(); cx2.fillStyle = "rgba(255,170,60,.55)"; cx2.shadowColor = "#ffb14a"; cx2.shadowBlur = 12; cx2.fill(); cx2.restore();
      }});
      /* axe et onde */
      v.cyl([-4.1, 0, 0], [4.1, 0, 0], 0.02, 6, "#8090a8", {glow:true, open:true});
      for (i = 0; i < NX; i++){
        var xa = -4.1 + 8.2 * U[i], xb = -4.1 + 8.2 * U[i + 1], col = zphc(Math.atan2(Ii[i], Rr[i]));
        if (Rr[i] * Rr[i] + Ii[i] * Ii[i] < 1e-5 && Rr[i + 1] * Rr[i + 1] + Ii[i + 1] * Ii[i + 1] < 1e-5) continue;
        v.face([[xa, 0, 0], [xa, A * Rr[i], A * Ii[i]], [xb, A * Rr[i + 1], A * Ii[i + 1]], [xb, 0, 0]], "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")", {glow:true, alpha:0.9});
      }
      /* position moyenne : petite bille au fond */
      var xm = xmean(p, tfs) / p.L;
      v.sprite(-4.1 + 8.2 * xm, -1.7, 0, function(cx2, q){ zglow(cx2, q.x, q.y, 14 * q.s, "#ffffff", 0.5); zball(cx2, q.x, q.y, 5 * q.s, "#e8eef8"); }, 0.3);
      v.render(ctx);
      var lq = v.p(-4.3, 2.3, 0), rq = v.p(4.3, 2.3, 0), fq = v.p(0, -1.74, 2.0);
      if (!phone){ ztag(S, c, "mur", lq.x, lq.y, {size:10.5, color:"#ffd7a8"}); ztag(S, c, "mur", rq.x, rq.y, {size:10.5, color:"#ffd7a8"}); }
      ztag(S, c, "|ψ|² au fond de la boîte", fq.x, fq.y + 14, {size:10.5, color:"#ffcf8a"});
      zT(S, c, "glisse pour tourner", W - 10, H - 12, {size:zfz(c, 10.5), color:"rgba(210,222,240,.7)", align:"right", weight:600});
      zphaseKey(S, c, 26, H - 34, phone ? 12 : 14);

      /* ---- graphe |ψ|²(x) et position moyenne ---- */
      var gx = g.ctx, GW = g.W, GH = g.H, L = p.L;
      gx.fillStyle = "#f4f6fa"; gx.fillRect(0, 0, GW, GH);
      var wa = phone ? GW - 12 : Math.round(GW * 0.56), ha = phone ? Math.round(GH * 0.52) : GH - 12;
      var ymax = 4.2 / L;
      var ax = zframe(S, g, 6, 6, wa, ha, 0, L, 0, ymax, {sx:zstep(L, 4), dx:2, xl:"x (nm)", title:"|ψ(x, t)|² (nm⁻¹)", l:12});
      function curve(f, col, wd, dash, fill){
        gx.save(); gx.beginPath();
        for (var j = 0; j <= 200; j++){ var uu = j / 200, yy = ax.Y(Math.min(ymax, f(uu))); if (j) gx.lineTo(ax.X(uu * L), yy); else gx.moveTo(ax.X(0), yy); }
        if (fill){ gx.lineTo(ax.X(L), ax.Y(0)); gx.lineTo(ax.X(0), ax.Y(0)); gx.closePath(); gx.fillStyle = fill; gx.fill(); }
        else { gx.setLineDash(dash || []); gx.strokeStyle = col; gx.lineWidth = wd; gx.stroke(); }
        gx.restore();
      }
      var dens = function(uu){ var q = psi(p, uu, tfs); return 2 / L * (q[0] * q[0] + q[1] * q[1]); };
      curve(dens, null, 0, null, "rgba(255,160,50,.28)");
      if (p.ca > 0.001) curve(function(uu){ return 2 / L * p.ca * p.ca * Math.pow(Math.sin(p.a * PI * uu), 2); }, ES_COL[p.a - 1], 1.4, [4, 4]);
      if (p.cb > 0.001) curve(function(uu){ return 2 / L * p.cb * p.cb * Math.pow(Math.sin(p.b * PI * uu), 2); }, ES_COL[p.b - 1], 1.4, [4, 4]);
      curve(dens, "#e0662a", 2.2);
      var Xm = ax.X(xm * L); gx.save(); gx.strokeStyle = "#13233a"; gx.lineWidth = 1.5; gx.beginPath(); gx.moveTo(Xm, ax.T + 14); gx.lineTo(Xm, ax.B); gx.stroke(); gx.restore();
      zT(S, g, "x moyen", Xm, ax.T + 6, {size:zfz(g, 10.5), color:"#13233a"});
      /* x moyen au cours du temps */
      var bx = phone ? 6 : wa + 12, by = phone ? ha + 12 : 6, bw = phone ? GW - 12 : GW - wa - 18, bh = phone ? GH - ha - 18 : GH - 12;
      var span = p.T1 * 2.2, tu = span > 2000 ? 1e-3 : 1, un = tu === 1 ? "fs" : "ps";
      var t0 = Math.max(0, tfs - span), bx2 = zframe(S, g, bx, by, bw, bh, t0 * tu, (t0 + span) * tu, 0, 1, {sx:zstep(span * tu, 4), dx:1, xl:"t (" + un + ")", title:"Position moyenne / L", l:30});
      [0, 0.5, 1].forEach(function(yv){ var Y = bx2.Y(yv); gx.save(); gx.strokeStyle = "#e6eaf0"; gx.beginPath(); gx.moveTo(bx2.L, Y); gx.lineTo(bx2.R, Y); gx.stroke(); gx.restore(); zT(S, g, zN(yv, 1), bx2.L - 5, Y, {size:zfz(g, 10), color:"#5f6b7a", align:"right", weight:600}); });
      if (hist.length > 1){
        gx.save(); gx.beginPath();
        hist.forEach(function(h, j){ var X = bx2.X(h[0] * tu), Y = bx2.Y(h[1]); if (j) gx.lineTo(X, Y); else gx.moveTo(X, Y); });
        gx.strokeStyle = "#7a4fd6"; gx.lineWidth = 2; gx.stroke(); gx.restore();
      }

      /* ---- afficheurs ---- */
      var dE = Math.abs(p.Eb - p.Ea), tf = p.T1 > 2000 ? 1e-3 : 1;
      ro.set(0, "n = " + p.a + " : " + zN(p.Ea, 3) + " eV");
      ro.set(1, "n = " + p.b + " : " + zN(p.Eb, 3) + " eV");
      ro.set(2, mix ? zN(HP / (dE * QE) * 1e15, 2) + " fs" : "infinie (état pur)");
      ro.set(3, zN(xm * L, 3) + " nm");
      ro.set(4, zN(tfs, tfs < 10 ? 2 : 1) + " fs");
      if (!mix) nt.set("État stationnaire n = " + (p.ca > 0.001 ? p.a : p.b) + " : l'onde tourne en bloc (horloge à " + zN(HP / ((p.ca > 0.001 ? p.Ea : p.Eb) * QE) * 1e15, 2) + " fs par tour), mais |ψ|² au fond de la boîte ne bouge pas.", "ok");
      else if ((p.a + p.b) % 2 === 0) nt.set("États A et B de même parité : |ψ|² change de forme mais reste symétrique, la position moyenne reste au milieu de la boîte.", "warn");
      else nt.set("Quand l'aiguille B − A pointe vers la droite (phases égales), la densité penche à gauche ; vers la gauche, elle penche à droite. La position moyenne oscille entre " + zN(p.L / 2 - Math.abs(2 * p.ca * p.cb * esXab(p.a, p.b, p.L)), 3) + " et " + zN(p.L / 2 + Math.abs(2 * p.ca * p.cb * esXab(p.a, p.b, p.L)), 3) + " nm.", "ok");
    });
  }
});

/* =====================================================================
   4. Chambre à brouillard (pq04)
   Unités internes : cm (1 cm = 1/3 d'unité de scène). Rayon de courbure r = p/(|q|B) : r (cm) = p (MeV/c) / (2,998 |z| B (T)).
   ===================================================================== */
var CB = {S:1 / 3, X:8, Z:5.5, H:7};
var CB_TA = 5.49, CB_PA = Math.sqrt(2 * MAC2 * CB_TA + CB_TA * CB_TA);   /* α de l'américium 241 (et du radon 222) */
var CB_RA = 0.318 * Math.pow(CB_TA, 1.5);                                 /* règle de Geiger : portée dans l'air (cm) */
var CB_PMU = 4000;                                                         /* muon cosmique typique : 4 GeV/c */
function cbPe(T){ return Math.sqrt(T * T + 2 * T * MEC2); }               /* p (MeV/c) d'un électron d'énergie cinétique T (MeV) */
function cbR(p, z, B){ return B > 0 ? p / (2.99792458 * Math.abs(z) * B) : Infinity; }   /* cm */
/* énergie d'un β du ⁹⁰Sr (Q = 0,546 MeV) ou de son descendant ⁹⁰Y (Q = 2,28 MeV) : forme simplifiée √u (1 − u)² */
function cbBetaT(){
  var Q = Math.random() < 0.5 ? 0.546 : 2.28;
  for (var i = 0; i < 200; i++){ var u = Math.random(); if (Math.random() * 0.33 < Math.sqrt(u) * (1 - u) * (1 - u)) return Math.max(0.03, u * Q); }
  return 0.3 * Q;
}
var CB_SCR = {
  aucun:{nom:"aucun écran", col:null, stopA:false, stopB:false},
  papier:{nom:"feuille de papier", col:"#f2efe6", stopA:true, stopB:false},
  alu:{nom:"aluminium 5 mm", col:"#c4ccd6", stopA:true, stopB:true},
  plomb:{nom:"plomb 5 mm", col:"#59606b", stopA:true, stopB:true}
};
/* <v8 pq-chambre-brouillard> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la chambre à brouillard en coupe, que l'on tourne ; les traces naissent goutte après goutte sur la plaque noire ; en dessous, les trois signatures */
var Q = D.Q, H = 620, CA = "#c85a00", CE = "#1a5fa8", CM = "#0f7a5c";
SFA.sim({
  id:"pq-chambre-brouillard", ch:"pq04", tag:"Mesure de la position",
  titre:"Chambre à brouillard : voir la trace d'une particule",
  resume:"Dans une vapeur d'alcool sursaturée, chaque particule chargée laisse une traînée de gouttelettes : traits épais des α, fils sinueux des β, longues traces des muons cosmiques.",
  but:"Regarde les traces naître sur la plaque froide. Glisse la source pour la déplacer, change de source ou d'écran, allume le champ magnétique, et glisse ailleurs pour tourner la chambre.",
  aRetenir:"Une trace est une suite de mesures de position : chaque gouttelette marque un endroit où la particule a ionisé la vapeur.",
  piege:"Les α sont les plus ionisants mais les moins pénétrants : une feuille de papier les arrête, et le champ magnétique les courbe à peine.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, prise = false, orb = Q.orbite(c);
    var srcS = k.seg("Source", [["a", "Américium 241 (α)"], ["b", "Strontium 90 (β)"], ["0", "Aucune"]], "a", stop), scS = k.seg("Écran devant la source", [["aucun", "Aucun"], ["papier", "Papier"], ["alu", "Alu 5 mm"], ["plomb", "Plomb 5 mm"]], "aucun", stop), bS = k.slider("Champ magnétique B (vertical)", 0, 1, 0.05, 0, "T", stop);
    k.button("Effacer les traces", function(){ stop(); live = []; cnt = {a:0, b:0, m:0}; }, true);
    var demo = D.demo(k, function(){ bS.set(0); src = {x:-5, z:0.5}; live = []; orb.remet(); drive(0); }), ro = k.readouts(["Rayonnement de la source", "Portée dans l'air", "Rayon de courbure de l'α", "Rayon de courbure d'un β de 1 MeV", "Traces comptées α · β · μ"]), nt = D.note(k);
    var live = [], cnt = {a:0, b:0, m:0}, src = {x:-5, z:0.5}, acc = {s:0, m:0, r:0};
    function stop(){ if (demo.on){ demo.stop(); live = []; cnt = {a:0, b:0, m:0}; } }
    /* ---- une trace : gouttelettes [x, y, z, taille, retard] en cm ; R = tirage au sort, o = {B, ecran, src, v (vitesse de tracé), T} ---- */
    function dans(x, z){ return Math.abs(x) < CB.X - 0.2 && Math.abs(z) < CB.Z - 0.2; }
    function gauss(R){ return Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(6.2832 * R()); }
    function trace(ty, x, z, ang, o, R){ var B = o.B || 0, y = o.y != null ? o.y : 0.45 + R() * 0.6, dx = Math.cos(ang), dz = Math.sin(ang), d = [], L = 0, i, sc = CB_SCR[o.ecran || "aucun"], P = o.src; x += 0.25 * dx * (P ? 1 : 0); z += 0.25 * dz * (P ? 1 : 0);
      function touche(x0, z0, x1, z1){ if (!P) return false; var xs = P.x + 1.5; if ((x0 - xs) * (x1 - xs) > 0) return false; return Math.abs(z0 + (z1 - z0) * (xs - x0) / ((x1 - x0) || 1e-9) - P.z) < 2.25; }
      function tourne(s){ var nx = dx - dz * s, nz = dz + dx * s, l = Math.hypot(nx, nz); dx = nx / l; dz = nz / l; }
      if (ty === "a"){ var Rg = CB_RA * (0.96 + 0.08 * R()), r = cbR(CB_PA, 2, B); while (L < Rg){ var x1 = x + dx * 0.04, z1 = z + dz * 0.04; if ((sc.stopA && touche(x, z, x1, z1)) || !dans(x1, z1)) break; x = x1; z = z1; L += 0.04; if (isFinite(r)) tourne(0.04 / r); var g = 1 + 0.9 * Math.pow(L / Rg, 4); for (i = 0; i < 2; i++) d.push([x + (R() + R() - 1) * 0.13, y + (R() - 0.5) * 0.10, z + (R() + R() - 1) * 0.13, (0.72 + 0.42 * R()) * g, L / (o.v || 12)]); } if (L < 0.2) return null; }
      else if (ty === "b"){ var T = o.T || cbBetaT(), n = 0, vy = 0; while (T > 0.012 && n < 900){ var p = cbPe(T), bt = p / (T + MEC2), th = 13.6 / (bt * p) * Math.sqrt(0.1 / 30390); tourne(Math.tan(D.clamp(gauss(R) * th, -1.2, 1.2))); var rb = cbR(p, 1, B); if (isFinite(rb)) tourne(-0.1 / rb); var x2 = x + dx * 0.1, z2 = z + dz * 0.1; if ((sc.stopB && touche(x, z, x2, z2)) || !dans(x2, z2)) break; x = x2; z = z2; L += 0.1; n++; vy = (vy + gauss(R) * th * 0.5) * 0.9; y = D.clamp(y + vy * 0.1, 0.25, 1.4); T -= 0.0022 / (bt * bt) * 0.1; var nd = 0.2 / (bt * bt) * 1.5; nd = Math.floor(nd) + (R() < nd % 1 ? 1 : 0); for (i = 0; i < nd; i++) d.push([x + (R() - 0.5) * 0.05, y, z + (R() - 0.5) * 0.05, 0.9 + R() * 0.35, L / (o.v || 22)]); } if (d.length < 3) return null; }
      else { var rm = cbR(CB_PMU, 1, B), q = R() < 0.55 ? 1 : -1; while (dans(x, z) && L < 80){ x += dx * 0.2; z += dz * 0.2; L += 0.2; if (isFinite(rm)) tourne(q * 0.2 / rm); for (i = 0; i < (R() < 0.6 ? 2 : 1); i++) d.push([x + (R() - 0.5) * 0.2, y + (R() - 0.5) * 0.03, z + (R() - 0.5) * 0.05, 0.95 + R() * 0.35, L / (o.v || 30)]); } if (d.length < 10) return null; }
      return {ty:ty, d:d, vie:(ty === "a" ? 1.9 : 2.4) + (o.v ? 1.2 : 0), t0:0}; }
    function bord(R){ var s = Math.floor(R() * 4), u = R() * 2 - 1, e = (R() - 0.5) * 1.5; return s === 0 ? [-CB.X + 0.3, u * 4.6, e] : s === 1 ? [CB.X - 0.3, u * 4.6, Math.PI + e] : s === 2 ? [u * 7, -CB.Z + 0.3, Math.PI / 2 + e] : [u * 7, CB.Z - 0.3, -Math.PI / 2 + e]; }
    /* ---- démo : les traces sont tirées une fois pour toutes, rangées par heure de naissance ---- */
    var SD = 4711; function rs(){ SD = (SD * 16807) % 2147483647; return SD / 2147483647; }
    var EV = (function(){ var L = [], t, i, m, P = {x:-5, z:0.5}; function add(t, tr){ if (tr){ tr.t0 = t; L.push(tr); } } function al(a, b, pas, e, j){ for (t = a, i = 0; t < b; t += pas, i++) add(t, trace("a", P.x, P.z, ((i * 0.618 + (j || 0)) % 1 - 0.5) * 1.9, {src:P, ecran:e}, rs)); }
      al(-1.6, 3.4, 0.62); add(0.5, trace("m", -7.7, -3.6, 0.36, {}, rs)); add(2.0, trace("m", 7.7, 3.2, 3.55, {}, rs)); add(3.7, trace("m", 7.7, -3.9, 2.62, {v:6, y:0.7}, rs)); al(4.6, 7.4, 0.95, "aucun", 0.3);
      al(7.7, 11.3, 0.40, "aucun", 0.1); for (t = 11.7, i = 0; t < 15.3; t += 0.42, i++) add(t, trace("b", P.x, P.z, ((i * 0.618) % 1 - 0.5) * 1.5, {src:P, T:[0.24, 0.13, 0.50, 0.10, 0.18, 0.30, 0.14, 0.75, 0.11][i % 9]}, rs));
      [[-7.7, 2.6, -0.42], [7.7, 0.4, 2.95], [-3.4, -5.2, 1.18], [-7.7, -2.2, 0.12], [5.6, 5.2, -2.1]].forEach(function(m, j){ add(15.8 + j * 0.72, trace("m", m[0], m[1], m[2], {}, rs)); });
      al(19.3, 22.6, 0.34, "papier"); al(23.0, 27.4, 0.55, "aucun", 0.5); add(24.0, trace("m", -7.7, 4.2, -0.5, {v:9}, rs)); add(25.6, trace("m", 7.7, -1.2, 2.8, {v:9}, rs)); return L; })();
    function drive(t){ srcS.set(t < 11.6 ? "a" : t < 15.6 ? "b" : t < 19.2 ? "0" : "a"); scS.set(t > 19.2 && t < 22.8 ? "papier" : "aucun"); }
    var TI = [[0, "Peut-on voir une particule ?"],
      [3.4, "Elle laisse des gouttelettes", ["la vapeur d'alcool se condense sur son passage", "l'alcool se condense sur son passage"]],
      [7.6, [["Alpha : ", 0], ["trait court, épais", CA]], ["toutes les traces font environ 4 cm"]],
      [11.6, [["Électron : ", 0], ["fin, sinueux", CE]], ["il est léger : chaque choc le dévie"]],
      [15.6, [["Muon : ", 0], ["long et droit", CM]], ["une particule venue du ciel"]],
      [19.2, "Un papier arrête les alphas"],
      [22.9, "On voit la trace, pas elle", ["chaque goutte est une mesure de position"]]];
    /* ---- géométrie : 10 cm = 1 unité ---- */
    var PA = 0.82, PB = 0.57, CP = 0.225, HV = 0.60;
    c.pointer(function(type, q){ var p = V.pt(q), s = G.s, h = s && srcS.value !== "0" && Math.hypot(p.x - s[0], p.y - s[1]) < 26; if (orb.geste(type, p, h || p.y > 440)) return; if (type === "move"){ c.cv.style.cursor = h ? "move" : p.y < 440 ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); prise = true; } if (prise && type === "drag" && G.Y){ var z = G.Y.inv(p.x, p.y, CP + 0.13); src = {x:D.clamp(z[0] * 10, -7, 3.5), z:D.clamp(z[1] * 10, -3.2, 3.2)}; } if (type === "up") prise = false; });
    function verre(x, Y, P, al){ Y.poly(x, P, Y.n ? "#9cc3ee" : "#ffffff", al); x.save(); x.strokeStyle = Y.n ? "rgba(170,205,245,.75)" : "rgba(255,255,255,.95)"; x.lineWidth = 1.8; x.beginPath(); P.forEach(function(p, i){ var q = Y.I(p[0], p[1], p[2]); x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.stroke(); x.restore(); }
    function bobine(x, Y, dev){ var A = 1.00, B = 0.75, L = dev ? [[[-A, B], [A, B]], [[A, B], [A, -B]]] : [[[-A, B], [-A, -B]], [[-A, -B], [A, -B]]]; for (var i = 0; i < 3; i++) L.forEach(function(s){ Y.tige(x, [s[0][0], s[0][1], 0.05 + i * 0.045], [s[1][0], s[1][1], 0.05 + i * 0.045], 0.05, Y.n ? "#b8692a" : "#d98436"); }); }
    function decor(x, Y, B){ var n = Y.n, i; Y.socle(x, -1.06, 1.06, -0.81, 0.81, {sol:"parquet", ep:0.09}); if (B > 0) bobine(x, Y, 0);
      Y.poly(x, [[-0.93, -0.68, 0], [1.02, -0.62, 0], [1.02, 0.76, 0], [-0.88, 0.76, 0]], n ? "#000814" : "#4a3520", 0.20);
      Y.boite(x, -0.93, -0.68, 0, 1.86, 1.36, 0.20, n ? ["#aebfd6", "#8096b4", "#6d83a2"] : ["#ffffff", "#e9eff6", "#d5dfea"]);
      /* coupe : blocs de neige carbonique sous la plaque */
      var gl = n ? "#6fa5d6" : "#a9d9f7", fo = n ? "#22405f" : "#4d86b4"; Y.poly(x, [[-0.85, 0.68, 0.03], [0.85, 0.68, 0.03], [0.85, 0.68, 0.165], [-0.85, 0.68, 0.165]], fo); for (i = 0; i < 8; i++) Y.poly(x, [[-0.83 + i * 0.209, 0.68, 0.035], [-0.645 + i * 0.209, 0.68, 0.035], [-0.645 + i * 0.209, 0.68, 0.13 + 0.03 * ((i * 7) % 2)], [-0.83 + i * 0.209, 0.68, 0.13 + 0.03 * ((i * 5 + 1) % 2)]], i % 2 ? gl : D.shade(gl, n ? 0.1 : 0.35));
      Y.poly(x, [[0.93, -0.60, 0.03], [0.93, 0.60, 0.03], [0.93, 0.60, 0.165], [0.93, -0.60, 0.165]], D.shade(fo, -0.15)); for (i = 0; i < 6; i++) Y.poly(x, [[0.93, -0.585 + i * 0.198, 0.035], [0.93, -0.41 + i * 0.198, 0.035], [0.93, -0.41 + i * 0.198, 0.13 + 0.03 * ((i * 3) % 2)], [0.93, -0.585 + i * 0.198, 0.13 + 0.03 * ((i + 1) % 2)]], D.shade(gl, i % 2 ? -0.10 : 0.08));
      /* plaque noire, vitres du fond, feutre, lampe */
      Y.boite(x, -PA, -PB, 0.20, 2 * PA, 2 * PB, 0.025, ["#171d28", "#0d1119", "#0a0d14"]); Y.plan(x, [-PA, -PB, CP], [2 * PA, 0, 0], [0, 2 * PB, 0], function(y){ var g = y.createLinearGradient(0, 0, 0, 1); g.addColorStop(0, "rgba(255,246,214,.34)"); g.addColorStop(0.35, "rgba(190,210,240,.13)"); g.addColorStop(1, "rgba(150,180,220,.05)"); y.fillStyle = g; y.fillRect(0, 0, 1, 1); });
      verre(x, Y, [[-PA, -PB, CP], [PA, -PB, CP], [PA, -PB, HV], [-PA, -PB, HV]], n ? 0.10 : 0.30); verre(x, Y, [[-PA, -PB, CP], [-PA, PB, CP], [-PA, PB, HV], [-PA, -PB, HV]], n ? 0.08 : 0.22);
      var fe = n ? "#a83a3d" : "#cf4a4a"; Y.poly(x, [[-PA, -PB, HV - 0.075], [PA, -PB, HV - 0.075], [PA, -PB, HV], [-PA, -PB, HV]], fe); Y.poly(x, [[-PA, -PB, HV - 0.075], [-PA, PB, HV - 0.075], [-PA, PB, HV], [-PA, -PB, HV]], D.shade(fe, -0.16));
      Y.boite(x, -0.70, -PB, CP, 1.40, 0.035, 0.035, ["#fffbe6", "#fff1b8", "#e9dca6"]); }
    /* gouttelettes d'une trace à l'âge a */
    function goutte(x, Y, tr, a, e){ var v = a < tr.vie ? 1 : Math.max(0, 1 - (a - tr.vie) / 0.9), co = tr.ty === "a" ? "255,226,178" : tr.ty === "b" ? "190,222,255" : "200,246,216", i, h = null, sk = 0.03 * Math.max(0, a); if (v <= 0) return;
      x.fillStyle = "rgba(" + co + "," + (0.95 * v).toFixed(3) + ")"; x.beginPath(); for (i = 0; i < tr.d.length; i++){ var d = tr.d[i], b = a - d[4]; if (b < 0){ if (!h) h = d; continue; } var q = Y.I(d[0] / 10, d[2] / 10, CP + Math.max(0.01, d[1] / 10 - sk)), r = d[3] * e * (0.45 + 0.55 * Math.min(1, b / 0.25)); x.moveTo(q[0] + r, q[1]); x.arc(q[0], q[1], r, 0, 6.2832); } x.fill();
      if (h){ var p = Y.I(h[0] / 10, h[2] / 10, CP + h[1] / 10); x.fillStyle = D.rad(x, p[0], p[1], 0, 13 * e, [[0, "rgba(255,255,255,1)"], [0.3, "rgba(255,246,200,.75)"], [1, "rgba(255,230,150,0)"]]); x.beginPath(); x.arc(p[0], p[1], 13 * e, 0, 6.2832); x.fill(); } }
    /* ---- les trois petites plaques de la carte ---- */
    var MI = {a:[], b:[], m:[]}; (function(){ var i, x, y, a; for (i = 0; i < 90; i++) MI.a.push([0.14 + 0.44 * i / 90 + (rs() - 0.5) * 0.02, 0.62 - 0.22 * i / 90 + (rs() - 0.5) * 0.05, 1.5 + rs() * 0.9]); x = 0.08; y = 0.72; a = -0.5; for (i = 0; i < 74; i++){ a = -0.28 + 1.05 * Math.sin(i * 0.23 + 0.6) + 0.75 * Math.sin(i * 0.41 + 2); x += 0.0155 * Math.cos(a); y += 0.020 * Math.sin(a); MI.b.push([x, y, 1.15]); } for (i = 0; i < 80; i++) MI.m.push([0.03 + 0.94 * i / 79, 0.80 - 0.58 * i / 79 + (rs() - 0.5) * 0.022, 1.2]); })();
    function render(){ var x = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(x), B = on ? 0 : +bS.value, sp = srcS.value, ec = scS.value, sc = CB_SCR[ec], i;
      Q.fond(x, c.W, c.H); var rA = cbR(CB_PA, 2, B), rB = cbR(cbPe(1), 1, B), nom = {papier:"Le papier", alu:"L'aluminium", plomb:"Le plomb"}[ec];
      if (on) Q.head(x, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (sp === "0") Q.head(x, W, [["Sans source : "], ["des muons", CM]], ["environ une trace toutes les deux secondes ici", "ils viennent du ciel"]);
      else if (sp === "a") Q.head(x, W, sc.stopA ? nom + " arrête les alphas" : [["Alpha : "], ["trait court, épais", CA]], sc.stopA ? "restent les muons, venus du ciel" : B > 0 ? "à peine courbé : rayon de " + D.fx(rA, 0) + " cm" : "portée dans l'air : environ 4,1 cm"); else Q.head(x, W, sc.stopB ? nom + " arrête les électrons" : B > 0 ? [["Le champ "], ["enroule l'électron", CE]] : [["Électron : "], ["fin, sinueux", CE]], sc.stopB ? "5 mm suffisent" : B > 0 ? "rayon de " + D.nz(rB, 2) + " cm à 1 MeV" : ec === "papier" ? "il traverse le papier" : "il est léger : chaque choc le dévie");
      var SS = Math.min((W - 12) / 3.24, 155), Y = G.Y = Q.cadre(SS, W * 0.5, mob ? 282 : 285, dk, orb, [[-1.06, -0.81, -0.1], [1.06, -0.81, -0.1], [1.06, 0.81, -0.1], [-1.06, 0.81, -0.1], [-PA, -PB, HV], [PA, -PB, HV], [PA, PB, HV], [-PA, PB, HV]], W, 82, 434), e = Y.S / 108;
      Q.scene(x, function(){ Q.calque(mem, x, W, H, "d" + (B > 0 ? 1 : 0), function(y){ decor(y, Y, B); });
        /* brume d'alcool qui descend du feutre */
        x.fillStyle = "rgba(235,244,255,.38)"; x.beginPath(); for (i = 0; i < 70; i++){ var z = HV - 0.08 - ((T0 * 0.035 + i * 0.6180) % 1) * (HV - CP - 0.08), q = Y.I(-0.78 + 1.56 * ((i * 0.7548) % 1), -0.53 + 1.06 * ((i * 0.5698) % 1), z); x.moveTo(q[0] + 1.1 * e, q[1]); x.arc(q[0], q[1], 1.1 * e, 0, 6.2832); } x.fill();
        if (on) EV.forEach(function(tr){ var a = t - tr.t0; if (a > 0 && a < tr.vie + 0.9) goutte(x, Y, tr, a, e); }); else live.forEach(function(tr){ goutte(x, Y, tr, T0 - tr.t0, e); });
        if (sp !== "0"){ var sa = src.x / 10, sb = src.z / 10, or = sp === "a" ? "#e0a92e" : "#5d97d6"; Y.disque(x, sa + 0.02, sb + 0.02, CP, 0.05, "#000000", 0.45); Y.cyl(x, sa, sb, CP, 0.018, 0.075, "#9aa6b6"); Y.cyl(x, sa, sb, CP + 0.075, 0.052, 0.055, or, {haut:D.shade(or, 0.45)}); if (sc.col){ var ep = ec === "papier" ? 0.008 : 0.05; Y.boite(x, sa + 0.15, sb - 0.225, CP, ep, 0.45, 0.16, sc.col); } G.s = Y.I(sa, sb, CP + 0.13); } else G.s = null;
        verre(x, Y, [[PA, -PB, CP], [PA, PB, CP], [PA, PB, HV], [PA, -PB, HV]], n0(dk)); verre(x, Y, [[-PA, PB, CP], [PA, PB, CP], [PA, PB, HV], [-PA, PB, HV]], n0(dk)); if (B > 0) bobine(x, Y, 1);
        /* air froid qui coule du bac */
        for (i = 0; i < 16; i++){ var u = (T0 * 0.10 + i / 16) % 1, w = (i * 0.618) % 1, f = i % 2 ? Y.I(-0.9 + 1.8 * w, 0.70 + 0.10 * u, 0.15 * (1 - u) + 0.02) : Y.I(0.95 + 0.08 * u, -0.6 + 1.2 * w, 0.15 * (1 - u) + 0.02); var rf = Y.S * (0.09 + 0.10 * u), cf = dk ? "170,195,230," : "255,255,255,"; x.fillStyle = D.rad(x, f[0], f[1], 0, rf, [[0, "rgba(" + cf + (0.62 * Math.sin(Math.PI * u)).toFixed(3) + ")"], [1, "rgba(" + cf + "0)"]]); x.beginPath(); x.arc(f[0], f[1], rf, 0, 6.2832); x.fill(); } });
      function n0(d){ return d ? 0.05 : 0.10; }
      /* étiquettes */
      var fs = mob ? 13.5 : 14.5, pf = Y.I(0.30, -PB, HV - 0.03), pn = Y.I(-0.42, 0.68, 0.10); Q.tag(x, W - (mob ? 74 : 92), mob ? 104 : 102, [["feutre imbibé", "#b8343a", fs], ["d'alcool", "#b8343a", fs]], pf[0], pf[1], W); Q.tag(x, mob ? 66 : 78, 412, [["neige carbonique", "#10305c", fs], ["−78 °C", "#1a5fa8", fs]], pn[0], pn[1], W);
      if (B > 0){ var pb = Y.I(1.0, 0.25, 0.1); Q.tag(x, W - 66, 412, [["bobine", "#10305c", fs], ["B = " + D.nz(B, 2) + " T", "#a85a00", fs]], pb[0], pb[1], W); } else if (!SFA.studio) orb.conseil(x, W - 96, 424, T0);
      if (!on && G.s) D.appel(x, G.s[0], G.s[1], 13, "#ffb347", T0);
      /* carte : trois signatures */
      var y0 = 446, w0 = W - 20, hc = H - y0 - 10; Q.carte(x, 10, y0, w0, hc); var g = 10, lw = (w0 - 24 - 2 * g) / 3, act = on ? (t < 7.6 ? "" : t < 11.6 ? "a" : t < 15.6 ? "b" : t < 19.2 ? "m" : t < 22.9 ? "a" : "") : sp === "0" ? "m" : sp, de = {a:7.6, b:11.6, m:15.6};
      [["a", "alpha", "court, épais", CA, "255,226,178"], ["b", "électron", "fin, sinueux", CE, "190,222,255"], ["m", "muon", "long, droit", CM, "200,246,216"]].forEach(function(s, j){ var X = 22 + j * (lw + g), Yh = y0 + 12, hh = 96, vu = !on || t >= de[s[0]], a = act === s[0]; D.raw(x, function(){ D.rr(x, X, Yh, lw, hh, 9); x.fillStyle = dk ? "#0b111c" : "#1b2230"; x.fill(); if (a){ x.strokeStyle = D.nt(x, s[3]); x.lineWidth = 3.4; x.stroke(); }
          if (vu){ var u = on ? D.u(t, de[s[0]], de[s[0]] + 1.1) : a ? D.u((T0 * 0.28) % 1, 0, 0.45) : 1, L = MI[s[0]], m = L.length * u; x.fillStyle = "rgb(" + s[4] + ")"; x.beginPath(); for (var i = 0; i < m; i++){ var q = L[i]; x.moveTo(X + q[0] * lw + q[2], Yh + q[1] * hh); x.arc(X + q[0] * lw, Yh + q[1] * hh, q[2], 0, 6.2832); } x.fill(); } else D.T(x, "?", X + lw / 2, Yh + hh / 2, {s:30, w:800, c:"#6d7f9a"}); });
        D.T(x, s[1], X + lw / 2, Yh + hh + 15, {s:15.5, w:800, c:s[3]}); D.T(x, vu ? s[2] : "…", X + lw / 2, Yh + hh + 33, {s:mob ? 14 : 14.5, w:700, c:D.INK}); });
      V.end();
      ro.set(0, sp === "a" ? "α de " + D.nz(CB_TA, 2) + " MeV" : sp === "b" ? "β⁻ jusqu'à 2,28 MeV (avec son fils, l'yttrium 90)" : "aucune (cosmiques, radon)"); ro.set(1, sp === "a" ? "≈ " + D.nz(CB_RA, 1) + " cm" : sp === "b" ? "plusieurs mètres" : "sans source"); ro.set(2, isFinite(rA) ? D.fx(rA, 0) + " cm" : "infini (B = 0)"); ro.set(3, isFinite(rB) ? D.fx(rB, 2) + " cm" : "infini (B = 0)");
      var n = {a:0, b:0, m:0}; if (on) EV.forEach(function(tr){ if (tr.t0 >= 0 && tr.t0 <= t) n[tr.ty]++; }); else n = cnt; ro.set(4, n.a + " · " + n.b + " · " + n.m);
      nt(sp === "a" ? (sc.stopA ? "Même une feuille de papier arrête les α : il ne reste que les muons cosmiques et quelques α du radon de l'air." : "Les α (p = " + D.fx(CB_PA, 0) + " MeV/c) ionisent beaucoup la vapeur : traces épaisses, toutes de la même longueur, environ " + D.nz(CB_RA, 1) + " cm.") : sp === "b" ? (sc.stopB ? nom + " (5 mm) arrête les β." : "β⁻ = électron émis par un noyau. " + (B > 0 ? "Le champ les enroule (charge négative), dans l'autre sens que les α." : "Léger, il est dévié à chaque collision : sa trace est sinueuse.")) : "Sans source, on voit les muons des rayons cosmiques et parfois une α du radon de l'air."); }
    function vivre(dt){ var R = Math.random, sp = srcS.value; function add(tr){ if (!tr) return; tr.t0 = T0; live.push(tr); cnt[tr.ty]++; }
      if (!live.length && !cnt.m){ var b0 = bord(R); add(trace("m", b0[0], b0[1], b0[2], {B:+bS.value}, R)); }
      acc.s += dt * 2.2; while (acc.s >= 1){ acc.s--; if (sp !== "0") add(trace(sp, src.x, src.z, (R() - 0.5) * 1.7, {src:src, ecran:scS.value, B:+bS.value}, R)); } acc.m += dt * 0.5; while (acc.m >= 1){ acc.m--; var b = bord(R); add(trace("m", b[0], b[1], b[2], {B:+bS.value}, R)); } acc.r += dt * 0.12; while (acc.r >= 1){ acc.r--; add(trace("a", (R() * 2 - 1) * 6, (R() * 2 - 1) * 3.5, R() * 6.2832, {B:+bS.value}, R)); }
      live = live.filter(function(tr){ return T0 - tr.t0 < tr.vie + 0.9; }); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else vivre(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 pq-chambre-brouillard> */

/* =====================================================================
   5. Heisenberg : serrer la position, perdre l'impulsion (pq04)
   Grilles : x ∈ [−8, 8] nm (641 points), k = p/ħ ∈ [−25, 25] nm⁻¹ (301 points), transformée de Fourier directe.
   Mesure de résolution δ : ψ → ψ(x)·exp(−(x − x_m)²/4δ²), résultat x_m tiré selon |ψ|² convolué par une gaussienne d'écart δ.
   ===================================================================== */
var HZ = {NX:641, XM:8, NK:301, KM:25, S2:1.8};
SFA.sim({
  id:"pq-heisenberg-mesure", ch:"pq04", tag:"Incertitudes",
  titre:"Heisenberg : serrer la position, perdre l'impulsion",
  resume:"Un microscope mesure la position d'un électron : plus il le localise, plus la distribution de son impulsion s'élargit, et Δx·Δp ne descend jamais sous ħ/2.",
  but:"Tire les poignées Δx ou Δp sur les graphes : l'une serre, l'autre s'élargit. Mesure la position : le paquet se réduit autour du résultat et Δp explose. Mesure 200 copies pour voir l'histogramme. Glisse sur la scène pour tourner autour du microscope.",
  aRetenir:"Δx·Δp ≥ ħ/2 : l'égalité n'est atteinte que pour une gaussienne, au moment où elle est la plus étroite, et une mesure précise de x élargit la distribution de p.",
  piege:"L'incertitude n'est pas une erreur de l'appareil : même un état parfaitement connu a une largeur en x et en p.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 300 : 340), g = k.canvas(phone ? 470 : 250);
    var shS = k.seg("État préparé", [["g", "Paquet gaussien"], ["d", "Deux bosses"]], "g", function(){ prepare(); auto = false; });
    var sgS = k.slider("Largeur du paquet préparé σ", 0.2, 1.5, 0.01, 0.8, "nm", function(){ prepare(); auto = false; });
    var dS = k.slider("Résolution du microscope δ", 0.1, 1, 0.01, 0.15, "nm", function(){ auto = false; });
    k.button("Mesurer la position", function(){ auto = false; if (phase !== "prep") prepare(); startMeasure(); }, true);
    k.button("Mesurer 200 copies", function(){ auto = false; prepare(); for (var i = 0; i < 200; i++) hist.push(drawX()); nMes += 200; });
    k.button("Préparer de nouveau", function(){ auto = false; prepare(); });
    k.button("Effacer l'histogramme", function(){ hist = []; nMes = 0; });
    var ro = k.readouts(["Largeur en position Δx", "Largeur en impulsion Δp", "Δx·Δp (en ħ)", "Largeur en vitesse Δv = Δp/m", "Mesures faites"]);
    var nt = k.note("", "ok");
    var NX = HZ.NX, NK = HZ.NK, X = new Float64Array(NX), K = new Float64Array(NK), dx = 2 * HZ.XM / (NX - 1), dk = 2 * HZ.KM / (NK - 1), i, j;
    for (i = 0; i < NX; i++) X[i] = -HZ.XM + i * dx;
    for (j = 0; j < NK; j++) K[j] = -HZ.KM + j * dk;
    var EC = new Float64Array(NX * NK), ES = new Float64Array(NX * NK);
    for (j = 0; j < NK; j++) for (i = 0; i < NX; i++){ EC[j * NX + i] = Math.cos(K[j] * X[i]); ES[j * NX + i] = Math.sin(K[j] * X[i]); }
    var pr = new Float64Array(NX), pi_ = new Float64Array(NX), fr = new Float64Array(NK), fi = new Float64Array(NK);
    var p0r = new Float64Array(NX), r0 = new Float64Array(NX), cdf = new Float64Array(NX);
    var phase = "prep", tfs = 0, tau = 1, xm = 0, anim = 0, auto = true, at = 0, hist = [], nMes = 0, photon = null, flash = 0;
    var HB_NM = HBM_NM2FS;   /* ħ/m en nm²/fs */
    /* ψ(x) → φ(k) (transformée de Fourier directe, normalisée) */
    function toK(){
      var s = 0;
      for (j = 0; j < NK; j++){
        var a = 0, b = 0, o = j * NX;
        for (i = 0; i < NX; i++){ a += pr[i] * EC[o + i] + pi_[i] * ES[o + i]; b += pi_[i] * EC[o + i] - pr[i] * ES[o + i]; }
        fr[j] = a * dx / Math.sqrt(TAU); fi[j] = b * dx / Math.sqrt(TAU); s += (fr[j] * fr[j] + fi[j] * fi[j]) * dk;
      }
      s = Math.sqrt(s); for (j = 0; j < NK; j++){ fr[j] /= s; fi[j] /= s; }
    }
    /* évolution libre : ψ(x, t) = ∫ φ(k) e^{i(kx − ħk²t/2m)} dk/√2π */
    function toX(t){
      for (i = 0; i < NX; i++){ pr[i] = 0; pi_[i] = 0; }
      for (j = 0; j < NK; j++){
        var w = HB_NM * K[j] * K[j] / 2 * t, cw = Math.cos(w), sw = Math.sin(w), ar = fr[j] * cw + fi[j] * sw, ai = fi[j] * cw - fr[j] * sw, o = j * NX;
        if (Math.abs(ar) + Math.abs(ai) < 1e-7) continue;
        for (i = 0; i < NX; i++){ pr[i] += ar * EC[o + i] - ai * ES[o + i]; pi_[i] += ar * ES[o + i] + ai * EC[o + i]; }
      }
      norm();
    }
    function norm(){ var s = 0; for (i = 0; i < NX; i++) s += (pr[i] * pr[i] + pi_[i] * pi_[i]) * dx; s = Math.sqrt(s); for (i = 0; i < NX; i++){ pr[i] /= s; pi_[i] /= s; } }
    function widths(){
      var m1 = 0, m2 = 0, k1 = 0, k2 = 0;
      for (i = 0; i < NX; i++){ var r = (pr[i] * pr[i] + pi_[i] * pi_[i]) * dx; m1 += X[i] * r; m2 += X[i] * X[i] * r; }
      for (j = 0; j < NK; j++){ var q = (fr[j] * fr[j] + fi[j] * fi[j]) * dk; k1 += K[j] * q; k2 += K[j] * K[j] * q; }
      return {dx:Math.sqrt(Math.max(0, m2 - m1 * m1)), dk:Math.sqrt(Math.max(0, k2 - k1 * k1)), xc:m1};
    }
    function prepare(){
      var sg = sgS.value, d2 = shS.value === "d";
      for (i = 0; i < NX; i++){
        var x = X[i], v = d2 ? Math.exp(-Math.pow(x - HZ.S2, 2) / (4 * sg * sg)) + Math.exp(-Math.pow(x + HZ.S2, 2) / (4 * sg * sg)) : Math.exp(-x * x / (4 * sg * sg));
        pr[i] = v; pi_[i] = 0;
      }
      norm(); toK();
      var c0 = 0; for (i = 0; i < NX; i++){ p0r[i] = pr[i]; r0[i] = pr[i] * pr[i]; c0 += r0[i] * dx; cdf[i] = c0; }
      phase = "prep"; tfs = 0; photon = null; at = 0; W0 = widths();
    }
    /* tirage d'un résultat : x selon |ψ_préparé|², plus le flou gaussien δ du microscope */
    function drawX(){
      var u = Math.random() * cdf[NX - 1], lo = 0, hi = NX - 1;
      while (hi - lo > 1){ var mid = (lo + hi) >> 1; if (cdf[mid] < u) lo = mid; else hi = mid; }
      return X[hi] + dS.value * zgauss();
    }
    function startMeasure(){ xm = drawX(); photon = {s:0}; phase = "photon"; }
    function collapse(){
      var de = dS.value;
      for (i = 0; i < NX; i++){ var w = Math.exp(-Math.pow(X[i] - xm, 2) / (4 * de * de)); pr[i] = p0r[i] * w; pi_[i] = 0; }
      norm(); toK(); hist.push(xm); nMes++;
      var Wc = widths(); tau = 2 * Wc.dx * Wc.dx / HB_NM;   /* temps caractéristique d'étalement 2mσ²/ħ (fs) */
      phase = "meas"; tfs = 0; flash = 1; W1 = Wc;
    }
    var W0 = null, W1 = null;
    prepare();
    /* poignées des graphes */
    var GEO = {}, drag = null;
    g.cv.style.touchAction = "none";
    g.pointer(function(type, p){
      function near(){
        if (GEO.hx && Math.abs(p.y - GEO.hx.y) < 16 && (Math.abs(p.x - GEO.hx.x1) < 14 || Math.abs(p.x - GEO.hx.x2) < 14)) return "x";
        if (GEO.hp && Math.abs(p.y - GEO.hp.y) < 16 && (Math.abs(p.x - GEO.hp.x1) < 14 || Math.abs(p.x - GEO.hp.x2) < 14)) return "p";
        return null;
      }
      if (type === "down"){ drag = near(); if (drag){ auto = false; if (phase !== "prep") prepare(); } }
      if (type === "move") g.cv.style.cursor = near() ? "ew-resize" : "default";
      if (type === "drag" && drag){
        var W = widths(), sg = sgS.value, tgt;
        if (drag === "x"){ tgt = Math.abs(GEO.ix(p.x)); sgS.set(Math.max(0.2, Math.min(1.5, sg * tgt / Math.max(1e-6, W.dx)))); }
        else { tgt = Math.abs(GEO.ik(p.x)); sgS.set(Math.max(0.2, Math.min(1.5, sg * W.dk / Math.max(1e-6, tgt)))); }
        prepare(); k.redraw();
      }
      if (type === "up") drag = null;
    });
    var v = new Z3(); v.a = -0.45; v.b = 0.32; v.f = 24; v.set();
    zorbit(c, v, k, [-0.1, 1.0]);
    /* nuage de points tirés selon |ψ(x, t)|² */
    var NP = phone ? 260 : 420, cloud = [];
    function sampleCurrent(){
      var cc = new Float64Array(NX), s = 0; for (i = 0; i < NX; i++){ s += pr[i] * pr[i] + pi_[i] * pi_[i]; cc[i] = s; }
      var u = Math.random() * s, lo = 0, hi = NX - 1; while (hi - lo > 1){ var mid = (lo + hi) >> 1; if (cc[mid] < u) lo = mid; else hi = mid; }
      return X[hi] + (Math.random() - 0.5) * dx;
    }
    var lp = k.loop(function(dt, t){
      if (auto){
        at += dt;
        if (phase === "prep" && at > 2.2) startMeasure();
        if (phase === "meas" && tfs > 2.6 * tau && anim > 1.2){ prepare(); }
      }
      if (phase === "photon"){ photon.s += dt * 1.6; if (photon.s >= 1){ collapse(); anim = 0; } }
      if (phase === "meas"){ anim += dt; tfs = tau * 2.6 * Math.min(1, anim / 3.2); toX(tfs); }
      flash = Math.max(0, flash - dt * 1.5);
      /* nuage : on renouvelle une partie des points à chaque image */
      var nn = Math.max(8, Math.round(NP * 0.12));
      if (cloud.length < NP) nn = NP - cloud.length;
      for (var q = 0; q < nn; q++){ var pt = [sampleCurrent(), zgauss() * 0.2, zgauss() * 0.2]; if (cloud.length < NP) cloud.push(pt); else cloud[(Math.random() * NP) | 0] = pt; }
      if (!v.user){ v.a = -0.45 + 0.15 * Math.sin(t * 0.22); v.set(); }
      k.redraw();
    });
    lp.play();
    var GXs = 0.8;   /* nm → unités de scène */
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, Wd = widths(), de = dS.value;
      zlab(ctx, W, H, "#1c2640", "#090d18");
      v.sc = Math.min(W / (phone ? 12.5 : 12.8), H / 7.4); v.cx = W * 0.5; v.cy = H * 0.62; v.clear();
      zbench(v, -7.2, 7.2, -2.2, 2.2, -1.6);
      /* enceinte à vide (tube) et supports */
      [-4, 4].forEach(function(xx){ v.box(xx - 0.2, -1.6, -0.25, xx + 0.2, -0.95, 0.25, "#5d6878"); });
      v.cyl([-5.4, 0, 0], [5.4, 0, 0], 0.95, 22, "#c5e4ff", {glow:true, alpha:0.06, open:true});
      v.cyl([-5.55, 0, 0], [-5.4, 0, 0], 1.02, 22, "#7b8798"); v.cyl([5.4, 0, 0], [5.55, 0, 0], 1.02, 22, "#7b8798");
      /* lampe (source de photons) */
      v.cyl([-7.0, 0, 0], [-5.9, 0, 0], 0.42, 16, "#4a5566", {cap1:"#e9e4ff"});
      v.box(-6.7, -1.6, -0.2, -6.2, -0.42, 0.2, "#3d4757");
      /* microscope au-dessus */
      v.cyl([0, 1.0, 0], [0, 1.6, 0], 0.75, 22, "#2e3644", {r1:0.5, cap0:"#9fd0ff"});
      v.cyl([0, 1.6, 0], [0, 3.4, 0], 0.42, 18, "#3c4656");
      v.cyl([0, 3.4, 0], [0, 3.9, 0], 0.5, 18, "#262d39", {cap1:"#111"});
      v.box(-0.2, -1.6, -1.75, 0.2, 2.8, -1.4, "#4a5566"); v.box(-0.15, 2.3, -1.4, 0.15, 2.6, -0.4, "#4a5566");
      /* nuage de probabilité */
      cloud.forEach(function(pt){
        v.sprite(pt[0] * GXs, pt[1], pt[2], function(cx2, q){ cx2.fillStyle = "rgba(120,190,255,.22)"; cx2.fillRect(q.x - 3 * q.s, q.y - 3 * q.s, 6 * q.s, 6 * q.s); cx2.fillStyle = "rgba(200,230,255,.95)"; cx2.fillRect(q.x - 1.2 * q.s, q.y - 1.2 * q.s, 2.4 * q.s, 2.4 * q.s); });
      });
      /* photon en vol */
      if (phase === "photon" && photon){
        var s1 = photon.s, xp, yp;
        if (s1 < 0.6){ xp = -5.9 + (xm * GXs + 5.9) * s1 / 0.6; yp = 0; } else { var u2 = (s1 - 0.6) / 0.4; xp = xm * GXs * (1 - u2); yp = 1.05 * u2; }
        v.sprite(xp, yp, 0, function(cx2, q){ zglow(cx2, q.x, q.y, 16 * q.s, "#c9a6ff", 0.9); zball(cx2, q.x, q.y, 3.5 * q.s, "#f0e6ff"); }, 0.5);
      }
      v.render(ctx);
      /* éclair de la mesure et flèches Δp */
      if (phase === "meas"){
        var mq = v.p(xm * GXs, 0, 0);
        if (flash > 0) zglow(ctx, mq.x, mq.y, 40 * flash + 6, "#ffffff", 0.8 * flash);
        var L1 = Math.min(W * 0.3, Wd.dk * 9 * (phone ? 0.7 : 1)), y1 = v.p(xm * GXs, 1.05, 0).y - 4;
        ctx.save(); ctx.strokeStyle = "#ff8a5c"; ctx.fillStyle = "#ff8a5c"; ctx.lineWidth = 2;
        [-1, 1].forEach(function(sg){ var xe = mq.x + sg * L1; ctx.beginPath(); ctx.moveTo(mq.x, y1); ctx.lineTo(xe, y1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xe, y1); ctx.lineTo(xe - sg * 7, y1 - 4); ctx.lineTo(xe - sg * 7, y1 + 4); ctx.closePath(); ctx.fill(); });
        ctx.restore();
        ztag(S, c, "Δp : coup donné par le photon", mq.x, y1 - 14, {size:10.5, color:"#ffc2a8"});
      }
      var lq = v.p(-6.5, 0.75, 0), oq = v.p(0, 4.2, 0), eq = v.p(3.2, -1.05, 0);
      ztag(S, c, "lampe", lq.x, lq.y, {size:10.5});
      ztag(S, c, "microscope (résolution δ = " + zN(de, 2) + " nm)", oq.x, oq.y, {size:10.5, color:"#bfe0ff"});
      if (!phone) ztag(S, c, "électron : nuage de probabilité |ψ|²", eq.x, eq.y + 10, {size:10.5, color:"#9fd0ff"});
      zT(S, c, "glisse pour tourner", W - 10, 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      var stt = phase === "prep" ? "état préparé" : phase === "photon" ? "un photon arrive…" : "mesuré : x = " + zN(xm, 2) + " nm, puis évolution libre (t = " + zN(tfs, tfs < 1 ? 3 : 2) + " fs)";
      ztag(S, c, stt, 8, H - 16, {size:10.5, align:"left", color:phase === "meas" ? "#ffd34d" : "#eef3fb"});

      /* ---- graphes face à face ---- */
      var gx = g.ctx, GW = g.W, GH = g.H;
      gx.fillStyle = "#f4f6fa"; gx.fillRect(0, 0, GW, GH);
      var gw = phone ? GW - 12 : Math.round((GW - 90) / 2), gh = phone ? Math.round((GH - 86) / 2) : GH - 12;
      var gy2 = phone ? gh + 12 : 6, gx2 = phone ? 6 : GW - gw - 6;
      /* |ψ(x)|² */
      var rmax = 0; for (i = 0; i < NX; i++) rmax = Math.max(rmax, pr[i] * pr[i] + pi_[i] * pi_[i]);
      var yx = Math.max(rmax, 0.6) * 1.42;
      var ax = zframe(S, g, 6, 6, gw, gh, -HZ.XM, HZ.XM, 0, yx, {sx:phone ? 2 : 2, dx:0, xl:"x (nm)", title:"Position : |ψ(x)|²", l:12});
      /* histogramme des mesures */
      if (hist.length){
        var NB = 60, hb = new Float64Array(NB), bw = 2 * HZ.XM / NB, hm = 0;
        hist.forEach(function(xv){ var b = Math.floor((xv + HZ.XM) / bw); if (b >= 0 && b < NB) hb[b]++; });
        for (var b = 0; b < NB; b++) hm = Math.max(hm, hb[b]);
        /* échelle : densité de probabilité (nombre / (N·largeur de case)) */
        for (b = 0; b < NB; b++){ if (!hb[b]) continue; var dens = hb[b] / (hist.length * bw), Y = ax.Y(Math.min(yx, dens)); gx.fillStyle = "rgba(79,143,240,.55)"; gx.fillRect(ax.X(-HZ.XM + b * bw) + 0.5, Y, Math.max(1, (ax.X(bw) - ax.X(0)) - 1), ax.B - Y); }
      }
      /* état préparé (pointillé) et état actuel */
      gx.save(); gx.setLineDash([4, 4]); gx.strokeStyle = "#8a96a8"; gx.lineWidth = 1.3; gx.beginPath();
      for (i = 0; i < NX; i += 2){ var Yp = ax.Y(Math.min(yx, r0[i])); if (i) gx.lineTo(ax.X(X[i]), Yp); else gx.moveTo(ax.X(X[i]), Yp); } gx.stroke(); gx.restore();
      gx.save(); gx.beginPath(); gx.moveTo(ax.X(-HZ.XM), ax.Y(0));
      for (i = 0; i < NX; i++) gx.lineTo(ax.X(X[i]), ax.Y(Math.min(yx, pr[i] * pr[i] + pi_[i] * pi_[i])));
      gx.lineTo(ax.X(HZ.XM), ax.Y(0)); gx.closePath(); gx.fillStyle = "rgba(255,160,50,.25)"; gx.fill();
      gx.beginPath(); for (i = 0; i < NX; i++){ var Yc = ax.Y(Math.min(yx, pr[i] * pr[i] + pi_[i] * pi_[i])); if (i) gx.lineTo(ax.X(X[i]), Yc); else gx.moveTo(ax.X(X[i]), Yc); }
      gx.strokeStyle = "#e0662a"; gx.lineWidth = 2; gx.stroke(); gx.restore();
      /* poignées ±Δx */
      var hyX = ax.T + 18, cx0 = ax.X(Wd.xc), x1 = ax.X(Wd.xc - Wd.dx), x2 = ax.X(Wd.xc + Wd.dx);
      function handles(x1, x2, y, col, lab){
        gx.save(); gx.strokeStyle = col; gx.fillStyle = col; gx.lineWidth = 2;
        gx.beginPath(); gx.moveTo(x1, y); gx.lineTo(x2, y); gx.stroke();
        [x1, x2].forEach(function(xx){ gx.beginPath(); gx.moveTo(xx, y - 8); gx.lineTo(xx, y + 8); gx.stroke(); gx.beginPath(); gx.arc(xx, y, 5, 0, TAU); gx.fill(); });
        gx.restore();
        zT(S, g, lab, (x1 + x2) / 2, y - 10, {size:zfz(g, 11), color:col});
      }
      handles(x1, x2, hyX, "#c0392b", "2Δx");
      GEO.hx = {x1:x1, x2:x2, y:hyX}; GEO.ix = function(px){ return (px - ax.L) / (ax.R - ax.L) * 2 * HZ.XM - HZ.XM - Wd.xc; };
      if (hist.length) zT(S, g, "■ " + hist.length + (hist.length > 1 ? " mesures" : " mesure"), ax.R, ax.T - 8, {size:zfz(g, 10), color:"#2f6fd6", align:"right"});
      /* |φ(p)|² */
      var fmax = 0; for (j = 0; j < NK; j++) fmax = Math.max(fmax, fr[j] * fr[j] + fi[j] * fi[j]);
      var yk = Math.max(fmax, 0.25) * 1.42;
      var KD = 15, bx = zframe(S, g, gx2, gy2, gw, gh, -KD, KD, 0, yk, {sx:5, dx:0, xl:"p/ħ (nm⁻¹)", title:"Impulsion : |φ(p)|²", l:12});
      gx.save(); gx.beginPath(); gx.rect(bx.L, bx.T - 4, bx.R - bx.L, bx.B - bx.T + 4); gx.clip(); gx.beginPath(); gx.moveTo(bx.X(-HZ.KM), bx.Y(0));
      for (j = 0; j < NK; j++) gx.lineTo(bx.X(K[j]), bx.Y(Math.min(yk, fr[j] * fr[j] + fi[j] * fi[j])));
      gx.lineTo(bx.X(HZ.KM), bx.Y(0)); gx.closePath(); gx.fillStyle = "rgba(122,79,214,.22)"; gx.fill();
      gx.beginPath(); for (j = 0; j < NK; j++){ var Yk = bx.Y(Math.min(yk, fr[j] * fr[j] + fi[j] * fi[j])); if (j) gx.lineTo(bx.X(K[j]), Yk); else gx.moveTo(bx.X(K[j]), Yk); }
      gx.strokeStyle = "#7a4fd6"; gx.lineWidth = 2; gx.stroke(); gx.restore();
      var k1 = bx.X(Math.max(-KD, -Wd.dk)), k2 = bx.X(Math.min(KD, Wd.dk)), hyP = bx.T + 18;
      handles(k1, k2, hyP, "#7a4fd6", "2Δp/ħ");
      GEO.hp = {x1:k1, x2:k2, y:hyP}; GEO.ik = function(px){ return (px - bx.L) / (bx.R - bx.L) * 2 * KD - KD; };
      /* compteur Δx·Δp */
      var prod = Wd.dx * Wd.dk;
      if (!phone){
        var mx = 6 + gw + 12, mw = GW - 2 * gw - 36, top = 28, bot = GH - 34;
        gx.save(); zrr(gx, mx, top - 18, mw, bot - top + 44, 8); gx.fillStyle = "#ffffff"; gx.fill(); gx.strokeStyle = "#dfe4ec"; gx.stroke(); gx.restore();
        zT(S, g, "Δx·Δp", mx + mw / 2, top - 6, {size:zfz(g, 11), color:"#13233a"});
        var tx = mx + mw / 2 - 7, Ymax = 3, Yf = function(vv){ return bot - Math.min(vv, Ymax) / Ymax * (bot - top - 10); };
        gx.fillStyle = "#f5d0cc"; gx.fillRect(tx, Yf(0.5), 14, bot - Yf(0.5));
        gx.fillStyle = "#e9edf3"; gx.fillRect(tx, top + 4, 14, Yf(0.5) - top - 4);
        var gr = gx.createLinearGradient(0, Yf(prod), 0, bot); gr.addColorStop(0, "#2fa36b"); gr.addColorStop(1, "#1d7a4e");
        gx.fillStyle = gr; gx.fillRect(tx + 3, Yf(prod), 8, bot - Yf(prod));
        gx.strokeStyle = "#c0392b"; gx.lineWidth = 1.5; gx.beginPath(); gx.moveTo(tx - 6, Yf(0.5)); gx.lineTo(tx + 20, Yf(0.5)); gx.stroke();
        zT(S, g, "ħ/2", tx + 22, Yf(0.5), {size:zfz(g, 10), color:"#c0392b", align:"left"});
        [1, 2, 3].forEach(function(vv){ zT(S, g, vv + "ħ", tx - 4, Yf(vv), {size:zfz(g, 9.5), color:"#7b8694", align:"right", weight:600}); });
        zT(S, g, zN(prod, 2) + " ħ", mx + mw / 2, bot + 14, {size:zfz(g, 12), color:"#1d7a4e"});
      } else {
        var my = gy2 + gh + 8, mw2 = GW - 12;
        gx.save(); zrr(gx, 6, my, mw2, GH - my - 6, 8); gx.fillStyle = "#ffffff"; gx.fill(); gx.strokeStyle = "#dfe4ec"; gx.stroke(); gx.restore();
        var l0 = 70, l1 = GW - 60, Xf = function(vv){ return l0 + Math.min(vv, 3) / 3 * (l1 - l0); }, yb = my + 30;
        zT(S, g, "Δx·Δp", 14, yb, {size:zfz(g, 11), color:"#13233a", align:"left"});
        gx.fillStyle = "#f5d0cc"; gx.fillRect(l0, yb - 7, Xf(0.5) - l0, 14);
        gx.fillStyle = "#e9edf3"; gx.fillRect(Xf(0.5), yb - 7, l1 - Xf(0.5), 14);
        gx.fillStyle = "#2fa36b"; gx.fillRect(l0, yb - 4, Xf(prod) - l0, 8);
        gx.strokeStyle = "#c0392b"; gx.lineWidth = 1.5; gx.beginPath(); gx.moveTo(Xf(0.5), yb - 11); gx.lineTo(Xf(0.5), yb + 11); gx.stroke();
        zT(S, g, "ħ/2", Xf(0.5), yb + 19, {size:zfz(g, 10), color:"#c0392b"});
        zT(S, g, zN(prod, 2) + " ħ", GW - 14, yb, {size:zfz(g, 12), color:"#1d7a4e", align:"right"});
      }

      /* ---- afficheurs ---- */
      var dp = HB * Wd.dk * 1e9;
      ro.set(0, zN(Wd.dx, 3) + " nm");
      ro.set(1, zsci(dp, 2, true) + " kg·m/s");
      ro.set(2, zN(prod, 3) + " ħ");
      ro.set(3, zN(dp / ME / 1e3, 0) + " km/s");
      ro.set(4, String(nMes));
      var msg;
      if (phase === "prep") msg = shS.value === "g" ? "Paquet gaussien : Δx·Δp = ħ/2 exactement, le minimum permis. Serre Δx : Δp grandit d'autant." : "Deux bosses : le paquet est large en x et |φ(p)|² présente des franges : Δx·Δp est au-dessus de ħ/2.";
      else if (phase === "photon") msg = "Un photon va heurter l'électron : pour le localiser à δ près, il faut une lumière de longueur d'onde courte, dont les photons donnent un coup d'autant plus fort.";
      else if (dS.value < 0.7 * sgS.value) msg = "Après la mesure, " + (shS.value === "g" ? "Δx = σδ/√(σ²+δ²) = " + zN(sgS.value * dS.value / Math.sqrt(sgS.value * sgS.value + dS.value * dS.value), 3) : "Δx ≈ " + zN(W1 ? W1.dx : Wd.dx, 3)) + " nm (≈ δ si δ ≪ σ), et Δp a grandi d'autant. Ensuite le paquet s'étale : Δx grandit, |φ(p)|² ne change plus.";
      else msg = "Le microscope est moins précis que la largeur du paquet : la mesure ne le resserre presque pas et Δp change peu.";
      nt.set(msg, phase === "meas" ? "warn" : "ok");
    });
  }
});

/* =====================================================================
   6. Un photon devant un polariseur (pq04)
   Angles mesurés depuis la verticale, dans le plan perpendiculaire au faisceau (axe x).
   Photon polarisé à α devant un polariseur d'axe φ : il passe avec la probabilité cos²(α − φ) et ressort polarisé à φ.
   Pixel LCD (nématique torsadé) : polariseur vertical, cristal qui tourne la polarisation de β(V), analyseur horizontal.
   ===================================================================== */
function phWrap(a){ while (a > 90) a -= 180; while (a <= -90) a += 180; return a; }
function phBeta(V){ if (V <= 1) return 90; if (V >= 3) return 0; var u = (V - 1) / 2; return 90 * (1 - u * u * (3 - 2 * u)); }
SFA.sim({
  id:"pq-photon-polariseur", ch:"pq04", tag:"Mesure",
  titre:"Un photon devant un polariseur : passe ou pas ?",
  resume:"Des photons polarisés arrivent un par un sur un polariseur vertical : chacun passe ou est absorbé au hasard, et les comptages tendent vers cos²θ et sin²θ.",
  but:"Tourne la polarisation des photons (curseur, ou glisse la poignée jaune de la source) et regarde les compteurs. Ajoute un 2e puis un 3e polariseur, tourne-les à la souris, puis passe en mode pixel LCD. Glisse ailleurs pour tourner la vue.",
  aRetenir:"Chaque photon passe avec la probabilité cos²θ ; s'il passe, il est ensuite polarisé selon l'axe du polariseur : la mesure a changé son état.",
  piege:"On ne peut pas prévoir le sort d'un seul photon : seule la fréquence sur beaucoup de photons est prévisible.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 320 : 400), g = k.canvas(phone ? 330 : 190);
    var mode = "banc";
    var mS = k.seg("Montage", [["banc", "Banc d'optique"], ["lcd", "Pixel LCD"]], "banc", function(v){ mode = v; showSl(); reset(); });
    var thS = k.slider("Polarisation des photons θ", -90, 90, 1, 30, "°", function(){ reset(); });
    var nS = k.seg("Polariseurs", [["1", "1"], ["2", "2"], ["3", "3"]], "1", function(v){ if (v === "2"){ p2S.set(0); } if (v === "3"){ p2S.set(45); p3S.set(90); } showSl(); reset(); });
    var nRow = k.ctrl.lastElementChild;
    var p2S = k.slider("Axe du 2e polariseur", -90, 90, 1, 0, "°", function(){ reset(); });
    var p3S = k.slider("Axe du 3e polariseur", -90, 90, 1, 90, "°", function(){ reset(); });
    var vS = k.slider("Tension sur le cristal liquide V", 0, 5, 0.05, 0, "V", function(){ reset(); });
    var rS = k.seg("Cadence", [["2", "2 par s"], ["10", "10 par s"], ["200", "200 par s"]], "10");
    k.button("Remettre les compteurs à zéro", function(){ reset(); }, true);
    var ro = k.readouts(["Prévu au 1er polariseur", "Mesuré au 1er polariseur", "Prévu au détecteur", "Mesuré au détecteur", "Photons envoyés"]);
    var nt = k.note("", "ok");
    function showSl(){
      var b = mode === "banc", n = +nS.value;
      thS.el.parentNode.style.display = b ? "" : "none";
      if (nRow) nRow.style.display = b ? "" : "none";
      p2S.el.parentNode.style.display = b && n >= 2 ? "" : "none";
      p3S.el.parentNode.style.display = b && n >= 3 ? "" : "none";
      vS.el.parentNode.style.display = b ? "none" : "";
    }
    showSl();
    var cnt, fly = [], acc = 0, hist = [], flashes = [];
    function reset(){ cnt = {n:0, p1:0, a1:0, det:0, done:0}; fly = []; hist = []; flashes = []; k.redraw(); }
    reset();
    /* éléments sur l'axe : [x, axe (°), nom] */
    function elems(){
      if (mode === "lcd") return [{x:-2.7, ax:0, nm:"polariseur"}, {x:0, lc:true}, {x:2.7, ax:90, nm:"analyseur"}];
      var n = +nS.value, L = [{x:-2.4, ax:0, nm:"P1", id:1}];
      if (n >= 2) L.push({x:0.4, ax:phWrap(p2S.value), nm:"P2", id:2});
      if (n >= 3) L.push({x:3.0, ax:phWrap(p3S.value), nm:"P3", id:3});
      return L;
    }
    function predicted(){
      if (mode === "lcd"){ var b = phBeta(vS.value) * PI / 180; return {p1:0.5, det:0.5 * Math.pow(Math.sin(b), 2)}; }
      var L = elems(), a = thS.value, P = 1, p1 = 0;
      L.forEach(function(e, i){ var q = Math.pow(Math.cos((a - e.ax) * PI / 180), 2); P *= q; if (!i) p1 = q; a = e.ax; });
      return {p1:p1, det:P};
    }
    var X0 = -5.6, X1 = 5.4;
    /* un photon : on tire son sort à chaque élément au moment où il l'atteint */
    function launch(fast){
      var a = mode === "lcd" ? Math.random() * 180 - 90 : thS.value, ph = {x:X0, a:a, alive:true, k:0, ph:Math.random() * TAU};
      cnt.n++;
      if (fast){ var L = elems(); for (var i = 0; i < L.length; i++){ if (!pass(ph, L[i], i)) break; } if (ph.alive) cnt.det++; cnt.done++; hist.push([cnt.done, cnt.p1 / Math.max(1, cnt.p1 + cnt.a1), cnt.det / cnt.done]); return; }
      fly.push(ph);
    }
    function pass(ph, e, i){
      if (e.lc){ ph.a = phWrap(ph.a + phBeta(vS.value)); return true; }
      var q = Math.pow(Math.cos((ph.a - e.ax) * PI / 180), 2);
      if (Math.random() < q){ ph.a = e.ax; if (i === 0) cnt.p1++; return true; }
      ph.alive = false; if (i === 0) cnt.a1++; flashes.push({x:e.x, t:0}); return false;
    }
    /* souris : poignée de la source (θ) et poignées des polariseurs P2, P3 */
    var v = new Z3(); v.a = -0.62; v.b = 0.3; v.f = 26; v.set();
    var grab = null, HND = [];
    function angleAt(x, p){
      var o = v.p(x, 0, 0), py = v.p(x, 1, 0), pz = v.p(x, 0, 1);
      var a = py.x - o.x, b = pz.x - o.x, c2 = py.y - o.y, d = pz.y - o.y, det = a * d - b * c2; if (Math.abs(det) < 1e-6) return null;
      var ex = p.x - o.x, ey = p.y - o.y, u = (d * ex - b * ey) / det, w = (-c2 * ex + a * ey) / det;
      return phWrap(Math.round(Math.atan2(w, u) * 180 / PI));
    }
    zorbit(c, v, k, [-0.3, 1.1], function(type, p){
      function hit(){ for (var i = 0; i < HND.length; i++) if (Math.hypot(p.x - HND[i].x, p.y - HND[i].y) < 18) return HND[i]; return null; }
      if (type === "down"){ grab = hit(); return !!grab; }
      if (type === "hover") return !!hit();
      if (type === "drag" && grab){
        var an = angleAt(grab.xw, p); if (an == null) return true;
        if (grab.id === 0) thS.set(an); else if (grab.id === 2) p2S.set(an); else if (grab.id === 3) p3S.set(an);
        reset(); return true;
      }
      if (type === "up"){ grab = null; return true; }
      return false;
    });
    var lp = k.loop(function(dt, t){
      var rate = +rS.value;
      acc += dt * rate;
      while (acc >= 1){ acc -= 1; launch(rate > 50); }
      var L = elems(), sp = (X1 - X0) / 1.5;
      for (var i = fly.length - 1; i >= 0; i--){
        var ph = fly[i], nx = ph.x + sp * dt;
        while (ph.alive && ph.k < L.length && nx >= L[ph.k].x){ pass(ph, L[ph.k], ph.k); ph.k++; }
        ph.x = nx; ph.ph += dt * 14;
        if (!ph.alive || ph.x >= X1){ if (ph.alive) cnt.det++; cnt.done++; hist.push([cnt.done, cnt.p1 / Math.max(1, cnt.p1 + cnt.a1), cnt.det / cnt.done]); fly.splice(i, 1); }
      }
      if (hist.length > 4000) hist.splice(0, hist.length - 4000);
      flashes.forEach(function(f){ f.t += dt; }); flashes = flashes.filter(function(f){ return f.t < 0.5; });
      if (!v.user){ v.a = -0.62 + 0.12 * Math.sin(t * 0.21); v.set(); }
      k.redraw();
    });
    lp.play();
    /* double flèche du champ électrique dans le plan transverse */
    function eArrow(ctx, x, a, amp, col, wd){
      var r = a * PI / 180, ey = Math.cos(r) * amp, ez = Math.sin(r) * amp;
      var p0 = v.p(x, -ey, -ez), p1 = v.p(x, ey, ez);
      ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wd || 2.2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      [[p0, p1], [p1, p0]].forEach(function(pp){ var dx = pp[0].x - pp[1].x, dy = pp[0].y - pp[1].y, l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
        ctx.beginPath(); ctx.moveTo(pp[0].x, pp[0].y); ctx.lineTo(pp[0].x - dx * 7 - dy * 4, pp[0].y - dy * 7 + dx * 4); ctx.lineTo(pp[0].x - dx * 7 + dy * 4, pp[0].y - dy * 7 - dx * 4); ctx.closePath(); ctx.fill(); });
      ctx.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, L = elems(), pr = predicted(), i;
      zlab(ctx, W, H, "#1d2843", "#0a0f1c");
      v.sc = Math.min(W / (phone ? 12.6 : 13.2), H / 5.0); v.cx = W * 0.5 + 6; v.cy = H * 0.5; v.clear();
      HND = [];
      /* banc */
      zbench(v, -7.4, 6.8, -1.9, 1.9, -1.95);
      v.box(-6.9, -1.95, -0.22, 6.3, -1.75, 0.22, "#5d6878", {cols:[null, null, null, "#7a8597"]});
      if (mode === "banc"){
        /* source : laser atténué + polariseur réglable */
        v.box(-7.2, -0.55, -0.6, -5.9, 0.55, 0.6, "#39424f", {cols:[null, null, null, "#4a5566"]});
        v.cyl([-5.9, 0, 0], [-5.65, 0, 0], 0.42, 18, "#6b7a8e", {cap1:"#151a22", after1:function(cx2){ eArrow(cx2, -5.64, thS.value, 0.36, "#ffd34d", 2.4); }});
        v.box(-6.8, -1.75, -0.2, -6.3, -0.55, 0.2, "#4a5566");
        var hq = v.p(-5.62, 0.62 * Math.cos(thS.value * PI / 180), 0.62 * Math.sin(thS.value * PI / 180));
        HND.push({id:0, x:hq.x, y:hq.y, xw:-5.62});
        /* détecteur (photomultiplicateur) */
        v.cyl([X1 - 0.2, 0, 0], [X1 + 1.2, 0, 0], 0.55, 18, "#2f3a4a", {cap0:"#9fb6d6"});
        v.box(X1 + 0.2, -1.75, -0.2, X1 + 0.7, -0.55, 0.2, "#4a5566");
      } else {
        /* rétroéclairage, pixel */
        v.box(-6.4, -1.3, -1.3, -5.9, 1.3, 1.3, "#d9e6ff", {glow:true, line:"#ffffff"});
        var br = cnt.done > 20 ? Math.min(1, cnt.det / cnt.done * 2) : pr.det * 2, gcol = "rgb(" + Math.round(30 + 60 * br) + "," + Math.round(40 + 200 * br) + "," + Math.round(40 + 90 * br) + ")";
        v.box(X1 - 0.6, -1.0, -1.0, X1 - 0.45, 1.0, 1.0, gcol, {glow:true, line:"#9fe7b3"});
      }
      /* polariseurs (disques teintés, traits parallèles à l'axe) ou cellule à cristaux liquides */
      L.forEach(function(e){
        if (e.lc){
          v.box(-1.6, -1.15, -1.15, -1.5, 1.15, 1.15, "#bfe0ff", {alpha:0.25, glow:true, line:"rgba(200,230,255,.6)"});
          v.box(1.5, -1.15, -1.15, 1.6, 1.15, 1.15, "#bfe0ff", {alpha:0.25, glow:true, line:"rgba(200,230,255,.6)"});
          var V = vS.value, tw = phBeta(V) * PI / 180, tilt = Math.min(1, Math.max(0, (V - 0.8) / 2.2)) * 1.35;
          for (var a2 = 0; a2 < 7; a2++){
            var u = a2 / 6, xx = -1.35 + 2.7 * u, psi = tw * u, ti = tilt * Math.sin(PI * u);
            for (var yy = -0.7; yy <= 0.71; yy += 0.7) for (var zz = -0.7; zz <= 0.71; zz += 0.7){
              var dx = 0.18 * Math.sin(ti), dy = 0.18 * Math.cos(ti) * Math.cos(psi), dz = 0.18 * Math.cos(ti) * Math.sin(psi);
              v.cyl([xx - dx, yy - dy, zz - dz], [xx + dx, yy + dy, zz + dz], 0.045, 6, "#c48cff");
            }
          }
          v.box(-0.15, -1.75, -0.2, 0.15, -1.15, 0.2, "#4a5566");
          return;
        }
        var r = e.ax * PI / 180, R0 = 1.05;
        v.box(e.x - 0.12, -1.75, -0.18, e.x + 0.12, -R0, 0.18, "#4a5566");
        v.cyl([e.x - 0.04, 0, 0], [e.x + 0.04, 0, 0], R0, 28, "#2d3646", {alpha:0.72, cap0:"#3a4a5e", cap1:"#3a4a5e", after1:function(cx2){
          cx2.save(); cx2.strokeStyle = "rgba(220,235,255,.55)"; cx2.lineWidth = 1;
          for (var q = -0.8; q <= 0.81; q += 0.2){
            var h = Math.sqrt(Math.max(0, R0 * R0 * 0.92 - q * q)), ny = -Math.sin(r), nz = Math.cos(r);
            var a0 = v.p(e.x + 0.05, q * ny - h * Math.cos(r), q * nz - h * Math.sin(r)), a1 = v.p(e.x + 0.05, q * ny + h * Math.cos(r), q * nz + h * Math.sin(r));
            cx2.beginPath(); cx2.moveTo(a0.x, a0.y); cx2.lineTo(a1.x, a1.y); cx2.stroke();
          }
          cx2.restore();
        }});
        if (e.id >= 2){ var kq = v.p(e.x + 0.06, 1.2 * Math.cos(r), 1.2 * Math.sin(r)); HND.push({id:e.id, x:kq.x, y:kq.y, xw:e.x + 0.06}); }
      });
      /* photons en vol */
      fly.forEach(function(ph){
        v.sprite(ph.x, 0, 0, function(cx2, q){
          zglow(cx2, q.x, q.y, 15 * q.s, "#ffe680", 0.55);
          eArrow(cx2, ph.x, ph.a, 0.42 * Math.sin(ph.ph), "#ffd34d", 1.8);
          zball(cx2, q.x, q.y, 3.2 * q.s, "#fff3b0");
        }, 0.4);
      });
      v.render(ctx);
      flashes.forEach(function(f){ var q = v.p(f.x, 0, 0); zglow(ctx, q.x, q.y, 26 * (1 - f.t * 2) + 4, "#ff5a3c", 0.8 * (1 - f.t * 2)); });
      /* poignées */
      HND.forEach(function(h){ zglow(ctx, h.x, h.y, 14, h.id ? "#7fd4ff" : "#ffd34d", grab === h ? 0.7 : 0.35); zball(ctx, h.x, h.y, 5.5, h.id ? "#7fd4ff" : "#ffd34d"); });
      /* étiquettes */
      if (mode === "banc"){
        var sq = v.p(-6.55, 1.0, 0), dq = v.p(X1 + 0.5, 1.0, 0);
        ztag(S, c, "source : θ = " + zN(thS.value, 0) + "°", sq.x, sq.y, {size:10.5, color:"#ffe39a"});
        ztag(S, c, "détecteur : " + cnt.det, dq.x, dq.y, {size:10.5, color:"#bfe0ff"});
        L.forEach(function(e, j){ var q = v.p(e.x, 1.45, 0); ztag(S, c, e.nm + " : " + zN(e.ax, 0) + "°", q.x, q.y, {size:10.5, color:j ? "#bfe7ff" : "#eef3fb"}); });
        var q1 = v.p(L[0].x, -1.0, 1.25);
        ztag(S, c, "passés " + cnt.p1 + " · absorbés " + cnt.a1, q1.x, q1.y + 6, {size:10.5, color:"#c9f2d6"});
      } else {
        var bq = v.p(-6.15, 1.6, 0), cq = v.p(0, 1.55, 0), pq = v.p(X1 - 0.5, 1.4, 0), aq = v.p(-2.7, -1.25, 1.1), nq = v.p(2.7, -1.25, 1.1);
        ztag(S, c, "rétroéclairage", bq.x, bq.y, {size:10.5});
        ztag(S, c, "cristal liquide : rotation " + zN(phBeta(vS.value), 0) + "°", cq.x, cq.y, {size:10.5, color:"#e2c8ff"});
        ztag(S, c, "pixel", pq.x, pq.y, {size:10.5, color:"#bff5cf"});
        if (!phone){ ztag(S, c, "polariseur 0°", aq.x, aq.y + 8, {size:10}); ztag(S, c, "analyseur 90°", nq.x, nq.y + 8, {size:10}); }
      }
      zT(S, c, "glisse pour tourner", W - 10, 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      if (mode === "banc") ztag(S, c, "poignées : tourner θ et les axes", 8, H - 16, {size:10, align:"left", color:"#ffe39a"});

      /* ---- convergence et barres ---- */
      var gx = g.ctx, GW = g.W, GH = g.H;
      gx.fillStyle = "#f4f6fa"; gx.fillRect(0, 0, GW, GH);
      var wa = phone ? GW - 12 : Math.round(GW * 0.6), ha = phone ? Math.round(GH * 0.55) : GH - 12;
      var nmax = Math.max(20, cnt.done), lx = function(n){ return Math.log10(Math.max(1, n)); };
      var ax = zframe(S, g, 6, 6, wa, ha, 0, Math.max(1.3, lx(nmax)), 0, 1.05, {title:"Fraction mesurée", l:30, b:30});
      zT(S, g, "photons (échelle log)", ax.R, ax.B + 22, {size:zfz(g, 10), color:"#5f6b7a", align:"right", weight:700});
      [0, 0.5, 1].forEach(function(yv){ var Y = ax.Y(yv); gx.save(); gx.strokeStyle = "#e6eaf0"; gx.beginPath(); gx.moveTo(ax.L, Y); gx.lineTo(ax.R, Y); gx.stroke(); gx.restore(); zT(S, g, zN(yv, 1), ax.L - 5, Y, {size:zfz(g, 10), color:"#5f6b7a", align:"right", weight:600}); });
      for (var dd = 1; dd <= nmax * 1.0001; dd *= 10){ var Xd = ax.X(lx(dd)); zT(S, g, String(dd), Xd, ax.B + 10, {size:zfz(g, 9.5), color:"#5f6b7a", weight:600}); }
      function hline(yv, col){ var Y = ax.Y(yv); gx.save(); gx.setLineDash([5, 4]); gx.strokeStyle = col; gx.lineWidth = 1.5; gx.beginPath(); gx.moveTo(ax.L, Y); gx.lineTo(ax.R, Y); gx.stroke(); gx.restore(); }
      hline(pr.p1, "#2f6fd6"); hline(pr.det, "#1f9a5a");
      function trace(idx, col){ if (hist.length < 2) return; gx.save(); gx.beginPath(); var st = Math.max(1, Math.floor(hist.length / 600)); for (var q = 0; q < hist.length; q += st){ var hh = hist[q], X = ax.X(lx(hh[0])), Y = ax.Y(hh[idx]); if (q) gx.lineTo(X, Y); else gx.moveTo(X, Y); } gx.strokeStyle = col; gx.lineWidth = 1.8; gx.stroke(); gx.restore(); }
      trace(1, "#2f6fd6"); trace(2, "#1f9a5a");
      var lgx = ax.R - 4; [["- - prévu", "#5f6b7a"], ["détecteur", "#1f9a5a"], [mode === "lcd" ? "polariseur" : "P1", "#2f6fd6"]].forEach(function(it){ zT(S, g, it[0], lgx, 18, {size:zfz(g, 10), color:it[1], align:"right"}); lgx -= zW(g, it[0], zfz(g, 10), 700) + 10; });
      /* barres */
      var bx = phone ? 6 : wa + 12, by = phone ? ha + 12 : 6, bw = phone ? GW - 12 : GW - wa - 18, bh = phone ? GH - ha - 18 : GH - 12;
      gx.save(); zrr(gx, bx, by, bw, bh, 8); gx.fillStyle = "#ffffff"; gx.fill(); gx.strokeStyle = "#dfe4ec"; gx.stroke(); gx.restore();
      var m1 = cnt.p1 + cnt.a1 ? cnt.p1 / (cnt.p1 + cnt.a1) : 0, md = cnt.done ? cnt.det / cnt.done : 0;
      var bars = [[mode === "lcd" ? "passe pol." : "passe P1", m1, pr.p1, "#2f6fd6"], [mode === "lcd" ? "absorbé pol." : "absorbé P1", cnt.p1 + cnt.a1 ? 1 - m1 : 0, 1 - pr.p1, "#c0392b"], ["détecteur", md, pr.det, "#1f9a5a"]];
      var bL = bx + 84, bR = bx + bw - 44, rowH = (bh - 26) / 3;
      zT(S, g, "mesuré (barre) · prévu (trait)", bx + 10, by + 12, {size:zfz(g, 10.5), color:"#13233a", align:"left"});
      bars.forEach(function(bb, q){
        var yc = by + 26 + rowH * (q + 0.5);
        zT(S, g, bb[0], bL - 6, yc, {size:zfz(g, 10.5), color:"#2c3a4e", align:"right", weight:700});
        gx.fillStyle = "#eef1f5"; gx.fillRect(bL, yc - 7, bR - bL, 14);
        gx.fillStyle = bb[3]; gx.fillRect(bL, yc - 7, (bR - bL) * bb[1], 14);
        var Xp = bL + (bR - bL) * bb[2]; gx.strokeStyle = "#13233a"; gx.lineWidth = 2; gx.beginPath(); gx.moveTo(Xp, yc - 11); gx.lineTo(Xp, yc + 11); gx.stroke();
        zT(S, g, zN(100 * bb[1], 0) + " %", bR + 4, yc, {size:zfz(g, 10.5), color:bb[3], align:"left"});
      });

      /* ---- afficheurs ---- */
      var th = thS.value;
      if (mode === "lcd"){
        ro.set(0, "½ (lumière non polarisée)");
        ro.set(2, "½ sin²β = " + zN(100 * pr.det, 1) + " %");
      } else {
        ro.set(0, "cos²θ = " + zN(100 * pr.p1, 1) + " %");
        ro.set(2, zN(100 * pr.det, 1) + " %");
      }
      ro.set(1, cnt.p1 + cnt.a1 ? zN(100 * m1, 1) + " %" : "—");
      ro.set(3, cnt.done ? zN(100 * md, 1) + " %" : "—");
      ro.set(4, String(cnt.n));
      var msg;
      if (mode === "lcd") msg = vS.value <= 1 ? "Sans tension (ou sous 1 V), le cristal tourne la polarisation de 90° : la lumière franchit l'analyseur horizontal, le pixel est allumé. La moitié des photons du rétroéclairage, non polarisé, est déjà perdue au premier polariseur." :
        vS.value >= 3 ? "Au-delà de 3 V, les molécules s'alignent sur le champ : la polarisation n'est plus tournée, l'analyseur horizontal arrête tout, le pixel est éteint." :
        "Sous " + zN(vS.value, 2) + " V, le cristal ne tourne plus la polarisation que de β = " + zN(phBeta(vS.value), 0) + "° : l'analyseur laisse passer sin²β de ce qui sort du premier polariseur, le pixel est gris.";
      else if (+nS.value === 1) msg = "Chaque photon passe (probabilité cos²θ) ou est absorbé (sin²θ). Au début les fractions fluctuent, puis elles se rapprochent des valeurs prévues.";
      else if (+nS.value === 2) msg = "Après P1, tout photon qui a passé est vertical : P2 le laisse passer avec la probabilité cos²(φ₂), quel que soit θ. La mesure a réduit son état.";
      else if (L[1].ax === 45 && L[2].ax === 90) msg = "Avec P1 à 0° et P3 à 90°, sans P2, rien ne passerait ; mais un P2 à 45° entre les deux laisse passer cos²θ × ¼ des photons : chaque polariseur refait la mesure.";
      else msg = "Chaque polariseur refait la mesure : au détecteur, cos²θ·cos²φ₂·cos²(φ₃ − φ₂) = " + zN(100 * pr.det, 1) + "\u00a0%.";
      nt.set(msg, "ok");
    });
  }
});
})();
