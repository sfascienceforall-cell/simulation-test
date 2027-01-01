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
/* Biostatistique BA1 · chapitre 2 : probabilités */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st;
var rng = ST.rng;
function frac(num, den){ return num + "/" + den; }

/* 1 ---------------------------------------------------------------- */
/* <v8 us-c02-frequence> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : chaque essai est un point lâché au hasard sur un disque dont une part p est verte ; la fréquence de points verts se trace en direct, avec six autres séries */
var NM = 5000, NR = 7, GR = 17063, VERT = "#1f9a73", GRIS = "#8fa3bb";   /* graine de la démo : 5 succès sur 10, 36 sur 100, 313 sur 1 000, 1 527 sur 5 000 (p = 0,3), une série ordinaire */
var PTS = (function(){ var L = [], i, q = 1; for (i = 1; i <= NM; i = Math.max(i + 1, Math.round(i * 1.012))) L.push(i); if (L[L.length - 1] !== NM) L.push(NM); return L; })();
SFA.sim({
  id: "us-c02-frequence", ch: "c02", tag: "Loi des grands nombres",
  titre: "La fréquence se stabilise : jusqu'à quand les écarts durent-ils ?",
  resume: "Des points tombent au hasard sur un disque dont 30 % est vert : la fréquence de points verts saute, puis se resserre lentement autour de p.",
  but: "Chaque point est un essai (par exemple un patient traité) : c'est un succès s'il tombe dans la zone verte, dont la part vaut p. Glisse le bord de la zone verte pour changer p, glisse sur le graphique pour revenir en arrière, puis lance une autre série.",
  aRetenir: "La fréquence relative tend vers p quand n grandit (loi des grands nombres). Les fluctuations sont de l'ordre de √(p(1−p)/n) : 100 fois plus d'essais pour 10 fois moins d'écart.",
  piege: "La loi des grands nombres ne « rattrape » pas les écarts passés : après une série de succès, la probabilité du prochain essai reste p. Le nombre de succès en trop peut même grandir pendant que la fréquence se rapproche de p.",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.5;
    var st = {n: 0, go: false, acc: 0, T: 0, wake: 6, drag: "", A: [], R: null, C: [], mx: [], pv: -1, ping: 0}, off = document.createElement("canvas"), OF = {n: 0, key: ""};
    var p = k.slider("Probabilité p de succès", 0.05, 0.95, 0.05, 0.3, "", function(){ stop(); });
    var sp = k.seg("Vitesse", [[15, "lent"], [150, "normal"], [1500, "rapide"]], 150, function(){ stop(); });
    k.button("Lancer / pause", function(){ stop(); if (st.n >= NM) neuf(); st.go = !st.go; st.acc = 0; }, true);
    k.button("+ 10 essais", function(){ stop(); va(st.n + 10); }); k.button("+ 1000", function(){ stop(); va(st.n + 1000); }); k.button("Nouvelle série", function(){ stop(); neuf(); st.go = true; });
    var demo = D.demo(k, start), ro = k.readouts(["Essais n", "Succès", "Fréquence f", "|f − p|"]), nt = D.note(k);
    function stop(){ demo.stop(); st.go = false; st.wake = 6; }
    function va(n){ st.n = D.clamp(n, 0, NM); st.ping = st.T; }
    function neuf(){ tire(Math.floor(Math.random() * 4294967296)); st.n = 0; st.acc = 0; }
    function tire(seed){ var r = ST.rng(seed), q, i; st.A = []; st.R = new Float32Array(NM); for (q = 0; q < NR; q++){ var a = new Float64Array(NM); for (i = 0; i < NM; i++){ a[i] = r(); if (!q) st.R[i] = Math.sqrt(r()); } st.A.push(a); } st.pv = -1; st.seed = seed; }
    /* succès cumulés : un point est un succès si son angle est dans la zone verte */
    function compte(){ if (st.pv === p.value) return; st.pv = p.value; st.C = st.A.map(function(a){ var C = new Uint16Array(NM + 1), i; for (i = 0; i < NM; i++) C[i + 1] = C[i] + (a[i] < st.pv ? 1 : 0); return C; }); st.mx = new Uint16Array(NM + 1); var s = 0, b = 0; for (var i = 0; i < NM; i++){ s = st.A[0][i] < st.pv ? s + 1 : 0; if (s > b) b = s; st.mx[i + 1] = b; } }
    function start(){ st.go = false; p.set(0.3); if (st.seed !== GR) tire(GR); drive(0); }
    /* n se déduit du temps : 10 essais un par un, puis 100, puis 5 000 */
    function drive(t){ var n, L = function(a, b, u){ return Math.round(a * Math.pow(b / a, u)); }; n = t < 3.5 ? Math.min(10, 2 + Math.floor(t / 0.4)) : t < 7.2 ? 10 : t < 9.5 ? L(10, 100, D.u(t, 7.2, 9.4)) : t < 13.2 ? 100 : L(100, NM, D.u(t, 13.2, 16.4)); if (n !== st.n){ st.n = n; st.ping = st.T; } }
    var TI = [[0, "La fréquence va-t-elle se stabiliser ?"],
      [3.7, [["10 essais : ", D.INK], ["50 % de succès", D.RED]], ["la zone verte vaut 30 % : loin du compte, rien d'anormal", "zone verte : 30 % ; rien d'anormal"]],
      [7.2, "Et avec 100 essais ?"],
      [9.6, [["100 essais : ", D.INK], ["36 % de succès", D.RED]], ["l'écart avec les 30 % est passé de 20 à 6 points", "écart : 20 points, puis 6 points"]],
      [13.2, "Et avec 5 000 essais ?"],
      [16.6, [["5 000 essais : ", D.INK], ["30,5 % de succès", D.RED]], ["les 7 séries se resserrent toutes autour de 30 %", "les 7 séries se resserrent vers 30 %"]],
      [20.8, [["Oui", D.GREEN], [", mais sans rien rattraper", D.INK]], ["succès en trop : 2 sur 10, 6 sur 100, 27 sur 5 000", "en trop : 2 sur 10, puis 27 sur 5 000"]]];
    /* bandeau : sans sous-titre, le titre est centré en hauteur */
    function tete(ctx, W, big, small){ if (small) return D.head(ctx, W, big, small); var s = W < 420 ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); if (big.length > 30 && D.tw(ctx, big, s, 800) > W - 46){ var m = big.split(" "), L = ["", ""]; m.forEach(function(w){ L[L[1] || L[0].length + w.length > big.length * 0.58 ? 1 : 0] += w + " "; }); D.fit(ctx, L[0].trim(), 24, 34, W - 46, {s: 21.5, w: 800, a: "left"}); D.fit(ctx, L[1].trim(), 24, 60, W - 46, {s: 21.5, w: 800, a: "left"}); return; } D.T(ctx, big, 24, 47, {s: s, w: 800, a: "left"}); }
    /* ---- gestes ---- */
    function pdisq(q){ var a = Math.atan2(q.x - G.cx, G.cy - q.y) / (2 * Math.PI); if (a < 0) a += 1; return a; }
    c.pointer(function(type, z){ var q = V.pt(z); if (type !== "move") st.wake = 6; if (!G.ax) return; var ar = Math.hypot(q.x - G.hp[0], q.y - G.hp[1]) < 23, gr = q.x > G.ax.L - 12 && q.x < G.ax.R + 12 && q.y > G.ax.T - 8 && q.y < G.ax.B + 20;
      if (type === "move"){ c.cv.style.cursor = ar ? "grab" : gr ? "ew-resize" : "default"; return; }
      if (type === "down"){ st.drag = ar ? "p" : gr ? "n" : ""; if (st.drag) stop(); }
      if ((type === "down" || type === "drag") && st.drag === "n") va(Math.round(Math.pow(NM, D.clamp(G.ax.ix(q.x), 0, 1)))); if (type === "drag" && st.drag === "p"){ var v = pdisq(q); if (Math.abs(v - p.value) < 0.5) p.set(D.clamp(Math.round(v * 20) / 20, 0.05, 0.95)); }
      if (type === "up") st.drag = ""; k.redraw(); });
    /* points accumulés sur un canevas à part : on n'ajoute que les nouveaux */
    function taille(n, r){ return (n <= 30 ? 4 : n <= 300 ? 3 : n <= 1500 ? 2 : 1.25) * r / 100; }
    function nuage(ctx, r){ var dk = D.dk(ctx), e = 2, tp = taille(st.n, r), key = [r, dk, st.pv, tp, st.seed].join(), g = off.getContext("2d"), i, w = Math.ceil(2 * r * e) + 4; if (key !== OF.key || st.n < OF.n){ off.width = off.height = w; OF.key = key; OF.n = 0; } g.setTransform(e, 0, 0, e, w / 2, w / 2);
      for (i = OF.n; i < st.n; i++){ var a = st.A[0][i] * 2 * Math.PI, d = st.R[i] * (r - 5); g.fillStyle = st.A[0][i] < st.pv ? (dk ? "#d8fff0" : "#0a5a41") : (dk ? "#c3d2e6" : "#3e4f66"); g.globalAlpha = tp < 2 ? 0.72 : 0.9; g.beginPath(); g.arc(Math.sin(a) * d, -Math.cos(a) * d, tp, 0, 6.2832); g.fill(); } OF.n = st.n; D.raw(ctx, function(){ ctx.drawImage(off, G.cx - w / 2 / e, G.cy - w / 2 / e, w / e, w / e); }); }
    function poignee(ctx, x, y, col, an){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, 12, D.dk(ctx) ? "#0d1421" : "#ffffff"); ctx.restore(); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.2832); ctx.stroke(); ctx.fillStyle = cn; ctx.save(); ctx.translate(x, y); ctx.rotate(an); [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(s * 8, 0); ctx.lineTo(s * 2.2, -4.6); ctx.lineTo(s * 2.2, 4.6); ctx.closePath(); ctx.fill(); }); ctx.restore(); }); }
    function f3(v){ return D.fx(v, 3); }
    function render(){
      compte(); var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n = st.n, pv = p.value, s = st.C[0][n], f = n ? s / n : 0, ec = f - pv, et = n ? Math.sqrt(pv * (1 - pv) / n) : 0, ex = s - n * pv, i, P2 = D.fx(pv, 2), N = D.fx(n, 0);
      /* ---- bandeau ---- */
      if (on){ var h = D.titre(t, TI); tete(ctx, W, h[1], h[2]); }
      else if (!n) D.head(ctx, W, "Zone verte : p = " + P2, ["clique « Lancer » : les points tombent au hasard", "clique « Lancer »"]);
      else D.head(ctx, W, [[N + (n > 1 ? " essais : " : " essai : "), D.INK], ["f" + D.sg(f, 3) + f3(f), D.RED]], ["p = " + P2 + " ; écart" + D.sg(ec, 3) + f3(Math.abs(ec)) + " ; écart typique" + D.sg(et, 3) + f3(et), "écart à p" + D.sg(ec, 3) + f3(Math.abs(ec)) + " ; typique" + D.sg(et, 3) + f3(et)]);
      /* ---- disque ---- */
      var y0 = 90, hA = 244, r = mob ? 84 : 98, cx = mob ? 110 : 142, cy = y0 + hA / 2 + 1, a1 = pv * 2 * Math.PI, ang = a1 - Math.PI / 2; G.cx = cx; G.cy = cy; D.card(ctx, 10, y0, W - 20, hA);
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; } D.disc(ctx, cx, cy, r + 8, dk ? "#33486b" : "#dfe7f1"); ctx.restore(); ctx.fillStyle = D.lin(ctx, cx - r, cy - r, cx + r, cy + r, dk ? [[0, "#5b76a3"], [1, "#22314c"]] : [[0, "#ffffff"], [1, "#b4c3d6"]]); ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, 6.2832); ctx.fill();
        D.disc(ctx, cx, cy, r, dk ? "#3b4c68" : "#d3dce8"); ctx.fillStyle = dk ? "#16785a" : "#62c9a2"; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, ang); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.rad(ctx, cx - r * 0.3, cy - r * 0.4, r * 0.1, r * 1.5, [[0, "rgba(255,255,255," + (dk ? 0.1 : 0.34) + ")"], [0.6, "rgba(255,255,255,0)"], [1, "rgba(10,20,40,.16)"]]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.fill(); });
      nuage(ctx, r); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#dfe8f6" : "#ffffff"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); ctx.stroke(); });
      if (n && n <= 60){ var a = st.A[0][n - 1] * 2 * Math.PI, d = st.R[n - 1] * (r - 5), px = cx + Math.sin(a) * d, py = cy - Math.cos(a) * d, u = D.clamp((st.T - st.ping) / 0.45, 0, 1), okk = st.A[0][n - 1] < pv; ctx.save(); ctx.strokeStyle = okk ? D.GREEN : D.INK; ctx.globalAlpha = 1 - 0.55 * u; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(px, py, 7 + 16 * (1 - u), 0, 6.2832); ctx.stroke(); ctx.restore(); }
      G.hp = [cx + Math.cos(ang) * (r + 4), cy + Math.sin(ang) * (r + 4)]; poignee(ctx, G.hp[0], G.hp[1], D.GREEN, ang + Math.PI / 2); if (!on) D.appel(ctx, G.hp[0], G.hp[1], 13, D.GREEN, st.T);
      /* ---- compteurs ---- */
      var xl = mob ? 216 : 282, xr = W - 24, lg = xr - xl, ys = y0 + 34; function lig(y, L, v, col, sz){ D.fit(ctx, L, xl, y, lg - D.tw(ctx, v, sz, 800) - 8, {s: mob ? 13 : 14.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, v, xr, y, {s: sz, w: 800, c: col, a: "right"}); }
      lig(ys, ["zone verte : p", "p (vert)"], P2, D.GREEN, mob ? 16 : 18); lig(ys + 32, ["essais n", "essais"], N, D.INK, mob ? 16 : 18); lig(ys + 64, ["succès", "succès"], D.fx(s, 0), D.GREEN, mob ? 16 : 18);
      D.raw(ctx, function(){ D.line(ctx, [[xl, ys + 83], [xr, ys + 83]], dk ? "rgba(130,160,210,.25)" : "rgba(19,35,58,.13)", 1); });
      D.T(ctx, n ? f3(f) : "?", xr, ys + 110, {s: mob ? 29 : 36, w: 800, c: D.RED, a: "right"}); D.fit(ctx, ["fréquence f", "f"], xl, ys + 111, lg - (mob ? 82 : 102), {s: mob ? 15 : 15.5, w: 800, c: D.RED, a: "left"});
      if (n){ var x1 = Math.abs(ex) < 0.05 ? "0" : (ex > 0 ? "+ " : "− ") + D.nz(Math.abs(ex), 1), x2 = D.fx(n * pv, Math.abs(n * pv - Math.round(n * pv)) < 1e-6 ? 0 : 1); lig(ys + 145, ["attendu : n·p", "n·p"], x2, D.INK, mob ? 15 : 17); lig(ys + 175, ["succès en trop", "en trop"], x1, D.OTX, mob ? 15 : 17); }
      /* ---- graphique ---- */
      var yg = y0 + hA + 8; D.card(ctx, 10, yg, W - 20, VH - 10 - yg); var ly = [0, 0.2, 0.4, 0.6, 0.8, 1], LN = Math.log(NM), ax = D.plot(ctx, {L: 50, R: W - 30, T: yg + 36, B: VH - 36, x0: 0, x1: 1, y0: 0, y1: 1, xt: [1, 10, 100, 1000, 5000].map(function(v){ return [Math.log(v) / LN, D.fx(v, 0)]; }), yt: ly.map(function(v){ return [v, D.nz(v, 1)]; })}); G.ax = ax;
      D.T(ctx, "fréquence f", 22, yg + 17, {s: 13.5, w: 800, c: D.RED, a: "left"}); D.fit(ctx, ["nombre d'essais n (échelle logarithmique)", "essais n (échelle log.)"], W - 22, yg + 17, W - 150, {s: 13, w: 700, c: D.MUT, a: "right"});
      function X(m){ return ax.X(Math.log(m) / LN); }
      var hh = [], bb = []; for (i = 0; i <= 90; i++){ var m = Math.exp(LN * i / 90), e2 = 2 * Math.sqrt(pv * (1 - pv) / m); hh.push([X(m), ax.Y(Math.min(1, pv + e2))]); bb.unshift([X(m), ax.Y(Math.max(0, pv - e2))]); } D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.BLUE), dk ? 0.2 : 0.12); ctx.beginPath(); hh.concat(bb).forEach(function(q, j){ j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); });
      function trace(C, col, w){ var P = [], j; for (j = 0; j < PTS.length && PTS[j] <= n; j++) P.push([X(PTS[j]), ax.Y(C[PTS[j]] / PTS[j])]); P.push([X(n), ax.Y(C[n] / n)]); D.line(ctx, P, col, w); }
      if (n) for (i = 1; i < NR; i++) trace(st.C[i], D.rgba(D.BLUE, 0.42), 1.4); D.line(ctx, [[ax.L, ax.Y(pv)], [ax.R, ax.Y(pv)]], D.GREEN, 2, [7, 5]);
      if (n){ trace(st.C[0], D.RED, 3); var xn = X(n), yn = ax.Y(f); D.line(ctx, [[xn, ax.B], [xn, ax.T]], D.rgba(D.RED, 0.35), 1.2, [3, 4]); D.dot(ctx, xn, yn, D.RED, 7); if (!on) D.appel(ctx, xn, yn, 9, D.RED, st.T + 0.5); }
      var fin = on ? D.u(t, 20.8, 21.4) : 0; if (fin){ ctx.save(); ctx.globalAlpha = fin; [10, 100, NM].forEach(function(m, j){ var e = st.C[0][m] - m * pv, xm = X(m), ym = ax.Y(st.C[0][m] / m); D.dot(ctx, xm, ym, D.ORANGE, 6.5); D.T(ctx, "+ " + D.nz(e, 1), xm - (j === 2 ? 4 : 0), ym - 19, {s: 17, w: 800, c: D.OTX, halo: true}); }); ctx.restore(); }
      /* légende : du côté où la place est libre */
      var ha = pv <= 0.5, yl = ha ? ax.T + 12 : ax.B - 52, xs = ax.R - 6, LG = [["ta série", D.RED, 3], ["6 autres séries", D.BLUE, 1.6], ["p ± 2 écarts typiques", D.BLUE, 0]]; LG.forEach(function(q, j){ var y = yl + j * 19, w = D.tw(ctx, q[0], 13, 700); D.T(ctx, q[0], xs, y, {s: 13, w: 700, c: q[1], a: "right", halo: true}); if (q[2]) D.line(ctx, [[xs - w - 26, y], [xs - w - 7, y]], q[1], q[2]); else D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.BLUE), 0.28); ctx.fillRect(xs - w - 26, y - 6, 19, 12); }); });
      D.T(ctx, "p = " + P2, ax.R - 4, ax.Y(pv) + (ha && ax.Y(pv) < ax.B - 32 || ax.Y(pv) < ax.T + 32 ? 1 : -1) * Math.max(15, (ax.B - ax.T) * 2 * Math.sqrt(pv * (1 - pv) / NM) + 14), {s: 14, w: 800, c: D.GREEN, a: "right", halo: true});
      V.end();
      ro.set(0, N); ro.set(1, n ? D.fx(s, 0) : "—"); ro.set(2, n ? f3(f) : "—"); ro.set(3, n ? f3(Math.abs(ec)) : "—");
      var se = " Plus longue suite de succès : " + st.mx[n] + ", et le prochain essai garde la même probabilité p."; if (!n) nt("Chaque point tombe n'importe où sur le disque, avec la même chance partout. La zone verte occupe une part p = " + P2 + " de l'aire : c'est la probabilité d'un succès.");
      else nt((on ? "" : "Après " + N + (n > 1 ? " essais" : " essai") + ", écart typique attendu : √(p(1 − p)/n)" + D.sg(et, 4) + D.fx(et, 4) + " ; écart observé" + D.sg(ec, 4) + D.fx(Math.abs(ec), 4) + (Math.abs(ec) > 2 * et + 1e-9 ? ", hors du couloir : cela arrive pour environ une série sur vingt." : ", dans le couloir de ± 2 écarts typiques.")) + (on ? "Couloir bleu : p ± 2 écarts typiques, avec un écart typique √(p(1 − p)/n)." : "") + se, n && Math.abs(ec) > 2 * et + 1e-9 ? "warn" : "ok");
    }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 1.5); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.go){ st.acc += dt * sp.value; var m = Math.floor(st.acc); if (m){ st.acc -= m; va(st.n + m); } if (st.n >= NM) st.go = false; st.wake = 6; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c02-frequence> */

/* 2 ---------------------------------------------------------------- */
/* <v8 us-c02-venn> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : le carré d'aire 1 devient un bac de verre ; la cloison sépare A et non A, le liquide est B ; mêmes niveaux = indépendants ; cloison retirée, le niveau commun est P(B) */
var CV = "#6a3fcb", CO = "#d07a12";   /* liquide : violet dans A, orange dans non A (mêmes teintes la nuit, texte blanc dessus) */
SFA.sim({
  id: "us-c02-venn", ch: "c02", tag: "Événements",
  titre: "Union, intersection, incompatibles ou indépendants ?",
  resume: "Un bac d'aire 1, une cloison entre A et non A, un liquide pour B : mêmes niveaux des deux côtés, A et B sont indépendants.",
  but: "La largeur de chaque compartiment est P(A) ou P(non A), le niveau du liquide est P(B|A) à gauche et P(B|non A) à droite : chaque surface est donc une probabilité. Glisse la cloison et les deux niveaux, clique une zone pour lire son aire, retire la cloison pour voir P(B).",
  aRetenir: "P(A∪B) = P(A) + P(B) − P(A∩B). Incompatibles : P(A∩B) = 0. Indépendants : P(A∩B) = P(A)·P(B), c'est-à-dire P(B|A) = P(B|non A) : mêmes niveaux.",
  piege: "Incompatibles et indépendants sont presque l'opposé : deux événements incompatibles de probabilités non nulles sont dépendants (si A arrive, B n'arrive pas).",
  build: function(k, S){
    var VH = 620, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27.5;
    var st = {T: 0, wake: 6, am: 1, l1: 0, l0: 0, off: false, tc: 9, lift: 0, f: 1, drag: "", z: "", x1: 0.5, x0: 0.5};
    var chg = function(){ stop(); remet(); };
    var pa = k.slider("P(A)", 0.05, 0.95, 0.01, 0.4, "", chg), b1 = k.slider("P(B | A)", 0, 1, 0.01, 0.5, "", chg), b0 = k.slider("P(B | non A)", 0, 1, 0.01, 0.5, "", chg);
    var sg = k.seg("Montrer", [[0, "tout"], [1, "A∩B"], [2, "A∪B"], [3, "P(A|B)"]], 0, function(){ stop(); st.z = ""; });
    var bt = k.button("Retirer ou remettre la cloison", function(){ stop(); st.off = !st.off; st.tc = 0; st.z = ""; }, true);
    k.button("Rendre indépendants", function(){ stop(); remet(); b0.set(b1.value); }); k.button("Rendre incompatibles", function(){ stop(); remet(); b1.set(0); });
    var demo = D.demo(k, start), ro = k.readouts(["P(A∩B)", "P(A∪B)", "P(A|B)", "P(A)·P(B)"]), nt = D.note(k);
    function remet(){ if (st.off){ st.off = false; st.tc = 0; } st.z = ""; st.wake = 6; }
    function stop(){ if (demo.on){ var h = st.lift > 0.5; st.off = h; st.tc = 9; st.x1 = b1.value; st.x0 = b0.value; sg.set(0); } demo.stop(); st.wake = 6; }
    function start(){ st.z = ""; sg.set(0); pa.set(0.4); drive(0); }
    /* cloison : soulevée en 0,6 s ; les niveaux oscillent puis rejoignent P(B), le volume de liquide est conservé */
    function mel(s){ if (s < 0.3) return 1; var q = s - 0.3; return Math.exp(-2.6 * q) * Math.cos(5.5 * q); }
    function drive(t){ var e = D.ease, a = e(D.u(t, 0.2, 1.7)), m = e(D.u(t, 8.5, 10)), n = e(D.u(t, 22.1, 23.5)); st.x1 = 0.5 * a + 0.3 * m - 0.8 * n; st.x0 = 0.5 * a - 0.2 * m + 0.2 * n; b1.set(Math.round(st.x1 * 100) / 100); b0.set(Math.round(st.x0 * 100) / 100);
      var s = t - 14.2; st.lift = s < 0 ? 0 : t < 18 ? e(s / 0.6) : 1 - e(D.u(t, 18, 18.6)); st.f = s < 0 ? 1 : t < 18 ? mel(s) : e(D.u(t, 18.3, 19)); sg.set(t >= 5.2 && t < 8.3 ? 1 : t >= 10.2 && t < 14 ? 3 : t >= 19 && t < 22 ? 2 : 0); }
    function titre(t){ return D.titre(t, [[0, "A et B : indépendants ?", ["un bac d'aire 1 : la cloison sépare A et non A", "la cloison sépare A et non A"]],
      [1.8, [["Mêmes niveaux", D.VI], [" : indépendants"]], ["P(B|A) = P(B|non A) = 0,50 : B ignore la cloison", "P(B|A) = P(B|non A) = 0,50"]],
      [5.2, [["P(A∩B) = 0,4 × 0,5 = 0,20", D.VI]], ["indépendants : on multiplie P(A) par P(B)", "indépendants : P(A) × P(B)"]],
      [8.3, "Et si B est plus fréquent dans A ?", ["le niveau monte à gauche et baisse à droite", "le niveau monte à gauche, baisse à droite"]],
      [10.2, [["P(A|B) = 0,64", D.VI], [" : dépendants"]], ["si B arrive, A passe de 0,40 à 0,64 : part violette du liquide", "si B arrive, A passe de 0,40 à 0,64"]],
      [14, "On retire la cloison", ["le liquide se mélange : à quel niveau ?", "à quel niveau ?"]],
      [15.7, [["P(B) = 0,50", D.OTX]], ["niveau moyen : 0,4 × 0,8 + 0,6 × 0,3", "niveau moyen : 0,4 × 0,8 + 0,6 × 0,3"]],
      [18.9, [["P(A∪B) = 0,4 + 0,5 − 0,32 = 0,58"]], ["A∩B est compté deux fois : on le retire une fois", "on retire A∩B, compté deux fois"]],
      [22, "Et sans aucun B dans A ?", ["le compartiment A se vide : P(A∩B) = 0", "A se vide : P(A∩B) = 0"]],
      [23.6, "Incompatibles, donc dépendants", ["si B arrive, A passe de 0,40 à 0 : c'est l'opposé d'indépendants", "si B arrive, A passe de 0,40 à 0"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (p.x < G.X0 || p.x > G.X0 + G.s || p.y < G.Y0 || p.y > G.Y0 + G.s) return ""; var g = p.x < G.X0 + pa.value * G.s, h = (G.Y0 + G.s - p.y) / G.s; return h < (g ? b1.value : b0.value) ? (g ? "ab" : "b") : g ? "a" : "n"; }
    c.pointer(function(type, z){ var p = V.pt(z), h = "", bd = 23; if (type !== "move") st.wake = 6; if (!G.s) return; [["a", G.ha], ["1", G.h1], ["0", G.h0]].forEach(function(q){ if (!q[1]) return; var d = Math.hypot(p.x - q[1][0], p.y - q[1][1]); if (d < bd){ bd = d; h = q[0]; } }); if (!h && st.lift < 0.1 && Math.abs(p.x - G.xc) < 7 && p.y > G.Y0 && p.y < G.Y0 + G.s) h = "a";
      if (type === "move"){ c.cv.style.cursor = h === "a" ? "ew-resize" : h ? "ns-resize" : zone(p) ? "pointer" : "default"; return; }
      if (type === "down"){ var zz = zone(p); stop(); if (h){ remet(); st.drag = h; st.d = h === "a" ? p.x - G.ha[0] : p.y - (h === "1" ? G.h1 : G.h0)[1]; } else if (zz && !st.off){ sg.set(0); st.z = st.z === zz ? "" : zz; } }
      if (type === "drag" && st.drag){ if (st.drag === "a") pa.set(D.clamp(Math.round((p.x - st.d - G.X0) / G.s * 100) / 100, 0.05, 0.95)); else (st.drag === "1" ? b1 : b0).set(D.clamp(Math.round((G.Y0 + G.s - p.y + st.d) / G.s * 100) / 100, 0, 1)); }
      if (type === "up") st.drag = ""; k.redraw(); });
    function poignee(ctx, x, y, col, vert){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, 12, D.dk(ctx) ? "#0d1421" : "#ffffff"); ctx.restore(); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.2832); ctx.stroke(); ctx.fillStyle = cn; ctx.save(); ctx.translate(x, y); if (vert) ctx.rotate(Math.PI / 2); [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(s * 8, 0); ctx.lineTo(s * 2.2, -4.6); ctx.lineTo(s * 2.2, 4.6); ctx.closePath(); ctx.fill(); }); ctx.restore(); }); }
    function n2(v){ if (Math.abs(v) < 1e-9) return "0"; if (Math.abs(v - 1) < 1e-9) return "1"; return D.fx(v, Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? 2 : 3); }
    function eg(v){ if (Math.abs(v) < 1e-9 || Math.abs(v - 1) < 1e-9) return " = " + n2(v); var d = demo.on || Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? 2 : 3; return D.sg(v, d) + D.fx(v, d); }
    /* liquide de x0 à x1 : surface yf(x) avec des vagues ; couleurs c0 à gauche, c1 à droite (fondu de largeur lg autour de xm) */
    function liquide(ctx, x0, x1, yf, yb, c0, c1, xm, lg, ph){ var i, n = Math.max(2, Math.round((x1 - x0) / 4)), yh = Math.min(yf(x0), yf(x1)), pr = yb - Math.max(yf(x0), yf(x1)), am = Math.min(st.am, Math.max(pr, 2) * 0.35); if (yb - yh < 0.5) return;
      D.raw(ctx, function(){ function bord(dy){ ctx.beginPath(); ctx.moveTo(x0, yb); for (i = 0; i <= n; i++){ var xx = x0 + (x1 - x0) * i / n; ctx.lineTo(xx, Math.min(yb, yf(xx) + dy + am * Math.sin(xx * 0.052 + st.T * 2.6 + ph) + am * 0.5 * Math.sin(xx * 0.093 - st.T * 3.7))); } ctx.lineTo(x1, yb); ctx.closePath(); }
        function teinte(f){ if (c0 === c1) return D.shade(c0, f); var w = x1 - x0, u0 = D.clamp((xm - lg - x0) / w, 0, 1), u1 = D.clamp((xm + lg - x0) / w, 0, 1); return D.lin(ctx, x0, 0, x1, 0, [[0, D.shade(c0, f)], [u0, D.shade(c0, f)], [u1, D.shade(c1, f)], [1, D.shade(c1, f)]]); }
        bord(0); ctx.fillStyle = teinte(0.42); ctx.fill(); bord(5); ctx.fillStyle = teinte(0.06); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, yh, 0, yb, [[0, "rgba(10,16,34,0)"], [1, "rgba(10,16,34,.24)"]]); ctx.fill();
        ctx.save(); ctx.clip(); for (i = 0; i < 9; i++){ var v = (st.T * (0.05 + 0.012 * (i % 4)) + i * 0.371) % 1, bx = x0 + 8 + (x1 - x0 - 16) * ((i * 0.618 + ph * 0.13) % 1) + 2 * Math.sin(st.T * 2 + i), by = yb - v * (yb - yh); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 1.6 + (i % 3) * 0.9, 0, 6.2832); ctx.stroke(); } ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, a = pa.value, r1 = b1.value, r0 = b0.value, pab = a * r1, pb = pab + (1 - a) * r0, pu = a + pb - pab, pagb = pb > 0 ? pab / pb : null, ind = Math.abs(r1 - r0) < 1e-9, imp = pb < 1e-9, mode = sg.value, libre = st.lift > 0.02;
      /* niveaux affichés */
      var pc = a * st.x1 + (1 - a) * st.x0, l1 = pc + (st.x1 - pc) * st.f, l0 = pc + (st.x0 - pc) * st.f;
      var s = Math.round(mob ? W - 84 : D.clamp(W - 96, 236, 346)), X0 = Math.round(mob ? 52 : (W - s) / 2 + 4), Y0 = 148, Yb = Y0 + s, xc = X0 + a * s, y1 = Yb - l1 * s, y0 = Yb - l0 * s;
      G = {s: s, X0: X0, Y0: Y0, xc: xc, ha: st.lift < 0.5 ? [xc, Y0 - 17] : null, h1: libre ? null : [X0 + a * s / 2, y1], h0: libre ? null : [xc + (1 - a) * s / 2, y0]};
      /* ---- bandeau ---- */
      var NZ = {ab: ["A et B", pab, D.VI, "P(A∩B) = P(A)·P(B|A) = " + n2(a) + " × " + n2(r1)], a: ["A sans B", a - pab, D.BLUE, "P(A) − P(A∩B)"], b: ["B sans A", pb - pab, D.OTX, "P(non A)·P(B|non A) = " + n2(1 - a) + " × " + n2(r0)], n: ["ni A, ni B", 1 - pu, D.INK, "1 − P(A∪B)"]};
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.z){ var zz = NZ[st.z]; D.head(ctx, W, [[zz[0] + " : "], [eg(zz[1]).replace(" = ", "").replace(" ≈ ", "≈ "), zz[2]]], [zz[3]]); }
      else if (st.off) D.head(ctx, W, [["P(B)" + eg(pb), D.OTX]], ["niveau commun : " + n2(a) + " × " + n2(r1) + " + " + n2(1 - a) + " × " + n2(r0)]);
      else if (mode === 1) D.head(ctx, W, [["P(A∩B)" + eg(pab), D.VI]], [(ind ? "indépendants : P(A)·P(B) donne la même valeur" : "dépendants : P(A)·P(B)" + eg(a * pb) + " n'est pas P(A∩B)"), (ind ? "égal à P(A)·P(B) : indépendants" : "mais P(A)·P(B)" + eg(a * pb))]);
      else if (mode === 2) D.head(ctx, W, "P(A∪B)" + eg(pu), ["P(A) + P(B) − P(A∩B) : tout A, plus le liquide à droite", "P(A) + P(B) − P(A∩B)"]);
      else if (mode === 3) D.head(ctx, W, imp ? "P(A|B) : pas définie" : [["P(A|B)" + eg(pagb), D.VI]], imp ? ["B est impossible : on ne peut pas diviser par P(B) = 0", "P(B) = 0 : division impossible"] : ["part violette du liquide ; P(A) = " + n2(a) + (ind ? " : B n'apprend rien sur A" : ""), "part violette du liquide ; P(A) = " + n2(a)]);
      else D.head(ctx, W, imp ? "B est impossible" : pab < 1e-9 ? [["Incompatibles", D.RED], [", donc dépendants"]] : ind ? [["Mêmes niveaux", D.VI], [" : indépendants"]] : [["Niveaux différents", D.RED], [" : dépendants"]], imp ? ["plus de liquide : P(B) = 0"] : pab < 1e-9 ? ["P(A∩B) = 0 : si B arrive, A passe de " + n2(a) + " à 0", "si B arrive, A passe de " + n2(a) + " à 0"] : ind ? ["P(B|A) = P(B|non A) = " + n2(r1) + " ; P(A|B) = P(A) = " + n2(a), "P(B|A) = P(B|non A) = " + n2(r1)] : ["P(B|A) = " + n2(r1) + " contre P(B|non A) = " + n2(r0)]);
      /* ---- bac ---- */
      D.card(ctx, 10, 90, W - 20, VH - 100); D.fit(ctx, ["largeur : P(A) et P(non A) ; niveau du liquide : P(B|…)", "largeur : P(A) ; niveau : P(B|…)"], 22, 108, W - 44, {s: 13, w: 700, c: D.MUT, a: "left"});
      D.raw(ctx, function(){ var bl = D.nt(ctx, D.BLUE); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; } D.rr(ctx, X0 - 8, Y0 - 4, s + 16, s + 13, 9); ctx.fillStyle = dk ? "#22324d" : "#f4f8fd"; ctx.fill(); ctx.restore();
        ctx.fillStyle = D.lin(ctx, 0, Y0, 0, Yb, dk ? [[0, "#1a2a45"], [1, "#1a2a45"]] : [[0, "#fbfdff"], [1, "#eef3f9"]]); ctx.fillRect(X0, Y0 - 4, s, s + 4); ctx.save(); ctx.globalAlpha = 1 - st.lift; ctx.fillStyle = D.rgba(bl, dk ? 0.24 : 0.13); ctx.fillRect(X0, Y0 - 4, a * s, s + 4); ctx.restore(); });
      var mx = libre ? D.clamp(1 - Math.abs(st.f) * 1.1, 0, 1) : 0; if (libre){ var lg = 4 + s * 0.5 * (1 - Math.abs(st.f)); liquide(ctx, X0, X0 + s, function(x){ return D.lerp(y1, y0, D.ease((x - xc) / (2 * lg) + 0.5)); }, Yb, D.mix(CV, CO, mx), CO, xc, lg, 0); } else { liquide(ctx, X0, xc, function(){ return y1; }, Yb, CV, CV, 0, 0, 0); liquide(ctx, xc, X0 + s, function(){ return y0; }, Yb, CO, CO, 0, 0, 1.9); }
      /* repère : P(B), le niveau commun sans cloison */
      var yp = Yb - pb * s; if (libre && (!on || t >= 15.7) && !imp){ D.line(ctx, [[X0 + 2, yp], [X0 + s - 2, yp]], D.INK, 1.5, [6, 5]); }
      /* zone mise en valeur */
      if (!libre && (mode || st.z)){ var Zs = {ab: [X0, y1, xc, Yb], a: [X0, Y0 - 2, xc, y1], b: [xc, y0, X0 + s, Yb], n: [xc, Y0 - 2, X0 + s, y0]}, act = st.z ? [st.z] : mode === 1 ? ["ab"] : mode === 2 ? ["ab", "a", "b"] : ["ab", "b"]; D.raw(ctx, function(){ for (var q in Zs) if (act.indexOf(q) < 0){ var z = Zs[q]; ctx.fillStyle = dk ? "rgba(15,25,42,.66)" : "rgba(255,255,255,.7)"; ctx.fillRect(z[0], z[1], z[2] - z[0], z[3] - z[1]); } });
        ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath(); if (!st.z && mode === 2){ ctx.moveTo(X0, Y0); ctx.lineTo(xc, Y0); ctx.lineTo(xc, y0); ctx.lineTo(X0 + s, y0); ctx.lineTo(X0 + s, Yb); ctx.lineTo(X0, Yb); ctx.closePath(); } else if (!st.z && mode === 3){ ctx.moveTo(X0, y1); ctx.lineTo(xc, y1); ctx.lineTo(xc, y0); ctx.lineTo(X0 + s, y0); ctx.lineTo(X0 + s, Yb); ctx.lineTo(X0, Yb); ctx.closePath(); } else { var z1 = Zs[act[0]]; if (z1[3] - z1[1] > 1) ctx.rect(z1[0], z1[1], z1[2] - z1[0], z1[3] - z1[1]); } ctx.stroke(); }
      /* verre : parois, fond, reflets, cloison */
      D.raw(ctx, function(){ var ed = dk ? "#7f9fcc" : "#8ba6c6"; ctx.strokeStyle = ed; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(X0 - 1, Y0 - 9); ctx.lineTo(X0 - 1, Yb + 1); ctx.lineTo(X0 + s + 1, Yb + 1); ctx.lineTo(X0 + s + 1, Y0 - 9); ctx.stroke(); ctx.strokeStyle = D.rgba(ed, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X0 - 8, Y0 - 9); ctx.lineTo(X0 - 8, Yb + 2); ctx.quadraticCurveTo(X0 - 8, Yb + 9, X0, Yb + 9); ctx.lineTo(X0 + s, Yb + 9); ctx.quadraticCurveTo(X0 + s + 8, Yb + 9, X0 + s + 8, Yb + 2); ctx.lineTo(X0 + s + 8, Y0 - 9); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.07 : 0.4) + ")"; ctx.fillRect(X0 + 7, Y0 + 10, 5, s - 26);
        if (st.lift < 0.98){ ctx.save(); ctx.globalAlpha = 1 - D.u(st.lift, 0.5, 0.98); var up = -st.lift * s * 0.55; ctx.beginPath(); ctx.rect(X0 - 30, 84, s + 60, Yb - 84); ctx.clip(); ctx.fillStyle = D.lin(ctx, xc - 3.5, 0, xc + 3.5, 0, dk ? [[0, "#8fb0dc"], [0.45, "#eaf3ff"], [1, "#5f7fae"]] : [[0, "#6d88ab"], [0.45, "#e6eff9"], [1, "#48648a"]]); ctx.fillRect(xc - 3.5, Y0 - 12 + up, 7, s + 12); ctx.restore(); } });
      /* échelle des niveaux */
      [0, 0.5, 1].forEach(function(v){ D.line(ctx, [[X0 - 15, Yb - v * s], [X0 - 10, Yb - v * s]], D.MUT, 1.4); D.T(ctx, D.nz(v, 1), X0 - 18, Yb - v * s, {s: 13, w: 700, c: D.MUT, a: "right"}); });
      /* textes des zones : aire, au milieu de la zone */
      function etiq(x0, x1, ya, yb2, nom, v, col, ev, zq){ var liq = ev; if (ev){ var q0 = on || st.z || mode ? st.z ? [st.z] : mode === 1 ? ["ab"] : 0 : 0; liq = !q0 || q0.indexOf(zq) >= 0; } ev = false; if (liq) return D.raw(ctx, function(){ etiq2(x0, x1, ya, yb2, nom, v, "#ffffff"); }); etiq2(x0, x1, ya, yb2, nom, v, col); }
      function etiq2(x0, x1, ya, yb2, nom, v, col, ev){ var w = x1 - x0 - 10, hh = yb2 - ya, x = (x0 + x1) / 2, t1 = D.pick(ctx, nom, 15, 800, w), vv = on ? D.fx(v, 2) : n2(v), big = mob ? 21 : 25; if (D.tw(ctx, t1, 15, 800) > w || hh < 27) return; if (hh > 54 && D.tw(ctx, vv, big, 800) < w){ D.T(ctx, t1, x, (ya + yb2) / 2 - 13, {s: 15, w: 800, c: col, halo: ev}); D.T(ctx, vv, x, (ya + yb2) / 2 + 12, {s: big, w: 800, c: col, halo: ev}); } else if (D.tw(ctx, t1 + " " + vv, 14, 800) < w) D.T(ctx, t1 + " " + vv, x, (ya + yb2) / 2, {s: 14, w: 800, c: col, halo: ev}); }
      function niv(x, y, w, txt, col){ if (libre) return; var t1 = D.pick(ctx, txt, 14, 800, w - 12), tw = D.tw(ctx, t1, 14, 800); if (tw > w - 4) return 0; var haut = y - Y0 > 40; D.tag(ctx, t1, x, haut ? y - 26 : y + 27, {s: mob ? 13 : 14, c: col}); return haut ? -1 : 1; }
      if (!libre){ var w1 = a * s, w0 = (1 - a) * s, v1 = on && t < 1.8, e1 = v1 ? -1 : niv(G.h1[0], y1, w1, ["P(B|A) = " + n2(r1), n2(r1)], D.VI), e0 = v1 ? -1 : niv(G.h0[0], y0, w0, ["P(B|non A) = " + n2(r0), n2(r0)], D.OTX);
        etiq(X0, xc, Y0 + 4, y1 - (e1 < 0 ? 40 : 14), ["A sans B"], a - pab, D.BLUE); etiq(xc, X0 + s, Y0 + 4, y0 - (e0 < 0 ? 40 : 14), ["ni A, ni B", "ni A ni B"], 1 - pu, D.MUT); etiq(X0, xc, y1 + (e1 > 0 ? 40 : 14), Yb - 3, ["A et B"], pab, D.VI, true, "ab"); etiq(xc, X0 + s, y0 + (e0 > 0 ? 40 : 14), Yb - 3, ["B sans A"], pb - pab, D.OTX, true, "b"); poignee(ctx, G.h1[0], y1, D.VI, 1); poignee(ctx, G.h0[0], y0, D.OTX, 1); }
      else { var ok = on ? t >= 15.7 : Math.abs(st.f) < 0.03; if (!imp) D.T(ctx, ok ? "P(B)" + eg(pb) : "P(B) = ?", X0 + s / 2, yp - 24 > Y0 + 8 ? yp - 24 : yp + 28, {s: 22, w: 800, c: D.OTX, halo: true}); }
      if (G.ha && !(on && t < 1)) poignee(ctx, xc, G.ha[1], D.BLUE);
      if (!on && !st.off && !st.drag){ D.appel(ctx, xc, G.ha ? G.ha[1] : 0, 13, D.BLUE, st.T); if (G.h1){ D.appel(ctx, G.h1[0], y1, 13, D.VI, st.T + 0.4); D.appel(ctx, G.h0[0], y0, 13, D.ORANGE, st.T + 0.8); } }
      /* largeurs des compartiments */
      var ya = Yb + 24, ta = "A : " + n2(a), tn = "non A : " + n2(1 - a), wa = D.tw(ctx, ta, 15, 800), wn = D.tw(ctx, tn, 15, 800), xa = X0 + a * s / 2, xn = D.clamp(xc + (1 - a) * s / 2, 0, W - 22 - wn / 2); D.T(ctx, ta, Math.max(22 + wa / 2, xa), ya, {s: 15, w: 800, c: D.BLUE}); D.T(ctx, tn, xn, ya, {s: 15, w: 800, c: D.MUT});
      /* ---- calculs ---- */
      var q0 = ya + 15, hq = (VH - 16 - q0) / 3, sz = mob ? 16.5 : 15.5, sous = ["l'aire violette", "tout le compartiment A, plus le liquide à droite", "la part violette dans le liquide"], vu = function(x){ return !on || t >= x; }, L3 = [
        vu(5.2) ? [["P(A∩B) = ", D.VI], [n2(a) + " × " + n2(r1) + eg(pab), D.VI]] : [["P(A∩B) = ?", D.MUT]],
        vu(18.9) ? [["P(A∪B) = ", D.INK], [n2(a) + " + " + n2(pb) + " − " + n2(pab) + eg(pu), D.INK]] : [["P(A∪B) = ?", D.MUT]],
        vu(10.2) ? imp ? [["P(A|B) : pas définie, P(B) = 0", D.MUT]] : [["P(A|B) = ", D.VI], [n2(pab) + "/" + n2(pb) + eg(pagb), D.VI], [" ; P(A) = " + n2(a), D.BLUE]] : [["P(A|B) = ?", D.MUT]]];
      L3.forEach(function(q, i){ var y = q0 + (i + 0.5) * hq - (hq > 40 ? 8 : 0), z = sz; while (z > 12.4 && D.segW(ctx, q, z) > W - 48) z -= 0.3; var xs = mob ? 24 : Math.max(24, X0 - 8); if (mode === i + 1) D.raw(ctx, function(){ D.rr(ctx, xs - 9, y - 11.5, Math.min(W - xs - 6, D.segW(ctx, q, z) + 18), 23, 7); ctx.fillStyle = dk ? "rgba(140,110,240,.22)" : "rgba(98,54,196,.10)"; ctx.fill(); }); D.seg(ctx, q, xs, y, z, "left"); if (hq > 40 && vu([5.2, 18.9, 10.2][i])) D.fit(ctx, [sous[i]], xs, y + 20, W - 48, {s: 13, w: 700, c: D.MUT, a: "left"}); });
      V.end();
      ro.set(0, vu(5.2) ? n2(pab) : "?"); ro.set(1, vu(18.9) ? n2(pu) : "?"); ro.set(2, !vu(10.2) ? "?" : pagb == null ? "—" : n2(pagb)); ro.set(3, vu(5.2) ? n2(a * pb) : "?");
      if (on && t < 1.8) nt("Exemple : A = « fumer », B = « tousser » (valeurs d'exemple). L'aire totale du bac vaut 1, la probabilité de tous les cas réunis.");
      else if (libre) nt("Sans cloison, le liquide se répartit sur toute la largeur : son niveau est P(B) = P(A)·P(B|A) + P(non A)·P(B|non A), la formule des probabilités totales.");
      else if (imp) nt("P(B) = 0 : B n'arrive jamais. Remets du liquide dans un des deux compartiments.");
      else if (pab < 1e-9) nt("Incompatibles : A et B ne peuvent pas arriver ensemble, il n'y a plus de liquide violet. Ils sont dépendants : P(A|B) = 0, alors que P(A) = " + n2(a) + ".", "warn");
      else if (on && t < 8.3) nt("Indépendants : le liquide est au même niveau des deux côtés. Que A arrive ou non, la probabilité de B reste 0,50.", "ok");
      else if (on && t < 10.2) nt("Les deux niveaux ne sont plus les mêmes : la probabilité de B dépend maintenant de A.");
      else if (ind) nt("Indépendants : le liquide est au même niveau des deux côtés, P(A|B) = P(A) = " + n2(a) + ". Savoir que B arrive ne change rien à la probabilité de A. Retire la cloison : rien ne bouge.", "ok");
      else nt("Dépendants : P(A|B)" + eg(pagb) + (pagb > a ? ", plus que " : ", moins que ") + "P(A) = " + n2(a) + " : B " + (pagb > a ? "favorise" : "défavorise") + " A. Sans la cloison, le niveau commun serait P(B)" + eg(pb) + ".", "warn");
    }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 1.5); render(); });
    k.loop(function(){ var dt = tick(), o1 = st.x1, o0 = st.x0, of = st.f; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var e = Math.min(1, dt * 16); st.x1 += (b1.value - st.x1) * e; st.x0 += (b0.value - st.x0) * e; if (Math.abs(b1.value - st.x1) < 5e-4) st.x1 = b1.value; if (Math.abs(b0.value - st.x0) < 5e-4) st.x0 = b0.value; st.tc += dt; if (st.off){ st.lift = D.ease(st.tc / 0.6); st.f = st.tc > 3.4 ? 0 : mel(st.tc); } else { st.lift = Math.min(st.lift, 1 - D.ease(st.tc / 0.5)); st.f = Math.max(st.f, D.ease(D.u(st.tc, 0.2, 0.7))); if (st.tc > 0.7){ st.f = 1; st.lift = 0; } } }
      var mv = (Math.abs(st.x1 - o1) + Math.abs(st.x0 - o0) + Math.abs(st.f - of) * 0.5) / Math.max(dt, 0.001); st.am = Math.min(5, Math.max(1.1, st.am * Math.exp(-1.8 * dt) + mv * dt * 9)); if (!demo.on && !st.drag && st.am > 1.2) st.wake = Math.max(st.wake, 1);
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c02-venn> */

/* 3 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : l'urne se vide sous les yeux ; les urnes sont les nœuds de l'arbre, on multiplie en descendant, on additionne les feuilles ; puis 500 paires tombent dans l'arbre */
var RG = "#c8372d", BL = "#1a5fa8";
SFA.sim({
  id: "us-c02-arbre", ch: "c02", tag: "Arbre",
  titre: "Arbre de probabilités : avec ou sans remise",
  resume: "Deux boules tirées d'une urne : le contenu de l'urne change après le premier tirage, l'arbre se construit, puis 500 tirages le vérifient.",
  but: "Clique une boule de l'urne pour la tirer, puis une boule de l'urne suivante : ta paire descend l'arbre. Clique une paire du bas pour revoir son calcul. Tire 500 paires et compare la fréquence observée au résultat du calcul.",
  aRetenir: "Le long d'un chemin, on multiplie les probabilités conditionnelles ; entre chemins, on additionne. Sans remise, la 2e probabilité dépend du 1er résultat.",
  piege: "Sans remise, la probabilité que la 2e boule soit rouge vaut quand même R/(R + B) tant qu'on n'a pas regardé la 1re : par symétrie, l'ordre ne compte pas.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30, NB = 500;
    var R = k.slider("Boules rouges R", 1, 10, 1, 5, "", neuf), B = k.slider("Boules bleues B", 1, 10, 1, 3, "", neuf);
    var rem = k.toggle("Avec remise", false, neuf);
    k.button("Tirer 1 paire", function(){ libre(); lance(); }, true); k.button("Tirer 500 paires", function(){ libre(); flot(NB); }); k.button("Effacer", neuf);
    var demo = D.demo(k, start);
    var ro = k.readouts(["P(2 rouges)", "P(1 de chaque)", "P(2 bleues)", "P(2e rouge)"]), nt = D.note(k);
    /* g : croissance de l'arbre (0 à 4) ; p1, p2 : premier et second tirage en cours ; sel : chemin mis en avant ; cnt : paires observées */
    var st = {g: 4, sel: "", som: 0, cnt: {RR: 0, RB: 0, BR: 0, BB: 0}, tot: 0, fl: [], pas: null, ka: 0, T: 0, wake: 7, alea: Math.random, main: ""};
    function libre(){ demo.stop(); st.g = 4; st.ka = 0; st.som = 0; st.fl = st.fl.filter(function(f){ return f.libre; }); if (st.pas && !st.pas.libre) st.pas = null; }
    function neuf(){ libre(); st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; st.fl = []; st.pas = null; st.sel = ""; st.main = ""; }
    /* contenu des urnes : racine, après une rouge, après une bleue */
    function U(q){ var r = R.value, b = B.value, w = rem.value; return q === "" ? [r, b] : q === "R" ? [w ? r : r - 1, b] : [r, w ? b : b - 1]; }
    function pr(q, x){ var u = U(q); return (x === "R" ? u[0] : u[1]) / (u[0] + u[1]); }
    function P2(x){ return pr("", x[0]) * pr(x[0], x[1]); }
    function hasard(q){ var u = U(q); return st.alea() * (u[0] + u[1]) < u[0] ? "R" : "B"; }
    function fr(q, x){ var u = U(q); return [String(x === "R" ? u[0] : u[1]), String(u[0] + u[1])]; }
    function lance(){ st.pas = {libre: 1, x: "", y: "", t: 0}; st.pas.x = hasard(""); st.pas.y = hasard(st.pas.x); st.main = ""; st.sel = ""; }
    /* pluie de m paires : chacune descend le long de son chemin, tirée au hasard */
    function flot(m){ st.main = ""; st.pas = null; var i, t0 = st.T, d = 3.4; for (i = 0; i < m; i++){ var x = hasard(""), y = hasard(x); st.fl.push({x: x, y: y, t0: t0 + d * i / m, j: st.alea(), libre: 1}); } st.sel = ""; }
    /* ---- démo ---- */
    var L4 = ["RR", "RB", "BR", "BB"], DF = null;
    function prep(){ var r = ST.rng(44), o = st.alea, i; st.alea = r; DF = []; for (i = 0; i < NB; i++){ var x = hasard(""), y = hasard(x); DF.push({x: x, y: y, t0: 20.2 + 4.7 * i / NB, j: r()}); } st.alea = o; }
    function start(){ st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; st.fl = []; st.pas = null; st.main = ""; R.set(5); B.set(3); rem.set(false); if (!DF) prep(); drive(0); }
    function drive(t){ var K = [[0, 0], [1.9, 0], [2.6, 1], [5.4, 1], [6.2, 2], [11.4, 2], [12.4, 4]], i; st.g = 4; for (i = 1; i < K.length; i++) if (t < K[i][0]){ st.g = D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])); break; }
      st.sel = t > 8.4 && t < 11.5 ? "RR" : t > 15.6 && t < 19.8 ? "1" : ""; st.som = 0;
      st.ka = 1 - D.ease(D.u(t, 11.6, 12.4)); st.pas = t < 11.5 ? {x: "R", y: "R", t: t < 5.8 ? Math.min(1, D.u(t, 0.9, 1.7) * 0.35 + D.u(t, 2, 3.4) * 0.65) : 1 + Math.min(1, D.u(t, 5.8, 6.4) * 0.35 + D.u(t, 6.5, 7.9) * 0.65)} : null;
      st.fl = []; st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; if (t > 20.2) DF.forEach(function(f){ if (t >= f.t0 + 1){ st.cnt[f.x + f.y]++; st.tot++; } else if (t >= f.t0) st.fl.push({x: f.x, y: f.y, j: f.j, u: t - f.t0}); }); }
    function titre(t){ var ob = DF.filter(function(f){ return f.x + f.y === "RR"; }).length; return D.titre(t, [[0, "Deux rouges d'affilée ?", ["on tire 2 boules, sans remettre la première", "2 boules, sans remise"]],
        [2, [["1er tirage : 5 rouges sur 8", RG]], ["la boule rouge sort de l'urne et n'y revient pas", "la rouge sort et n'y revient pas"]],
        [5.6, [["2e tirage : 4 rouges sur 7", RG]], ["l'urne a changé : la probabilité aussi", "l'urne a changé"]],
        [8.4, [["P(2 rouges) ≈ " + D.pc(P2("RR"), 1), RG]], ["le long du chemin, on multiplie : 5/8 × 4/7 = 20/56 = 5/14", "on multiplie : 5/8 × 4/7 = 20/56 = 5/14", "5/8 × 4/7 = 20/56 = 5/14"]],
        [11.6, "Et si la 1re est bleue ?", ["il reste 5 rouges sur 7 : l'autre moitié de l'arbre", "il reste 5 rouges sur 7"]],
        [15.4, ["P(1 de chaque) ≈ " + D.pc(P2("RB") + P2("BR"), 1)][0], ["entre chemins, on additionne : 15/56 + 15/56", "on additionne : 15/56 + 15/56"]],
        [19.8, "On vérifie : 500 paires", ["chaque point est une paire tirée au hasard", "un point = une paire tirée"]],
        [25.9, [["2 rouges : " + ob + " fois sur 500", RG]], ["soit " + D.pc(ob / NB, 1) + " ; calcul : " + D.pc(P2("RR"), 1) + ", l'écart vient du hasard", D.pc(ob / NB, 1) + " observé, " + D.pc(P2("RR"), 1) + " calculé"]]]); }
    /* ---- gestes ---- */
    function vise(p){ var o = null; (G.b || []).forEach(function(b){ if (Math.hypot(p.x - b[0], p.y - b[1]) < Math.max(b[2] + 2, 9) && (!o || Math.hypot(p.x - b[0], p.y - b[1]) < o[5])) o = [b[0], b[1], b[2], b[3], b[4], Math.hypot(p.x - b[0], p.y - b[1])]; }); if (o) return {q: o[3], x: o[4]}; for (var i = 0; i < 4; i++) if (G.f && D.inBox(G.f[i], p)) return {f: L4[i]}; return null; }
    c.pointer(function(type, q){ var p = V.pt(q), h = vise(p); if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; } st.wake = 7; if (type !== "down" || !h) return; libre();
      if (h.f){ st.sel = st.sel === h.f ? "" : h.f; st.main = ""; st.pas = null; }
      else if (h.q === ""){ st.pas = {libre: 1, x: h.x, y: "", t: 0}; st.main = h.x; st.sel = ""; }
      else { st.pas = {libre: 1, x: h.q, y: h.x, t: 1}; st.main = ""; st.sel = ""; } k.redraw(); });
    /* ---- dessin ---- */
    function boule(ctx, x, y, r, t, al){ D.raw(ctx, function(){ var cb = D.nt(ctx, t === "R" ? RG : BL); ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, D.shade(cb, 0.62)], [0.45, cb], [1, D.shade(cb, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    function bocal(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x - w * 0.36, y - h); ctx.lineTo(x - w * 0.36, y - h * 0.9); ctx.bezierCurveTo(x - w * 0.5, y - h * 0.82, x - w * 0.5, y - h * 0.7, x - w * 0.5, y - h * 0.6); ctx.lineTo(x - w * 0.5, y - 9); ctx.quadraticCurveTo(x - w * 0.5, y, x - w * 0.5 + 9, y); ctx.lineTo(x + w * 0.5 - 9, y); ctx.quadraticCurveTo(x + w * 0.5, y, x + w * 0.5, y - 9); ctx.lineTo(x + w * 0.5, y - h * 0.6); ctx.bezierCurveTo(x + w * 0.5, y - h * 0.7, x + w * 0.5, y - h * 0.82, x + w * 0.36, y - h * 0.9); ctx.lineTo(x + w * 0.36, y - h); }
    /* bocal de verre : (x, y) = milieu du fond, w × h ; q = nom du nœud ; moins = couleur d'une boule qui vient d'en sortir */
    function urne(ctx, x, y, w, h, q, al, moins, act){ var u = U(q).slice(), dk = D.dk(ctx), n, i, L = [], r, lig, par; n = u[0] + u[1]; r = w * (n > 14 ? 0.072 : n > 10 ? 0.08 : n > 8 ? 0.089 : 0.1); par = Math.floor((w - 10) / (2 * r + 0.6));
      ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } bocal(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#22324d"], [0.5, "#1b2940"], [1, "#22324d"]] : [[0, "#dfe9f4"], [0.45, "#f8fbfe"], [1, "#d8e4f0"]]); ctx.fill(); ctx.restore(); });
      D.raw(ctx, function(){ D.line(ctx, [[x - w * 0.43, y - h * 0.56], [x - w * 0.43, y - h * 0.2]], "rgba(255,255,255," + (dk ? 0.2 : 0.85) + ")", 3); });
      /* boules mélangées de façon régulière, en rangées décalées ; celle qui vient de sortir laisse un rond pointillé, pour qu'on puisse encore compter */
      for (i = 0; i < n; i++) L.push(Math.floor((i + 1) * u[1] / n) > Math.floor(i * u[1] / n) ? "B" : "R"); var kx = moins ? L.lastIndexOf(moins) : -1, py = y - 4 - r, row = 0, j = 0; for (i = 0; i < n; i++){ lig = par - (row % 2); var reste = Math.min(lig, n - (i - j)), bx = x - ((row ? lig : reste) - 1) * (r + 0.3) + (j + (row ? Math.floor((lig - reste) / 2) : 0)) * (2 * r + 0.6), by = py - row * r * 1.78 + (act ? Math.sin(st.T * 7 + i * 1.7) * 0.9 : 0); if (L[i] !== "x" && i === (moins ? kx : L.lastIndexOf("R"))) G.trou[q + (moins || "R")] = [bx, by]; if (i === kx){ ctx.save(); ctx.strokeStyle = moins === "R" ? RG : BL; ctx.lineWidth = 1.8; ctx.setLineDash([3.2, 3]); ctx.beginPath(); ctx.arc(bx, by, r - 1, 0, 6.2832); ctx.stroke(); ctx.restore(); } else { boule(ctx, bx, by, r, L[i]); G.b.push([bx, by, r, q, L[i]]); } if (++j >= reste){ j = 0; row++; } }
      D.raw(ctx, function(){ bocal(ctx, x, y, w, h); ctx.strokeStyle = dk ? "#7f97bd" : "#8ba3bf"; ctx.lineWidth = 2; ctx.stroke(); D.line(ctx, [[x - w * 0.4, y - h], [x + w * 0.4, y - h]], dk ? "#9fb4d6" : "#8ba3bf", 3.4); }); ctx.restore(); return r; }
    function pz(p){ return p ? D.pc(p, 1) : "0 %"; }
    function frac(ctx, f, x, y, s, col, al){ ctx.save(); ctx.globalAlpha *= al; D.eq(ctx, [{f: f}], x, y, {s: s, c: col, a: "center"}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, g = st.g, tot = st.tot, a = D.ease; G.b = []; G.f = []; G.trou = {};
      /* ---- bandeau ---- */
      var nn = R.value + B.value, w = rem.value, d = w ? nn * nn : nn * (nn - 1), noms = {RR: "2 rouges", RB: "rouge puis bleue", BR: "bleue puis rouge", BB: "2 bleues"};
      function nx(q, x){ return +fr(q, x)[0]; } function num(l){ return nx("", l[0]) * nx(l[0], l[1]); }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.sel){ D.head(ctx, W, [[noms[st.sel] + " : ", D.INK], [pz(P2(st.sel)), st.sel === "RR" ? RG : st.sel === "BB" ? BL : D.INK]], ["on multiplie : " + fr("", st.sel[0]).join("/") + " × " + fr(st.sel[0], st.sel[1]).join("/") + " = " + (num(st.sel) ? num(st.sel) + "/" + d : "0")]); }
      else if (st.main) D.head(ctx, W, "1re boule : " + (st.main === "R" ? "rouge" : "bleue"), ["clique maintenant une boule de l'urne suivante", "clique une boule de l'urne suivante"]);
      else if (tot >= 20) D.head(ctx, W, [["2 rouges : ", D.INK], [D.pc(st.cnt.RR / tot, 1), RG], [" observé", D.INK]], ["sur " + D.fx(tot, 0) + " paires ; le calcul donne " + pz(P2("RR")), D.fx(tot, 0) + " paires ; calcul : " + pz(P2("RR"))]);
      else D.head(ctx, W, [["P(2 rouges) = " + (num("RR") ? num("RR") + "/" + d : "0"), RG]], [(w ? "avec" : "sans") + " remise : clique une boule de l'urne", (w ? "avec" : "sans") + " remise : clique une boule"]);
      /* ---- arbre : trois urnes et quatre paires ---- */
      var y0 = 90, ka = st.ka, le = function(p, q){ return D.lerp(p, q, ka); }, hA = le(344, 462), xr = W / 2, dx = (W - 20) / 4, x1 = [10 + dx, W - 10 - dx], xf = [0, 1, 2, 3].map(function(j){ return 10 + dx * (j + 0.5); }), uw = mob ? le(110, 132) : le(130, 166), uh = mob ? le(78, 100) : le(88, 120), nw = mob ? le(86, 90) : le(102, 126), nh = mob ? le(66, 82) : le(73, 96), yr = y0 + 22 + uh, yn = y0 + le(234, 310), yf = y0 + le(302, 408); D.card(ctx, 10, y0, W - 20, hA);
      var fin = a(D.u(g, 0, 1)), g2 = a(D.u(g, 1, 2)), g3 = a(D.u(g, 2, 3)), g4 = a(D.u(g, 3, 4)), sel = st.sel; if (!on) fin = g2 = g3 = g4 = 1;
      function fort(l){ return !sel || sel === l || sel === "1" && l[0] !== l[1]; } function fort1(x){ return !sel || sel === "1" || sel[0] === x; }
      var pA = [xr, yr + 2], pN = [[x1[0], yn - nh - 5], [x1[1], yn - nh - 5]];
      function br(p, q, u, col, on1, p0){ if (u <= 0) return; ctx.save(); if (!on1) ctx.globalAlpha = 0.3; D.line(ctx, [p, [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u)]], p0 ? col : D.MUT, on1 && sel ? 4.6 : 3, p0 ? null : [4, 5]); ctx.restore(); }
      /* esquisse de l'arbre pas encore parcouru */
      if (on && g < 4){ ctx.save(); ctx.globalAlpha = 0.5; [0, 1].forEach(function(j){ var u = j ? g3 : fin; if (u < 1) D.line(ctx, [pA, pN[j]], "#a9b6c7", 1.6, [4, 5]); if (u <= 0){ D.raw(ctx, function(){ bocal(ctx, x1[j], yn, nw, nh); ctx.strokeStyle = dk ? "#4c6187" : "#a9b6c7"; ctx.lineWidth = 1.5; ctx.stroke(); }); } }); L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; if (u < 1) D.line(ctx, [[x1[j >> 1], yn + 2], [xf[j], yf - 14]], "#a9b6c7", 1.6, [4, 5]); }); ctx.restore(); }
      br(pA, pN[0], fin, RG, fort1("R"), 1); br(pA, pN[1], g3, BL, fort1("B"), 1);
      var bas = [[xf[0], yf - 14], [xf[1], yf - 14], [xf[2], yf - 14], [xf[3], yf - 14]]; L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; br([x1[j >> 1], yn + 2], bas[j], u, l[1] === "R" ? RG : BL, fort(l), P2(l) > 0); });
      /* paires qui descendent */
      var ps = st.fl.filter(function(f){ return f.u != null || st.T >= f.t0; }); D.raw(ctx, function(){ ps.forEach(function(f){ var u = f.u != null ? f.u : st.T - f.t0, j = L4.indexOf(f.x + f.y), n1 = f.x === "R" ? 0 : 1, e = (f.j - 0.5) * 12, x, y, v; if (u < 0.5){ v = u / 0.5; x = D.lerp(pA[0], pN[n1][0], v) + e; y = D.lerp(pA[1], pN[n1][1], v); } else { v = D.u(u, 0.5, 1); x = D.lerp(x1[n1], bas[j][0], v) + e; y = D.lerp(yn, bas[j][1], v); } D.disc(ctx, x, y, 2.7, D.nt(ctx, (u < 0.5 ? f.x : f.y) === "R" ? RG : BL)); }); });
      /* urnes */
      var ps1 = st.pas, sort1 = ps1 && ps1.t > 0 && (ps1.t < 1 || !w && (on || ps1.libre)) ? ps1.x : "", sort2 = ps1 && ps1.t > 1 && ps1.y ? ps1.y : "";  urne(ctx, xr, yr, uw, uh, "", 1, sort1, on && t < 1.6 || ps1 && ps1.t > 0 && ps1.t < 0.35);
      if (fin > 0) urne(ctx, x1[0], yn, nw, nh, "R", (fort1("R") ? 1 : 0.35) * fin, ps1 && ps1.x === "R" ? sort2 : "", false); if (g3 > 0) urne(ctx, x1[1], yn, nw, nh, "B", (fort1("B") ? 1 : 0.35) * g3, ps1 && ps1.x === "B" ? sort2 : "", false);
      D.T(ctx, "2e tirage", xr, yn - nh * 0.42, {s: mob ? 12.4 : 13.5, w: 800, c: D.MUT});
      if (!mob || W > 380){ D.fit(ctx, [w ? "avec remise" : "sans remise"], W - 22, y0 + 18, 100, {s: 13.5, w: 800, c: D.MUT, a: "right"}); } else D.T(ctx, w ? "avec" : "sans", W - 22, y0 + 16, {s: 13, w: 800, c: D.MUT, a: "right"}), D.T(ctx, "remise", W - 22, y0 + 32, {s: 13, w: 800, c: D.MUT, a: "right"}); D.T(ctx, "1er tirage", 22, y0 + 18, {s: 13.5, w: 800, c: D.MUT, a: "left"});
      /* fractions sur les branches */
      var fs = mob ? le(15.5, 18) : le(17.5, 21); function pose(p, q, v){ var ax = q[0] - p[0], ay = q[1] - p[1], L = Math.hypot(ax, ay), sx = ax < 0 ? -1 : 1, nx = sx * ay / L, ny = -Math.abs(ax) / L, e = Math.abs(nx) * fs * 0.45 + Math.abs(ny) * fs * 1.12 + 6; return [p[0] + ax * v + nx * e, p[1] + ay * v + ny * e]; }
      var m0 = pose(pA, pN[0], 0.7), m1 = pose(pA, pN[1], 0.7); if (fin > 0) frac(ctx, fr("", "R"), m0[0], m0[1], fs, RG, fin * (fort1("R") ? 1 : 0.35)); if (g3 > 0) frac(ctx, fr("", "B"), m1[0], m1[1], fs, BL, g3 * (fort1("B") ? 1 : 0.35));
      L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4, q = pose([x1[j >> 1], yn + 2], bas[j], le(0.74, 0.62)); if (on && j === 0) u *= D.u(t, 7.5, 8);   /* la fraction s'écrit quand la boule est passée */ var pq = st.pas; if (!on && pq && pq.t > 1.3 && pq.t < 2 && pq.x + pq.y === l) u = 0; if (u > 0.3) frac(ctx, fr(l[0], l[1]), q[0], q[1], fs - 1, l[1] === "R" ? RG : BL, D.u(u, 0.3, 1) * (fort(l) ? 1 : 0.35)); });
      /* paires du bas */
      var rb = mob ? le(8, 9) : le(9.5, 12); L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; G.f.push([xf[j] - dx / 2 + 2, yf - 14, xf[j] + dx / 2 - 2, 608]); if (u < 0.9 || on && j === 0 && t < 8.35) return; ctx.save(); if (!fort(l)) ctx.globalAlpha = 0.3; boule(ctx, xf[j] - rb - 1, yf, rb, l[0]); boule(ctx, xf[j] + rb + 1, yf, rb, l[1]); ctx.restore();
        if (!on || j === 0 && t > 8.4 || j > 0 && t > 13.2) D.fit(ctx, [num(l) ? num(l) + "/" + d : "0"], xf[j], yf + le(26, 31), dx - 8, {s: le(16, 18), w: 800, c: fort(l) ? D.INK : D.MUT}); });
      /* boule tirée */
      if (ps1 && ps1.t > 0.01){ var tt = ps1.t, n1 = ps1.x === "R" ? 0 : 1, sg = n1 ? 1 : -1, r1 = mob ? 10 : 12.5, cote = [x1[n1] + sg * (nw / 2 + r1 + 3), yn - r1], q0, v, haut0 = yr - uh - 12, j2 = L4.indexOf(ps1.x + (ps1.y || "R")), s2 = j2 % 2 ? 1 : -1;
        /* 1re boule : sort par le haut, puis se pose à côté de l'urne suivante (ou y retombe : avec remise) */
        var h1 = G.trou[ps1.x] || [xr, yr - 20], h2 = G.trou[ps1.x + ps1.y] || [x1[n1], yn - 18]; if (tt <= 0.35) q0 = [D.lerp(h1[0], xr, a(tt / 0.35)), D.lerp(h1[1], haut0, a(tt / 0.35))]; else if (tt <= 1){ v = a((tt - 0.35) / 0.65); q0 = w ? [D.lerp(xr, x1[n1], v) + sg * Math.sin(v * Math.PI) * 30, D.lerp(haut0, yn - nh * 0.55, v)] : [D.lerp(xr, cote[0], v) + sg * Math.sin(v * Math.PI) * 26, D.lerp(haut0, cote[1], v)]; } else if (!w){ v = a(D.u(tt, 1.1, 1.75)); q0 = [D.lerp(cote[0], xf[j2] - rb - 1, v), D.lerp(cote[1], yf, v)]; }
        if (q0) boule(ctx, q0[0], q0[1], D.lerp(r1, rb, D.u(tt, 1.1, 1.75)), ps1.x, w ? 1 - D.u(tt, 0.85, 1) : 1);
        if (tt > 1 && ps1.y){ v = tt - 1; q0 = v < 0.35 ? [D.lerp(h2[0], x1[n1], a(v / 0.35)), D.lerp(h2[1], yn - nh - 12, a(v / 0.35))] : [D.lerp(x1[n1], xf[j2] + rb + 1, a((v - 0.35) / 0.65)) + Math.sin(a((v - 0.35) / 0.65) * Math.PI) * s2 * (mob ? 44 : 64), D.lerp(yn - nh - 12, yf, a((v - 0.35) / 0.65))]; boule(ctx, q0[0], q0[1], D.lerp(r1, rb, D.u(v, 0.5, 1)), ps1.y); } }
      /* ---- fréquences observées et probabilités ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, obs = tot >= 20, vis = on ? D.u(t, 13.2, 13.8) : 1, mxp = Math.max(0.01, P2("RR"), P2("RB"), P2("BR"), P2("BB")), fmx = obs ? Math.max(st.cnt.RR, st.cnt.RB, st.cnt.BR, st.cnt.BB) / tot : 0, ech = Math.max(mxp * 1.12, on || st.fl.length ? 0 : fmx), lg = D.tw(ctx, "observé 88,8 %", mob ? 12.4 : 13, 800) <= dx - 8, base = 610 - 44, H0 = base - yb - 38, bz = on ? D.u(t, 12.1, 12.5) : 1; D.card(ctx, 10, yb, W - 20, hb);
      var lgd = [[D.fx(on ? NB : tot, 0) + " paires : ", D.INK], ["observé (barres)", D.OTX], [", calcul (trait)", D.INK]]; if (D.segW(ctx, lgd, 13) > W - 44) lgd = [["observé (barres)", D.OTX], [", calcul (trait)", D.INK]];
      if (!lg && obs) D.seg(ctx, lgd, 22, yb + 17, 13, "left"); else D.fit(ctx, on && t < 8.4 ? ["quatre paires possibles : quelle probabilité ?", "quatre paires : quelle probabilité ?"] : on && t < 13.2 ? ["et les trois autres paires ?"] : on && tot < NB && t > 20 ? ["500 paires : barres = observé, trait = calcul", "barres = observé, trait = calcul"] : tot && !obs && !st.fl.length ? [tot > 1 ? "tes " + tot + " paires : tires-en plus pour comparer" : "ta 1re paire : tires-en plus pour comparer", tot > 1 ? tot + " paires : tires-en plus" : "1 paire : tires-en plus"] : tot ? ["sur " + D.fx(tot, 0) + " paires : barres = observé, trait = calcul", D.fx(tot, 0) + " paires (barres), calcul (trait)"] : ["probabilité calculée de chaque paire", "probabilité de chaque paire"], 22, yb + D.lerp(17, 25, ka), W - 44, {s: 13.5, w: 800, a: "left"});
      if (bz > 0){ ctx.save(); ctx.globalAlpha = bz; D.raw(ctx, function(){ D.line(ctx, [[20, base], [W - 20, base]], dk ? "#8a97aa" : "#5f6b7a", 1.5); }); ctx.restore();
      L4.forEach(function(l, j){ var p = P2(l), v = on && j === 0 ? 1 : vis, bw = Math.min(44, dx * 0.5), yy = base - p / ech * H0, f = obs ? st.cnt[l] / tot : 0, x = xf[j], al = bz * (fort(l) ? 1 : 0.35), hh = Math.min(f / ech * H0, H0 + 6), s2 = 12.5; if (v < 0.5){ ctx.save(); ctx.globalAlpha = bz * (1 - 2 * v); D.T(ctx, "?", x, base - 24, {s: 22, w: 800, c: D.MUT}); boule(ctx, x - 8, base + 15, 7, l[0]); boule(ctx, x + 8, base + 15, 7, l[1]); ctx.restore(); } v = D.u(v, 0.5, 1); if (v <= 0) return; ctx.save(); ctx.globalAlpha = v * al;
        D.raw(ctx, function(){ var c1 = D.nt(ctx, l[0] === "R" ? RG : BL), c2 = D.nt(ctx, l[1] === "R" ? RG : BL); [[yy, obs ? 0.1 : 0.24], [base - hh, 0.78]].forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[1]; ctx.fillStyle = c1; ctx.fillRect(x - bw / 2, z[0], c1 === c2 ? bw : bw / 2, base - z[0]); if (c1 !== c2){ ctx.fillStyle = c2; ctx.fillRect(x, z[0], bw / 2, base - z[0]); } ctx.restore(); }); });
        D.line(ctx, [[x - bw / 2 - 9, yy], [x + bw / 2 + 9, yy]], D.INK, 2.8); if (tot && !obs && !on && !st.fl.length && st.cnt[l]) D.T(ctx, "× " + st.cnt[l], x, Math.min(yy - 12, base - 14), {s: 15, w: 800, c: D.OTX, halo: true});
        /* deux nombres distincts : le calcul, et ce qu'on a observé */
        var pt = p ? D.pc(p, 1) : "0 %"; if (obs){ D.fit(ctx, [(lg ? "observé " : "") + D.pc(f, 1)], x, base + 14, dx - 8, {s: lg ? s2 : 14, w: 800, c: D.OTX}); D.fit(ctx, [(lg ? "calcul " : "") + pt], x, base + 31, dx - 8, {s: lg ? s2 : 14, w: 800}); } else D.fit(ctx, [(lg ? "calcul " : "") + pt], x, base + 17, dx - 8, {s: lg ? s2 + 0.8 : 14, w: 800}); ctx.restore(); }); }
      V.end();
      function cas(i, v, t1){ ro.set(i, on && t < t1 ? "?" : v); } cas(0, D.fx(P2("RR"), 4), 8.4); cas(1, D.fx(P2("RB") + P2("BR"), 4), 15.4); cas(2, D.fx(P2("BB"), 4), 13.8); cas(3, D.fx(P2("RR") + P2("BR"), 4), 15.4);   /* la démo ne donne pas la réponse avant son titre */
      var u1 = U("R"), u2 = U("B"); nt((on && t < 15.4 ? "Sans remise : la première boule n'est pas remise dans l'urne, qui n'a donc plus le même contenu au 2e tirage. Les deux tirages sont dépendants." : w ? "Avec remise : la boule tirée est remise dans l'urne, les deux tirages sont indépendants et les urnes du 2e étage sont identiques. P(2 rouges) = (" + fr("", "R").join("/") + ")²" + D.sg(P2("RR"), 4) + D.nz(P2("RR"), 4) + "." : "Sans remise : après une rouge, il reste " + u1[0] + " rouge" + (u1[0] > 1 ? "s" : "") + " sur " + (u1[0] + u1[1]) + " ; après une bleue, " + u2[0] + " sur " + (u2[0] + u2[1]) + ". Les tirages sont dépendants. Pourtant P(2e rouge) = " + fr("", "R").join("/") + D.sg(P2("RR") + P2("BR"), 3) + D.fx(P2("RR") + P2("BR"), 3) + ", comme au 1er tirage.") + (on ? " Dans la démo, les 500 tirages sont toujours les mêmes ; quand tu cliques, ils sont vraiment au hasard : un écart d'un ou deux points avec le calcul est normal, parfois un peu plus." : ""), w ? "ok" : "");
    }
    prep(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), p = st.pas; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (p && p.libre){ st.wake = Math.max(st.wake, 0.5); p.t += dt / 1.1; if (p.t >= 1 && !p.y) p.t = 1; else if (p.t >= 2){ var l = p.x + p.y; st.cnt[l]++; st.tot++; st.pas = null; st.sel = st.tot < 30 && !st.fl.length ? l : ""; } }
        if (st.fl.length){ st.wake = Math.max(st.wake, 0.5); st.fl = st.fl.filter(function(f){ if (st.T - f.t0 < 1) return true; st.cnt[f.x + f.y]++; st.tot++; return false; }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c02-contingence", ch: "c02", tag: "Tableau de contingence",
  titre: "Dépendance ou indépendance dans un tableau 2×2",
  resume: "Exposition et maladie : un diagramme en mosaïque où les aires sont les effectifs, à comparer à l'indépendance.",
  but: "Chaque colonne est un groupe (largeur = effectif), la partie rouge est la part de malades. Glisse la frontière entre les groupes ou le haut de chaque zone rouge : à l'indépendance, les deux zones rouges ont la même hauteur.",
  aRetenir: "Indépendance : P(M|E) = P(M|non E) = P(M). Effectif attendu = (total de la ligne × total de la colonne) / N. Plus l'observé s'écarte de l'attendu, plus la dépendance est marquée.",
  piege: "P(M|E) et P(E|M) sont deux probabilités différentes : parmi les malades, 80 % d'exposés ne signifie pas que 80 % des exposés tombent malades.",
  build: function(k, S){
    var c = ST.canvas(k, 400, 1.02, 520);
    var nE = k.slider("Effectif des exposés", 50, 500, 10, 200, ""), nN = k.slider("Effectif des non-exposés", 50, 500, 10, 300, "");
    var rE = k.slider("Risque chez les exposés", 1, 60, 1, 30, "%"), rN = k.slider("Risque chez les non-exposés", 1, 60, 1, 10, "%");
    k.button("Rendre les risques égaux (indépendance)", function(){ var N = nE.value + nN.value; var a = Math.round(nE.value * rE.value / 100), cc = Math.round(nN.value * rN.value / 100); rN.set(Math.round((a + cc) / N * 100)); rE.set(Math.round((a + cc) / N * 100)); }, true);
    var ro = k.readouts(["P(M|E)", "P(M|non E)", "P(M)", "Risque relatif"]);
    var nt = k.note("", "");
    var lay = {}, YMAX = .7;
    ST.drag(c, function(){ if (!lay.s) return []; var tE = nE.value, tN = nN.value, N = tE + tN, wE = tE / N * lay.w;
      return [{id: "div", x: lay.x0 + wE, y: lay.y0 + lay.h + 4, r: 16}, {id: "rE", x: lay.x0 + wE / 2, y: lay.y0 + lay.h - lay.h * Math.min(1, rE.value / 100 / YMAX)},
        {id: "rN", x: lay.x0 + wE + (lay.w - wE) / 2, y: lay.y0 + lay.h - lay.h * Math.min(1, rN.value / 100 / YMAX)}]; },
      function(id, p){
        if (id === "div"){ var sh = ST.clamp((p.x - lay.x0) / lay.w, .1, .9), tN = nN.value, nv = Math.round(sh / (1 - sh) * tN / 10) * 10; nE.set(ST.clamp(nv, 50, 500)); }
        else { var rv = ST.clamp(Math.round((lay.y0 + lay.h - p.y) / lay.h * YMAX * 100), 1, 60); (id === "rE" ? rE : rN).set(rv); }
        k.redraw(); });
    k.draw(function(){
      c.clear();
      var tE = nE.value, tN = nN.value, a = Math.round(tE * rE.value / 100), b = tE - a, cc = Math.round(tN * rN.value / 100), d = tN - cc, N = tE + tN, nm = a + cc;
      var pE = a / tE, pN = cc / tN, pM = nm / N, ctx = c.ctx, W = c.W;
      /* mosaïque : hauteur 100 % = taux 70 % (zoom sur le bas) */
      var x0 = 44, w = W - x0 - 14, y0 = 26, h = Math.round(c.H * 0.46); lay.x0 = x0; lay.w = w; lay.y0 = y0; lay.h = h; lay.s = 1;
      var wE = tE / N * w, gap = 3;
      function col(x, wd, p, name, colr){
        var hp = h * Math.min(1, p / YMAX);
        ctx.fillStyle = S.draw.tint(P.green, .14); ctx.fillRect(x, y0, wd, h);
        ctx.fillStyle = S.draw.tint(P.red, .72); ctx.fillRect(x, y0 + h - hp, wd, hp);
        S.draw.text(c, F(p * 100, 1) + " % malades", x + wd / 2, y0 + h - hp - 24, {size: 12, color: P.red});
        S.draw.text(c, name, x + wd / 2, y0 + h + 16, {size: 12.5, color: colr});
      }
      col(x0, wE - gap, pE, "exposés (" + tE + ")", P.mat); col(x0 + wE + gap, w - wE - gap, pN, "non-exposés (" + tN + ")", P.orange);
      /* niveau attendu sous indépendance */
      S.draw.line(c, x0, y0 + h - h * Math.min(1, pM / YMAX), x0 + w, y0 + h - h * Math.min(1, pM / YMAX), P.ink, 1.8, [6, 4]);
      S.draw.label(c, "P(M) = " + F(pM * 100, 1) + " % : niveau si indépendants", x0 + w - 4, y0 + h - h * Math.min(1, pM / YMAX) - 26, {color: P.ink, align: "right", size: 10.5});
      S.draw.text(c, "% de malades", x0 - 6, y0 - 12, {size: 10.5, align: "left", color: "#6b7685"});
      /* poignées */
      S.draw.dot(c, x0 + wE, y0 + h + 4, 8, P.ink); S.draw.dot(c, x0 + wE / 2, y0 + h - h * Math.min(1, pE / YMAX), 8, P.red); S.draw.dot(c, x0 + wE + (w - wE) / 2, y0 + h - h * Math.min(1, pN / YMAX), 8, P.red);
      ST.hint(c, "glisse les poignées", W - 84, 12, P.mat);
      /* tableau observé / attendu */
      var ty = y0 + h + 44, cw = Math.min(104, (W - 28) / 4), tx = 14, rh = 28;
      var ex = [tE * nm / N, tE * (N - nm) / N, tN * nm / N, tN * (N - nm) / N];
      var head = ["", "Malades", "Sains", "Total"], rows = [["Exposés", a, b, tE, ex[0], ex[1]], ["Non-exp.", cc, d, tN, ex[2], ex[3]], ["Total", nm, N - nm, N]];
      ctx.save(); ctx.font = "800 11px Mulish, system-ui"; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      head.forEach(function(hh, j){ ctx.fillStyle = "#6b7685"; ctx.fillText(hh.toUpperCase(), tx + cw * (j + .5), ty + rh / 2 - 4); });
      rows.forEach(function(rw, i){
        var yy = ty + rh * (i + 1) - 2; ctx.fillStyle = i < 2 ? "#f3f6fa" : "#e8edf3"; ctx.fillRect(tx, yy, cw * 4 - 4, rh - 3);
        ctx.fillStyle = P.ink; ctx.textAlign = "left"; ctx.font = "700 12px Mulish, system-ui"; ctx.fillText(rw[0], tx + 6, yy + rh / 2 - 1); ctx.textAlign = "center";
        for (var j = 1; j < 4; j++){ ctx.font = "700 13px Mulish, system-ui"; ctx.fillStyle = P.ink; ctx.fillText(rw[j], tx + cw * (j + .5), yy + rh / 2 - (i < 2 && j < 3 ? 4 : 1));
          if (i < 2 && j < 3){ ctx.font = "600 10px Mulish, system-ui"; ctx.fillStyle = P.teal; ctx.fillText("att. " + F(rw[3 + j], 1), tx + cw * (j + .5), yy + rh / 2 + 8); } }
      });
      ctx.restore();
      ro.set(0, F(pE, 3)); ro.set(1, F(pN, 3)); ro.set(2, F(pM, 3)); ro.set(3, F(pE / pN, 2));
      var same = Math.abs(pE - pN) < 0.005;
      nt.set(same ? "Risques égaux : les effectifs observés coïncident avec les attendus (en bleu-vert). M et E sont indépendants (aux arrondis près)." : "Les risques diffèrent (RR = " + F(pE / pN, 2) + ") : " + a + " exposés malades observés contre " + F(ex[0], 1) + " attendus sous indépendance. M et E sont dépendants dans cet échantillon ; savoir si l'écart est dû au hasard relève d'un test (chapitre 9).", same ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : la même file de personnes, deux questions ; roue de gauche : la cible (dates déjà prises) grandit ; roue de droite : la cible reste un seul jour, le tien ; on multiplie les chances d'éviter la cible, puis 1 − produit */
var NX = 80, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], FL = 0.55;
var QA = [1], QB = [1]; (function(){ for (var i = 1; i <= NX; i++){ QA.push(QA[i - 1] * (366 - i) / 365); QB.push(QB[i - 1] * 364 / 365); } })();   /* aucune coïncidence après i personnes : à gauche entre elles, à droite avec toi */
function jour(d){ var m = 0; while (d >= ML[m]) d -= ML[m++]; return (d ? d + 1 : "1er") + " " + MN[m]; }
function q3(q){ return D.fx(q, q < 0.0005 ? 5 : 3); } function pct1(p){ return D.pc(p, p > 0.9995 ? 2 : 1); }
SFA.sim({
  id: "us-c02-anniversaire", ch: "c02", tag: "Contre-intuitif",
  titre: "Le paradoxe des anniversaires",
  resume: "Les mêmes 23 personnes, deux questions : deux d'entre elles ont-elles la même date (50,7 %) ? L'une d'elles a-t-elle TA date (6,1 %) ? Tout vient de la taille de la cible.",
  but: "Chaque personne lance sa date sur deux roues de l'année. À gauche, elle doit éviter toutes les dates déjà prises ; à droite, seulement la tienne. Clique la roue de droite pour choisir ta date, celle de gauche pour ajouter quelqu'un né ce jour-là, et glisse sur le graphique pour changer n.",
  aRetenir: "On passe par l'événement contraire : P(au moins un doublon) = 1 − P(toutes différentes) = 1 − (365·364·…·(365 − n + 1))/365<sup>n</sup>. Les facteurs diminuent, car les dates prises s'accumulent ; il y a n(n − 1)/2 paires, pas n. Pour ta date, le facteur reste 364/365 : P = 1 − (364/365)<sup>n</sup>. Même logique : le risque d'au moins un « faux positif » parmi de nombreuses comparaisons croît vite.",
  piege: "« Au moins deux » ≠ « quelqu'un a mon anniversaire » : le second exige 253 autres personnes pour dépasser 50 %. On suppose ici 365 jours équiprobables et des naissances indépendantes (modèle simplifié, 29 février ignoré).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.2, GR = 6613;
    var nn = k.slider("Taille du groupe n (sans toi)", 2, NX, 1, 23, "personnes", function(v){ stop(); vise(v); });
    k.button("Tirer un groupe", function(){ stop(); fini(); st.vue = 0; tire(Math.random); st.att = true; for (var i = 0; i < NX; i++) st.a[i] = i < nn.value ? st.ck + i * Math.min(0.12, 1.2 / nn.value) : 1e9; }, true);
    k.button("Tirer 200 groupes", function(){ stop(); fini(); st.base = [st.tries, st.hits, st.mine]; lot(Math.random); st.q = 0; st.vue = 1; st.tg = st.ck + 0.3; });
    k.button("Effacer les tirages", function(){ stop(); zero(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Paires dans le groupe", "P(au moins un doublon)", "P(quelqu'un a ta date)", "Observé : doublon / ta date"]), nt = D.note(k);
    var st = {D: [], a: [], ck: 0, my: 120, T: 0, wake: 7, drag: "", vue: 0, vz: 0, tg: -9, lot: [], tries: 0, hits: 0, mine: 0, att: false, q: 200, base: [0, 0, 0]};   /* att : un groupe est en train d'être tiré ; q : groupes déjà montrés parmi les 200 */
    function zero(){ st.tries = st.hits = st.mine = 0; st.lot = []; st.vue = 0; st.vz = 0; st.att = false; st.q = 200; }
    /* on ne compte un groupe que lorsqu'il est montré */
    function revele(q){ var b = st.base, i; st.q = q; st.tries = b[0] + q; st.hits = b[1]; st.mine = b[2]; for (i = 0; i < q; i++){ st.hits += st.lot[i][0]; st.mine += st.lot[i][1]; } }
    function fini(){ if (st.att){ st.att = false; compte(st.D); } if (st.lot.length && st.q < 200) revele(200); }
    function tire(r){ st.D = []; for (var i = 0; i < NX; i++) st.D.push(Math.floor(r() * 365)); }
    function juge(A, n){ var s = {}, d = 0, m = 0; for (var i = 0; i < n; i++){ if (s[A[i]]) d = 1; s[A[i]] = 1; if (A[i] === st.my) m = 1; } return [d, m]; }
    function compte(A){ var j = juge(A, nn.value); st.tries++; st.hits += j[0]; st.mine += j[1]; }
    function lot(r){ st.lot = []; for (var g = 0; g < 200; g++){ var A = []; for (var i = 0; i < nn.value; i++) A.push(Math.floor(r() * 365)); st.lot.push(juge(A, nn.value)); } }
    function stop(){ if (demo.on){ var n = nn.value; for (var i = 0; i < NX; i++) st.a[i] = i < n ? Math.min(st.a[i], st.ck) - 9 : 1e9; zero(); } demo.stop(); st.focus = 0; }
    function vise(n){ zero(); var o = 0, i; while (o < NX && st.a[o] < 1e8) o++; var d = Math.min(0.12, 1.2 / Math.max(1, n - o)); for (i = 0; i < NX; i++) if (i >= n) st.a[i] = 1e9; else if (i >= o) st.a[i] = st.ck + (i - o) * d; }
    /* ---- démo ---- */
    var A23 = []; (function(){ var t = 0.12, i; for (i = 0; i < 23; i++){ A23.push(t); t += i === 0 ? 1.9 : i < 3 ? 0.8 : i < 6 ? 0.5 : i === 21 ? 0.8 : 0.23; } })(); var TD = A23[22] + FL, LD = null;
    function start(){ st.my = 120; nn.set(23); tire(ST.rng(GR)); if (!LD){ lot(ST.rng(88)); LD = st.lot; } zero(); drive(0); }
    function drive(t){ st.ck = t; for (var i = 0; i < NX; i++) st.a[i] = i < 23 ? A23[i] : 1e9; var t1 = TD + 8.8; st.vue = t > t1 ? 1 : 0; st.tg = t1 + 0.3; st.lot = t > t1 ? LD : []; st.tries = st.hits = st.mine = 0;
      if (t > t1){ var q = Math.floor(200 * D.u(t, st.tg, st.tg + 3.1)); for (i = 0; i < q; i++){ st.tries++; st.hits += LD[i][0]; st.mine += LD[i][1]; } } st.vz = D.u(t, t1, t1 + 0.5); st.focus = t > TD + 1.2 && t < TD + 5 ? 1 : t >= TD + 5 && t < t1 ? 2 : 0; nn.set(Math.max(2, poses())); if (t > TD) nn.set(23); }
    function titre(t){ return D.titre(t, [[0, "Même anniversaire ?", ["deux des 23 personnes… ou l'une d'elles et toi ?", "deux des 23… ou une et toi ?"]],
        [2, "Chacun lance sa date", ["à gauche, éviter les dates prises ; à droite, la tienne", "éviter les dates prises… ou la tienne"]],
        [A23[4], "De plus en plus de dates prises", ["à droite, la cible reste un seul jour : le tien", "à droite, toujours un seul jour"]],
        [TD, "La 23e tombe sur une date prise", [jour(st.D[22]) + " : deux personnes du groupe", jour(st.D[22]) + " : deux personnes"]],
        [TD + 1.6, [["Un doublon : ", D.INK], ["50,7 %", D.OTX]], ["au moins deux des 23 : 1 − 0,493 ≈ 50,7 %", "au moins deux des 23 : 1 − 0,493"]],
        [TD + 5, [["Ta date : ", D.INK], ["6,1 %", D.GREEN]], ["au moins une des 23 a ta date : 1 − 0,939 ≈ 6,1 %", "au moins une des 23 : 1 − 0,939"]],
        [TD + 8.8, "200 groupes de 23, au hasard", ["combien ont un doublon ? combien ont ta date ?", "un doublon ? ta date ?"]],
        [TD + 12.2, [["Doublon : " + st.hits + "/200", D.OTX], [" · toi : " + st.mine + "/200", D.GREEN]], ["253 paires entre eux, contre 23 avec toi"]]]); }
    function poses(){ var i = 0; while (i < NX && st.ck - st.a[i] >= FL) i++; return i; }
    /* ---- gestes ---- */
    function roue(p){ for (var i = 0; i < 2; i++){ var q = G.r && G.r[i]; if (!q) continue; var dx = p.x - q[0], dy = p.y - q[1], h = Math.hypot(dx, dy); if (h > q[2] - 24 && h < q[2] + 13) return [i, Math.floor((((Math.atan2(dy, dx) + Math.PI / 2) / 6.283185 + 1) % 1) * 365)]; } return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.gr, p, 8), h = roue(p), gl = !!G.gl && D.inBox(G.gl, p); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : h || gl ? "pointer" : "default"; return; }
      if (type === "down"){ if (gl){ stop(); fini(); st.vue = 0; } else if (g){ stop(); st.drag = "n"; } else if (h && h[0]){ stop(); st.drag = "my"; } else if (h){ stop(); var n = Math.min(NX - 1, nn.value); zero(); st.D.splice(n, 0, h[1]); st.D.pop(); nn.set(n + 1); st.a[n] = st.ck; } }
      if (type !== "up" && st.drag === "n"){ var v = D.clamp(Math.round(G.ax.ix(p.x)), 2, NX); if (v !== nn.value){ nn.set(v); vise(v); } }
      if (type !== "up" && st.drag === "my" && G.r){ var b = G.r[1], u = Math.floor((((Math.atan2(p.y - b[1], p.x - b[0]) + Math.PI / 2) / 6.283185 + 1) % 1) * 365); if (u !== st.my){ st.my = Math.min(364, u); zero(); } }
      if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    function pt(q, d, r){ var a = (d + 0.5) / 365 * 6.283185 - Math.PI / 2; return [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r]; }
    function trait(ctx, q, d, r0, r1, col, w){ var a = pt(q, d, r0), b = pt(q, d, r1); D.line(ctx, [a, b], col, w); }
    function anneau(ctx, q, R, dk){ D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.fillStyle = D.rad(ctx, q[0], q[1], R * 0.2, R, dk ? [[0, "#1d2c46"], [1, "#22324f"]] : [[0, "#ffffff"], [1, "#eef3f9"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "#33476a" : "#d3deeb"; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(q[0], q[1], R - 7.5, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "#5b7196" : "#aebdd0"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], R - 15, 0, 6.2832); ctx.stroke();
        for (var m = 0, d = 0; m < 12; d += ML[m++]) trait(ctx, q, d - 0.5, R - 15, R, dk ? "#1a2740" : "#ffffff", 1.6); }); }
    function mois(ctx, q, R){ for (var m2 = 0, d2 = 0; m2 < 12; d2 += ML[m2++]){ var z = pt(q, d2 + ML[m2] / 2, R - 25); D.T(ctx, "JFMAMJJASOND"[m2], z[0], z[1], {s: 12.2, w: 700, c: D.MUT}); } }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, np = poses(), tir = !on && (st.att || np < 2), n = tir ? nn.value : np, pa = 1 - QA[n], pb = 1 - QB[n], cib = {}, dbl = {}, nd = 0, moi = 0, foc = st.focus || 0;
      for (i = 0; i < np; i++){ var dd = st.D[i]; cib[dd] = (cib[dd] || 0) + 1; if (cib[dd] === 2) nd++; if (dd === st.my) moi++; }
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (tir) D.head(ctx, W, "Un groupe de " + n + " personnes", ["chacun lance sa date sur les deux roues", "chacun lance sa date"]);
      else D.head(ctx, W, [[n + " personnes : ", D.INK], [pct1(pa), D.OTX], [" ; toi : ", D.INK], [pct1(pb), D.GREEN]], st.tries > 1 ? [(st.vz > 0.5 && st.tries !== st.q ? "en tout, " : "observé sur ") + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1), "observé : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1)] : ["deux du groupe ont la même date ; quelqu'un a la tienne", "doublon dans le groupe ; quelqu'un a ta date", "doublon ; ta date"]);
      /* ---- file des personnes, ou 200 groupes ---- */
      var y0 = 90, hA = 344; D.card(ctx, 10, y0, W - 20, hA);
      G.gl = st.vz > 0.5 ? [22, 90, W - 22, 434] : null; var vz = D.ease(st.vz), rz = 1 - D.u(vz, 0, 0.5), gz = D.u(vz, 0.5, 1);
      if (gz > 0 && st.lot.length) grille(gz); G.pp = [];
      function grille(al){ var q0 = on ? st.tries : st.q, cw = (W - 44) / 20, ch = 20, yg0 = y0 + 34, d1 = 0, m1 = 0; ctx.save(); ctx.globalAlpha = al; D.fit(ctx, ["1 case = 1 groupe de " + nn.value + " personnes tirées au hasard", "1 case = 1 groupe de " + nn.value + " au hasard"], 22, y0 + 18, W - 44, {s: 14, w: 800, a: "left"});
        D.raw(ctx, function(){ var co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 0; i < 200; i++){ var x = 22 + (i % 20) * cw, y = yg0 + Math.floor(i / 20) * ch, z = st.lot[i]; ctx.fillStyle = i >= q0 ? (dk ? "#1b2a42" : "#f0f3f7") : z[0] ? co : dk ? "#33476a" : "#c9d5e3"; D.rr(ctx, x + 1, y + 1, cw - 2, ch - 2, 3); ctx.fill(); if (i < q0){ d1 += z[0]; m1 += z[1]; if (z[1]){ D.disc(ctx, x + cw / 2, y + ch / 2, 6.4, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, x + cw / 2, y + ch / 2, 4.8, cv); } } }
          D.rr(ctx, 22, y0 + 259, 15, 15, 3); ctx.fillStyle = co; ctx.fill(); D.disc(ctx, 29.5, y0 + 296, 5.4, cv); });
        D.fit(ctx, ["au moins deux ont la même date : " + d1 + " sur " + q0, "un doublon : " + d1 + " sur " + q0], 46, y0 + 267, W - 70, {s: 15, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, ["quelqu'un a ta date : " + m1 + " sur " + q0, "ta date : " + m1 + " sur " + q0], 46, y0 + 296.5, W - 70, {s: 15, w: 800, c: D.GREEN, a: "left"});
        D.fit(ctx, on ? ["calcul : " + pct1(pa) + " et " + pct1(pb)] : ["calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique ici pour revoir les roues", "calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique : les roues"], 46, y0 + 324, W - 70, {s: 13.5, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = rz;
      if (rz > 0){ var nv = Math.max(on ? 23 : nn.value, 1), rgs = nv > 30 ? 2 : 1, col = Math.ceil(nv / rgs), px = Math.min(20, (W - 44 - 58) / col), r = Math.min(px * 0.32, rgs > 1 ? 4.2 : 8); D.T(ctx, "n = " + n, 22, y0 + 28, {s: 15, w: 800, a: "left"}); for (i = 0; i < nv; i++){ var xx = 22 + 58 + (i % col + 0.5) * px, yy = y0 + (rgs > 1 ? 17 + Math.floor(i / col) * 17 : 23), pr = st.ck >= st.a[i]; G.pp.push([xx, yy]); D.perso(ctx, xx, yy, r, i < np && st.D[i] === st.my ? D.GREEN : i < np && cib[st.D[i]] > 1 ? D.RED : D.TONS[i % 4], {nu: r < 3.2, al: pr ? 1 : 0.24}); } }
      /* ---- deux roues de l'année ---- */
      var dx = (W - 20) / 2, R = Math.min(88, dx / 2 - 13), pt0 = R < 80, cy = y0 + 74 + R, yf = cy + R + (pt0 ? 52 : 27), yc = yf + (pt0 ? 37 : 33), C = [[10 + dx / 2, cy], [10 + dx * 1.5, cy]]; G.r = rz > 0.5 ? [[C[0][0], cy, R], [C[1][0], cy, R]] : null; if (rz > 0){
      [0, 1].forEach(function(j){ var q = C[j], cc = j ? D.GREEN : D.ORANGE; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        anneau(ctx, q, R, dk); for (i = 0; i < np; i++) trait(ctx, q, st.D[i], R - 15, R, j ? D.MUT : cib[st.D[i]] > 1 ? D.RED : D.ORANGE, j ? 1.6 : cib[st.D[i]] > 1 ? 3.6 : 2.6); if (j) trait(ctx, q, st.my, R - 17, R + 5, D.GREEN, 4); ctx.restore(); });
      /* dates lancées : une bille roule sur l'anneau et s'arrête sur la date (elle ne passe sur aucun texte) */
      if (rz >= 1) for (i = Math.max(0, np - 1); i < NX; i++){ var u = (st.ck - st.a[i]) / FL; if (u < 0) break; if (u >= 1) continue; [0, 1].forEach(function(j){ var z = pt(C[j], st.D[i] - 210 * Math.pow(1 - u, 2.2), R - 7.5); D.raw(ctx, function(){ D.disc(ctx, z[0], z[1], 6, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, z[0], z[1], 4.6, D.nt(ctx, j ? D.MUT : D.ORANGE)); }); }); }
      /* textes des roues, par-dessus les dates en vol */
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX, Q = j ? QB : QA; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35; mois(ctx, q, R);
        D.T(ctx, q3(Q[n]), q[0], q[1] - (pt0 ? 0 : 8), {s: Q[n] < 0.0005 ? 18 : mob ? 20 : 23, w: 800, c: D.INK}); if (pt0) D.fit(ctx, [j ? "personne n'a ta date" : "toutes différentes"], q[0], cy + R + 18, dx - 10, {s: 13, w: 700, c: D.MUT}); else { D.T(ctx, j ? "personne" : "toutes", q[0], q[1] + 12, {s: 12.4, w: 700, c: D.MUT}); D.T(ctx, j ? "n'a ta date" : "différentes", q[0], q[1] + 26, {s: 12.4, w: 700, c: D.MUT}); }
        /* produit écrit sous la roue */
        var F = function(a){ return {f: [String(a), "365"]}; }, L; if (j) L = n < 3 ? (n ? [F(364)].concat(n > 1 ? [" · ", F(364)] : []) : ["1"]) : [{p: [F(364)], e: String(n)}]; else L = n < 4 ? [F(365)].concat(n > 1 ? [" · ", F(364)] : [], n > 2 ? [" · ", F(363)] : []) : mob ? ["1 · ", F(364), " · … · ", F(366 - n)] : [F(365), " · ", F(364), " · … · ", F(366 - n)]; D.eq(ctx, L, q[0], yf, {s: mob ? 14 : 14.5, a: "center", mx: dx - 14, c: ct});
        /* conclusion */
        if (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6)) D.fit(ctx, ["1 − " + q3(Q[n]) + " ≈ " + pct1(1 - Q[n])], q[0], yc, dx - 16, {s: mob ? 15 : 17, w: 800, c: ct});
        if (n > 1 && (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6))) D.fit(ctx, j ? [n + " paires avec toi"] : [D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires entre eux" : " paire entre eux")], q[0], yc + 21, dx - 16, {s: 13, w: 700, c: D.MUT}); ctx.restore(); });
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        D.fit(ctx, j ? ["cible : ta date, " + jour(st.my), "ta date, " + jour(st.my), jour(st.my)] : [(mob ? "" : "cible : ") + Object.keys(cib).length + (Object.keys(cib).length > 1 ? " dates prises" : " date prise")], q[0], y0 + 60, dx - 34, {s: 14, w: 800, c: ct}); ctx.restore(); });
      /* éclat sur une coïncidence */
      for (i = 0; i < np; i++){ var ag = st.ck - st.a[i] - FL; if (ag < 0 || ag > 1.4) continue; var s0 = st.D.slice(0, i).indexOf(st.D[i]) >= 0; [0, 1].forEach(function(j){ if (j ? st.D[i] !== st.my : !s0) return; var z = pt(C[j], st.D[i], R - 7.5), g = (ag * 1.5) % 1; ctx.strokeStyle = D.rgba(j ? D.GREEN : D.RED, 1 - g); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(z[0], z[1], 5 + 6 * g, 0, 6.2832); ctx.stroke(); }); }
      if (!on && !st.tries && rz >= 1 && st.T % 6 < 2.4){ var zz = pt(C[1], st.my, R - 6); D.appel(ctx, zz[0], zz[1], 9, D.GREEN, st.T); }
      } ctx.restore();
      /* ---- graphique : ce qui reste (toutes différentes) et son contraire ---- */
      var yg = y0 + hA + 8, hg = 610 - yg, ax; D.card(ctx, 10, yg, W - 20, hg); D.fit(ctx, ["probabilité d'au moins une coïncidence, selon n", "P(au moins une coïncidence), selon n"], 22, yg + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      ax = D.plot(ctx, {L: 65, R: W - 26, T: yg + 36, B: 610 - 24, x0: 0, x1: NX, y0: 0, y1: 1, xt: [10, 20, 30, 40, 50, 60, 70].map(function(z){ return [z, z]; }), yt: [[0, "0"], [0.5, "50\u00a0%"], [1, "100\u00a0%"]]}); G.ax = ax; G.gr = [ax.L, ax.T - 6, ax.R, ax.B + 16]; D.T(ctx, "n", ax.R, ax.B + 11, {s: 13, w: 800, a: "right"});
      var lw = (ax.R - ax.L) / NX; D.raw(ctx, function(){ var c0 = dk ? "rgba(130,160,210,.16)" : "rgba(26,95,168,.09)", co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 1; i <= n; i++){ var x = ax.X(i) - lw / 2 + 0.4, w = Math.max(1, lw - 0.8); ctx.fillStyle = c0; ctx.fillRect(x, ax.T, w, ax.B - ax.T); ctx.fillStyle = co; ctx.fillRect(x, ax.Y(1 - QA[i]), w, ax.B - ax.Y(1 - QA[i])); ctx.fillStyle = cv; ctx.fillRect(x, ax.Y(1 - QB[i]), w, ax.B - ax.Y(1 - QB[i])); } });
      if (!on || t > TD){ var P1 = [], P2 = []; for (i = Math.max(1, n); i <= NX; i++){ P1.push([ax.X(i), ax.Y(1 - QA[i])]); P2.push([ax.X(i), ax.Y(1 - QB[i])]); } D.line(ctx, P1, D.rgba(D.ORANGE, 0.55), 2.2); D.line(ctx, P2, D.rgba(D.GREEN, 0.55), 2.2); } D.line(ctx, [[ax.L, ax.Y(0.5)], [ax.R, ax.Y(0.5)]], D.MUT, 1.6, [6, 4]);
      if (n > 1 && (!on || t > TD + 1.6)){ var dr = n > 52, xl = ax.X(n) + (dr ? -9 : 9), yA = ax.Y(pa), yB = ax.Y(pb); if (dr){ D.tag(ctx, pct1(pa), xl, ax.T + 24, {s: 14, c: D.OTX, a: "right"}); D.tag(ctx, pct1(pb), xl, yB - 17, {s: 14, c: D.GREEN, a: "right"}); } else { D.T(ctx, pct1(pa), xl, D.clamp(yA + (pa < 0.4 ? -6 : 12), ax.T + 9, ax.B - 34), {s: 14.5, w: 800, c: D.OTX, a: "left", halo: true}); if (!on || t > TD + 5) D.T(ctx, pct1(pb), xl, Math.min(yB - 14, ax.B - 14), {s: 14.5, w: 800, c: D.GREEN, a: "left", halo: true}); } }
      if (st.tries > 1 && (!on || t > TD + 12.2)){ [[st.hits, pa], [st.mine, pb]].forEach(function(z, j){ D.dot(ctx, ax.X(n), ax.Y(z[0] / st.tries), j ? D.GREEN : D.OTX, 5); }); }
      V.end();
      ro.set(0, D.fx(n * (n - 1) / 2, 0)); ro.set(1, on && t < TD + 1.6 ? "?" : pct1(pa)); ro.set(2, on && t < TD + 5 ? "?" : pct1(pb));   /* la démo ne donne pas la réponse avant son titre */ ro.set(3, st.tries ? st.hits + " / " + st.mine + " sur " + D.fx(st.tries, 0) : "—");
      nt(on ? "Chaque personne tire sa date au hasard parmi 365 jours équiprobables. Tu ne fais pas partie du groupe. Dans la démo, le groupe a été choisi : la première coïncidence y tombe juste à la 23e personne, ce qui n'arrive que dans 3 groupes sur 100 environ. Les 200 groupes sont toujours les mêmes et tombent tout près du calcul ; quand tu cliques, les tirages sont vraiment au hasard et s'en écartent souvent davantage." : tir ? "On tire " + n + " personnes au hasard : chacune lance sa date. À gauche, elle doit éviter les dates déjà prises ; à droite, la tienne." : st.tries > 1 ? "Observé sur " + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " avec un doublon (calcul : " + pct1(pa) + ") ; ta date y apparaît dans " + D.pc(st.mine / st.tries, 1) + " des groupes (calcul : " + pct1(pb) + "). Les points du graphique sont ces fréquences observées." : "Avec " + n + " personnes, il y a " + D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires" : " paire") + " dans le groupe" + (n > 3 ? ", mais seulement " : " et ") + n + " paires avec toi. " + (nd ? "Dans ce groupe : " + nd + " date" + (nd > 1 ? "s" : "") + " partagée" + (nd > 1 ? "s" : "") + " (en rouge)." : "Dans ce groupe, aucune date partagée.") + (moi ? " " + (moi > 1 ? moi + " personnes ont" : "Une personne a") + " ta date." : ""), "");
    }
    tire(ST.rng(GR)); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { st.ck += dt; if (st.att && poses() >= nn.value) fini(); if (st.vue && st.lot.length && st.q < 200) revele(Math.floor(200 * D.u(st.ck, st.tg, st.tg + 1.4))); st.vz = D.clamp(st.vz + (st.vue ? 1 : -1) * dt / 0.4, 0, 1); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
