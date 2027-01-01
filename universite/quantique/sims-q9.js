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
/* Physique quantique · lot Q9 (novembre 2026) — simulations SFA originales, dessinées à la main sur canevas 2D.
   pq-laser-emission-stimulee · pq-fermions-bosons-remplissage · pq-condensat-bose-einstein (pq16)
   Fichier autonome (aides préfixées n9). Aucune ressource externe : la 3D est une projection faite main. */
(function(){
var PI = Math.PI, TAU = 2 * PI;
/* ---------- constantes (CODATA 2018) ---------- */
var HP = 6.62607015e-34, HB = HP / TAU, ME = 9.1093837015e-31, QE = 1.602176634e-19, CL = 2.99792458e8;
var UMA = 1.66053906660e-27, KB = 1.380649e-23, MUB = 9.2740100783e-24, A0PM = 52.917721, RYEV = 13.605693;
var HC_EVNM = HP * CL / QE * 1e9; /* 1239,84 eV·nm */
var N9TAGS = []; /* étiquettes déjà posées dans la vue en cours (anti-chevauchement) */

/* ---------- petites aides (préfixe q) ---------- */
function n9rgb(hex){ var n = parseInt(String(hex).replace("#", ""), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function n9shade(col, f){
  var c = typeof col === "string" ? n9rgb(col) : col;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")";
}
function n9a(col, a){ var c = typeof col === "string" ? n9rgb(col) : col; return "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + a + ")"; }
function n9fz(c, b){ return c.W < 440 ? Math.max(9.5, b - 1.5) : b; }
function n9N(x, d){
  if (!isFinite(x)) return "—";
  var s = Number(x).toFixed(d == null ? 2 : d);
  if (d > 0) s = s.replace(/\.?0+$/, "");
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
  return s.replace("-", "−").replace(".", ",");
}
var SUPD = {"0":"⁰", "1":"¹", "2":"²", "3":"³", "4":"⁴", "5":"⁵", "6":"⁶", "7":"⁷", "8":"⁸", "9":"⁹", "-":"⁻"};
/* notation scientifique : d chiffres après la virgule de la mantisse */
function n9sci(x, d, html){
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (Math.abs(+m.toFixed(d)) >= 10){ m /= 10; e += 1; }
  if (e >= -2 && e <= 3) return n9N(x, Math.max(0, d - e));
  return n9N(m, d) + "·10" + (html ? "<sup>" + String(e).replace("-", "−") + "</sup>" : String(e).split("").map(function(ch){ return SUPD[ch]; }).join(""));
}
function n9T(S, c, s, x, y, o){ S.draw.text(c, s, x, y, o); }
function n9rr(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function n9ball(ctx, x, y, r, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, n9shade(col, 0.75)); g.addColorStop(0.45, n9shade(col, 0)); g.addColorStop(1, n9shade(col, -0.55));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0.5), 0, TAU); ctx.fill(); ctx.restore();
}
function n9glow(ctx, x, y, r, col, a){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, n9a(col, a == null ? 0.8 : a)); g.addColorStop(1, n9a(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
/* couleur perçue d'une longueur d'onde (nm) ; en dehors du visible : violet pâle (UV) ou rouge sombre (IR) */
function n9wl(nm){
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
function n9step(span, n){ var s = span / n, p = Math.pow(10, Math.floor(Math.log10(s))), m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

/* ---------- moteur 3D minimal : vue orbitale, faces planes éclairées, triées par profondeur ---------- */
function N93(){ this.a = -0.5; this.b = 0.35; this.sc = 40; this.cx = 0; this.cy = 0; this.f = 14; this.L = []; this.set(); }
N93.prototype.set = function(){ this.ca = Math.cos(this.a); this.sa = Math.sin(this.a); this.cb = Math.cos(this.b); this.sb = Math.sin(this.b); };
/* monde (x, y vers le haut, z) → vue (x à droite, y en haut, z vers toi) */
N93.prototype.rot = function(x, y, z){
  var x1 = x * this.ca + z * this.sa, z1 = -x * this.sa + z * this.ca;
  return [x1, y * this.cb - z1 * this.sb, y * this.sb + z1 * this.cb];
};
N93.prototype.pv = function(v){ var s = this.f ? this.f / (this.f - v[2]) : 1; return {x:this.cx + v[0] * this.sc * s, y:this.cy - v[1] * this.sc * s, z:v[2], s:s}; };
N93.prototype.p = function(x, y, z){ return this.pv(this.rot(x, y, z)); };
N93.prototype.clear = function(){ this.L = []; };
/* face : points monde, couleur ; o.c = centre de l'objet (oriente la normale vers l'extérieur), o.cull, o.alpha, o.glow (sans ombrage) */
N93.prototype.face = function(pts, col, o){ this.L.push({t:0, pts:pts, col:col, o:o || {}}); };
N93.prototype.sprite = function(x, y, z, fn){ var v = this.rot(x, y, z); this.L.push({t:1, z:v[2] + 1e-3, fn:fn, v:v}); };
N93.prototype.box = function(x0, y0, z0, x1, y1, z1, col, o){
  o = o || {}; var c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], q = {c:c, cull:true, alpha:o.alpha, line:o.line, tag:o.tag};
  var P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function(f, i){
    var cc = o.cols ? o.cols[i] || col : col, qq = q;
    if (o.after && o.afterFace === i){ qq = {c:c, cull:true, alpha:o.alpha, line:o.line, after:o.after}; }
    this.face(f.map(function(j){ return P[j]; }), cc, qq);
  }, this);
};
/* cylindre de l'axe p0 → p1, rayon r, n côtés */
N93.prototype.cyl = function(p0, p1, r, n, col, o){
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
N93.prototype.render = function(ctx){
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
    var fill = d.o.glow ? d.col : n9shade(d.col, -0.5 + 0.72 * dif);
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
function n9orbit(c, v, k, lim, onDrag){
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
function n9lab(ctx, W, H, top, bot){
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top || "#1c2740"); g.addColorStop(1, bot || "#090e1a");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  var v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.2, W / 2, H * 0.5, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(255,255,255,0.05)"); v.addColorStop(1, "rgba(0,0,0,0.35)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
/* étiquette claire sur fond sombre, bornée au cadre */
function n9tag(S, c, s, x, y, o){
  o = o || {}; var ctx = c.ctx, size = n9fz(c, o.size || 12);
  ctx.save(); ctx.font = (o.weight || 800) + " " + size + "px Mulish, system-ui, sans-serif";
  var w = ctx.measureText(s).width + 12, h = size + 8; ctx.restore();
  var al = o.align || "center", bx = al === "left" ? x : al === "right" ? x - w : x - w / 2;
  bx = Math.max(3, Math.min(c.W - w - 3, bx)); var by = Math.max(3, Math.min(c.H - h - 3, y - h / 2));
  var by0 = by, hitR = function(){ return N9TAGS.filter(function(r){ return r.c === c && bx < r.x + r.w && r.x < bx + w && by < r.y + r.h && r.y < by + h; }); };
  for (var t = 0; t < 4 && hitR().length; t++) by = Math.max(3, Math.min(c.H - h - 3, by + (t % 2 ? -(t + 1) : (t + 1)) * (h + 2)));
  /* toujours caché (étiquettes serrées en colonne) : on revient à la hauteur voulue et on se pousse sur le côté */
  if (hitR().length){ by = by0; for (var t2 = 0, hr; t2 < 3 && (hr = hitR()).length; t2++){
    var xr = Math.max.apply(null, hr.map(function(r){ return r.x + r.w + 2; })), xl = Math.min.apply(null, hr.map(function(r){ return r.x - w - 2; }));
    bx = xr + w <= c.W - 3 && (al !== "right" || xl < 3) ? xr : Math.max(3, xl); } }
  N9TAGS.push({c:c, x:bx, y:by, w:w, h:h});
  ctx.save(); ctx.fillStyle = o.bg || "rgba(8,14,28,.72)"; n9rr(ctx, bx, by, w, h, 6); ctx.fill();
  if (o.border){ ctx.strokeStyle = o.border; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
  n9T(S, c, s, bx + w / 2, by + h / 2 + 0.5, {size:size, color:o.color || "#eef3fb", weight:o.weight || 800});
  return {x:bx, y:by, w:w, h:h};
}

/* ---------- sprites en cache (billes et halos) : beaucoup plus rapides que des dégradés recalculés ---------- */
var N9SPR = {};
function n9spr(col, kind){
  var key = String(col) + kind; if (N9SPR[key]) return N9SPR[key];
  var cv = document.createElement("canvas"); cv.width = cv.height = 64; var g = cv.getContext("2d");
  if (kind === "b") n9ball(g, 32, 32, 30, col); else n9glow(g, 32, 32, 32, col, 1);
  N9SPR[key] = cv; return cv;
}
function n9fball(ctx, x, y, r, col, alpha){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var a0 = ctx.globalAlpha; if (alpha != null) ctx.globalAlpha = a0 * alpha;
  var R = r * 32 / 30; ctx.drawImage(n9spr(col, "b"), x - R, y - R, 2 * R, 2 * R); ctx.globalAlpha = a0;
}
function n9fglow(ctx, x, y, r, col, alpha){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * Math.max(0, Math.min(1, alpha == null ? 0.8 : alpha));
  ctx.drawImage(n9spr(col, "g"), x - r, y - r, 2 * r, 2 * r); ctx.globalAlpha = a0;
}
/* bille entourée d'un halo, en une seule image */
function n9gball(ctx, x, y, r, col, alpha){
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  var key = String(col) + "gb", cv = N9SPR[key];
  if (!cv){ cv = document.createElement("canvas"); cv.width = cv.height = 96; var g = cv.getContext("2d"); n9glow(g, 48, 48, 48, col, 0.38); n9ball(g, 48, 48, 16, col); N9SPR[key] = cv; }
  var a0 = ctx.globalAlpha; if (alpha != null) ctx.globalAlpha = a0 * alpha;
  ctx.drawImage(cv, x - 3 * r, y - 3 * r, 6 * r, 6 * r); ctx.globalAlpha = a0;
}
/* =====================================================================
   1. Laser à rubis : émission stimulée et seuil (pq16)
   ===================================================================== */
/* Modèle à trois niveaux (rubis, Cr³⁺ dans Al₂O₃), temps en unités de τ₂₁ :
   dn₂/dt = P n₁ − n₂ − ψ (n₂ − n₁)          (n₁ + n₂ = 1, niveau 3 vidé tout de suite)
   dψ/dt  = ψ (Δ − x) / (x τc) + s n₂        (ψ = taux d'émission induite par atome, en 1/τ₂₁)
   P = W_p τ₂₁ (pompage), x = inversion qui compense juste les pertes de la cavité. */
var LZ = {tau:3e-3, lam:694.3, TC:0.004, SEED:1e-3, TS:1.4};
function lzStep(st, P, x, h){
  var n2 = st.n2, n1 = 1 - n2, D = n2 - n1;
  st.n2 = Math.max(0, Math.min(1, n2 + (P * n1 - n2 - st.psi * D) * h));
  st.psi = st.psi * Math.exp((D - x) / (x * LZ.TC) * h) + LZ.SEED * n2 * h;
  if (!(st.psi < 1e4)) st.psi = 1e4;
}
function lzPth(x){ return (1 + x) / (1 - x); }

SFA.sim({
  id:"pq-laser-emission-stimulee", ch:"pq16", tag:"Émission stimulée",
  titre:"Dans un laser : l'avalanche de photons identiques",
  resume:"Un barreau de rubis entre deux miroirs, pompé par une lampe flash : au-dessus du seuil, l'émission induite clone les photons et le faisceau sort.",
  but:"Règle la puissance de pompage et regarde les atomes du rubis : verts quand la lampe les monte, rouges quand ils attendent sur le niveau métastable. Sous le seuil, la lumière part dans tous les sens ; au-dessus, l'avalanche de photons identiques sort par le miroir de droite. Glisse sur la scène pour tourner autour du laser.",
  aRetenir:"Un photon qui passe près d'un atome excité en fait naître un second identique (même direction, même phase) : avec l'inversion de population et les miroirs, c'est l'avalanche du laser.",
  piege:"Inverser la population ne suffit pas : il faut que le gain dépasse les pertes de la cavité, sinon pas de faisceau.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 320 : 400), f = k.canvas(phone ? 420 : 250);
    var wS = k.slider("Pompage par la lampe W<sub>p</sub>", 0, 1000, 10, 600, "s⁻¹", function(){ });
    var xS = k.seg("Pertes de la cavité", [["0.05", "Faibles"], ["0.1", "Moyennes"], ["0.2", "Fortes"]], "0.1");
    var mS = k.seg("Lampe", [["cont", "Continue"], ["puls", "Impulsions"]], "cont", function(){ tLamp = 0; });
    k.button("Rallumer (atomes au repos)", function(){ reset(); });
    var ro = k.readouts(["Atomes excités N₂/N", "Inversion (N₂ − N₁)/N", "Seuil de pompage", "Induites / spontanées (régime continu)"]);
    var nt = k.note("", "ok");
    var XS = phone ? 4.0 : 5.0, st = {n2:0, psi:0}, tLamp = 0, tSim = 0, trace = [], NA = phone ? 110 : 150, atoms = [], sp = [], pk = [], beam = [], flashV = 0;
    function reset(){
      st.n2 = 0; st.psi = 0; trace = []; sp = []; pk = []; beam = []; tSim = 0; tLamp = 0;
      atoms.forEach(function(a){ a.s = 1; a.fl = 0; });
    }
    for (var i = 0; i < NA; i++){
      var rr = 0.34 * Math.sqrt(Math.random()), th = Math.random() * TAU;
      atoms.push({x:-2.5 + 5 * Math.random(), y:rr * Math.cos(th), z:rr * Math.sin(th), s:1, fl:0});
    }
    function pumpNow(){
      var P = wS.value * LZ.tau;
      if (mS.value === "cont") return P;
      var ph = tLamp % 4;   /* une impulsion de 1,5 τ toutes les 4 τ */
      return ph < 1.5 ? P * Math.pow(Math.sin(PI * ph / 1.5), 2) : 0;
    }
    var v = new N93(); v.a = -0.42; v.b = 0.34; v.f = 22; v.set();
    n9orbit(c, v, k, [-0.25, 1.15]);
    var lp = k.loop(function(dt, t){
      var x = +xS.value, dtau = dt / LZ.TS, nsub = Math.max(1, Math.ceil(dtau / 2e-4)), h = dtau / nsub, j;
      for (j = 0; j < nsub; j++){ tLamp += h; lzStep(st, pumpNow(), x, h); }
      tSim += dtau;
      var P = pumpNow(); flashV = Math.min(1, P / 3);
      trace.push([tSim, 2 * st.n2 - 1, st.psi]);
      while (trace.length && trace[0][0] < tSim - 8) trace.shift();
      /* atomes dessinés : tirages avec les mêmes taux que le modèle */
      for (j = 0; j < atoms.length; j++){
        var a = atoms[j], u = Math.random();
        a.fl = Math.max(0, a.fl - dt * 2.5);
        if (a.s === 1){
          if (u < P * dtau){ a.s = 3; a.fl = 1; }
          else if (u < (P + st.psi) * dtau){ a.s = 2; }                 /* absorption d'un photon laser */
        } else if (a.s === 3){
          if (u < 25 * dtau) a.s = 2;                                     /* chute rapide, sans lumière */
        } else {
          if (u < dtau){                                                  /* émission spontanée : direction au hasard */
            a.s = 1; var cz = 2 * Math.random() - 1, ph = Math.random() * TAU, sq = Math.sqrt(1 - cz * cz);
            if (sp.length < 60) sp.push({x:a.x, y:a.y, z:a.z, dx:sq * Math.cos(ph), dy:cz, dz:sq * Math.sin(ph), t:0});
          } else if (u < (1 + st.psi) * dtau){                            /* émission induite : photon cloné le long de l'axe */
            a.s = 1; a.fl = 1;
            if (pk.length < 46) pk.push({x:a.x, y:a.y, z:a.z, d:Math.random() < 0.5 ? 1 : -1, ph:Math.random() * TAU});
          }
        }
      }
      for (j = sp.length - 1; j >= 0; j--){ var q = sp[j]; q.t += dt; q.x += q.dx * dt * 3; q.y += q.dy * dt * 3; q.z += q.dz * dt * 3; if (q.t > 0.95) sp.splice(j, 1); }
      var keep = Math.min(46, Math.round(46 * st.psi / (st.psi + 1.2)));
      for (j = pk.length - 1; j >= 0; j--){
        var p = pk[j]; p.x += p.d * dt * 5.5;
        if (p.x > 2.95){ p.x = 2.95; p.d = -1; if (Math.random() < 0.3 || pk.length > keep + 2){ beam.push({x:3.05, y:p.y, z:p.z}); pk.splice(j, 1); continue; } }
        if (p.x < -2.95){ p.x = -2.95; p.d = 1; if (pk.length > keep + 2){ pk.splice(j, 1); continue; } }
      }
      for (j = beam.length - 1; j >= 0; j--){ beam[j].x += dt * 5.5; if (beam[j].x > XS) beam.splice(j, 1); }
      if (!v.user){ v.a = -0.42 + 0.12 * Math.sin(t * 0.22); v.set(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      N9TAGS.length = 0;
      var ctx = c.ctx, W = c.W, H = c.H, x = +xS.value, P = wS.value * LZ.tau, Pth = lzPth(x), Iout = st.psi / (st.psi + 1.5), i;
      n9lab(ctx, W, H, "#1c2338", "#07090f");
      v.sc = phone ? Math.min(W / 7.5, H / 4.0) : Math.min(W / 9.6, H / 4.4); v.cx = W * (phone ? 0.42 : 0.43); v.cy = H * (phone ? 0.47 : 0.5); v.clear();
      /* banc optique et supports */
      v.box(-3.6, -1.42, -1.0, XS + 0.45, -1.25, 1.0, "#4a3a2c", {cols:[null, null, null, "#6b5440"]});
      v.box(-3.4, -1.25, -0.22, XS + 0.25, -1.12, 0.22, "#5b6575");
      [-3.0, 3.0].forEach(function(xx){ v.box(xx - 0.14, -1.12, -0.18, xx + 0.14, -0.62, 0.18, "#3f4756"); });
      [-1.8, 1.8].forEach(function(xx){ v.box(xx - 0.12, -1.12, -0.12, xx + 0.12, -0.42, 0.12, "#3f4756"); });
      /* miroirs : 100 % à gauche, partiellement réfléchissant à droite */
      v.cyl([-3.08, 0, 0], [-2.98, 0, 0], 0.62, 22, "#c7d0db", {cap1:"#e9eef5"});
      v.cyl([2.98, 0, 0], [3.08, 0, 0], 0.62, 22, "#8fb6d8", {alpha:0.55, cap0:"#bcd6ee"});
      /* écran de sortie */
      v.box(XS, -1.12, -0.7, XS + 0.13, 0.75, 0.7, "#e7e2d6", {afterFace:4, after:function(ctx2){
        if (Iout < 0.01) return; var q = v.p(XS, 0, 0);
        n9fglow(ctx2, q.x, q.y, (14 + 22 * Iout) * q.s, "#ff3020", 0.4 + 0.5 * Iout); n9fglow(ctx2, q.x, q.y, 5 * q.s, "#ffe0d0", 0.9 * Iout);
      }});
      /* barreau de rubis */
      v.cyl([-2.6, 0, 0], [2.6, 0, 0], 0.42, 20, "#c3203d", {alpha:0.42, cap0:"#e2506a", cap1:"#e2506a"});
      /* fluorescence (atomes excités) et champ dans la cavité */
      v.sprite(0, 0, 0.01, function(ctx2){
        var A = v.p(-2.6, 0, 0), B = v.p(2.6, 0, 0);
        ctx2.save(); ctx2.lineCap = "round"; ctx2.globalCompositeOperation = "lighter";
        ctx2.strokeStyle = "rgba(255,60,50," + (0.08 + 0.22 * st.n2) + ")"; ctx2.lineWidth = 0.75 * v.sc * A.s;
        ctx2.beginPath(); ctx2.moveTo(A.x, A.y); ctx2.lineTo(B.x, B.y); ctx2.stroke();
        if (Iout > 0.01){
          var M0 = v.p(-2.98, 0, 0), M1 = v.p(2.98, 0, 0);
          ctx2.strokeStyle = "rgba(255,70,50," + 0.55 * Iout + ")"; ctx2.lineWidth = 0.22 * v.sc * A.s;
          ctx2.beginPath(); ctx2.moveTo(M0.x, M0.y); ctx2.lineTo(M1.x, M1.y); ctx2.stroke();
        }
        ctx2.restore();
      });
      /* atomes */
      atoms.forEach(function(a){
        v.sprite(a.x, a.y, a.z, function(ctx2, q){
          var r = 0.055 * v.sc * q.s;
          if (a.s === 1){ n9fball(ctx2, q.x, q.y, r * 0.85, "#8a5260", 0.9); if (a.fl > 0) n9fglow(ctx2, q.x, q.y, r * 4, "#ff5040", 0.5 * a.fl); }
          else if (a.s === 3){ n9fglow(ctx2, q.x, q.y, r * 4, "#5cf0a0", 0.7); n9fball(ctx2, q.x, q.y, r, "#6dffb0"); }
          else { n9fglow(ctx2, q.x, q.y, r * 3.4, "#ff3b30", 0.55); n9fball(ctx2, q.x, q.y, r, "#ff6a4a"); }
        });
      });
      /* photons spontanés (dans tous les sens) et photons induits (le long de l'axe) */
      function photon(ctx2, q, dx, dy, col){
        ctx2.save(); ctx2.strokeStyle = n9a(col, 0.55); ctx2.lineWidth = 1.6; ctx2.beginPath(); ctx2.moveTo(q.x, q.y); ctx2.lineTo(q.x - dx, q.y - dy); ctx2.stroke(); ctx2.restore();
        n9fglow(ctx2, q.x, q.y, 6 * q.s, col, 0.85); n9fball(ctx2, q.x, q.y, 1.8 * q.s, "#ffd0c0");
      }
      sp.forEach(function(q0){
        v.sprite(q0.x, q0.y, q0.z, function(ctx2, q){ var b = v.p(q0.x - q0.dx * 0.3, q0.y - q0.dy * 0.3, q0.z - q0.dz * 0.3); photon(ctx2, q, q.x - b.x, q.y - b.y, "#ff6050"); });
      });
      pk.concat(beam.map(function(b){ return {x:b.x, y:b.y, z:b.z, d:1}; })).forEach(function(p){
        v.sprite(p.x, p.y, p.z, function(ctx2, q){ var b = v.p(p.x - p.d * 0.35, p.y, p.z); photon(ctx2, q, q.x - b.x, q.y - b.y, "#ff2a1a"); });
      });
      /* faisceau de sortie */
      if (Iout > 0.01) v.sprite((3.08 + XS) / 2, 0, 0, function(ctx2){
        var A = v.p(3.08, 0, 0), B = v.p(XS, 0, 0);
        ctx2.save(); ctx2.lineCap = "round"; ctx2.globalCompositeOperation = "lighter";
        ctx2.strokeStyle = "rgba(255,40,30," + 0.35 * Iout + ")"; ctx2.lineWidth = 0.34 * v.sc * A.s; ctx2.beginPath(); ctx2.moveTo(A.x, A.y); ctx2.lineTo(B.x, B.y); ctx2.stroke();
        ctx2.strokeStyle = "rgba(255,200,180," + 0.85 * Iout + ")"; ctx2.lineWidth = 0.07 * v.sc * A.s; ctx2.beginPath(); ctx2.moveTo(A.x, A.y); ctx2.lineTo(B.x, B.y); ctx2.stroke();
        ctx2.restore();
      });
      /* lampe flash hélicoïdale autour du barreau */
      var NT = 7, NSG = NT * 22, RH = 0.8, X0 = -2.35, X1 = 2.35;
      function hp(s){ var a = s * NT * TAU; return [X0 + (X1 - X0) * s, RH * Math.cos(a), RH * Math.sin(a)]; }
      for (i = 0; i < NSG; i++){
        (function(s0, s1){
          var m = hp((s0 + s1) / 2);
          v.sprite(m[0], m[1], m[2], function(ctx2, q){
            var p0 = hp(s0), p1 = hp(s1), A = v.p(p0[0], p0[1], p0[2]), B = v.p(p1[0], p1[1], p1[2]), lw = 0.13 * v.sc * q.s;
            ctx2.save(); ctx2.lineCap = "round";
            if (flashV > 0.02){ ctx2.strokeStyle = "rgba(200,230,255," + 0.35 * flashV + ")"; ctx2.lineWidth = lw * 2.6; ctx2.beginPath(); ctx2.moveTo(A.x, A.y); ctx2.lineTo(B.x, B.y); ctx2.stroke(); }
            ctx2.strokeStyle = flashV > 0.02 ? "rgba(" + Math.round(190 + 65 * flashV) + "," + Math.round(205 + 50 * flashV) + ",255,0.95)" : "rgba(190,205,225,0.75)";
            ctx2.lineWidth = lw; ctx2.beginPath(); ctx2.moveTo(A.x, A.y); ctx2.lineTo(B.x, B.y); ctx2.stroke();
            ctx2.restore();
          });
        })(i / NSG, (i + 1) / NSG);
      }
      v.render(ctx);
      /* étiquettes */
      var Lm = v.p(-3.03, 0.85, 0), Rm = v.p(3.03, -0.95, 0), Rb = v.p(0.4, 1.15, 0), La = v.p(-1.6, -1.0, 0), Ec = v.p(XS, 1.05, 0);
      var fs = phone ? 10 : 11.5;
      n9tag(S, c, phone ? "miroir 100 %" : "miroir total", Lm.x, Lm.y, {size:fs});
      n9tag(S, c, phone ? "miroir de sortie" : "miroir de sortie (laisse passer un peu)", Rm.x, Rm.y + 6, {size:fs});
      n9tag(S, c, "lampe flash", La.x, La.y + 4, {size:fs, color:flashV > 0.02 ? "#d8ecff" : "#aab8cc"});
      n9tag(S, c, "barreau de rubis", Rb.x, Rb.y - 6, {size:fs, color:"#ffb3bf"});
      if (!phone) n9tag(S, c, Iout > 0.01 ? "faisceau 694,3 nm" : "écran", Ec.x, Ec.y, {size:fs, color:Iout > 0.01 ? "#ff8a7a" : "#eef3fb"});
      n9T(S, c, "glisse pour tourner", W - 10, 14, {size:n9fz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      /* légende des atomes */
      var lx = 10, ly = H - 16, items = [["#8a5260", "au repos (E₁)"], ["#6dffb0", "pompé (E₃)"], ["#ff6a4a", "excité (E₂)"]];
      ctx.save(); ctx.font = "700 " + n9fz(c, 11) + "px Mulish, system-ui, sans-serif";
      var tw = 0; items.forEach(function(it){ tw += ctx.measureText(it[1]).width + 26; }); ctx.restore();
      ctx.fillStyle = "rgba(8,14,28,.72)"; n9rr(ctx, lx - 4, ly - 11, tw + 4, 22, 6); ctx.fill();
      items.forEach(function(it){
        n9fball(ctx, lx + 7, ly, 5, it[0]);
        ctx.save(); ctx.font = "700 " + n9fz(c, 11) + "px Mulish, system-ui, sans-serif"; var w0 = ctx.measureText(it[1]).width; ctx.restore();
        n9T(S, c, it[1], lx + 16, ly + 0.5, {size:n9fz(c, 11), color:"#eef3fb", align:"left", weight:700}); lx += w0 + 26;
      });

      /* ---- niveaux d'énergie + courbes en fonction du temps ---- */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f6f8fb"; g.fillRect(0, 0, FW, FH);
      var dx0 = 10, dx1 = phone ? FW - 10 : FW * 0.36, dy0 = 8, dy1 = phone ? FH * 0.46 : FH - 8;
      var tx0 = phone ? 54 : FW * 0.36 + 56, tx1 = FW - (phone ? 40 : 48), ty0 = phone ? FH * 0.46 + 30 : 30, ty1 = FH - 26;
      /* diagramme : E₁, E₂ (métastable), bandes E₃ */
      g.save(); g.fillStyle = "#ffffff"; g.strokeStyle = "#dfe4ec"; n9rr(g, dx0, dy0, dx1 - dx0, dy1 - dy0, 10); g.fill(); g.stroke(); g.restore();
      var lvX0 = dx0 + 60, lvX1 = dx1 - 14, yE1 = dy1 - 26, yE2 = dy0 + (dy1 - dy0) * 0.47, yE3a = dy0 + 34, yE3b = dy0 + (dy1 - dy0) * 0.3;
      n9T(S, f, "Niveaux du Cr³⁺", dx0 + 10, dy0 + 13, {size:n9fz(f, 12), color:"#13233a", align:"left"});
      var bg = g.createLinearGradient(0, yE3a, 0, yE3b); bg.addColorStop(0, "rgba(140,90,230,.35)"); bg.addColorStop(1, "rgba(60,200,120,.35)");
      g.fillStyle = bg; g.fillRect(lvX0, yE3a, lvX1 - lvX0, yE3b - yE3a);
      g.strokeStyle = "#13233a"; g.lineWidth = 2;
      [yE1, yE2].forEach(function(yy){ g.beginPath(); g.moveTo(lvX0, yy); g.lineTo(lvX1, yy); g.stroke(); });
      n9T(S, f, "E₃", dx0 + 12, (yE3a + yE3b) / 2, {size:n9fz(f, 12), color:"#4d3a8a", align:"left"});
      n9T(S, f, "E₂", dx0 + 12, yE2, {size:n9fz(f, 12), color:"#c0392b", align:"left"});
      n9T(S, f, "E₁", dx0 + 12, yE1, {size:n9fz(f, 12), color:"#13233a", align:"left"});
      n9T(S, f, "1,79 eV", dx0 + 34, (yE1 + yE2) / 2, {size:n9fz(f, 10.5), color:"#5f6b7a", align:"left", weight:600});
      /* flèches : pompage, chute rapide, laser */
      function arr(x0, y0, x1, y1, col, wavy){
        g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.2; g.beginPath();
        if (wavy){ var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / 7)); for (var q = 0; q <= n; q++){ var s = q / n, px = x0 + (x1 - x0) * s + 3.5 * Math.sin(s * n * PI), py = y0 + (y1 - y0) * s; if (q) g.lineTo(px, py); else g.moveTo(px, py); } }
        else { g.moveTo(x0, y0); g.lineTo(x1, y1); }
        g.stroke(); var an = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 8 * Math.cos(an - 0.45), y1 - 8 * Math.sin(an - 0.45)); g.lineTo(x1 - 8 * Math.cos(an + 0.45), y1 - 8 * Math.sin(an + 0.45)); g.closePath(); g.fill(); g.restore();
      }
      var ax1 = lvX0 + (lvX1 - lvX0) * 0.16, ax2 = lvX0 + (lvX1 - lvX0) * 0.42, ax3 = lvX0 + (lvX1 - lvX0) * 0.72;
      arr(ax1, yE1 - 2, ax1, yE3a + 6, flashV > 0.02 ? "#2e9e5a" : "#9fb3a5");
      arr(ax2, yE3b + 2, ax2 + 4, yE2 - 3, "#7a8597");
      arr(ax3, yE2 + 2, ax3, yE1 - 3, "#e0302a", true);
      n9T(S, f, "pompage", ax1 + 6, yE3a + 10, {size:n9fz(f, 10), color:"#2e7d4f", align:"left", weight:700});
      n9T(S, f, "métastable, 3 ms", ax1 + 8, yE2 + 11, {size:n9fz(f, 10.5), color:"#c0392b", weight:700, align:"left"});
      n9T(S, f, "694 nm", ax3 + 8, (yE1 + yE2) / 2 + 2, {size:n9fz(f, 10), color:"#c0392b", align:"left", weight:700});
      /* populations : billes sur les niveaux */
      function pop(yy, frac, col){
        var n = Math.round(frac * 12), sx = lvX0 + 6, w0 = (lvX1 - lvX0 - 12) / 12;
        for (var q = 0; q < n; q++) n9fball(g, sx + (q + 0.5) * w0, yy - 6, Math.min(4.6, w0 * 0.42), col);
      }
      pop(yE1, 1 - st.n2, "#8a5260"); pop(yE2, st.n2, "#ff5a3a");
      /* courbes : inversion et intensité du faisceau */
      g.save(); g.fillStyle = "#ffffff"; g.strokeStyle = "#dfe4ec"; n9rr(g, tx0 - (phone ? 38 : 44), ty0 - 24, tx1 - tx0 + (phone ? 76 : 88), ty1 - ty0 + 44, 10); g.fill(); g.stroke(); g.restore();
      n9T(S, f, "Au cours du temps (8 τ affichés, τ = 3 ms)", tx0 - (phone ? 30 : 36), ty0 - 12, {size:n9fz(f, 12), color:"#13233a", align:"left"});
      var Yd = function(d){ return ty1 - (d + 1) / 2 * (ty1 - ty0); };
      g.strokeStyle = "#e6eaf0"; g.lineWidth = 1;
      [-1, -0.5, 0, 0.5, 1].forEach(function(d){ g.beginPath(); g.moveTo(tx0, Yd(d)); g.lineTo(tx1, Yd(d)); g.stroke(); n9T(S, f, (d > 0 ? "+" : "") + n9N(d * 100, 0) + " %", tx0 - 4, Yd(d), {size:n9fz(f, 10), color:"#2f6fd6", align:"right", weight:600}); });
      g.save(); g.setLineDash([5, 4]); g.strokeStyle = "#e08a2a"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(tx0, Yd(x)); g.lineTo(tx1, Yd(x)); g.stroke(); g.restore();
      n9T(S, f, "seuil", tx0 + 6, Yd(x) - 9, {size:n9fz(f, 10), color:"#c06a10", align:"left"});
      var psMax = 2; trace.forEach(function(p){ psMax = Math.max(psMax, p[2]); });
      psMax = Math.ceil(psMax / 2) * 2;
      var Xt = function(tt){ return tx1 - (tSim - tt) / 8 * (tx1 - tx0); }, Yp = function(p){ return ty1 - Math.min(1, p / psMax) * (ty1 - ty0); };
      if (trace.length > 1){
        g.save(); g.beginPath(); trace.forEach(function(p, j){ var X = Xt(p[0]), Y = Yp(p[2]); if (j) g.lineTo(X, Y); else g.moveTo(X, Y); });
        g.lineTo(Xt(trace[trace.length - 1][0]), ty1); g.lineTo(Xt(trace[0][0]), ty1); g.closePath(); g.fillStyle = "rgba(224,48,42,.16)"; g.fill();
        g.beginPath(); trace.forEach(function(p, j){ var X = Xt(p[0]), Y = Yp(p[2]); if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.strokeStyle = "#e0302a"; g.lineWidth = 2; g.stroke();
        g.beginPath(); trace.forEach(function(p, j){ var X = Xt(p[0]), Y = Yd(p[1]); if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.strokeStyle = "#2f6fd6"; g.lineWidth = 2.2; g.stroke();
        g.restore();
      }
      g.strokeStyle = "#a3adba"; g.beginPath(); g.moveTo(tx0, ty0); g.lineTo(tx0, ty1); g.lineTo(tx1, ty1); g.lineTo(tx1, ty0); g.stroke();
      n9T(S, f, "inversion", tx0 + 6, ty1 + 13, {size:n9fz(f, 10.5), color:"#2f6fd6", align:"left"});
      n9T(S, f, "faisceau (u. arb.)", tx1, ty1 + 13, {size:n9fz(f, 10.5), color:"#e0302a", align:"right"});

      /* ---- afficheurs ---- */
      var D = 2 * st.n2 - 1, Wth = Pth / LZ.tau;
      ro.set(0, n9N(st.n2 * 100, 0) + " %");
      ro.set(1, (D > 0.005 ? "+" : "") + n9N(D * 100, 0) + " %");
      ro.set(2, n9N(Wth, 0) + " s⁻¹");
      ro.set(3, P > Pth ? n9N(P / Pth - 1, 2) : "0 (sous le seuil)");
      var msg;
      if (mS.value === "puls") msg = "Impulsions : à chaque éclair, l'inversion monte, franchit le seuil, puis s'effondre d'un coup quand l'avalanche vide le niveau E₂ : le laser sort en pics.";
      else if (P <= 1) msg = "Pas d'inversion : avec W<sub>p</sub>τ = " + n9N(P, 2) + " < 1, il reste plus d'atomes sur E₁ que sur E₂. Les photons spontanés partent dans tous les sens.";
      else if (P <= Pth) msg = "Inversion obtenue, mais trop faible : un photon cloné se perd plus vite qu'il ne se multiplie. Il faut " + n9N(Wth, 0) + " s⁻¹ pour franchir le seuil.";
      else msg = "Au-dessus du seuil : l'inversion reste bloquée à " + n9N(x * 100, 0) + " % (le gain compense juste les pertes) et tout le pompage en plus part dans le faisceau.";
      nt.set(msg + " Ralenti : 1 s à l'écran = " + n9N(LZ.tau / LZ.TS * 1e3, 1) + " ms.", P > Pth || mS.value === "puls" ? "ok" : "warn");
    });
  }
});
/* =====================================================================
   2. Remplir des niveaux : fermions, bosons, particules classiques (pq16)
   ===================================================================== */
var FB = {NL:6, G:4, CAP:13, KB_MEV:8.617333262e-2, Y0:-1.72, SP:0.66, rb:1.3};
var FB_COL = {fd:"#3d8bff", be:"#ff9a1f", mb:"#3fb57a"};
var FB_NOM = {fd:"Fermi-Dirac", be:"Bose-Einstein", mb:"Maxwell-Boltzmann"};
/* occupation moyenne d'un état d'énergie e (meV) */
function fbF(st, e, mu, kT){
  var x = (e - mu) / kT;
  if (st === "fd") return 1 / (Math.exp(Math.min(60, x)) + 1);
  if (st === "be") return x > 1e-9 ? 1 / (Math.exp(Math.min(60, x)) - 1) : Infinity;
  return Math.exp(Math.min(60, -x));
}
/* processus de naissance et de mort d'une case : son équilibre est la loi exacte de la statistique choisie */
function fbUp(st, n, x){
  if (n >= FB.CAP) return 0;
  var b = Math.exp(Math.max(-50, Math.min(50, -x)));
  return st === "fd" ? (n >= 1 ? 0 : b) : st === "be" ? b * (n + 1) : b;
}
/* tirage d'une occupation selon la loi d'équilibre (tronquée à CAP) */
function fbDraw(st, x){
  var w = [1], s = 1, n;
  for (n = 0; n < FB.CAP; n++){ var r = fbUp(st, n, x) / (n + 1); w.push(w[n] * r); s += w[n + 1]; if (!(s < 1e300)) break; }
  var u = Math.random() * s;
  for (n = 0; n < w.length; n++){ u -= w[n]; if (u <= 0) return n; }
  return w.length - 1;
}

SFA.sim({
  id:"pq-fermions-bosons-remplissage", ch:"pq16", tag:"Statistiques quantiques",
  titre:"Remplir des niveaux : fermions, bosons et particules classiques",
  resume:"Des billes tombent sur une étagère de niveaux d'énergie : une par case pour les fermions, en tas dans le fondamental pour les bosons.",
  but:"Choisis le type de particules, puis règle la température T et le potentiel chimique μ. Les billes vont et viennent entre le réservoir et les cases ; en moyenne, leur nombre par case suit la courbe f(ε) du graphe. Glisse sur l'étagère pour la tourner.",
  aRetenir:"Fermions : au plus 1 par état, remplissage jusqu'à μ ; bosons : ils s'entassent dans l'état le plus bas ; loin au-dessus de μ, les trois lois se confondent avec Maxwell-Boltzmann.",
  piege:"f(ε) est le nombre moyen de particules par état, pas une probabilité : pour des bosons il peut dépasser 1.",
  build:function(k, S){
    var phone = (window.innerWidth || 800) < 560;
    var c = k.canvas(phone ? 380 : 450), f = k.canvas(phone ? 300 : 270);
    var stat = "fd", muMem = null;
    var sS = k.seg("Particules", [["fd", "Fermions"], ["be", "Bosons"], ["mb", "Classiques"]], "fd", function(vv){
      stat = vv;
      if (vv === "be" && muS.value > -0.1){ muMem = muS.value; muS.set(-0.5); }
      else if (vv !== "be" && muMem != null){ muS.set(muMem); muMem = null; }
      init();
    });
    var tS = k.slider("Température T", 2, 40, 1, 6, "K", function(){ resetAvg(); });
    var muS = k.slider("Potentiel chimique μ", -4, 4, 0.1, 2.5, "meV", function(vv){ if (stat === "be" && vv > -0.1) muS.set(-0.1); muMem = null; resetAvg(); });
    var ro = k.readouts(["k<sub>B</sub>T", "Occupation du niveau 0 (par état)", "Particules en moyenne ⟨N⟩", "Billes sur l'étagère"]);
    var nt = k.note("", "ok");
    /* cases : occ[j][s] ; billes en vol ; moyenne glissante par niveau */
    var occ = [], fly = [], avg = [], avgT = 0, i, j;
    function kT(){ return FB.KB_MEV * tS.value; }
    function xOf(jj){ return (jj - muS.value) / kT(); }
    function init(){
      occ = []; for (j = 0; j < FB.NL; j++){ occ.push([]); for (var s = 0; s < FB.G; s++) occ[j].push(fbDraw(stat, xOf(j))); }
      fly = []; resetAvg();
    }
    function lvlMean(jj){ var m = 0; for (var s = 0; s < FB.G; s++) m += occ[jj][s]; return m / FB.G; }
    function resetAvg(){ avg = []; for (var jj = 0; jj < FB.NL; jj++) avg.push(occ.length ? lvlMean(jj) : 0); avgT = 0; }
    init();
    /* billes dans une case : 1re couche 3 × 3, 2e couche 2 × 2 */
    var BR = 0.155, SLOT = [[0, 0, 0], [-0.32, 0, 0], [0.32, 0, 0], [0, 0, -0.3], [0, 0, 0.3], [-0.32, 0, -0.3], [0.32, 0, 0.3], [-0.32, 0, 0.3], [0.32, 0, -0.3],
      [-0.16, 0.25, -0.15], [0.16, 0.25, 0.15], [-0.16, 0.25, 0.15], [0.16, 0.25, -0.15]];
    function slotX(s){ return -1.65 + 1.1 * s; }
    function yOf(e){ return FB.Y0 + FB.SP * e; }
    var HOP = yOf(5) + 0.75;
    var v = new N93(); v.a = -0.32; v.b = 0.22; v.f = 20; v.set();
    n9orbit(c, v, k, [-0.1, 0.8, -1.1, 0.9]);
    var lp = k.loop(function(dt, t){
      var j2, s;
      for (j2 = 0; j2 < FB.NL; j2++){
        var x = xOf(j2);
        for (s = 0; s < FB.G; s++){
          /* la paire n ↔ n + 1 reçoit un même facteur d'échelle : l'équilibre ne change pas, le tas se forme plus vite */
          var n = occ[j2][s], up = fbUp(stat, n, x), A = FB.rb * Math.min(n + 1, 6) / Math.max(up, n + 1, 1e-300);
          var dn = n > 0 ? FB.rb * Math.min(n, 6) / Math.max(fbUp(stat, n - 1, x), n, 1e-300) * n : 0;
          var u = Math.random();
          if (u < A * up * dt){ occ[j2][s]++; fly.push({j:j2, s:s, k:occ[j2][s] - 1, t:0, inb:true}); }
          else if (u < A * up * dt + dn * dt){ occ[j2][s]--; fly.push({j:j2, s:s, k:occ[j2][s], t:0, inb:false}); }
        }
        avg[j2] += (lvlMean(j2) - avg[j2]) * Math.min(1, dt / Math.min(14, 1 + avgT));
      }
      avgT += dt;
      for (i = fly.length - 1; i >= 0; i--){ fly[i].t += dt / 0.7; if (fly[i].t >= 1) fly.splice(i, 1); }
      if (fly.length > 60) fly.splice(0, fly.length - 60);
      if (!v.user){ v.a = -0.32 + 0.14 * Math.sin(t * 0.2); v.set(); }
      k.redraw();
    });
    lp.play();
    function ballPos(jj, s, kk){ var o = SLOT[Math.min(kk, FB.CAP - 1)]; return [slotX(s) + o[0], yOf(jj) + BR + o[1], o[2]]; }
    k.draw(function(){
      N9TAGS.length = 0;
      var ctx = c.ctx, W = c.W, H = c.H, mu = muS.value, kt = kT(), col = FB_COL[stat];
      n9lab(ctx, W, H, "#25304a", "#0b0f1a");
      v.sc = phone ? Math.min(W / 7.2, H / 6.3) : Math.min(W / 8.4, H / 6.3); v.cx = W * (phone ? 0.47 : 0.48); v.cy = H * 0.5 + 0.55 * v.sc; v.clear();
      /* sol, meuble, étagères */
      v.box(-3.2, yOf(0) - 0.5, -1.3, 3.2, yOf(0) - 0.38, 1.4, "#3b3f4a");
      v.box(-2.5, yOf(0) - 0.38, -0.72, -2.32, yOf(5) + 0.5, 0.62, "#8a5a36");
      v.box(2.32, yOf(0) - 0.38, -0.72, 2.5, yOf(5) + 0.5, 0.62, "#8a5a36");
      v.box(-2.5, yOf(0) - 0.38, -0.78, 2.5, yOf(5) + 0.5, -0.66, "#5c3b22");
      for (j = 0; j < FB.NL; j++){
        var y = yOf(j);
        v.box(-2.32, y - 0.05, -0.66, 2.32, y, 0.6, "#c9d6e3", {alpha:0.85});
        for (var d = 1; d < FB.G; d++) v.box(-1.65 + 1.1 * d - 0.55 - 0.02, y, -0.5, -1.65 + 1.1 * d - 0.55 + 0.02, y + 0.16, 0.5, "#9fb2c6", {alpha:0.8});
      }
      /* réservoir (thermostat à T, potentiel μ) : trémie au-dessus du meuble */
      v.cyl([0, HOP, 0], [0, HOP + 0.62, 0], 0.22, 18, "#9cc3e6", {alpha:0.35, open:true, r1:0.85});
      v.box(-0.5, yOf(5) + 0.5, -0.12, 0.5, HOP, 0.12, "#6d4a2c");
      for (i = 0; i < 22; i++){
        (function(ii){ var a = ii * 2.4, rr = 0.12 + 0.5 * ((ii * 7) % 10) / 10, hy = HOP + 0.2 + 0.24 * Math.floor(ii / 8) + 0.25 * rr;
          v.sprite(rr * Math.cos(a), hy, rr * Math.sin(a), function(ctx2, q){ n9fball(ctx2, q.x, q.y, BR * v.sc * q.s, col, 0.9); }); })(i);
      }
      /* plan du potentiel chimique */
      var ym = yOf(mu);
      if (mu > -0.6 && mu < 5.6){
        v.face([[-2.32, ym, -0.66], [2.32, ym, -0.66], [2.32, ym, 0.6], [-2.32, ym, 0.6]], "#ffd34d", {alpha:0.2, glow:true});
      }
      /* billes posées */
      for (j = 0; j < FB.NL; j++) for (var s = 0; s < FB.G; s++){
        var n = occ[j][s], shown = Math.min(n, FB.CAP);
        for (var kk = 0; kk < shown; kk++){
          var inFly = fly.some(function(p){ return p.inb && p.j === j && p.s === s && p.k === kk; });
          if (inFly) continue;
          (function(P){ v.sprite(P[0], P[1], P[2], function(ctx2, q){ n9fball(ctx2, q.x, q.y, BR * v.sc * q.s, col); }); })(ballPos(j, s, kk));
        }
      }
      /* billes en vol entre le réservoir et les cases */
      fly.forEach(function(p){
        var B = ballPos(p.j, p.s, p.k), A = [0, HOP + 0.4, 0.3], C = [B[0], HOP + 0.3, 1.5], s0 = p.inb ? p.t : 1 - p.t, w0 = (1 - s0) * (1 - s0), w1 = 2 * s0 * (1 - s0), w2 = s0 * s0;
        var x = w0 * A[0] + w1 * C[0] + w2 * B[0], y = w0 * A[1] + w1 * C[1] + w2 * B[1], z = w0 * A[2] + w1 * C[2] + w2 * B[2];
        v.sprite(x, y, z, function(ctx2, q){ n9fglow(ctx2, q.x, q.y, 0.3 * v.sc * q.s, col, 0.4); n9fball(ctx2, q.x, q.y, BR * v.sc * q.s, col); });
      });
      v.render(ctx);
      /* étiquettes : énergie des niveaux (à gauche), occupation prévue (à droite) */
      var fs = phone ? 9.5 : 11;
      for (j = 0; j < FB.NL; j++){
        var pl = v.p(-2.5, yOf(j) + 0.1, 0.62), fv = fbF(stat, j, mu, kt);
        n9tag(S, c, (phone ? "" : "ε = ") + j + " meV", pl.x - 4, pl.y, {size:fs, align:"right", weight:700});
        var full = fv > 3.5;
        var pr = v.p(2.5, yOf(j) + 0.1, 0.62);
        n9tag(S, c, (phone ? "" : "f = ") + (isFinite(fv) ? (fv >= 100 ? n9sci(fv, 1) : fv < 0.001 ? "< 0,001" : fv < 0.01 ? n9N(fv, 3) : n9N(fv, 2)) : "∞") + (full ? (phone ? " (tas coupé)" : " (tas coupé à " + FB.CAP + ")") : ""), pr.x + 4, pr.y, {size:fs, align:"left", color:n9shade(col, 0.45), weight:800});
      }
      if (mu > -0.6 && mu < 5.6){ var pm = v.p(-2.32, ym, -0.66); n9tag(S, c, stat === "fd" ? "μ (niveau de Fermi)" : "μ", pm.x + 4, pm.y - 12, {size:fs, align:"left", color:"#ffd34d"}); }
      else if (mu <= -0.6){ var pb = v.p(0, yOf(0) - 0.45, 0.62); n9tag(S, c, "μ = " + n9N(mu, 1) + " meV : sous le niveau 0", pb.x, pb.y + 12, {size:fs, color:"#ffd34d"}); }
      var pj = v.p(0.9, HOP + 0.5, 0);
      n9tag(S, c, phone ? "réservoir (T, μ)" : "réservoir à T et μ", pj.x + 6, pj.y, {size:fs, align:"left"});
      n9T(S, c, "glisse pour tourner", W - 10, 14, {size:n9fz(c, 11), color:"rgba(210,222,240,.75)", align:"right", weight:600});
      n9tag(S, c, FB_NOM[stat] + " · " + FB.G + " cases par niveau", 8, 18, {size:fs + 0.5, align:"left", color:n9shade(col, 0.5)});

      /* ---- graphe f(ε) ---- */
      var g = f.ctx, FW = f.W, FH = f.H;
      g.fillStyle = "#f6f8fb"; g.fillRect(0, 0, FW, FH);
      var L = 40, R = phone ? 12 : 150, T = 28, Bm = phone ? 46 : 34, E0 = -4.5, E1 = 6, YM = 2.5;
      var X = function(e){ return L + (e - E0) / (E1 - E0) * (FW - L - R); }, Y = function(y){ return FH - Bm - y / YM * (FH - T - Bm); };
      n9T(S, f, phone ? "Occupation d'un état f(ε), ε en meV" : "Occupation moyenne d'un état f(ε)", L, 13, {size:n9fz(f, 12.5), color:"#13233a", align:"left"});
      g.strokeStyle = "#e6eaf0"; g.lineWidth = 1;
      for (var yy = 0; yy <= YM + 1e-9; yy += 0.5){ g.beginPath(); g.moveTo(L, Y(yy)); g.lineTo(FW - R, Y(yy)); g.stroke(); n9T(S, f, n9N(yy, 1), L - 5, Y(yy), {size:n9fz(f, 10), color:"#5f6b7a", align:"right", weight:600}); }
      for (var ee = -4; ee <= 6; ee += 2){ n9T(S, f, n9N(ee, 0), X(ee), FH - Bm + 11, {size:n9fz(f, 10), color:"#5f6b7a", weight:600}); }
      if (!phone) n9T(S, f, "ε (meV)", FW - R, FH - 8, {size:n9fz(f, 10.5), color:"#5f6b7a", align:"right"});
      /* niveaux de l'étagère */
      for (j = 0; j < FB.NL; j++){ g.strokeStyle = "rgba(120,135,155,.35)"; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(j), T); g.lineTo(X(j), FH - Bm); g.stroke(); g.setLineDash([]); }
      g.strokeStyle = "#a3adba"; g.beginPath(); g.moveTo(L, T - 4); g.lineTo(L, FH - Bm); g.lineTo(FW - R, FH - Bm); g.stroke();
      /* μ */
      g.save(); g.strokeStyle = "#d9a200"; g.lineWidth = 1.6; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(X(mu), T - 4); g.lineTo(X(mu), FH - Bm); g.stroke(); g.restore();
      n9T(S, f, "μ", X(mu) + (mu > 4 ? -8 : 8), T + 2, {size:n9fz(f, 12), color:"#b08300"});
      /* trois courbes */
      g.save(); g.beginPath(); g.rect(L, T - 4, FW - L - R, FH - Bm - T + 4); g.clip();
      ["mb", "be", "fd"].forEach(function(sx){
        var on = sx === stat; g.beginPath(); var started = false;
        for (var px = 0; px <= FW - L - R; px += 1.5){
          var e = E0 + px / (FW - L - R) * (E1 - E0), fv = fbF(sx, e, mu, kt);
          if (!isFinite(fv) || fv > YM * 3){ started = false; continue; }
          if (started) g.lineTo(L + px, Y(fv)); else { g.moveTo(L + px, Y(fv)); started = true; }
        }
        g.strokeStyle = FB_COL[sx]; g.globalAlpha = on ? 1 : 0.55; g.lineWidth = on ? 3.2 : 1.8; g.setLineDash(on ? [] : [6, 4]); g.stroke();
      });
      g.restore();
      /* moyennes mesurées sur l'étagère */
      for (j = 0; j < FB.NL; j++){
        var fe = fbF(stat, j, mu, kt); if (!(fe < 2.5) || avg[j] > YM) continue;
        n9fball(g, X(j), Y(avg[j]), 5.5, col); g.strokeStyle = "#13233a"; g.lineWidth = 1; g.beginPath(); g.arc(X(j), Y(avg[j]), 5.5, 0, TAU); g.stroke();
      }
      /* légende */
      var lg = [["fd", "Fermi-Dirac"], ["be", "Bose-Einstein"], ["mb", "Maxwell-Boltzmann"]];
      if (phone){
        var lx = 8, ly = FH - 12, fsz = n9fz(f, 10);
        lg.forEach(function(it){
          g.fillStyle = FB_COL[it[0]]; g.fillRect(lx, ly - 1.5, 12, 3.5);
          n9T(S, f, it[1], lx + 15, ly, {size:fsz, color:it[0] === "be" ? "#c06a00" : n9shade(FB_COL[it[0]], -0.25), align:"left", weight:it[0] === stat ? 800 : 600});
          g.save(); g.font = "800 " + fsz + "px Mulish, system-ui, sans-serif"; lx += g.measureText(it[1]).width + 24; g.restore();
        });
      } else {
        lg.forEach(function(it, q){
          var yq = T + 14 + q * 24, xq = FW - R + 14;
          g.strokeStyle = FB_COL[it[0]]; g.lineWidth = it[0] === stat ? 3.2 : 1.8; g.setLineDash(it[0] === stat ? [] : [6, 4]); g.beginPath(); g.moveTo(xq, yq); g.lineTo(xq + 20, yq); g.stroke(); g.setLineDash([]);
          n9T(S, f, it[1], xq + 26, yq, {size:n9fz(f, 11), color:it[0] === "be" ? "#c06a00" : n9shade(FB_COL[it[0]], -0.25), align:"left", weight:it[0] === stat ? 800 : 600});
        });
        var yq2 = T + 14 + 3 * 24; n9fball(g, FW - R + 24, yq2, 5.5, col);
        n9T(S, f, "billes (moyenne)", FW - R + 40, yq2, {size:n9fz(f, 11), color:"#13233a", align:"left", weight:600});
        n9T(S, f, "pointillés : niveaux", FW - R + 14, yq2 + 22, {size:n9fz(f, 10), color:"#7b8694", align:"left", weight:600});
      }

      /* ---- afficheurs ---- */
      var f0 = fbF(stat, 0, mu, kt), NN = 0; for (j = 0; j < FB.NL; j++) NN += FB.G * fbF(stat, j, mu, kt);
      var nb = 0; for (j = 0; j < FB.NL; j++) for (var s2 = 0; s2 < FB.G; s2++) nb += occ[j][s2];
      ro.set(0, n9N(kt, 2) + " meV");
      ro.set(1, f0 >= 1000 ? n9sci(f0, 2, true) : n9N(f0, 2));
      ro.set(2, NN >= 1000 ? n9sci(NN, 2, true) : n9N(NN, 1));
      ro.set(3, String(nb));
      var msg = stat === "fd" ? "Fermions : au plus une bille par case (principe de Pauli). Les cases sous μ sont presque toutes pleines, celles au-dessus presque vides ; la marche s'adoucit sur quelques k<sub>B</sub>T." :
        stat === "be" ? "Bosons : chaque bille déjà présente favorise l'arrivée de la suivante (facteur 1 + n), sans aucune force. μ doit rester sous le niveau le plus bas ; quand il s'en approche, le niveau 0 se remplit en masse." :
        "Particules classiques : f = exp[−(ε − μ)/k<sub>B</sub>T], sans limite par case et sans attraction entre billes.";
      var far = (5 - mu) / kt;
      msg += far > 3 ? " Au niveau 5, ε − μ = " + n9N(far, 1) + " k<sub>B</sub>T : les trois lois y donnent presque la même valeur." : " Monte la température ou baisse μ : là où ε − μ ≫ k<sub>B</sub>T, les trois lois se confondent.";
      nt.set(msg, "ok");
    });
  }
});
/* =====================================================================
   3. Condensat de Bose-Einstein : refroidir un nuage de rubidium 87 (pq16)
   ===================================================================== */
/* Piège harmonique isotrope de pulsation ω, gaz sans interactions :
   Tc = (ħω/k_B) (N/ζ(3))^(1/3) ; sous Tc : N₀/N = 1 − (T/Tc)³.
   Évaporation (modèle) : N = N_i (T/T_i)^(1/2), N_i = 4·10⁶ atomes à T_i = 2 µK
   (chaque fois que T est divisée par 4, la moitié des atomes est partie). */
var BEC = {m:86.909180527 * UMA, Ni:4e6, Ti:2000, Z3:1.2020569031595942, eta:6, NA:320};
var HBAR_ = HP / TAU;
function becA(fHz){ return HBAR_ * TAU * fHz / KB * 1e9; }                 /* ħω/k_B en nK */
function becN(T){ return BEC.Ni * Math.sqrt(T / BEC.Ti); }
function becTc(N, fHz){ return becA(fHz) * Math.pow(N / BEC.Z3, 1 / 3); }
/* température où la trajectoire d'évaporation croise Tc : T^(5/6) = a (N_i/ζ(3))^(1/3) T_i^(−1/6) */
function becTcStar(fHz){ return Math.pow(becA(fHz) * Math.pow(BEC.Ni / BEC.Z3, 1 / 3) * Math.pow(BEC.Ti, -1 / 6), 1.2); }
function becFrac(T, fHz){ var tc = becTc(becN(T), fHz); return T < tc ? 1 - Math.pow(T / tc, 3) : 0; }
function becSig(T){ return Math.sqrt(KB * T * 1e-9 / BEC.m); }               /* m/s */
function becSig0(fHz){ return Math.sqrt(HBAR_ * TAU * fHz / (2 * BEC.m)); }   /* m/s, état fondamental */
/* fonction d'erreur (Abramowitz-Stegun 7.1.26) */
function becErf(x){ var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x);
  var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
function becCell(a, b, s){ return 0.5 * (becErf(b / (s * Math.SQRT2)) - becErf(a / (s * Math.SQRT2))); }
function becRand(){ var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
/* palette « image d'absorption » : bleu nuit → cyan → jaune → rouge → blanc */
function becCol(t){
  var S = [[0, [20, 30, 90]], [0.25, [30, 120, 220]], [0.5, [60, 220, 200]], [0.7, [250, 225, 60]], [0.86, [240, 80, 40]], [1, [255, 245, 235]]];
  t = Math.max(0, Math.min(1, t));
  for (var i = 1; i < S.length; i++) if (t <= S[i][0]){ var a = S[i - 1], b = S[i], u = (t - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * u, a[1][1] + (b[1][1] - a[1][1]) * u, a[1][2] + (b[1][2] - a[1][2]) * u]; }
  return S[S.length - 1][1];
}

/* <v8 pq-condensat-bose-einstein> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le piège à atomes en coupe, que l'on tourne ; en dessous, le relief des vitesses (bosse, puis pic) et la part d'atomes dans le même état */
var Q = D.Q, H = 620, CB1 = "#1a5fa8", CO = "#c85a00", TAU2 = 6.283185307;
SFA.sim({
  id:"pq-condensat-bose-einstein", ch:"pq16", tag:"Condensat de Bose-Einstein",
  titre:"Refroidir des atomes jusqu'au condensat de Bose-Einstein",
  resume:"Un nuage de rubidium 87 piégé se refroidit par évaporation ; sous la température critique, un pic étroit jaillit au centre de la distribution des vitesses.",
  but:"Regarde le nuage se refroidir : on chasse les atomes les plus rapides. En dessous, le relief des vitesses : sous la température critique, un pic jaillit au centre. Glisse le point orange du graphe pour régler la température, et glisse la maquette pour la tourner.",
  aRetenir:"Sous la température critique, une fraction N₀/N = 1 − (T/Tc)³ des bosons occupe le même état, le plus bas : c'est le pic étroit des vitesses.",
  piege:"Le condensat n'est pas un solide ni un liquide : c'est un gaz très dilué dont une partie des atomes partage un seul état quantique.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, G = {}, mem = {}, prise = false, orb = Q.orbite(c), Tn = 1500, cyc = null, NA = 320, nS = NA, esc = [];
    var TS = k.slider("Température du nuage T", 10, 4000, 10, 1500, "nK", function(){ demo.stop(); cyc = null; Tn = +TS.value; }), fS = k.seg("Fréquence du piège ω/2π", [["50", "50 Hz"], ["100", "100 Hz"], ["200", "200 Hz"]], "100", function(){ demo.stop(); esc = []; });
    k.button("Évaporer (cycle automatique)", function(){ demo.stop(); cyc = 0; }, true);
    var demo = D.demo(k, function(){ fS.set("100"); cyc = null; esc = []; orb.remet(); drive(0); nS = NA; }), ro = k.readouts(["Atomes restants N", "Température critique T<sub>c</sub>", "Fraction condensée N₀/N", "Agitation thermique √(k<sub>B</sub>T/m)"]), nt = D.note(k);
    function fq(){ return +fS.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ Tn = va(t, [[0, 1500], [3.2, 1340], [7.4, 700], [11.8, 700], [12.5, 450], [17.1, 450], [17.6, 200]]); TS.set(Math.round(Tn / 10) * 10); }
    var TI = [[0, "Que font des atomes ultra-froids ?"],
      [3.2, "On chasse les plus rapides", ["le nuage qui reste se refroidit"]],
      [7.4, [["Vitesses : "], ["une large bosse", CB1]], ["chaque atome a sa propre vitesse"]],
      [12.5, [["À 450 nK : "], ["un pic jaillit", CO]], ["48 % des atomes prennent le même état"]],
      [17.6, [["À 200 nK : "], ["93 % ensemble", CO]], ["dans l'état le plus lent du piège"]],
      [21.8, [["Ils partagent "], ["un seul état", CO]], ["c'est un condensat de Bose-Einstein"]]];
    /* atomes : tirage gaussien fixe, rangés du moins au plus énergique (les derniers partent) */
    var AT = (function(){ var s = 1234, L = [], i; function u(){ s = (s * 16807) % 2147483647; return s / 2147483647; } function g(){ return Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(TAU2 * u()); } for (i = 0; i < NA; i++){ var a = [g(), g(), g()], b = [g(), g(), g()]; L.push({a:a, b:b, e:a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + b[0] * b[0] + b[1] * b[1] + b[2] * b[2], p:u() * TAU2}); } return L.sort(function(p, q){ return p.e - q.e; }); })();
    var SP = {}; function spr(col){ if (SP[col]) return SP[col]; var v = document.createElement("canvas"), x; v.width = v.height = 48; x = v.getContext("2d"); x._raw = true; var g = x.createRadialGradient(17, 15, 2, 24, 24, 23); g.addColorStop(0, D.shade(col, 0.82)); g.addColorStop(0.45, D.shade(col, 0.15)); g.addColorStop(1, D.shade(col, -0.30)); x.fillStyle = g; x.beginPath(); x.arc(24, 24, 23, 0, TAU2); x.fill(); return (SP[col] = v); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 18 && p.y < A.B + 24; if (orb.geste(type, p, h || p.y > 426)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 426 ? "grab" : "default"; return; } if (type === "down" && h) prise = true;
      if (prise && type !== "up"){ demo.stop(); cyc = null; Tn = D.clamp(Math.round(A.ix(p.x) / 10) * 10, 10, 4000); TS.set(Tn); } if (type === "up") prise = false; });
    /* ---- bobine : tore de cuivre ; moitié arrière (av = 0) ou avant (av = 1) selon la vue ---- */
    function bobine(x, Y, z, R, av, coupe){ var i, n = 72, P = [], run = [], L = []; for (i = 0; i <= n * 2; i++){ var t = i / n * TAU2, f = Y.prof(Math.cos(t), Math.sin(t)) > 0; if (f === !!av){ run.push([R * Math.cos(t), R * Math.sin(t)]); } else if (run.length){ L.push(run); run = []; } } if (!L.length) return; P = L.length > 1 ? L[1] : L[0]; var w = 0.15 * Y.S, px = P.map(function(p){ return Y.I(p[0], p[1], z); }), n2 = Y.n; x.save(); x.lineCap = "butt"; x.lineJoin = "round"; function tr(dy, lw, col){ x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); px.forEach(function(p, j){ x[j ? "lineTo" : "moveTo"](p[0], p[1] + dy); }); x.stroke(); }
      tr(0, w, n2 ? "#7a431a" : "#9c5622"); tr(-w * 0.07, w * 0.72, n2 ? "#b36a30" : "#d07f3e"); tr(-w * 0.20, w * 0.26, n2 ? "#dc9a5e" : "#f3b57c"); x.strokeStyle = n2 ? "rgba(60,28,8,.55)" : "rgba(110,54,16,.45)"; x.lineWidth = 1.1; x.beginPath(); for (i = 1; i < px.length - 1; i++){ var dx = px[i + 1][0] - px[i - 1][0], dy = px[i + 1][1] - px[i - 1][1], l = Math.hypot(dx, dy) || 1; x.moveTo(px[i][0] - dy / l * w * 0.48, px[i][1] + dx / l * w * 0.48); x.lineTo(px[i][0] + dy / l * w * 0.48, px[i][1] - dx / l * w * 0.48); } x.stroke();
      if (coupe) [px[0], px[px.length - 1]].forEach(function(p){ D.disc(x, p[0], p[1], w * 0.52, n2 ? "#7a431a" : "#9c5622"); D.disc(x, p[0], p[1], w * 0.42, n2 ? "#c47a3c" : "#e79a58"); for (i = 0; i < 6; i++) D.disc(x, p[0] + Math.cos(i * TAU2 / 6) * w * 0.25, p[1] + Math.sin(i * TAU2 / 6) * w * 0.25, w * 0.085, n2 ? "#7a431a" : "#9c5622"); D.disc(x, p[0], p[1], w * 0.085, n2 ? "#7a431a" : "#9c5622"); }); x.restore(); }
    var CE = 0.42, C0 = 0.24, CC = 0.66, C1 = 1.08;
    function bord(x, Y, P, col, lw){ x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = "round"; x.beginPath(); P.forEach(function(p, i){ var q = Y.I(p[0], p[1], p[2]); x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.stroke(); x.restore(); }
    function decor(x, Y){ var n = Y.n, i, j; Y.socle(x, -1.08, 1.08, -0.74, 0.74, {sol:n ? "#8fa0b8" : "#dbe2ea", ep:0.11}); for (i = 0; i < 12; i++) for (j = 0; j < 8; j++) Y.disque(x, -0.99 + i * 0.18, -0.63 + j * 0.18, 0, 0.016, n ? "#1b2c47" : "#9aa8ba");
      Y.ombre(x, 0, 0, 0.62, 0.20); var st = n ? "#5d708e" : "#aab7c8";
      /* pompe à vide et son tube */
      Y.ombre(x, -0.88, 0, 0.2, 0.2); Y.boite(x, -1.03, -0.19, 0, 0.27, 0.38, 0.88, n ? "#4a6186" : "#7f9cc2"); for (i = 0; i < 5; i++) Y.poly(x, [[-0.99, 0.19, 0.12 + i * 0.07], [-0.80, 0.19, 0.12 + i * 0.07], [-0.80, 0.19, 0.155 + i * 0.07], [-0.99, 0.19, 0.155 + i * 0.07]], n ? "#22344f" : "#4d6b92");
      bobine(x, Y, 0.10, 0.63, 0, 0); [[-0.60, -0.22], [-0.20, -0.60]].forEach(function(p){ Y.tige(x, [p[0], p[1], 0.14], [p[0], p[1], 1.12], 0.045, st); }); bobine(x, Y, 1.16, 0.63, 0, 1);
      Y.tige(x, [-0.77, 0, CC], [-0.43, 0, CC], 0.20, st); Y.tige(x, [-0.75, 0, CC], [-0.73, 0, CC], 0.30, n ? "#7186a5" : "#c3cedb");
      Y.cyl(x, 0, 0, 0, 0.17, C0, st);
      /* cellule : fond sombre, pour voir les atomes */
      var f = n ? ["#0c1626", "#101d33", "#0e1a2e"] : ["#16263f", "#1d3252", "#1a2d4a"], e = CE; Y.poly(x, [[-e, -e, C0], [e, -e, C0], [e, e, C0], [-e, e, C0]], f[0]); Y.poly(x, [[-e, -e, C0], [e, -e, C0], [e, -e, C1], [-e, -e, C1]], f[1]); Y.poly(x, [[-e, -e, C0], [-e, e, C0], [-e, e, C1], [-e, -e, C1]], f[2]); Y.plan(x, [-e, 0, CC], [0, 1, 0], [0, 0, 1], function(y){ y.fillStyle = "#06101f"; y.beginPath(); y.arc(0, 0, 0.10, 0, TAU2); y.fill(); });
      bord(x, Y, [[-e, e, C1], [-e, -e, C1], [e, -e, C1]], "rgba(220,236,255,.9)", 2); bord(x, Y, [[-e, -e, C0], [-e, -e, C1]], "rgba(190,215,245,.45)", 1.4); }
    function devant(x, Y){ var n = Y.n, e = CE, st = n ? "#5d708e" : "#aab7c8", bl = "rgba(225,240,255,.95)"; Y.poly(x, [[-e, e, C0], [e, e, C0], [e, e, C1], [-e, e, C1]], "#bfe0ff", 0.07); Y.poly(x, [[e, -e, C0], [e, e, C0], [e, e, C1], [e, -e, C1]], "#bfe0ff", 0.05); Y.poly(x, [[-e, -e, C1], [e, -e, C1], [e, e, C1], [-e, e, C1]], "#e6f3ff", 0.07);
      Y.plan(x, [-e, e, C0], [2 * e, 0, 0], [0, 0, C1 - C0], function(y){ y.fillStyle = "rgba(255,255,255,.10)"; y.beginPath(); y.moveTo(0.08, 0); y.lineTo(0.22, 0); y.lineTo(0.42, 1); y.lineTo(0.28, 1); y.fill(); });
      bord(x, Y, [[-e, e, C1], [-e, -e, C1], [e, -e, C1]], bl, 2); bord(x, Y, [[-e, e, C1], [-e, e, C0], [e, e, C0], [e, -e, C0], [e, -e, C1]], bl, 2); bord(x, Y, [[-e, e, C1], [e, e, C1], [e, -e, C1]], "rgba(225,240,255,.30)", 1.4); bord(x, Y, [[e, e, C0], [e, e, C1]], "rgba(225,240,255,.30)", 1.4); bobine(x, Y, 0.10, 0.63, 1, 0);
      Y.ombre(x, 0.93, 0, 0.12, 0.2); Y.tige(x, [0.93, 0, 0], [0.93, 0, 0.54], 0.06, st); Y.tige(x, [0.74, 0, CC], [0.83, 0, CC], 0.17, n ? "#1b2c47" : "#33455f"); Y.boite(x, 0.81, -0.12, 0.54, 0.24, 0.24, 0.24, n ? "#3a4f70" : "#4a5f7d"); }
    /* ---- relief des vitesses : densité n(vx, vy), hauteur en racine du nombre d'atomes ; facettes colorées selon la hauteur (bleu : bosse, orange : pic) ---- */
    var MR = {};
    function relief(x, Z, N, fr, T, fz, ts, dk){ var Mm = 49, Lv = 3.6 * becSig(ts), sT = becSig(T), sC = becSig0(fz), h = Lv / (Mm - 1), A = [], B = [], F = [], P = [], i, j, ref = becN(ts) * Math.pow(becCell(-h, h, becSig(ts)), 2); for (i = 0; i < Mm; i++){ var v = -Lv + i * 2 * h; A.push(becCell(v - h, v + h, sT)); B.push(becCell(v - h, v + h, sC)); } var a2 = A[(Mm - 1) / 2], b2 = B[(Mm - 1) / 2], pk = N * (1 - fr) * a2 * a2 + N * fr * b2 * b2, hs = Math.max(pk, 2 * ref), oc = fr > 0 ? Math.sqrt(N * (1 - fr) * a2 * a2 / hs) + 0.05 : 9, U = function(i){ return -1 + 2 * i / (Mm - 1); };
      Z.poly(x, [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], dk ? "#1f3454" : "#dce8f6"); [-0.5, 0, 0.5].forEach(function(g){ bord(x, Z, [[g, -1, 0], [g, 1, 0]], dk ? "rgba(150,180,225,.25)" : "rgba(60,100,160,.20)", 1); bord(x, Z, [[-1, g, 0], [1, g, 0]], dk ? "rgba(150,180,225,.25)" : "rgba(60,100,160,.20)", 1); });
      for (i = 0; i < Mm; i++){ F.push([]); P.push([]); for (j = 0; j < Mm; j++){ var d = Math.sqrt((N * (1 - fr) * A[i] * A[j] + N * fr * B[i] * B[j]) / hs); F[i].push(d); P[i].push(Z.I(U(i), U(j), d * 1.12)); } }
      function teinte(d, o){ var c = d > oc ? (dk ? D.mix("#f2993a", "#ffe08a", (d - oc) / (1 - oc)) : D.mix("#ea7a14", "#ffc048", (d - oc) / (1 - oc))) : (dk ? D.mix("#27436d", "#8fc0ff", d / 0.72) : D.mix("#d3e3f6", "#1c5cb0", d / 0.72)); return D.shade(c, D.clamp(o, -0.30, 0.34)); }
      for (i = 0; i < Mm - 1; i++) for (j = 0; j < Mm - 1; j++){ var d0 = F[i][j], d1 = F[i + 1][j], d2 = F[i + 1][j + 1], d3 = F[i][j + 1], m = Math.max(d0, d1, d2, d3); if (m < 0.03) continue; var p0 = P[i][j], p1 = P[i + 1][j], p2 = P[i + 1][j + 1], p3 = P[i][j + 1]; x.fillStyle = x.strokeStyle = teinte(m, ((d0 + d1) - (d2 + d3)) * -1.6 + ((d0 + d3) - (d1 + d2)) * 0.9); x.lineWidth = 0.7; x.beginPath(); x.moveTo(p0[0], p0[1]); x.lineTo(p1[0], p1[1]); x.lineTo(p2[0], p2[1]); x.lineTo(p3[0], p3[1]); x.closePath(); x.fill(); x.stroke(); if (m < oc && (i % 4 === 0 || j % 4 === 0)){ x.strokeStyle = "rgba(255,255,255," + (dk ? 0.22 : 0.50) + ")"; x.lineWidth = 0.9; x.beginPath(); if (j % 4 === 0){ x.moveTo(p0[0], p0[1]); x.lineTo(p1[0], p1[1]); } if (i % 4 === 0){ x.moveTo(p0[0], p0[1]); x.lineTo(p3[0], p3[1]); } x.stroke(); } }
      /* tranches avant, quand la bosse déborde de la fenêtre */
      if (F[Mm - 1][(Mm - 1) / 2] > 0.03) [0, 1].forEach(function(s){ x.beginPath(); for (i = 0; i < Mm; i++){ var p = s ? P[Mm - 1][i] : P[i][Mm - 1]; x[i ? "lineTo" : "moveTo"](p[0], p[1]); } var e1 = Z.I(1, 1, 0), e0 = s ? Z.I(1, -1, 0) : Z.I(-1, 1, 0); x.lineTo(e1[0], e1[1]); x.lineTo(e0[0], e0[1]); x.closePath(); x.fillStyle = dk ? (s ? "#2a4a78" : "#31568a") : (s ? "#8fb6e4" : "#a9c8ec"); x.fill(); }); }
    function render(){ var x = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(x), fz = fq(), T = Tn, N = becN(T), tc = becTc(N, fz), fr = becFrac(T, fz), ts = becTcStar(fz), i, pc = fr > 0.995 ? "> 99 %" : D.fx(fr * 100, 0) + " %";
      Q.fond(x, c.W, c.H); if (on) Q.head(x, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(x, W, [["À " + D.fx(T, 0) + " nK : "], fr > 0 ? [pc + " ensemble", CO] : ["une large bosse", CB1]], fr > 0 ? ["dans le même état, sous " + D.fx(tc, 0) + " nK (température critique)", "dans le même état"] : ["il faut descendre sous " + D.fx(ts, 0) + " nK, la température critique", "condensat seulement sous " + D.fx(ts, 0) + " nK"]);
      var SS = Math.min((W - 14) / 3.18, 125), Y = Q.cadre(SS, W * 0.5, mob ? 285 : 294, dk, orb, [[-1.08, -0.74, -0.12], [1.08, -0.74, -0.12], [1.08, 0.74, -0.12], [-1.08, 0.74, -0.12], [-0.6, -0.6, 1.2], [0.6, -0.6, 1.2], [-0.6, 0.6, 1.2], [-1.03, -0.19, 0.88]], W, 84, 426), e = Y.S / 125;
      Q.scene(x, function(){ Q.calque(mem, x, W, H, "d", function(y){ decor(y, Y); });
        /* nuage : chaque atome oscille dans le piège ; le condensat se rassemble au centre */
        var sx = 0.145 * Math.sqrt(T / (2.6 * ts)), s0 = 0.014, nC = Math.round(nS * fr), L = [], o = Y.I(0, 0, CC); for (i = 0; i < nS; i++){ var a = AT[i], co = i < nC, s = co ? s0 : sx, c1 = Math.cos(T0 * 1.7 + a.p), c2 = Math.sin(T0 * 1.7 + a.p), X = s * (a.a[0] * c1 + a.b[0] * c2), Z1 = s * (a.a[1] * c1 + a.b[1] * c2), K = s * (a.a[2] * c1 + a.b[2] * c2), r = Math.hypot(X, Z1, K); if (r > 0.38){ X *= 0.38 / r; Z1 *= 0.38 / r; K *= 0.38 / r; } L.push([X, Z1, K, co]); }
        if (fr > 0){ var gr = (16 + 34 * fr) * e; x.fillStyle = D.rad(x, o[0], o[1], 0, gr, [[0, "rgba(255,214,120," + (0.35 + 0.6 * fr).toFixed(2) + ")"], [0.4, "rgba(255,160,60," + (0.18 + 0.32 * fr).toFixed(2) + ")"], [1, "rgba(255,150,50,0)"]]); x.beginPath(); x.arc(o[0], o[1], gr, 0, TAU2); x.fill(); }
        L.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }); L.forEach(function(q){ var p = Y.I(q[0], q[1], CC + q[2]), R = (q[3] ? 2.6 : 3.7) * e; x.drawImage(spr(q[3] ? "#ffb347" : "#5ea3f5"), p[0] - R, p[1] - R, 2 * R, 2 * R); });
        if (fr > 0){ var g2 = (4 + 9 * Math.sqrt(fr)) * e; x.fillStyle = D.rad(x, o[0], o[1], 0, g2, [[0, "rgba(255,255,255,1)"], [0.5, "rgba(255,238,190,.95)"], [1, "rgba(255,190,90,0)"]]); x.beginPath(); x.arc(o[0], o[1], g2, 0, TAU2); x.fill(); }
        /* atomes chassés */
        esc.forEach(function(q){ var l = Math.hypot(q.d[0], q.d[1], q.d[2]) || 1, r = 0.30 + q.t * 0.58, p = Y.I(q.d[0] / l * r, q.d[1] / l * r, CC + q.d[2] / l * r), p0 = Y.I(q.d[0] / l * (r - 0.11), q.d[1] / l * (r - 0.11), CC + q.d[2] / l * (r - 0.11)); x.save(); x.globalAlpha = Math.max(0, 1 - q.t / 1.1); D.line(x, [p0, p], "#ff6a4a", 2.2); D.disc(x, p[0], p[1], 3.6 * e, "#e8442c"); x.restore(); });
        devant(x, Y); });
      var fs = mob ? 14 : 15.5, pa = Y.I(0.05, -0.05, CC + 0.10); Q.tag(x, W - (mob ? 74 : 84), mob ? 112 : 108, [["T = " + D.fx(T, 0) + " nK", CB1, fs + 1], fr > 0 ? [pc + " ensemble", CO, fs - 1] : [D.nz(N / 1e6, 1) + " million" + (N >= 2e6 ? "s" : "") + " d'atomes", "#10305c", mob ? 13 : fs - 2]], pa[0] + 9, pa[1], W); var pb = Y.I(-0.28, 0.56, 0.12); Q.tag(x, mob ? 62 : 74, 408, [["bobine du piège", CO, mob ? 13 : 14]], pb[0], pb[1], W); if (!SFA.studio) orb.conseil(x, W - 92, 412, T0);
      /* ---- carte ---- */
      var y0 = 432, hc = H - y0 - 10, w0 = W - 20; Q.carte(x, 10, y0, w0, hc); var rw = mob ? w0 * 0.53 : w0 * 0.55, S2 = Math.min((rw - 14) / 3.5, 61); D.T(x, mob ? "vitesses" : "vitesses des atomes", 24, y0 + 17, {s:14, w:800, a:"left"});
      var ob = {a:orb.a, e:orb.e * 0.25}; Q.scene(x, function(){ Q.calque(MR, x, W, H, T.toFixed(0) + "/" + fz, function(y){ relief(y, Q.vue(S2, 10 + rw / 2 + 2, H - 20 - S2 * 1.04, dk, ob), N, fr, T, fz, ts, dk); }, ob); }); if (fr > 0.03) D.T(x, "pic", 10 + rw / 2 + 2 + 20, H - 20 - S2 * 2.0, {s:14.5, w:800, c:CO, a:"left"}); else D.T(x, "bosse", 10 + rw / 2 + 2, H - 20 - S2 * 1.04 - S2 * 1.02, {s:14.5, w:800, c:CB1});
      var x0 = 10 + rw + 44, x1 = W - 26, mxT = 1.5 * ts, pas = mxT > 1500 ? 1000 : mxT > 600 ? 400 : 200, xt = []; for (i = 0; i <= mxT; i += pas) xt.push([i, i < mxT * 0.9 && (T < mxT * 1.0 ? Math.abs(i - T) > mxT * 0.10 || fr > 0.25 : i < mxT * 0.85) ? D.fx(i, 0) : null]); D.T(x, mob ? "même état (%)" : "atomes dans le même état (%)", mob ? 10 + rw + 8 : W - 24, y0 + 17, {s:mob ? 13 : 14, w:800, a:mob ? "left" : "right"});
      var px0 = (x1 - x0) * T / mxT; var A = G.A = D.plot(x, {L:x0, R:x1, T:y0 + 40, B:H - 50, x0:0, x1:mxT, y0:0, y1:100, xt:xt, yt:[[0, "0"], [50, "50"], [100, px0 < 12 ? null : "100"]]}); D.T(x, "T (nK)", x1 + 6, A.B + 25, {s:13, w:700, a:"right", c:D.MUT}); var C = []; for (i = 0; i <= 90; i++){ var q = Math.max(1, mxT * i / 90); C.push([A.X(q), A.Y(100 * becFrac(q, fz))]); } D.line(x, C, CB1, 2.8); D.line(x, [[A.X(ts), A.T], [A.X(ts), A.B]], D.RED, 1.5, [4, 4]); if (!on || t > 12.5) D.T(x, D.fx(ts, 0) + " nK", A.X(ts), A.T - 8, {s:13, w:800, c:D.RED});
      var hx = T > mxT, px = hx ? x1 : A.X(T), py = A.Y(100 * fr); if (!on) D.appel(x, px, py, 9, "#e08a1e", T0); if (hx) D.arrow(x, x1 - 20, py - 15, x1 + 6, py - 15, CO, 2.6, 9); D.dot(x, px, py, CO, 6.5); V.end();
      ro.set(0, sci(N)); ro.set(1, D.fx(tc, 0) + " nK"); ro.set(2, fr > 0.999 ? "> 99,9 %" : D.nz(fr * 100, 1) + " %"); ro.set(3, D.fx(becSig(T) * 1e3, 2) + " mm/s");
      nt(fr > 0 ? "N₀/N = 1 − (T/Tc)³ avec Tc = " + D.fx(tc, 0) + " nK pour les atomes restants. Dans le pic, la vitesse se disperse de " + D.fx(becSig0(fz) * 1e3, 2) + " mm/s seulement (état le plus bas du piège)." : "Chaque atome a sa vitesse : la bosse a une largeur de " + D.fx(becSig(T) * 1e3, 1) + " mm/s. Un signal radio chasse les plus rapides : c'est l'évaporation. Modèle : gaz sans interactions, la moitié des atomes part quand T est divisée par 4 ; relief en racine carrée.", ""); }
    function sci(v){ var e = Math.floor(Math.log10(v)); return D.fx(v / Math.pow(10, e), 2) + "·10" + ({5:"⁵", 6:"⁶"})[e]; }
    function atomes(dt){ var v = D.clamp(Math.round(NA * becN(Tn) / becN(2.6 * becTcStar(fq()))), 30, NA), i; while (nS > v){ nS--; var a = AT[nS], c1 = Math.cos(T0 * 1.7 + a.p), c2 = Math.sin(T0 * 1.7 + a.p); if (esc.length < 40) esc.push({t:0, d:[a.a[0] * c1 + a.b[0] * c2, a.a[1] * c1 + a.b[1] * c2, a.a[2] * c1 + a.b[2] * c2]}); } if (v > nS) nS = v; for (i = esc.length - 1; i >= 0; i--){ esc[i].t += dt; if (esc[i].t > 1.1) esc.splice(i, 1); } }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; esc = []; } drive(demo.t); } else if (cyc != null){ cyc += dt; var ts = becTcStar(fq()); Tn = Math.max(0.12 * ts, 2.6 * ts * Math.exp(-cyc / 4.2)); TS.set(Math.round(Tn / 10) * 10); if (Tn <= 0.1201 * ts){ cyc = null; Tn = +TS.value; } } atomes(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 pq-condensat-bose-einstein> */
})();
