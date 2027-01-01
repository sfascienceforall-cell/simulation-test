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
/* Biostatistique BA1 · chapitre 1 : statistique descriptive
   Ce fichier est chargé d'office avant les autres chapitres : il porte aussi les aides communes SFA.st
   (lois de probabilité, générateur aléatoire, canevas adaptatif, glisser-déposer). */
(function(){
var S0 = window.SFA, P = S0.draw.palette, F = S0.fmt;

/* ================= aides partagées du cours ================= */
var ST = S0.st = S0.st || {};
ST.rng = function(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
ST.gauss = function(r){ var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
ST.phi = function(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
ST.Phi = function(x){ if (x < 0) return 1 - ST.Phi(-x); if (x > 8) return 1; var t = x, s = x, k = 1; for (var i = 0; i < 300; i++){ k += 2; t *= x * x / k; s += t; if (t < 1e-17 * s) break; } return 0.5 + s * Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
ST.invPhi = function(p){ var lo = -9, hi = 9; for (var i = 0; i < 60; i++){ var m = (lo + hi) / 2; if (ST.Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
ST.lgam = function(x){ var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
function betacf(a, b, x){ var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; var h = d;
  for (var m = 1; m <= 300; m++){ var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; }
ST.betai = function(a, b, x){ if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(ST.lgam(a + b) - ST.lgam(a) - ST.lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
ST.tcdf = function(t, df){ var x = df / (df + t * t), p = 0.5 * ST.betai(df / 2, 0.5, x); return t > 0 ? 1 - p : p; };
ST.tpdf = function(t, df){ return Math.exp(ST.lgam((df + 1) / 2) - ST.lgam(df / 2)) / Math.sqrt(df * Math.PI) * Math.pow(1 + t * t / df, -(df + 1) / 2); };
ST.tppf = function(p, df){ var lo = -200, hi = 200; for (var i = 0; i < 90; i++){ var m = (lo + hi) / 2; if (ST.tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
var LF = [0]; for (var li = 1; li <= 800; li++) LF.push(LF[li - 1] + Math.log(li));
ST.binom = function(n, p, k){ if (k < 0 || k > n) return 0; if (p <= 0) return k === 0 ? 1 : 0; if (p >= 1) return k === n ? 1 : 0; return Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p)); };
ST.pois = function(l, k){ return k < 0 ? 0 : Math.exp(-l + k * Math.log(l) - LF[k]); };
ST.mean = function(a){ var t = 0; a.forEach(function(x){ t += x; }); return t / a.length; };
ST.sd = function(a){ var m = ST.mean(a), t = 0; a.forEach(function(x){ t += (x - m) * (x - m); }); return Math.sqrt(t / (a.length - 1)); };
ST.med = function(a){ var n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
/* quartiles : médiane des deux moitiés (médiane exclue si n impair), sur un tableau trié */
ST.quart = function(s){ var n = s.length, h = n >> 1; return [ST.med(s.slice(0, h)), ST.med(s), ST.med(s.slice(n % 2 ? h + 1 : h))]; };
ST.asc = function(a){ return a.slice().sort(function(x, y){ return x - y; }); };
ST.pct = function(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; };
ST.clamp = function(v, a, b){ return Math.max(a, Math.min(b, v)); };
/* canevas dont la hauteur suit la largeur (ratio), bornée : pas de vide sous la simulation, lisible sur téléphone */
ST.canvas = function(k, hmin, ratio, hmax){
  var c = k.canvas(hmin);
  c.resize = function(){
    var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600), hh = Math.max(hmin, Math.min(hmax || 1e9, Math.round(w * ratio))), dpr = window.devicePixelRatio || 1;
    c.cv.width = Math.round(w * dpr); c.cv.height = Math.round(hh * dpr); c.cv.style.height = hh + "px";
    c.W = w; c.H = hh; c.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (k._draw) k._draw();
  };
  c.resize(); return c;
};
/* glisser-déposer : handles() → [{x, y, r?, id, dist?(p)}] ; move(id, pos) ; end() ; le plus proche dans le rayon (18 px au doigt) est saisi */
ST.drag = function(c, handles, move, end){
  var cur = null, cv = c.cv;
  function near(p){ var hs = handles(), best = null, bd = 1e9; hs.forEach(function(h){ var d = h.dist ? h.dist(p) : Math.hypot(h.x - p.x, h.y - p.y); if (d < Math.max(h.r || 0, 18) && d < bd){ bd = d; best = h; } }); return best; }
  c.pointer(function(type, p){
    if (type === "down"){ cur = near(p); if (cur){ cv.style.cursor = "grabbing"; move(cur.id, p, cur); } }
    else if (type === "drag"){ if (cur) move(cur.id, p, cur); }
    else if (type === "up"){ if (cur && end) end(cur.id); cur = null; cv.style.cursor = near(p) ? "grab" : "default"; }
    else { cv.style.cursor = near(p) ? "grab" : "default"; }
  });
};
/* pastille « glisse-moi » */
ST.hint = function(c, s, x, y, col){ SFA.draw.label(c, s, x, y, {color: col || P.mat, size: 11}); };
/* axe horizontal simple (valeurs, titre) */
function haxis(c, x0, x1, L, R, y, step, lab){
  var ctx = c.ctx; ctx.save(); ctx.strokeStyle = P.axis; ctx.fillStyle = "#6b7685"; ctx.lineWidth = 1.25; ctx.font = "600 11.5px Mulish, system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(c.W - R, y); ctx.stroke();
  for (var v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step){ var X = L + (v - x0) / (x1 - x0) * (c.W - L - R); ctx.beginPath(); ctx.moveTo(X, y); ctx.lineTo(X, y + 4); ctx.stroke(); ctx.fillText(F(v, 3), X, y + 7); }
  ctx.restore(); if (lab) SFA.draw.text(c, lab, c.W - R, y + 29, {size: 12, align: "right", color: "#3d4b5f"});
}
ST.haxis = haxis;
/* quantile de Student pour l'IC */
var TQ = [12.706,4.303,3.182,2.776,2.571,2.447,2.365,2.306,2.262,2.228,2.201,2.179,2.160,2.145,2.131,2.120,2.110,2.101,2.093,2.086,2.080,2.074,2.069,2.064,2.060,2.056,2.052,2.048,2.045,2.042];
function tq(df){ if (df <= 30) return TQ[df - 1]; var z = 1.959964, d = df; return z + (Math.pow(z, 3) + z) / (4 * d) + (5 * Math.pow(z, 5) + 16 * Math.pow(z, 3) + 3 * z) / (96 * d * d); }

var rng = ST.rng, gauss = ST.gauss, med = ST.med, quart = ST.quart, mean = ST.mean, sd = ST.sd, invPhi = ST.invPhi, asc = ST.asc;

/* aides de dessin des simulations refaites en vague 7 (28/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; servi aux chapitres 1 à 3 par SFA.st.LX */
var LX = ST.LX = (function(){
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

/* 1 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : la file d'attente (la médiane est au milieu) et la planche en équilibre (la moyenne est le pivot) ; un patient oublié attend 4 h */
var BASE = [10, 18, 25, 32, 38, 44, 50, 58, 70, 85], MX = 240, N = 10, OUB = 9;
var f1 = function(v){ return D.nz(v, 1); };
SFA.sim({
  id: "us-c01-aberrante", ch: "c01", tag: "Centre et dispersion",
  titre: "Une valeur extrême : qui bouge, qui résiste ?",
  resume: "Un patient oublié 4 h aux urgences : la planche bascule et la moyenne le suit, la médiane reste au milieu de la file.",
  but: "Dix temps d'attente aux urgences, en minutes. Attrape une masse à la souris ou au doigt et fais-la glisser sur la planche : la moyenne est le point d'équilibre, la médiane le milieu de la file. Clique un patient : il attend 30 min de plus.",
  aRetenir: "La médiane et l'écart interquartile (EIQ = Q3 − Q1) sont résistants à une valeur extrême ; la moyenne et l'écart-type ne le sont pas. Distribution asymétrique ou valeurs atypiques : médiane [Q1 ; Q3].",
  piege: "Moyenne et médiane proches ne prouvent pas que la distribution soit symétrique, mais un grand écart entre elles est un signal d'asymétrie. Et résistante ne veut pas dire immobile : si un patient passe de l'autre côté du milieu de la file, la médiane change un peu.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5;
    var ref = stats(BASE), st = {v: BASE.slice(), piv: ref.m, arr: [], rg: [], ec1: [], sous: 0, iq: 0, ec: 1, et: 1, bar: 1, bas: 0, med: 1, moved: {}, T: 0, wake: 7, drag: -1, hold: 0, sel: -1};
    for (var z0 = 0; z0 < N; z0++){ st.arr.push(1); st.rg.push(z0); }
    var sl = k.slider("Attente du dixième patient", 0, MX, 1, BASE[OUB], "min", function(v){ stop(); st.v[OUB] = v; st.moved[OUB] = v !== BASE[OUB]; st.sel = OUB; });
    k.button("Remettre les valeurs d'origine", function(){ stop(); st.v = BASE.slice(); st.moved = {}; st.sel = -1; sl.set(BASE[OUB]); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Moyenne", "Médiane", "Écart-type s", "Q1 – Q3"]), nt = D.note(k);
    function stats(a){ var d = ST.asc(a), q = ST.quart(d); return {d: d, m: ST.mean(d), q: q, s: ST.sd(d)}; }
    function stop(){ if (demo.on){ for (var i = 0; i < N; i++) st.arr[i] = 1; st.v = st.v.map(Math.round); st.moved[OUB] = st.v[OUB] !== BASE[OUB]; } demo.stop(); st.sous = 0; st.iq = 1; st.ec = 1; st.et = 1; st.bar = 1; st.bas = 0; st.med = 1; }
    function start(){ st.v = BASE.slice(); st.moved = {}; st.sel = -1; for (var i = 0; i < N; i++) st.rg[i] = i; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i, w = BASE[OUB] + (MX - BASE[OUB]) * D.ease(D.u(t, 5.6, 8.2)), nm = (BASE.reduce(function(a, b){ return a + b; }, 0) - BASE[OUB] + MX) / N;
      for (i = 0; i < N; i++) st.arr[i] = D.u(t, 0.12 + i * 0.16, 0.6 + i * 0.16);
      st.v[OUB] = w; st.moved[OUB] = t > 5.6; sl.set(Math.round(w)); st.piv = D.lerp(ref.m, nm, D.ease(D.u(t, 9, 10.7)));
      st.med = D.u(t, 2.1, 2.5); st.sous = Math.min(D.u(t, 14.6, 15), 1 - D.u(t, 18.2, 18.5)); st.iq = D.u(t, 19.7, 20.2); st.bas = 1 - D.ease(D.u(t, 1.7, 2.4)); st.ec = D.u(t, 2.2, 2.6); st.et = D.ease(D.u(t, 18.5, 19.7)); st.bar = D.u(t, 23.6, 24); }
    var fin4 = stats(BASE.slice(0, 9).concat([MX]));
    function titre(t){ return D.titre(t, [[0, "Et si un patient attend 4 h ?", ["la moyenne, la médiane : laquelle va bouger ?", "moyenne ou médiane : qui bouge ?"]],
        [2, "Moyenne 43, médiane 41 min", ["dix patients : la planche est en équilibre sur la moyenne", "la planche est en équilibre", "en équilibre sur la moyenne"]],
        [5.4, "Un patient est oublié", ["sa masse glisse, la planche penche de son côté", "sa masse glisse, la planche penche"]],
        [8.9, "Où est le nouvel équilibre ?", ["il faut déplacer le pivot vers le patient oublié", "il faut déplacer le pivot"]],
        [10.7, [["Moyenne : 43 → 58,5 min", D.RED]], ["médiane : 41 min, elle n'a pas bougé"], D.GREEN],
        [14.5, "8 sur 10 sous la moyenne", ["elle ne décrit plus un patient typique", "elle ne décrit plus un patient typique"]],
        [18.4, "Et l'écart-type ?", ["la barre « moyenne ± s » suit la valeur extrême", "la barre « moyenne ± s » s'étire"]],
        [19.7, [["Écart-type : " + D.fx(ref.s, 1) + " → " + D.fx(fin4.s, 1) + " min", D.RED]], ["Q1 et Q3 n'ont pas bougé : 25 et 58 min"], D.OTX],
        [23.4, "Valeur extrême : prends la médiane", ["et les quartiles : 41 min [25 ; 58]", "41 min [25 ; 58]"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), i, h = -1, g = -1, bd = 1e9;
      (G.ms || []).forEach(function(m, j){ var d = Math.hypot(p.x - m[0], p.y - m[1]); if (d < 20 && d < bd){ bd = d; h = j; } });
      (G.pat || []).forEach(function(m, j){ if (Math.abs(p.x - m[0]) < G.pas / 2 && p.y > G.qy[0] && p.y < G.qy[1]) g = j; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "ew-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h >= 0){ stop(); st.drag = h; st.sel = h; st.off = st.v[h] - G.ix(p.x); } else if (g >= 0){ stop(); st.sel = g; pose(g, Math.min(MX, st.v[g] + 30)); } }
      if (type === "drag" && st.drag >= 0) pose(st.drag, D.clamp(Math.round(G.ix(p.x) + st.off), 0, MX));
      if (type === "up") st.drag = -1; if (type !== "move") k.redraw(); });
    function pose(i, v){ st.v[i] = v; st.moved[i] = v !== BASE[i]; if (i === OUB) sl.set(v); }
    /* ---- dessin ---- */
    function siege(ctx, x, y, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x - r * 1.72, y - r * 0.2, r * 3.44, r * 3.5, r * 0.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + r * 3.3, dk ? [[0, "#2a3b57"], [1, "#1f2d45"]] : [[0, "#e3eaf3"], [1, "#cdd8e6"]]); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), s = stats(st.v), i, on = demo.on, t = demo.t, fin = Math.abs(st.piv - s.m) < 0.05, pv = fin ? s.m : st.piv, vu = 0;
      for (i = 0; i < N; i++) if (st.arr[i] >= 1) vu++;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var dm = s.m - ref.m, bg = st.v.some(function(v, j){ return v !== BASE[j]; }); D.head(ctx, W, [["Moyenne ", D.INK], [f1(s.m), D.RED], [" · médiane ", D.INK], [f1(s.q[1]), D.GREEN], [" min", D.INK]], !bg ? ["les dix valeurs : glisse une masse sur la planche", "glisse une masse sur la planche"] : fin ? ["par rapport au départ : moyenne " + sg(dm) + ", médiane " + sg(s.q[1] - ref.q[1]), "moyenne " + sg(dm) + ", médiane " + sg(s.q[1] - ref.q[1])] : ["la planche penche, le pivot cherche l'équilibre", "le pivot cherche l'équilibre"]); }
      /* ---- file d'attente : la médiane est au milieu ---- */
      var y0 = 90, hq = 170, pas = (W - 40) / N, r = Math.min(11.5, pas * 0.262), yp = y0 + 82, xs = function(q){ return 20 + (q + 0.5) * pas; }, yb = yp + r * 3.3 + 6; D.card(ctx, 10, y0, W - 20, hq); G.pas = pas; G.qy = [y0 + 40, yb]; G.pat = [];
      D.fit(ctx, ["10 patients, rangés par temps d'attente (min)", "10 patients, rangés par attente (min)"], 22, y0 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      if (st.iq > 0){ ctx.save(); ctx.globalAlpha = st.iq; D.raw(ctx, function(){ D.rr(ctx, xs(2) - pas / 2 + 1, y0 + 33, pas * 6 - 2, yb - y0 - 30, 8); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(224,138,30,.14)"; ctx.fill(); }); ctx.restore(); }
      D.raw(ctx, function(){ D.line(ctx, [[20, yb], [W - 20, yb]], dk ? "#3a4c6b" : "#b9c6d6", 2); }); for (i = 0; i < N; i++) siege(ctx, xs(i), yp, r);
      if (st.med > 0){ var xm = xs(4.5), ym = D.lerp(y0 + 34, yb + 8, D.ease(st.med)); D.line(ctx, [[xm, y0 + 34], [xm, ym]], D.GREEN, 3); ctx.save(); ctx.globalAlpha = st.med; D.fit(ctx, ["médiane = (" + nb(s.d[4]) + " + " + nb(s.d[5]) + ")/2 = " + f1(s.q[1]) + " min", "médiane = " + f1(s.q[1]) + " min"], xm, y0 + hq - 14, W * (st.iq > 0 ? 0.52 : 0.8), {s: 15, w: 800, c: D.GREEN}); ctx.restore(); }
      if (st.iq > 0){ ctx.save(); ctx.globalAlpha = st.iq; D.T(ctx, "Q1 = " + f1(s.q[0]), 22, y0 + hq - 14, {s: 13.5, w: 800, c: D.OTX, a: "left"}); D.T(ctx, "Q3 = " + f1(s.q[2]), W - 22, y0 + hq - 14, {s: 13.5, w: 800, c: D.OTX, a: "right"}); ctx.restore(); }
      for (i = 0; i < N; i++){ var a = st.arr[i], x = xs(st.rg[i]), e = D.ease(a), sousM = st.v[i] < s.m, col = st.moved[i] ? D.ORANGE : st.sous > 0 && sousM ? D.mix("#7186a3", D.RED, st.sous) : D.TONS[i % 4]; G.pat.push([x, yp + r]); if (a <= 0) continue;
        D.perso(ctx, D.lerp(W - 24, x, e), yp, r, col, {al: Math.min(1, a * 3)}); if (a >= 0.9 && !(st.moved[i] && st.ec1[i] > 0.12)) D.T(ctx, nb(st.v[i]), x, yp - r - 12, {s: mob ? 14 : 16, w: 800, c: st.moved[i] ? D.OTX : st.sous > 0.5 && sousM ? D.RED : D.INK}); }
      /* ---- planche en équilibre ---- */
      var yc = y0 + hq + 8, hc = 610 - yc, L = mob ? 36 : 46, R = W - 34, ec = (R - L) / MX, X = function(v){ return L + v * ec; }, PT = 24, yt = yc + 188 + 46 * st.bas, sol = yt + 50, px = X(st.piv), bras = Math.max(px - L, R - px) + 14, tq = 0; D.card(ctx, 10, yc, W - 20, hc);
      for (i = 0; i < N; i++) tq += D.ease(D.u(st.arr[i], 0.7, 1)) * (st.v[i] - st.piv) / N;
      var mxa = Math.min(0.115, Math.asin(Math.min(1, 41 / bras))), th = D.clamp(tq * 0.0072, -mxa, mxa), ct = Math.cos(th), sn = Math.sin(th); if (vu === N && fin && !on) th = 0;
      function P(v, h){ var dx = (v - st.piv) * ec; return [px + dx * ct + h * sn, yt + dx * sn - h * ct]; } G.ix = function(q){ return st.piv + (q - px) / ec; };
      D.fit(ctx, ["une masse par patient, posée sur son temps d'attente", "une masse par patient, sur sa valeur", "une masse par patient"], 22, yc + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      /* sol et pivot */
      D.raw(ctx, function(){ D.line(ctx, [[22, sol], [W - 22, sol]], dk ? "#3a4c6b" : "#b9c6d6", 2); });
      var bouge = Math.abs(st.piv - ref.m) > 0.4, x0 = X(ref.m); if (bouge){ ctx.save(); ctx.globalAlpha = 0.45; ctx.strokeStyle = D.RED; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0, yt + 3); ctx.lineTo(x0 - 19, sol - 1); ctx.lineTo(x0 + 19, sol - 1); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      D.raw(ctx, function(){ var cr = D.nt(ctx, D.RED); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(px, yt); ctx.lineTo(px - 20, sol); ctx.lineTo(px + 20, sol); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = D.lin(ctx, px - 20, 0, px + 20, 0, [[0, D.shade(cr, 0.25)], [0.5, cr], [1, D.shade(cr, -0.22)]]); ctx.fill(); ctx.restore(); });
      /* planche graduée : une règle de 0 à 240 min */
      ctx.save(); ctx.translate(px, yt); ctx.rotate(th); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, L - 16 - px, -PT, R - L + 32, PT, 5); ctx.fillStyle = D.lin(ctx, 0, -PT, 0, 0, dk ? [[0, "#43577a"], [1, "#2b3b58"]] : [[0, "#f7efe0"], [1, "#e2d2b4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b99f74"; ctx.lineWidth = 1; D.rr(ctx, L - 15.5 - px, -PT + 0.5, R - L + 31, PT - 1, 5); ctx.stroke();
          for (i = 0; i <= MX; i += 10) D.line(ctx, [[X(i) - px, -PT + 1], [X(i) - px, -PT + (i % 30 ? 4 : 7)]], dk ? "#a9b8d0" : "#7d6741", i % 30 ? 1 : 1.5);
          for (i = 0; i <= MX; i += mob ? 60 : 30) D.T(ctx, i, X(i) - px, -8.5, {s: 12.2, w: 700, c: dk ? "#dfe8f6" : "#4c3d22"}); });
      /* masses empilées */
      var ord = []; for (i = 0; i < N; i++) ord.push(i); ord.sort(function(a, b){ return st.v[a] - st.v[b] || a - b; }); var bw = mob ? 16 : 25, lv = [], niv = [], mxl = 0; ord.forEach(function(j){ var q = X(st.v[j]), l = 0; while (lv[l] !== undefined && q - lv[l] < bw + 0.6) l++; lv[l] = q; niv[j] = l; mxl = Math.max(mxl, l + 1); }); var bh = Math.min(mob ? 16 : 25, 96 / mxl); G.ms = [];
      var xmed = P(s.q[1], PT), ytop = yc + 50;
      ctx.restore();
      if (st.med > 0){ ctx.save(); ctx.globalAlpha = st.med; D.line(ctx, [[xmed[0], xmed[1]], [xmed[0], ytop]], D.GREEN, 2.6); ctx.restore(); }
      ctx.save(); ctx.translate(px, yt); ctx.rotate(th);
      ord.forEach(function(j){ var a = st.arr[j]; if (a <= 0) return; var x = X(st.v[j]) - px, yy = -PT - (niv[j] + 1) * bh - 90 * (1 - Math.pow(D.u(a, 0, 0.75), 2)), cm = st.moved[j] ? D.ORANGE : "#5b6f8c", cn; ctx.save(); ctx.globalAlpha = D.u(a, 0.1, 0.5);
        D.raw(ctx, function(){ cn = D.nt(ctx, cm); ctx.save(); if (!dk && a >= 0.75){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1; } D.rr(ctx, x - bw / 2, yy + 0.6, bw, bh - 1.2, 3); ctx.fillStyle = D.lin(ctx, x - bw / 2, 0, x + bw / 2, 0, [[0, D.shade(cn, -0.12)], [0.35, D.shade(cn, 0.35)], [1, D.shade(cn, -0.2)]]); ctx.fill(); ctx.restore(); });
        if (j === st.sel && !on){ ctx.strokeStyle = D.INK; ctx.lineWidth = 1.6; D.rr(ctx, x - bw / 2 - 1.5, yy - 0.9, bw + 3, bh + 1.8, 4); ctx.stroke(); } ctx.restore(); G.ms[j] = P(st.v[j], PT + (niv[j] + 0.5) * bh); });
      ctx.restore();
      if (st.med > 0){ var tm = "médiane " + f1(s.q[1]), wm = D.tagW(ctx, tm, 14); ctx.save(); ctx.globalAlpha = st.med; D.tag(ctx, tm, D.clamp(xmed[0], 18 + wm / 2, W - 18 - wm / 2), ytop - 4, {s: 14, c: D.GREEN}); ctx.restore(); }
      /* valeur de la masse déplacée */
      var jm = st.moved[OUB] && on ? OUB : st.sel >= 0 && !on ? st.sel : -1; if (jm >= 0){ var tl = nb(st.v[jm]) + " min", dl = D.tw(ctx, tl, 14, 800) / 2, xl = D.clamp(P(st.v[jm], PT)[0], 22 + dl, W - 22 - dl), nx = niv[jm]; for (i = 0; i < N; i++) if (Math.abs(P(st.v[i], PT)[0] - xl) < dl + bw / 2 + 2) nx = Math.max(nx, niv[i]); var pm = P(st.v[jm], PT + (nx + 1) * bh); if (pm[1] > ytop + 25 || Math.abs(xl - xmed[0]) > dl + 52) D.T(ctx, tl, xl, pm[1] - 13, {s: 14, w: 800, c: st.moved[jm] ? D.OTX : D.INK, halo: true}); }
      else if (!on && !st.moved[OUB]) D.appel(ctx, G.ms[OUB][0], G.ms[OUB][1], 11, D.ORANGE, st.T);
      /* moyenne : sous le pivot */
      if (vu === N || !on){ var tv = (fin && !(on && t > 5.6 && t < 10.7) ? "moyenne " : "pivot à ") + f1(pv) + " min", wt = D.tw(ctx, tv, 16, 800), xt = D.clamp(px, 24 + wt / 2, W - 24 - wt / 2); D.T(ctx, tv, xt, sol + 17, {s: 16, w: 800, c: D.RED}); if (bouge && fin){ var dv = s.m - ref.m, ta = dv > 0 ? 1 : -1, xa = x0 + ta * 24, xb = px - ta * 24; if ((xb - xa) * ta > 8) D.arrow(ctx, xa, sol - 9, xb, sol - 9, D.RED, 2.2, 9); } }
      /* dispersion, sur la même échelle que la planche : ± s autour de la moyenne, et de Q1 à Q3 */
      if (st.ec > 0){ ctx.save(); ctx.globalAlpha = st.ec; var y1 = sol + 44, y2 = y1 + 32, e2 = st.et, depl = Math.abs(s.s - ref.s) > 0.05, gr = on && (depl || t > 5.6) && e2 <= 0, lo = D.lerp(ref.m - ref.s, s.m - s.s, e2), hi = D.lerp(ref.m + ref.s, s.m + s.s, e2), neg = lo < -0.05 && e2 >= 1, bt = s.q[2] + 1.5 * (s.q[2] - s.q[0]), aty = st.v.some(function(v){ return v > bt; });
        D.raw(ctx, function(){ D.line(ctx, [[22, y1 - 13], [W - 22, y1 - 13]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); });
        if (depl && e2 > 0) D.barre(ctx, X(ref.m - ref.s), X(ref.m + ref.s), y1 + 15, 22, W - 22, D.rgba(D.RED, 0.28), 5, 6);
        D.barre(ctx, X(lo), X(hi), y1 + 15, 22, W - 22, gr ? "#98a5b6" : D.RED, 4.5, 6); D.barre(ctx, X(s.q[0]), X(s.q[2]), y2 + 15, 22, W - 22, D.ORANGE, 4.5, 6);
        D.fit(ctx, gr ? ["avant l'oubli : moyenne ± s, s ≈ " + D.fx(ref.s, 1) + " min", "avant : ± s, s ≈ " + D.fx(ref.s, 1) + " min"] : e2 < 1 && depl ? ["moyenne ± s"] : ["moyenne ± s : écart-type s ≈ " + D.fx(s.s, 1) + " min", "± s : écart-type " + D.fx(s.s, 1) + " min"], W - 22, y1, W - (neg ? 160 : 60), {s: 14, w: 800, c: gr ? D.MUT : D.RED, a: "right"});
        if (neg) D.T(ctx, "attente négative ?", 22, y1, {s: 12.6, w: 800, c: D.RED, a: "left"});
        D.fit(ctx, ["de Q1 à Q3 : " + f1(s.q[0]) + " à " + f1(s.q[2]) + " min"], W - 22, y2, W - 60, {s: 14, w: 800, c: D.OTX, a: "right"});
        /* barrière de Tukey, quand une valeur la dépasse */
        var lb = D.pick(ctx, ["Q3 + 1,5·EIQ = " + f1(bt), "barrière " + f1(bt)], 12.6, 800, W - 22 - X(bt) - 7); if (!mob && aty && st.bar > 0 && X(bt) + 7 + D.tw(ctx, lb, 12.6, 800) <= W - 22){ ctx.globalAlpha = st.ec * st.bar; D.line(ctx, [[X(s.q[2]) + 4, y2 + 15], [X(bt), y2 + 15]], D.ORANGE, 1.6, [3, 4]); D.line(ctx, [[X(bt), y2 + 9], [X(bt), y2 + 21]], D.OTX, 2.2); D.T(ctx, lb, X(bt) + 7, y2 + 16, {s: 12.6, w: 800, c: D.OTX, a: "left"}); }
        ctx.restore(); }
      V.end();
      var deb = on && t < 2; ro.set(0, deb || on && t > 5.6 && t < 10.7 ? "?" : f1(s.m) + " min"); ro.set(1, deb ? "?" : f1(s.q[1]) + " min"); ro.set(2, deb || on && t > 5.6 && t < 19.7 ? "?" : D.fx(s.s, 1) + " min");   /* la démo ne donne pas la réponse avant l'image */ ro.set(3, deb ? "?" : f1(s.q[0]) + " – " + f1(s.q[2]));
      var eiq = s.q[2] - s.q[0], lim = s.q[2] + 1.5 * eiq, lib = s.q[0] - 1.5 * eiq, hau = s.d.filter(function(v){ return v > lim; }), bas = s.d.filter(function(v){ return v < lib; }), aty2 = (hau.length ? liste(hau) + " min dépasse" + (hau.length > 1 ? "nt" : "") + " Q3 + 1,5·EIQ = " + f1(lim) + " min : valeur" + (hau.length > 1 ? "s atypiques" : " atypique") + " (barrière de Tukey). " : "") + (bas.length ? liste(bas) + " min " + (bas.length > 1 ? "sont" : "est") + " sous Q1 − 1,5·EIQ = " + f1(lib) + " min : valeur" + (bas.length > 1 ? "s atypiques" : " atypique") + " (barrière de Tukey). " : ""), nm = 0, j1 = -1; for (i = 0; i < N; i++) if (st.moved[i]){ nm++; j1 = i; } var ds = s.m - ref.m, dd = s.q[1] - ref.q[1], sb = st.v.filter(function(v){ return v < s.m; }).length;
      if (on && t > 5.6 && t < 19.7) nt("Données fictives. Le dixième patient est oublié : il attend 4 h au lieu de 85 min. Le triangle pointillé garde la place de la moyenne d'origine, la barre grise l'écart-type d'avant.");
      else if (!nm) nt("Données fictives. Essaie : déplace une seule masse pour faire monter la moyenne de plus de 15 min. Que devient la médiane ? Le triangle pointillé garde la place de la moyenne d'origine.");
      else if (nm === 1 && ds > 15) nt("Un seul patient (" + nb(st.v[j1]) + " min) a déplacé la moyenne de " + sg(ds) + " min ; la médiane : " + mn(dd) + ". " + sb + " patients sur 10 ont attendu moins que la moyenne : elle ne décrit plus un patient « typique ». " + (s.m - s.s < 0 ? "Autre signal : moyenne − s est négatif, impossible pour une attente. " : "") + aty2 + "Données fictives.", "warn");
      else nt("Par rapport au départ, moyenne : " + mn(ds) + " ; médiane : " + mn(dd) + ". Quartiles : médiane de chaque moitié de la file. " + aty2 + "Données fictives.", "ok");
    }
    function liste(L){ var q = L.map(nb); return q.length > 1 ? q.slice(0, -1).join(", ") + " et " + q[q.length - 1] : q[0]; }
    function nb(v){ return String(Math.round(v)); }
    function mn(v){ return sg(v) + (Math.abs(v) < 0.05 ? "" : " min"); }
    function sg(v){ return Math.abs(v) < 0.05 ? "inchangée" : (v > 0 ? "+ " : "− ") + f1(Math.abs(v)); }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var m = ST.mean(st.v), d = m - st.piv, e = Math.min(1, dt * (st.drag >= 0 ? 2.4 : 4.4)); st.piv = Math.abs(d) < 0.04 ? m : st.piv + d * e; if (st.piv !== m) st.wake = Math.max(st.wake, 0.3); }
      /* chacun regagne son rang dans la file */
      var o = []; for (i = 0; i < N; i++) o.push(i); o.sort(function(a, b){ return st.v[a] - st.v[b] || a - b; }); o.forEach(function(j, q){ var g = q - st.rg[j]; st.ec1[j] = Math.abs(g); st.rg[j] = Math.abs(g) < 0.01 ? q : st.rg[j] + g * Math.min(1, dt * 9); });
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* 2 ---------------------------------------------------------------- */
/* <v8 us-c01-histogramme> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : un casier de verre dont on déplace les cloisons ; une bille par patient, toutes les billes occupent la même surface */
var NB = 150, DATA = (function(){ var r = ST.rng(11), d = [], i; for (i = 0; i < NB; i++) d.push(Math.round((1.5 + Math.exp(1.1 + 0.55 * ST.gauss(r))) * 10) / 10); return ST.asc(d); })();
var ORD = (function(){ var r = ST.rng(5), o = [], i, j, z; for (i = 0; i < NB; i++) o.push(i); for (i = NB - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); z = o[i]; o[i] = o[j]; o[j] = z; } return o; })();   /* ordre d'arrivée des billes */
var fz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id: "us-c01-histogramme", ch: "c01", tag: "Représenter",
  titre: "Histogramme : la forme dépend du découpage",
  resume: "150 séjours à l'hôpital, une bille par patient : déplace les cloisons du casier et l'histogramme change de forme, sans qu'une seule donnée ne change.",
  but: "Chaque bille est un patient, posée dans sa classe de durée. Glisse la poignée bleue pour élargir les classes, la poignée orange (ou la règle) pour décaler les bornes. Clique une barre pour lire son effectif.",
  aRetenir: "Une classe trop étroite montre du bruit, une classe trop large écrase la forme. Vérifie qu'une forme (asymétrie, deux bosses) résiste à un changement d'origine avant de l'interpréter.",
  piege: "C'est l'aire des barres, pas leur hauteur, qui représente l'effectif : ici chaque bille occupe la même surface. Tant que les classes ont la même largeur, comparer les hauteurs suffit ; avec des classes inégales, non.",
  build: function(k, S){
    var VH = 600, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, MO = ST.mean(DATA), ME = ST.med(DATA);
    var st = {a: [], x: [], y: [], g: [], T: 0, wake: 6, lo: 0, hi: 16, drag: "", sel: -99, snap: true}, i;
    for (i = 0; i < NB; i++){ st.a.push(1); st.g.push(0); }
    var w = k.slider("Largeur de classe", 0.5, 8, 0.5, 2, "jours", function(){ stop(); st.ex = null; st.sel = -99; });
    var o = k.slider("Décalage de la 1re borne", 0, 1, 0.01, 0, "× largeur", function(){ stop(); st.ex = null; st.sel = -99; });
    k.button("Classes de 0,5 jour", function(){ stop(); pose(0.5, 0); }, true); k.button("2 jours", function(){ stop(); pose(2, 0); }, true); k.button("8 jours", function(){ stop(); pose(8, 0); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Classes", "Classe modale", "Effectif max", "Moyenne / médiane"]), nt = D.note(k);
    function stop(){ if (demo.on) for (var i = 0; i < NB; i++) st.a[i] = 1; demo.stop(); st.wake = 6; }
    function pose(W, f){ w.set(W); o.set(Math.round(f * 100) / 100); st.ex = f; st.sel = -99; }   /* décalage exact ; le curseur en montre l'arrondi au centième */
    function start(){ st.sel = -99; st.snap = true; drive(0); }
    /* ---- classes : bornes j·W − o·W ; s0 = borne gauche de la première classe qui contient une donnée ---- */
    function classes(W, of){ var n = [], j0 = Math.floor((DATA[0] + of * W) / W + 1e-9), i, b, q = {W: W, j0: j0, s0: j0 * W - of * W, bin: []}; for (i = 0; i < NB; i++){ b = Math.floor((DATA[i] + of * W) / W + 1e-9) - j0; q.bin.push(b); n[b] = (n[b] || 0) + 1; } for (i = 0; i < n.length; i++) n[i] = n[i] || 0; q.n = n; q.mx = Math.max.apply(null, n); q.mod = []; n.forEach(function(v, i){ if (v === q.mx) q.mod.push(i); }); return q; }
    function iv(q, b, court){ var a = q.s0 + b * q.W, z = a + q.W; return court ? fz(a) + " – " + fz(z) : "[" + fz(a) + " ; " + fz(z) + "["; }
    /* ---- démo : largeur et décalage se déduisent de t ---- */
    function drive(t){ var i, W = 2, of = 0; for (i = 0; i < NB; i++) st.a[i] = D.u(t, 0.2 + 3 * i / NB, 0.75 + 3 * i / NB);
      if (t >= 7.2) of = 0.5 * D.ease(D.u(t, 7.2, 8.8)); if (t >= 12.6){ W = 0.5; of = 0; } if (t >= 16.9) of = 0.5 * D.ease(D.u(t, 16.9, 17.9)); if (t >= 21){ W = 8; of = 0; } if (t >= 25){ W = 2; of = 0; }
      pose(W, of); }
    function titre(t){ return D.titre(t, [[0, "Quelle forme ont ces données ?", ["150 séjours à l'hôpital, une bille par patient", "150 séjours, une bille par patient"]],
      [1.7, "On range par durée de séjour", ["classes de 2 jours : chaque bille tombe dans sa classe", "chaque bille tombe dans sa classe"]],
      [4, [["63 patients", D.OTX], [" de 2 à 4 jours"]], ["la première barre est la plus haute, puis ça descend", "la 1re barre est la plus haute"]],
      [7, "On décale les bornes de 1 jour", ["les données et la largeur des classes ne changent pas", "les données ne changent pas"]],
      [9, [["83 patients", D.OTX], [" de 3 à 5 jours"]], ["mêmes données : maintenant ça monte, puis ça descend", "maintenant, ça monte puis ça descend"]],
      [12.4, "Classes de 0,5 jour : 2 bosses ?", ["30 patients, puis 12, puis 22 : vraie bosse ou hasard ?", "30, puis 12, puis 22 : vraie bosse ?"]],
      [16.7, "On décale : la 2e bosse s'efface", ["bornes décalées de 0,25 j : 26, puis 15, puis 18 patients", "26, puis 15, puis 18 patients"]],
      [20.8, [["134 sur 150", D.OTX], [" dans une barre"]], ["classes de 8 jours : trop larges, la forme est écrasée", "classes de 8 jours : forme écrasée"]],
      [24.8, "5 découpages, 5 formes", ["teste la largeur et l'origine avant de conclure", "teste largeur et origine"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), h = "", q = G.q, j; if (type !== "move") st.wake = 6; if (!q) return;
      if (Math.hypot(p.x - G.hw[0], p.y - G.hw[1]) < 21) h = "w"; if (Math.hypot(p.x - G.ho[0], p.y - G.ho[1]) < (h ? 11 : 21) || p.y > G.base - 2 && p.y < G.base + 30 && p.x > G.L - 8 && p.x < G.R + 8) h = "o";
      var b = Math.floor((G.ix(p.x) - q.s0) / q.W), sur = !h && p.y > G.top && p.y < G.base && q.n[b] > 0;
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : sur ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.sel = -99; st.drag = h; st.s0 = q.s0; st.off = G.ix(p.x) - (h === "w" ? q.s0 + q.W : q.s0); st.of0 = q.W; } else if (sur){ var j1 = b + q.j0; stop(); st.sel = st.sel === j1 ? -99 : j1; } }
      if (type === "drag" && st.drag){ var v = G.ix(p.x) - st.off, W = w.value; if (st.drag === "w"){ W = D.clamp(Math.round((v - st.s0) * 2) / 2, 0.5, 8); w.set(W); v = st.s0; } else v = Math.round(v * 20 / W) * W / 20; var f = -v / W; f -= Math.floor(f + 1e-9); pose(W, Math.max(0, f)); }
      if (type === "up") st.drag = ""; k.redraw(); });
    function bille(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.34, y - r * 0.38, r * 0.08, r * 1.15, [[0, D.shade(col, 0.72)], [0.34, D.shade(col, 0.18)], [1, D.shade(col, -0.3)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    function poignee(ctx, x, y, col, sens){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, 11, D.dk(ctx) ? "#0d1421" : "#ffffff"); ctx.restore(); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, 11, 0, 6.2832); ctx.stroke(); ctx.fillStyle = cn; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(x + s * 7.2, y); ctx.lineTo(x + s * 2, y - 4.2); ctx.lineTo(x + s * 2, y + 4.2); ctx.closePath(); ctx.fill(); }); }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, of = st.ex == null ? o.value : st.ex, q = classes(w.value, of), i, j, L = 30, R = W - 30, top = 152, base = 514, nc = q.n.length, pose = 0; q.of = of;
      for (i = 0; i < NB; i++) if (st.a[i] >= 1) pose++; var plein = pose === NB;
      /* fenêtre : de 0 à 16 jours, élargie si une classe dépasse */
      var lo = Math.min(0, q.s0), hi = Math.max(16, q.s0 + nc * q.W), e = st.snap ? 1 : Math.min(1, dt * 9); st.lo += (lo - st.lo) * e; st.hi += (hi - st.hi) * e; lo = st.lo; hi = st.hi;
      var pj = (R - L) / (hi - lo), X = function(v){ return L + (v - lo) * pj; }, aire = (base - top - 8) / 61 * pj, wp = q.W * pj;   /* aire d'une bille : 61 patients par jour de largeur remplissent le casier */
      G = {q: q, L: L, R: R, top: top, base: base, ix: function(p){ return lo + (p - L) / pj; }, hw: [X(q.s0 + q.W), top - 16], ho: [X(q.s0), top + 16]};
      /* ---- bandeau ---- */
      var sb = st.sel - q.j0; if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.sel > -99 && q.n[sb] !== undefined) D.head(ctx, W, [[q.n[sb] + (q.n[sb] > 1 ? " patients" : " patient"), D.BLUE], [" dans " + iv(q, sb)]], ["soit " + D.fx(q.n[sb] / NB * 100, 1) + " % des 150 séjours (durée en jours)", "soit " + D.fx(q.n[sb] / NB * 100, 1) + " % des 150 séjours"]);
      else D.head(ctx, W, q.mod.length > 1 ? [[q.mod.length + " classes à égalité : "], [q.mx + " patients", D.OTX]] : [["Classe modale : "], [q.mx + " patients", D.OTX]], q.mod.length > 1 ? ["classes de " + fz(q.W) + " j ; pas de classe modale unique"] : ["c'est la barre " + iv(q, q.mod[0]) + " ; classes de " + fz(q.W) + (q.W < 2 ? " jour" : " jours"), "barre " + iv(q, q.mod[0]) + ", largeur " + fz(q.W) + " j"]);
      /* ---- casier ---- */
      D.card(ctx, 10, 90, W - 20, VH - 100);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, top, 0, base, dk ? [[0, "rgba(70,100,150,.10)"], [1, "rgba(70,100,150,.26)"]] : [[0, "rgba(214,226,241,.35)"], [1, "rgba(196,212,232,.75)"]]); ctx.fillRect(L, top, R - L, base - top); if (lo < -0.01){ ctx.save(); ctx.beginPath(); ctx.rect(L, top, X(0) - L, base - top); ctx.clip(); ctx.strokeStyle = dk ? "rgba(150,170,205,.28)" : "rgba(95,107,122,.24)"; ctx.lineWidth = 1; ctx.beginPath(); for (j = L - 400; j < X(0); j += 9){ ctx.moveTo(j, base); ctx.lineTo(j + 400, base - 400); } ctx.stroke(); ctx.restore(); } });
      /* billes : rangées par classe, dans l'ordre d'arrivée */
      var cols = Math.max(1, Math.round(wp / Math.sqrt(aire))); if (cols > 1 && aire / (wp / cols) > wp / (cols - 1) * 1.25) cols--; var ph = wp / cols, pv = aire / ph, r = Math.min(ph, pv) * 0.485, rg = [], haut = []; for (j = 0; j < nc; j++){ rg.push(0); haut.push(0); }
      for (i = 0; i < NB; i++){ var b0 = q.bin[ORD[i]]; if (st.a[i] >= 1) haut[b0]++; }
      D.raw(ctx, function(){ for (j = 0; j < nc; j++) if (haut[j]){ var hm = Math.ceil(haut[j] / cols) * pv, mo = plein && q.mod.indexOf(j) >= 0, cb = D.nt(ctx, mo ? D.ORANGE : D.BLUE); ctx.fillStyle = D.rgba(cb, dk ? 0.26 : 0.2); ctx.fillRect(X(q.s0 + j * q.W), base - hm, wp, hm); } });
      var cB = D.nt(ctx, "#2f6fb5"), cO = D.nt(ctx, D.ORANGE); if (cB[0] !== "#") cB = "#6fa8e8"; if (cO[0] !== "#") cO = "#f0a848";
      for (i = 0; i < NB; i++){ var d = ORD[i], b = q.bin[d], s = rg[b]++, tx = X(q.s0 + b * q.W) + (s % cols + 0.5) * ph, ty = base - (Math.floor(s / cols) + 0.5) * pv, a = st.a[i], mo1 = plein && q.mod.indexOf(b) >= 0 ? 1 : 0, sl = !on && st.sel > -99 && b === sb; if (a <= 0){ st.x[i] = tx; st.y[i] = ty; st.g[i] = 0; continue; }
        if (a < 1 || st.snap || st.x[i] === undefined){ st.x[i] = tx; st.y[i] = D.lerp(top + 6, ty, a * a); } else { var e2 = Math.min(1, dt * (7 + (i % 7) * 0.7)); st.x[i] += (tx - st.x[i]) * e2; st.y[i] += (ty - st.y[i]) * e2; }
        st.g[i] += (mo1 - st.g[i]) * (st.snap ? 1 : Math.min(1, dt * 7)); var cc = D.mix(cB, cO, st.g[i]); D.raw(ctx, function(){ bille(ctx, st.x[i], st.y[i], r, cc); }); if (sl){ ctx.strokeStyle = D.INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(st.x[i], st.y[i], r, 0, 6.2832); ctx.stroke(); } }
      /* cloisons de verre */
      var jm = Math.ceil((lo - q.s0) / q.W - 1e-6), jx = Math.floor((hi - q.s0) / q.W + 1e-6); D.raw(ctx, function(){ for (j = jm; j <= jx; j++){ var x = X(q.s0 + j * q.W), lw = wp > 30 ? 3 : 1.6; ctx.fillStyle = D.lin(ctx, x - lw / 2, 0, x + lw / 2, 0, dk ? [[0, "#8fb0dc"], [0.5, "#dcebff"], [1, "#6c8fc0"]] : [[0, "#7f9cc0"], [0.5, "#dfeaf7"], [1, "#5f7fa8"]]); ctx.fillRect(x - lw / 2, top, lw, base - top); } });
      /* règle graduée */
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, L - 10, base, R - L + 20, 26, 5); ctx.fillStyle = D.lin(ctx, 0, base, 0, base + 26, dk ? [[0, "#43577a"], [1, "#2b3b58"]] : [[0, "#f7efe0"], [1, "#e2d2b4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b99f74"; ctx.lineWidth = 1; D.rr(ctx, L - 9.5, base + 0.5, R - L + 19, 25, 5); ctx.stroke();
        for (j = Math.ceil(lo * 2 - 1e-6); j <= hi * 2 + 1e-6; j++){ if (j % 2 && pj < 15) continue; D.line(ctx, [[X(j / 2), base + 1], [X(j / 2), base + (j % 2 ? 4 : 7)]], dk ? "#a9b8d0" : "#7d6741", 1.1); } for (j = Math.ceil(lo / 2 - 1e-6) * 2; j <= hi + 1e-6; j += 2) D.T(ctx, D.fx(j, 0), X(j), base + 16, {s: 12.4, w: 700, c: dk ? "#dfe8f6" : "#4c3d22"}); });
      /* effectifs au-dessus des barres : tous si la place suffit, sinon les sommets */
      if (plein) for (j = 0; j < nc; j++){ var n = q.n[j], som = (j === 0 || n >= q.n[j - 1]) && (j === nc - 1 || n > q.n[j + 1]), md = q.mod.indexOf(j) >= 0; if (!n || wp < 27 && !(som && (n > 9 || md))) continue; D.T(ctx, n, X(q.s0 + (j + 0.5) * q.W), base - Math.ceil(n / cols) * pv - 11, {s: wp < 27 ? 13.5 : mob ? 15 : 17, w: 800, c: md ? D.OTX : D.INK, halo: true}); }
      /* poignées et cote */
      var xo = G.ho[0], xw = G.hw[0], yw = G.hw[1]; D.line(ctx, [[xo, yw], [xo, top + 5]], D.MUT, 1.2); D.line(ctx, [[xw, yw + 11], [xw, top]], D.BLUE, 2); if (xw - xo > 26) D.arrow(ctx, xw - 12, yw, xo, yw, D.BLUE, 2, 8);
      poignee(ctx, xw, yw, D.BLUE); poignee(ctx, xo, G.ho[1], D.ORANGE); if (!on){ D.appel(ctx, xw, yw, 12, D.BLUE, st.T); D.appel(ctx, xo, G.ho[1], 12, D.ORANGE, st.T + 0.6); }
      var tl = "largeur : " + fz(q.W) + (q.W < 2 ? " jour" : " jours"), wl = D.tw(ctx, tl, 15, 800); if (xw + 20 + wl < W - 20) D.T(ctx, tl, xw + 20, yw, {s: 15, w: 800, c: D.BLUE, a: "left"}); else D.T(ctx, tl, (xo + xw) / 2, yw - 15, {s: 15, w: 800, c: D.BLUE});
      D.fit(ctx, ["150 durées de séjour (jours)"], 22, 108, W - 44, {s: 13, w: 700, c: D.MUT, a: "left"});
      /* moyenne et médiane : sous la règle, elles ne bougent pas */
      if (plein){ [[ME, D.GREEN, "médiane " + D.fx(ME, 2), -1], [MO, D.RED, "moyenne " + D.fx(MO, 2) + " j", 1]].forEach(function(z){ var x = X(z[0]), y = base + 30; ctx.fillStyle = z[1]; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 11); ctx.lineTo(x + 6, y + 11); ctx.closePath(); ctx.fill(); });
        var tg = [["médiane " + D.fx(ME, 2), D.GREEN], ["  <  ", D.MUT], ["moyenne " + D.fx(MO, 2) + " j", D.RED]], sw = D.segW(ctx, tg, 14.5), xm = (X(ME) + X(MO)) / 2; D.seg(ctx, tg, D.clamp(xm - sw / 2, 22, W - 22 - sw), base + 55, 14.5, "left");
        if (D.clamp(xm - sw / 2, 22, W - 22 - sw) + sw + 16 < W - 22 - D.tw(ctx, "les mêmes pour toutes les classes", 12.8, 700)) D.T(ctx, "les mêmes pour toutes les classes", W - 22, base + 55, {s: 12.8, w: 700, c: D.MUT, a: "right"}); }
      V.end(); st.snap = false;
      ro.set(0, plein ? nc : "?"); ro.set(1, !plein ? "?" : q.mod.length > 2 ? q.mod.length + " à égalité" : q.mod.map(function(b){ return iv(q, b, 1); }).join(" et ") + (q.mod.length > 2 ? "" : " j")); ro.set(2, plein ? q.mx : "?"); ro.set(3, plein ? D.fx(MO, 2) + " / " + D.fx(ME, 2) + " j" : "?");
      var ex = " Données d'exemple.", neg = q.s0 < -0.01 ? " La première classe commence avant 0 jour : impossible pour une durée, choisis une autre origine." : "";
      if (!plein) nt("Chaque patient tombe dans la classe qui contient sa durée de séjour. La borne de gauche est comprise, celle de droite non." + ex);
      else if (q.W <= 1) nt("Classes étroites : des barres de quelques patients, qui montent et descendent au hasard. Décale les bornes : une bosse qui disparaît n'était que du bruit." + ex, "warn");
      else if (q.W >= 6) nt("Classes trop larges : presque tous les patients tombent dans une ou deux barres, on ne voit plus où ils se concentrent." + neg + ex, "warn");
      else nt("Asymétrie à droite : la moyenne (" + D.fx(MO, 2) + " j) dépasse la médiane (" + D.fx(ME, 2) + " j). Décale les bornes : la classe modale (en orange) peut changer, les 150 données non." + neg + ex, "ok");
    }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 1.5); render(0.016); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } if (demo.on || (st.wake -= dt) > 0) render(dt); }).play();
  }
});
})();
/* </v8 us-c01-histogramme> */

/* 3 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c01-boite", ch: "c01", tag: "Quartiles",
  titre: "Boîte à moustaches : lire, comparer, repérer l'atypique",
  resume: "Deux groupes de 20 : glisse les points, regarde la boîte, les moustaches et les valeurs atypiques réagir.",
  but: "Le groupe A est fixé. Fais glisser n'importe quel point du groupe B (ou règle sa moyenne et sa dispersion) : la boîte, les moustaches et les barrières de 1,5 × EIQ se recalculent.",
  aRetenir: "Boîte = de Q1 à Q3 (50 % des valeurs), trait = médiane. Moustaches : jusqu'à la dernière valeur dans [Q1 − 1,5·EIQ ; Q3 + 1,5·EIQ]. Au-delà : valeur atypique (point isolé).",
  piege: "Des boîtes qui se chevauchent ne permettent pas de conclure à « pas de différence » : cela dépend aussi de n. Et un point isolé est atypique, pas forcément une erreur de mesure.",
  build: function(k, S){
    var c = ST.canvas(k, 290, .64, 400);
    function grp(m, s){ var a = []; for (var i = 0; i < 20; i++) a.push(m + s * invPhi((i + 0.5) / 20)); return a; }
    var A = grp(100, 15), Bz = grp(0, 1), moved = {}, off = Bz.map(function(){ return 0; });
    var mb = k.slider("Moyenne de B", 70, 140, 1, 115, "", function(){ off = Bz.map(function(){ return 0; }); moved = {}; });
    var sb = k.slider("Écart-type de B", 5, 35, 1, 15, "", function(){ off = Bz.map(function(){ return 0; }); moved = {}; });
    k.button("Replacer les points de B", function(){ off = Bz.map(function(){ return 0; }); moved = {}; });
    var ro = k.readouts(["Q1 de B", "Médiane de B", "Q3 de B", "Atypiques B"]);
    var nt = k.note("", "");
    function Bv(){ return Bz.map(function(z, i){ return mb.value + sb.value * z + off[i]; }); }
    function stats(d){
      var s = asc(d), q = quart(s), e = q[2] - q[0], lf = q[0] - 1.5 * e, hf = q[2] + 1.5 * e;
      var inn = s.filter(function(t){ return t >= lf && t <= hf; }), out = s.filter(function(t){ return t < lf || t > hf; });
      return {q: q, lo: inn[0], hi: inn[inn.length - 1], out: out, iqr: e, lf: lf, hf: hf};
    }
    var lay = {}, jit = rng(4), jA = [], jB = []; for (var i = 0; i < 20; i++){ jA.push(jit() - .5); jB.push(jit() - .5); }
    ST.drag(c, function(){ if (!lay.X) return []; return Bv().map(function(t, i){ return {x: lay.X(t), y: lay.yB + jB[i] * 30, id: i, r: 12}; }); },
      function(id, p){ var base = mb.value + sb.value * Bz[id]; off[id] = ST.clamp(lay.ix(p.x), 20, 280) - base; moved[id] = 1; k.redraw(); });
    k.draw(function(){
      c.clear();
      var L = 46, R = 22, x0 = 20, x1 = 280, y = c.H - 52, ctx = c.ctx;
      lay.X = function(t){ return L + (t - x0) / (x1 - x0) * (c.W - L - R); }; lay.ix = function(px){ return x0 + (px - L) / (c.W - L - R) * (x1 - x0); };
      var yA = 64 + (y - 160) * 0.15, yB = y - 62 - (y - 160) * 0.1; lay.yB = yB;
      haxis(c, x0, x1, L, R, y, 20, "valeur du paramètre");
      var B = Bv(), sa = stats(A), sb2 = stats(B);
      function box(st, d, yc, col, name, jt, handles){
        var X = lay.X, hh = 26;
        /* barrières */
        S.draw.line(c, X(st.lf), yc - hh - 6, X(st.lf), yc + hh + 6, S.draw.tint(col, 0.35), 1.2, [3, 3]); S.draw.line(c, X(st.hf), yc - hh - 6, X(st.hf), yc + hh + 6, S.draw.tint(col, 0.35), 1.2, [3, 3]);
        S.draw.line(c, X(st.lo), yc, X(st.hi), yc, col, 2); S.draw.line(c, X(st.lo), yc - 9, X(st.lo), yc + 9, col, 2); S.draw.line(c, X(st.hi), yc - 9, X(st.hi), yc + 9, col, 2);
        ctx.fillStyle = S.draw.tint(col, 0.16); ctx.strokeStyle = col; ctx.lineWidth = 2; S.draw.rrect(c, X(st.q[0]), yc - 20, X(st.q[2]) - X(st.q[0]), 40, 4); ctx.fill(); ctx.stroke();
        S.draw.line(c, X(st.q[1]), yc - 20, X(st.q[1]), yc + 20, col, 4);
        d.forEach(function(t, i){ var out = t < st.lf || t > st.hf; S.draw.dot(c, X(t), yc + jt[i] * 30, handles ? 5 : 4, out ? P.red : col); });
        S.draw.label(c, name, 24, yc, {color: col, size: 13});
      }
      box(sa, A, yA, P.mat, "A", jA, false); box(sb2, B, yB, P.orange, "B", jB, true);
      ST.hint(c, "glisse les points de B", c.W - 100, yB - 44, P.orange);
      ro.set(0, F(sb2.q[0], 1)); ro.set(1, F(sb2.q[1], 1)); ro.set(2, F(sb2.q[2], 1)); ro.set(3, sb2.out.length);
      var ov = sb2.q[0] < sa.q[2] && sa.q[0] < sb2.q[2];
      nt.set((sb2.out.length ? "Le groupe B a " + sb2.out.length + " valeur(s) atypique(s) (en rouge) : au-delà des barrières pointillées, à 1,5 fois l'écart interquartile (" + F(sb2.iqr, 1) + ") de la boîte. " : "") + (ov ? "Les deux boîtes se chevauchent : à vue, la différence de niveau est modérée, un test est nécessaire pour conclure." : "Les boîtes ne se chevauchent pas : les centres sont nettement séparés."), sb2.out.length ? "warn" : "ok");
    });
  }
});

/* 4 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : les patients tombent un par un sur l'axe et s'empilent ; ± s ne bouge pas, ± ES fond ; puis d'autres échantillons, dont les moyennes s'écartent d'environ une ES */
var MU = 120, NX = 400, A0 = 60, A1 = 180, CH = 0.42, NM = 60;
var SEEDS = [1034, 9567, 9568, 9569, 9570, 9571, 9572, 9573, 9574, 9575, 9576, 9577];   /* graines de la démo, choisies pour être représentatives : la première donne s ≈ 15 à n = 25, 100 et 400 ; les douze moyennes ont un écart-type de 3,0 et leurs patients tiennent tous entre 80 et 160 mmHg */
SFA.sim({
  id: "us-c01-et-contre-es", ch: "c01", tag: "Barres d'erreur",
  titre: "Écart-type, erreur standard, IC : trois barres, trois messages",
  resume: "Les patients s'ajoutent un par un : l'écart-type reste, l'erreur standard fond. Ne confonds pas les barres d'erreur d'un graphique.",
  but: "Chaque silhouette (une brique, quand ils sont nombreux) est un patient posé sur sa tension. Glisse sur le graphique du bas (ou utilise le curseur) pour changer n : l'écart-type reste à peu près le même, l'erreur standard fond. Puis tire d'autres échantillons : l'écart-type de leurs moyennes vaut environ une erreur standard.",
  aRetenir: "Écart-type s = dispersion des individus (ne diminue pas quand n augmente). Erreur standard ES = s/√n = précision de la moyenne : 4 fois plus de patients, ES 2 fois plus petite. IC à 95 % : moyenne ± t·ES.",
  piege: "Une barre d'erreur « ± ES » est toujours plus courte qu'une barre « ± s » (dès n = 2) : elle fait paraître les données moins dispersées qu'elles ne le sont. Lis toujours la légende. Et l'IC à 95 % n'est pas la zone où se trouvent 95 % des patients.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31;
    var nn = k.slider("Nombre de patients n", 2, NX, 1, 25, "", function(v){ stop(); vise(v); });
    var sg = k.slider("Écart-type σ de la population", 5, 20, 1, 15, "mmHg", function(){ stop(); st.moy = []; st.mxm = 0; });
    k.button("Nouvel échantillon", function(){ stop(); st.moy.length || garde(); tire(Math.floor(Math.random() * 4294967296)); garde(); pluie(0.9); }, true);
    k.button("20 échantillons", function(){ stop(); st.moy.length || garde(); for (var i = 0; i < 20; i++){ tire(Math.floor(Math.random() * 4294967296)); garde(); } pluie(0.9); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Écart-type s", "Erreur standard (s/√n)", "IC à 95 %", "t (0,975 ; n − 1)"]), nt = D.note(k);
    var st = {z: [], a: [], ck: 0, moy: [], T: 0, wake: 7, drag: false, b: null, mv: 0, pl: 0, zo: 0, mxm: 0, but: 25};
    function tire(seed){ var r = ST.rng(seed), i, s1 = 0, s2 = 0; st.z = []; st.cm = [0]; st.cs = [0]; for (i = 0; i < NX; i++){ var z = ST.gauss(r); st.z.push(z); s1 += z; s2 += z * z; st.cm.push(s1 / (i + 1)); st.cs.push(i ? Math.sqrt(Math.max(0, (s2 - s1 * s1 / (i + 1)) / i)) : 0); } }
    /* moyenne et écart-type des n premiers patients */
    function M(n){ return MU + sg.value * st.cm[n]; } function SD(n){ return sg.value * st.cs[n]; }
    var tc = {}; function tq(n){ return tc[n] || (tc[n] = ST.tppf(0.975, n - 1)); }
    function garde(){ st.moy.push(M(nn.value)); if (st.moy.length > NM) st.moy.shift(); }
    function stop(){ if (demo.on){ var i, n = nn.value; for (i = 0; i < NX; i++) st.a[i] = i < n ? -9 : 1e9; st.but = n; } demo.stop(); }
    /* les n patients retombent ensemble, en d secondes */
    function pluie(d){ var n = nn.value; for (var i = 0; i < NX; i++) st.a[i] = i < n ? st.ck + d * (i / n) * 0.7 : 1e9; st.but = n; }
    function vise(n){ var o = st.but, i, m = Math.max(1, n - o), d = Math.min(0.08, 0.9 / m); st.moy = []; st.mxm = 0; for (i = 0; i < NX; i++) if (i >= n) st.a[i] = 1e9; else if (i >= o) st.a[i] = Math.min(st.a[i], st.ck + (i - o) * d); st.but = n; }
    /* ---- démo : heures d'arrivée des 400 patients (25, puis 100, puis 400), puis 12 échantillons de 25 ---- */
    var K = [[0, 0.15], [1, 0.15], [25, 4.6], [25, 7.4], [100, 9.6], [100, 12], [400, 14.6]], TE = 19, NE = 12, TS = [TE + 1.3]; [0.9, 0.7, 0.5].forEach(function(d){ TS.push(TS[TS.length - 1] + d); }); while (TS.length <= NE) TS.push(TS[TS.length - 1] + 0.4);   /* TS[j] : début du tirage n° j + 1 ; TS[12] : fin */
    function heure(i){ for (var j = 1; j < K.length; j++) if (i < K[j][0]) return D.lerp(K[j - 1][1], K[j][1], (i - K[j - 1][0]) / (K[j][0] - K[j - 1][0])); return 1e9; }
    function start(){ sg.set(15); st.moy = []; st.mxm = 0; st.ech = 0; st.pl = st.zo = 0; tire(SEEDS[0]); drive(0); }
    function drive(t){ var i, e = 0; while (e < NE && t >= TS[e]) e++; st.ck = t;
      if (t < TE){ if (st.ech !== 0){ st.ech = 0; tire(SEEDS[0]); st.moy = []; } for (i = 0; i < NX; i++) st.a[i] = heure(i); }
      else { if (st.ech !== e + 1){ st.ech = e + 1; tire(SEEDS[Math.max(0, e - 1)]); st.moy = []; for (var j = 0; j < e; j++){ tire(SEEDS[j]); st.moy.push(M(25)); } }
        for (i = 0; i < NX; i++) st.a[i] = i < 25 ? -9 : 1e9; if (e > 0 && t < TS[NE]) for (i = 0; i < 25; i++) st.a[i] = TS[e - 1] - CH * 0.7 + (i % 5) * 0.02; }
      nn.set(t < TE ? D.clamp(poses(), 2, NX) : 25); }
    function titre(t){ var T = [[0, "4 fois plus de patients ?", ["l'écart-type ou l'erreur standard : lequel diminue ?", "écart-type ou ES : qui diminue ?"]],
        [2, "Chaque patient compte", ["une silhouette par patient, posée sur sa tension", "une silhouette par patient"]],
        [5.1, [["25 patients : ", D.INK], ["ES ≈ " + D.fx(X0.e[0], 1), D.OTX]], ["écart-type s ≈ " + D.fx(X0.s[0], 1) + " mmHg ; ES = s/√{25}", "s ≈ " + D.fx(X0.s[0], 1) + " ; ES = s/√{25}"]],
        [7.4, "75 patients de plus", ["les extrêmes s'écartent, l'écart-type reste vers 15", "l'écart-type, lui, reste vers 15"]],
        [10.1, [["4 fois plus : ", D.INK], ["ES ÷ 2 environ", D.OTX]], ["100 patients : ES ≈ " + D.fx(X0.e[0], 1) + " → " + D.fx(X0.e[1], 1) + " ; s reste vers 15", "ES ≈ " + D.fx(X0.e[0], 1) + " → " + D.fx(X0.e[1], 1) + " ; s reste vers 15"]],
        [12, "300 patients de plus", ["la barre orange se resserre encore (en pâle : n = 25)", "barre orange (en pâle : n = 25)"]],
        [15.1, [["Encore 4 fois plus : ", D.INK], ["encore ÷ 2", D.OTX]], ["400 patients : ES ≈ " + D.fx(X0.e[2], 2) + " ; s ≈ " + D.fx(X0.s[2], 1) + " mmHg", "ES ≈ " + D.fx(X0.e[2], 2) + " ; s ≈ " + D.fx(X0.s[2], 1) + " mmHg"]],
        [TE, "Que mesure l'ES ?", ["on refait l'étude 12 fois, avec 25 patients", "l'étude refaite 12 fois, n = 25"]],
        [TS[NE], [["L'ES : l'écart-type des moyennes", D.OTX]], ["12 moyennes : ± " + D.fx(X0.sm, 1) + " mmHg ; les patients, eux : ± 15", "moyennes : ± " + D.fx(X0.sm, 1) + " ; patients : ± 15"]]]; return D.titre(t, T); }
    var X0 = null; function calcule(){ var s, i; sg.set(15); tire(SEEDS[0]); s = [25, 100, 400].map(function(n){ return SD(n); }); X0 = {s: s, e: [s[0] / 5, s[1] / 10, s[2] / 20]}; var m = [], q, h; X0.mx = 1; X0.es = []; for (i = 0; i < NE; i++){ tire(SEEDS[i]); m.push(M(25)); X0.es.push(SD(25) / 5); h = {}; for (q = 0; q < 25; q++){ s = Math.floor((MU + 15 * st.z[q]) / 5); h[s] = (h[s] || 0) + 1; X0.mx = Math.max(X0.mx, h[s]); } } X0.sm = ST.sd(m); tire(SEEDS[0]); X0.cs = st.cs; }
    function rac(n){ var r = Math.sqrt(n); return (r === Math.round(r) ? "" : "environ ") + D.nz(r, 1); }
    function poses(){ var i = 0; while (i < NX && st.ck - st.a[i] >= CH) i++; return i; }
    /* ---- gestes : glisser sur le graphique ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = !!G.gr && D.inBox(G.gr, p, 8); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : "default"; return; }
      if (type === "down" && g){ stop(); st.drag = true; } if (st.drag && type !== "up"){ var v = D.clamp(Math.round(Math.exp(G.ax.ix(p.x))), 2, NX); nn.set(v); vise(v); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    /* pile : une unité par patient, même hauteur d'unité pour les silhouettes et les briques (rien ne s'écrase au changement de dessin) */
    function pile(ctx, X, BW, base, haut, al, sil, mx0){ var nb = Math.round((A1 - A0) / BW), h = [], pos = [], i, mx = 1; for (i = 0; i < nb; i++) h.push(0);
      for (i = 0; i < NX; i++){ if (st.a[i] > st.ck) break; var b = D.clamp(Math.floor((MU + sg.value * st.z[i] - A0) / BW), 0, nb - 1), pz = st.ck - st.a[i] >= CH; pos.push([b, h[b], pz]); h[b]++; } h.forEach(function(v){ mx = Math.max(mx, v); }); if (mx0){ mx = Math.max(mx, mx0, st.mxm); if (!demo.on) st.mxm = mx; }
      var w = X(A0 + BW) - X(A0), hb = Math.min(w * 1.02, (base - haut) / mx); if (!demo.on && st.hb && Math.abs(st.hb - hb) > 0.01) hb = st.hb + (hb - st.hb) * 0.25; st.hb = hb;
      ctx.save(); ctx.globalAlpha = al; var dk = D.dk(ctx), cb = D.nt(ctx, D.BLUE);
      if (!sil) D.raw(ctx, function(){ ctx.fillStyle = D.shade(cb, dk ? -0.12 : 0.18); ctx.beginPath(); pos.forEach(function(p){ if (p[2]) ctx.rect(X(A0 + p[0] * BW) + 0.7, base - (p[1] + 1) * hb, w - 1.4, hb < 1.5 ? hb + 0.3 : hb - 0.7); }); ctx.fill(); });
      pos.forEach(function(p, i){ if (p[2] && !sil) return; var u = D.u(st.ck - st.a[i], 0, CH), y = D.lerp(haut + 1, base - (p[1] + 1) * hb, u * u), x = X(A0 + (p[0] + 0.5) * BW); ctx.globalAlpha = al * D.u(u, 0, 0.25); if (sil) D.perso(ctx, x, y + hb * 0.29, hb * 0.27, D.TONS[i % 4]); else D.raw(ctx, function(){ ctx.fillStyle = cb; ctx.fillRect(x - w / 2 + 0.7, y, w - 1.4, Math.max(1.6, hb - 0.8)); }); }); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, act = on && t >= TS[0] && t < TS[NE], multi = on ? t >= TE : st.moy.length > 1, n = act ? 25 : !on && multi ? nn.value : Math.max(2, Math.min(NX, poses())), i, m = M(n), s = SD(n), se = s / Math.sqrt(n), tt = tq(n), prem = !act && !(multi && !on) && poses() < 2, h;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); } else { h = m - tt * se > MU || m + tt * se < MU; D.head(ctx, W, [[n + " patients : ", D.INK], ["s ≈ " + D.fx(s, 1), D.BLUE], [" ; ", D.INK], ["ES ≈ " + D.fx(se, se < 1 ? 2 : 1), D.OTX]], st.moy.length > 1 ? [st.moy.length > 2 ? st.moy.length + " échantillons : écart-type des moyennes ≈ " + D.fx(ST.sd(st.moy), se < 1 ? 2 : 1) : "2 échantillons : 2 moyennes différentes", st.moy.length > 2 ? "écart-type des moyennes ≈ " + D.fx(ST.sd(st.moy), se < 1 ? 2 : 1) : "2 échantillons, 2 moyennes"] : ["ES = s/√{" + n + "} : " + rac(n) + " fois plus petite que l'écart-type", "ES : " + rac(n) + " fois plus petite que s"]); }
      /* ---- la pile de patients et les barres, sur le même axe ; plusieurs échantillons : la carte prend toute la hauteur ---- */
      var mo = st.moy.length, kz = D.ease(st.pl), zo = D.ease(st.zo), B0 = D.lerp(A0, 80, zo), B1 = D.lerp(A1, 160, zo);
      var y0 = 90, hA = D.lerp(340, 520, kz), L = 30, R = W - 30, X = function(v){ return L + (v - B0) / (B1 - B0) * (R - L); }, base = y0 + 152, haut = y0 + 38, yr = base + 40, pc = 37, bm = 512; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, ["tension systolique (mmHg)", "tension (mmHg)"], 22, y0 + 18, W * 0.46, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, act ? ["échantillon " + Math.max(1, mo) + " sur 12", "éch. " + Math.max(1, mo) + " sur 12"] : [prem ? "" : "n = " + n + " patients"], W - 22, y0 + 18, W * 0.38, {s: 15, w: 800, a: "right", c: D.BLUE});
      D.line(ctx, [[X(MU), y0 + 32], [X(MU), Math.min(y0 + hA - 12, bm)]], D.MUT, 1.5, [5, 4]);
      var bw = mob && !multi ? 10 : 5, mx0 = !multi ? 0 : on ? X0.mx : Math.ceil(n * bw / (sg.value * 2.5066) * 1.5) + 1, kk = D.u(st.mv, 0, 1);   /* plusieurs échantillons : la même taille de silhouette pour tous */ if (kk < 1) pile(ctx, X, bw, base, haut, 1 - kk, 1, mx0); if (kk > 0) pile(ctx, X, bw, base, haut, kk, 0, mx0);
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, base], [R + 6, base]], dk ? "#8a97aa" : "#5f6b7a", 1.6); }); for (i = A0; i <= A1; i += 20){ if (i < B0 - 0.5 || i > B1 + 0.5) continue; D.line(ctx, [[X(i), base], [X(i), base + 4]], D.MUT, 1.2); if (!mob || i % 40 === 0) D.T(ctx, i, X(i), base + 14, {s: 12.2, w: i === MU ? 800 : 600, c: i === MU ? D.INK : D.MUT}); }
      function losange(x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); }
      var rows = [["écart-type s", s, D.BLUE, D.BLUE, 1], ["erreur standard ES", se, D.ORANGE, D.OTX, se < 1 ? 2 : 1], ["IC à 95 %", tt * se, D.RED, D.RED, se < 1 ? 2 : 1]];
      if (!prem) rows.forEach(function(q, j){ var y = yr + j * pc, l = X(m + q[1]) - X(m - q[1]), al = j === 2 ? 1 - D.u(kz, 0, 0.5) : 1; if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; D.T(ctx, q[0], 22, y, {s: 14, w: 800, c: q[3], a: "left", halo: true}); if (!act) D.T(ctx, "± " + D.fx(q[1], q[4]), W - 22, y, {s: 16, w: 800, c: q[3], a: "right", halo: true});
        if (j === 1 && on && n > 25 && t < TE) D.barre(ctx, X(m - X0.e[0]), X(m + X0.e[0]), y + 15, 20, W - 20, D.rgba(D.ORANGE, 0.35), 5, 6);   /* rappel : ± ES à 25 patients */
        D.barre(ctx, X(m - q[1]), X(m + q[1]), y + 15, 20, W - 20, q[2], 5, 6); if (l > 26 && !act){ D.raw(ctx, function(){ D.disc(ctx, X(m), y + 15, 4.6, dk ? "#0d1421" : "#ffffff"); }); D.disc(ctx, X(m), y + 15, 3.3, q[2]); } ctx.restore(); });
      if (!prem && kz < 0.5){ var ym = yr + 3 * pc; ctx.save(); ctx.globalAlpha = 1 - 2 * kz; D.fit(ctx, ["moyenne de cet échantillon", "sa moyenne"], 22, ym, W * 0.44, {s: 14, w: 800, c: D.INK, a: "left", halo: true}); D.T(ctx, D.fx(m, 1), W - 22, ym, {s: 16, w: 800, a: "right", halo: true}); losange(X(m), ym + 17, 6.4, 7.5, D.INK); ctx.restore(); }
      /* pile des moyennes : un losange par échantillon, sous la barre ± ES, à la même échelle */
      if (kz > 0.5){ var es0 = sg.value / Math.sqrt(on ? 25 : n), lw = D.clamp((X(es0) - X(0)) * 1.15, 6, 20) * (mob ? 4 / 3 : 1), bx = {}, hx = 1, L2 = []; ctx.save(); ctx.globalAlpha = 2 * kz - 1; st.moy.forEach(function(v){ var q = Math.round((X(v) - X(MU)) / lw); bx[q] = bx[q] || 0; L2.push([q, bx[q]++]); hx = Math.max(hx, bx[q]); }); var dh = Math.min(lw * 1.35, 140 / hx);
        D.line(ctx, [[L + (R - L) * 0.12, bm], [L + (R - L) * 0.88, bm]], D.MUT, 1.5); L2.forEach(function(q, j){ var der = act && j === mo - 1, u = der ? D.ease(D.u(t - TS[mo - 1], 0.02, 0.36)) : 1; losange(D.lerp(X(st.moy[j]), X(MU) + q[0] * lw, u), D.lerp(yr + pc + 15, bm - (q[1] + 0.5) * dh, u), lw * 0.5, Math.max(1.6, dh * 0.5), der || !on && j === mo - 1 ? D.ORANGE : D.INK); });
        D.fit(ctx, mo > 1 ? ["les " + mo + " moyennes", mo + " moyennes"] : ["les moyennes"], 22, yr + 2 * pc + 5, W * 0.36, {s: 14.5, w: 800, a: "left", halo: true});
        if (mo > 2 && !act){ var sm0 = ST.sd(st.moy), mm = ST.mean(st.moy), xa = X(mm - sm0), xb = X(mm + sm0); D.accolade(ctx, xa, xb, bm + 7, Math.min(16, Math.max(10, (xb - xa) / 2)), D.ORANGE, 2.6); D.fit(ctx, ["écart-type des " + mo + " moyennes : ± " + D.fx(sm0, se < 1 ? 2 : 1) + " mmHg", "écart-type des moyennes : ± " + D.fx(sm0, se < 1 ? 2 : 1)], W / 2, bm + 38, W - 44, {s: 16, w: 800, c: D.OTX}); D.fit(ctx, ["un seul échantillon l'estimait : ES = s/√{" + n + "} ≈ " + D.fx(se, se < 1 ? 2 : 1), "un seul échantillon : s/√{" + n + "} ≈ " + D.fx(se, se < 1 ? 2 : 1)], W / 2, bm + 65, W - 44, {s: 14.5, w: 700}); }
        ctx.restore(); }
      /* ---- s et ES en fonction de n ---- */
      G.gr = null; if (kz < 1){ ctx.save(); ctx.globalAlpha = 1 - D.u(kz, 0, 0.35); var yg = 438, hg = 172, sm = sg.value, tk = [2, 5, 10, 25, 50, 100, 200, 400].filter(function(v){ return !mob || [5, 50, 200].indexOf(v) < 0; }), ym1 = Math.ceil(sm * 1.35 / 5) * 5, pas = ym1 > 20 ? 10 : 5, yt = []; D.card(ctx, 10, yg, W - 20, hg); for (i = 0; i <= ym1; i += pas) yt.push([i, String(i)]);
      var ax = D.plot(ctx, {L: 52, R: W - 44, T: yg + 38, B: 610 - 25, x0: Math.log(1.55), x1: Math.log(NX), y0: 0, y1: ym1, xt: tk.map(function(v){ return [Math.log(v), String(v)]; }), yt: yt}); G.ax = ax; if (kz < 0.3) G.gr = [ax.L, ax.T - 6, ax.R, ax.B + 16];
      D.T(ctx, "mmHg", 22, yg + 16, {s: 13, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, ["nombre de patients n (échelle logarithmique)", "nombre de patients n (éch. log.)", "patients n (éch. log.)"], W - 22, yg + 16, W - 100, {s: 13, w: 700, c: D.MUT, a: "right"});
      function th(f){ var P = []; for (var q = 0; q <= 60; q++){ var lx = Math.log(2) + (Math.log(NX) - Math.log(2)) * q / 60; P.push([ax.X(lx), ax.Y(f(Math.exp(lx)))]); } return P; }
      D.line(ctx, th(function(){ return sm; }), D.rgba(D.BLUE, 0.4), 1.8, [5, 4]); D.line(ctx, th(function(v){ return sm / Math.sqrt(v); }), D.rgba(D.ORANGE, 0.55), 1.8, [5, 4]);
      if (!prem){ var csn = st.cs, n1 = n, s1 = s, SD1 = function(v){ return sm * csn[v]; }, P1 = [], P2 = []; for (i = 2; i <= n1; i += i < 40 ? 1 : i < 120 ? 2 : 5){ P1.push([ax.X(Math.log(i)), ax.Y(Math.min(ym1 * 1.02, SD1(i)))]); P2.push([ax.X(Math.log(i)), ax.Y(Math.min(ym1 * 0.92, SD1(i) / Math.sqrt(i)))]); } P1.push([ax.X(Math.log(n1)), ax.Y(Math.min(ym1 * 1.02, s1))]); P2.push([ax.X(Math.log(n1)), ax.Y(Math.min(ym1 * 0.92, s1 / Math.sqrt(n1)))]);
        D.line(ctx, P1, D.BLUE, 3); D.line(ctx, P2, D.ORANGE, 3); var xn = ax.X(Math.log(n1)); D.dot(ctx, xn, ax.Y(Math.min(ym1, s1)), D.BLUE, 6); D.dot(ctx, xn, ax.Y(Math.min(ym1 * 0.92, s1 / Math.sqrt(n1))), D.ORANGE, 6); if (!on) D.appel(ctx, xn, ax.Y(Math.min(ym1, s1)), 8, D.BLUE, st.T); }
      var xs = ax.X(Math.log(150)); D.T(ctx, "σ", ax.R + 17, ax.Y(sm), {s: 14, w: 800, c: D.BLUE}); D.T(ctx, "σ/√{n}", xs, ax.Y(sm / Math.sqrt(150)) - 17, {s: 14, w: 800, c: D.OTX, halo: true}); ctx.restore(); }
      V.end();
      var lo = m - tt * se, hi = m + tt * se, inc = lo <= MU && MU <= hi, di = 1; while (!inc && di < 4 && +lo.toFixed(di) <= MU && MU <= +hi.toFixed(di)) di++;
      ro.set(0, prem ? "—" : D.fx(s, 1) + " mmHg"); ro.set(1, prem ? "—" : D.fx(se, 2) + " mmHg"); ro.set(2, prem ? "—" : D.fx(lo, di) + " à " + D.fx(hi, di)); ro.set(3, prem ? "—" : D.fx(tt, 3));
      var dehors = 0; for (i = 0; i < n; i++) if (Math.abs(sg.value * st.z[i]) > 60) dehors++; if (on) nt("Données fictives, tirées dans une population de moyenne μ = 120 mmHg (pointillé vertical) et d'écart-type σ = 15 mmHg. Dans la démo, les échantillons sont toujours les mêmes, choisis pour être représentatifs. Au hasard, avec 25 patients, s va le plus souvent de 11 à 19 mmHg : clique pour le voir." + (t < TE ? "" : " L'ES calculée sur un seul échantillon est une estimation : dans la démo, avec 25 patients, elle va de " + D.fx(Math.min.apply(null, X0.es), 1) + " à " + D.fx(Math.max.apply(null, X0.es), 1) + " selon l'échantillon."));
      else nt((n < 10 ? "Petit n : l'IC utilise le quantile de Student (" + D.fx(tt, 2) + ") et non 1,96. " : "Avec n = " + n + ", l'ES (" + D.fx(se, 2) + ") est " + rac(n) + " fois plus petite que l'écart-type : une barre ± ES donne une impression de faible dispersion. ") + (inc ? "Cet IC contient la vraie moyenne μ = 120." : "Cet IC ne contient pas μ = 120 : avec cette méthode, cela arrive en moyenne à 5 échantillons sur 100.") + (dehors ? " " + (dehors > 1 ? dehors + " patients sortent" : "Un patient sort") + " de l'axe (60 à 180) : " + (dehors > 1 ? "ils sont dessinés" : "il est dessiné") + " au bord." : "") + (mo > 1 ? " Change n pour revenir au graphique." : "") + " Données fictives.", n < 10 || !inc ? "warn" : "ok");
    }
    calcule(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.mv = demo.t < 5 ? 0 : demo.t < TE ? D.u(demo.t, 7.4, 7.9) : 1 - D.u(demo.t, TE, TE + 0.4); st.pl = D.u(demo.t, TE, TE + 0.7); st.zo = st.pl; } else { st.ck += dt; st.mv = D.clamp(st.mv + (nn.value > 40 ? 1 : -1) * dt / 0.4, 0, 1); st.pl = D.clamp(st.pl + (st.moy.length > 1 ? 1 : -1) * dt / 0.6, 0, 1); st.zo = Math.max(0, st.zo - dt / 0.6); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
