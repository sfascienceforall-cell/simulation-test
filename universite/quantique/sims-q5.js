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
if (!X || (X.M && X.M.v >= 2)) return;
var TAU = 6.283185307, M = {v:2}, Q = {v:2}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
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
/* Physique quantique · lot Q5 (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   pq-zeeman · pq-addition-moments-cinetiques · pq-structure-fine-hyperfine-21cm (pq08)
   pq-helium-ortho-para · pq-effet-ecran · pq-hund-magnetisme (pq09)
   Aucune ressource externe : la 3D est une projection faite main (faces triées par profondeur). */
(function(){
var PI = Math.PI, TAU = 2 * PI;
/* ---------- constantes (CODATA 2018) ---------- */
var HP = 6.62607015e-34, HB = HP / TAU, ME = 9.1093837015e-31, QE = 1.602176634e-19, CL = 2.99792458e8;
var UMA = 1.66053906660e-27, KB = 1.380649e-23, MUB = 9.2740100783e-24, A0PM = 52.917721, RYEV = 13.605693;
var HC_EVNM = HP * CL / QE * 1e9; /* 1239,84 eV·nm */

/* ---------- petites aides (préfixe q) ---------- */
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
var SUPD = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
/* notation scientifique : d chiffres après la virgule de la mantisse */
function zsci(x, d, html){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(+m.toFixed(d)) >= 10){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return zN(x, Math.max(0, d - e));
  return zN(m, d) + "·10" + (html ? "<sup>" + String(e).replace("-", "−") + "</sup>" : String(e).split("").map(function(ch){ return SUPD[ch]; }).join(""));
}
function zT(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
function zrr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function zball(ctx, x, y, r, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, zshade(col, 0.75)); g.addColorStop(0.45, zshade(col, 0)); g.addColorStop(1, zshade(col, -0.55));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, TAU); ctx.fill(); ctx.restore();
}
function zglow(ctx, x, y, r, col, a){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, za(col, a == null ? 0.8 : a)); g.addColorStop(1, za(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
/* couleur perçue d'une longueur d'onde (nm) ; en dehors du visible : violet pâle (UV) ou rouge sombre (IR) */
function zwl(nm){
  var r = 0, g = 0, b = 0;
  if (nm < 380) return [150, 90, 255];
  if (nm < 440){ r = (440 - nm) / 60; b = 1; }
  else if (nm < 490){ g = (nm - 440) / 50; b = 1; }
  else if (nm < 510){ g = 1; b = (510 - nm) / 20; }
  else if (nm < 580){ r = (nm - 510) / 70; g = 1; }
  else if (nm < 645){ r = 1; g = (645 - nm) / 65; }
  else if (nm <= 780){ r = 1; }
  else return [120, 20, 20];
  var f = nm < 420 ? 0.35 + 0.65 * (nm - 380) / 40 : nm > 700 ? 0.35 + 0.65 * (780 - nm) / 80 : 1;
  return [Math.round(255 * Math.pow(r * f, 0.8)), Math.round(255 * Math.pow(g * f, 0.8)), Math.round(255 * Math.pow(b * f, 0.8))];
}
/* graduation « ronde » : pas proche de span/n */
function zstep(span, n){ var s = span / n, p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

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
/* face : points monde, couleur ; o.c = centre de l'objet (oriente la normale vers l'extérieur), o.cull, o.alpha, o.glow (sans ombrage) */
Z3.prototype.face = function(pts, col, o){ this.L.push({t:0, pts:pts, col:col, o:o || {}}); };
Z3.prototype.sprite = function(x, y, z, fn){ var v = this.rot(x, y, z); this.L.push({t:1, z:v[2] + 1e-3, fn:fn, v:v}); };
Z3.prototype.box = function(x0, y0, z0, x1, y1, z1, col, o){
  o = o || {}; var c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], q = {c:c, cull:true, alpha:o.alpha, line:o.line, tag:o.tag};
  var P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function(f, i){
    var cc = o.cols ? o.cols[i] || col : col, qq = q;
    if (o.after && o.afterFace === i){ qq = {c:c, cull:true, alpha:o.alpha, line:o.line, after:o.after}; }
    this.face(f.map(function(j){ return P[j]; }), cc, qq);
  }, this);
};
/* cylindre de l'axe p0 → p1, rayon r, n côtés */
Z3.prototype.cyl = function(p0, p1, r, n, col, o){
  o = o || {}; n = n || 14;
  var ax = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], la = Math.hypot(ax[0], ax[1], ax[2]); ax = [ax[0] / la, ax[1] / la, ax[2] / la];
  var t = Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  var u = [ax[1] * t[2] - ax[2] * t[1], ax[2] * t[0] - ax[0] * t[2], ax[0] * t[1] - ax[1] * t[0]], lu = Math.hypot(u[0], u[1], u[2]); u = [u[0] / lu, u[1] / lu, u[2] / lu];
  var w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
  var r1 = o.r1 == null ? r : o.r1, c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2], q = {c:c, cull:true, alpha:o.alpha};
  var A = [], B = [];
  for (var i = 0; i < n; i++){
    var th = i / n * TAU, cs = Math.cos(th), sn = Math.sin(th);
    A.push([p0[0] + r * (cs * u[0] + sn * w[0]), p0[1] + r * (cs * u[1] + sn * w[1]), p0[2] + r * (cs * u[2] + sn * w[2])]);
    B.push([p1[0] + r1 * (cs * u[0] + sn * w[0]), p1[1] + r1 * (cs * u[1] + sn * w[1]), p1[2] + r1 * (cs * u[2] + sn * w[2])]);
  }
  for (i = 0; i < n; i++){ var j = (i + 1) % n; this.face([A[i], A[j], B[j], B[i]], col, q); }
  if (!o.open){ this.face(A.slice(), o.cap0 || col, q); this.face(B.slice(), o.cap1 || col, q); }
};
/* rendu : faces et sprites du plus loin au plus proche */
Z3.prototype.render = function(ctx){
  var self = this, L = this.L, Lt = [-0.42, 0.62, 0.66], i;
  for (i = 0; i < L.length; i++){
    var it = L[i]; if (it.t) continue;
    var V = it.pts.map(function(p){ return self.rot(p[0], p[1], p[2]); });
    var a = V[0], b = V[1], c = V[2];
    var n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
    var ln = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / ln, n[1] / ln, n[2] / ln];
    var zc = 0, m = [0, 0, 0]; V.forEach(function(v){ zc += v[2]; m[0] += v[0]; m[1] += v[1]; m[2] += v[2]; }); zc /= V.length; m = [m[0] / V.length, m[1] / V.length, m[2] / V.length];
    if (it.o.c){ var cc = self.rot(it.o.c[0], it.o.c[1], it.o.c[2]); if ((m[0] - cc[0]) * n[0] + (m[1] - cc[1]) * n[1] + (m[2] - cc[2]) * n[2] < 0) n = [-n[0], -n[1], -n[2]]; }
    /* face vue de dos : normale qui s'éloigne de l'œil (perspective : œil en (0, 0, f)) */
    var eye = self.f ? [-m[0], -m[1], self.f - m[2]] : [0, 0, 1];
    it.back = n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2] < 0;
    it.V = V; it.n = n; it.z = zc;
  }
  var D = L.filter(function(it){ return it.t || !(it.back && it.o.cull); });
  D.sort(function(p, q){ return p.z - q.z; });
  for (i = 0; i < D.length; i++){
    var d = D[i];
    if (d.t){ d.fn(ctx, self.pv(d.v)); continue; }
    var nn = d.back ? [-d.n[0], -d.n[1], -d.n[2]] : d.n;
    var dif = Math.max(0, nn[0] * Lt[0] + nn[1] * Lt[1] + nn[2] * Lt[2]) / Math.hypot(Lt[0], Lt[1], Lt[2]);
    var fill = d.o.glow ? d.col : zshade(d.col, -0.5 + 0.72 * dif);
    ctx.save(); if (d.o.alpha != null) ctx.globalAlpha = d.o.alpha;
    ctx.beginPath();
    d.V.forEach(function(v, j){ var p = self.pv(v); if (j) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    ctx.lineJoin = "round"; ctx.lineWidth = d.o.line ? 1.2 : 0.7; ctx.strokeStyle = d.o.line || fill; ctx.stroke();
    ctx.restore();
    if (d.o.after) d.o.after(ctx, d);
  }
};
/* glisser pour tourner la vue */
function zorbit(c, v, k, lim, onDrag){
  var st = {lx:null};
  c.cv.style.cursor = "grab"; c.cv.style.touchAction = "none";
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; if (onDrag && onDrag("down", p) === false) st.lx = null; }
    if (type === "drag" && st.lx != null){
      v.a += (p.x - st.lx) * 0.01; v.b = Math.max(lim ? lim[0] : -1.4, Math.min(lim ? lim[1] : 1.4, v.b + (p.y - st.ly) * 0.01));
      if (lim && lim[2] != null) v.a = Math.max(lim[2], Math.min(lim[3], v.a));
      st.lx = p.x; st.ly = p.y; v.set(); v.user = true; k.redraw();
    }
    if (type === "up") st.lx = null;
  });
  return st;
}
/* fond de laboratoire sombre */
function zlab(ctx, W, H, top, bot){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top || "#1c2740"); g.addColorStop(1, bot || "#090e1a");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  var v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.2, W / 2, H * 0.5, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(255,255,255,0.05)"); v.addColorStop(1, "rgba(0,0,0,0.35)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
/* étiquette claire sur fond sombre, bornée au cadre */
function ztag(S, c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = zfz(c, o.size || 12);
  ctx.save(); ctx.font = (o.weight || 800) + " " + size + "px Mulish, system-ui, sans-serif";
  var w = ctx.measureText(s).width + 12, h = size + 8; ctx.restore();
  var al = o.align || "center", bx = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  bx = Math.max(3, Math.min(c.W - w - 3, bx)); var by = Math.max(3, Math.min(c.H - h - 3, y - h / 2));
  ctx.save(); ctx.fillStyle = o.bg || "rgba(8,14,28,.72)"; zrr(ctx, bx, by, w, h, 6); ctx.fill();
  if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
  zT(S, c, s, bx + w / 2, by + h / 2 + 0.5, {size:size, color:o.color || "#eef3fb", weight:o.weight || 800});
  return {x:bx, y:by, w:w, h:h};
}

/* ---------- aides propres au lot Q5 ---------- */
var MUB_EV = 5.7883818060e-5, H_EVS = 4.135667696e-15, HC_EVNM5 = 1239.84198, GS = 2.00231930436;
function zfact(n){ var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
/* coefficient de Clebsch-Gordan <j1 m1 ; j2 m2 | J M> (formule de Racah) */
function zcg(j1, m1, j2, m2, J, M){
  if (Math.abs(m1 + m2 - M) > 1e-9 || J < Math.abs(j1 - j2) - 1e-9 || J > j1 + j2 + 1e-9) return 0;
  if (Math.abs(m1) > j1 + 1e-9 || Math.abs(m2) > j2 + 1e-9 || Math.abs(M) > J + 1e-9) return 0;
  function f(x){ return zfact(Math.round(x)); }
  var pre = Math.sqrt((2 * J + 1) * f(J + j1 - j2) * f(J - j1 + j2) * f(j1 + j2 - J) / f(j1 + j2 + J + 1)) *
    Math.sqrt(f(J + M) * f(J - M) * f(j1 - m1) * f(j1 + m1) * f(j2 - m2) * f(j2 + m2));
  var s = 0;
  for (var k = 0; k <= 40; k++){
    var a = [k, j1 + j2 - J - k, j1 - m1 - k, j2 + m2 - k, J - j2 + m1 + k, J - j1 - m2 + k];
    if (a.some(function(v){ return v < -1e-9; })) continue;
    var d = 1; a.forEach(function(v){ d *= f(v); });
    s += (k % 2 ? -1 : 1) / d;
  }
  return pre * s;
}
/* fraction lisible : 1/2, 3/2, 2/3… */
function zfrac(x){
  if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x)).replace("-", "−");
  for (var d = 2; d <= 6; d++){ var n = x * d; if (Math.abs(n - Math.round(n)) < 1e-9) return (String(Math.round(n)) + "/" + d).replace("-", "−"); }
  return zN(x, 3);
}
function zsgn(x){ return (x > 1e-9 ? "+" : "") + zfrac(x); }
/* renomme les cases d'afficheurs (k.readouts n'a pas d'accès aux libellés) */
function zrelabel(k, labs){
  var cells = k.ctrl.querySelectorAll(".read .ro small");
  labs.forEach(function(l, i){ if (cells[i] && cells[i].textContent !== l) cells[i].textContent = l; });
}
/* flèche 3D (tige + pointe) dans une scène Z3 */
function zarrow3(v, p0, p1, r, col, o){
  o = o || {}; var d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], L = Math.hypot(d[0], d[1], d[2]);
  if (!(L > 1e-6)) return;
  var hl = Math.min(L * 0.4, o.head || r * 5), t = (L - hl) / L, pm = [p0[0] + d[0] * t, p0[1] + d[1] * t, p0[2] + d[2] * t];
  v.cyl(p0, pm, r, o.n || 10, col, {alpha:o.alpha});
  v.cyl(pm, p1, r * 2.6, o.n || 10, col, {r1:0.001, alpha:o.alpha});
}
/* sphère facettée (pour les noyaux et les atomes en 3D) */
function zsphere(v, c, r, col, o){
  v.sprite(c[0], c[1], c[2], function(ctx, q){ zball(ctx, q.x, q.y, r * v.sc * q.s, col, o && o.alpha); });
}
/* =====================================================================
   1. Effet Zeeman (pq08)
   ===================================================================== */
/* raies : λ dans l'air (nm), niveau haut (J, g), niveau bas (J, g) */
var ZM = {
  cd:{nom:"Cd 643,8 nm", lampe:"lampe à cadmium", lam:643.847, Ju:2, gu:1, Jl:1, gl:1, hi:"5s5d ¹D₂", lo:"5s5p ¹P₁", type:"normal"},
  d1:{nom:"Na D₁ 589,6 nm", lampe:"lampe à sodium", lam:589.592, Ju:0.5, gu:2 / 3, Jl:0.5, gl:2, hi:"3p ²P₁/₂", lo:"3s ²S₁/₂", type:"anomal"},
  d2:{nom:"Na D₂ 589,0 nm", lampe:"lampe à sodium", lam:588.995, Ju:1.5, gu:4 / 3, Jl:0.5, gl:2, hi:"3p ²P₃/₂", lo:"3s ²S₁/₂", type:"anomal"},
  h:{nom:"H : niveau 1s", lampe:"atomes d'hydrogène", lam:0, Ju:0.5, gu:GS, Jl:0, gl:0, hi:"1s ²S₁/₂", lo:"", type:"spin"}
};
var ZM_BMAX = 2;
function zmM(J){ var a = []; for (var m = J; m >= -J - 1e-9; m -= 1) a.push(m); return a; }
/* composantes : {Mu, Ml, q, dE (en μB·B), s (force relative, observation comprise)} */
function zmComps(L, obs){
  var out = [];
  zmM(L.Ju).forEach(function(Mu){ zmM(L.Jl).forEach(function(Ml){
    var q = Math.round(Mu - Ml); if (Math.abs(q) > 1) return;
    var c = zcg(L.Jl, Ml, 1, q, L.Ju, Mu), s = c * c * (obs === "perp" ? (q === 0 ? 1 : 0.5) : (q === 0 ? 0 : 1));
    out.push({Mu:Mu, Ml:Ml, q:q, dE:L.gu * Mu - L.gl * Ml, s:s});
  }); });
  var mx = 0; out.forEach(function(o){ mx = Math.max(mx, o.s); }); out.forEach(function(o){ o.s = mx > 0 ? o.s / mx : 0; });
  return out;
}
/* raies distinctes : regroupe les composantes de même dE */
function zmLines(cs){
  var L = [];
  cs.forEach(function(o){
    if (o.s < 1e-9) return;
    var f = L.filter(function(l){ return Math.abs(l.dE - o.dE) < 1e-9; })[0];
    if (f){ f.s += o.s; f.list.push(o); } else L.push({dE:o.dE, s:o.s, q:o.q, list:[o]});
  });
  var mx = 0; L.forEach(function(l){ mx = Math.max(mx, l.s); }); L.forEach(function(l){ l.s /= mx; });
  return L.sort(function(a, b){ return a.dE - b.dE; });
}
var ZM_COL = {"0":"#f2c14e", "1":"#5ab8f5", "-1":"#f07a7a"};

SFA.sim({
  id:"pq-zeeman", ch:"pq08", tag:"Spin",
  titre:"Effet Zeeman : un niveau qui se divise dans un aimant",
  resume:"Une lampe entre les pôles d'un électroaimant : chaque niveau se coupe en sous-niveaux et la raie se divise au spectroscope.",
  but:"Monte le champ B (curseur ou glisse dans le diagramme) et regarde la raie se diviser. Change de raie, observe le long de B, clique une composante pour voir ses transitions. Glisse sur la scène pour tourner autour de l'aimant.",
  aRetenir:"Dans un champ B, un niveau J se coupe en 2J + 1 sous-niveaux écartés de g·μ_B·B : un nombre pair de sous-niveaux trahit un spin demi-entier.",
  piege:"Le 1s de l'hydrogène (ℓ = 0) devrait rester un seul niveau sans spin : il se coupe pourtant en deux.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 300 : 340), f = k.canvas(phone ? 440 : 300);
    var raie = "cd", obs = "perp", sel = null;
    k.seg("Raie observée", [["cd", "Cd rouge (normal)"], ["d1", "Na D₁"], ["d2", "Na D₂"], ["h", "H : 1s"]], "cd", function(v){ raie = v; sel = null; });
    var bS = k.slider("Champ magnétique B", 0, ZM_BMAX, 0.05, 1, "T");
    var oS = k.seg("Observation", [["perp", "Perpendiculaire à B"], ["par", "Le long de B"]], "perp", function(v){ obs = v; sel = null; });
    var ro = k.readouts(["μ_B·B", "Composantes vues", "Écart extrême Δλ", "g haut / g bas"]);
    var nt = k.note("", "ok");
    var v = new Z3(); v.a = 0.62; v.b = 0.42; v.f = 18; v.set();
    zorbit(c, v, k, [0.05, 1.1]);
    var ph = [], acc = 0, tCyc = 0, GEO = null, dragB = false;
    /* ---- souris dans le diagramme : glisser dans l'éventail règle B ; clic sur une composante ---- */
    f.cv.style.touchAction = "none";
    f.pointer(function(type, p){
      if (!GEO) return;
      var inFan = p.x >= GEO.fx0 - 6 && p.x <= GEO.fx1 + 6 && p.y >= GEO.fy0 && p.y <= GEO.fy1;
      if (type === "down"){
        if (inFan){ dragB = true; setB(p.x); return; }
        var hit = null;
        (GEO.hits || []).forEach(function(h){ if (Math.abs(p.x - h.x) < 9 && p.y >= h.y0 && p.y <= h.y1) hit = h; });
        sel = hit ? (sel === hit.key ? null : hit.key) : null; k.redraw();
      }
      if (type === "drag" && dragB) setB(p.x);
      if (type === "move"){ var on = inFan || (GEO.hits || []).some(function(h){ return Math.abs(p.x - h.x) < 9 && p.y >= h.y0 && p.y <= h.y1; }); f.cv.style.cursor = on ? (inFan ? "ew-resize" : "pointer") : "default"; }
      if (type === "up") dragB = false;
    });
    function setB(x){ var b = (x - GEO.fx0) / (GEO.fx1 - GEO.fx0) * ZM_BMAX; bS.set(Math.round(Math.max(0, Math.min(ZM_BMAX, b)) / 0.05) * 0.05); k.redraw(); }
    var lp = k.loop(function(dt, t){
      tCyc += dt; acc += dt * 9;
      while (acc >= 1){ acc -= 1; ph.push({s:0, o:Math.random()}); }
      for (var i = ph.length - 1; i >= 0; i--){ ph[i].s += dt * 0.7; if (ph[i].s >= 1) ph.splice(i, 1); }
      if (!v.user){ v.a = 0.62 + 0.22 * Math.sin(t * 0.22); v.set(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var L = ZM[raie], B = bS.value, ctx = c.ctx, W = c.W, H = c.H, i, t = tCyc;
      var cs = raie === "h" ? [] : zmComps(L, obs), lines = zmLines(cs);
      var lc = raie === "h" ? [255, 150, 200] : zwl(L.lam);
      /* ================= scène 3D ================= */
      zlab(ctx, W, H, "#212c44", "#0a0f1b");
      v.sc = phone ? Math.min(W / 7.6, H / 4.4) : Math.min(W / 9, H / 4.9); v.cx = W * 0.5; v.cy = H * 0.47; v.clear();
      v.box(-3.7, -1.95, -1.7, 3.9, -1.78, 3.2, "#7a5232", {cols:[null, null, null, "#9c6b40"]});
      var fe = "#5d6672", cu = "#b8733a";
      v.box(-2.5, -1.78, -0.62, 2.5, -1.2, 0.62, fe);
      v.box(-2.5, -1.2, -0.62, -1.85, 0.62, 0.62, fe); v.box(1.85, -1.2, -0.62, 2.5, 0.62, 0.62, fe);
      var bored = obs === "par";
      [-1, 1].forEach(function(sg){
        v.cyl([sg * 1.85, 0, 0], [sg * 0.75, 0, 0], 0.5, 18, "#7d8794");
        v.cyl([sg * 1.72, 0, 0], [sg * 0.95, 0, 0], 0.82, 22, cu, {cap0:"#8a5328", cap1:"#d08a4c"});
        v.cyl([sg * 0.75, 0, 0], [sg * 0.3, 0, 0], 0.5, 18, "#9aa4b0", {r1:0.3, cap1:bored && sg > 0 ? "#1b1f26" : "#b9c2cc"});
      });
      /* lampe : tube de verre lumineux */
      var lcol = "rgb(" + lc.join(",") + ")";
      v.cyl([0, -1.2, 0], [0, -0.85, 0], 0.2, 12, "#2c3340");
      v.sprite(0, 0, 0, function(g, q){
        var a = v.p(0, -0.85, 0), b = v.p(0, 0.85, 0), wq = 0.12 * v.sc * q.s;
        zglow(g, q.x, q.y, 0.95 * v.sc * q.s * (0.92 + 0.08 * Math.sin(t * 9)), lc, 0.5);
        g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(220,235,255,.35)"; g.lineWidth = wq * 2 + 3; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        g.strokeStyle = za(lc, 0.95); g.lineWidth = wq * 2; g.stroke();
        g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = wq * 0.6; g.stroke(); g.restore();
      });
      /* spectroscope : le long de z (perpendiculaire) ou derrière le pôle percé (le long de B) */
      var sp = bored ? [[2.6, 0, 0], [3.3, 0, 0]] : [[0, 0, 1.3], [0, 0, 2.15]];
      v.cyl(sp[0], sp[1], 0.14, 12, "#2f3a4b", {cap0:"#9fd0ff"});
      if (bored){ v.box(3.3, -0.4, -0.42, 3.95, 0.4, 0.42, "#39465a"); v.cyl([3.6, 0, 0.3], [3.6, 0, 1.25], 0.13, 12, "#2f3a4b"); v.cyl([3.6, 0, 1.25], [3.6, 0, 1.5], 0.08, 10, "#141922"); v.box(3.35, -1.78, -0.25, 3.9, -0.4, 0.25, "#4a5566"); }
      else { v.box(-0.42, -0.4, 2.15, 0.42, 0.4, 2.85, "#39465a"); v.cyl([-0.3, 0, 2.5], [-1.25, 0, 3.0], 0.13, 12, "#2f3a4b"); v.cyl([-1.25, 0, 3.0], [-1.47, 0, 3.12], 0.08, 10, "#141922"); v.box(-0.25, -1.78, 2.25, 0.25, -0.4, 2.75, "#4a5566"); }
      /* faisceau et photons */
      var b0 = bored ? [0.12, 0, 0] : [0, 0, 0.12], b1 = bored ? [2.6, 0, 0] : [0, 0, 1.3];
      ph.forEach(function(p){
        var x = b0[0] + (b1[0] - b0[0]) * p.s, z = b0[2] + (b1[2] - b0[2]) * p.s;
        v.sprite(x, (p.o - 0.5) * 0.12, z, function(g, q){ zglow(g, q.x, q.y, 9 * q.s, lc, 0.85); });
      });
      /* lignes de champ entre les pôles (tirets qui défilent) */
      if (B > 0){
        v.sprite(0, 0.42, 0, function(g){
          g.save(); g.lineWidth = 1.4; g.setLineDash([6, 5]); g.lineDashOffset = -t * 30 * (0.3 + B / ZM_BMAX);
          g.strokeStyle = "rgba(140,200,255," + (0.25 + 0.35 * B / ZM_BMAX) + ")";
          [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2], [0, 0.3], [0, -0.3]].forEach(function(o){
            var a = v.p(-0.3, o[0], o[1]), b = v.p(0.3, o[0], o[1]); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); });
          g.restore();
        });
      }
      v.render(ctx);
      /* flèche B et étiquettes */
      var pa = v.p(-0.3, 1.05, 0), pb = v.p(0.3, 1.05, 0);
      if (B > 0) S.draw.arrow(c, pa.x, pa.y, pb.x, pb.y, "#8cc8ff", 2.4);
      zT(S, c, "B = " + zN(B, 2) + " T", (pa.x + pb.x) / 2, pa.y - 19, {size:zfz(c, 12.5), color:"#cfe6ff", weight:800});
      var lt = v.p(0, -1.3, 0);
      ztag(S, c, L.lampe, lt.x, lt.y + 12, {size:11, color:lcol});
      var em = v.p(-2.2, 1.0, 0); ztag(S, c, "électroaimant", em.x, em.y, {size:11});
      var se = bored ? v.p(3.6, 0.75, 0) : v.p(0, -0.15, 3.1);
      ztag(S, c, raie === "h" ? "détecteur micro-ondes" : bored ? "spectroscope (pôle percé)" : "spectroscope", se.x, se.y, {size:11});
      zT(S, c, "glisse pour tourner", W - 10, 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});

      /* ================= diagramme d'énergie + spectre ================= */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f5f7fb"; g.fillRect(0, 0, FW, FH);
      var dx0 = 8, dx1 = phone ? FW - 8 : FW * 0.56, dy0 = 6, dy1 = phone ? FH * 0.6 : FH - 6;
      var sx0 = phone ? 8 : FW * 0.56 + 10, sx1 = FW - 8, sy0 = phone ? FH * 0.6 + 6 : 6, sy1 = FH - 6;
      g.save(); zrr(g, dx0, dy0, dx1 - dx0, dy1 - dy0, 10); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#dde3ec"; g.stroke(); g.restore();
      zT(S, f, "Niveaux d'énergie", dx0 + 10, dy0 + 13, {size:zfz(f, 12), color:"#13233a", align:"left"});
      /* éventail : B en abscisse */
      var fx0 = dx0 + 34, fx1 = dx0 + (dx1 - dx0) * 0.42, fy0 = dy0 + 28, fy1 = dy1 - 22;
      var lx0 = fx1 + 18, lx1 = dx1 - 44;
      var two = raie !== "h", hBlk = two ? (fy1 - fy0) * 0.36 : (fy1 - fy0) * 0.7;
      var yU = two ? fy0 + hBlk / 2 + 4 : (fy0 + fy1) / 2, yL = fy1 - hBlk / 2 - 4;
      var emax = Math.max(L.gu * L.Ju, L.gl * L.Jl) * ZM_BMAX, sc = hBlk / 2 / emax;
      GEO = {fx0:fx0, fx1:fx1, fy0:fy0, fy1:fy1, hits:[]};
      function bx(b){ return fx0 + b / ZM_BMAX * (fx1 - fx0); }
      g.save(); g.strokeStyle = "#b8c2d0"; g.lineWidth = 1;
      g.beginPath(); g.moveTo(fx0, fy1 + 2); g.lineTo(fx1, fy1 + 2); g.stroke();
      for (i = 0; i <= ZM_BMAX; i++){ g.beginPath(); g.moveTo(bx(i), fy1 + 2); g.lineTo(bx(i), fy1 + 6); g.stroke(); zT(S, f, i === ZM_BMAX ? i + " T" : String(i), bx(i), fy1 + 13, {size:zfz(f, 10), color:"#5f6b7a", weight:600}); }
      zT(S, f, "B", fx0 - 14, fy1 + 13, {size:zfz(f, 10.5), color:"#5f6b7a", weight:800});
      g.restore();
      /* curseur B */
      g.save(); g.strokeStyle = "rgba(47,111,214,.35)"; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(bx(B), fy0 - 4); g.lineTo(bx(B), fy1); g.stroke(); g.restore();
      function fan(J, gg, yc, lab, col){
        var Ms = J === 0 ? [0] : zmM(J);
        Ms.forEach(function(M){
          g.save(); g.strokeStyle = col; g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(bx(0), yc); g.lineTo(bx(ZM_BMAX), yc - gg * M * ZM_BMAX * sc); g.stroke();
          var yb = yc - gg * M * B * sc; g.lineWidth = 2.6; g.beginPath(); g.moveTo(lx0, yb); g.lineTo(lx1, yb); g.stroke();
          g.setLineDash([2, 3]); g.lineWidth = 1; g.beginPath(); g.moveTo(bx(B), yb); g.lineTo(lx0, yb); g.stroke(); g.restore();
        });
        /* étiquettes M à droite, espacées */
        var ys = Ms.map(function(M){ return yc - gg * M * B * sc; }), minGap = 12;
        var spread = Ms.length > 1 && Math.abs(ys[0] - ys[1]) < minGap;
        Ms.forEach(function(M, j){
          var yy = spread ? yc + (j - (Ms.length - 1) / 2) * minGap : ys[j];
          if (Ms.length > 1) zT(S, f, (raie === "h" ? "m_s " : "M ") + zsgn(M), lx1 + 4, yy, {size:zfz(f, 10), color:"#3c4a5e", align:"left", weight:700});
        });
        zT(S, f, lab, dx0 + 10, yc - hBlk / 2 - 4, {size:zfz(f, 10.5), color:"#13233a", align:"left", weight:800});
      }
      if (two){
        fan(L.Ju, L.gu, yU, L.hi, "#2f6fd6"); fan(L.Jl, L.gl, yL, L.lo, "#1f8a5b");
        /* axe coupé */
        var ym = (yU + hBlk / 2 + yL - hBlk / 2) / 2;
        zT(S, f, "≈ " + zN(HC_EVNM5 / L.lam, 3) + " eV", (fx0 + fx1) / 2, ym - 8, {size:zfz(f, 10), color:"#8792a2", weight:700, bg:"rgba(255,255,255,.94)"});
        zT(S, f, "plus haut", (fx0 + fx1) / 2, ym + 8, {size:zfz(f, 10), color:"#8792a2", weight:700, bg:"rgba(255,255,255,.94)"});
        /* transitions : flèches entre sous-niveaux au champ B */
        var vis = cs.filter(function(o){ return o.s > 1e-9; }), nA = vis.length, aw = (lx1 - lx0) / (nA + 1);
        var cur = nA ? Math.floor(t / 0.7) % nA : -1;
        vis.forEach(function(o, j){
          var x = lx0 + aw * (j + 1), y1 = yU - L.gu * o.Mu * B * sc, y2 = yL + L.gl * (-o.Ml) * B * sc;
          var key = zN(o.dE, 4), on = sel == null ? j === cur : sel === key;
          g.save(); g.globalAlpha = sel != null && sel !== key ? 0.18 : on ? 1 : 0.55;
          S.draw.arrow(f, x, y1 + 2, x, y2 - 2, ZM_COL[String(o.q)], on ? 2.6 : 1.6); g.restore();
        });
        zT(S, f, "π", lx0 + 4, dy1 - 9, {size:zfz(f, 11), color:"#b88a1a", align:"left", weight:800});
        zT(S, f, "σ⁺", lx0 + 26, dy1 - 9, {size:zfz(f, 11), color:"#2f8fd6", align:"left", weight:800});
        zT(S, f, "σ⁻", lx0 + 52, dy1 - 9, {size:zfz(f, 11), color:"#d0504f", align:"left", weight:800});
      } else {
        fan(L.Ju, L.gu, yU, L.hi, "#2f6fd6");
        g.save(); g.setLineDash([5, 4]); g.strokeStyle = "rgba(120,130,145,.6)"; g.beginPath(); g.moveTo(fx0, yU); g.lineTo(lx1, yU); g.stroke(); g.restore();
        zT(S, f, "sans spin (ℓ = 0) : un seul niveau", (fx0 + lx1) / 2, yU + hBlk / 2 + 8, {size:zfz(f, 10), color:"#7a8596", weight:700});
        var yA = yU - L.gu * 0.5 * B * sc, yB = yU + L.gu * 0.5 * B * sc, xa = (lx0 + lx1) / 2;
        if (B > 0.05) S.draw.arrow(f, xa, yB - 1, xa, yA + 1, "#c0504f", 2.2);
      }
      zT(S, f, "écarts agrandis", dx1 - 8, dy0 + 13, {size:zfz(f, 10), color:"#8792a2", align:"right", weight:700});
      /* ---- spectre (oculaire) ---- */
      g.save(); zrr(g, sx0, sy0, sx1 - sx0, sy1 - sy0, 10); var gs = g.createLinearGradient(0, sy0, 0, sy1); gs.addColorStop(0, "#0c1424"); gs.addColorStop(1, "#05080f"); g.fillStyle = gs; g.fill(); g.restore();
      var px0 = sx0 + 12, px1 = sx1 - 12, py0 = sy0 + 42, py1 = sy1 - 34;
      if (raie !== "h"){
        zT(S, f, "Raie vue au spectroscope", sx0 + 10, sy0 + 13, {size:zfz(f, 12), color:"#e7eefb", align:"left"});
        var dmax = 0; lines.forEach(function(l){ dmax = Math.max(dmax, Math.abs(l.dE)); });
        var lam2 = L.lam * L.lam / HC_EVNM5 * MUB_EV * 1e3;  /* pm par (μB·T) */
        var Wpm = Math.max(1, (raie === "cd" ? 1 : raie === "d1" ? 4 / 3 : 5 / 3) * lam2 * ZM_BMAX * 1.22);
        function X(pm){ return (px0 + px1) / 2 + pm / Wpm * (px1 - px0) / 2; }
        /* profil : somme de gaussiennes (largeur Doppler ≈ 1,5 pm) */
        var sig = 1.5, NS = 220, prof = [], pmx = 0;
        for (i = 0; i <= NS; i++){
          var pm = -Wpm + 2 * Wpm * i / NS, s = 0;
          lines.forEach(function(l){ var c0 = -l.dE * lam2 * B; s += l.s * Math.exp(-Math.pow(pm - c0, 2) / (2 * sig * sig)); });
          prof.push(s); pmx = Math.max(pmx, s);
        }
        g.save(); g.globalCompositeOperation = "lighter";
        lines.forEach(function(l){
          var x = X(-l.dE * lam2 * B), hh = (py1 - py0) * (0.25 + 0.75 * l.s), key = zN(l.dE, 4), on = sel == null || sel === key;
          var gr = g.createLinearGradient(0, py1 - hh, 0, py1); gr.addColorStop(0, za(lc, 0)); gr.addColorStop(0.3, za(lc, on ? 0.9 : 0.25)); gr.addColorStop(1, za(lc, on ? 1 : 0.3));
          g.fillStyle = gr; g.fillRect(x - 2.2, py1 - hh, 4.4, hh);
          zglow(g, x, py1 - hh * 0.45, 14, lc, on ? 0.35 : 0.08);
          GEO.hits.push({x:x, y0:py0 - 10, y1:py1 + 30, key:key});
        });
        g.restore();
        g.save(); g.beginPath();
        for (i = 0; i <= NS; i++){ var xx = px0 + (px1 - px0) * i / NS, yy = py1 - prof[i] / Math.max(pmx, 1e-9) * (py1 - py0) * 0.98; if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); }
        g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1.2; g.stroke(); g.restore();
        /* repères π / σ sous chaque composante */
        lines.forEach(function(l){ var x = X(-l.dE * lam2 * B); if (B < 0.25) return;
          g.fillStyle = ZM_COL[String(l.q)]; g.beginPath(); g.arc(x, py1 + 6, 3, 0, TAU); g.fill(); });
        /* graduation en pm */
        var st = zstep(2 * Wpm, phone ? 4 : 5), x0 = Math.ceil(-Wpm / st) * st;
        g.strokeStyle = "rgba(200,210,230,.5)"; g.lineWidth = 1;
        for (var pv = x0; pv <= Wpm + 1e-9; pv += st){ var XX = X(pv); g.beginPath(); g.moveTo(XX, py1 + 12); g.lineTo(XX, py1 + 16); g.stroke();
          zT(S, f, zN(pv, 0), XX, py1 + 23, {size:zfz(f, 9.5), color:"#aab6c8", weight:600}); }
        zT(S, f, "Δλ (pm)", px1, sy0 + 13, {size:zfz(f, 10), color:"#aab6c8", align:"right", weight:700});
        var msg2 = B < 0.25 ? (B > 0 ? "composantes encore confondues" : "B = 0 : une seule raie") : obs === "par" ? "le long de B : pas de composante π" : "";
        if (msg2) zT(S, f, msg2, sx0 + 10, sy0 + 30, {size:zfz(f, 10), color:B < 0.25 ? "#ffd34d" : "#9fc8ff", align:"left", weight:700});
      } else {
        zT(S, f, "Résonance de spin", sx0 + 10, sy0 + 13, {size:zfz(f, 12), color:"#e7eefb", align:"left"});
        var nu = GS * MUB_EV * B / H_EVS / 1e9, fx = function(ghz){ return px0 + ghz / 60 * (px1 - px0); };
        g.strokeStyle = "rgba(200,210,230,.5)";
        for (var gz = 0; gz <= 60; gz += phone ? 20 : 10){ g.beginPath(); g.moveTo(fx(gz), py1 + 12); g.lineTo(fx(gz), py1 + 16); g.stroke(); zT(S, f, String(gz), fx(gz), py1 + 23, {size:zfz(f, 9.5), color:"#aab6c8", weight:600}); }
        zT(S, f, "ν (GHz)", px1, sy0 + 13, {size:zfz(f, 10), color:"#aab6c8", align:"right", weight:700});
        if (B > 0.05){
          g.save(); g.beginPath();
          for (i = 0; i <= 200; i++){ var gq = 60 * i / 200, yq = py1 - (py1 - py0) * 0.9 * Math.exp(-Math.pow((gq - nu) / 0.8, 2)); if (i) g.lineTo(fx(gq), yq); else g.moveTo(fx(gq), yq); }
          g.strokeStyle = "#f07a7a"; g.lineWidth = 2; g.stroke(); g.restore();
          zglow(g, fx(nu), py0 + (py1 - py0) * 0.3, 18, "#f07a7a", 0.35 + 0.2 * Math.sin(t * 4));
        }
        zT(S, f, "absorption de micro-ondes", sx0 + 10, sy0 + 30, {size:zfz(f, 10), color:"#9fc8ff", align:"left", weight:700});
      }
      /* ---- afficheurs ---- */
      var muB = MUB_EV * B;
      if (raie === "h"){
        zrelabel(k, ["μ_B·B", "Niveaux de 1s", "ΔE = g_s·μ_B·B", "ν = ΔE/h"]);
        ro.set(0, zN(muB * 1e6, 1) + " µeV"); ro.set(1, B > 0 ? "2" : "1 (B = 0)");
        ro.set(2, zN(GS * muB * 1e6, 1) + " µeV"); ro.set(3, zN(GS * muB / H_EVS / 1e9, 2) + " GHz");
        nt.set("Sans spin, ℓ = 0 donne 2ℓ + 1 = 1 seul niveau. On en observe deux, écartés de g_s·μ_B·B avec g_s ≈ 2,002 : un moment cinétique s = ½ donne 2s + 1 = 2 orientations (on néglige le spin du proton : écart hyperfin 1,42 GHz).", "warn");
      } else {
        zrelabel(k, ["μ_B·B", "Composantes vues", "Écart extrême Δλ", "g haut / g bas"]);
        var ext = 0; lines.forEach(function(l){ ext = Math.max(ext, Math.abs(l.dE)); });
        var lam2b = L.lam * L.lam / HC_EVNM5 * muB * 1e3;
        ro.set(0, zN(muB * 1e6, 1) + " µeV");
        ro.set(1, String(lines.length) + (B === 0 ? " (confondues)" : ""));
        ro.set(2, "± " + zN(ext * lam2b, 1) + " pm");
        ro.set(3, zfrac(L.gu) + " / " + zfrac(L.gl));
        var nAll = zmLines(zmComps(L, "perp")).length, sPar = obs === "par" ? " Le long de B, les composantes π (ΔM = 0) n'envoient pas de lumière vers toi : il en reste " + lines.length + "." : "";
        nt.set((L.type === "normal" ? "Effet Zeeman normal : les deux niveaux ont g = 1 (spins appariés, S = 0) ; les sous-niveaux sont écartés de μ_B·B et la raie donne 3 composantes." :
          "Effet Zeeman anomal : le spin de l'électron change g (2/3, 4/3 ou 2) ; les écarts diffèrent en haut et en bas, d'où " + nAll + " composantes au lieu de 3.") + sPar, "ok");
      }
    });
  }
});
/* =====================================================================
   2. Addition de deux moments cinétiques (pq08)
   ===================================================================== */
function amJs(j1, j2){ var a = []; for (var j = Math.abs(j1 - j2); j <= j1 + j2 + 1e-9; j += 1) a.push(Math.round(j * 2) / 2); return a; }
function amLen(j){ return Math.sqrt(j * (j + 1)); }

SFA.sim({
  id:"pq-addition-moments-cinetiques", ch:"pq08", tag:"Moment cinétique",
  titre:"Additionner deux moments cinétiques : la règle du triangle",
  resume:"Deux vecteurs J₁ et J₂ précessent autour de leur somme J, qui tourne elle-même sur un cône autour de z.",
  but:"Règle j₁ et j₂, puis clique une case (j, m) dans l'échelle des états permis : le triangle J₁ + J₂ = J se reforme en 3D. Glisse sur la scène pour tourner la vue.",
  aRetenir:"j va de |j₁ − j₂| à j₁ + j₂ par pas de 1, et Σ(2j + 1) = (2j₁ + 1)(2j₂ + 1) : on ne crée ni ne perd d'état.",
  piege:"|J| vaut √(j(j + 1)) ħ et non j·ħ : J n'est jamais aligné sur z, il reste sur un cône.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 330 : 380), f = k.canvas(phone ? 250 : 220);
    var j1S = k.slider("j₁ (premier moment, par ex. ℓ)", 0, 3, 0.5, 1, "", function(){ reset(); });
    var j2S = k.slider("j₂ (second moment, par ex. s)", 0, 3, 0.5, 0.5, "", function(){ reset(); });
    k.button("Électron 2p : ℓ = 1, s = ½", function(){ j1S.set(1); j2S.set(0.5); reset(); }, true);
    k.button("Deux spins ½ (hélium)", function(){ j1S.set(0.5); j2S.set(0.5); reset(); });
    var ro = k.readouts(["|J| = √(j(j+1)) ħ", "J_z = m ħ", "J₁·J₂", "Σ(2j + 1) = (2j₁ + 1)(2j₂ + 1)"]);
    var nt = k.note("", "ok");
    var J = 1.5, M = 1.5, trail = [], GEO = {cols:[]};
    function reset(){ var js = amJs(j1S.value, j2S.value); J = js[js.length - 1]; M = J; trail = []; }
    reset();
    var v = new Z3(); v.a = 0.5; v.b = 0.32; v.f = 16; v.set();
    zorbit(c, v, k, [-0.3, 1.2]);
    f.cv.style.touchAction = "none";
    function hitRung(p){ var h = null; GEO.cols.forEach(function(col){ col.rungs.forEach(function(r){ if (Math.abs(p.x - col.x) < col.w / 2 + 4 && Math.abs(p.y - r.y) < Math.max(5, r.h / 2 + 1)) h = {j:col.j, m:r.m}; }); }); return h; }
    f.pointer(function(type, p){
      if (type === "down"){ var h = hitRung(p); if (h){ J = h.j; M = h.m; trail = []; k.redraw(); } }
      if (type === "move") f.cv.style.cursor = hitRung(p) ? "pointer" : "default";
    });
    var phi = 0, psi = 0;
    var lp = k.loop(function(dt, t){
      phi += dt * 0.55; psi += dt * 1.7;
      if (!v.user){ v.a = 0.5 + 0.25 * Math.sin(t * 0.18); v.set(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, i, j1 = j1S.value, j2 = j2S.value;
      var js = amJs(j1, j2); if (js.indexOf(J) < 0){ J = js[js.length - 1]; M = J; }
      if (Math.abs(M) > J) M = J;
      var L1 = amLen(j1), L2 = amLen(j2), LJ = amLen(J), Lmax = Math.max(amLen(j1 + j2), 0.9);
      var u = 2.9 / Lmax;   /* unités de scène par ħ */
      /* direction de J */
      var th = LJ > 0 ? Math.acos(M / LJ) : 0, eJ = [Math.sin(th) * Math.cos(phi), Math.cos(th), Math.sin(th) * Math.sin(phi)];
      /* base perpendiculaire à J */
      var t0 = Math.abs(eJ[1]) < 0.95 ? [0, 1, 0] : [1, 0, 0];
      var e1 = [eJ[1] * t0[2] - eJ[2] * t0[1], eJ[2] * t0[0] - eJ[0] * t0[2], eJ[0] * t0[1] - eJ[1] * t0[0]], n1 = Math.hypot(e1[0], e1[1], e1[2]);
      e1 = [e1[0] / n1, e1[1] / n1, e1[2] / n1];
      var e2 = [eJ[1] * e1[2] - eJ[2] * e1[1], eJ[2] * e1[0] - eJ[0] * e1[2], eJ[0] * e1[1] - eJ[1] * e1[0]];
      var V1, VJ = [eJ[0] * LJ, eJ[1] * LJ, eJ[2] * LJ], ca = 1, sa = 0;
      if (LJ > 1e-9 && L1 > 1e-9){ ca = (LJ * LJ + L1 * L1 - L2 * L2) / (2 * LJ * L1); ca = Math.max(-1, Math.min(1, ca)); sa = Math.sqrt(1 - ca * ca); }
      if (LJ < 1e-9){ /* J = 0 : J₁ = −J₂ tournent librement */
        var tq = 1.0; V1 = [L1 * Math.sin(tq) * Math.cos(psi), L1 * Math.cos(tq), L1 * Math.sin(tq) * Math.sin(psi)];
      } else {
        var cp = Math.cos(psi), sp = Math.sin(psi);
        V1 = [L1 * (ca * eJ[0] + sa * (cp * e1[0] + sp * e2[0])), L1 * (ca * eJ[1] + sa * (cp * e1[1] + sp * e2[1])), L1 * (ca * eJ[2] + sa * (cp * e1[2] + sp * e2[2]))];
      }
      function sc3(a){ return [a[0] * u, a[1] * u, a[2] * u]; }
      var P1 = sc3(V1), PJ = sc3(VJ);
      trail.push(P1); if (trail.length > 160) trail.shift();
      /* ---- scène ---- */
      zlab(ctx, W, H, "#1f2a44", "#0a0f1b");
      /* pièces polaires de l'aimant (axe z = direction du champ), en bord de cadre */
      [[0, 1], [H, -1]].forEach(function(pp){
        var y0 = pp[0], sg = pp[1], hh = 30, wt = W * 0.16, wb = W * 0.3;
        var gp = ctx.createLinearGradient(W / 2 - wb / 2, 0, W / 2 + wb / 2, 0); gp.addColorStop(0, "#3b434f"); gp.addColorStop(0.45, "#9aa4b1"); gp.addColorStop(1, "#2c333d");
        ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(W / 2 - wb / 2, y0); ctx.lineTo(W / 2 + wb / 2, y0); ctx.lineTo(W / 2 + wt / 2, y0 + sg * hh); ctx.lineTo(W / 2 - wt / 2, y0 + sg * hh); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(W / 2 - wt / 2, y0 + sg * hh - (sg > 0 ? 2 : 0), wt, 2);
        zT(S, c, sg > 0 ? "N" : "S", W / 2, y0 + sg * hh * 0.5, {size:zfz(c, 12), color:"#eef3fb", weight:800});
      });
      var cyOff = LJ > 1e-9 ? M / LJ : 0;
      v.sc = Math.min(W / 5.4, (H - 64) / 5.4); v.cx = W * 0.5; v.cy = H * 0.5 + cyOff * v.sc * 1.25; v.clear();
      /* cône de J autour de z */
      var rC = Math.sqrt(Math.max(0, LJ * LJ - M * M)) * u, hC = M * u, NC = 36;
      if (LJ > 1e-9) for (i = 0; i < NC; i++){
        var a0 = i / NC * TAU, a1 = (i + 1) / NC * TAU;
        v.face([[0, 0, 0], [rC * Math.cos(a0), hC, rC * Math.sin(a0)], [rC * Math.cos(a1), hC, rC * Math.sin(a1)]], "#8fb4ff", {alpha:0.13, glow:true});
      }
      /* noyau / atome au centre */
      v.sprite(0, 0, 0, function(g, q){ zglow(g, q.x, q.y, 0.55 * v.sc * q.s, "#9cc4ff", 0.45); zball(g, q.x, q.y, 0.16 * v.sc * q.s, "#e8eef8"); });
      /* vecteurs : J₁ depuis l'origine, J₂ au bout de J₁ (triangle), J somme */
      if (L1 > 1e-9) zarrow3(v, [0, 0, 0], P1, 0.065, "#4f8ff0");
      if (L2 > 1e-9) zarrow3(v, P1, PJ, 0.065, "#f08a3c");
      if (LJ > 1e-9) zarrow3(v, [0, 0, 0], PJ, 0.085, "#f4d35e");
      v.render(ctx);
      /* axe z, cercles et traînée (dessin 2D par-dessus, fin) */
      var z0 = v.p(0, -2.9, 0), z1 = v.p(0, 2.9, 0);
      ctx.save(); ctx.strokeStyle = "rgba(200,215,240,.55)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(z0.x, z0.y); ctx.lineTo(z1.x, z1.y); ctx.stroke();
      function circ(cen, ax, r, col, dash){
        var t1 = Math.abs(ax[1]) < 0.95 ? [0, 1, 0] : [1, 0, 0], a = [ax[1] * t1[2] - ax[2] * t1[1], ax[2] * t1[0] - ax[0] * t1[2], ax[0] * t1[1] - ax[1] * t1[0]], na = Math.hypot(a[0], a[1], a[2]);
        a = [a[0] / na, a[1] / na, a[2] / na]; var b = [ax[1] * a[2] - ax[2] * a[1], ax[2] * a[0] - ax[0] * a[2], ax[0] * a[1] - ax[1] * a[0]];
        ctx.strokeStyle = col; ctx.setLineDash(dash || []); ctx.beginPath();
        for (var q = 0; q <= 48; q++){ var w = q / 48 * TAU, P = v.p(cen[0] + r * (Math.cos(w) * a[0] + Math.sin(w) * b[0]), cen[1] + r * (Math.cos(w) * a[1] + Math.sin(w) * b[1]), cen[2] + r * (Math.cos(w) * a[2] + Math.sin(w) * b[2])); if (q) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); }
        ctx.stroke();
      }
      ctx.lineWidth = 1.4;
      if (LJ > 1e-9) circ([0, hC, 0], [0, 1, 0], rC, "rgba(244,211,94,.7)");
      if (LJ > 1e-9 && L1 > 1e-9 && sa > 1e-6) circ([eJ[0] * L1 * ca * u, eJ[1] * L1 * ca * u, eJ[2] * L1 * ca * u], eJ, L1 * sa * u, "rgba(120,170,255,.65)", [4, 4]);
      /* projection de J sur z */
      if (LJ > 1e-9){ var pj = v.p(PJ[0], PJ[1], PJ[2]), pz = v.p(0, PJ[1], 0); ctx.strokeStyle = "rgba(244,211,94,.6)"; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(pj.x, pj.y); ctx.lineTo(pz.x, pz.y); ctx.stroke(); }
      ctx.setLineDash([]);
      /* traînée du bout de J₁ */
      for (i = 1; i < trail.length; i++){ var A = v.p(trail[i - 1][0], trail[i - 1][1], trail[i - 1][2]), Bq = v.p(trail[i][0], trail[i][1], trail[i][2]); ctx.strokeStyle = "rgba(110,165,255," + (i / trail.length * 0.6) + ")"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(Bq.x, Bq.y); ctx.stroke(); }
      ctx.restore();
      /* étiquettes des vecteurs, au milieu de chaque flèche, décalées */
      var lab = [];
      if (L1 > 1e-9){ var m1 = v.p(P1[0] * 0.55, P1[1] * 0.55, P1[2] * 0.55); lab.push(["J₁", m1, "#8db8ff"]); }
      if (L2 > 1e-9){ var m2 = v.p((P1[0] + PJ[0]) / 2, (P1[1] + PJ[1]) / 2, (P1[2] + PJ[2]) / 2); lab.push(["J₂", m2, "#ffb27a"]); }
      if (LJ > 1e-9){ var mJ = v.p(PJ[0] * 1.08, PJ[1] * 1.08, PJ[2] * 1.08); lab.push(["J", mJ, "#f4d35e"]); }
      lab.forEach(function(L, n){
        var x = L[1].x + 14, y = L[1].y;
        lab.slice(0, n).forEach(function(o){ if (Math.abs(o.y2 - y) < 24 && Math.abs(o.x2 - x) < 34) y = o.y2 + (y >= o.y2 ? 24 : -24); });
        L.x2 = x; L.y2 = y; lab[n].y2 = y; lab[n].x2 = x;
        ztag(S, c, L[0], x, y, {size:13, color:L[2], align:"left"});
      });
      ztag(S, c, "axe z = direction de B", W / 2 + W * 0.16, 22, {size:10.5, align:"left"});
      zT(S, c, "glisse pour tourner", W - 10, H - 14, {size:zfz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      ztag(S, c, "j = " + zfrac(J) + "   m = " + zsgn(M) + (LJ > 0 ? "   θ = " + zN(Math.acos(M / LJ) * 180 / PI, 1) + "°" : "   (J = 0 : pas de cône)"), 10, H - 18, {size:phone ? 11 : 12.5, align:"left", color:"#f4d35e"});

      /* ---- échelle des états permis ---- */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f5f7fb"; g.fillRect(0, 0, FW, FH);
      zT(S, f, "États permis : j de |j₁ − j₂| à j₁ + j₂", 12, 14, {size:zfz(f, 12.5), color:"#13233a", align:"left"});
      var nCol = js.length, colW = Math.min(92, (FW - 70) / nCol), x0 = 48 + (FW - 56 - colW * nCol) / 2, top = 34, bot = FH - 44;
      var mMax = j1 + j2, rungH = Math.min(24, (bot - top) / (2 * mMax + 1));
      GEO.cols = [];
      js.forEach(function(jj, n){
        var cx = x0 + colW * (n + 0.5), col = {x:cx, w:colW * 0.7, j:jj, rungs:[]};
        for (var mm = jj; mm >= -jj - 1e-9; mm -= 1){
          var y = (top + bot) / 2 - mm * rungH, on = jj === J && Math.abs(mm - M) < 1e-9, sameJ = jj === J;
          g.save(); zrr(g, cx - colW * 0.35, y - rungH * 0.36, colW * 0.7, rungH * 0.72, 3);
          g.fillStyle = on ? "#f4b400" : sameJ ? "#ffe8a3" : "#dbe4f2"; g.fill(); g.restore();
          col.rungs.push({m:mm, y:y, h:rungH});
        }
        GEO.cols.push(col);
        zT(S, f, "j = " + zfrac(jj), cx, bot + 12, {size:zfz(f, 11), color:jj === J ? "#9a6a00" : "#13233a", weight:800});
        zT(S, f, String(2 * jj + 1), cx, bot + 27, {size:zfz(f, 10), color:"#5f6b7a", weight:700});
      });
      /* repère m sur la gauche */
      zT(S, f, "2j + 1", x0 - 8, bot + 27, {size:zfz(f, 9.5), color:"#7a8596", align:"right", weight:700});
      var mStep = rungH >= 12 ? 1 : rungH >= 6 ? 2 : 4;
      for (var mq = mMax, nq = 0; mq >= -mMax - 1e-9; mq -= 1, nq++){ if (nq % mStep) continue;
        zT(S, f, (nq === 0 ? "m = " : "") + zsgn(mq), x0 - 8, (top + bot) / 2 - mq * rungH, {size:zfz(f, 9.5), color:"#7a8596", align:"right", weight:700}); }
      /* ---- afficheurs ---- */
      var dot12 = (J * (J + 1) - j1 * (j1 + 1) - j2 * (j2 + 1)) / 2;
      ro.set(0, zN(LJ, 3) + " ħ");
      ro.set(1, zsgn(M) + " ħ");
      ro.set(2, zN(dot12, 3) + " ħ²");
      var sum = js.map(function(jj){ return 2 * jj + 1; });
      ro.set(3, (sum.length <= 3 ? sum.join(" + ") : sum[0] + " + … + " + sum[sum.length - 1]) + " = " + (2 * j1 + 1) * (2 * j2 + 1));
      var cas = (j1 === 1 && j2 === 0.5) ? "Électron 2p : ℓ = 1 et s = ½ donnent j = ½ (2p₁/₂) ou j = 3/2 (2p₃/₂), avec 2 + 4 = 6 états. " :
        (j1 === 0.5 && j2 === 0.5) ? "Deux spins ½ : S = 0 (singulet, 1 état) ou S = 1 (triplet, 3 états), soit 4 états : c'est le parahélium et l'orthohélium. " : "";
      nt.set(cas + "Le triangle de côtés √(j₁(j₁+1)), √(j₂(j₂+1)) et √(j(j+1)) tourne autour de J ; seule la projection J_z = mħ reste fixe. J₁·J₂ = [j(j+1) − j₁(j₁+1) − j₂(j₂+1)] ħ²/2.", "ok");
    });
  }
});
/* =====================================================================
   3. Structure fine, Lamb et raie de 21 cm (pq08)
   ===================================================================== */
var FS_A = 7.2973525693e-3, FS_RY = 13.605693122994;
function fsDirac(n, j){ var En = -FS_RY / (n * n); return En * FS_A * FS_A / (n * n) * (n / (j + 0.5) - 0.75); }
var FS_HF = 1420.405751768e6 * H_EVS, FS_L1S = 8172.9e6 * H_EVS, FS_L2S = 1057.845e6 * H_EVS;
/* niveaux (énergies en eV relatives au niveau de Bohr de la même couche : d) ; col : 0 Bohr, 1 Dirac, 2 Lamb, 3 hyperfin */
function fsLevels(){
  var L = [], i;
  for (var n = 1; n <= 4; n++) L.push({id:"b" + n, n:n, col:0, d:0, lab:n === 1 ? "1s" : n === 2 ? "2s, 2p" : "n = " + n});
  var d1 = fsDirac(1, 0.5), d2a = fsDirac(2, 0.5), d2b = fsDirac(2, 1.5);
  [[1, "1s", "1s₁/₂", d1, FS_L1S, FS_HF, [[1, 0.25], [0, -0.75]], "b1"],
   [2, "2s", "2s₁/₂", d2a, FS_L2S, 177.556e6 * H_EVS, [[1, 0.25], [0, -0.75]], "b2"],
   [2, "2p1", "2p₁/₂", d2a, 0, 59.19e6 * H_EVS, [[1, 0.25], [0, -0.75]], "b2"],
   [2, "2p3", "2p₃/₂", d2b, 0, 23.65e6 * H_EVS, [[2, 0.375], [1, -0.625]], "b2"]].forEach(function(r){
    L.push({id:"d" + r[1], n:r[0], col:1, d:r[3], lab:r[2], par:r[7], key:r[1]});
    L.push({id:"l" + r[1], n:r[0], col:2, d:r[3] + r[4], lab:r[2], par:"d" + r[1], key:r[1]});
    r[6].forEach(function(F){ L.push({id:"h" + r[1] + F[0], n:r[0], col:3, d:r[3] + r[4] + F[1] * r[5], lab:"F = " + F[0], par:"l" + r[1], key:r[1]}); });
  });
  for (n = 3; n <= 4; n++) for (i = 1; i <= 3; i++) L.push({id:"x" + n + i, n:n, col:i, d:0, lab:"n = " + n, par:i === 1 ? "b" + n : "x" + n + (i - 1)});
  /* 1s, 2s/2p : les colonnes Dirac/Lamb/hyperfin du niveau dégénéré de Bohr partent de b1, b2 */
  return L;
}
var FS_LEV = fsLevels(), FS_BYID = {}; FS_LEV.forEach(function(l){ FS_BYID[l.id] = l; l.E = -FS_RY / (l.n * l.n) + l.d; });
/* cibles de la loupe : énergie de Bohr, grossissement conseillé, ancres du centre (log10 G → décalage en µeV) */
var FS_T = {
  h1s:{nom:"1s : hyperfin (21 cm)", n:1, z:6.0, anc:[[4.4, -90], [5.0, -147.33], [5.8, -148.8], [6.3, -148.8], [6.8, -145.86]]},
  fs2:{nom:"n = 2 : structure fine", n:2, z:5.3, anc:[[5.3, -32], [6.4, -11.32]]},
  lamb:{nom:"2s et 2p₁/₂ : Lamb", n:2, z:6.25, anc:[[5.3, -32], [6.0, -54.4], [6.4, -54.4], [6.9, -52.41]]}
};
function fsCenter(T, lz){
  var Eb = -FS_RY / (T.n * T.n), Z = Math.pow(10, lz), c0 = -7.2;
  var a = T.anc, off = a[0][1];
  for (var i = 0; i < a.length - 1; i++) if (lz > a[i][0]) off = lz >= a[i + 1][0] ? a[i + 1][1] : a[i][1] + (a[i + 1][1] - a[i][1]) * (lz - a[i][0]) / (a[i + 1][0] - a[i][0]);
  var w = Math.min(1, Math.max(0, (lz - 1.5) / 2.5));   /* le décalage fin n'agit qu'aux forts grossissements */
  return Eb + (c0 - Eb) / (Z * Z) + off * 1e-6 * w;
}
/* Galaxie : bras spiraux logarithmiques, courbe de rotation plate */
var GX = {V0:220, R0:8.5, pitch:12 * PI / 180, arms:[0.3, 1.87, 3.44, 5.01]};
function gxDens(x, y){
  var R = Math.hypot(x, y); if (R < 2.5 || R > 17) return 0;
  var th = Math.atan2(y, x), s = 0, tp = Math.tan(GX.pitch);
  GX.arms.forEach(function(a0){
    var ta = a0 + Math.log(R / 4) / tp, dth = th - ta; dth = dth - TAU * Math.round(dth / TAU);
    var d = R * Math.abs(dth) * Math.sin(GX.pitch); s += Math.exp(-d * d / (2 * 0.32 * 0.32));
  });
  return (s + 0.06) * (R > 14 ? Math.exp(-(R - 14)) : 1);
}
/* vitesse radiale (km/s) d'un point à la distance s (kpc) dans la direction de longitude l (rad) ; Soleil en (0, −R0), centre à l'origine */
function gxVr(l, s){
  var x = -s * Math.sin(l), y = -GX.R0 + s * Math.cos(l), R = Math.hypot(x, y);
  return {x:x, y:y, v:GX.V0 * Math.sin(l) * (GX.R0 / R - 1)};
}

/* <v8 pq-structure-fine-hyperfine-21cm> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : on grossit un niveau un million de fois ; il se dédouble, le spin bascule, et λ = hc/ΔE se mesure à la règle */
var M = D.M, H = 620, HC = 1.23984198e-6, N2 = D.nz;
SFA.sim({
  id:"pq-structure-fine-hyperfine-21cm", ch:"pq08", tag:"Spin",
  titre:"Zoom sur un niveau : structure fine, Lamb et raie de 21 cm",
  resume:"On grossit le niveau 1s de l'hydrogène 1,6 million de fois : il y en a deux, séparés de 5,87 µeV. Le spin de l'électron bascule de l'un à l'autre et émet une onde de 21,1 cm.",
  but:"Choisis où poser la loupe, puis fais glisser le diagramme vers le haut ou vers le bas pour changer le grossissement. Chaque colonne ajoute un effet : Bohr, Dirac (structure fine), Lamb, puis le spin du proton (hyperfin). En bas, l'onde émise, mesurée à la règle.",
  aRetenir:"La structure fine est de l'ordre de α²·|Eₙ| ou moins : pour 1s, α²·|E₁|/4 = 181 µeV. L'écart hyperfin de 1s est encore 30 fois plus petit, car le proton, bien plus lourd que l'électron, est un aimant beaucoup plus faible : 1s se coupe en F = 1 et F = 0, séparés de 5,87 µeV, soit 1 420 MHz et λ = 21,1 cm.",
  piege:"F = 1 et F = 0 viennent de l'orientation relative des spins de l'électron et du proton, pas d'un changement d'orbite.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, vol = null, tgt = "h1s", op = 1;
    var ZF = {h1s:6.2, fs2:5.3, lamb:6.25}, GAP = {h1s:FS_HF, fs2:fsDirac(2, 1.5) - fsDirac(2, 0.5), lamb:FS_L2S};
    var tS = k.seg("Loupe sur", [["h1s", "1s : hyperfin (21 cm)"], ["fs2", "n = 2 : structure fine"], ["lamb", "2s et 2p₁/₂ : Lamb"]], "h1s", function(v){ var z = zS.value, old = tgt; demo.stop(); tgt = v; vole(ZF[v], FS_T[old].n !== FS_T[v].n && z > 2); });
    var zS = k.slider("Grossissement (log₁₀)", 0, 7, 0.05, 0, "", function(){ stop(); });
    k.button("Grossir jusqu'à l'écart", function(){ stop(); vole(ZF[tgt]); }, true); k.button("Revenir à × 1", function(){ stop(); vole(0); });
    var demo = D.demo(k, function(){ vol = null; drive(0); }), ro = k.readouts(["Grossissement", "Écart sous la loupe", "Fréquence ν = ΔE/h", "Longueur d'onde λ = c/ν"]), nt = D.note(k);
    function stop(){ demo.stop(); vol = null; }
    function vole(z1, via){ var z0 = zS.value, L = via ? [[0, z0], [0.9, 0.6], [2.4, z1]] : [[0, z0], [Math.max(0.8, Math.abs(z1 - z0) * 0.32), z1]]; vol = {t:0, L:L}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ tgt = t > 19.9 && t < 27.9 ? "fs2" : "h1s"; tS.set(tgt); zS.set(va(t, [[1.4, 0], [3.2, 4.4], [5.4, 4.4], [7, 6.2], [18.5, 6.2], [19.9, 0], [21.8, 5.3], [26.8, 5.3], [28, 0]])); op = D.ease(D.u(t, 10, 10.8)) * (1 - D.ease(D.u(t, 18.3, 19))) + D.ease(D.u(t, 21.7, 22.4)) * (1 - D.ease(D.u(t, 26.7, 27.4))); }
    var TI = [[0, "Un seul niveau 1s ?", ["l'état fondamental de l'hydrogène, à −13,6 eV"]],
      [1.5, [["On grossit "], ["25 000 fois", "OR"]], ["toujours le même niveau, vu de plus près", "le même niveau, vu de plus près"]],
      [3.2, [["Il est plus bas de "], ["181 µeV", "BL"]], ["structure fine : la relativité et le spin de l'électron", "relativité et spin de l'électron"]],
      [5.4, [["On grossit "], ["1,6 million de fois", "OR"]], ["l'effet du spin du proton est encore 30 fois plus petit", "l'effet du proton est 30 fois plus petit"]],
      [7, [["Il y en a deux : "], ["5,87 µeV", "BL"]], ["le proton a un spin aussi : parallèle ou opposé à celui de l'électron", "spins du proton et de l'électron : parallèles ou opposés", "spins parallèles ou opposés"]],
      [9.5, [["Le "], ["spin", "VE"], [" bascule"]], ["l'atome passe de *F* = 1 à *F* = 0 et perd 5,87 µeV", "l'atome passe de *F* = 1 à *F* = 0"]],
      [11, [["Il émet une onde de "], ["21,1 cm", "RO"]], ["la largeur d'une feuille A4, à 1 mm près"]],
      [14.8, "La raie de l'hydrogène", ["très rare pour un atome, mais la Galaxie est pleine d'hydrogène", "rare, mais la Galaxie est pleine d'hydrogène"]],
      [18.5, [["Et le niveau *n* = 2 ?"]], ["on dézoome, puis on recommence"]],
      [21.8, [["Structure fine : "], ["2,74 cm", "RO"]], ["45,3 µeV entre 2p_{3/2} et 2p_{1/2}"]],
      [24.4, "Petit écart, grande onde", ["45,3 µeV donnent 2,74 cm ; 5,87 µeV donnent 21,1 cm", "45,3 µeV : 2,74 cm ; 5,87 µeV : 21,1 cm"]]];
    c.pointer(function(type, q){ var p = V.pt(q), z = p.y > 180 && p.y < (G.bas || 450); if (type === "move"){ c.cv.style.cursor = z ? "ns-resize" : "default"; return; } if (type === "down" && z){ stop(); drag = {y:p.y, z:zS.value}; } if (type === "drag" && drag) zS.set(D.clamp(drag.z + (drag.y - p.y) * 0.02, 0, 7)); if (type === "up") drag = null; render(); });
    function en(E){ E = Math.abs(E); return E >= 0.1 ? N2(E, 2) + " eV" : E >= 1e-3 ? N2(E * 1e3, 1) + " meV" : N2(E * 1e6, E < 1e-5 ? 2 : E < 1e-4 ? 1 : 0) + " µeV"; }
    function rond(z){ var d = Math.pow(10, Math.max(0, Math.floor(Math.log10(z)) - 1)); return D.fx(Math.round(z / d) * d, 0); }
    /* spin : petite flèche verticale traversant la particule ; a = angle (0 : vers le haut) */
    function spin(ctx, x, y, L, a, col, w){ var dx = Math.sin(a) * L, dy = -Math.cos(a) * L; M.fl(ctx, x - dx, y - dy, x + dx, y + dy, col, w, 10); }
    /* atome : proton au centre, électron sur son orbite ; sp = opacité des spins, a = angle du spin de l'électron */
    function atome(ctx, x, y, R, a, sp, al){ if (al < 0.02) return; ctx.save(); ctx.globalAlpha *= al; M.cercle(ctx, x, y, R, M.pale(ctx, "GR", 0.35), 1.2); var g = -0.5 + T0 * 0.9, ex = x + Math.cos(g) * R, ey = y + Math.sin(g) * R * 1; if (sp > 0){ ctx.save(); ctx.globalAlpha *= sp; spin(ctx, x, y, R * 0.72, 0, "EN", 2.8); spin(ctx, ex, ey, R * 0.72, a, "VE", 3.2); ctx.restore(); } M.pt(ctx, x, y, "EN", R * 0.19 + 1.5); M.pt(ctx, ex, ey, "VE", R * 0.1 + 2); ctx.restore(); }
    var NOM = {"1s":"1s", "2s":"2s_{1/2}", "2p1":"2p_{1/2}", "2p3":"2p_{3/2}"};
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, lz = zS.value, Z = Math.pow(10, lz), T = FS_T[tgt], gap = GAP[tgt], lam = HC / gap * 100, nu = gap / H_EVS, i; if (!on) op = 1;
      M.page(ctx, W, H); var y0 = 220, y1 = D.lerp(556, 452, op), HE = 16 / Z, cE = fsCenter(T, lz), mid = (y0 + y1) / 2, hh = y1 - y0, px = gap / HE * hh, vu = px > 9; G.bas = y1;
      function yE(E){ return mid - (E - cE) / HE * hh; } function part(o, fx){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fx(); ctx.restore(); } } function bande(a, b, f){ return D.u(t, a, a + f) * (1 - D.u(t, b - f, b)); }
      var sE = N2(gap * 1e6, gap > 1e-5 ? 1 : 2) + " µeV", sL = N2(lam, lam > 10 ? 1 : 2) + " cm", sN = nu >= 1e10 ? N2(nu / 1e9, 2) + " GHz" : D.fx(nu / 1e6, 0) + " MHz";
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!vu) M.head(ctx, W, [["Grossis encore : on ne voit "], [tgt === "h1s" ? "qu'un niveau" : "pas l'écart", "RO"]].slice(0, 2), ["à × " + rond(Z) + ", un écart de " + sE + " est trop petit", sE + " : trop petit ici"]);
      else M.head(ctx, W, tgt === "h1s" ? [["1s se dédouble : "], [sL, "RO"]] : tgt === "fs2" ? [["Structure fine : "], [sL, "RO"]] : [["Déplacement de Lamb : "], [sL, "RO"]], tgt === "h1s" ? ["*F* = 1 et *F* = 0, séparés de " + sE + ", soit " + sN, sE + " entre *F* = 1 et *F* = 0"] : tgt === "fs2" ? ["2p_{3/2} et 2p_{1/2}, séparés de " + sE + ", soit " + sN, sE + " entre 2p_{3/2} et 2p_{1/2}"] : ["2s_{1/2} est " + sE + " au-dessus de 2p_{1/2}, soit " + sN, "2s_{1/2} : " + sE + " au-dessus de 2p_{1/2}"]);
      /* ---- équation vivante ---- */
      var se = mob ? 32 : 38, ye = 126, EQ = [["*λ*", "RO"], [" = ", "EN"], {f:[["*hc*", "EN"], ["Δ*E*", "BL"]]}, [" = ", "EN"], [sL, "RO"]];
      if (on){ part(bande(0, 3.2, 0.25), function(){ M.eq(ctx, [["*E*_{1} = −13,6 eV", "EN"]], W / 2, ye, {s:se, mx:W - 36}); }); part(bande(3.2, 7, 0.25), function(){ M.eq(ctx, [["Δ*E*", "BL"], [" = ", "EN"], {f:[["*α*^{2} |*E*_{1}|", "EN"], ["4", "EN"]]}, [" = ", "EN"], ["181 µeV", "BL"]], W / 2, ye, {s:se, mx:W - 36}); });
        part(bande(18.8, 21.8, 0.25), function(){ M.eq(ctx, [["*E*_{2}", "EN"], [" = ", "EN"], {f:[["*E*_{1}", "EN"], ["4", "EN"]]}, [" = −3,4 eV", "EN"]], W / 2, ye, {s:se, mx:W - 36}); }); part(bande(7, 10.2, 0.25), function(){ M.eq(ctx, [["Δ*E*", "BL"], [" = ", "EN"], [sE, "BL"]], W / 2, ye, {s:se, mx:W - 36}); }); part(bande(10.2, 18.6, 0.3) + bande(21.8, 28, 0.3), function(){ M.eq(ctx, t > 11 ? EQ : EQ.slice(0, 3).concat([[" = ?", "RO"]]), W / 2, ye, {s:se, mx:W - 36}); }); } else M.eq(ctx, EQ, W / 2, ye, {s:se, mx:W - 36});
      /* ---- quatre colonnes de niveaux ---- */
      var X0 = mob ? 64 : 84, cw = mob ? 43 : 62, seg = cw * 0.66, tx = ["Bohr", "Dirac", "Lamb", "hyperfin"], XR = X0 + 3 * cw + seg, Y = {}; tx.forEach(function(s, j){ M.T(ctx, s, X0 + j * cw + seg / 2 + (j === 3 && mob ? 5 : 0), y0 - 16, {s:mob ? 14 : 16, st:"i", c:"GR", a:"center"}); });
      M.T(ctx, "grossissement × " + rond(Z), W - 20, y0 - 40, {s:mob ? 17 : 20, c:"OR", a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(0, y0 - 4, W, hh + 8); ctx.clip(); FS_LEV.forEach(function(l){ Y[l.id] = yE(l.E); });
      FS_LEV.forEach(function(l){ if (!l.par) return; var a = D.clamp(Y[l.par], -3000, 3000), b = D.clamp(Y[l.id], -3000, 3000), q = FS_BYID[l.par].col; var o = 1 - D.u(Math.max(Math.abs(a - mid), Math.abs(b - mid)) / hh, 0.7, 1.5); if ((a < y0 && b < y0) || (a > y1 && b > y1) || o < 0.03) return; part(o, function(){ M.line(ctx, [[X0 + q * cw + seg, a], [X0 + l.col * cw, b]], M.pale(ctx, "GR", 0.35), 1.1, [3, 3]); }); });
      FS_LEV.forEach(function(l){ var y = Y[l.id]; if (y < y0 - 8 || y > y1 + 8) return; var fort = l.col === (tgt === "fs2" ? 1 : tgt === "lamb" ? 2 : 3) && l.n === T.n; M.line(ctx, [[X0 + l.col * cw, y], [X0 + l.col * cw + seg, y]], "EN", fort ? 2.8 : 2); }); ctx.restore();
      /* échelle d'énergie, à gauche */
      var st = D.nice(HE / 7), xb = mob ? 37 : 44, hb = st / HE * hh, yb = y1 - 8; if (st * 2 / HE < 0.36){ st *= 2; hb *= 2; } if (hb < 42){ st *= 2; hb *= 2; } M.cote(ctx, xb, yb - hb, xb, yb, en(st).replace(/,00 /, " "), "OR", mob ? 13.5 : 15);
      /* niveaux sortis du cadre */
      [0, 1].forEach(function(j){ var L = FS_LEV.filter(function(l){ return l.col === j && l.n === T.n; }), vis = L.some(function(l){ return Y[l.id] > y0 && Y[l.id] < y1; }); if (vis || !L.length || lz < 3) return; var b = L.reduce(function(a, l){ return Math.abs(Y[l.id] - mid) < Math.abs(Y[a.id] - mid) ? l : a; }), up = Y[b.id] < mid, x = X0 + j * cw + seg / 2, ya = up ? y0 + 8 : y1 - 8; M.fl(ctx, x, up ? ya + 15 : ya - 15, x, ya, "GR", 1.3, 7); M.T(ctx, en(b.E - cE), x, up ? ya + 27 : ya - 27, {s:mob ? 12.5 : 14, c:"GR", a:"center"}); });
      /* noms des niveaux, à droite de la dernière colonne */
      var C3 = FS_LEV.filter(function(l){ return l.col === 3 && Y[l.id] > y0 - 2 && Y[l.id] < y1 + 2; }).sort(function(a, b){ return Y[a.id] - Y[b.id]; }), GR = []; C3.forEach(function(l){ var g = GR[GR.length - 1]; if (g && Y[l.id] - g.y1 < 15){ g.L.push(l); g.y1 = Y[l.id]; } else GR.push({y0:Y[l.id], y1:Y[l.id], L:[l]}); });
      var sn = mob ? 16 : 18, R0 = mob ? 20 : 31, fin = D.u(lz, 5.7, 6.1), xat = W - 20 - R0 - (mob ? 0 : 16); GR.forEach(function(g){ var y = (g.y0 + g.y1) / 2, ks = [], ns = []; g.L.forEach(function(l){ if (ks.indexOf(l.key) < 0) ks.push(l.key); if (ns.indexOf(l.n) < 0) ns.push(l.n); }); var s = ns.length > 1 ? "*n* = " + Math.min.apply(null, ns) + " à " + Math.max.apply(null, ns) : g.L.length === 1 && g.L[0].key ? (FS_LEV.filter(function(l){ return l.col === 3 && l.key === g.L[0].key; }).length > 1 ? "*F* = " + g.L[0].id.slice(-1) : NOM[ks[0]]) : ks.length === 1 && ks[0] ? (lz < 2 && ns[0] === 1 ? "*n* = 1" : NOM[ks[0]]) : ks.length === 2 && lz > 4 ? ks.map(function(z){ return NOM[z]; }).join(", ") : "*n* = " + ns[0]; M.T(ctx, s, XR + 8, y, {s:sn}); });
      /* l'écart, coté en bleu dans la colonne où il apparaît */
      var col = tgt === "fs2" ? 1 : tgt === "lamb" ? 2 : 3, hi = tgt === "fs2" ? "d2p3" : tgt === "lamb" ? "l2s" : "h1s1", lo = tgt === "fs2" ? "d2p1" : tgt === "lamb" ? "l2p1" : "h1s0", xc = X0 + col * cw + seg / 2 + (mob ? 5 : 9), tomb = -1;
      if (on && t > 3.1 && t < 6) part(bande(3.2, 5.7, 0.3), function(){ M.cote(ctx, X0 + cw * 0.83, Y.b1, X0 + cw * 0.83, Y.d1s, null, "BL"); M.T(ctx, "181 µeV", X0 + cw * 0.83 + 9, (Y.b1 + Y.d1s) / 2 - 6, {s:19, c:"BL", fond:1}); });
      var cyc = (T0 % 7), ch = on ? (tgt === "h1s" ? t : -1) : tgt === "h1s" ? (cyc < 2 ? 8 : cyc < 3 ? 9.5 + (cyc - 2) : 12) : -1, ok = px > 34 && Y[hi] > y0 - 4 && Y[lo] < y1 + 4; tomb = ch < 0 ? -1 : D.ease(D.u(ch, 9.6, 10.6));
      if (ok) part(on ? (tgt === "h1s" ? D.u(t, 6.9, 7.3) * (1 - D.u(t, 18.4, 18.8)) : D.u(t, 21.6, 22)) : D.u(px, 34, 50), function(){ M.cote(ctx, xc, Y[hi] + 2, xc, Y[lo] - 2, sE, "BL", mob ? 15 : 17); });
      /* spins des deux états (hyperfin) ou atome seul (vue d'ensemble) */
      var ens = 1 - D.u(lz, 0.05, 0.5), ya0 = (Y.b1 + Y.b2) / 2 - 6, Ra = mob ? D.lerp(28, 23, op) : D.lerp(44, 33, op), xe = W - (mob ? 50 : 86); part(ens, function(){ atome(ctx, xe, ya0, Ra, 0, 0, 1); M.T(ctx, mob ? "hydrogène" : "atome d'hydrogène", xe, ya0 + Ra + 19, {s:mob ? 14 : 16, st:"i", c:"GR", a:"center"}); });
      if (tgt === "h1s" && Y.h1s0 - Y.h1s1 > 2 * R0 + 8) part(fin, function(){ var yh = Y.h1s1, yl = Y.h1s0, av = ch < 9.3, mv = tomb > 0 && tomb < 1; atome(ctx, xat, yh, R0, 0, 1, av ? 1 : mv ? 0.16 : ch >= 10.6 ? 0.22 : 1); atome(ctx, xat, yl, R0, Math.PI, 1, ch < 9.1 ? (on || cyc < 2 ? (on ? 1 : 0.22) : 1) : ch < 10.6 ? 0.16 : 1); if (mv) atome(ctx, xat, D.lerp(yh, yl, tomb), R0, Math.PI * tomb, 1, 1); });
      /* ---- l'onde et la règle de 30 cm ---- */
      part(op, function(){ var xa = 26, u = (W - 56) / 30, yw = 502, lp = lam * u, fr = on ? (tgt === "h1s" ? D.u(t, 10.5, 11.6) : D.u(t, 22, 22.8)) : 1, xf = xa + 30 * u * fr, P = [], x, ph = T0 * 3.2, f = function(x){ return yw - 13 * Math.sin((x - xa) / lp * 2 * Math.PI - ph); }, yr = 532; for (x = xa; x <= xf + 0.01; x += 1.5) P.push([x, f(x)]); if (P.length > 1) M.line(ctx, P, "RO", 2.6);
        M.line(ctx, [[xa - 8, yr], [xa + 30 * u + 8, yr], [xa + 30 * u + 8, yr + 29], [xa - 8, yr + 29], [xa - 8, yr]], "EN", 1.3); for (i = 0; i <= 30; i++){ M.line(ctx, [[xa + i * u, yr], [xa + i * u, yr + (i % 5 ? 5 : 9)]], "EN", i % 5 ? 0.9 : 1.3); if (i % 5 === 0) M.T(ctx, i === 30 ? "30 cm" : String(i), xa + i * u + (i === 30 ? 5 : 0), yr + 19, {s:13, c:"GR", a:i === 30 ? "right" : "center"}); }
        if (fr >= 1) part(on ? (tgt === "h1s" ? D.u(t, 11.5, 11.9) : D.u(t, 22.8, 23.1)) : 1, function(){ M.line(ctx, [[xa, yw - 30], [xa, yr]], M.pale(ctx, "RO", 0.45), 1, [3, 3]); M.line(ctx, [[xa + lp, yw - 30], [xa + lp, yr]], M.pale(ctx, "RO", 0.45), 1, [3, 3]); M.pt(ctx, xa, f(xa), "RO", 5); M.pt(ctx, xa + lp, f(xa + lp), "RO", 5); if (lp > 90) M.cote(ctx, xa, yw - 27, xa + lp, yw - 27, sL, "RO", 17); else { M.cote(ctx, xa, yw - 27, xa + lp, yw - 27, null, "RO"); M.T(ctx, sL, xa + lp + 24, yw - 27, {s:17, c:"RO"}); } }); });
      M.leg(ctx, W, H - (mob ? 26 : 24), [["Δ*E* : écart", "BL"], ["*λ* : longueur d'onde", "RO"], ["spin de l'électron", "VE"]], mob ? 14.5 : 16); V.end();
      /* cases et note */
      var ca = on && (t < 7 || (t > 18.5 && t < 21.8)), cl = on && (t < 11 || (t > 18.5 && t < 21.8)); ro.set(0, "× " + rond(Z)); ro.set(1, ca ? "?" : N2(gap * 1e6, gap * 1e6 < 10 ? 3 : 2) + " µeV"); ro.set(2, ca ? "?" : nu >= 1e10 ? N2(nu / 1e9, 2) + " GHz" : D.fx(nu / 1e6, 1) + " MHz"); ro.set(3, cl ? "?" : N2(lam, 2) + " cm");
      nt(ca ? "Chaque colonne ajoute un effet de plus en plus petit : Bohr, puis Dirac, Lamb et le spin du proton." : tgt === "h1s" ? "1s : spins de l'électron et du proton parallèles (F = 1) ou opposés (F = 0). Dessin simplifié : l'électron 1s n'a pas d'orbite, et F = 0 est en réalité une superposition (état singulet). hc = 1,240·10⁻⁶ eV·m." : tgt === "fs2" ? "Structure fine de n = 2 : ΔE = α²·13,6 eV/16 ≈ 45,3 µeV. L'onde dessinée est celle qui correspond à cet écart ; en vrai, un atome en 2p retombe presque toujours en 1s et émet de l'ultraviolet (121,6 nm). Selon Dirac, 2s₁/₂ et 2p₁/₂ ont exactement la même énergie." : "Déplacement de Lamb : 2s₁/₂ est un peu au-dessus de 2p₁/₂, un effet de l'électrodynamique quantique (fluctuations du vide) absent de l'équation de Dirac.", "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (vol){ vol.t += dt; zS.set(va(vol.t, vol.L)); if (vol.t >= vol.L[vol.L.length - 1][0]) vol = null; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 pq-structure-fine-hyperfine-21cm> */
/* =====================================================================
   4. Hélium : parahélium et orthohélium (pq09)
   ===================================================================== */
var HE_CM = 8065.54429, HE_P = 54.4178, HE_ION = 198310.6672 / HE_CM, HE_G = -(HE_ION + HE_P);
/* configurations : n, ℓ de l'électron excité ; niveaux mesurés (cm⁻¹ au-dessus de 1s²) singulet / triplet */
var HE_C = {
  "1s2":{nom:"1s²", n:1, l:0, s:0, t:null},
  "1s2s":{nom:"1s2s", n:2, l:0, s:166277.4403, t:159855.9743},
  "1s2p":{nom:"1s2p", n:2, l:1, s:171134.8970, t:169086.9},
  "1s3s":{nom:"1s3s", n:3, l:0, s:184864.8293, t:183236.7915},
  "1s3p":{nom:"1s3p", n:3, l:1, s:186209.3651, t:185564.6},
  "1s3d":{nom:"1s3d", n:3, l:2, s:186104.9668, t:186101.5463}
};
Object.keys(HE_C).forEach(function(kk){
  var C = HE_C[kk];
  if (kk === "1s2"){ C.E0 = -2 * HE_P; C.J = HE_G - C.E0; C.K = 0; return; }
  var ES = HE_G + C.s / HE_CM, ET = HE_G + C.t / HE_CM;
  C.E0 = -HE_P * (1 + 1 / (C.n * C.n)); C.J = (ES + ET) / 2 - C.E0; C.K = (ES - ET) / 2;
});
function heE(C, lam, trip){ return C.E0 + lam * (C.J + (trip ? -C.K : C.K)); }
/* fonctions radiales hydrogénoïdes (non normalisées), u = r·R */
function heU(n, l, Z, r){
  var x = Z * r;
  if (n === 1) return r * Math.exp(-x);
  if (n === 2) return l === 0 ? r * (1 - x / 2) * Math.exp(-x / 2) : r * x * Math.exp(-x / 2) / Math.sqrt(3) * 0.5;
  if (l === 0) return r * (1 - 2 * x / 3 + 2 * x * x / 27) * Math.exp(-x / 3);
  if (l === 1) return r * x * (1 - x / 6) * Math.exp(-x / 3);
  return r * x * x * Math.exp(-x / 3) * 0.15;
}
function heCol(t){
  var S = [[11, 20, 48], [47, 111, 214], [127, 212, 255], [255, 243, 176]], u = Math.max(0, Math.min(1, t)) * 3, i = Math.min(2, Math.floor(u)), f = u - i;
  return [0, 1, 2].map(function(q){ return Math.round(S[i][q] + (S[i + 1][q] - S[i][q]) * f); });
}

SFA.sim({
  id:"pq-helium-ortho-para", ch:"pq09", tag:"Atomes à plusieurs électrons",
  titre:"L'hélium : deux électrons, deux familles de niveaux",
  resume:"Singulet (parahélium) et triplet (orthohélium) : la répulsion entre électrons sépare les deux familles, et 1s² reste sans partenaire triplet.",
  but:"Choisis une configuration et l'orientation des spins (ou clique un niveau). Allume la répulsion entre électrons : tous les niveaux montent, les singulets plus que les triplets. Glisse sur l'atome pour le tourner.",
  aRetenir:"Spins parallèles (triplet) ⇒ partie spatiale antisymétrique, nulle pour r₁ = r₂ : les électrons s'évitent, se repoussent moins, et le triplet est plus bas.",
  piege:"Ce n'est pas une interaction magnétique entre spins : l'écart vient de la répulsion électrique, triée par le principe de Pauli.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 300 : 330), f = k.canvas(phone ? 560 : 340);
    var cfg = "1s2s", trip = true;
    var cS = k.seg("Configuration", [["1s2", "1s²"], ["1s2s", "1s2s"], ["1s2p", "1s2p"], ["1s3d", "1s3d"]], "1s2s", function(v){ cfg = v; if (v === "1s2") { trip = false; sS.set("s"); } resample(); });
    var sS = k.seg("Spins des deux électrons", [["t", "Triplet ↑↑ (ortho)"], ["s", "Singulet ↑↓ (para)"]], "t", function(v){ trip = v === "t"; if (trip && cfg === "1s2"){ cfg = "1s2s"; cS.set("1s2s"); resample(); } });
    var lS = k.slider("Répulsion entre électrons λ", 0, 1, 0.01, 1, "", function(){ ramp = null; });
    k.button("Allumer la répulsion (0 → 1)", function(){ ramp = {t:0}; lS.set(0); }, true);
    var ro = k.readouts(["Énergie singulet", "Énergie triplet", "Écart singulet − triplet", "Excitation depuis 1s²"]);
    var nt = k.note("", "ok");
    var ramp = null;
    /* nuages de points (échantillonnés une fois par configuration et par écrantage) */
    var seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var cloudIn = [], cloudOut = [], zKey = "";
    function sample(n, l, Z, N){
      var pts = [], rmax = 3.2 * n * n / Z + 2, pmax = 0, i, r;
      for (i = 0; i < 200; i++){ r = rmax * i / 200; pmax = Math.max(pmax, Math.pow(heU(n, l, Z, r), 2)); }
      while (pts.length < N){
        r = rnd() * rmax; if (rnd() * pmax > Math.pow(heU(n, l, Z, r), 2)) continue;
        var ct = 2 * rnd() - 1, ph = rnd() * TAU, w = 1;
        if (l === 1) w = ct * ct; if (l === 2) w = Math.pow(1.5 * ct * ct - 0.5, 2);
        if (rnd() > w) continue;
        var st = Math.sqrt(1 - ct * ct); pts.push([r * st * Math.cos(ph), r * ct, r * st * Math.sin(ph)]);
      }
      return pts;
    }
    function zOut(){ return cfg === "1s2" ? 2 - 5 / 16 * lS.value : 2 - lS.value; }
    function resample(){
      var C = HE_C[cfg], key = cfg + ":" + zN(zOut(), 1); if (key === zKey) return; zKey = key; seed = 11;
      cloudIn = sample(1, 0, cfg === "1s2" ? zOut() : 2, 260);
      cloudOut = cfg === "1s2" ? [] : sample(C.n, C.l, zOut(), 520);
      e1 = {a:cloudIn[0], b:cloudIn[1], t:0}; e2 = {a:(cloudOut[0] || cloudIn[2]), b:(cloudOut[1] || cloudIn[3]), t:0};
    }
    var e1, e2; resample();
    var v = new Z3(); v.a = 0.4; v.b = 0.35; v.f = 0; v.set();
    zorbit(c, v, k, [-1.2, 1.2]);
    /* clic sur un niveau du diagramme */
    var HITS = [];
    f.cv.style.touchAction = "none";
    f.pointer(function(type, p){
      var h = null; HITS.forEach(function(q){ if (p.x >= q.x0 - 4 && p.x <= q.x1 + 4 && Math.abs(p.y - q.y) < 7) h = q; });
      if (type === "down" && h){ cfg = h.cfg; trip = h.trip; cS.set(h.cfgSeg || cfg); sS.set(trip ? "t" : "s"); resample(); k.redraw(); }
      if (type === "move") f.cv.style.cursor = h ? "pointer" : "default";
    });
    /* cartes |Ψ(r₁, r₂)|² */
    var MN = 84, mapS = document.createElement("canvas"), mapT = document.createElement("canvas"); mapS.width = mapS.height = mapT.width = mapT.height = MN;
    var mapKey = "", mapInfo = {};
    function buildMaps(){
      var C = HE_C[cfg], key = cfg + ":" + zN(lS.value, 2); if (key === mapKey) return; mapKey = key;
      var Zi = cfg === "1s2" ? zOut() : 2, Zo = zOut(), rM = cfg === "1s2" ? 4 : C.n === 2 ? 12 : 24, i, j;
      var ua = [], ub = [];
      for (i = 0; i < MN; i++){ var r = (i + 0.5) / MN * rM; ua.push(heU(1, 0, Zi, r)); ub.push(cfg === "1s2" ? heU(1, 0, Zi, r) : heU(C.n, C.l, Zo, r)); }
      var PS = new Float64Array(MN * MN), PT = new Float64Array(MN * MN), sS0 = 0, sT0 = 0;
      for (i = 0; i < MN; i++) for (j = 0; j < MN; j++){
        var a = ua[i] * ub[j], b = ub[i] * ua[j];
        PS[j * MN + i] = cfg === "1s2" ? a * a : (a + b) * (a + b); PT[j * MN + i] = cfg === "1s2" ? 0 : (a - b) * (a - b);
        sS0 += PS[j * MN + i]; sT0 += PT[j * MN + i];
      }
      var mx = 0, dS = 0, dT = 0;
      for (i = 0; i < MN * MN; i++){ PS[i] /= sS0 || 1; PT[i] = sT0 > 0 ? PT[i] / sT0 : 0; mx = Math.max(mx, PS[i], PT[i]); }
      for (i = 0; i < MN; i++) for (j = 0; j < MN; j++){ var d = Math.abs(i - j) / MN * rM; dS += PS[j * MN + i] * d; dT += PT[j * MN + i] * d; }
      [[mapS, PS], [mapT, PT]].forEach(function(q){
        var cx = q[0].getContext("2d"), im = cx.createImageData(MN, MN);
        for (var y = 0; y < MN; y++) for (var x = 0; x < MN; x++){ var col = heCol(Math.sqrt(q[1][(MN - 1 - y) * MN + x] / mx)), o = (y * MN + x) * 4; im.data[o] = col[0]; im.data[o + 1] = col[1]; im.data[o + 2] = col[2]; im.data[o + 3] = 255; }
        cx.putImageData(im, 0, 0);
      });
      mapInfo = {rM:rM, dS:dS, dT:cfg === "1s2" ? null : dT};
    }
    var lp = k.loop(function(dt, t){
      if (ramp){ ramp.t += dt; lS.set(Math.min(1, ramp.t / 3)); if (ramp.t >= 3) ramp = null; resample(); }
      [e1, e2].forEach(function(e, n){
        e.t += dt * (n ? 0.9 : 1.6);
        if (e.t >= 1){ e.t = 0; e.a = e.b; var pool = n && cloudOut.length ? cloudOut : cloudIn; e.b = pool[Math.floor(rnd() * pool.length)]; }
      });
      if (!v.user){ v.a += dt * 0.25; v.set(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, i, C = HE_C[cfg], lam = lS.value, t = performance.now() / 1000;
      resample(); buildMaps();
      /* ================= scène : tube à hélium et loupe sur un atome ================= */
      zlab(ctx, W, H, "#1f2840", "#0a0e19");
      var ty = H * 0.8; var gT = ctx.createLinearGradient(0, ty, 0, H); gT.addColorStop(0, "#7a5232"); gT.addColorStop(1, "#3e2716"); ctx.fillStyle = gT; ctx.fillRect(0, ty, W, H - ty);
      var tx0 = W * 0.05, tx1 = W * (phone ? 0.36 : 0.32), tyc = H * 0.5, tr = Math.min(16, H * 0.05);
      /* supports et électrodes */
      ctx.fillStyle = "#39404d"; ctx.fillRect(tx0 + 6, tyc, 8, ty - tyc); ctx.fillRect(tx1 - 14, tyc, 8, ty - tyc);
      /* lueur du tube (hélium : jaune-rosé) */
      var fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 3.1);
      zglow(ctx, (tx0 + tx1) / 2, tyc, (tx1 - tx0) * 0.7, [255, 200, 170], 0.25 * fl);
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(220,235,255,.35)"; ctx.lineWidth = tr * 2 + 4; ctx.beginPath(); ctx.moveTo(tx0, tyc); ctx.lineTo(tx1, tyc); ctx.stroke();
      ctx.strokeStyle = "rgba(255,190,160," + (0.85 * fl) + ")"; ctx.lineWidth = tr * 1.4; ctx.stroke();
      ctx.strokeStyle = "rgba(255,245,230,.8)"; ctx.lineWidth = tr * 0.4; ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#8d97a8"; ctx.fillRect(tx0 - 8, tyc - tr * 0.7, 10, tr * 1.4); ctx.fillRect(tx1 - 2, tyc - tr * 0.7, 10, tr * 1.4);
      ztag(S, c, "tube à hélium", (tx0 + tx1) / 2, tyc - tr - 18, {size:11});
      /* loupe */
      var lx = W * (phone ? 0.68 : 0.66), ly = H * 0.46, lr = Math.min(H * 0.42, W * (phone ? 0.3 : 0.3));
      var ax = tx0 + (tx1 - tx0) * 0.62;
      ctx.save(); ctx.strokeStyle = "rgba(200,220,255,.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax, tyc - 4); ctx.lineTo(lx - lr * 0.2, ly - lr); ctx.moveTo(ax, tyc + 4); ctx.lineTo(lx - lr * 0.2, ly + lr); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); var gl = ctx.createRadialGradient(lx, ly, lr * 0.1, lx, ly, lr); gl.addColorStop(0, "#16203a"); gl.addColorStop(1, "#070b15"); ctx.fillStyle = gl; ctx.fill(); ctx.clip();
      /* atome : nuages de points en 3D */
      var rView = cfg === "1s2" ? 2.2 : C.n === 2 ? 9 : 18, sc = lr * 0.92 / rView;
      var P = [];
      cloudIn.forEach(function(q){ var r3 = v.rot(q[0], q[1], q[2]); P.push([r3, "#5ab8f5"]); });
      cloudOut.forEach(function(q){ var r3 = v.rot(q[0], q[1], q[2]); P.push([r3, "#f0a04b"]); });
      P.sort(function(a, b){ return a[0][2] - b[0][2]; });
      var r1s = (cfg === "1s2" ? 1 / zOut() : 0.5) * sc;
      zglow(ctx, lx, ly, r1s * 3.2, "#5ab8f5", 0.55);
      ctx.globalCompositeOperation = "lighter";
      P.forEach(function(q){ var X = lx + q[0][0] * sc, Y = ly - q[0][1] * sc, dz = q[0][2] / rView, sz = 2.2 + 1.2 * dz; if (Math.abs(X - lx) > lr || Math.abs(Y - ly) > lr) return;
        ctx.fillStyle = za(q[1], 0.5 + 0.25 * dz); ctx.beginPath(); ctx.arc(X, Y, Math.max(1, sz), 0, TAU); ctx.fill(); });
      ctx.globalCompositeOperation = "source-over";
      /* noyau */
      [[0.12, 0.08, 0, "#e0533d"], [-0.1, -0.06, 0.05, "#e0533d"], [-0.06, 0.1, -0.08, "#aab4c3"], [0.08, -0.1, 0.06, "#aab4c3"]].forEach(function(q){
        var r3 = v.rot(q[0], q[1], q[2]); q.r = r3; });
      [[0.12, 0.08, 0, "#e0533d"], [-0.1, -0.06, 0.05, "#e0533d"], [-0.06, 0.1, -0.08, "#aab4c3"], [0.08, -0.1, 0.06, "#aab4c3"]].map(function(q){ return [v.rot(q[0], q[1], q[2]), q[3]]; })
        .sort(function(a, b){ return a[0][2] - b[0][2]; }).forEach(function(q){ zball(ctx, lx + q[0][0] * 26, ly - q[0][1] * 26, 5.5, q[1]); });
      /* électrons et spins */
      function epos(e){ var u = e.t * e.t * (3 - 2 * e.t); return [e.a[0] + (e.b[0] - e.a[0]) * u, e.a[1] + (e.b[1] - e.a[1]) * u, e.a[2] + (e.b[2] - e.a[2]) * u]; }
      [[e1, true], [e2, trip]].forEach(function(q, n){
        var p3 = v.rot.apply(v, epos(q[0])), X = lx + p3[0] * sc, Y = ly - p3[1] * sc;
        X = Math.max(lx - lr + 14, Math.min(lx + lr - 14, X)); Y = Math.max(ly - lr + 22, Math.min(ly + lr - 22, Y));
        zglow(ctx, X, Y, 14, n && cfg !== "1s2" ? "#f0a04b" : "#5ab8f5", 0.6); zball(ctx, X, Y, 6, "#ffffff");
        var up = q[1]; S.draw.arrow(c, X + 11, Y + (up ? 9 : -9), X + 11, Y + (up ? -11 : 11), up ? "#ffd34d" : "#ff7a8a", 2.4);
      });
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "#c9d1dc"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(lx, ly, lr - 4, -2.4, -1.2); ctx.stroke();
      ctx.lineWidth = 11; ctx.lineCap = "round"; ctx.strokeStyle = "#6b4a2c"; ctx.beginPath(); ctx.moveTo(lx + lr * 0.72, ly + lr * 0.72); ctx.lineTo(lx + lr * 0.72 + 30, ly + lr * 0.72 + 30); ctx.stroke(); ctx.restore();
      ztag(S, c, C.nom + (cfg === "1s2" ? " · singulet" : trip ? " · triplet (ortho)" : " · singulet (para)"), lx, ly - lr - 2 < 18 ? 16 : ly - lr - 2, {size:11.5, color:trip ? "#ffd34d" : "#ff9fb0"});
      zT(S, c, "glisse sur l'atome pour le tourner", 10, H - 12, {size:zfz(c, 10.5), color:"rgba(230,215,200,.85)", align:"left", weight:600});
      zT(S, c, "bleu : 1s  ·  orange : électron excité", 10, 14, {size:zfz(c, 10.5), color:"rgba(210,222,240,.85)", align:"left", weight:700});

      /* ================= diagramme de Grotrian + cartes ================= */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f5f7fb"; g.fillRect(0, 0, FW, FH);
      var dx0 = 8, dx1 = phone ? FW - 8 : FW * 0.6, dy0 = 6, dy1 = phone ? FH * 0.56 : FH - 6;
      g.save(); zrr(g, dx0, dy0, dx1 - dx0, dy1 - dy0, 10); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#dde3ec"; g.stroke(); g.restore();
      var ax0 = dx0 + 40, ax1 = dx1 - 6, colW = (ax1 - ax0) / 6;
      var uT = dy0 + 44, uB = dy0 + (dy1 - dy0) * 0.7, gT0 = uB + 26, gB = dy1 - 10;
      function yU(E){ return uB - (E + 69) / 15 * (uB - uT); }
      function yG(E){ return gB - 6 - (E + 110) / 33 * (gB - gT0 - 6); }
      zT(S, f, "Parahélium (singulet)", ax0 + colW * 1.5, dy0 + 13, {size:zfz(f, phone ? 10.5 : 11.5), color:"#c2406a", weight:800});
      zT(S, f, "Orthohélium (triplet)", ax0 + colW * 4.5, dy0 + 13, {size:zfz(f, phone ? 10.5 : 11.5), color:"#b07d00", weight:800});
      ["¹S", "¹P", "¹D", "³S", "³P", "³D"].forEach(function(h, n){ zT(S, f, h, ax0 + colW * (n + 0.5), dy0 + 30, {size:zfz(f, 11.5), color:"#13233a", weight:800}); });
      g.strokeStyle = "#e3e8f0"; g.lineWidth = 1; g.beginPath(); g.moveTo(ax0 + colW * 3, dy0 + 6); g.lineTo(ax0 + colW * 3, dy1 - 6); g.stroke();
      /* axes d'énergie (deux morceaux) */
      g.strokeStyle = "#b8c2d0"; g.beginPath(); g.moveTo(ax0 - 4, uT - 4); g.lineTo(ax0 - 4, uB); g.moveTo(ax0 - 4, gT0); g.lineTo(ax0 - 4, gB); g.stroke();
      [-55, -60, -65].forEach(function(E){ zT(S, f, zN(E, 0), ax0 - 8, yU(E), {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:600}); });
      [-80, -100].forEach(function(E){ zT(S, f, zN(E, 0), ax0 - 8, yG(E), {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:600}); });
      zT(S, f, "eV", ax0 - 8, uT - 10, {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:700});
      zT(S, f, "≈", ax0 - 4, (uB + gT0) / 2, {size:zfz(f, 13), color:"#8792a2", weight:800});
      /* seuil d'ionisation */
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = "#8792a2"; g.beginPath(); g.moveTo(ax0, yU(-HE_P)); g.lineTo(ax1, yU(-HE_P)); g.stroke(); g.restore();
      zT(S, f, "He⁺ + e⁻ (ionisation)", ax1 - 2, yU(-HE_P) - 8, {size:zfz(f, 9.5), color:"#7a8596", align:"right", weight:700});
      HITS = [];
      var LCOL = {"0":0, "1":1, "2":2};
      Object.keys(HE_C).forEach(function(kk){
        var Cq = HE_C[kk];
        [false, true].forEach(function(tr2){
          if (kk === "1s2" && tr2) return;
          var col = LCOL[String(Cq.l)] + (tr2 ? 3 : 0), xa = ax0 + colW * col + colW * 0.14, xb = ax0 + colW * (col + 1) - colW * 0.14;
          var E = heE(Cq, lam, tr2), y = kk === "1s2" ? yG(E) : yU(E), on = kk === cfg && tr2 === trip;
          /* trace du niveau sans répulsion */
          if (lam > 0.02){ var y0 = kk === "1s2" ? yG(Cq.E0) : yU(Cq.E0); if (y0 > uT - 6 || kk === "1s2"){ g.save(); g.setLineDash([2, 3]); g.strokeStyle = "rgba(120,130,145,.45)"; g.beginPath(); g.moveTo(xa, y0); g.lineTo(xb, y0); g.stroke(); g.restore(); } }
          g.strokeStyle = on ? (tr2 ? "#e0a000" : "#d1495b") : (tr2 ? "#c9a24a" : "#d27b92"); g.lineWidth = on ? 4 : 2.4;
          g.beginPath(); g.moveTo(xa, y); g.lineTo(xb, y); g.stroke();
          HITS.push({x0:xa, x1:xb, y:y, cfg:kk, trip:tr2, cfgSeg:["1s3s", "1s3p"].indexOf(kk) >= 0 ? "" : kk});
          if (Cq.n === 2 || kk === "1s2" || (kk === "1s3d")) zT(S, f, Cq.nom, (xa + xb) / 2, y + (kk === "1s2" ? -10 : (Cq.n === 2 ? 10 : -9)), {size:zfz(f, 9), color:"#5f6b7a", weight:700});
        });
      });
      /* 1s² triplet : case vide */
      var xg = ax0 + colW * 3 + colW * 0.14, xg1 = ax0 + colW * 4 - colW * 0.14, yg = yG(heE(HE_C["1s2"], lam, false));
      g.save(); g.setLineDash([3, 3]); g.strokeStyle = "#c2c9d4"; g.strokeRect(xg, yg - 9, xg1 - xg, 18); g.restore();
      zT(S, f, "1s² ↑↑", (xg + xg1) / 2, yg, {size:zfz(f, 9), color:"#9aa4b2", weight:700});
      zT(S, f, "interdit (Pauli)", xg1 + 6, yg, {size:zfz(f, 9.5), color:"#9aa4b2", align:"left", weight:700});
      /* cartes */
      var mx0 = phone ? 8 : dx1 + 12, my0 = phone ? dy1 + 10 : 6, mw = phone ? (FW - 24) / 2 : FW - dx1 - 20;
      var side = phone ? Math.min(mw - 26, FH - my0 - 46) : Math.min(mw - 30, (FH - 12) / 2 - 46);
      [[mapS, "singulet", "#c2406a", mapInfo.dS], [mapT, "triplet", "#b07d00", mapInfo.dT]].forEach(function(q, n){
        var bx = phone ? mx0 + n * (mw + 8) : mx0, by = phone ? my0 : my0 + n * (side + 50);
        var ix = bx + 24, iy = by + 18;
        zT(S, f, "|Ψ(r₁, r₂)|² " + q[1], bx, by + 7, {size:zfz(f, 10.5), color:q[2], align:"left", weight:800});
        g.save(); g.imageSmoothingEnabled = true; g.drawImage(q[0], ix, iy, side, side);
        g.setLineDash([4, 3]); g.strokeStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.moveTo(ix, iy + side); g.lineTo(ix + side, iy); g.stroke(); g.restore();
        g.strokeStyle = "#13233a"; g.lineWidth = 1; g.strokeRect(ix + 0.5, iy + 0.5, side - 1, side - 1);
        if (q[3] == null){ g.fillStyle = "rgba(11,20,48,.75)"; g.fillRect(ix, iy, side, side); zT(S, f, "interdit (Pauli)", ix + side / 2, iy + side / 2, {size:zfz(f, 10.5), color:"#fff", weight:800}); }
        else if (HE_C[cfg].l > 0) zT(S, f, "coupe : r₁, r₂ parallèles", ix + 5, iy + 10, {size:zfz(f, 9.5), color:"#fff", align:"left", weight:800, bg:"rgba(11,20,48,.7)"});
        zT(S, f, "r₁", ix + side - 4, iy + side + 9, {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:700});
        zT(S, f, "0", ix, iy + side + 9, {size:zfz(f, 9), color:"#5f6b7a", weight:600});
        zT(S, f, zN(mapInfo.rM, 0) + " a₀", ix + side * 0.5, iy + side + 9, {size:zfz(f, 9), color:"#5f6b7a", weight:600});
        zT(S, f, "r₂", ix - 4, iy + 6, {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:700});
        if (q[3] != null) zT(S, f, "⟨|r₁ − r₂|⟩ = " + zN(q[3], 1) + " a₀", ix + side, iy + side + 22, {size:zfz(f, 9.5), color:"#13233a", align:"right", weight:800});
      });
      /* ---- afficheurs ---- */
      var Eg = heE(HE_C["1s2"], lam, false), ES = heE(C, lam, false), ET = cfg === "1s2" ? null : heE(C, lam, true);
      ro.set(0, zN(ES, 2) + " eV");
      ro.set(1, ET == null ? "aucun (Pauli)" : zN(ET, 2) + " eV");
      var dST = ET == null ? 0 : (ES - ET) * 1e3;
      ro.set(2, ET == null ? "—" : zN(dST, Math.abs(dST) < 10 ? 2 : 0) + " meV");
      ro.set(3, cfg === "1s2" ? "0 eV" : zN((trip ? ET : ES) - Eg, 2) + " eV");
      nt.set(cfg === "1s2" ? "1s² : les deux électrons sont dans la même orbitale, la partie spatiale est forcément symétrique, donc les spins sont opposés. Il n'existe pas de 1s² triplet." :
        "λ = 0 : électrons indépendants, singulet et triplet ont la même énergie (" + zN(C.E0, 2) + " eV). En allumant la répulsion, l'énergie monte de J ± K : le singulet de " + zN(lam * (C.J + C.K), 2) + " eV, le triplet de " + zN(lam * (C.J - C.K), 2) + " eV (K = " + zN(lam * C.K * 1e3, lam * C.K * 1e3 < 10 ? 2 : 0) + " meV). À λ = 1, ce sont les niveaux mesurés ; entre les deux, modèle linéaire. Pointillés : niveaux sans répulsion.", "ok");
    });
  }
});
/* =====================================================================
   5. Effet d'écran (pq09)
   ===================================================================== */
var EC_HA = 27.211386245988;
/* atomes à un électron externe : Z, exposant du nuage 1s², énergies mesurées (eV, liaison de l'électron externe) */
var EC_AT = {
  li:{nom:"Li", Z:3, zeta:2.69, rmax:60, mes:{"2s":-5.392, "2p":-3.544, "3s":-2.018, "3p":-1.558, "3d":-1.513}},
  be:{nom:"Be⁺", Z:4, zeta:3.68, rmax:40, mes:{"2s":-18.211, "2p":-14.252, "3s":-7.272, "3p":-6.247, "3d":-6.054}}
};
var EC_ORB = {"2s":{n:2, l:0, k:1}, "2p":{n:2, l:1, k:0}, "3s":{n:3, l:0, k:2}, "3p":{n:3, l:1, k:1}, "3d":{n:3, l:2, k:0}};
var EC_N = 3000;
/* fraction du nuage 1s (exposant ζ) contenue dans une sphère de rayon r */
function ecQ(zeta, r){ var x = 2 * zeta * r; return 1 - Math.exp(-x) * (1 + x + x * x / 2); }
/* potentiel (hartree) : noyau Z + nuage 1s de q électrons */
function ecV(Z, zeta, q, r){ return -Z / r + q * (1 / r - (zeta + 1 / r) * Math.exp(-2 * zeta * r)); }
/* niveaux et fonctions u(r) par différences finies (matrice tridiagonale, bissection de Sturm + itération inverse) */
function ecSolve(A, q, l, kIdx){
  var N = EC_N, h = A.rmax / (N + 1), d = new Float64Array(N), e2 = 1 / (4 * h * h * h * h), off = -0.5 / (h * h), i;
  for (i = 0; i < N; i++){ var r = h * (i + 1); d[i] = 1 / (h * h) + ecV(A.Z, A.zeta, q, r) + l * (l + 1) / (2 * r * r); }
  function count(x){ var c = 0, p = d[0] - x; if (p < 0) c++; for (var j = 1; j < N; j++){ if (Math.abs(p) < 1e-300) p = 1e-300; p = d[j] - x - e2 / p; if (p < 0) c++; } return c; }
  var lo = -A.Z * A.Z, hi = 0;
  for (var it = 0; it < 60; it++){ var mid = (lo + hi) / 2; if (count(mid) > kIdx) hi = mid; else lo = mid; }
  var E = (lo + hi) / 2;
  /* itération inverse (algorithme de Thomas) */
  var x = new Float64Array(N), b = new Float64Array(N), cp = new Float64Array(N); for (i = 0; i < N; i++) b[i] = 1;
  var sh = E + 1e-7;
  for (var pass = 0; pass < 3; pass++){
    var m = d[0] - sh; cp[0] = off / m; x[0] = b[0] / m;
    for (i = 1; i < N; i++){ m = d[i] - sh - off * cp[i - 1]; cp[i] = off / m; x[i] = (b[i] - off * x[i - 1]) / m; }
    for (i = N - 2; i >= 0; i--) x[i] -= cp[i] * x[i + 1];
    var s = 0; for (i = 0; i < N; i++) s += x[i] * x[i]; s = Math.sqrt(s * h); for (i = 0; i < N; i++) b[i] = x[i] / s;
  }
  var P = new Float64Array(N); for (i = 0; i < N; i++) P[i] = b[i] * b[i];   /* ∫P dr = 1 */
  return {E:E * EC_HA, P:P, h:h};
}

SFA.sim({
  id:"pq-effet-ecran", ch:"pq09", tag:"Atomes à plusieurs électrons",
  titre:"Effet d'écran : pourquoi 2s passe sous 2p",
  resume:"Un atome coupé en deux : le nuage 1s cache une partie du noyau, et 2s, qui plonge plus souvent sous ce nuage, est plus lié que 2p.",
  but:"Choisis l'orbitale de l'électron externe et règle la charge du nuage 1s (l'écran). Regarde la courbe |u(r)|², la jauge de charge ressentie et les niveaux se séparer. Glisse sur l'atome pour le tourner.",
  aRetenir:"L'électron externe sent la charge Z(r) = Z − (électrons 1s plus proches du noyau que lui) : plus il pénètre sous le nuage 1s, plus Z_eff est grand, d'où E(ns) < E(np) < E(nd).",
  piege:"Avec un seul électron (hydrogène ou ion hydrogénoïde), 2s et 2p ont la même énergie : la séparation vient uniquement des autres électrons.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 320 : 350), f = k.canvas(phone ? 470 : 280);
    var at = "li", orb = "2s";
    k.seg("Atome", [["li", "Li (Z = 3)"], ["be", "Be⁺ (Z = 4)"]], "li", function(v){ at = v; sol = null; });
    var oS = k.seg("Électron externe dans", [["2s", "2s"], ["2p", "2p"], ["3s", "3s"], ["3p", "3p"], ["3d", "3d"]], "2s", function(v){ orb = v; cloud = null; });
    var qS = k.slider("Écran : électrons dans le nuage 1s", 0, 2, 0.05, 2, "", function(){ sol = null; });
    var mT = k.toggle("Montrer les valeurs mesurées", true);
    var ro = k.readouts(["Z_eff = n·√(−E / 13,6 eV)", "Énergie (modèle)", "Temps sous le nuage 1s", "E(2p) − E(2s)"]);
    var nt = k.note("", "ok");
    var sol = null, solKey = "", cloud = null, cloudKey = "";
    function solve(){
      var key = at + ":" + qS.value; if (sol && key === solKey) return; solKey = key; sol = {};
      var A = EC_AT[at]; Object.keys(EC_ORB).forEach(function(o){ var O = EC_ORB[o]; sol[o] = ecSolve(A, qS.value, O.l, O.k); });
      cloud = null;
    }
    var seed = 3; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function buildCloud(){
      var key = solKey + ":" + orb; if (cloud && key === cloudKey) return; cloudKey = key; seed = 5;
      var A = EC_AT[at], s0 = sol[orb], O = EC_ORB[orb], N = EC_N, cum = new Float64Array(N), acc = 0, i, pts = [];
      for (i = 0; i < N; i++){ acc += s0.P[i] * s0.h; cum[i] = acc; }
      function rOuter(){ var u = rnd() * acc, lo = 0, hi = N - 1; while (hi - lo > 1){ var m = (lo + hi) >> 1; if (cum[m] < u) lo = m; else hi = m; } return (hi + 1) * s0.h; }
      while (pts.length < 900){
        var ct = 2 * rnd() - 1, w = O.l === 1 ? ct * ct : O.l === 2 ? Math.pow(1.5 * ct * ct - 0.5, 2) : 1; if (rnd() > w) continue;
        var r = rOuter(), ph = rnd() * TAU, st = Math.sqrt(1 - ct * ct); pts.push([r * st * Math.cos(ph), r * ct, r * st * Math.sin(ph), 1]);
      }
      /* nuage 1s : P(r) ∝ r² e^{−2ζr} */
      while (pts.length < 1300){ var r1 = rnd() * 3 / A.zeta; if (rnd() > Math.pow(r1 * A.zeta, 2) * Math.exp(-2 * A.zeta * r1 + 2)) continue;
        var c1 = 2 * rnd() - 1, p1 = rnd() * TAU, s1 = Math.sqrt(1 - c1 * c1); pts.push([r1 * s1 * Math.cos(p1), r1 * c1, r1 * s1 * Math.sin(p1), 0]); }
      cloud = pts;
    }
    /* coupe de l'atome : densité dans le plan z = 0 (texture) */
    var TX = 150, tex = document.createElement("canvas"); tex.width = tex.height = TX; var texKey = "";
    function buildTex(rView, col){
      var key = cloudKey + ":" + rView; if (key === texKey) return; texKey = key;
      var A = EC_AT[at], s0 = sol[orb], O = EC_ORB[orb], tc = tex.getContext("2d"), im = tc.createImageData(TX, TX), i, j, mo = 0, m1 = 0;
      var co = zrgb(col), vals = new Float64Array(TX * TX * 2);
      for (j = 0; j < TX; j++) for (i = 0; i < TX; i++){
        var x = (i + 0.5) / TX * 2 * rView - rView, y = rView - (j + 0.5) / TX * 2 * rView, r = Math.hypot(x, y); if (r > rView){ vals[2 * (j * TX + i)] = -1; continue; }
        var ct = r > 0 ? y / r : 1, w = O.l === 1 ? ct * ct * 3 : O.l === 2 ? Math.pow(1.5 * ct * ct - 0.5, 2) * 5 : 1;
        /* luminosité ∝ probabilité radiale (anneaux aux rayons les plus probables) */
        var idx = Math.min(EC_N - 1, Math.max(0, Math.round(r / s0.h) - 1)), ro = s0.P[idx] * w;
        var r1 = r * r * Math.exp(-2 * A.zeta * r);
        vals[2 * (j * TX + i)] = ro; vals[2 * (j * TX + i) + 1] = r1; mo = Math.max(mo, ro); m1 = Math.max(m1, r1);
      }
      for (i = 0; i < TX * TX; i++){
        var o = i * 4; if (vals[2 * i] < 0){ im.data[o + 3] = 0; continue; }
        var a = Math.pow(vals[2 * i] / mo, 0.7), b = Math.pow(vals[2 * i + 1] / m1, 0.7);
        im.data[o] = Math.min(255, 12 + co[0] * a + 90 * b); im.data[o + 1] = Math.min(255, 18 + co[1] * a + 184 * b); im.data[o + 2] = Math.min(255, 40 + co[2] * a + 245 * b); im.data[o + 3] = 235;
      }
      tc.putImageData(im, 0, 0);
    }
    var v = new Z3(); v.a = 0.45; v.b = 0.32; v.f = 0; v.set();
    zorbit(c, v, k, [-1.2, 1.2]);
    var probe = {a:null, b:null, t:1}, needle = 0;
    var lp = k.loop(function(dt, t){
      if (!v.user){ v.a = 0.45 + 0.42 * Math.sin(t * 0.3); v.set(); }
      if (cloud){ probe.t += dt * 0.8; if (probe.t >= 1 || !probe.a){ probe.t = 0; probe.a = probe.b || cloud[0]; var cand = cloud.filter(function(p){ return p[3] === 1; }); probe.b = cand[Math.floor(rnd() * cand.length)]; } }
      k.redraw();
    });
    lp.play();
    function r90(z){ var lo = 0, hi = 10; for (var i = 0; i < 50; i++){ var m = (lo + hi) / 2; if (ecQ(z, m) < 0.9) lo = m; else hi = m; } return (lo + hi) / 2; }
    k.draw(function(){
      solve(); buildCloud();
      var ctx = c.ctx, W = c.W, H = c.H, i, A = EC_AT[at], q = qS.value, O = EC_ORB[orb], s0 = sol[orb], t = performance.now() / 1000;
      var rc = r90(A.zeta), Zeff = O.n * Math.sqrt(Math.max(0, -s0.E) / RYEV);
      var inside = 0; for (i = 0; i < EC_N; i++){ if ((i + 1) * s0.h <= rc) inside += s0.P[i] * s0.h; }
      /* ================= scène : atome coupé ================= */
      zlab(ctx, W, H, "#1d2740", "#090d18");
      var cx = phone ? W * 0.5 : W * 0.42, cy = H * 0.5, R = Math.min(phone ? W * 0.42 : W * 0.36, H * 0.44);
      var rView = O.n === 2 ? (at === "li" ? 9 : 6) : (at === "li" ? 20 : 13), sc = R / rView;
      /* socle */
      ctx.save(); var gp = ctx.createRadialGradient(cx, H * 0.93, 4, cx, H * 0.93, R * 1.1); gp.addColorStop(0, "rgba(120,150,200,.3)"); gp.addColorStop(1, "rgba(120,150,200,0)");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, H * 0.93, R * 1.1, R * 0.16, 0, 0, TAU); ctx.fill(); ctx.restore();
      /* demi-sphère arrière (verre) */
      ctx.save(); var gsp = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R); gsp.addColorStop(0, "rgba(120,150,210,.10)"); gsp.addColorStop(1, "rgba(60,80,130,.28)");
      ctx.fillStyle = gsp; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.restore();
      /* points (moitié z ≤ 0 seulement : l'atome est coupé) */
      var col = {"2s":"#f0a04b", "2p":"#4cd18a", "3s":"#f07a5a", "3p":"#b48cff", "3d":"#ff6fb1"}[orb];
      var L = [];
      (cloud || []).forEach(function(p){ if (p[2] > 0) return; var r3 = v.rot(p[0], p[1], p[2]); L.push([r3, p[3]]); });
      L.sort(function(a, b){ return a[0][2] - b[0][2]; });
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      L.forEach(function(p){ var X = cx + p[0][0] * sc, Y = cy - p[0][1] * sc; if (Math.hypot(X - cx, Y - cy) > R * 1.02) return;
        ctx.fillStyle = za(p[1] ? col : "#5ab8f5", p[1] ? 0.55 : 0.45); ctx.beginPath(); ctx.arc(X, Y, p[1] ? 2.1 : 1.6, 0, TAU); ctx.fill(); });
      ctx.restore();
      /* face de coupe (plan z = 0) : densité réelle, posée en perspective affine */
      buildTex(rView, col);
      var vz = v.rot(0, 0, 1), O0 = v.rot(0, 0, 0), ex = v.rot(1, 0, 0), ey = v.rot(0, 1, 0);
      ctx.save(); var dpr = ctx.canvas.width / W;
      ctx.globalAlpha = vz[2] > 0 ? 0.92 : 0.5;
      ctx.setTransform(dpr * ex[0] * sc * 2 * rView / TX, -dpr * ex[1] * sc * 2 * rView / TX, -dpr * ey[0] * sc * 2 * rView / TX, dpr * ey[1] * sc * 2 * rView / TX,
        dpr * (cx - (ex[0] - ey[0]) * sc * rView), dpr * (cy + (ex[1] - ey[1]) * sc * rView));
      ctx.drawImage(tex, 0, 0); ctx.restore();
      /* bord du disque de coupe */
      ctx.save(); ctx.strokeStyle = "rgba(190,215,255,.55)"; ctx.lineWidth = 1.4; ctx.beginPath();
      for (i = 0; i <= 60; i++){ var w2 = i / 60 * TAU, X2 = cx + (ex[0] * Math.cos(w2) + ey[0] * Math.sin(w2)) * sc * rView, Y2 = cy - (ex[1] * Math.cos(w2) + ey[1] * Math.sin(w2)) * sc * rView; if (i) ctx.lineTo(X2, Y2); else ctx.moveTo(X2, Y2); }
      ctx.stroke(); ctx.restore();
      /* noyau */
      zball(ctx, cx, cy, 6, "#e0533d"); zT(S, c, "+" + A.Z, cx, cy + 0.5, {size:8.5, color:"#fff", weight:800});
      /* électron sonde : charge ressentie là où il se trouve */
      var Zr = A.Z, pr = null;
      if (probe.a && probe.b){
        var u = probe.t * probe.t * (3 - 2 * probe.t), P3 = [probe.a[0] + (probe.b[0] - probe.a[0]) * u, probe.a[1] + (probe.b[1] - probe.a[1]) * u, Math.min(0, probe.a[2] + (probe.b[2] - probe.a[2]) * u)];
        var rr = Math.hypot(P3[0], P3[1], P3[2]); Zr = A.Z - q * ecQ(A.zeta, rr);
        var r3 = v.rot(P3[0], P3[1], P3[2]); pr = {x:cx + r3[0] * sc, y:cy - r3[1] * sc, r:rr};
        if (Math.hypot(pr.x - cx, pr.y - cy) < R){ zglow(ctx, pr.x, pr.y, 16, "#ffffff", 0.5); zball(ctx, pr.x, pr.y, 5, "#ffe9a8"); }
      }
      needle += (Zr - needle) * 0.15;
      ztag(S, c, "nuage 1s (" + zN(q, 2) + " e⁻)", phone ? 10 : 12, 18, {size:10.5, color:"#9fd0ff", align:"left"});
      ztag(S, c, "orbitale " + orb, phone ? 10 : 12, 44, {size:10.5, color:col, align:"left"});
      /* jauge analogique : Z(r) à l'endroit de l'électron */
      var gx = phone ? W - 62 : W - 86, gy = phone ? 62 : 80, gr = phone ? 46 : 60;
      ctx.save(); var gg = ctx.createRadialGradient(gx - gr * 0.3, gy - gr * 0.3, 2, gx, gy, gr * 1.1); gg.addColorStop(0, "#fbfcfe"); gg.addColorStop(1, "#c3cad6");
      ctx.fillStyle = "#2a3242"; zrr(ctx, gx - gr - 6, gy - gr - 6, 2 * gr + 12, gr + 34, 10); ctx.fill(); ctx.fillStyle = gg; zrr(ctx, gx - gr, gy - gr, 2 * gr, gr + 22, 7); ctx.fill();
      var a0 = PI * 1.0, a1 = PI * 2.0; function ang(z){ return a0 + (z - 0) / A.Z * (a1 - a0); }
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2;
      for (i = 0; i <= A.Z; i++){ var aa = ang(i); ctx.beginPath(); ctx.moveTo(gx + Math.cos(aa) * gr * 0.74, gy + Math.sin(aa) * gr * 0.74); ctx.lineTo(gx + Math.cos(aa) * gr * 0.9, gy + Math.sin(aa) * gr * 0.9); ctx.stroke();
        zT(S, c, String(i), gx + Math.cos(aa) * gr * 0.58, gy + Math.sin(aa) * gr * 0.58, {size:phone ? 9 : 10, color:"#13233a", weight:800}); }
      /* repère Z_eff de l'orbitale */
      var ae = ang(Zeff); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(gx, gy, gr * 0.94, ae - 0.05, ae + 0.05); ctx.stroke();
      var an = ang(Math.max(0, Math.min(A.Z, needle)));
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(an) * gr * 0.82, gy + Math.sin(an) * gr * 0.82); ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(gx, gy, 3.5, 0, TAU); ctx.fill(); ctx.restore();
      zT(S, c, "Z(r) = " + zN(Zr, 2), gx, gy + 13, {size:phone ? 10 : 11.5, color:"#13233a", weight:800});
      zT(S, c, "charge ressentie", gx, gy + 44, {size:zfz(c, 10), color:"#cfe0f5", weight:700});
      zT(S, c, "là où est l'électron", gx, gy + 57, {size:zfz(c, 10), color:"#cfe0f5", weight:700});
      zT(S, c, "glisse pour tourner · atome coupé en deux", 10, H - 12, {size:zfz(c, 10.5), color:"rgba(210,222,240,.75)", align:"left", weight:600});

      /* ================= courbe |u(r)|² + niveaux ================= */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f5f7fb"; g.fillRect(0, 0, FW, FH);
      var gx0 = 8, gx1 = phone ? FW - 8 : FW * 0.6, gy0 = 6, gy1 = phone ? FH * 0.55 : FH - 6;
      g.save(); zrr(g, gx0, gy0, gx1 - gx0, gy1 - gy0, 10); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#dde3ec"; g.stroke(); g.restore();
      var px0 = gx0 + 34, px1 = gx1 - 30, py0 = gy0 + 34, py1 = gy1 - 30, rMax = O.n === 2 ? (at === "li" ? 14 : 9) : (at === "li" ? 28 : 18);
      zT(S, f, "Probabilité radiale |u(r)|²", gx0 + 10, gy0 + 13, {size:zfz(f, 11.5), color:"#13233a", align:"left"});
      function X(r){ return px0 + r / rMax * (px1 - px0); }
      /* 1s (2 électrons) et orbitale externe, même échelle de probabilité par électron */
      var pmax = 0, NS = 300, c1s = [], cO = [];
      for (i = 0; i <= NS; i++){ var r = rMax * i / NS, p1 = 4 * Math.pow(A.zeta, 3) * r * r * Math.exp(-2 * A.zeta * r), idx = Math.min(EC_N - 1, Math.max(0, Math.round(r / s0.h) - 1)), po = r < s0.h ? 0 : s0.P[idx];
        c1s.push(p1); cO.push(po); pmax = Math.max(pmax, po); }
      var top = pmax * 1.15, k1 = 0.92 * top / (4 * A.zeta / Math.E / Math.E); c1s = c1s.map(function(p){ return p * k1; });
      function Yp(p){ return py1 - Math.min(p / top, 1.25) * (py1 - py0); }
      /* zone r < r₉₀(1s) */
      g.fillStyle = "rgba(90,184,245,.12)"; g.fillRect(px0, py0 - 14, X(rc) - px0, py1 - py0 + 14);
      /* aire de l'orbitale sous le nuage */
      g.save(); g.beginPath(); g.moveTo(px0, py1); for (i = 0; i <= NS; i++){ var rr2 = rMax * i / NS; if (rr2 > rc) break; g.lineTo(X(rr2), Yp(cO[i])); } g.lineTo(X(Math.min(rc, rMax)), py1); g.closePath(); g.fillStyle = za(col, 0.35); g.fill(); g.restore();
      g.save(); g.beginPath(); g.rect(px0, py0 - 16, px1 - px0, py1 - py0 + 16); g.clip();
      [[c1s, "#5ab8f5", 1.6], [cO, col, 2.6]].forEach(function(cc){ g.beginPath(); for (i = 0; i <= NS; i++){ var xx = X(rMax * i / NS), yy = Yp(cc[0][i]); if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.strokeStyle = cc[1]; g.lineWidth = cc[2]; g.stroke(); });
      /* Z(r) en pointillés (axe de droite) */
      g.setLineDash([5, 4]); g.beginPath(); for (i = 0; i <= NS; i++){ var r4 = rMax * i / NS, zz = A.Z - q * ecQ(A.zeta, r4), y4 = py1 - zz / A.Z * (py1 - py0); if (i) g.lineTo(X(r4), y4); else g.moveTo(X(r4), y4); }
      g.strokeStyle = "#d1495b"; g.lineWidth = 1.6; g.stroke(); g.setLineDash([]); g.restore();
      g.strokeStyle = "#b8c2d0"; g.lineWidth = 1; g.beginPath(); g.moveTo(px0, py1 + 0.5); g.lineTo(px1, py1 + 0.5); g.moveTo(px1 + 0.5, py0); g.lineTo(px1 + 0.5, py1); g.stroke();
      var stp = zstep(rMax, phone ? 4 : 5); for (var rv = 0; rv <= rMax + 1e-9; rv += stp) zT(S, f, zN(rv, 0), X(rv), py1 + 10, {size:zfz(f, 9.5), color:"#5f6b7a", weight:600});
      zT(S, f, "r (a₀)", px1, py1 + 22, {size:zfz(f, 9.5), color:"#5f6b7a", align:"right", weight:700});
      for (i = 0; i <= A.Z; i++) zT(S, f, String(i), px1 + 6, py1 - i / A.Z * (py1 - py0), {size:zfz(f, 9), color:"#d1495b", align:"left", weight:700});
      zT(S, f, "Z(r)", px1 + 2, py0 - 12, {size:zfz(f, 9.5), color:"#d1495b", align:"left", weight:800});
      zT(S, f, "— 1s (réduit)", gx0 + 10, py1 + 22, {size:zfz(f, 9.5), color:"#2f8fd6", align:"left", weight:800});
      zT(S, f, "— " + orb, gx0 + (phone ? 84 : 92), py1 + 22, {size:zfz(f, 9.5), color:col, align:"left", weight:800});
      g.fillStyle = "rgba(90,184,245,.3)"; g.fillRect(gx0 + (phone ? 116 : 126), py1 + 17, 10, 10);
      zT(S, f, "sous le nuage 1s", gx0 + (phone ? 130 : 140), py1 + 22, {size:zfz(f, 9.5), color:"#2f6fd6", align:"left", weight:800});
      /* ---- niveaux ---- */
      var lx0 = phone ? 8 : gx1 + 10, lx1 = FW - 8, ly0 = phone ? gy1 + 10 : 6, ly1 = FH - 6;
      g.save(); zrr(g, lx0, ly0, lx1 - lx0, ly1 - ly0, 10); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#dde3ec"; g.stroke(); g.restore();
      zT(S, f, "Niveaux de l'électron externe", lx0 + 10, ly0 + 13, {size:zfz(f, 11.5), color:"#13233a", align:"left"});
      var Emin = 0; Object.keys(sol).forEach(function(o){ Emin = Math.min(Emin, sol[o].E); });
      if (mT.value && q > 1.95) Object.keys(A.mes).forEach(function(o){ Emin = Math.min(Emin, A.mes[o]); });
      Emin *= 1.12;
      var ey0 = ly0 + 50, ey1 = ly1 - 14, ex0 = lx0 + 40, ex1 = lx1 - 8, cwl = (ex1 - ex0) / 3;
      function yE(E){ return ey0 + (E / Emin) * (ey1 - ey0); }
      var stE = zstep(-Emin, 4);
      for (var ev = 0; ev >= Emin - 1e-9; ev -= stE){ var yy5 = yE(ev); g.strokeStyle = "#eef1f6"; g.beginPath(); g.moveTo(ex0, yy5); g.lineTo(ex1, yy5); g.stroke(); zT(S, f, zN(ev, stE < 1 ? 1 : 0), ex0 - 6, yy5, {size:zfz(f, 9), color:"#5f6b7a", align:"right", weight:600}); }
      zT(S, f, "eV", ex0 - 6, ey0 - 22, {size:zfz(f, 9), color:"#5f6b7a", align:"right", weight:700});
      ["s", "p", "d"].forEach(function(lt, ci){ zT(S, f, "ℓ = " + ci + " (" + lt + ")", ex0 + cwl * (ci + 0.5), ey0 - 22, {size:zfz(f, 9.5), color:"#13233a", weight:800}); });
      Object.keys(EC_ORB).forEach(function(o){
        var Oq = EC_ORB[o], xa = ex0 + cwl * Oq.l + cwl * 0.16, xb = ex0 + cwl * (Oq.l + 1) - cwl * 0.16, y = yE(sol[o].E), on = o === orb;
        if (mT.value && q > 1.95){ var ym = yE(A.mes[o]); g.save(); g.setLineDash([3, 3]); g.strokeStyle = "rgba(19,35,58,.55)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(xa, ym); g.lineTo(xb, ym); g.stroke(); g.restore(); }
        g.strokeStyle = on ? col : "#7a8596"; g.lineWidth = on ? 4 : 2.4; g.beginPath(); g.moveTo(xa, y); g.lineTo(xb, y); g.stroke();
        zT(S, f, o, (xa + xb) / 2, y - 9, {size:zfz(f, 9.5), color:on ? "#13233a" : "#5f6b7a", weight:800});
      });
      if (mT.value && q > 1.95) zT(S, f, "pointillés : mesuré", lx1 - 8, ly1 - 8, {size:zfz(f, 9), color:"#5f6b7a", align:"right", weight:700});
      /* ---- afficheurs ---- */
      ro.set(0, zN(Zeff, 3));
      ro.set(1, zN(s0.E, 2) + " eV");
      ro.set(2, zN(inside * 100, 1) + " %");
      ro.set(3, q < 0.05 ? "0 eV" : zN(sol["2p"].E - sol["2s"].E, 2) + " eV");
      nt.set((q < 0.05 ? "Sans écran, l'électron externe voit toute la charge +" + A.Z + "e : 2s et 2p ont la même énergie, comme dans l'hydrogène. " :
        "Le nuage 1s (" + zN(q, 2) + " e⁻, 90 % à moins de " + zN(rc, 2) + " a₀) cache une partie du noyau. ") +
        "Modèle : noyau + nuage 1s figé, sans échange entre électrons ; il sous-estime un peu la liaison de 2s.", q < 0.05 ? "warn" : "ok");
    });
  }
});
/* =====================================================================
   6. Règles de Hund et magnétisme (pq09)
   ===================================================================== */
/* éléments : Z, symbole, nom, configuration de valence, sous-couches ouvertes [nom, ℓ, électrons], terme mesuré [S, L, J] */
var HU = [
  [1, "H", "hydrogène", "1s¹", [["1s", 0, 1]], [0.5, 0, 0.5]], [2, "He", "hélium", "1s²", [["1s", 0, 2]], [0, 0, 0]],
  [3, "Li", "lithium", "[He] 2s¹", [["2s", 0, 1]], [0.5, 0, 0.5]], [4, "Be", "béryllium", "[He] 2s²", [["2s", 0, 2]], [0, 0, 0]],
  [5, "B", "bore", "[He] 2s² 2p¹", [["2p", 1, 1]], [0.5, 1, 0.5]], [6, "C", "carbone", "[He] 2s² 2p²", [["2p", 1, 2]], [1, 1, 0]],
  [7, "N", "azote", "[He] 2s² 2p³", [["2p", 1, 3]], [1.5, 0, 1.5]], [8, "O", "oxygène", "[He] 2s² 2p⁴", [["2p", 1, 4]], [1, 1, 2]],
  [9, "F", "fluor", "[He] 2s² 2p⁵", [["2p", 1, 5]], [0.5, 1, 1.5]], [10, "Ne", "néon", "[He] 2s² 2p⁶", [["2p", 1, 6]], [0, 0, 0]],
  [11, "Na", "sodium", "[Ne] 3s¹", [["3s", 0, 1]], [0.5, 0, 0.5]], [12, "Mg", "magnésium", "[Ne] 3s²", [["3s", 0, 2]], [0, 0, 0]],
  [13, "Al", "aluminium", "[Ne] 3s² 3p¹", [["3p", 1, 1]], [0.5, 1, 0.5]], [14, "Si", "silicium", "[Ne] 3s² 3p²", [["3p", 1, 2]], [1, 1, 0]],
  [15, "P", "phosphore", "[Ne] 3s² 3p³", [["3p", 1, 3]], [1.5, 0, 1.5]], [16, "S", "soufre", "[Ne] 3s² 3p⁴", [["3p", 1, 4]], [1, 1, 2]],
  [17, "Cl", "chlore", "[Ne] 3s² 3p⁵", [["3p", 1, 5]], [0.5, 1, 1.5]], [18, "Ar", "argon", "[Ne] 3s² 3p⁶", [["3p", 1, 6]], [0, 0, 0]],
  [19, "K", "potassium", "[Ar] 4s¹", [["4s", 0, 1]], [0.5, 0, 0.5]], [20, "Ca", "calcium", "[Ar] 4s²", [["4s", 0, 2]], [0, 0, 0]],
  [21, "Sc", "scandium", "[Ar] 3d¹ 4s²", [["3d", 2, 1]], [0.5, 2, 1.5]], [22, "Ti", "titane", "[Ar] 3d² 4s²", [["3d", 2, 2]], [1, 3, 2]],
  [23, "V", "vanadium", "[Ar] 3d³ 4s²", [["3d", 2, 3]], [1.5, 3, 1.5]], [24, "Cr", "chrome", "[Ar] 3d⁵ 4s¹", [["3d", 2, 5], ["4s", 0, 1]], [3, 0, 3]],
  [25, "Mn", "manganèse", "[Ar] 3d⁵ 4s²", [["3d", 2, 5]], [2.5, 0, 2.5]], [26, "Fe", "fer", "[Ar] 3d⁶ 4s²", [["3d", 2, 6]], [2, 2, 4]],
  [27, "Co", "cobalt", "[Ar] 3d⁷ 4s²", [["3d", 2, 7]], [1.5, 3, 4.5]], [28, "Ni", "nickel", "[Ar] 3d⁸ 4s²", [["3d", 2, 8]], [1, 3, 4]],
  [29, "Cu", "cuivre", "[Ar] 3d¹⁰ 4s¹", [["3d", 2, 10], ["4s", 0, 1]], [0.5, 0, 0.5]], [30, "Zn", "zinc", "[Ar] 3d¹⁰ 4s²", [["3d", 2, 10]], [0, 0, 0]],
  [31, "Ga", "gallium", "[Ar] 3d¹⁰ 4s² 4p¹", [["4p", 1, 1]], [0.5, 1, 0.5]], [32, "Ge", "germanium", "[Ar] 3d¹⁰ 4s² 4p²", [["4p", 1, 2]], [1, 1, 0]],
  [33, "As", "arsenic", "[Ar] 3d¹⁰ 4s² 4p³", [["4p", 1, 3]], [1.5, 0, 1.5]], [34, "Se", "sélénium", "[Ar] 3d¹⁰ 4s² 4p⁴", [["4p", 1, 4]], [1, 1, 2]],
  [35, "Br", "brome", "[Ar] 3d¹⁰ 4s² 4p⁵", [["4p", 1, 5]], [0.5, 1, 1.5]], [36, "Kr", "krypton", "[Ar] 3d¹⁰ 4s² 4p⁶", [["4p", 1, 6]], [0, 0, 0]],
  [57, "La", "lanthane", "[Xe] 5d¹ 6s²", [["5d", 2, 1]], [0.5, 2, 1.5]], [58, "Ce", "cérium", "[Xe] 4f¹ 5d¹ 6s²", [["4f", 3, 1], ["5d", 2, 1]], [0, 4, 4]],
  [59, "Pr", "praséodyme", "[Xe] 4f³ 6s²", [["4f", 3, 3]], [1.5, 6, 4.5]], [60, "Nd", "néodyme", "[Xe] 4f⁴ 6s²", [["4f", 3, 4]], [2, 6, 4]],
  [61, "Pm", "prométhium", "[Xe] 4f⁵ 6s²", [["4f", 3, 5]], [2.5, 5, 2.5]], [62, "Sm", "samarium", "[Xe] 4f⁶ 6s²", [["4f", 3, 6]], [3, 3, 0]],
  [63, "Eu", "europium", "[Xe] 4f⁷ 6s²", [["4f", 3, 7]], [3.5, 0, 3.5]], [64, "Gd", "gadolinium", "[Xe] 4f⁷ 5d¹ 6s²", [["4f", 3, 7], ["5d", 2, 1]], [4, 2, 2]],
  [65, "Tb", "terbium", "[Xe] 4f⁹ 6s²", [["4f", 3, 9]], [2.5, 5, 7.5]], [66, "Dy", "dysprosium", "[Xe] 4f¹⁰ 6s²", [["4f", 3, 10]], [2, 6, 8]],
  [67, "Ho", "holmium", "[Xe] 4f¹¹ 6s²", [["4f", 3, 11]], [1.5, 6, 7.5]], [68, "Er", "erbium", "[Xe] 4f¹² 6s²", [["4f", 3, 12]], [1, 5, 6]],
  [69, "Tm", "thulium", "[Xe] 4f¹³ 6s²", [["4f", 3, 13]], [0.5, 3, 3.5]], [70, "Yb", "ytterbium", "[Xe] 4f¹⁴ 6s²", [["4f", 3, 14]], [0, 0, 0]],
  [71, "Lu", "lutécium", "[Xe] 4f¹⁴ 5d¹ 6s²", [["4f", 3, 14], ["5d", 2, 1]], [0.5, 2, 1.5]]
];
var HU_LET = "SPDFGHIKLMN", HU_FERRO = {Fe:1, Co:1, Ni:1, Gd:1}, HU_AIM = {Sm:1, Nd:1};
/* remplissage de Hund d'une sous-couche : ordre des cases (mℓ de +ℓ à −ℓ, spins ↑ puis ↓) */
function huOrder(l){ var o = [], m; for (m = l; m >= -l; m--) o.push([m, 1]); for (m = l; m >= -l; m--) o.push([m, -1]); return o; }
/* S, L (somme des M_S et |Σ mℓ| de l'arrangement de Hund) pour k électrons placés au total dans les sous-couches */
function huSL(shells, kTot){
  var ms = 0, ml = 0, left = kTot;
  shells.forEach(function(sh){ var n = Math.min(left, sh[2]); left -= n; huOrder(sh[1]).slice(0, n).forEach(function(e){ ms += e[1] / 2; ml += e[0]; }); });
  return {S:Math.abs(ms), L:Math.abs(ml)};
}
function huJ(S, L, shells){
  var sh = shells[0], half = 2 * sh[1] + 1;
  if (shells.length === 1){ if (sh[2] < half) return Math.abs(L - S); if (sh[2] > half) return L + S; return S; }
  return Math.abs(L - S);
}
function huTerm(S, L, J){ return String(Math.round(2 * S + 1)).split("").map(function(ch){ return SUPD[ch]; }).join("") + HU_LET.charAt(L) + zsubf(J); }
function zsubf(x){ var SUB = {"0":"₀", "1":"₁", "2":"₂", "3":"₃", "4":"₄", "5":"₅", "6":"₆", "7":"₇", "8":"₈", "9":"₉", "/":"/"}; return zfrac(x).split("").map(function(ch){ return SUB[ch] || ch; }).join(""); }

SFA.sim({
  id:"pq-hund-magnetisme", ch:"pq09", tag:"Atomes à plusieurs électrons",
  titre:"Règles de Hund : spin total le long du tableau et aimants",
  resume:"Une sous-couche se remplit case par case ; S et L se calculent en direct et leurs courbes le long du tableau montrent où sont les atomes les plus magnétiques.",
  but:"Choisis un élément (liste ou clic sur le graphe) et regarde ses électrons tomber dans les cases selon Hund. Glisse l'aimant vers le clou dans la scène de droite.",
  aRetenir:"Hund : d'abord des spins parallèles dans des cases différentes (S maximal), puis L maximal ; S culmine à mi-remplissage (Mn, Cr, Eu, Gd).",
  piege:"Un grand S fait un atome très magnétique, mais un aimant exige aussi que les moments des atomes voisins s'alignent : le chrome (S = 3, record de sa ligne) et le manganèse (S = 5/2) ne sont pas ferromagnétiques.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 480 : 340), f = k.canvas(phone ? 230 : 230);
    var idx = 25;
    var eS = k.select("Élément", HU.map(function(e, i){ return [String(i), e[0] + " · " + e[1] + " (" + e[2] + ")"]; }), "25", function(v){ setEl(+v); });
    k.button("Élément précédent", function(){ setEl(Math.max(0, idx - 1)); });
    k.button("Élément suivant", function(){ setEl(Math.min(HU.length - 1, idx + 1)); });
    var ro = k.readouts(["Spins non compensés (2S)", "Spin total S", "Moment orbital L", "Terme fondamental (mesuré)"]);
    var nt = k.note("", "ok");
    var fill = 0, fillT = 0, hold = 0, drops = [];
    function setEl(i){ idx = i; eS.set(String(i)); fill = 0; fillT = 0; hold = 0; drops = []; k.redraw(); }
    var mag = {x:0.5, drag:false}, nail = {a:0, w:0}, GEO = {};
    c.cv.style.touchAction = "none";
    c.pointer(function(type, p){
      if (type === "down" && GEO.mag && Math.abs(p.x - GEO.mag.x) < GEO.mag.w && Math.abs(p.y - GEO.mag.y) < GEO.mag.h) mag.drag = true;
      if (type === "drag" && mag.drag){ mag.x = Math.max(0.12, Math.min(0.9, (p.x - GEO.sx0) / GEO.sw)); k.redraw(); }
      if (type === "move") c.cv.style.cursor = GEO.mag && Math.abs(p.x - GEO.mag.x) < GEO.mag.w && Math.abs(p.y - GEO.mag.y) < GEO.mag.h ? "grab" : "default";
      if (type === "up") mag.drag = false;
    });
    f.cv.style.touchAction = "none";
    f.pointer(function(type, p){
      if (!GEO.gx) return;
      var best = -1, bd = 1e9; GEO.gx.forEach(function(x, i){ var d = Math.abs(p.x - x); if (d < bd){ bd = d; best = i; } });
      if (type === "down" && bd < 12) setEl(best);
      if (type === "move") f.cv.style.cursor = bd < 12 ? "pointer" : "default";
    });
    var lp = k.loop(function(dt, t){
      var E = HU[idx], tot = 0; E[4].forEach(function(sh){ tot += sh[2]; });
      if (fill < tot){ fillT += dt; if (fillT > 0.42){ fillT = 0; fill++; drops.push({k:fill - 1, t:0}); } }
      else { hold += dt; if (hold > 4.5){ hold = 0; fill = 0; drops = []; } }
      drops.forEach(function(d){ d.t = Math.min(1, d.t + dt * 2.6); });
      /* clou : pendule attiré par l'aimant (qualitatif) */
      var dist = Math.max(0.05, mag.x - 0.3), target = Math.min(0.5, 0.004 / (dist * dist));
      nail.w += ((target - nail.a) * 30 - nail.w * 2.2) * dt; nail.a += nail.w * dt + Math.sin(t * 1.7) * 0.0015;
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, i, E = HU[idx], t = performance.now() / 1000;
      var cur = huSL(E[4], fill), fin = huSL(E[4], 1e9), Jh = huJ(fin.S, fin.L, E[4]);
      /* ================= plateau des cases ================= */
      zlab(ctx, W, H, "#1e2840", "#0a0e19");
      var tw = phone ? W : W * 0.6, th = phone ? H * 0.58 : H;
      /* carte de l'élément */
      var cw0 = phone ? 74 : 84, ch0 = phone ? 74 : 84;
      ctx.save(); var gc = ctx.createLinearGradient(12, 12, 12, 12 + ch0); gc.addColorStop(0, HU_FERRO[E[1]] ? "#ffe7a6" : "#e8eef8"); gc.addColorStop(1, HU_FERRO[E[1]] ? "#e0b44a" : "#a9b6c8");
      ctx.fillStyle = gc; zrr(ctx, 12, 12, cw0, ch0, 9); ctx.fill(); ctx.restore();
      zT(S, c, String(E[0]), 20, 24, {size:11, color:"#13233a", align:"left", weight:800});
      zT(S, c, E[1], 12 + cw0 / 2, 12 + ch0 * 0.55, {size:phone ? 26 : 30, color:"#13233a", weight:800});
      zT(S, c, E[2], 12 + cw0 / 2, 12 + ch0 - 10, {size:9.5, color:"#13233a", weight:700});
      zT(S, c, E[3], 24 + cw0, 26, {size:zfz(c, 12.5), color:"#eef3fb", align:"left", weight:800});
      zT(S, c, "sous-couche" + (E[4].length > 1 ? "s ouvertes" : " ouverte") + " : " + E[4].map(function(sh){ return sh[0]; }).join(" et "), 24 + cw0, 46, {size:zfz(c, 10.5), color:"#9fb0c8", align:"left", weight:700});
      /* cases (en volume) */
      var nb = 0; E[4].forEach(function(sh){ nb += 2 * sh[1] + 1; });
      var gap = 14 * (E[4].length - 1), bw = Math.min(phone ? 46 : 52, (tw - 50 - gap) / nb), bh = bw * 1.25, by = phone ? 128 : 150, bx0 = 32 + (tw - 42 - nb * bw - gap) / 2;
      var boxes = [], col0 = 0;
      E[4].forEach(function(sh, si){
        var nl = 2 * sh[1] + 1;
        for (var j = 0; j < nl; j++){
          var m = sh[1] - j, x = bx0 + (col0 + j) * bw + si * 14;
          boxes.push({sh:si, m:m, x:x});
          /* boîte en perspective : fond, côtés, rebord */
          ctx.save(); var gb = ctx.createLinearGradient(x, by, x, by + bh); gb.addColorStop(0, "#2a3550"); gb.addColorStop(1, "#141b2c");
          ctx.fillStyle = gb; ctx.fillRect(x + 2, by, bw - 4, bh);
          ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(x + 2, by, 3, bh);
          ctx.strokeStyle = "#8a96aa"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 2, by - 4); ctx.lineTo(x + 2, by + bh); ctx.lineTo(x + bw - 2, by + bh); ctx.lineTo(x + bw - 2, by - 4); ctx.stroke(); ctx.restore();
          zT(S, c, (m > 0 ? "+" : "") + String(m).replace("-", "−"), x + bw / 2, by + bh + 12, {size:zfz(c, 10), color:"#9fb0c8", weight:700});
        }
        zT(S, c, sh[0], bx0 + (col0 + nl / 2) * bw + si * 14, by - 16, {size:zfz(c, 11.5), color:"#ffd34d", weight:800});
        col0 += nl;
      });
      zT(S, c, "mℓ", bx0 - 6, by + bh + 12, {size:zfz(c, 10), color:"#9fb0c8", align:"right", weight:700});
      /* électrons placés (ordre de Hund), avec chute */
      var placed = [], left = fill, bi = 0;
      E[4].forEach(function(sh, si){ var n = Math.min(left, sh[2]); left -= n; huOrder(sh[1]).slice(0, n).forEach(function(e){ placed.push({si:si, m:e[0], s:e[1]}); }); });
      placed.forEach(function(e, n){
        var b = boxes.filter(function(q){ return q.sh === e.si && q.m === e.m; })[0]; if (!b) return;
        var d = drops.filter(function(q){ return q.k === n; })[0], u = d ? d.t : 1, fall = u < 1 ? (1 - u * u) * (by + 20) : 0;
        var x = b.x + bw / 2 + (e.s > 0 ? -bw * 0.2 : bw * 0.2), y = by + bh * 0.55 - fall;
        var r = Math.min(9, bw * 0.17);
        zglow(ctx, x, y, r * 2.2, e.s > 0 ? "#ffd34d" : "#7fd4ff", 0.35);
        zball(ctx, x, y, r, e.s > 0 ? "#ffcf4a" : "#6cc7ff");
        S.draw.arrow(c, x, y + (e.s > 0 ? bh * 0.3 : -bh * 0.3), x, y + (e.s > 0 ? -bh * 0.32 : bh * 0.32), "#ffffff", 2);
      });
      /* compteurs en direct */
      var yS = by + bh + 40;
      ztag(S, c, "électrons placés : " + fill + "   S = " + zfrac(cur.S) + "   L = " + cur.L, tw / 2, yS, {size:phone ? 11.5 : 13, color:"#eef3fb"});
      var tot2 = 0; E[4].forEach(function(sh){ tot2 += sh[2]; });
      if (fill >= tot2) ztag(S, c, "Hund : " + huTerm(fin.S, fin.L, Jh) + (E[1] === "Ce" ? "  (mesuré : ¹G₄, exception)" : ""), tw / 2, yS + 28, {size:phone ? 11 : 12, color:"#ffd34d"});
      /* ================= établi : aimant SmCo et clou de fer ================= */
      var sx0 = phone ? 0 : tw, sy0 = phone ? th : 0, sw = phone ? W : W - tw, sh2 = phone ? H - th : H;
      ctx.save(); ctx.beginPath(); ctx.rect(sx0, sy0, sw, sh2); ctx.clip();
      var gw = ctx.createLinearGradient(0, sy0, 0, sy0 + sh2); gw.addColorStop(0, "#2a2f3a"); gw.addColorStop(1, "#151820"); ctx.fillStyle = gw; ctx.fillRect(sx0, sy0, sw, sh2);
      var bench = sy0 + sh2 * 0.8; var gbe = ctx.createLinearGradient(0, bench, 0, sy0 + sh2); gbe.addColorStop(0, "#8a5c36"); gbe.addColorStop(1, "#4a2f1a"); ctx.fillStyle = gbe; ctx.fillRect(sx0, bench, sw, sy0 + sh2 - bench);
      /* potence et fil */
      var px = sx0 + sw * 0.22, py = sy0 + sh2 * 0.12, L = sh2 * 0.36;
      ctx.fillStyle = "#5d6672"; ctx.fillRect(px - sw * 0.14, py - 4, sw * 0.2, 6); ctx.fillRect(px - sw * 0.14, py - 4, 6, bench - py + 4);
      var nx = px + Math.sin(nail.a) * L, ny = py + Math.cos(nail.a) * L;
      ctx.strokeStyle = "#cfd6df"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
      /* clou */
      var nl = sh2 * 0.2;
      ctx.save(); ctx.translate(nx, ny); ctx.rotate(PI / 2 - nail.a * 1.3);
      var gn = ctx.createLinearGradient(0, -4, 0, 4); gn.addColorStop(0, "#d9dee6"); gn.addColorStop(0.5, "#8b95a3"); gn.addColorStop(1, "#4d5562");
      ctx.fillStyle = gn; ctx.fillRect(0, -2.5, nl, 5); ctx.beginPath(); ctx.moveTo(nl, -2.5); ctx.lineTo(nl + 8, 0); ctx.lineTo(nl, 2.5); ctx.fill();
      ctx.fillStyle = "#aab3bf"; ctx.fillRect(-3, -6, 4, 12); ctx.restore();
      zT(S, c, "clou de fer", px - 6, bench + (sy0 + sh2 - bench) / 2, {size:zfz(c, 10), color:"#f3e6d6", weight:700});
      /* aimant SmCo (cylindre) qu'on fait glisser */
      var mx = sx0 + sw * mag.x, my = ny + nl * 0.5, mw = Math.min(sw * 0.3, 70), mh = Math.min(sh2 * 0.26, 52);
      mx = Math.max(nx + Math.sin(nail.a * 1.3) * nl + mw / 2 + 12, mx);
      GEO.mag = {x:mx, y:my, w:mw * 0.7 + 10, h:mh * 0.6 + 10}; GEO.sx0 = sx0; GEO.sw = sw;
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(mx, bench + 4, mw * 0.7, 5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#3b414c"; ctx.fillRect(mx - 3, my + mh / 2, 6, bench - my - mh / 2);
      var gm = ctx.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); gm.addColorStop(0, "#6d7480"); gm.addColorStop(0.35, "#e7ebf0"); gm.addColorStop(1, "#59606c");
      ctx.fillStyle = gm; zrr(ctx, mx - mw / 2, my - mh / 2, mw, mh, 6); ctx.fill();
      ctx.fillStyle = "#c0392b"; zrr(ctx, mx - mw / 2, my - mh / 2, mw * 0.32, mh, 6); ctx.fill();
      ctx.restore();
      zT(S, c, "N", mx - mw / 2 + mw * 0.16, my, {size:11, color:"#fff", weight:800});
      zT(S, c, "SmCo₅", mx + mw * 0.16, my, {size:zfz(c, 10), color:"#13233a", weight:800});
      /* lignes de champ */
      ctx.save(); ctx.strokeStyle = "rgba(140,200,255,.25)"; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -t * 20;
      for (i = 1; i <= 3; i++){ ctx.beginPath(); ctx.ellipse(mx, my, mw * 0.5 + i * 12, mh * 0.2 + i * 9, 0, 0, TAU); ctx.stroke(); }
      ctx.restore();
      /* loupe dans l'aimant : moments alignés */
      var lzx = sx0 + sw * 0.74, lzy = sy0 + sh2 * 0.2, lzr = Math.min(sw * 0.17, sh2 * 0.16);
      ctx.save(); ctx.beginPath(); ctx.arc(lzx, lzy, lzr, 0, TAU); ctx.fillStyle = "#0b1220"; ctx.fill(); ctx.clip();
      for (var a = -2; a <= 2; a++) for (var b2 = -2; b2 <= 2; b2++){ var ax = lzx + a * lzr * 0.38, ay = lzy + b2 * lzr * 0.38; zball(ctx, ax, ay, lzr * 0.1, (a + b2) % 2 ? "#9aa4b2" : "#c9a24a");
        var wob = Math.sin(t * 3 + a * 1.3 + b2) * 0.12; S.draw.arrow(c, ax - Math.cos(wob) * lzr * 0.15, ay - Math.sin(wob) * lzr * 0.15, ax + Math.cos(wob) * lzr * 0.15, ay + Math.sin(wob) * lzr * 0.15, "#ff7a6a", 1.6); }
      ctx.restore();
      ctx.strokeStyle = "rgba(200,215,240,.3)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lzx - lzr * 0.7, lzy + lzr * 0.7); ctx.lineTo(mx, my - mh / 2); ctx.stroke();
      ctx.strokeStyle = "#c9d1dc"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lzx, lzy, lzr, 0, TAU); ctx.stroke();
      zT(S, c, "moments alignés", lzx, lzy + lzr + 11, {size:zfz(c, 9.5), color:"#cfd6df", weight:700});
      ctx.restore();
      zT(S, c, "glisse l'aimant", sx0 + sw - 8, sy0 + sh2 - 10, {size:zfz(c, 9.5), color:"rgba(255,235,210,.85)", align:"right", weight:700});

      /* ================= courbes S(Z) et L(Z) ================= */
      var g = f.ctx, FW = f.W, FH = f.H, n = HU.length;
      g.fillStyle = "#f5f7fb"; g.fillRect(0, 0, FW, FH);
      var x0 = 34, x1 = FW - 10, y0 = 30, y1 = FH - 34, brk = 8, step = (x1 - x0 - brk) / (n - 1);
      GEO.gx = HU.map(function(e, i){ return x0 + i * step + (i >= 36 ? brk : 0); });
      function Yv(v){ return y1 - v / 6.5 * (y1 - y0); }
      zT(S, f, "Spin total S et moment orbital L de l'état fondamental", 10, 12, {size:zfz(f, phone ? 10.5 : 12), color:"#13233a", align:"left"});
      g.strokeStyle = "#e3e8f0"; g.lineWidth = 1;
      for (i = 0; i <= 6; i++){ g.beginPath(); g.moveTo(x0, Yv(i)); g.lineTo(x1, Yv(i)); g.stroke(); zT(S, f, String(i), x0 - 6, Yv(i), {size:zfz(f, 9), color:"#5f6b7a", align:"right", weight:600}); }
      /* bandes des familles magnétiques */
      HU.forEach(function(e, i){ if (HU_FERRO[e[1]] || HU_AIM[e[1]]){ g.fillStyle = HU_FERRO[e[1]] ? "rgba(224,180,74,.25)" : "rgba(192,57,43,.14)"; g.fillRect(GEO.gx[i] - step / 2, y0, step, y1 - y0); } });
      /* sélection */
      g.fillStyle = "rgba(47,111,214,.16)"; g.fillRect(GEO.gx[idx] - step / 2 - 1, y0 - 4, step + 2, y1 - y0 + 4);
      [[5, "#2f6fd6", "L"], [3, "#e0702a", "S"]].forEach(function(sr){
        g.save(); g.strokeStyle = sr[1]; g.lineWidth = 1.8; g.beginPath(); var started = false;
        HU.forEach(function(e, i){ var x = GEO.gx[i], y = Yv(e[5][sr[2] === "S" ? 0 : 1]); if (i === 36){ g.stroke(); g.beginPath(); started = false; } if (started) g.lineTo(x, y); else { g.moveTo(x, y); started = true; } });
        g.strokeStyle = sr[1]; g.lineWidth = 1.8; g.stroke(); g.restore();
        HU.forEach(function(e, i){ var y = Yv(e[5][sr[2] === "S" ? 0 : 1]); g.fillStyle = sr[1]; g.beginPath(); g.arc(GEO.gx[i], y, i === idx ? 4 : 2.2, 0, TAU); g.fill(); });
      });
      /* coupure entre Kr et La */
      var xb = (GEO.gx[35] + GEO.gx[36]) / 2; g.strokeStyle = "#8792a2"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xb - 3, y1 + 5); g.lineTo(xb + 1, y1 - 5); g.moveTo(xb + 1, y1 + 5); g.lineTo(xb + 5, y1 - 5); g.stroke();
      ["H", "Li", "Na", "K", "Sc", "Zn", "Kr", "La", "Gd", "Lu"].forEach(function(sy){ var i = HU.map(function(e){ return e[1]; }).indexOf(sy); if (phone && ["Li", "Sc", "Zn"].indexOf(sy) >= 0) return; zT(S, f, sy, GEO.gx[i], y1 + 11, {size:zfz(f, 9), color:"#5f6b7a", weight:700}); });
      zT(S, f, E[1], GEO.gx[idx], y1 + 24, {size:zfz(f, 10.5), color:"#2f6fd6", weight:800});
      zT(S, f, "— S", x1 - (phone ? 70 : 84), y0 - 6, {size:zfz(f, 10), color:"#e0702a", align:"left", weight:800});
      zT(S, f, "— L", x1 - (phone ? 36 : 44), y0 - 6, {size:zfz(f, 10), color:"#2f6fd6", align:"left", weight:800});
      /* ---- afficheurs : terme mesuré ---- */
      var Sm = E[5][0], Lm = E[5][1], Jm = E[5][2];
      ro.set(0, String(Math.round(2 * Sm)));
      ro.set(1, zfrac(Sm));
      ro.set(2, String(Lm) + " (" + HU_LET.charAt(Lm) + ")");
      ro.set(3, huTerm(Sm, Lm, Jm));
      var msg = HU_FERRO[E[1]] ? E[2].charAt(0).toUpperCase() + E[2].slice(1) + " : grand spin, et dans le métal les moments des atomes voisins s'alignent tout seuls (ferromagnétisme" + (E[1] === "Gd" ? ", sous 20 °C" : "") + ")." :
        HU_AIM[E[1]] ? "Dans les aimants SmCo₅ et Nd₂Fe₁₄B, le cobalt ou le fer donne l'aimantation ; la terre rare, au grand moment orbital L, la bloque dans une direction." :
        E[1] === "Ce" ? "Cérium : exception. Hund prévoit ³H₄, mais les spins 4f et 5d s'opposent : l'état fondamental mesuré est ¹G₄ (S = 0)." :
        E[1] === "Mn" || E[1] === "Cr" ? (E[1] === "Cr" ? "Chrome : S = 3, record de sa ligne" : "Manganèse : grand spin, S = 5/2") + ", mais dans le métal les moments voisins se mettent tête-bêche : pas d'aimant permanent." :
        fin.S === 0 ? "Sous-couches pleines : S = 0 et L = 0, l'atome n'a pas de moment magnétique propre." : "Hund : spins parallèles dans des cases différentes d'abord (S maximal), puis L maximal, puis J = |L − S| avant la moitié, L + S après.";
      nt.set(msg, HU_FERRO[E[1]] || HU_AIM[E[1]] ? "ok" : "ok");
    });
  }
});
})();
