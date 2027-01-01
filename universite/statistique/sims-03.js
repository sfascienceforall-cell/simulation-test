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
/* Biostatistique BA1 · chapitre 3 : Bayes et tests diagnostiques */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st, Phi = ST.Phi;
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function vpp(pr, se, sp){ var tp = pr * se, fp = (1 - pr) * (1 - sp); return tp + fp > 0 ? tp / (tp + fp) : 0; }
function vpn(pr, se, sp){ var tn = (1 - pr) * sp, fn = pr * (1 - se); return tn + fn > 0 ? tn / (tn + fn) : 0; }
var CVP = P.green, CFP = P.red, CFN = P.amber, CVN = "#8fc6ad";

/* 1 ---------------------------------------------------------------- */
/* <v8 us-c03-tableau> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : 10 000 personnes, un point chacune, se rangent elles-mêmes dans les quatre cases du tableau ; une ligne ou une colonne du tableau est relue en grand en dessous (VPP, VPN, Se, Sp) */
var N0 = 10000, ALEA = [], RANG = [];
(function(){ var r = ST.rng(31), i, j, t; for (i = 0; i < N0; i++){ RANG.push(i); ALEA.push(r()); } for (i = N0 - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = RANG[i]; RANG[i] = RANG[j]; RANG[j] = t; } })();
/* teinte = état réel (rouge : malade, bleu : sain) ; intensité = résultat du test (vif : positif, pâle : négatif) */
var COUL = [["#c8372d", "#ff6f66"], ["#e58f85", "#b0605d"], ["#1f63b0", "#5ea0f0"], ["#a9b9ce", "#4f6484"]];
function nb(v){ return D.nz(v, 1); }
function pcv(v){ return v > 0.9995 && v < 1 ? D.nz(v * 100, 3) + "\u00a0%" : D.nz(v * 100, v > 0.985 && v < 1 ? 2 : 1) + "\u00a0%"; }
function rond(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; }
function eg(v){ return rond(v * 100, v > 0.985 ? 2 : 1) ? " = " : " ≈ "; }
SFA.sim({
  id: "us-c03-tableau", ch: "c03", tag: "Fréquences naturelles",
  titre: "Le tableau 2×2 sur 10 000 personnes",
  resume: "10 000 personnes, un point chacune, se rangent dans les quatre cases du tableau : sur 585 tests positifs, 90 vrais malades seulement, soit 15,4 %.",
  but: "Regarde la foule se ranger : malades ou sains (colonnes), test positif ou négatif (lignes). Glisse la prévalence sur l'échelle, puis clique une ligne ou une colonne du tableau : ses personnes descendent, et tu lis la VPP, la VPN, la sensibilité ou la spécificité.",
  aRetenir: "Se = VP/(VP + FN) et Sp = VN/(VN + FP) se lisent en colonne et ne dépendent pas de la prévalence ; VPP = VP/(VP + FP) et VPN = VN/(VN + FN) se lisent en ligne et en dépendent. Raisonne en effectifs : « sur 10 000 personnes… ».",
  piege: "« Test positif » ne veut pas dire « malade à 90 % » : 90 %, c'est la sensibilité, la part des malades que le test détecte. Si la maladie est rare, la majorité des positifs peuvent être de faux positifs.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5, HA = 328, HG = 520;
    var pr = k.slider("Prévalence", 0.1, 50, 0.1, 1, "%", stop), se = k.slider("Sensibilité", 50, 100, 1, 90, "%", stop), sp = k.slider("Spécificité", 50, 100, 1, 95, "%", stop);
    var sg = k.seg("Lire le tableau", [["pos", "Positifs : VPP"], ["neg", "Négatifs : VPN"], ["mal", "Malades : Se"], ["sai", "Sains : Sp"]], "pos", function(v){ choisir(v); });
    var demo = D.demo(k, start), ro = k.readouts(["VPP", "VPN", "Faux positifs / vrais positifs", "Positifs au total"]), nt = D.note(k);
    var st = {u1: 1, u2: 1, u3: 1, h: HA, sel: "pos", T: 0, wake: 5, drag: false}, IM = {};
    function stop(){ demo.stop(); st.u1 = st.u2 = 1; if (st.h !== HA || st.u3 <= 0) st.u3 = 0.001; st.h = HA; }
    function choisir(v){ stop(); if (v !== st.sel) st.u3 = 0.001; st.sel = v; sg.set(v); }
    /* effectifs attendus : au plus une décimale (10 000 × prévalence est un multiple de 10) */
    function calc(){ var M = Math.round(N0 * pr.value / 100), A = N0 - M, VP = Math.round(M * se.value) / 100, FP = Math.round(A * (100 - sp.value)) / 100, q = {M: M, A: A, VP: VP, FN: M - VP, FP: FP, VN: A - FP};
      q.n = [Math.round(VP - 1e-9), 0, Math.round(FP - 1e-9), 0]; q.n[1] = M - q.n[0]; q.n[3] = A - q.n[2]; q.P = VP + FP; q.Ng = q.FN + q.VN; q.vpp = q.P > 0 ? VP / q.P : NaN; q.vpn = q.Ng > 0 ? q.VN / q.Ng : NaN; return q; }
    /* ---- démo ---- */
    function start(){ se.set(90); sp.set(95); drive(0); }
    function drive(t){ st.u1 = D.u(t, 1.9, 4); st.u2 = D.u(t, 4.8, 6.9); st.h = D.lerp(HG, HA, D.ease(D.u(t, 8.1, 9)));
      var s = t >= 14.2 && t < 19.3 ? "neg" : "pos"; if (s !== st.sel || t === 0){ st.sel = s; sg.set(s); } st.u3 = s === "neg" ? D.u(t, 14.4, 15.9) : t < 14.2 ? D.u(t, 8.8, 10.1) : 1;
      pr.set(t < 19.8 ? 1 : Math.round(5 * Math.pow(10, D.ease(D.u(t, 19.8, 22.2)))) / 5); }
    function titre(t){ return D.titre(t, [[0, "Positif : malade à 90 % ?", ["1 % de malades (en rouge) ; le test en détecte 90 %", "1 % de malades ; le test en détecte 90 %"]],
        [1.7, [["100 malades", D.RED], [" et 9 900 sains", D.BLUE]], ["sur 10 000 personnes, un point chacune", "sur 10 000 personnes, un point chacune"]],
        [4.6, [["90 malades positifs", D.RED], [", 495 sains aussi", D.BLUE]], ["90 % des 100 malades, mais 5 % des 9 900 sains", "90 % de 100, mais 5 % de 9 900"]],
        [8, "Et parmi les 585 positifs ?", ["on rassemble la ligne « test + » du tableau", "on rassemble la ligne « test + »"]],
        [10.1, [["VPP = 90/585 ≈ 15,4 %", D.RED]], ["après un positif, 15 % de risque d'être malade, pas 90 %", "15 % de risque d'être malade, pas 90 %"]],
        [14.2, "Et si le test est négatif ?", ["on rassemble la ligne « test − » du tableau", "on rassemble la ligne « test − »"]],
        [15.9, [["VPN ≈ 99,89 %", D.BLUE]], ["sur 9 415 négatifs, 10 malades ont échappé au test", "10 malades ratés sur 9 415 négatifs"]],
        [19.3, "Et avec 10 % de malades ?", ["même test, même Se, même Sp : seule la foule change", "même test : seule la foule change"]],
        [22.3, [["VPP : 15,4 → 66,7 %", D.RED]], ["900 malades et 450 sains parmi les 1 350 positifs", "900 malades sur 1 350 positifs"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (G.pr && Math.abs(p.y - G.pr[1]) < 17 && p.x > G.pr[2] - 12 && p.x < G.pr[3] + 12) return "pr"; if (G.z) for (var q in G.z) if (D.inBox(G.z[q], p, 2)) return q; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 4; var p = V.pt(q), z = st.drag ? "pr" : zone(p); if (type === "move"){ c.cv.style.cursor = z === "pr" ? "ew-resize" : z ? "pointer" : "default"; return; }
      if (type === "down" && z){ if (z === "pr"){ stop(); st.drag = true; } else choisir(z); } if (st.drag && type !== "up") pr.set(D.clamp(Math.round(10 * Math.pow(10, G.lx(p.x))) / 10, 0.1, 50)); if (type === "up") st.drag = false; k.redraw(); });
    /* ---- rangement des points : colonnes remplies de haut en bas, à partir de la gauche ---- */
    function pas(w, h, n){ if (n < 1) return 99; var a = Math.sqrt(w * h / n); while (Math.ceil(n / Math.max(1, Math.floor(h / a + 1e-6))) * a > w + 0.01) a *= 0.99; return a; }
    function plan(W, hA, n){ var cle = [W, hA, n].join("|"); if (G.cle === cle) return G.pl; var mob = W < 420, x0 = 22, x1 = W - 22, y0 = 90 + 42, y1 = 90 + hA - 50, ws = 26, xa = x0 + ws + 5, wt = x1 - xa, ht = y1 - y0, LT = 29, i, j, b = null, wl, hh;
      function ok(w1, h1){ return Math.min((w1 - 12) * (h1 - LT - 6) / Math.max(1, n[0]), (w1 - 12) * (ht - 5 - h1 - LT - 6) / Math.max(1, n[1]), (wt - 5 - w1 - 12) * (h1 - LT - 6) / Math.max(1, n[2]), (wt - 5 - w1 - 12) * (ht - 5 - h1 - LT - 6) / Math.max(1, n[3])); }
      var mw = mob ? 114 : 132, mh = 74; for (wl = mw; wl <= wt - 5 - mw; wl += 2) for (hh = mh; hh <= ht - 5 - mh; hh += 2){ var s = ok(wl, hh); if (!b || s > b[0] * 1.0005) b = [s, wl, hh]; }
      wl = b[1]; hh = b[2]; var C = [[xa, y0, wl, hh], [xa, y0 + hh + 5, wl, ht - 5 - hh], [xa + wl + 5, y0, wt - 5 - wl, hh], [xa + wl + 5, y0 + hh + 5, wt - 5 - wl, ht - 5 - hh]], a2 = 99;
      for (i = 0; i < 4; i++) a2 = Math.min(a2, pas(C[i][2] - 12, C[i][3] - LT - 6, n[i]));
      var M = n[0] + n[1], A = n[2] + n[3], a0 = pas(wt + ws + 5, ht + 8, N0), nl = Math.floor((ht + 8) / a0 + 1e-6), nc = Math.ceil(N0 / nl), a1 = Math.min(pas(wl - 12, ht - 12, M), pas(C[2][2] - 12, ht - 12, A)), P = [0, 0, 0].map(function(){ return new Float32Array(2 * N0); }), px0 = (x1 - x0) / nc, py0 = (ht + 8) / nl, d = 0;
      for (i = 0; i < N0; i++){ j = RANG[i]; P[0][2 * i] = x0 + (Math.floor(j / nl) + 0.5 + 0.35 * (ALEA[j] - 0.5)) * px0; P[0][2 * i + 1] = y0 - 8 + (j % nl + 0.5 + 0.35 * (ALEA[N0 - 1 - j] - 0.5)) * py0; }
      function bloc(Q, i0, m, x, y, w, h, a){ var r = Math.max(1, Math.min(Math.floor(h / a + 1e-6), Math.max(Math.ceil(1.15 * Math.sqrt(m)), Math.ceil(m / Math.floor(w / a + 1e-6))))); for (var q = 0; q < m; q++){ Q[2 * (i0 + q)] = x + (Math.floor(q / r) + 0.5 + 0.34 * (ALEA[q] - 0.5)) * a; Q[2 * (i0 + q) + 1] = y + (q % r + 0.5 + 0.34 * (ALEA[N0 - 1 - q] - 0.5)) * a; } }
      bloc(P[1], 0, M, C[0][0] + 6, y0 + 6, wl - 12, ht - 12, a1); bloc(P[1], M, A, C[2][0] + 6, y0 + 6, C[2][2] - 12, ht - 12, a1);
      for (i = 0; i < 4; i++){ bloc(P[2], d, n[i], C[i][0] + 6, C[i][1] + LT, C[i][2] - 12, C[i][3] - LT - 6, a2); d += n[i]; }
      G.cle = cle; return (G.pl = {C: C, P: P, a: [Math.min(px0, py0), a1, a2], x0: x0, x1: x1, y0: y0, y1: y1, ws: ws, wl: wl, hh: hh, xa: xa}); }
    /* image gardée en mémoire d'un dessin fixe (jusqu'à 10 000 points) */
    function image(ctx, nom, cle, x, y, w, h, fn){ var z = c.cv.width / c.W * V.sc, kk = [cle, w, h, z, D.dk(ctx)].join("|"), m = IM[nom]; if (!m || m.k !== kk){ var o = document.createElement("canvas"), g; o.width = Math.ceil(w * z); o.height = Math.ceil(h * z); g = o.getContext("2d"); g.scale(z, z); g.translate(-x, -y); fn(g); m = IM[nom] = {k: kk, o: o}; } ctx.drawImage(m.o, x, y, w, h); }
    function points(g, q, i0, m, a, col, al){ if (m < 1 || al <= 0) return; var r = a * (a > 3 ? 0.36 : 0.4), i, x, y, e = i0 + m; g.save(); g.globalAlpha *= al; g.fillStyle = col; g.beginPath();
      if (r < 1.1) for (i = i0; i < e; i++){ q(i); g.rect(G.px - r, G.py - r, 2 * r, 2 * r); } else for (i = i0; i < e; i++){ q(i); g.moveTo(G.px + r, G.py); g.arc(G.px, G.py, r, 0, 6.2832); } g.fill(); g.restore(); }
    function pers(g, L, col){ g.fillStyle = col; g.beginPath(); L.forEach(function(q){ var a = q[2], r = a * 0.25; if (a < 5){ r = a * 0.38; g.moveTo(q[0] + r, q[1]); g.arc(q[0], q[1], r, 0, 6.2832); return; } g.moveTo(q[0] + r, q[1] - a * 0.19); g.arc(q[0], q[1] - a * 0.19, r, 0, 6.2832); g.moveTo(q[0] - r * 1.62, q[1] + a * 0.43); g.arc(q[0], q[1] + a * 0.43, r * 1.62, Math.PI, 0); g.closePath(); }); g.fill(); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, Q = calc(), n = Q.n, pl = plan(W, st.h, n), C = pl.C, P = pl.P, i, co = function(z){ return COUL[z][dk ? 1 : 0]; }, NEU = dk ? "#7f95b6" : "#7d90ab", ROU = dk ? "#ff6f66" : "#c8372d";
      var LN = {pos: {t: "positifs", T: "Les " + nb(Q.P) + " positifs", i: [0, 2], v: Q.vpp, n: "VPP", s: ["VP", "VP + FP"], f: [Q.VP, Q.P], c: D.RED, d: ["part de malades", "parmi les positifs"], l: [[nb(Q.VP) + " malades", D.RED], [nb(Q.FP) + " sains", D.BLUE]]}, neg: {T: "Les " + nb(Q.Ng) + " négatifs", i: [3, 1], v: Q.vpn, n: "VPN", s: ["VN", "VN + FN"], f: [Q.VN, Q.Ng], c: D.BLUE, d: ["part de sains", "parmi les négatifs"], l: [[nb(Q.VN) + " sains", D.BLUE], [nb(Q.FN) + " malades", D.RED]]},
        mal: {T: "Les " + nb(Q.M) + " malades", i: [0, 1], v: Q.VP / Q.M, n: "Se", s: ["VP", "VP + FN"], f: [Q.VP, Q.M], c: D.RED, d: ["part de positifs", "parmi les malades"], l: [[nb(Q.VP) + " positifs", D.RED], [nb(Q.FN) + " négatifs", "#a8554c"]]}, sai: {T: "Les " + nb(Q.A) + " sains", i: [3, 2], v: Q.VN / Q.A, n: "Sp", s: ["VN", "VN + FP"], f: [Q.VN, Q.A], c: D.BLUE, d: ["part de négatifs", "parmi les sains"], l: [[nb(Q.VN) + " négatifs", "#566a87"], [nb(Q.FP) + " positifs", D.BLUE]]}}, L = LN[st.sel];
      var cache = on && (t < 10.1 || t >= 14.2 && t < 15.9 || t >= 19.3 && t < 22.3) || st.u3 < 1, val = isNaN(L.v) ? "—" : pcv(L.v);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [[L.n + (isNaN(L.v) ? " : " : eg(L.v)) + (cache && !isNaN(L.v) ? "…" : val), L.c]], isNaN(L.v) ? ["aucun test positif avec ces réglages"] : st.sel === "pos" ? [nb(Q.VP) + " vrais positifs et " + nb(Q.FP) + " faux positifs sur 10 000 personnes", nb(Q.VP) + " vrais, " + nb(Q.FP) + " faux positifs"] : st.sel === "neg" ? [nb(Q.VN) + " vrais négatifs et " + nb(Q.FN) + " malades ratés sur 10 000 personnes", nb(Q.VN) + " vrais, " + nb(Q.FN) + " faux négatifs"] : st.sel === "mal" ? ["le test détecte " + nb(Q.VP) + " malades sur " + nb(Q.M) + " : une qualité du test", nb(Q.VP) + " malades détectés sur " + nb(Q.M)] : [nb(Q.VN) + " sains négatifs sur " + nb(Q.A) + " : une qualité du test", nb(Q.VN) + " sains négatifs sur " + nb(Q.A)]);
      /* ---- le tableau ---- */
      var y0 = 90, a1 = D.ease(D.u(st.u1, 0.16, 0.5)), a2 = D.ease(D.u(st.u2, 0, 0.45)); D.card(ctx, 10, y0, W - 20, st.h); G.z = null;
      if (st.u1 < 0.14){ ctx.save(); ctx.globalAlpha = 1 - D.u(st.u1, 0, 0.14); D.fit(ctx, ["10 000 personnes"], 22, y0 + 20, W * 0.5, {s: 14.5, w: 800, a: "left"}); D.fit(ctx, ["dont " + nb(Q.M) + " malades", nb(Q.M) + " malades"], W - 22, y0 + 20, W * 0.45, {s: 14.5, w: 800, a: "right", c: D.RED}); ctx.restore(); }
      /* fond des cases : deux colonnes, puis quatre cases */
      if (a1 > 0){ ctx.save(); ctx.globalAlpha = a1; D.raw(ctx, function(){ C.forEach(function(q, j){ var hp = st.u2 <= 0 && j % 2 === 0, y = q[1], hh = q[3]; if (st.u2 <= 0 && j % 2) return; if (hp) hh = pl.y1 - pl.y0; D.rr(ctx, q[0], y, q[2], hh, 7); ctx.fillStyle = j < 2 ? (dk ? "rgba(255,111,102,.10)" : "rgba(200,55,45,.065)") : (dk ? "rgba(94,160,240,.10)" : "rgba(31,99,176,.065)"); ctx.fill(); }); }); ctx.restore();
        G.z = {mal: [C[0][0], y0 + 10, C[0][0] + C[0][2], y0 + 36], sai: [C[2][0], y0 + 10, C[2][0] + C[2][2], y0 + 36], pos: [pl.x0, C[0][1], pl.x0 + pl.ws, C[0][1] + C[0][3]], neg: [pl.x0, C[1][1], pl.x0 + pl.ws, C[1][1] + C[1][3]]}; }
      /* en-têtes : des onglets à cliquer */
      function onglet(id, txt, col, al, rot){ var b = G.z[id], act = st.sel === id && st.h === HA, w = b[2] - b[0], hh = b[3] - b[1]; if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ var cc = D.nt(ctx, col); D.rr(ctx, b[0], b[1], w, hh, 7); ctx.fillStyle = act ? (dk ? D.shade(cc, -0.35) : cc) : dk ? "#22344f" : "#ffffff"; ctx.fill(); ctx.strokeStyle = cc; ctx.lineWidth = 1.5; ctx.stroke(); ctx.translate((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); if (rot) ctx.rotate(-Math.PI / 2); D.fit(ctx, txt, 0, 0.5, (rot ? hh : w) - 10, {s: 14, w: 800, c: act ? "#ffffff" : cc}); }); ctx.restore(); }
      if (G.z){ onglet("mal", [nb(Q.M) + " malades"], D.RED, a1); onglet("sai", [nb(Q.A) + " sains"], D.BLUE, a1); onglet("pos", ["test +"], D.OTX, a2, 1); onglet("neg", ["test −"], "#566a87", a2, 1); }
      /* la ligne ou la colonne lue en dessous est encadrée */
      if (st.h < HG && st.u2 >= 1){ var z = L.i.slice().sort(), bA = C[z[0]], bB = C[z[1]]; ctx.save(); ctx.globalAlpha = on ? D.u(t, 8.2, 8.8) : 1; ctx.strokeStyle = st.sel === "pos" ? D.ORANGE : st.sel === "neg" ? "#566a87" : L.c; ctx.lineWidth = 2.4; D.rr(ctx, bA[0] - 1, bA[1] - 1, bB[0] + bB[2] - bA[0] + 2, bB[1] + bB[3] - bA[1] + 2, 8); ctx.stroke(); ctx.restore(); }
      /* les 10 000 points */
      var deb = [0, n[0], n[0] + n[1], n[0] + n[1] + n[2]];
      if (st.u2 >= 1) image(ctx, "tab", G.cle, 10, 86, W - 20, st.h, function(g){ for (i = 0; i < 4; i++) points(g, function(j){ G.px = P[2][2 * j]; G.py = P[2][2 * j + 1]; }, deb[i], n[i], pl.a[2], co(i), 1); });
      else if (st.u1 <= 0) image(ctx, "foule", G.cle, 10, 86, W - 20, st.h, function(g){ points(g, function(j){ G.px = P[0][2 * j]; G.py = P[0][2 * j + 1]; }, Q.M, Q.A, pl.a[0], NEU, 1); points(g, function(j){ G.px = P[0][2 * j]; G.py = P[0][2 * j + 1]; }, 0, Q.M, pl.a[0] * 1.35, ROU, 1); });
      else D.raw(ctx, function(){ var f = st.u2 > 0 ? 1 : 0, u = f ? st.u2 : st.u1, A = P[f], B = P[f + 1], aa = D.lerp(pl.a[f], pl.a[f + 1], D.ease(u)), pos = function(j){ var e = D.clamp(u * 1.5 - 0.5 * ALEA[j], 0, 1); e = e * e * (3 - 2 * e); G.px = A[2 * j] + (B[2 * j] - A[2 * j]) * e; G.py = A[2 * j + 1] + (B[2 * j + 1] - A[2 * j + 1]) * e; }, mc = f ? D.ease(u) : 0;
          for (i = 3; i >= 0; i--) points(ctx, pos, deb[i], n[i], aa * (i < 2 && !f ? D.lerp(1.35, 1, u) : 1), D.mix(i < 2 ? ROU : NEU, co(i), mc), 1); });
      if (on && t < 1.7){ ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.cos(t * 7); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; for (i = 0; i < 6; i++){ ctx.beginPath(); ctx.arc(P[0][2 * i], P[0][2 * i + 1], 8, 0, 6.2832); ctx.stroke(); } ctx.restore(); }
      /* effectif de chaque case */
      if (a2 > 0){ ctx.save(); ctx.globalAlpha = D.u(st.u2, 0.55, 1); [["vrais positifs", "vrais pos.", Q.VP, D.RED], ["faux négatifs", "faux nég.", Q.FN, "#a8554c"], ["faux positifs", "faux pos.", Q.FP, D.BLUE], ["vrais négatifs", "vrais nég.", Q.VN, "#566a87"]].forEach(function(q, j){ var b = C[j], s = mob ? 18 : 20, w = D.T(ctx, nb(q[2]), b[0] + 7, b[1] + 16, {s: s, w: 800, c: q[3], a: "left"}); D.fit(ctx, [q[0], q[1]], b[0] + 12 + w, b[1] + 17, b[2] - w - 17, {s: 13, w: 700, c: q[3], a: "left"}); }); ctx.restore(); }
      /* échelle de la prévalence (logarithmique) */
      var yr = y0 + st.h - 29, tp = "prévalence " + D.nz(pr.value, 1) + " %", xl = 22 + (mob ? 124 : 142), xr = W - 34, X = function(l){ return xl + (l + 1) / (Math.log10(50) + 1) * (xr - xl); }; G.lx = function(x){ return (x - xl) / (xr - xl) * (Math.log10(50) + 1) - 1; }; G.pr = [X(Math.log10(pr.value)), yr, xl, xr];
      D.T(ctx, tp, 22, yr + 1, {s: mob ? 13 : 14.5, w: 800, a: "left"}); D.raw(ctx, function(){ D.line(ctx, [[xl, yr], [xr, yr]], dk ? "#3a4c6b" : "#cfd9e5", 5); D.line(ctx, [[xl, yr], [G.pr[0], yr]], D.nt(ctx, D.RED), 5); });
      [0.1, 1, 10, 50].forEach(function(v){ var x = X(Math.log10(v)); D.T(ctx, D.nz(v, 1) + " %", x, yr + 18, {s: 12.2, w: 600, c: D.MUT}); }); if (!on) D.appel(ctx, G.pr[0], yr, 9, D.RED, st.T); D.dot(ctx, G.pr[0], yr, D.RED, 7.5);
      /* ---- la ligne (ou la colonne) lue, en grand ---- */
      var yb = y0 + st.h + 8, hb = 610 - yb, ab = D.u(st.h, HG - 40, HA); if (ab > 0){ ctx.save(); ctx.globalAlpha = ab; D.card(ctx, 10, yb, W - 20, hb); ctx.restore(); }
      if (st.h <= HA){ var n1 = n[L.i[0]], n2 = n[L.i[1]], xg = 22, wg = W - 44, yg = yb + 32, hg = 88, pt = n1 + n2, gr = false, aa = Math.min(17, pas(wg - 8, hg, Math.max(1, pt))), ab2 = aa, e, w2 = 0, u3 = st.u3;
        if (aa < 7 && n2 > 0 && n2 * 100 < hg * wg * 0.16){ gr = true; ab2 = Math.min(13, hg / Math.ceil(Math.sqrt(n2 * 0.9))); ab2 = Math.max(9, Math.min(13, ab2)); w2 = Math.ceil(n2 / Math.floor(hg / ab2)) * ab2; aa = pas(wg - w2 - 12, hg, n1); }
        else while (aa > 1 && (Math.ceil(n1 / Math.floor(hg / aa)) + Math.ceil(n2 / Math.floor(hg / aa))) * aa + (n1 && n2 ? 7 : 0) > wg) aa *= 0.99; if (!gr) ab2 = aa;
        var r1 = Math.floor(hg / aa + 1e-6), r2 = Math.floor(hg / ab2 + 1e-6), xb = xg + Math.ceil(n1 / r1) * aa + (n1 ? (gr ? 12 : 7) : 0), l1 = [], l2 = [];
        function place(j, second){ var a = second ? ab2 : aa, r = second ? r2 : r1, v = a < 5 ? 0.34 : 0; return [(second ? xb : xg) + (Math.floor(j / r) + 0.5 + v * (ALEA[j] - 0.5)) * a, yg + hg - (r - j % r - 0.5 + v * (ALEA[N0 - 1 - j] - 0.5)) * a, a]; }
        function vol(m, i0, second, out){ for (var j = 0; j < m; j++){ var z1 = place(j, second); if (u3 < 1){ var f = D.clamp(u3 * 1.5 - 0.5 * ALEA[j], 0, 1), q = i0 + j; f = f * f * (3 - 2 * f); if (f <= 0) continue; z1 = [D.lerp(P[2][2 * q], z1[0], f), D.lerp(P[2][2 * q + 1], z1[1], f), D.lerp(pl.a[2], z1[2], f)]; } out.push(z1); } }
        if (u3 > 0){ if (u3 < 1){ vol(n1, deb[L.i[0]], 0, l1); vol(n2, deb[L.i[1]], 1, l2); D.raw(ctx, function(){ pers(ctx, l1, co(L.i[0])); pers(ctx, l2, co(L.i[1])); }); }
          else image(ctx, "zoom", [st.sel, n1, n2, W].join(), 10, yb, W - 20, hb, function(g){ vol(n1, 0, 0, l1); vol(n2, 0, 1, l2); pers(g, l1, co(L.i[0])); pers(g, l2, co(L.i[1])); }); }
        ctx.save(); ctx.globalAlpha = on ? D.u(t, 9, 9.5) : 1; var s2 = 13.5, wl, sg2 = [[L.l[0][0], L.l[0][1]], [" + ", D.MUT], [L.l[1][0], L.l[1][1]]], gt = gr ? " (agrandis)" : ""; if (D.tw(ctx, L.T, 14.5, 800) + D.segW(ctx, sg2, 12.4) > W - 58) L.T = L.T.slice(4); wl = D.T(ctx, L.T, 22, yb + 18, {s: 14.5, w: 800, a: "left"}); while (s2 > 12.2 && D.segW(ctx, sg2, s2) > W - 58 - wl) s2 -= 0.2; if (gr && D.segW(ctx, sg2.concat([[gt]]), s2) <= W - 60 - wl) sg2.push([gt, D.MUT]); D.seg(ctx, sg2, W - 22, yb + 18, s2, "right");
        var ye = yb + hb - 33, sy = [L.n + " = ", {f: [L.s[0], L.s[1]]}, " = ", {f: [nb(L.f[0]), nb(L.f[1])]}, cache ? [" = ?", L.c] : [(isNaN(L.v) ? " : " : eg(L.v)) + val, L.c]], we = D.eq(ctx, sy, 22, ye, {s: 19, mx: W - 44}); if (W - 44 - we > 128){ D.T(ctx, L.d[0], W - 22, ye - 9, {s: 13.5, w: 700, c: D.MUT, a: "right"}); D.T(ctx, L.d[1], W - 22, ye + 9, {s: 13.5, w: 700, c: D.MUT, a: "right"}); } ctx.restore(); }
      V.end();
      /* cases et note */
      ro.set(0, on && (t < 10.1 || t >= 19.3 && t < 22.3) ? "?" : isNaN(Q.vpp) ? "—" : pcv(Q.vpp)); ro.set(1, on && (t < 15.9 || t >= 19.3 && t < 22.3) ? "?" : isNaN(Q.vpn) ? "—" : pcv(Q.vpn)); ro.set(2, on && (t < 6.9 || t >= 19.3 && t < 22.3) ? "?" : Q.VP > 0 ? D.nz(Q.FP / Q.VP, Q.FP / Q.VP < 1 ? 2 : 1) + " pour 1" : "—"); ro.set(3, on && (t < 6.9 || t >= 19.3 && t < 22.3) ? "?" : nb(Q.P));
      var fin = " Effectifs attendus pour 10 000 personnes" + (rond(Q.VP, 0) && rond(Q.FP, 0) ? "." : " : ce sont des moyennes, d'où les décimales.");
      if (on && t < 10.1) nt("Exemple de test : sensibilité 90 %, spécificité 95 %, maladie présente chez 1 % des gens. Couleur vive : test positif ; couleur pâle : test négatif.");
      else if (isNaN(Q.vpp)) nt("Aucun positif : la VPP n'est pas définie." + fin);
      else if (on && t >= 19.3 && t < 22.3) nt("La prévalence passe de 1 % à 10 % : la sensibilité et la spécificité restent les mêmes.");
      else if (st.sel === "mal" || st.sel === "sai") nt("On lit en colonne : " + (st.sel === "mal" ? "Se = " + D.nz(se.value, 0) : "Sp = " + D.nz(sp.value, 0)) + " % quelle que soit la prévalence. Change-la pour le vérifier, puis reviens à la ligne « test + »." + fin, "ok");
      else if (Q.vpp < 0.5) nt("Avec cette prévalence, plus de la moitié des tests positifs sont de faux positifs : la VPP (" + pcv(Q.vpp) + ") est inférieure à 50 %." + fin, "warn");
      else if (Q.vpp === 1) nt("Spécificité de 100 % : aucun faux positif, donc tout positif est malade (VPP = 100 %)." + fin, "ok");
      else nt("Les vrais positifs sont au moins aussi nombreux que les faux positifs (VPP " + pcv(Q.vpp) + ")." + fin, "ok");
    }
    start(); k.draw(function(){ st.wake = 4; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.u3 < 1){ st.u3 = Math.min(1, st.u3 + dt / 1.1); st.wake = Math.max(st.wake, 0.5); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c03-tableau> */

/* 2 ---------------------------------------------------------------- */
/* <v8 us-c03-prevalence> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : 200 personnes sur une place ; celles dont le test est positif montent sur l'estrade, et on y compte les vrais malades */
var Q = D.Q, H = 620, ROU = "#d1402e", BLE = "#2f6fb8", N = 200, NC = 20, NL = 10;
SFA.sim({
  id: "us-c03-prevalence", ch: "c03", tag: "Dépistage",
  titre: "La valeur prédictive dépend de la prévalence",
  resume: "Deux cents personnes, un même test : celles qui sont positives montent sur l'estrade. Quand la maladie devient rare, l'estrade se remplit de gens en bonne santé et la VPP s'effondre.",
  but: "Glisse le point le long de la courbe (ou le curseur) pour changer la prévalence : compte les malades (rouge) et les sains (bleu) sur l'estrade des positifs. Glisse la maquette pour la tourner. L'échelle logarithmique éclaire les maladies rares.",
  aRetenir: "Se et Sp sont des propriétés du test ; VPP et VPN sont des propriétés du test dans une population. VPP augmente avec la prévalence, VPN diminue.",
  piege: "Même un test à 99 % de sensibilité et de spécificité a une VPP faible pour une maladie à 1 pour 10 000.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), PE = [], cle = "", cpt = {}, sp0 = {};
    var se = k.slider("Sensibilité", 50, 100, 0.5, 95, "%", stop), sp = k.slider("Spécificité", 50, 100, 0.5, 95, "%", stop), pr = k.slider("Prévalence", 0.1, 100, 0.1, 5, "%", stop), lg = k.toggle("Échelle logarithmique de la prévalence", false, stop);
    var demo = D.demo(k, function(){ se.set(95); sp.set(95); lg.set(false); orb.remet(); drive(0); }), ro = k.readouts(["VPP", "VPN", "RV+", "RV−"]), nt = D.note(k), P0 = 0.5;
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ P0 = va(t, [[9.4, 0.5], [12.6, 0.05], [16.6, 0.05], [18.4, 0.01], [26.6, 0.01]]); pr.set(Math.round(P0 * 1000) / 10); }
    function vpp1(p, a, b){ var x = p * a, y = (1 - p) * (1 - b); return x + y > 0 ? x / (x + y) : null; } function vpn1(p, a, b){ var x = (1 - p) * b, y = p * (1 - a); return x + y > 1e-12 ? x / (x + y) : null; }
    function pcv(v){ if (v == null) return "—"; if (v > 0.99995 && v < 1) return "> 99,99 %"; return D.nz(v * 100, v > 0.9985 && v < 1 ? 2 : 1) + " %"; }
    /* ---- deux cents personnes : place sur l'esplanade, rang de tirage pour la maladie et pour le test ---- */
    (function(){ var r = ST.rng(77), i, a = [], b = []; for (i = 0; i < N; i++){ a.push([r(), i]); b.push([r(), i]); } a.sort(function(x, y){ return x[0] - y[0]; }); b.sort(function(x, y){ return x[0] - y[0]; }); for (i = 0; i < N; i++){ var x = i % NC, y = Math.floor(i / NC); PE.push({h: [-1.19 + 2.38 * x / (NC - 1) + (r() - 0.5) * 0.035 + (y % 2 ? 0.025 : -0.025), -0.66 + 0.86 * y / (NL - 1) + (r() - 0.5) * 0.030], ph: r() * 6.28, p: null, s: 0}); } a.forEach(function(q, j){ PE[q[1]].m = j; }); b.forEach(function(q, j){ PE[q[1]].k = j; }); })();
    /* qui est malade, qui est positif, et sa place sur l'estrade ; part = fraction de la foule déjà testée */
    function trie(p, a, b, part){ var q = [p.toFixed(4), a, b, part.toFixed(3)].join(); if (q === cle) return; cle = q; var ar = function(z){ return Math.round(z + 1e-6); }, nm = ar(N * p), vp = Math.min(nm, ar(N * p * a)), fp = Math.min(N - nm, ar(N * (1 - p) * (1 - b))), M = [], F = [], i; PE.forEach(function(e){ e.mal = e.m < nm; (e.mal ? M : F).push(e); }); function r(x, y){ return x.k - y.k; } M.sort(r); F.sort(r);
      M.forEach(function(e, j){ e.pos = j < vp && e.k < part * N; }); F.forEach(function(e, j){ e.pos = j < fp && e.k < part * N; }); var A = M.filter(function(e){ return e.pos; }), B = F.filter(function(e){ return e.pos; }), n = Math.max(1, vp + fp), s = Math.min(0.165, Math.sqrt(1.18 / n)), nr = Math.max(1, Math.min(6, Math.floor(0.46 / s + 1e-6) + 1)), ca = Math.ceil(vp / nr), cb = Math.ceil(fp / nr); while ((ca + cb) * s > 2.34) s *= 0.97; var L = (ca + cb - 1 + (ca && cb ? 0.8 : 0)) * s, a0 = -L / 2;
      function place(G, o){ G.forEach(function(e, j){ e.q = [a0 + (o + Math.floor(j / nr)) * s, 0.655 + (j % nr - (nr - 1) / 2) * Math.min(s, 0.46 / Math.max(1, nr - 1))]; }); } place(A, 0); place(B, ca + (ca && cb ? 0.8 : 0)); cpt = {vp: vp, fp: fp, fn: nm - vp, vn: N - nm - fp}; }
    function bouge(dt){ var u = 1 - Math.exp(-dt * 3.4); PE.forEach(function(e){ var t = e.pos ? [e.q[0], e.q[1], 0.07] : [e.h[0], e.h[1], 0]; if (!e.p){ e.p = t.slice(); e.s = e.mal ? 1 : 0; return; } e.v = Math.hypot(t[0] - e.p[0], t[1] - e.p[1]); for (var i = 0; i < 3; i++) e.p[i] += (t[i] - e.p[i]) * u; e.s += ((e.mal ? 1 : 0) - e.s) * Math.min(1, dt * 5); }); }
    var TI = [[0, "Test positif : es-tu malade ?"],
      [3.2, "On teste tout le monde"],
      [5.8, [["50 % de malades : ", 0], ["on peut s'y fier", ROU]], ["95 positifs sur 100 sont vraiment malades", "95 positifs sur 100 sont malades"]],
      [9.4, "La maladie devient rare"],
      [12.8, [["5 % de malades : ", 0], ["1 positif sur 2 est sain", BLE]], ["avec le même test"]],
      [16.6, [["1 % de malades : ", 0], ["?", BLE]]],
      [18.4, [["1 % : ", 0], ["5 sur 6 sont sains", BLE]], ["sur l'estrade, parmi les positifs"]],
      [22.4, [["Et un test négatif ? ", 0], ["Il rassure", BLE]], ["99,95 % des négatifs sont sains"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 22; if (orb.geste(type, p, p.y > G.y0 - 6)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.y0 - 6 ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ var u = D.clamp((p.x - A.L) / (A.R - A.L), 0, 1); pr.set(D.clamp(Math.round((lg.value ? Math.pow(10, u * 3 - 3) : u) * 1000) / 10, 0.1, 100)); k.redraw(); } if (type === "up") drag = false; });
    /* ---- une personne, dessinée une fois par couleur puis recopiée (silhouette simple, vue de trois quarts) ---- */
    function pion(Y, r, col){ var w = Math.ceil(0.17 * Y.S), h = Math.ceil(0.30 * Y.S), m = document.createElement("canvas"); m.width = Math.ceil(w * 2 * r); m.height = Math.ceil((h + w) * r); var x = m.getContext("2d"); x._raw = true; x.scale(r, r); x.translate(w, h); var s = Y.S, rx = 0.036 * Y.rx, ry = 0.036 * Y.ry, hb = 0.120 * Y.vz, rs = 0.029 * Y.rx, rh = 0.037 * s;
      x.fillStyle = Y.n ? "rgba(0,8,20,.42)" : "rgba(40,50,70,.22)"; x.beginPath(); x.ellipse(0.016 * s, 0.016 * s, rx * 1.35, ry * 1.35, 0, 0, 6.2832); x.fill();
      x.fillStyle = D.lin(x, -rx, 0, rx, 0, [[0, D.shade(col, 0.02)], [0.34, D.shade(col, 0.24)], [0.7, D.shade(col, -0.08)], [1, D.shade(col, -0.30)]]); x.beginPath(); x.ellipse(0, 0, rx * 0.80, ry * 0.80, 0, 0, Math.PI); x.lineTo(-rs * 1.15, -hb * 0.72); x.bezierCurveTo(-rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 0.72); x.closePath(); x.fill();
      var y = -hb * 0.96 - rh * 0.62; x.beginPath(); x.arc(0, y, rh, 0, 6.2832); x.fillStyle = D.shade(col, -0.22); x.fill(); x.save(); x.clip(); x.fillStyle = D.shade(col, 0.16); x.beginPath(); x.arc(-rh * 0.2, y - rh * 0.22, rh * 0.96, 0, 6.2832); x.fill(); x.fillStyle = D.shade(col, 0.48); x.beginPath(); x.arc(-rh * 0.34, y - rh * 0.38, rh * 0.42, 0, 6.2832); x.fill(); x.restore(); return {c: m, x: w, y: h, w: m.width / r, h: m.height / r}; }
    var A1 = 1.3, B0 = -1.14, B1 = 1.0;
    function decor(x, Y){ var n = Y.n, i; Y.socle(x, -A1, A1, B0, B1, {sol: "beton", ep: 0.14, pas: 0.20}); Y.poly(x, [[-A1, B0, 0], [A1, B0, 0], [A1, -0.76, 0], [-A1, -0.76, 0]], n ? "#4a6b3e" : "#a9d08a");
      /* marquage de l'esplanade */ var bl = n ? "#5d7aa3" : "#ffffff"; [[-1.27, -0.735, 2.54, 0.014], [-1.27, 0.285, 2.54, 0.014], [-1.27, -0.735, 0.014, 1.02], [1.256, -0.735, 0.014, 1.034]].forEach(function(q){ Y.poly(x, [[q[0], q[1], 0], [q[0] + q[2], q[1], 0], [q[0] + q[2], q[1] + q[3], 0], [q[0], q[1] + q[3], 0]], bl); });
      /* centre de dépistage : croix verte, auvent, porte */ Y.ombre(x, -0.66, -0.90, 0.34, 0.16); Y.maison(x, -1.22, -1.08, 0.86, 0.26, 0.34, "#eef3f8", {ne: 1, nf: 5, lum: 0}); Y.poly(x, [[-0.86, -0.819, 0], [-0.72, -0.819, 0], [-0.72, -0.819, 0.20], [-0.86, -0.819, 0.20]], n ? "#16294a" : "#5f7088"); Y.boite(x, -0.94, -0.82, 0.215, 0.30, 0.09, 0.022, n ? "#1f8f6c" : "#16a07a");
      var cx = -0.79, cz = 0.30, g = n ? "#38c793" : "#0f8a66"; [[0.050, 0.017], [0.017, 0.050]].forEach(function(q){ Y.poly(x, [[cx - q[0], -0.818, cz - q[1]], [cx + q[0], -0.818, cz - q[1]], [cx + q[0], -0.818, cz + q[1]], [cx - q[0], -0.818, cz + q[1]]], g); }); }
    function estrade(x, Y){ var n = Y.n, o = n ? ["#33466a", "#8a5a1c", "#6f4714"] : ["#fff8ec", "#eda94a", "#d98f2c"]; Y.poly(x, [[-1.25, 0.99, 0], [1.28, 0.99, 0], [1.28, 0.38, 0], [1.25, 0.36, 0], [-1.25, 0.36, 0]], n ? "#16233a" : "#b9c2cd", 0.8); Y.boite(x, -1.25, 0.36, 0, 2.50, 0.58, 0.07, o); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), p = on ? P0 : pr.value / 100, a = se.value / 100, b = sp.value / 100, pp = vpp1(p, a, b), pn = vpn1(p, a, b), part = on ? D.ease(D.u(t, 3.2, 5.2)) : 1, yc = G.y0 = mob ? 384 : 412, log = lg.value; trie(p, a, b, part); if (!PE[0].p) bouge(0);
      Q.fond(ctx, c.W, c.H); var ps = D.nz(p * 100, 1);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Prévalence " + ps + " % : ", 0], ["VPP " + pcv(pp), ROU]], pp > 0.9995 ? "ici, un test positif veut dire malade" : Math.abs(pp - 0.5) < 0.005 ? ["sur l'estrade, un positif sur deux est en bonne santé", "un positif sur deux est en bonne santé"] : pp < 0.5 ? ["la plupart des positifs sont en bonne santé"] : ["la plupart des positifs sont vraiment malades"]);
      var a0 = Math.PI / 4 + orb.a, e0 = 0.6154797 + orb.e, kS = 1.2247449, bm = (B0 + B1) / 2, pz = kS * Math.sin(e0) * (2 * A1 * Math.sin(a0) + (B1 - B0) * Math.cos(a0)), cz = kS * Math.cos(e0), haut = 84, bas = yc - 10, SS = Math.min((W - 28) / (kS * Math.hypot(2 * A1, B1 - B0)), (bas - haut) / (pz + 0.44 * cz), 130), CY = (haut + bas) / 2 + (0.30 - 0.14) * cz * SS / 2 - bm * kS * Math.cos(a0) * Math.sin(e0) * SS, CX = W / 2 + bm * kS * Math.sin(a0) * SS, Y = Q.vue(SS, CX, CY, dk, orb), rt = ctx.getTransform().a;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "place", function(x){ decor(x, Y); estrade(x, Y); });
        var ck = [SS.toFixed(2), orb.e.toFixed(3), dk, rt.toFixed(2)].join(); if (sp0.k !== ck) sp0 = {k: ck, r: pion(Y, rt, dk ? "#f0594a" : "#dc4634"), b: pion(Y, rt, dk ? "#5b93d8" : "#4a86c8")};
        var L = [[-0.20, -0.96, 0.34], [0.20, -0.93, 0.28], [0.62, -0.96, 0.36], [1.06, -0.94, 0.30]].map(function(q){ return [q[0], q[1], function(){ Y.arbre(ctx, q[0], q[1], q[2], T0); }]; });
        PE.forEach(function(e){ var g = e.p; L.push([g[0], g[1], function(){ var s = e.s > 0.5 ? sp0.r : sp0.b, v = Math.min(1, (e.v || 0) * 3), q = Y.I(g[0], g[1], g[2] + 0.020 * v * Math.abs(Math.sin(T0 * 11 + e.ph)) + 0.006 * Math.abs(Math.sin(T0 * 1.6 + e.ph))); ctx.drawImage(s.c, q[0] - s.x, q[1] - s.y, s.w, s.h); }]); }); Y.trie(ctx, L); });
      /* étiquettes : ce qu'on compte sur l'estrade et sur la place */
      var f = mob ? 13 : 14.5, mt = function(n, s){ return n + " " + s + (n > 1 ? "s" : ""); }, al = on ? D.u(t, 5.2, 5.8) : 1;
      if (al > 0.02){ ctx.save(); ctx.globalAlpha *= al; var g1 = Y.I(-0.98, 0.94, 0.03), g2 = Y.I(0.42, -0.70, 0.12); Q.tag(ctx, mob ? 62 : 72, yc - (mob ? 50 : 56), [["test positif", "#8a5206", f], [mt(cpt.vp, "malade"), ROU, f], [mt(cpt.fp, "sain"), BLE, f]], g1[0], g1[1], W); Q.tag(ctx, W - (mob ? 62 : 72), mob ? 116 : 124, [["test négatif", 0, f], [mt(cpt.vn, "sain"), BLE, f], [mt(cpt.fn, "malade"), ROU, f]], g2[0], g2[1], W); ctx.restore(); }
      if (!SFA.studio) orb.conseil(ctx, W - 96, yc - 17, T0);
      /* ---- carte du bas : l'estrade en proportion, puis les deux courbes ---- */
      var bx = 14, bw = W - 28; Q.carte(ctx, bx, yc, bw, H - yc - 14); var xb = bx + 14 + (mob ? 62 : 68), wb = bx + bw - 16 - xb, yb = yc + 12, hb = 24, vis = on ? D.u(t, 5.5, 6) : 1; D.T(ctx, "positifs", bx + 14, yb + hb / 2 + 0.5, {s: 14.5, w: 800, c: "#8a5206", a: "left"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, xb, yb, wb, hb, 7); ctx.clip(); ctx.fillStyle = dk ? "#24354f" : "#e3e9f0"; ctx.fillRect(xb, yb, wb, hb); ctx.globalAlpha *= vis; ctx.fillStyle = "#2f6fb8"; ctx.fillRect(xb, yb, wb, hb); ctx.fillStyle = "#d1402e"; ctx.fillRect(xb, yb, wb * pp, hb); ctx.restore(); ctx.save(); ctx.globalAlpha *= vis; var tient = function(u, s, v){ var L = [s + pcv(v), pcv(v)].filter(function(z){ return wb * u > D.tw(ctx, z, 14, 800) + 15; }); return L[0]; }, t1 = tient(pp, "malades : ", pp), t2 = tient(1 - pp, "sains : ", 1 - pp); if (t1 && t2 && (t1.length < 8) !== (t2.length < 8) && Math.abs(pp - 0.5) < 0.2){ t1 = pcv(pp); t2 = pcv(1 - pp); } if (t1) D.T(ctx, t1, xb + 8, yb + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff", a: "left"}); if (t2) D.T(ctx, t2, xb + wb - 8, yb + hb / 2 + 0.5, {s: 14, w: 800, c: "#ffffff", a: "right"}); ctx.restore(); if (vis < 0.02) D.T(ctx, "?", xb + wb / 2, yb + hb / 2 + 0.5, {s: 16, w: 800, c: dk ? "#b9cdea" : "#5f6b7a"}); });
      var XT = log ? [[0, "0,1 %"], [1 / 3, "1 %"], [2 / 3, "10 %"], [1, "100 %"]] : [[0, "0"], [0.2, "20 %"], [0.4, "40 %"], [0.6, "60 %"], [0.8, "80 %"], [1, "100 %"]], YT = [[0, ""], [0.5, "50 %"], [1, "100 %"]], vide = function(z){ return [z[0], null]; }, A = G.A = D.plot(ctx, {L: bx + 62, R: bx + bw - 32, T: yc + 70, B: H - 61, x0: 0, x1: 1, y0: 0, y1: 1, xt: XT.map(vide), yt: YT.map(vide)}); XT.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 16, {s: 14, w: 600, c: D.MUT}); }); YT.forEach(function(z){ D.T(ctx, z[1], A.L - 8, A.Y(z[0]), {s: 14, w: 600, c: D.MUT, a: "right"}); });
      function U(z){ return log ? (Math.log(Math.max(z, 0.001)) / Math.LN10 + 3) / 3 : z; }
      D.T(ctx, mob ? "prévalence" : "prévalence (part de malades)", A.R + 18, A.B + 34, {s: 14, w: 700, c: D.MUT, a: "right"}); var av = on ? D.u(t, 22.4, 23) : 1, lp = [["VPP : malades parmi les positifs", "VPN : sains parmi les négatifs"], ["VPP : positifs malades", "VPN : négatifs sains"]].filter(function(z){ return D.tw(ctx, z[0] + z[1], 14, 800) + 18 < bw - 28; })[0] || ["VPP", "VPN"]; if (av < 0.01) lp = ["VPP : malades parmi les positifs"]; D.T(ctx, lp[0], bx + 14, A.T - 16, {s: 14, w: 800, c: ROU, a: "left"}); if (av > 0.01){ ctx.save(); ctx.globalAlpha *= av; D.T(ctx, lp[1], bx + bw - 14, A.T - 16, {s: 14, w: 800, c: BLE, a: "right"}); ctx.restore(); }
      function courbe(fn, col, x0){ var L = [], i, n = 220; for (i = 0; i <= n; i++){ var u = x0 + (1 - x0) * Math.pow(i / n, log ? 1 : 2), z = log ? Math.pow(10, u * 3 - 3) : u, y = fn(Math.max(z, 1e-7), a, b); if (y != null) L.push([A.X(u), A.Y(y)]); } if (L.length > 1) D.line(ctx, L, col, 3); }
      var deb = on && t < 19.1 ? D.lerp(U(p), 0, D.u(t, 18.4, 19.1)) : 0, ac = on ? D.u(t, 5.5, 6.1) : 1, px = A.X(U(p)); if (av > 0.01){ ctx.save(); ctx.globalAlpha *= av; courbe(vpn1, BLE, 0); ctx.restore(); } if (ac > 0.01){ ctx.save(); ctx.globalAlpha *= ac; courbe(vpp1, ROU, deb); ctx.restore(); }
      D.line(ctx, [[px, A.B], [px, A.T]], D.MUT, 1.4, [4, 4]); if (pn != null && av > 0.5) D.dot(ctx, px, A.Y(pn), BLE, 6); if (ac > 0.5){ if (!on) D.appel(ctx, px, A.Y(pp), 9, ROU, T0); D.dot(ctx, px, A.Y(pp), ROU, 7.5); }
      V.end();
      /* cases et note */
      var att = on && t < 5.8; ro.set(0, att ? "?" : pcv(pp)); ro.set(1, on && t < 22.4 ? "?" : pn == null ? "aucun négatif" : pcv(pn)); ro.set(2, b < 1 ? D.nz(a / (1 - b), 1) : "∞"); ro.set(3, D.nz((1 - a) / b, 3)); var nv = 10000 * p * a, nf = 10000 * (1 - p) * (1 - b);
      if (att) nt("En rouge, les malades ; en bleu, les personnes saines. VPP : part de vrais malades parmi les positifs. On teste les 200 personnes avec le même test (sensibilité 95 %, spécificité 95 %)."); else nt("Prévalence " + ps + " % : sur 10 000 personnes testées, " + D.fx(nv, 0) + " vrais positifs pour " + D.fx(nf, 0) + " faux positifs. Test : sensibilité " + D.nz(a * 100, 1) + " %, spécificité " + D.nz(b * 100, 1) + " %. La maquette arrondit à 200 personnes, valeurs d'exemple.", pp < 0.5 ? "warn" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } bouge(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c03-prevalence> */

/* 3 ---------------------------------------------------------------- */
/* <v8 us-c03-roc> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : 100 sains et 100 malades posés sur la valeur de leur marqueur ; le seuil se promène, et chaque seuil pose un point de la courbe ROC, qui se trace toute seule */
var QU = []; for (var q0 = 0; q0 < 100; q0++) QU.push(ST.invPhi((q0 + 0.5) / 100));   /* cent personnes « régulières » d'une loi normale : une par centile */
var TMN = -2, TMX = 6, EXT = 9;
function roc(d, t){ return [1 - Phi(t), 1 - Phi(t - d)]; }   /* [1 − Sp ; Se] */
function p1(v){ return D.fx(v * 100, 1) + "\u00a0%"; }
function se1(v){ return rnd(v * 100, 1) ? "= " : "≈ "; }
function rnd(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; }
SFA.sim({
  id: "us-c03-roc", ch: "c03", tag: "Seuil et courbe ROC",
  titre: "Déplacer le seuil : sensibilité contre spécificité",
  resume: "100 sains, 100 malades, un seuil qui se promène : chaque seuil donne une sensibilité, une spécificité et un point de la courbe ROC.",
  but: "Attrape le seuil et fais-le glisser : tout résultat au-dessus est dit positif. En bas, le point se promène sur la courbe ROC (tu peux aussi l'attraper). Glisse la poignée rouge Δ pour écarter ou rapprocher les deux groupes.",
  aRetenir: "Abaisser le seuil augmente la sensibilité et diminue la spécificité (et inversement). La courbe ROC trace Se contre 1 − Sp, un point par seuil ; l'aire AUC mesure la séparation des deux groupes (0,5 = hasard, 1 = parfait).",
  piege: "Modèle simplifié : deux lois normales de même écart-type. Le « meilleur » seuil dépend du coût d'un faux négatif contre celui d'un faux positif, pas seulement de l'indice de Youden (Se + Sp − 1).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28.5;
    var dl = k.slider("Écart Δ entre moyennes (en écarts-types)", 0, 4, 0.1, 2, "σ", stop), th = k.slider("Seuil", TMN, TMX, 0.1, 1, "", stop);
    k.button("Placer le seuil au meilleur compromis (Youden)", function(){ stop(); th.set(Math.round(D.clamp(dl.value / 2, TMN, TMX) * 10) / 10); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Sensibilité", "Spécificité", "AUC", "Se + Sp − 1"]), nt = D.note(k);
    var st = {tomb: 1, L: null, aire: 1, T: 0, wake: 5, drag: null, t: 1, d: 2};
    function stop(){ demo.stop(); st.tomb = 1; st.L = null; st.aire = 1; }
    function pose(d, t){ st.d = d; st.t = t; dl.set(Math.round(d * 10) / 10); th.set(Math.round(t * 10) / 10); }
    /* ---- démo : tout se déduit du temps t ---- */
    function start(){ drive(0); }
    function drive(t){ var s = t < 4.2 ? 3 : t < 10.4 ? D.lerp(3, -1, D.ease(D.u(t, 4.5, 8.1))) : t < 15.2 ? D.lerp(-1, 1, D.ease(D.u(t, 10.4, 11.5))) : t < 18.2 ? D.lerp(6, -2, D.u(t, 15.4, 17.9)) : t < 19.2 ? D.lerp(-2, 1, D.ease(D.u(t, 18.2, 19.2))) : 1, d = D.lerp(2, 0.4, D.ease(D.u(t, 22, 24.2)));
      if (t >= 19.2) s = d / 2; st.tomb = D.u(t, 0.1, 1.5); pose(d, s);
      st.L = t < 15.3 ? [[t < 4.2 ? 3 : t < 8.1 ? s : -1, 3]] : t < 17.9 ? [[-1, 3], [s, EXT]] : null; st.aire = D.u(t, 18, 18.6); }
    function titre(t){ return D.titre(t, [[0, "Où placer le seuil ?", ["100 sains, 100 malades, rangés selon un marqueur sanguin", "100 sains, 100 malades, un marqueur"]],
        [1.7, [["Seuil haut : Se ≈ 15,9 %", D.RED]], ["presque aucun faux positif, mais 84 malades ratés", "0 faux positif, mais 84 malades ratés"]],
        [4.3, "On abaisse le seuil…", ["plus de malades détectés, mais plus de faux positifs", "plus de détectés, plus de faux positifs"]],
        [8.1, [["Seuil bas : Sp ≈ 15,9 %", D.BLUE]], ["tous les malades sont détectés, mais 84 faux positifs", "0 malade raté, mais 84 faux positifs"]],
        [11.5, "Au milieu : Se = Sp ≈ 84,1 %", ["seuil 1 : c'est là que Se + Sp est la plus grande", "seuil 1 : Se + Sp est maximale"]],
        [15.2, "Un seuil = un point", ["tous les seuils, du plus haut au plus bas : la courbe ROC", "tous les seuils : la courbe ROC"]],
        [18, [["Aire sous la courbe ≈ 0,921", D.GREEN]], ["AUC = 1 : test parfait ; AUC = 0,5 : pile ou face", "1 : test parfait ; 0,5 : pile ou face"]],
        [21.8, "Et si les groupes se ressemblent ?", ["les malades se rapprochent des sains", "les malades se rapprochent des sains"]],
        [24.3, [["AUC : 0,921 → 0,611", D.GREEN]], ["la courbe se rapproche de la diagonale : test peu utile", "la courbe rejoint presque la diagonale"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (!G.X) return null; if (G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 18) return "r"; if (Math.hypot(p.x - G.hd[0], p.y - G.hd[1]) < 15) return "d"; if (p.y > G.yt - 14 && p.y < G.y2 && Math.abs(p.x - G.X(st.t)) < (p.y < G.yt + 14 ? 46 : 14)) return "t"; if (D.inBox(G.sq, p, 4)) return "r"; if (p.y > G.y1 + 20 && p.y < G.y2 && Math.abs(p.x - G.X(st.d)) < 1.4 * G.e) return "d"; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 4; var p = V.pt(q), z = st.drag ? st.drag[0] : zone(p); if (type === "move"){ c.cv.style.cursor = z === "r" ? "pointer" : z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = [z, z === "t" ? st.t - G.ix(p.x) : z === "d" ? st.d - G.ix(p.x) : 0]; }
      if (st.drag && type !== "up"){ if (z === "t") th.set(D.clamp(Math.round((G.ix(p.x) + st.drag[1]) * 10) / 10, TMN, TMX)); else if (z === "d") dl.set(D.clamp(Math.round((G.ix(p.x) + st.drag[1]) * 10) / 10, 0, 4)); else { var i, b = th.value, bd = 1e9; for (i = TMN * 10; i <= TMX * 10; i++){ var r = roc(dl.value, i / 10), e = Math.hypot(G.sq[0] + r[0] * G.S - p.x, G.sq[3] - r[1] * G.S - p.y); if (e < bd - 1e-9){ bd = e; b = i / 10; } } th.set(b); } }
      if (type === "up") st.drag = null; k.redraw(); });
    /* cent points posés sur leur vraie valeur, empilés sans se chevaucher */
    function pile(m, e, d){ var lv = []; return QU.map(function(z){ var x = (m + z) * e, l = 0; while (lv[l] !== undefined && x - lv[l] < d - 1e-6) l++; lv[l] = x; return [m + z, l]; }); }
    function render(){
      if (!demo.on){ st.d = dl.value; st.t = th.value; }
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, d = st.d, s = st.t, r = roc(d, s), se = r[1], sp = 1 - r[0], i;
      var atd = on && t < 1.7, NS = QU.filter(function(z){ return z > s; }).length, NM = QU.filter(function(z){ return z + d > s; }).length, auc = Phi(d / Math.SQRT2);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [["Se " + se1(se) + p1(se), D.RED], [" · ", D.MUT], ["Sp " + se1(sp) + p1(sp), D.BLUE]], ["seuil " + D.nz(s, 1) + " : " + (100 - NM) + " malade" + (NM < 99 ? "s" : "") + " raté" + (NM < 99 ? "s" : "") + " sur 100, " + NS + " faux positif" + (NS > 1 ? "s" : "") + " sur 100", "seuil " + D.nz(s, 1) + " : " + (100 - NM) + " raté" + (NM < 99 ? "s" : "") + ", " + NS + " faux positif" + (NS > 1 ? "s" : "")]);
      /* ---- les deux groupes ---- */
      var y0 = 90, hA = 262, L = 22, R = W - 22, e = (R - L) / 10, X = function(v){ return L + (v + 3) * e; }, HC = 74, dd = Math.sqrt(HC * e / 39.9), yt = y0 + 18, y1 = y0 + 124, y2 = y1 + 100, xs = X(s), pos = dk ? "rgba(244,197,66,.10)" : "rgba(224,138,30,.11)"; G.X = X; G.e = e; G.ix = function(x){ return (x - L) / e - 3; }; G.yt = yt; G.y1 = y1; G.y2 = y2;
      D.card(ctx, 10, y0, W - 20, hA);
      D.raw(ctx, function(){ ctx.fillStyle = pos; ctx.fillRect(xs, yt + 8, W - 14 - xs, y2 - yt - 8); });
      function groupe(m, yb, cv, cp, col, n){ var P = pile(m, e, dd), z, pv = D.raw; D.raw(ctx, function(){ var a = [], v; for (v = -3; v <= 7.001; v += 0.05) a.push([X(v), yb - ST.phi(v - m) / 0.39894 * HC]); ctx.beginPath(); ctx.moveTo(X(-3), yb); a.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(X(7), yb); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, col), dk ? 0.13 : 0.08); ctx.fill(); D.line(ctx, a, D.rgba(D.nt(ctx, col), 0.55), 1.8); D.line(ctx, [[L, yb], [R, yb]], dk ? "#3a4c6b" : "#b9c6d6", 1.8);
          P.forEach(function(q, j){ var u = D.u(st.tomb * 1.6 - 0.6 * ((j * 37) % 100) / 100, 0, 1); if (u <= 0) return; var y = yb - 1 - (q[1] + 0.5) * dd - 130 * (1 - u) * (1 - u); ctx.save(); ctx.globalAlpha = Math.min(1, u * 3); var x = X(q[0]), rr = dd * 0.46, pz = q[0] > s, cc = pz ? cv : cp; D.disc(ctx, x, y, rr, cc); if (pz && rr > 3) D.disc(ctx, x - rr * 0.3, y - rr * 0.32, rr * 0.3, "rgba(255,255,255,.35)"); ctx.restore(); }); }); }
      ctx.save(); D.rr(ctx, 10, y0, W - 20, hA, 12); ctx.clip();
      groupe(0, y1, dk ? "#5ea0f0" : "#1f63b0", dk ? "#45597a" : "#bccadb", D.BLUE); groupe(d, y2, dk ? "#ff6f66" : "#c8372d", dk ? "#8a5156" : "#eebcb6", D.RED); ctx.restore();
      /* ligne du seuil, poignée */
      D.line(ctx, [[xs, yt + 8], [xs, y2 + 6]], D.INK, 2.6);
      var t1 = y1 - HC - 13, t2 = y2 - HC - 13;
      D.T(ctx, "100 sains", L, t1, {s: 14, w: 800, c: D.BLUE, a: "left", halo: true}); D.fit(ctx, ["100 malades", "malades"], L, t2, X(0) - L - 10, {s: 14, w: 800, c: D.RED, a: "left", halo: true});
      if (!atd) D.fit(ctx, [NS + " positif" + (NS > 1 ? "s" : "") + " : 1 − Sp", NS + " positif" + (NS > 1 ? "s" : "")], R, t1, W * 0.34, {s: 14, w: 800, c: D.BLUE, a: "right", halo: true}); if (!atd) D.fit(ctx, [NM + " positif" + (NM > 1 ? "s" : "") + " : Se", NM + " positif" + (NM > 1 ? "s" : "")], R, t2, W * 0.34, {s: 14, w: 800, c: D.RED, a: "right", halo: true});
      /* écart des moyennes */
      var xm = X(0), xd = X(d); G.hd = [xd, t2 + 1]; D.line(ctx, [[xm, t2 - 5], [xm, t2 + 7]], D.BLUE, 2.2); if (xd - xm > 16) D.line(ctx, [[xm, t2 + 1], [xd, t2 + 1]], D.MUT, 1.8); if (!on) D.appel(ctx, xd, t2 + 1, 7, D.RED, st.T + 0.5); D.dot(ctx, xd, t2 + 1, D.RED, 6); if (xd - xm > 44) D.T(ctx, "Δ = " + D.nz(d, 1), (xm + xd) / 2 - 3, t2 + 1, {s: 13, w: 800, c: D.INK, halo: true, hw: 6});
      var tg = "seuil " + D.fx(s, 1), wg = D.tagW(ctx, tg, 14), xg = D.clamp(xs, 16 + wg / 2, W - 16 - wg / 2); if (xg - wg / 2 - 10 > L + D.tw(ctx, "← négatif", 13, 800)) D.T(ctx, "← négatif", xg - wg / 2 - 8, yt, {s: 13, w: 800, c: D.MUT, a: "right"}); if (xg + wg / 2 + 10 + D.tw(ctx, "positif →", 13, 800) < R) D.T(ctx, "positif →", xg + wg / 2 + 8, yt, {s: 13, w: 800, c: D.OTX, a: "left"});
      if (!on){ var ua = (st.T * 0.8) % 1; ctx.save(); ctx.strokeStyle = D.rgba(D.INK, 0.5 * (1 - ua)); ctx.lineWidth = 2; D.rr(ctx, xg - wg / 2 - 5 * ua, yt - 11.5 - 5 * ua, wg + 10 * ua, 23 + 10 * ua, 14); ctx.stroke(); ctx.restore(); } D.tag(ctx, tg, xg, yt, {s: 14, bg: dk ? "#4a6fa5" : D.INK});
      for (i = -2; i <= 6; i += 1) D.T(ctx, D.nz(i, 0), X(i), y2 + 12, {s: 12.4, w: 600, c: D.MUT}); D.fit(ctx, ["valeur du marqueur sanguin (en écarts-types)", "marqueur sanguin (en écarts-types)"], W / 2, y2 + 28, W - 44, {s: 13, w: 700, c: D.MUT});
      /* ---- courbe ROC ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, SQ = mob ? 178 : 202, xl = mob ? 52 : 66, yT = yb + (mob ? 26 : 18), yB = yT + SQ, xR = xl + SQ, GX = function(v){ return xl + v * SQ; }, GY = function(v){ return yB - v * SQ; }, gc = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; D.card(ctx, 10, yb, W - 20, hb); G.sq = [xl, yT, xR, yB]; G.S = SQ;
      D.raw(ctx, function(){ for (i = 0; i <= 4; i++){ D.line(ctx, [[GX(i / 4), yT], [GX(i / 4), yB]], gc, 1); D.line(ctx, [[xl, GY(i / 4)], [xR, GY(i / 4)]], gc, 1); } }); [0, 0.5, 1].forEach(function(v){ if (v || r[0] > 0.04 || r[1] > 0.07) D.T(ctx, D.nz(v, 1), GX(v), yB + 11, {s: 12.2, w: 600, c: D.MUT}); if (v) D.T(ctx, D.nz(v, 1), xl - 7, GY(v), {s: 12.2, w: 600, c: D.MUT, a: "right"}); });
      function part(a, b){ var P = [], v, n = Math.max(2, Math.ceil((b - a) / 0.05)); for (v = 0; v <= n; v++){ var q = roc(d, b + (a - b) * v / n); P.push([GX(q[0]), GY(q[1])]); } return P; }
      if (st.aire > 0){ ctx.save(); ctx.globalAlpha = st.aire; D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(GX(0), GY(0)); part(-5, EXT).forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(GX(1), GY(0)); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), dk ? 0.2 : 0.15); ctx.fill(); }); ctx.restore(); }
      D.line(ctx, [[GX(0), GY(0)], [GX(1), GY(1)]], D.MUT, 1.4, [5, 4]);
      (st.L || [[-5, EXT]]).forEach(function(z){ if (z[1] - z[0] > 0.01) D.line(ctx, part(z[0], z[1]), D.GREEN, 3.4); });
      var qx = GX(1 - sp), qy = GY(atd ? 0 : se); G.pt = [qx, qy]; D.line(ctx, [[xl, yB], [xR, yB]], D.MUT, 1.4); D.line(ctx, [[xl, yT], [xl, yB]], D.MUT, 1.4);
      if (qx > xl + 1) D.line(ctx, [[xl, yB], [qx, yB]], D.BLUE, 5); if (qy < yB - 1) D.line(ctx, [[xl, yB], [xl, qy]], D.RED, 5); D.line(ctx, [[xl, qy], [qx, qy]], D.RED, 1.5, [4, 3]); D.line(ctx, [[qx, yB], [qx, qy]], D.BLUE, 1.5, [4, 3]); if (!on) D.appel(ctx, qx, qy, 9, D.INK, st.T); if (!atd) D.dot(ctx, qx, qy, D.INK, 7.5);
      D.T(ctx, "1 − Sp", xl + SQ * 0.5 + (mob ? 30 : 34), yB + 12, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "Se", xl - 9, GY(0.75), {s: 13.5, w: 800, c: D.RED, a: "right"});
      /* les trois nombres */
      var xp = xR + (mob ? 18 : 34), wp = W - 22 - xp, et = wp < 200, cach = on && t < 18, ca2 = on && t > 21.8 && t < 24.3; [["Sensibilité Se", "Se", se, D.RED, p1(se)], ["Spécificité Sp", "Sp", sp, D.BLUE, p1(sp)], ["Aire AUC", "AUC", auc, D.GREEN, D.fx(auc, 3)]].forEach(function(q, j){ var y = yb + 28 + j * (et ? 70 : 67), hid = atd || j === 2 && (cach || ca2); D.fit(ctx, [q[0], q[1]], xp, y, wp, {s: 13.5, w: 800, c: q[3], a: "left"}); D.fit(ctx, [hid ? "?" : q[4]], et ? xp : W - 22, y + (et ? 20 : -1), wp, {s: mob ? 18 : 21, w: 800, c: q[3], a: et ? "left" : "right"}); var yj = y + (et ? 35 : 19); D.raw(ctx, function(){ D.rr(ctx, xp, yj, wp, 9, 4.5); ctx.fillStyle = dk ? "#2a3b57" : "#e3e9f1"; ctx.fill(); if (!hid){ ctx.save(); D.rr(ctx, xp, yj, wp, 9, 4.5); ctx.clip(); ctx.fillStyle = D.nt(ctx, q[3]); ctx.fillRect(xp, yj, wp * q[2], 9); ctx.restore(); } if (j === 2) D.line(ctx, [[xp + wp / 2, yj - 2], [xp + wp / 2, yj + 11]], dk ? "#c3d0e4" : "#5f6b7a", 1.6); }); if (j === 2) D.fit(ctx, ["repère : 0,5 = hasard", "0,5 : hasard"], xp + (mob ? 0 : wp / 2), yj + 21, wp, {s: 12.4, w: 700, c: D.MUT, a: mob ? "left" : "center"}); });
      V.end();
      /* cases et note */
      ro.set(0, atd ? "?" : p1(se)); ro.set(1, atd ? "?" : p1(sp)); ro.set(2, cach || ca2 ? "?" : D.fx(auc, 3)); ro.set(3, atd ? "?" : D.fx(se + sp - 1, 3));
      var mod = " Modèle : deux lois normales de même écart-type, valeurs d'exemple.";
      if (on && t < 18) nt("Un point = une personne. Couleur vive : résultat au-dessus du seuil, donc positif ; couleur pâle : négatif." + mod);
      else if (d < 0.2) nt("Groupes presque confondus : la courbe ROC colle à la diagonale (AUC " + (d === 0 ? "= 0,5" : "proche de 0,5") + "), le test n'apporte rien." + mod, "warn");
      else nt("AUC " + (on && ca2 ? "= ?" : "≈ " + D.fx(auc, 3)) + " : probabilité qu'un malade pris au hasard ait un marqueur plus élevé qu'un sain pris au hasard. Se + Sp − 1 est maximal au milieu des deux moyennes, pour un seuil de " + D.nz(d / 2, 2) + "." + mod, "ok");
    }
    start(); k.draw(function(){ st.wake = 4; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c03-roc> */

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c03-fagan", ch: "c03", tag: "Probabilité pré- et post-test",
  titre: "Nomogramme de Fagan : du pré-test au post-test",
  resume: "Une droite relie la probabilité avant le test, le rapport de vraisemblance et la probabilité après.",
  but: "Choisis Se, Sp et le résultat du test, puis fais glisser le point de gauche (probabilité pré-test) : la droite du nomogramme donne la probabilité post-test.",
  aRetenir: "RV+ = Se/(1 − Sp), RV− = (1 − Se)/Sp. Cote post-test = cote pré-test × RV. Un RV+ élevé (> 10) ou un RV− faible (< 0,1) modifie beaucoup la probabilité.",
  piege: "La probabilité pré-test n'est pas la prévalence générale : c'est la probabilité clinique pour ce patient, qui dépend de ses symptômes. Le test ne remplace jamais ce point de départ.",
  build: function(k, S){
    var c = ST.canvas(k, 420, .95, 480);
    var se = k.slider("Sensibilité", 50, 99, 1, 90, "%"), sp = k.slider("Spécificité", 50, 99, 1, 90, "%");
    var pre = k.slider("Probabilité pré-test", 1, 99, 1, 20, "%");
    var res = k.seg("Résultat du test", [["+", "Positif"], ["-", "Négatif"]], "+");
    var ro = k.readouts(["RV utilisé", "Cote pré-test", "Cote post-test", "Probabilité post-test"]);
    var nt = k.note("", "");
    var lay = {};
    function lo(p){ return Math.log10(p / (1 - p)); }
    ST.drag(c, function(){ if (!lay.s) return []; return [{id: "pre", x: lay.xs[0], y: lay.yc - lay.s * lo(pre.value / 100), r: 18}]; },
      function(id, q){ var l = (lay.yc - q.y) / lay.s, o = Math.pow(10, l), p = o / (1 + o); pre.set(ST.clamp(Math.round(p * 100), 1, 99)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var s1 = se.value / 100, s2 = sp.value / 100, rv = res.value === "+" ? s1 / (1 - s2) : (1 - s1) / s2;
      var p0 = pre.value / 100, o0 = p0 / (1 - p0), o1 = o0 * rv, p1 = o1 / (1 + o1);
      var H = c.H, W = c.W, yc = H / 2 - 6, s = (H - 80) / 9, xs = [W * 0.2, W * 0.5, W * 0.8]; lay.s = s; lay.yc = yc; lay.xs = xs;
      var yPre = yc - s * lo(p0), yPost = yc + s * lo(p1), yLR = yc + s * Math.log10(rv) / 2, ctx = c.ctx;
      xs.forEach(function(x, i){ S.draw.line(c, x, 22, x, H - 40, i === 1 ? P.mat : P.grey, 2); });
      [0.01, 0.1, 0.5, 1, 2, 5, 10, 20, 50, 80, 90, 95, 99, 99.9, 99.99].forEach(function(pp){ var l = lo(pp / 100);
        if (Math.abs(l) > 3.9) return;
        S.draw.line(c, xs[0] - 5, yc - s * l, xs[0] + 5, yc - s * l, P.grey, 1.2); S.draw.text(c, pp + "", xs[0] - 10, yc - s * l, {size: 10.5, align: "right", color: "#6b7685", weight: 600});
        S.draw.line(c, xs[2] - 5, yc + s * l, xs[2] + 5, yc + s * l, P.grey, 1.2); S.draw.text(c, pp + "", xs[2] + 10, yc + s * l, {size: 10.5, align: "left", color: "#6b7685", weight: 600}); });
      [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].forEach(function(r){ var y = yc + s * Math.log10(r) / 2; S.draw.line(c, xs[1] - 5, y, xs[1] + 5, y, P.mat, 1.2); if ([0.01, 0.1, 1, 10, 100].indexOf(r) >= 0) S.draw.text(c, F(r, 2) + "", xs[1] - 10, y, {size: 10.5, align: "right", color: P.mat, weight: 700}); });
      S.draw.text(c, "pré-test (%)", xs[0], H - 22, {size: 12}); S.draw.text(c, "rapport de vraisemblance", xs[1], H - 22, {size: 12, color: P.mat}); S.draw.text(c, "post-test (%)", xs[2], H - 22, {size: 12});
      ctx.save(); ctx.beginPath(); ctx.rect(0, 14, W, H - 56); ctx.clip();
      S.draw.line(c, xs[0], yPre, xs[2], yPost, S.draw.tint(P.red, .85), 3.2); ctx.restore();
      S.draw.dot(c, xs[0], yPre, 8, P.red); S.draw.dot(c, xs[1], yLR, 7, P.mat); S.draw.dot(c, xs[2], yPost, 8, P.red);
      S.draw.label(c, "pré " + F(p0 * 100, 0) + " %", xs[0] + 14, yPre - 16, {color: P.red, align: "left", size: 12}); S.draw.label(c, "RV " + F(rv, rv < 1 ? 2 : 1), xs[1] + 12, yLR + (yLR > yc ? 18 : -16), {color: P.mat, align: "left", size: 12});
      S.draw.label(c, "post " + F(p1 * 100, p1 < 0.1 || p1 > 0.9 ? 1 : 0) + " %", xs[2] - 14, yPost + 18, {color: P.red, align: "right", size: 12});
      ST.hint(c, "glisse le point de gauche", xs[0] + 6, 12, P.red);
      ro.set(0, F(rv, rv < 1 ? 3 : 1)); ro.set(1, F(o0, 3)); ro.set(2, F(o1, 3)); ro.set(3, pct(p1));
      nt.set("Test " + (res.value === "+" ? "positif" : "négatif") + " : la probabilité passe de " + F(p0 * 100, 0) + " % à " + F(p1 * 100, 1) + " %. " + (rv > 10 || rv < 0.1 ? "Un tel rapport de vraisemblance déplace fortement la probabilité." : "Un rapport de vraisemblance entre 0,1 et 10 ne change la probabilité que modérément."), rv > 10 || rv < 0.1 ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : 10 000 personnes passent au crible de trois tests ; seuls les positifs descendent ; en bas, la cote saute à chaque fois de la même longueur ; si le test se trompe toujours pour la même raison, elle ne bouge plus */
var N0 = 10000, SAIN = "#6d82a0";
function pp(p){ return p > 0.9995 ? "> 99,9\u00a0%" : p >= 0.985 ? D.pc(p, 1) : p < 0.1 ? D.nz(p * 100, 1) + "\u00a0%" : D.pc(p, 0); }
function rvt(v){ return D.nz(v, v < 10 ? 2 : 1); }
function cote(o){ o *= 1 + 1e-9; return o >= 1000 ? D.fx(o, 0) : o >= 100 ? D.fx(o, 0) : o >= 10 ? D.fx(o, 1) : o >= 1 ? D.fx(o, 2) : D.fx(o, Math.min(5, 2 - Math.floor(Math.log10(o) + 1e-9))); }
SFA.sim({
  id: "us-c03-tests-successifs", ch: "c03", tag: "Cumuler les résultats",
  titre: "Plusieurs tests positifs d'affilée : à quelles conditions ?",
  resume: "10 000 personnes, trois tests : seuls les positifs descendent. La part de vrais malades passe de 2 % à 49 %, puis 98 %… si les tests sont indépendants.",
  but: "Suis les personnes qui restent positives après 1, 2 puis 3 tests : la part de vrais malades (rouge), c'est-à-dire la VPP, grandit et le nombre de personnes fond. Glisse le point de départ sur l'échelle du bas pour changer la prévalence, clique un test pour t'arrêter là, puis essaie des erreurs identiques à chaque test.",
  aRetenir: "Si les tests sont indépendants chez le malade comme chez le sain, la cote est multipliée par RV+ à chaque test positif : cote finale = cote initiale × RV+<sup>k</sup>. La VPP après un premier positif devient la « prévalence » du test suivant.",
  piege: "Refaire le même test sur le même échantillon, ou un test qui se trompe pour la même raison (réaction croisée), n'apporte presque aucune information nouvelle : l'hypothèse d'indépendance est essentielle. Et exiger plusieurs positifs laisse échapper des malades : la sensibilité de la série baisse (Se × Se × Se).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29, NT = 3;
    var pr = k.slider("Prévalence", 0.1, 20, 0.1, 2, "%", libre), se = k.slider("Sensibilité", 70, 99, 1, 95, "%", libre), sp = k.slider("Spécificité", 70, 99, 1, 98, "%", libre);
    var dep = k.toggle("Erreurs identiques à chaque test (non indépendants)", false, libre);
    k.button("Refaire passer les tests", function(){ libre(); st.nt = NT; st.go = 0; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["RV+", "Après 1 positif", "Après 2 positifs", "Positifs pour dépasser 95 %"]), nt = D.note(k);
    var st = {s: [1, 1, 1], nt: NT, go: -1, T: 0, wake: 7, drag: false, img: null, cle: ""};
    function libre(){ if (demo.on) st.nt = NT; demo.stop(); st.s = [1, 1, 1]; st.go = -1; }
    /* rangs au hasard (graine fixe) : place de chacun dans la foule, et retard dans la chute */
    var ordre = [], alea = []; (function(){ var r = ST.rng(12), i, j, t; for (i = 0; i < N0; i++){ ordre.push(i); alea.push(r()); } for (i = N0 - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = ordre[i]; ordre[i] = ordre[j]; ordre[j] = t; } })();
    /* effectifs attendus, arrondis à l'unité : [malades, sains] encore positifs après j tests */
    function calc(){ var p = pr.value / 100, a = se.value / 100, b = 1 - sp.value / 100, M = Math.round(N0 * p), L = [], j, e, o0 = p / (1 - p), rv = a / b; for (j = 0; j <= NT; j++){ e = dep.value ? Math.min(j, 1) : j; var o = o0 * Math.pow(rv, e); L.push({m: Math.round(N0 * p * Math.pow(a, e) + 1e-7), s: j ? Math.round(N0 * (1 - p) * Math.pow(b, e) + 1e-7) : N0 - M, o: o, p: o / (1 + o)}); } return {L: L, M: M, rv: rv, o0: o0}; }
    /* ---- démo ---- */
    function start(){ pr.set(2); se.set(95); sp.set(98); dep.set(false); st.nt = NT; st.go = -1; drive(0); }
    function drive(t){ dep.set(t > 19.6); if (t < 19.6) st.s = [D.u(t, 2.2, 5.9), D.u(t, 9.8, 12.4), D.u(t, 14.6, 16.3)]; else st.s = [1, D.u(t, 20.8, 22.4), D.u(t, 22.4, 24.1)]; if (t > 19.6 && t < 20.8) st.s = [1, 0, 0]; }
    function titre(t){ return D.titre(t, [[0, "Test positif : malade ?", ["maladie peu fréquente : 200 malades (en rouge) sur 10 000", "200 malades (en rouge) sur 10 000"]],
        [2, "1er test, 10 000 personnes", ["les négatifs s'arrêtent, les positifs descendent", "seuls les positifs descendent"]],
        [5.9, [["1 test positif : 49 % de malades", D.RED]], ["190 malades, mais aussi 196 sains, sont positifs", "190 malades, mais aussi 196 sains"]],
        [9.6, "2e test, indépendant du 1er", ["on ne reteste que les 386 positifs", "on reteste les 386 positifs"]],
        [12.4, [["2 tests positifs : 98 % de malades", D.RED]], ["les faux positifs sont presque tous écartés", "presque plus de faux positifs"]],
        [14.4, "3e test, encore indépendant", ["on reteste les 185 positifs restants", "on reteste les 185 positifs"]],
        [16.3, [["3 tests positifs : plus de 99,9 %", D.RED]], ["mais 29 malades sur 200 ont été écartés en route", "mais 29 malades sur 200 écartés"]],
        [19.6, "Et si l'erreur se répète ?", ["même échantillon : les mêmes 196 sains sont positifs", "les mêmes 196 sains sont positifs"]],
        [24.1, [["3 tests positifs : toujours 49 %", D.RED]], ["répéter la même erreur n'apprend rien", "répéter l'erreur n'apprend rien"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (G.dep && Math.hypot(p.x - G.dep[0], p.y - G.dep[1]) < 22) return "p"; for (var j = 0; j < NT; j++) if (G.t && D.inBox(G.t[j], p, 3)) return j; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), z = zone(p); if (type === "move"){ c.cv.style.cursor = z === "p" ? "ew-resize" : z !== null ? "pointer" : "default"; return; }
      if (type === "down" && z !== null){ var on = demo.on; libre(); if (z === "p") st.drag = true; else { st.nt = !on && st.nt === z + 1 ? NT : z + 1; } }
      if (type === "drag" && st.drag){ var o = Math.pow(10, G.ix(p.x)); pr.set(D.clamp(Math.round(1000 * o / (1 + o)) / 10, 0.1, 20)); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    /* la foule vue de loin : une image gardée en mémoire (10 000 personnes), refaite si la taille, la palette ou la prévalence change */
    function foule(ctx, x, y, w, h, M){ var dk = D.dk(ctx), z = c.cv.width / c.W * V.sc, nx = Math.round(Math.sqrt(N0 * w / h)), ny = Math.ceil(N0 / nx), pw = w / nx, ph = h / ny, cle = [w, h, z, dk, M].join("|"); if (st.cle !== cle){ var o = document.createElement("canvas"), g, i, q; o.width = Math.round(w * z); o.height = Math.round(h * z); g = o.getContext("2d"); g.scale(z, z); g.fillStyle = dk ? "#5f7698" : "#93a5be"; g.beginPath(); for (i = 0; i < N0; i++){ q = ordre[i]; g.rect((q % nx + 0.44 * alea[i]) * pw, (Math.floor(q / nx) + 0.44 * alea[N0 - 1 - i]) * ph, pw * 0.56, ph * 0.56); } g.fill();
        g.fillStyle = dk ? "#ff7a7a" : D.RED; g.strokeStyle = dk ? "#16243a" : "#ffffff"; g.lineWidth = 0.6; var r = Math.max(0.9, Math.sqrt(w * h / N0 * (M > 900 ? 0.36 : 0.56))); for (i = 0; i < M; i++){ q = ordre[i]; g.beginPath(); g.arc((q % nx + 0.5) * pw, (Math.floor(q / nx) + 0.5) * ph, r, 0, 6.2832); if (M <= 900) g.stroke(); g.fill(); } st.img = o; st.cle = cle; }
      ctx.drawImage(st.img, x, y, w, h); G.fo = function(i){ var q = ordre[i]; return [x + (q % nx + 0.5) * pw, y + (Math.floor(q / nx) + 0.5) * ph]; }; }
    /* rangement d'un étage : taille d'une silhouette, nombre de rangées, première colonne des sains */
    function grille(m, n, w, h, mx){ var a = mx, nl, cm; for (; a > 0.8; a *= 0.985){ nl = Math.max(1, Math.floor(h / a)); cm = Math.ceil(m / nl) + (a > 4.4 ? 0.7 : 2); if ((cm + Math.ceil(n / nl)) * a <= w) break; } return [a, nl, cm]; }
    function gens(ctx, P, a){ if (!P.length) return; var dk = D.dk(ctx); D.raw(ctx, function(){ [0, 1].forEach(function(t){ var col = D.nt(ctx, t ? D.RED : SAIN), r = a * 0.27; ctx.fillStyle = col; ctx.beginPath(); P.forEach(function(q){ if (q[2] !== t) return; if (a < 4.4){ ctx.rect(q[0] - a * 0.36, q[1] - a * 0.36, a * 0.72, a * 0.72); return; } ctx.moveTo(q[0] + r, q[1] - a * 0.17); ctx.arc(q[0], q[1] - a * 0.17, r, 0, 6.2832); ctx.moveTo(q[0] - r * 1.6, q[1] + a * 0.44); ctx.arc(q[0], q[1] + a * 0.44, r * 1.6, Math.PI, 0); ctx.closePath(); }); ctx.fill(); }); }); }
    /* test rapide posé en travers : puits, fenêtre avec les traits C et T */
    function cassette(ctx, x, y, w, h, txt, on, al){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, x, y, w, h, 6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#3a4d70"], [1, "#28385a"]] : [[0, "#ffffff"], [1, "#e4ebf4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b4c3d6"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6); ctx.stroke();
        D.rr(ctx, x + 8, y + 4.5, 46, h - 9, 3); ctx.fillStyle = dk ? "#dfe8f6" : "#f9fbfd"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#c3cedc"; ctx.stroke(); D.line(ctx, [[x + 22, y + 6.5], [x + 22, y + h - 6.5]], "#c8372d", 2.6); if (on > 0){ ctx.globalAlpha = al * on; D.line(ctx, [[x + 39, y + 6.5], [x + 39, y + h - 6.5]], "#c8372d", 2.6); ctx.globalAlpha = al; } }); D.fit(ctx, txt, x + 63, y + h / 2 + 0.5, w - 70, {s: 13.5, w: 800, a: "left"}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, Q = calc(), L = Q.L, j, i, s = st.s, nt1 = st.nt, dp = dep.value, der = Math.min(nt1, s[2] >= 1 ? 3 : s[1] >= 1 ? 2 : s[0] >= 1 ? 1 : 0);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!der) D.head(ctx, W, "Les tests passent…", ["prévalence " + D.nz(pr.value, 1) + " % : " + D.fx(Q.M, 0) + " malades sur 10 000", D.fx(Q.M, 0) + " malades sur 10 000"]);
      else D.head(ctx, W, [[der + (der > 1 ? " tests positifs : " : " test positif : "), D.INK], [pp(L[der].p) + " de malades", D.RED]], dp ? der > 1 ? ["erreurs identiques : comme après un seul test positif", "comme après un seul positif"] : ["avant tout test : " + pp(L[0].p) + " ; après ce premier positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)] : ["avant tout test : " + pp(L[0].p) + " ; à chaque positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)]);
      /* ---- la foule et les trois tests ---- */
      var y0 = 90, hA = 360, cR = mob ? 92 : 112, xg = 22, wT = W - 44, wg = wT - cR; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, ["10 000 personnes", "10 000 pers."], xg, y0 + 17, wT * 0.45, {s: 14, w: 800, a: "left"}); D.fit(ctx, ["dont " + D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)", D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)"], W - 22, y0 + 17, wT * 0.55, {s: 14, w: 800, a: "right", c: D.RED});
      foule(ctx, xg, y0 + 30, wT, 62, Q.M); if (on && t < 2){ ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.cos(t * 7); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; for (i = 0; i < 5; i++){ var z = G.fo(i); ctx.beginPath(); ctx.arc(z[0], z[1], 6, 0, 6.2832); ctx.stroke(); } ctx.restore(); }
      /* même taille de silhouette aux trois étages (celle du plus rempli) ; malades à gauche, sains à droite, chacun garde sa colonne : on voit la moitié droite se vider */
      var hs = 57, yt = [y0 + 97, y0 + 183, y0 + 269], prec = null, g1 = grille(L[1].m, L[1].s, wg - 4, hs - 6, 12.5), a = g1[0], nl = g1[1], cS = g1[2]; G.t = [];
      for (j = 0; j < NT; j++){ var ys = yt[j] + 26, act = j < nt1, sj = act ? s[j] : 0, e = L[j + 1], P = [], E = []; G.t.push([xg, yt[j], xg + wT, yt[j] + 22]);
        var cas = [j === 0 ? ["1er test : seuls les positifs descendent", "1er test : les positifs passent"] : dp ? [(j + 1) + "e test : mêmes erreurs que le 1er", (j + 1) + "e test : mêmes erreurs"] : [(j + 1) + "e test, indépendant : les positifs descendent", (j + 1) + "e test, indépendant"], sj > 0 ? 1 : 0, act ? 1 : 0.45];
        function place(q, ml, y){ return [xg + 3 + ((ml ? 0 : cS) + Math.floor(q / nl) + 0.5) * a, y + hs - 4 - (nl - q % nl - 0.5) * a]; }
        if (sj > 0) [1, 0].forEach(function(ml){ var nb = ml ? e.m : e.s, av = prec === null ? nb : ml ? L[j].m : L[j].s; for (i = 0; i < av; i++){ var u = D.u(sj * 1.55 - 0.55 * alea[(ml ? i : i + 5000) % N0], 0, 1), z0 = prec === null ? G.fo(ml ? i : Q.M + i) : place(i, ml, prec), z1 = place(i, ml, ys), v = u * u * (3 - 2 * u); if (u <= 0) continue;
            if (i < nb) P.push([D.lerp(z0[0], z1[0], v), D.lerp(z0[1], z1[1], v), ml]); else if (u < 1) E.push([z0[0], D.lerp(z0[1], yt[j] - 3, u), ml, 1 - u]); } });   /* E : résultat négatif, arrêté par le test */
        gens(ctx, P, a); if (E.length){ ctx.save(); ctx.globalAlpha = 0.75 * (1 - D.u(sj, 0.2, 0.9)); gens(ctx, E, a); ctx.restore(); }
        cassette(ctx, xg, yt[j], wT, 22, cas[0], cas[1], cas[2]);   /* devant : les gens passent derrière le test */
        D.raw(ctx, function(){ D.line(ctx, [[xg, ys + hs], [xg + wg, ys + hs]], dk ? "#3a4c6b" : "#b9c6d6", 1.8); });
        if (sj >= 1){ var xr = W - 22, ym = ys + hs / 2; D.T(ctx, pp(e.p), xr, ym - 14, {s: e.p > 0.9995 && mob ? 19 : 23, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [D.fx(e.m, 0) + " malade" + (e.m > 1 ? "s" : "")], xr, ym + 5, cR - 6, {s: 13, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [(e.s ? D.fx(e.s, 0) : "< 1") + " sain" + (e.s > 1 ? "s" : "")], xr, ym + 19, cR - 6, {s: 13, w: 800, c: "#566a87", a: "right"}); }
        else if (act) D.T(ctx, "?", W - 22 - cR / 2 + 8, ys + hs / 2, {s: 23, w: 800, c: D.MUT});
        else D.fit(ctx, ["clique le test pour continuer", "clique le test"], xg + wg / 2, ys + hs / 2, wg - 10, {s: 13, w: 700, c: D.MUT}); prec = ys; }
      /* ---- échelle des cotes : à chaque positif, le même saut ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, a0 = -3.25, a1 = 5.5, XL = 30, XR = W - 30, ya = yb + 83; D.card(ctx, 10, yb, W - 20, hb); function X(l){ return XL + (D.clamp(l, a0, a1) - a0) / (a1 - a0) * (XR - XL); } G.ix = function(x){ return a0 + (x - XL) / (XR - XL) * (a1 - a0); };
      var x95 = X(Math.log10(19)), lm = Math.log10(L[Math.max(der, 1)].o), tz = D.pick(ctx, ["95 % et plus", "≥ 95 %"], 12.6, 800, XR - X(3.75)), libreZ = X(lm) + 12 < XR + 2 - D.tw(ctx, tz, 12.6, 800);
      D.fit(ctx, libreZ ? ["probabilité d'être malade (%), échelle log de la cote", "P(malade) en %, échelle log de la cote"] : ["probabilité d'être malade (%) ; en vert, 95 % et plus", "P(malade) en % ; vert : 95 % et plus"], 22, yb + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), dk ? 0.16 : 0.1); ctx.fillRect(x95, ya - 44, XR + 6 - x95, 44); }); if (libreZ) D.T(ctx, tz, XR + 2, ya - 33, {s: 12.6, w: 800, c: D.GREEN, a: "right"});
      D.raw(ctx, function(){ D.line(ctx, [[XL - 6, ya], [XR + 6, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.8); }); [[0.001, "0,1"], [0.01, "1"], [0.1, "10"], [0.5, "50"], [0.9, ""], [0.95, "95"], [0.99, "99"], [0.999, "99,9"], [0.9999, mob ? "" : "99,99"], [0.99999, ""]].forEach(function(z){ var x = X(Math.log10(z[0] / (1 - z[0]))); D.line(ctx, [[x, ya - 4], [x, ya + 4]], z[1] === "95" ? D.GREEN : D.MUT, z[1] === "95" ? 2 : 1.4); D.T(ctx, z[1], x, ya + 17, {s: 12.4, w: z[1] === "50" || z[1] === "95" ? 800 : 600, c: z[1] === "50" ? D.INK : z[1] === "95" ? D.GREEN : D.MUT}); });
      var lx = [], ds = 0; for (j = 0; j <= NT; j++) lx.push(Math.log10(L[j].o)); for (j = 1; j <= NT; j++){ if (j > nt1) break; var u2 = D.ease(D.u(s[j - 1], 0.55, 1)); if (u2 <= 0) continue; var xa = X(lx[j - 1]), xb = X(lx[j]), boucle = Math.abs(xb - xa) < 3, H1 = boucle ? 20 : Math.min(34, 14 + (xb - xa) * 0.25), q2, PT = []; for (i = 0; i <= 24 * u2; i++){ q2 = i / 24; PT.push(boucle ? [xa + Math.cos(1.571 + q2 * 6.2832) * 13, ya - 23 + Math.sin(1.571 + q2 * 6.2832) * 13] : [D.lerp(xa, xb, q2), ya - 7 - 4 * q2 * (1 - q2) * H1]); }
          if (boucle) D.raw(ctx, function(){ if (j === 2){ ctx.save(); ctx.globalAlpha *= Math.min(1, u2 * 3); D.disc(ctx, xa, ya - 23, 16, dk ? D.N.card : "#ffffff"); ctx.restore(); } D.line(ctx, PT, D.halo(ctx), 7); });   /* la boucle passe devant le premier saut */ D.line(ctx, PT, dp && !boucle && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4); if (u2 >= 1 && !boucle){ D.arrow(ctx, xb - 5, ya - 15, xb - 0.5, ya - 7, dp && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4, 8); if (xb - xa > 44) D.T(ctx, "× " + rvt(Q.rv), (xa + xb) / 2, ya - 7 - H1 - 10, {s: 13.5, w: 800, c: D.RED, halo: true}); } if (u2 >= 1 && boucle && j === 2) D.T(ctx, "× 1", xa + 19, ya - 25, {s: 13.5, w: 800, c: D.RED, halo: true, a: "left"}); }
      for (j = 0; j <= NT; j++){ if (j && (s[j - 1] < 1 || j > nt1)) break; D.dot(ctx, X(lx[j]), ya, j ? D.RED : D.BLUE, j ? 5.5 : 7); } G.dep = [X(lx[0]), ya]; if (!on) D.appel(ctx, X(lx[0]), ya, 9, D.BLUE, st.T);
      var ct = cote(L[0].o); for (j = 1; j <= der; j++) if (!dp || j === 1) ct += " → " + cote(L[j].o); if (dp && der > 1) ct += ", puis plus rien"; var cl = "cote (malades / sains) : ";
      /* sous l'axe : d'où vient le saut (démo), puis la cote */
      var ex = on && t >= 5.9 && t < 12.4 ? ["RV+ = Se ÷ (1 − Sp) = 0,95 ÷ 0,02 = 47,5", "RV+ = 0,95 ÷ 0,02 = 47,5"] : on && t >= 16.3 && t < 19.6 ? ["à chaque positif, la cote fait le même saut : × 47,5"] : null, une = D.tw(ctx, cl + ct, 13.5, 800) <= W - 44, l1 = une ? ex : ex && ex.length < 2 ? ["cote (malades / sains), même saut × 47,5 :", "cote (malades / sains), × 47,5 :"] : ["cote (malades / sains) :"];
      if (l1){ D.fit(ctx, l1, W / 2, yb + hb - 35, W - 44, {s: 13, w: 800, c: une ? D.RED : D.MUT}); D.fit(ctx, [une ? cl + ct : ct], W / 2, yb + hb - 16, W - 44, {s: 14.5, w: 800}); } else D.fit(ctx, [cl + ct], W / 2, yb + hb - 18, W - 44, {s: 14.5, w: 800});
      V.end();
      var need = 0; for (j = 1; j <= 40; j++){ var ox = Q.o0 * Math.pow(Q.rv, dp ? 1 : j); if (ox / (1 + ox) > 0.95){ need = j; break; } if (dp) break; }
      ro.set(0, rvt(Q.rv)); ro.set(1, der < 1 ? "?" : L[1].p > 0.9995 ? "> 99,9 %" : D.pc(L[1].p, 1)); ro.set(2, der < 2 ? "?" : L[2].p > 0.9995 ? "> 99,9 %" : D.pc(L[2].p, 1)); ro.set(3, (on || st.go >= 0) && der < (dp ? 3 : 2) ? "?" : need || "jamais");   /* une case ne donne que ce qui est déjà passé */
      var per = Q.M - L[der].m, en = (on || st.go >= 0) && der < nt1, fin = " Maladie et test fictifs ; effectifs attendus, arrondis à l'unité après le calcul des pourcentages.";
      nt(en ? (dp ? "Erreurs identiques : le 2e et le 3e test se trompent sur les mêmes personnes que le 1er." : "Tests indépendants : à chaque test, seuls les positifs descendent, malades ou non.") + fin : dp ? "Erreurs identiques : le 2e, le 3e test répètent le 1er et n'ajoutent rien. La probabilité plafonne à " + pp(L[1].p) + ", la valeur obtenue après un seul positif, et plus personne n'est écarté. En pratique, on est souvent entre les deux cas." + fin : "Tests indépendants : cote × " + rvt(Q.rv) + " à chaque positif, et il reste de moins en moins de faux positifs. Prix à payer après " + der + " test" + (der > 1 ? "s" : "") + " : " + (per > 1 ? D.fx(per, 0) + " malades sur " + D.fx(Q.M, 0) + " ont été écartés par un résultat négatif." : per === 1 ? "1 malade sur " + D.fx(Q.M, 0) + " a été écarté par un résultat négatif." : "moins d'un malade sur " + D.fx(Q.M, 0) + " est écarté par un résultat négatif.") + fin, dp ? "warn" : "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.go >= 0){ st.go += dt; st.wake = 7; st.s = [D.u(st.go, 0.1, 2.4), D.u(st.go, 3, 4.8), D.u(st.go, 5.4, 7)]; if (st.go > 7) st.go = -1; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
