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
/* Biostatistique BA1 · chapitre 4 : lois binomiale, de Poisson et normale */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st, Phi = ST.Phi, rng = ST.rng, gauss = ST.gauss, binom = ST.binom, pois = ST.pois;
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function bars(c, ax, vals, k0, col, hi, hcol, wd){
  wd = wd || 0.42; vals.forEach(function(v, i){ var k = k0 + i, xa = ax.X(k - wd), xb = ax.X(k + wd); c.ctx.fillStyle = (hi && hi(k)) ? hcol : col; c.ctx.fillRect(xa, ax.Y(v), Math.max(1, xb - xa), ax.Y(0) - ax.Y(v)); });
}

/* 1 : planche de Galton ------------------------------------------- */
/* <v8 us-c04-binomiale> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : une vraie planche de Galton ; la première bille compte ses succès, puis 300 billes remplissent les cases jusqu'aux traits du calcul */
var BL = 300;   /* billes dessinées quand les piles sont pleines ; au-delà, une bille dessinée en vaut 2, 3, … */
var HEROS = [0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0];   /* trajet de la première bille de la démo : 4 succès sur 12 */
var GRAINE = 2729;
SFA.sim({
  id: "us-c04-binomiale", ch: "c04", tag: "Loi binomiale",
  titre: "Binomiale B(n ; p) : la planche de Galton",
  resume: "À chaque clou, la bille part à droite (succès) ou à gauche (échec). Sa case d'arrivée compte ses succès, et 300 billes dessinent la loi binomiale.",
  but: "Chaque bille fait n épreuves : à chaque clou, à droite avec la probabilité p (succès), à gauche sinon. Touche une case pour choisir k, touche l'entonnoir pour lâcher une bille, et change n et p : les piles viennent se ranger sur les traits du calcul.",
  aRetenir: "E(X) = np ; Var(X) = np(1 − p) ; P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ. La loi est symétrique si p = 0,5 et s'étire à droite si p est petit.",
  piege: "La binomiale suppose des épreuves indépendantes et un même p : tirer sans remise dans une petite population la fausse (loi hypergéométrique).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 26, SP = {};
    var st = {cn: [], tot: 0, air: [], file: 0, acc: 0, m: 1, T: 0, wake: 9, drag: 0, cal: 1, hero: 0, ev: "", esp: 1, ch: 0};
    function neuf(){ stop(); raz(); st.file = BL; }
    var n = k.slider("n (nombre d'épreuves)", 1, 60, 1, 12, "", function(v){ neuf(); if (kk.value > v) kk.set(v); }), p = k.slider("p (probabilité de succès)", 0.01, 0.99, 0.01, 0.35, "", neuf), kk = k.slider("k", 0, 60, 1, 4, "", function(v){ stop(); if (v > n.value) kk.set(n.value); });
    var ev = k.seg("Cases colorées", [["e", "X = k"], ["l", "X ≤ k"], ["g", "X ≥ k"]], "l", stop), vit = k.seg("Vitesse de chute", [[3.4, "lent"], [13, "normal"], [400, "éclair"]], 13, stop);
    k.button("Lâcher 1 bille", function(){ stop(); lache(); }, true); k.button("+ 300 billes", function(){ stop(); st.file += BL; }); k.button("Vider les cases", function(){ stop(); raz(); });
    var demo = D.demo(k, start), ro = k.readouts(["P(X = k)", "P(X ≤ k)", "P(X ≥ k)", "E(X) ; σ"]), nt = D.note(k);
    function raz(){ st.cn = []; for (var i = 0; i <= 60; i++) st.cn.push(0); st.tot = 0; st.air = []; st.file = 0; st.acc = 0; st.m = 1; }
    function tire(r){ var P = [], i; for (i = 0; i < n.value; i++) P.push(r() < p.value ? 1 : 0); return P; }
    function som(P){ var s = 0; P.forEach(function(v){ s += v; }); return s; }
    function pose(s){ st.cn[s]++; st.tot++; }
    function lache(){ var P = tire(Math.random); if (vit.value >= 400) pose(som(P)); else st.air.push({P: P, a: -0.9 + 0.6 * Math.random(), v: vit.value}); }
    function stop(){ st.wake = 9; if (!demo.on) return; demo.stop(); st.cal = st.esp = 1; st.ch = 0; st.ev = ""; if (st.hero < 1) st.air = []; st.air.forEach(function(b){ b.v = 13; b.gros = 0; }); st.hero = 0; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var T1 = 0.55, V1 = 3.25, TP = 6.4, DP = 3, VP = 13, LOT = [];
    function start(){ n.set(12); p.set(0.35); kk.set(4); ev.set("l"); if (!LOT.length){ var r = ST.rng(GRAINE), i; for (i = 0; i < BL - 1; i++) LOT.push({P: tire(r), t: TP + DP * i / BL}); } drive(0); }
    function drive(t){ var N = 12, a = (t - T1) * V1 - 0.9; raz(); st.hero = 1 - D.ease(D.u(t, TP, TP + 0.7));
      if (a < N + 1) st.air.push({P: HEROS, a: Math.max(-0.9, a), gros: 1}); else pose(som(HEROS));
      LOT.forEach(function(b){ if (t < b.t) return; var g = (t - b.t) * VP - 0.9; if (g < N + 1) st.air.push({P: b.P, a: g}); else pose(som(b.P)); });
      st.cal = D.ease(D.u(t, 10.7, 11.3)); st.esp = D.u(t, 18.2, 18.7); st.ev = t < 4.6 ? "0" : t < TP ? "h" : t < 10.8 ? "0" : t < 18.2 ? "e" : t < 21.8 ? "0" : "l"; st.ch = t > 14.5 && t < 18.2 ? Math.min(D.u(t, 14.5, 14.9), 1 - D.u(t, 17.8, 18.2)) : 0; }
    function titre(t){ return D.titre(t, [[0, "Où va tomber la bille ?", ["12 clous : à chacun, elle part à droite ou à gauche", "12 clous : à droite ou à gauche"]],
        [1.7, "À droite : 35 % de chances", ["à droite = succès (p = 0,35), à gauche = échec", "à droite = succès, à gauche = échec"]],
        [4.6, [["4 succès sur 12 : case 4", D.GREEN]], ["le numéro de la case compte les passages à droite", "la case compte les passages à droite"]],
        [6.4, "Et avec 300 billes ?", ["chaque bille refait ses 12 choix au hasard", "chacune refait ses 12 choix"]],
        [10.8, [["P(X = 4) ≈ 23,7 %", D.RED]], ["la case la plus probable ; ici " + st.cn[4] + " billes sur 300", "la plus probable ; ici " + st.cn[4] + " sur 300"]],
        [14.5, "C(12 ; 4) = 495 chemins", ["tous mènent à la case 4 : P = 495 × 0,35^{4} × 0,65^{8}", "P(X = 4) = 495 × 0,35^{4} × 0,65^{8}"]],
        [18.2, [["En moyenne : 12 × 0,35 = 4,2", D.GREEN]], ["E(X) = np ; écart-type √{np(1 − p)} ≈ 1,65", "np succès ; σ = √{np(1 − p)} ≈ 1,65"]],
        [21.8, [["P(X ≤ 4) ≈ 58,3 %", D.RED]], ["on additionne les cases 0, 1, 2, 3 et 4", "la somme des cases 0 à 4"]]]); }
    /* ---- gestes : une case choisit k, l'entonnoir lâche une bille ---- */
    c.pointer(function(type, q){ var z = V.pt(q), dans = G.y1 && z.y > G.y0 - 6 && z.y < G.y1 + 26 && z.x > G.x0 - 8 && z.x < G.x1 + 8, ent = G.cx && Math.abs(z.x - G.cx) < 46 && z.y > 88 && z.y < G.top + 6;
      if (type === "move"){ c.cv.style.cursor = dans || ent ? "pointer" : "default"; return; }
      st.wake = 9; if (type === "down" && ent){ stop(); lache(); } if (type === "down" && dans){ stop(); st.drag = 1; }
      if (st.drag && type !== "up") kk.set(D.clamp(Math.floor((z.x - G.x0) / G.pas), 0, n.value)); if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function bille(ctx, x, y, r, col){ var z = ctx.getTransform().a, dk = D.dk(ctx), key = col + "|" + r.toFixed(2) + "|" + z.toFixed(2) + dk, s = SP[key], q = r + 1; if (!s){ s = SP[key] = document.createElement("canvas"); s.width = s.height = Math.ceil(2 * q * z); var g = s.getContext("2d"), cn = D.nt(ctx, col); g.scale(z, z); g.fillStyle = D.rad(g, q - r * 0.35, q - r * 0.4, r * 0.05, r * 1.35, [[0, D.shade(cn, 0.72)], [0.35, D.shade(cn, 0.16)], [1, D.shade(cn, -0.34)]]); g.beginPath(); g.arc(q, q, r, 0, 6.2832); g.fill(); }
      ctx.drawImage(s, x - q, y - q, s.width / z, s.height / z); }
    function pz(v){ return D.nz(v * 100, 1) + "\u00a0%"; }
    function pp(v){ return v >= 1 - 1e-12 ? " = 100\u00a0%" : v > 0 && v < 0.0005 ? " < 0,1\u00a0%" : v < 1 && v > 0.9995 ? " > 99,9\u00a0%" : D.sg(v, 3) + D.pc(v, 1); }
    function p4(v){ return v > 0 && v < 0.00005 ? "< 0,0001" : v < 1 && v > 0.99995 ? "> 0,9999" : D.nz(v, 4); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, N = n.value, pr = p.value, K = Math.min(kk.value, N), i, j, v = [], mxv = 0, le = 0, ge = 0, e = st.ev || ev.value;
      for (i = 0; i <= N; i++){ v.push(ST.binom(N, pr, i)); mxv = Math.max(mxv, v[i]); if (i <= K) le += v[i]; } for (i = K; i <= N; i++) ge += v[i];
      var choix = function(j){ return e === "e" || e === "h" ? j === K : e === "l" ? j <= K : e === "g" ? j >= K : false; }, nom = e === "l" ? "P(X ≤ " + K + ")" : e === "g" ? "P(X ≥ " + K + ")" : "P(X = " + K + ")", val = e === "l" ? le : e === "g" ? ge : v[K], ob = 0; for (i = 0; i <= N; i++) if (choix(i)) ob += st.cn[i];
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [[nom + pp(Math.min(1, val)), D.RED]], st.tot ? [D.fx(st.tot, 0) + (st.tot > 1 ? " billes tombées : " : " bille tombée : ") + D.fx(ob, 0) + " dans les cases rouges, soit " + pz(ob / st.tot), D.fx(st.tot, 0) + (st.tot > 1 ? " billes : " : " bille : ") + pz(ob / st.tot) + " dans le rouge"] : ["n = " + N + ", p = " + D.nz(pr, 2) + " ; touche l'entonnoir pour lâcher une bille", "touche l'entonnoir : une bille tombe"]);
      /* ---- cadre de la planche ---- */
      var y0 = 90, top = 142, hb = 204, by = top + hb, cy = 560, x0 = 22, x1 = W - 22, pas = (x1 - x0) / (N + 1), cx = W / 2, dy = hb / N, hc = cy - by - 8, bx = function(j){ return x0 + (j + 0.5) * pas; }, px = function(r, q){ return cx + (q - r / 2) * pas; };
      D.card(ctx, 10, y0, W - 20, 520); G = {cx: cx, top: top, x0: x0, x1: x1, y0: by, y1: cy, pas: pas};
      D.raw(ctx, function(){ D.rr(ctx, x0 - 5, y0 + 8, x1 - x0 + 10, cy - y0 - 4, 10); ctx.fillStyle = D.lin(ctx, 0, y0, 0, cy, dk ? [[0, "#1b2b45"], [1, "#14223a"]] : [[0, "#f6f9fd"], [1, "#e9eff7"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4a5f83" : "#b4c3d6"; ctx.lineWidth = 2; ctx.stroke(); });
      /* cases : fond coloré, cloisons */
      for (j = 0; j <= N; j++) if (choix(j)){ ctx.fillStyle = D.rgba(e === "h" ? D.GREEN : D.RED, dk ? 0.2 : 0.1); ctx.fillRect(x0 + j * pas, by + 8, pas, hc); }
      D.raw(ctx, function(){ for (j = 0; j <= N + 1; j++) if (pas > 9 || j === 0 || j === N + 1 || j % 5 === 0) D.line(ctx, [[x0 + j * pas, by + 8], [x0 + j * pas, cy]], dk ? "#4a5f83" : "#a9b9cd", pas > 9 ? 2 : 1); D.line(ctx, [[x0 - 4, cy], [x1 + 4, cy]], dk ? "#6b82a8" : "#7f90a8", 3); });
      /* entonnoir */
      D.raw(ctx, function(){ var g = function(){ ctx.beginPath(); ctx.moveTo(cx - 34, y0 + 12); ctx.lineTo(cx + 34, y0 + 12); ctx.lineTo(cx + 9, y0 + 32); ctx.lineTo(cx + 9, y0 + 40); ctx.lineTo(cx - 9, y0 + 40); ctx.lineTo(cx - 9, y0 + 32); ctx.closePath(); }; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } g(); ctx.fillStyle = D.lin(ctx, cx - 34, 0, cx + 34, 0, dk ? [[0, "#3c5072"], [0.4, "#5d769e"], [1, "#2f4160"]] : [[0, "#b9c7d9"], [0.4, "#f2f6fb"], [1, "#a5b5ca"]]); ctx.fill(); ctx.restore(); });
      /* chances de chaque côté, et compteur de la première bille */
      var H = null; st.air.forEach(function(b){ if (b.gros) H = b; }); var nb = H ? Math.floor(D.clamp(H.a + 0.5, 0, N)) : 0, su = H ? som(H.P.slice(0, nb)) : 0;
      if (!on || t > 1.6){ ctx.save(); if (on) ctx.globalAlpha = D.u(t, 1.6, 2); var ya = y0 + 27, lg = mob ? ["échec " + D.nz(1 - pr, 2), D.nz(pr, 2) + " succès"] : ["échec : " + D.nz(1 - pr, 2), "succès : " + D.nz(pr, 2)], s1 = mob ? 13 : 14.5; D.T(ctx, lg[0], x0 + 24, ya, {s: s1, w: 800, c: D.MUT, a: "left"}); D.arrow(ctx, x0 + 19, ya, x0 + 3, ya, D.MUT, 2.6, 9); D.T(ctx, lg[1], x1 - 24, ya, {s: s1, w: 800, c: D.GREEN, a: "right"}); D.arrow(ctx, x1 - 19, ya, x1 - 3, ya, D.GREEN, 2.6, 9); ctx.restore(); }
      if (H && nb > 0) D.T(ctx, su + " succès", x1 - 4, y0 + 52, {s: mob ? 15 : 18, w: 800, c: D.GREEN, a: "right"}); if (H && nb > 0) D.T(ctx, (nb - su) + (nb - su > 1 ? " échecs" : " échec"), x0 + 4, y0 + 52, {s: mob ? 15 : 18, w: 800, c: D.MUT, a: "left"});
      /* clous */
      var rp = Math.max(0.7, Math.min(4.4, pas * 0.14, dy * 0.25)), rb = rayon(pas, hc, mxv), rg = Math.min(10, pas * 0.33, dy * 0.8);
      D.raw(ctx, function(){ for (i = 0; i < N; i++) for (j = 0; j <= i; j++){ var a = px(i, j), b = top + i * dy; if (rp > 1.6){ bille(ctx, a, b, rp, "#7c8ca3"); } else { ctx.fillStyle = dk ? "#8ea3c4" : "#8394ab"; ctx.fillRect(a - rp, b - rp, 2 * rp, 2 * rp); } } });
      /* chemins vers la case k (démo) */
      function pos(b, r){ var a = b.a, i = Math.floor(a), f = a - i, s = 0, q; if (a < 0){ var z = 1 + a / 0.9; return [cx, y0 + 38 + (top - rp - r - y0 - 38) * z * z]; } if (a < N){ for (q = 0; q < i; q++) s += b.P[q]; var xa = px(i, s), xb = px(i + 1, s + b.P[i]), ya = top + i * dy - rp - r, yb = i + 1 < N ? ya + dy : by + 6; return [D.lerp(xa, xb, Math.min(1, f * 1.15)), ya + (yb - ya) * f * f - Math.sin(Math.PI * f) * Math.min(dy, 16) * 0.3]; }
        s = som(b.P); var so = cy - 2 - hpile(s) - r; return [bx(s), D.lerp(by + 6, Math.max(by + 6, so), Math.pow(Math.min(1, a - N), 1.6))]; }
      function trace(P, jq, r, al, lw){ var s = 0, a = [cx, top - rp - r], q; ctx.save(); ctx.globalAlpha = al; for (q = 0; q < jq; q++){ s += P[q]; var z = [px(q + 1, s), q + 1 < N ? top + (q + 1) * dy - rp - r : by + 6]; D.line(ctx, [a, z], P[q] ? D.GREEN : "#8a97a8", lw); a = z; } ctx.restore(); }
      var per = Math.max(1, Math.floor((pas - 2) / (2 * rb))), rh = rb * 1.84;
      function hpile(s){ var z = Math.floor(st.cn[s] / st.m / per); return Math.min(hc, z * rh); }
      if (st.ch > 0){ for (i = 0; i < 5; i++){ var rr = ST.rng(900 + i + 7 * Math.floor((t - 14.5) / 0.9)), Q = [], z, w, u; for (j = 0; j < N; j++) Q.push(j < K ? 1 : 0); for (j = N - 1; j > 0; j--){ z = Math.floor(rr() * (j + 1)); w = Q[j]; Q[j] = Q[z]; Q[z] = w; } u = ((t - 14.5) % 0.9) / 0.9; trace(Q, Math.ceil(N * D.u(u, 0, 0.5)), rb, st.ch * (0.5 + 0.5 * (1 - u)), 2.4); } }
      if (on && t < TP + 0.5 && t > T1) trace(HEROS, Math.floor(D.clamp((t - T1) * V1 - 0.9, 0, N)), rg, 0.85 * (1 - D.u(t, TP, TP + 0.5)), 3.4);
      /* piles de billes */
      for (j = 0; j <= N; j++){ var nbb = Math.round(st.cn[j] / st.m), col = choix(j) && e !== "h" ? D.RED : D.BLUE, lar = per * 2 * rb, dec = Math.min(rb, pas - 2 - lar) / 2; if (st.cn[j] && !nbb) nbb = 1;
        for (i = 0; i < nbb; i++){ var li = Math.floor(i / per), co = i % per, yy = cy - 2 - rb - li * rh; if (yy < by + 10) break; if (on && j === 4 && i === 0){ continue; } bille(ctx, bx(j) - lar / 2 + rb + co * 2 * rb + (li % 2 ? dec : -dec), yy, rb, col); } }
      if (on && !H){ var rq = D.lerp(rb, rg, st.hero); bille(ctx, D.lerp(bx(4) - per * rb + rb - Math.min(rb, pas - 2 - per * 2 * rb) / 2, bx(4), st.hero), cy - 2 - rq, rq, choix(4) && e !== "h" ? D.RED : D.ORANGE); }
      /* billes en chute */
      st.air.forEach(function(b){ if (b.gros) return; var q = pos(b, rb); bille(ctx, q[0], q[1], rb, D.BLUE); }); if (H){ var qh = pos(H, rg); bille(ctx, qh[0], qh[1], rg, D.ORANGE); }
      /* traits du calcul */
      if (st.cal > 0){ ctx.save(); ctx.globalAlpha = st.cal; for (j = 0; j <= N; j++){ var ht = BL * v[j] / per * rh, yt = cy - 2 - ht; D.raw(ctx, function(){ var q = pas > 9 ? 1.5 : 0; D.line(ctx, [[x0 + j * pas + q, yt], [x0 + (j + 1) * pas - q, yt]], dk ? "#16243a" : "#ffffff", 5.5, []); D.line(ctx, [[x0 + j * pas + q, yt], [x0 + (j + 1) * pas - q, yt]], dk ? "#f2f6fc" : D.INK, 2.8); }); }
        var yk = cy - 2 - BL * v[K] / per * rh, tk = D.pc(v[K], 1); if (e === "l" || e === "g"){ var xg = e === "l" ? (x0 + bx(K) + pas / 2) / 2 : (x1 + bx(K) - pas / 2) / 2, tg = nom + pp(Math.min(1, val)), wg = D.tagW(ctx, tg, 13) / 2; D.tag(ctx, tg, D.clamp(xg, x0 + wg + 3, x1 - wg - 3), by + 19, {s: 13, c: D.RED}); }
        else if (v[K] >= 0.0005 && e !== "0"){ var wk = D.tagW(ctx, tk, 13) / 2; D.tag(ctx, tk, D.clamp(bx(K), x0 + wk + 2, x1 - wk - 2), Math.min(yk, cy - 2 - hpile(K) - rh) - 15, {s: 13, c: D.RED}); }
        var yl = y0 + 52; D.raw(ctx, function(){ D.line(ctx, [[x0 + 4, yl], [x0 + 22, yl]], dk ? "#f2f6fc" : D.INK, 2.8); }); D.T(ctx, "calcul", x0 + 28, yl, {s: 13, w: 800, c: D.INK, a: "left"}); if (st.m > 1.01) D.T(ctx, "1 bille dessinée", x0 + 4, yl + 19, {s: 12.5, w: 700, c: D.MUT, a: "left"}); if (st.m > 1.01) D.T(ctx, "= " + Math.round(cible() / BL) + " billes", x0 + 4, yl + 36, {s: 12.5, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      /* numéros des cases, poignée k, espérance */
      var pn = N > 40 ? 10 : N > 24 ? 5 : N > 14 && mob ? 5 : N > 18 ? 5 : 1; for (j = 0; j <= N; j++) if (j % pn === 0 && (Math.abs(j - K) >= (pn > 1 ? pn * 0.6 : 1) || e === "0")) D.T(ctx, j, bx(j), cy + 14, {s: 13, w: 700, c: D.MUT});
      if (e !== "0"){ var ck = e === "h" ? D.GREEN : D.RED; D.raw(ctx, function(){ D.disc(ctx, bx(K), cy + 14, mob ? 9.5 : 11, D.nt(ctx, ck)); D.T(ctx, K, bx(K), cy + 14.5, {s: 13, w: 800, c: dk ? "#14223a" : "#ffffff"}); }); if (!on && st.T % 6 < 3) D.appel(ctx, bx(K), cy + 14, mob ? 10 : 12, D.RED, st.T); }
      if (st.esp > 0){ ctx.save(); ctx.globalAlpha = st.esp; var xe = bx(N * pr), se = Math.sqrt(N * pr * (1 - pr)), ye = cy + 36; D.barre(ctx, bx(N * pr - se), bx(N * pr + se), ye, 20, W - 20, D.GREEN, 3.4, 5); D.disc(ctx, xe, ye, 5, D.GREEN); var te = "np = " + D.nz(N * pr, 2) + " (± σ)", wd = D.tw(ctx, te, 14, 800), dr = bx(N * pr + se) + 12 + wd < W - 20; D.T(ctx, te, dr ? bx(N * pr + se) + 12 : bx(N * pr - se) - 12, ye, {s: 14, w: 800, c: D.GREEN, a: dr ? "left" : "right"}); ctx.restore(); }
      else if (!on || t > 4.6) D.T(ctx, "numéro de la case = nombre de succès k", W / 2, cy + 37, {s: 13, w: 700, c: D.MUT});
      V.end();
      var q0 = on && t < 10.8, q1 = on && t < 21.8, q2 = on && t < 18.2; ro.set(0, q0 ? "?" : p4(v[K])); ro.set(1, q1 ? "?" : p4(Math.min(1, le))); ro.set(2, q1 ? "?" : p4(Math.min(1, ge))); ro.set(3, q2 ? "?" : D.nz(N * pr, 2) + " ; " + D.nz(Math.sqrt(N * pr * (1 - pr)), 2));
      var ex = "Exemple : " + N + " patient" + (N > 1 ? "s" : "") + (N > 1 ? ", chacun " : ", ") + D.nz(pr * 100, 0) + " % de chances de guérir ; une bille = un groupe de " + N + ", sa case = le nombre de guéris. ";
      if (on) nt(ex + "Dans la démo, le tirage est toujours le même, choisi parce qu'il tombe tout près du calcul ; lâche tes propres billes pour voir le hasard.");
      else if (N * Math.min(pr, 1 - pr) < 1) nt(ex + "Ici np ou n(1 − p) est plus petit que 1 : la loi est collée au bord, très asymétrique.");
      else nt(ex + (pr === 0.5 ? "Avec p = 0,5 la loi est symétrique." : pr < 0.5 ? "p < 0,5 : la loi penche vers les petites cases et s'étire à droite." : "p > 0,5 : la loi penche vers les grandes cases et s'étire à gauche.") + " Avec peu de billes, les piles s'écartent des traits : c'est le hasard.", "ok");
    }
    function rayon(pas, hc, mxv){ var r = Math.min(7, (pas - 2) / 2); for (; r > 1; r -= 0.1){ var per = Math.floor((pas - 2) / (2 * r)); if (per > 0 && Math.ceil(BL * mxv / per) * r * 1.84 <= hc * 0.9) break; } return Math.max(0.9, r); }
    function cible(){ return Math.max(1, Math.ceil((st.tot + st.file + st.air.length) / BL)) * BL; }
    start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(), i, q; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.file > 0){ var ecl = vit.value >= 400; st.acc += dt * (ecl ? 900 : vit.value < 5 ? 22 : 90); q = Math.min(st.file, Math.floor(st.acc)); st.acc -= Math.floor(st.acc); for (i = 0; i < q; i++) lache(); st.file -= q; }
        st.air = st.air.filter(function(b){ b.a += dt * (b.v || 13); if (b.a >= b.P.length + 1){ pose(som(b.P)); return false; } return true; }); var c1 = cible() / BL; st.m = Math.abs(c1 - st.m) < 0.01 ? c1 : st.m + (c1 - st.m) * Math.min(1, dt * 5); if (st.air.length || st.file || st.m !== c1) st.wake = Math.max(st.wake, 0.5); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c04-binomiale> */

/* 2 ---------------------------------------------------------------- */
/* <v8 us-c04-poisson> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : une boîte de Petri, ses colonies à compter ; quarante boîtes font l'histogramme, la loi de Poisson le prédit ; découpée en n cases, la même boîte donne la binomiale B(n ; λ/n) */
var NB = 40, GR = 3806;   /* graine du tirage simulé */
function inv(u, l){ var j = 0, s = pois(l, 0); while (u > s && j < 80){ j++; s += pois(l, j); } return j; }
/* places des colonies d'une boîte (rayon 1), toujours dans le même ordre : quand λ grandit, des colonies s'ajoutent */
var MEM = {};
function places(g){ if (MEM[g]) return MEM[g]; var r = rng(g * 7919 + 13), L = [], n = 0; while (L.length < 46 && n++ < 6000){ var a = r() * 6.2832, d = Math.sqrt(r()) * 0.97, x = d * Math.cos(a), y = d * Math.sin(a); if (L.every(function(q){ return Math.hypot(q[0] - x, q[1] - y) > (L.length < 24 ? 0.135 : 0.1); })) L.push([x, y, 0.85 + 0.35 * r()]); } return (MEM[g] = L); }
/* découpe du disque en n cases de même aire : des anneaux, chacun partagé en secteurs */
function coupe(n){ var q = Math.max(1, Math.round(Math.sqrt(n / Math.PI))), m = [], r = [0], s = 0, j, v; for (j = 1; j <= q; j++){ v = j === q ? n - s : Math.max(1, Math.round(n * (2 * j - 1) / q / q)); m.push(v); s += v; r.push(Math.sqrt(s / n)); } return {m: m, r: r, n: n}; }
function caseDe(C, x, y){ var d = Math.hypot(x, y), j = 0, a = (Math.atan2(y, x) + 6.283185307) % 6.283185307; while (j < C.m.length - 1 && d >= C.r[j + 1]) j++; return [j, Math.min(C.m[j] - 1, Math.floor(a / 6.283185307 * C.m[j]))]; }
function partage(C, L){ var o = {}; L.forEach(function(q){ var z = caseDe(C, q[0], q[1]).join(); o[z] = (o[z] || 0) + 1; }); return o; }
function multi(o){ var n = 0; for (var z in o) if (o[z] > 1) n++; return n; }
/* boîte de la fin de la démo : quatre colonies, dont deux dans la même case si n = 40, et plus aucune ensuite */
var BX = 1; (function(){ for (var g = 500; g < 4000; g++){ var L = places(g).slice(0, 4); if (Math.hypot(L[0][0] - L[1][0], L[0][1] - L[1][1]) < 0.19 && Math.hypot(L[0][0], L[0][1]) < 0.8 && multi(partage(coupe(40), L)) === 1 && !multi(partage(coupe(100), L)) && !multi(partage(coupe(200), L)) && !multi(partage(coupe(500), L))){ BX = g; return; } } })();
function pp(v){ return v < 0.0005 ? D.fx(v, 5) : D.fx(v, v < 0.05 ? 4 : 3); }
function pc1(v){ return D.nz(v * 100, v < 0.001 ? 3 : v < 0.01 ? 2 : 1) + "\u00a0%"; }
SFA.sim({
  id: "us-c04-poisson", ch: "c04", tag: "Événements rares",
  titre: "Poisson : comptages rares et approximation de la binomiale",
  resume: "Des colonies dans une boîte de Petri, 3 en moyenne : 40 boîtes font l'histogramme, la loi de Poisson le prédit, et la boîte découpée en cases explique d'où elle vient.",
  but: "Clique la boîte pour en ouvrir une autre et compter ses colonies. Glisse λ sous l'axe, touche une barre pour lire sa probabilité, puis découpe la boîte en n cases de plus en plus fines : la binomiale B(n ; λ/n) rejoint Poisson.",
  aRetenir: "P(X = k) = e^(−λ)·λᵏ/k! ; E(X) = Var(X) = λ. La binomiale B(n ; p) tend vers Poisson(np) quand n est grand et p petit.",
  piege: "Poisson impose variance = moyenne. Si la variance observée est bien plus grande que la moyenne (agrégats, contagion), le modèle de Poisson ne convient pas.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28;
    var lam = k.slider("λ (événements attendus)", 0.2, 15, 0.1, 3, "", function(){ stop(); change(); }), tg = k.toggle("Superposer la binomiale B(n ; λ/n)", true, function(){ stop(); }), n = k.slider("n de la binomiale", 20, 500, 10, 40, "", function(){ stop(); tg.set(true); });
    k.button("Ouvrir 40 boîtes", function(){ stop(); st.obs = []; st.file = NB; st.at = 0; }, true); k.button("Ouvrir une boîte", function(){ stop(); ouvre(); });
    var demo = D.demo(k, start), ro = k.readouts(["P(X = 0)", "P(X ≥ 1)", "Écart max Poisson–binomiale", "σ"]), nt = D.note(k);
    var st = {b: {u: 0.5, g: 1}, obs: [], file: 0, at: 0, age: 9, barres: 1, bin: 1, sel: null, T: 0, wake: 5, drag: false, br: 1}, NU = 1;
    /* les 40 boîtes de la démo (tirage simulé, toujours le même) et l'instant où chacune s'ouvre */
    var DEMO = [], QD = []; (function(){ var r = rng(GR), i, t = 1.75; for (i = 0; i < NB; i++){ DEMO.push({u: r(), g: 40 + i}); QD.push(t); t += i < 4 ? 0.6 : 0.085; } })();
    var al = rng(77);
    function nc(b){ return b.fixe != null ? b.fixe : inv(b.u, lam.value); }
    function stop(){ if (demo.on){ if (st.b.fixe != null) st.b = {u: 0.5, g: st.b.g}; if (!st.obs.length) st.barres = 1; } demo.stop(); st.barres = 1; st.bin = 1; st.br = 1; st.age = 9; }
    function change(){ st.obs = []; st.file = 0; st.sel = null; }
    function ouvre(){ st.b = {u: al(), g: 100 + (NU++ % 300)}; st.obs.push(st.b); if (st.obs.length > NB) st.obs.shift(); st.age = 0; }
    /* ---- démo ---- */
    function start(){ lam.set(3); st.file = 0; drive(0); }
    function drive(t){ var i, m = 0; for (i = 0; i < NB; i++) if (t >= QD[i]) m = i + 1; st.obs = DEMO.slice(0, m); var v = m > 4 && m < NB ? m - (m % 2) : m; st.b = t < 14.3 ? (m ? DEMO[v - 1] : {u: 0.74, g: 7}) : {fixe: 4, g: BX, u: 0.7}; st.age = t < 14.3 ? (m ? t - QD[v - 1] : t) : t - 14.3; st.vite = m > 4 && t < 14.3;
      st.barres = D.ease(D.u(t, 7.7, 8.8)); st.bin = D.u(t, 16.5, 17.3); st.br = 1 - D.u(t, 14.3, 15); st.sel = t < 11.8 ? 3 : t < 14.3 ? 0 : 3; if (tg.value !== (t >= 14.6)) tg.set(t >= 14.6); n.set(t < 21.4 ? 40 : t < 22.1 ? 100 : t < 22.8 ? 200 : 500); }
    function titre(t){ return D.titre(t, [[0, "Combien de colonies ?", ["en moyenne, λ = 3 colonies par boîte de Petri", "en moyenne, λ = 3 par boîte"]],
        [1.7, "Chaque boîte est différente", ["on en ouvre 40 : une brique par boîte, au-dessus de son compte", "on en ouvre 40 : une brique par boîte"]],
        [7.7, "Un hasard prévisible ?", ["la loi de Poisson de paramètre λ = 3, en bleu", "la loi de Poisson, λ = 3, en bleu"]],
        [9.2, [["P(X = 3) ≈ 0,224", D.BLUE]], ["soit 9 boîtes sur 40 attendues ; ici, on en a compté 8", "9 boîtes sur 40 attendues, 8 comptées"]],
        [11.8, [["P(X = 0) = e^{−3} ≈ 0,0498", D.BLUE]], ["une boîte sur 20 environ n'a aucune colonie", "une boîte sur 20 sans colonie"]],
        [14.3, "D'où vient cette loi ?", ["on découpe une boîte en 40 cases de même aire", "on découpe la boîte en 40 cases"]],
        [16.4, [["Binomiale B(40 ; 0,075)", D.RED]], ["chaque case : une colonie (p = 3/40) ou aucune", "par case : une colonie (p = 3/40) ou 0"]],
        [18.9, "Mais deux dans une case ?", ["la binomiale l'exclut : écart maximal de 0,0089 avec Poisson", "la binomiale l'exclut : écart max. 0,0089"]],
        [21.3, "Des cases plus fines…", ["n = 100, 200, 500 : les deux colonies se séparent", "n = 100, 200, 500 cases"]],
        [23.4, [["n = 500", D.RED], [" : on retrouve ", D.INK], ["Poisson", D.BLUE]], ["n grand, p petit : écart maximal de 0,0007 seulement", "n grand, p petit : écart max. 0,0007"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (!G.a) return null; if (Math.abs(p.x - G.xl) < 30 && p.y > G.a.B - 9 && p.y < G.a.B + 42) return "l"; if (Math.hypot(p.x - G.cx, p.y - G.cy) < G.R) return "b"; if (p.y > G.a.T - 6 && p.y < G.a.B - 9 && p.x > G.a.L && p.x < G.a.R) return "k"; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 4; var p = V.pt(q), z = st.drag ? "l" : zone(p); if (type === "move"){ c.cv.style.cursor = z === "l" ? "ew-resize" : z ? "pointer" : "default"; return; }
      if (type === "down" && z){ stop(); if (z === "l"){ st.drag = true; st.off = lam.value - G.a.ix(p.x); st.pas = G.a; } else if (z === "b"){ st.file = 0; ouvre(); } else st.sel = Math.max(0, Math.min(G.km, Math.round(G.a.ix(p.x)))); }
      if (type === "drag" && st.drag){ var l = D.clamp(Math.round((st.pas.ix(p.x) + st.off) * 10) / 10, 0.2, 15); if (l !== lam.value){ lam.set(l); change(); } } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    function colonie(ctx, x, y, r){ D.disc(ctx, x + r * 0.14, y + r * 0.22, r * 1.06, "rgba(90,50,5,.38)"); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, "#ffffff"], [0.55, "#fbf3df"], [1, "#d9c391"]])); }
    function secteur(ctx, cx, cy, Ra, C, j, i){ var a = 6.283185307 / C.m[j]; ctx.beginPath(); if (C.m[j] === 1) ctx.arc(cx, cy, C.r[j + 1] * Ra, 0, 6.2832); else { ctx.arc(cx, cy, C.r[j + 1] * Ra, i * a, (i + 1) * a); ctx.arc(cx, cy, C.r[j] * Ra, (i + 1) * a, i * a, true); ctx.closePath(); } }
    function boite(ctx, cx, cy, R, L, age, al){ var dk = D.dk(ctx), Ra = R * 0.86, C = al > 0 ? coupe(n.value) : null, o = C ? partage(C, L) : null, j, i;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; D.disc(ctx, cx, cy, R, dk ? "#33486b" : "#e9f0f7"); ctx.restore();
        D.disc(ctx, cx, cy, R, D.lin(ctx, cx - R, cy - R, cx + R, cy + R, dk ? [[0, "#6f88ae"], [0.5, "#33486b"], [1, "#5a7299"]] : [[0, "#ffffff"], [0.5, "#d5e0ec"], [1, "#f6f9fc"]])); ctx.strokeStyle = dk ? "#8fa6c9" : "#a9bace"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, R - 0.7, 0, 6.2832); ctx.stroke();
        D.disc(ctx, cx, cy, R * 0.925, D.rad(ctx, cx - R * 0.3, cy - R * 0.35, R * 0.1, R * 1.25, [[0, "#efc06a"], [0.6, "#dca045"], [1, "#b9782a"]])); ctx.strokeStyle = "rgba(110,62,10,.45)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R * 0.925, 0, 6.2832); ctx.stroke();
        if (C){ ctx.save(); ctx.globalAlpha = al; for (var z in o){ var q = z.split(","); secteur(ctx, cx, cy, Ra, C, +q[0], +q[1]); ctx.fillStyle = o[z] > 1 ? "rgba(200,40,30,.78)" : "rgba(255,255,255,.38)"; ctx.fill(); }
          ctx.strokeStyle = "rgba(75,40,5," + (C.n > 250 ? 0.42 : 0.6) + ")"; ctx.lineWidth = C.n > 250 ? 0.7 : 1.1; ctx.beginPath(); C.m.forEach(function(m, j){ var r1 = C.r[j + 1] * Ra, r0 = C.r[j] * Ra; ctx.moveTo(cx + r1, cy); ctx.arc(cx, cy, r1, 0, 6.2832); if (m > 1) for (i = 0; i < m; i++){ var a = i / m * 6.283185307; ctx.moveTo(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)); ctx.lineTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)); } }); ctx.stroke(); ctx.restore(); }
        var r0 = R * (L.length > 22 ? 0.05 : 0.062); L.forEach(function(q, i){ var e = D.ease(D.u(age, 0.02 * i, 0.02 * i + 0.22)); if (e > 0) colonie(ctx, cx + q[0] * Ra * 0.97, cy + q[1] * Ra * 0.97, r0 * q[2] * (0.35 + 0.65 * e)); });
        ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = R * 0.035; ctx.beginPath(); ctx.arc(cx, cy, R * 0.962, 3.5, 4.5); ctx.stroke(); }); }
    function brique(ctx, x, y, w, h, al){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.rr(ctx, x - w / 2, y + 0.5, w, Math.max(1.5, h - 1), Math.min(3, h / 3)); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#f0c069"], [1, "#d6973a"]]); ctx.fill(); if (h > 5){ ctx.strokeStyle = "rgba(120,70,10,.55)"; ctx.lineWidth = 0.9; ctx.stroke(); } ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, l = lam.value, N = n.value, j, i, grille = tg.value, L = places(st.b.g).slice(0, nc(st.b)), nL = L.length, pv = [], bv = [], md = 0, km = Math.max(4, Math.ceil(l + 3.6 * Math.sqrt(l) + 1.5)), ob = [], mo = 0;
      for (j = 0; j <= 70; j++){ var a0 = pois(l, j), b0 = binom(N, l / N, j); md = Math.max(md, Math.abs(a0 - b0)); if (j <= km){ pv.push(a0); bv.push(b0); ob.push(0); } }
      st.obs.forEach(function(b, q){ var z = Math.min(km, nc(b)); if (q < st.obs.length - 1 || st.age > 0.32) ob[z]++; }); ob.forEach(function(v){ mo = Math.max(mo, v); });
      var K = st.sel == null ? Math.min(km, Math.floor(l + 1e-9)) : Math.min(km, st.sel), cols = nL + " colonie" + (nL > 1 ? "s" : ""), mlt = multi(partage(coupe(N), L));
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var at = pv[K] * NB; D.head(ctx, W, [["P(X = " + K + ") ≈ " + pp(pv[K]), D.BLUE]], grille ? ["binomiale B(" + N + " ; " + D.nz(l / N, 3) + ") : " + pp(bv[K]) + " ; écart maximal " + D.fx(md, 4), "binomiale : " + pp(bv[K]) + " ; écart max. " + D.fx(md, 4)] : ["Poisson, λ = " + D.nz(l, 1) + " : " + pc1(pv[K]) + " des boîtes ont " + K + " colonie" + (K > 1 ? "s" : ""), pc1(pv[K]) + " des boîtes ont " + K + " colonie" + (K > 1 ? "s" : "")]); }
      /* ---- la boîte de Petri ---- */
      var y0 = 90, hA = 238, R = mob ? 88 : 106, cx = 22 + R + (mob ? 0 : 6), cy = y0 + hA / 2, x1 = cx + R + (mob ? 14 : 26), xr = W - 22, w1 = xr - x1; G.cx = cx; G.cy = cy; G.R = R; D.card(ctx, 10, y0, W - 20, hA);
      boite(ctx, cx, cy, R, L, on && st.vite || st.file > 0 ? 9 : st.age, grille ? (on ? D.u(t, 14.6, 15.4) : 1) : 0); if (!on && !st.file && st.obs.length < 3) D.appel(ctx, cx, cy, R, D.ORANGE, st.T * 0.7);
      var att = on && t < 0.9, yy = y0 + 24; D.fit(ctx, on && t >= 14.3 || !st.obs.length ? ["dans cette boîte", "cette boîte"] : ["boîte n° " + st.obs.length + " sur " + NB, "boîte " + st.obs.length + "/" + NB], x1, yy, w1, {s: 14, w: 800, c: D.MUT, a: "left"});
      var wn = D.T(ctx, att ? "?" : String(nL), x1, yy + 34, {s: mob ? 36 : 44, w: 800, a: "left"}); D.fit(ctx, [nL > 1 ? "colonies" : "colonie", "col."], x1 + wn + 7, yy + 41, xr - x1 - wn - 7, {s: mob ? 14 : 19, w: 800, a: "left"});
      D.fit(ctx, ["en moyenne : λ = " + D.nz(l, 1), "moyenne " + D.nz(l, 1)], x1, yy + 69, w1, {s: mob ? 14 : 15.5, w: 800, c: D.BLUE, a: "left"});
      D.raw(ctx, function(){ D.line(ctx, [[x1, yy + 86], [xr, yy + 86]], dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)", 1); });
      if (grille){ var ag = on ? D.u(t, 14.8, 15.4) : 1; ctx.save(); ctx.globalAlpha = ag; D.fit(ctx, ["n = " + N + " cases de même aire", "n = " + N + " cases"], x1, yy + 106, w1, {s: mob ? 14 : 15.5, w: 800, c: D.INK, a: "left"}); ctx.globalAlpha = on ? D.u(t, 16.4, 16.9) : 1;
        D.fit(ctx, ["p = λ/n = " + D.nz(l, 1) + "/" + N + (D.nz(l / N, 4) === D.nz(l / N, 9) ? " = " : " ≈ ") + D.nz(l / N, 4), "p " + (D.nz(l / N, 3) === D.nz(l / N, 9) ? "= " : "≈ ") + D.nz(l / N, 3)], x1, yy + 130, w1, {s: mob ? 14 : 15.5, w: 800, c: D.RED, a: "left"}); ctx.globalAlpha = on ? D.u(t, 18.9, 19.3) : 1;
        D.fit(ctx, mlt ? [mlt + " case" + (mlt > 1 ? "s" : "") + " à 2 colonies ou plus", mlt + " case" + (mlt > 1 ? "s" : "") + " à 2 ou plus", mlt + " doublon" + (mlt > 1 ? "s" : "")] : ["jamais 2 dans une case", "0 ou 1 par case"], x1, yy + 156, w1, {s: mob ? 13.5 : 14.5, w: 800, c: mlt ? D.RED : D.GREEN, a: "left"}); if (w1 > 190) D.fit(ctx, mlt ? ["la binomiale n'en prévoit qu'une"] : ["comme le veut la binomiale"], x1, yy + 176, w1, {s: 13, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      else { /* les boîtes déjà ouvertes, en petit */ var nc0 = mob ? 7 : 10, pt = Math.min(w1 / nc0, 24), lg = Math.ceil(NB / nc0), ph = Math.min(pt, 100 / lg); for (i = 0; i < NB; i++){ var mx = x1 + (i % nc0 + 0.5) * pt, my = yy + 98 + (Math.floor(i / nc0) + 0.5) * ph, rr = Math.min(pt, ph) * 0.43; (function(i){ D.raw(ctx, function(){ if (i >= st.obs.length){ D.disc(ctx, mx, my, rr, dk ? "#22344f" : "#e6ecf3"); return; } D.disc(ctx, mx, my, rr, "#d99c40"); places(st.obs[i].g).slice(0, nc(st.obs[i])).forEach(function(q){ D.disc(ctx, mx + q[0] * rr * 0.8, my + q[1] * rr * 0.8, Math.max(0.9, rr * 0.13), "#fffaf0"); }); if (i === st.obs.length - 1){ ctx.strokeStyle = dk ? "#ffffff" : D.INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx, my, rr + 1, 0, 6.2832); ctx.stroke(); } }); })(i); } }
      /* ---- l'histogramme et les lois ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, vm = Math.max(pv[Math.floor(l + 1e-9)] || 0, pv[0], grille ? Math.max.apply(null, bv) : 0, mo / NB, on ? 0.235 : 0) * 1.08, ps = D.nice(vm / 5.5), yt = [], xt = [], sx = km > 24 ? 4 : km > 12 ? 2 : 1, v; D.card(ctx, 10, yb, W - 20, hb);
      for (v = 0; v <= vm + 1e-9; v += ps) yt.push([v, D.nz(v, 3)]); for (j = 0; j <= km; j += sx) xt.push([j, j]);
      var a = D.plot(ctx, {L: mob ? 54 : 58, R: W - 22, T: yb + 40, B: 610 - 50, x0: -0.6, x1: km + 0.6, y0: 0, y1: vm, xt: xt, yt: yt}), bw = (a.X(1) - a.X(0)) * 0.84, hbq = (a.B - a.T) / vm / NB, bq = D.clamp(bw * 0.56, 4, 30); G.a = a; G.km = km; G.xl = a.X(l);
      var sb = st.barres; D.raw(ctx, function(){ for (j = 0; j <= km; j++){ var hh = (a.B - a.Y(pv[j])) * sb, foc = j === K && (!on || t >= 9.2); if (hh < 0.3) continue; D.rr(ctx, a.X(j) - bw / 2, a.B - hh, bw, hh, Math.min(3, hh / 2)); var cb = D.nt(ctx, D.BLUE); ctx.fillStyle = foc ? D.lin(ctx, a.X(j) - bw / 2, 0, a.X(j) + bw / 2, 0, [[0, D.shade(cb, -0.08)], [0.35, D.shade(cb, 0.22)], [1, D.shade(cb, -0.12)]]) : D.rgba(cb, dk ? 0.5 : 0.42); ctx.fill(); } });
      for (j = 0; j <= km; j++) for (i = 0; i < ob[j]; i++) brique(ctx, a.X(j), a.B - (i + 1) * hbq, bq, hbq, st.br);
      if (st.obs.length && st.age <= 0.32 && st.br > 0.5){ var zz = Math.min(km, nc(st.obs[st.obs.length - 1])), e = D.ease(D.u(st.age, 0, 0.32)), xa = cx, ya = cy + R * 0.6, xb = a.X(zz), yb2 = a.B - (ob[zz] + 1) * hbq; brique(ctx, D.lerp(xa, xb, e), D.lerp(ya, yb2, e * e), bq, Math.max(5, hbq), 1); }
      if (grille && st.bin > 0){ ctx.save(); ctx.globalAlpha = st.bin; for (j = 0; j <= km; j++){ var yh = a.Y(bv[j]); if (a.B - yh < 0.4) continue; D.line(ctx, [[a.X(j) - bw / 2, a.B], [a.X(j) - bw / 2, yh], [a.X(j) + bw / 2, yh], [a.X(j) + bw / 2, a.B]], D.RED, 2.2); } ctx.restore(); }
      /* valeur de la barre choisie */
      if (sb >= 1 && (!on || t >= 9.2 && t < 14.3)){ var top = Math.max(pv[K], grille ? bv[K] : 0, st.br > 0.5 ? ob[K] / NB : 0), tv = pp(pv[K]), wt = D.tw(ctx, tv, 14, 800) / 2; D.T(ctx, tv, D.clamp(a.X(K), a.L + wt + 2, a.R - wt), a.Y(top) - 10, {s: 14, w: 800, c: D.BLUE, halo: true}); }
      /* légende, sur une ligne */
      var lg2 = [["P(X = k)", null, 0]], xg = a.R, LG = []; if (st.obs.length && st.br > 0.5) LG.push([["boîtes ouvertes", "boîtes"], "b"]); if (sb > 0) LG.push([["Poisson"], "p"]); if (grille && st.bin > 0) LG.push([["binomiale"], "n"]); D.T(ctx, "P(X = k)", 22, yb + 18, {s: 13.5, w: 800, a: "left"});
      LG.reverse().forEach(function(q){ var tx = q[0][mob ? q[0].length - 1 : 0], s = mob ? 12.6 : 13.5, w = D.tw(ctx, tx, s, 800), y = yb + 18; D.T(ctx, tx, xg, y, {s: s, w: 800, c: q[1] === "p" ? D.BLUE : q[1] === "n" ? D.RED : D.OTX, a: "right"}); xg -= w + 15; if (q[1] === "b") brique(ctx, xg + 4, y - 5, 11, 10, 1); else if (q[1] === "p") D.raw(ctx, function(){ D.rr(ctx, xg - 2, y - 5.5, 11, 11, 2); ctx.fillStyle = D.rgba(D.nt(ctx, D.BLUE), 0.6); ctx.fill(); }); else D.line(ctx, [[xg - 1, y + 5], [xg - 1, y - 4.5], [xg + 8, y - 4.5], [xg + 8, y + 5]], D.RED, 2.2); xg -= mob ? 10 : 16; });
      /* λ : poignée sur l'axe */
      var tl = "λ = " + D.nz(l, 1), wl = D.tagW(ctx, tl, 13.5), xl = D.clamp(G.xl, 20 + wl / 2, W - 20 - wl / 2); D.tag(ctx, tl, xl, a.B + 32, {s: 13.5, bg: dk ? "#2f66ad" : D.BLUE}); if (!on) D.appel(ctx, G.xl, a.B - 1, 7, D.BLUE, st.T + 0.5); D.dot(ctx, G.xl, a.B - 1, D.BLUE, 5.5);
      var tk = D.pick(ctx, ["nombre de colonies k", "colonies k", "k"], 13, 700, a.R - xl - wl / 2 - 10); if (D.tw(ctx, tk, 13, 700) < a.R - xl - wl / 2 - 8) D.T(ctx, tk, a.R, a.B + 32, {s: 13, w: 700, c: D.MUT, a: "right"});
      V.end();
      /* cases et note */
      ro.set(0, on && t < 11.8 ? "?" : Math.exp(-l) < 0.00005 ? "< 0,0001" : D.fx(Math.exp(-l), 4)); ro.set(1, on && t < 11.8 ? "?" : Math.exp(-l) < 0.00005 ? "> 0,9999" : D.fx(1 - Math.exp(-l), 4)); ro.set(2, grille ? (on && t < 18.9 ? "?" : D.fx(md, 4)) : "—"); ro.set(3, on && t < 7.7 ? "?" : D.fx(Math.sqrt(l), 2));
      var mob2 = st.obs.length ? " Moyenne des " + st.obs.length + " boîte" + (st.obs.length > 1 ? "s" : "") + " ouverte" + (st.obs.length > 1 ? "s" : "") + " : " + D.nz(ST.mean(st.obs.map(nc)), 2) + "." : "";
      if (on && t < 14.3) nt("Boîtes simulées au hasard, avec λ = 3 colonies attendues par boîte (valeurs d'exemple). Une brique = une boîte." + (t >= 7.7 ? " E(X) = Var(X) = λ = 3." : ""));
      else if (grille && md >= 0.005) nt("L'écart est visible : p = λ/n " + (rd(l / N, 3) ? "= " : "≈ ") + D.nz(l / N, 3) + " n'est pas assez petit. Dans une vraie boîte, deux colonies peuvent tomber dans la même case ; la binomiale n'en compte qu'une. Augmente n." + (on ? "" : mob2), "warn");
      else if (grille) nt("Les deux lois sont presque identiques (écart maximal " + D.fx(md, 4) + ") : n est grand et p petit, deux colonies ne tombent presque jamais dans la même case." + (on ? "" : mob2), "ok");
      else nt("E(X) = Var(X) = λ = " + D.nz(l, 1) + "." + mob2 + " Boîtes simulées (valeurs d'exemple).", "ok");
    }
    function rd(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; }
    start(); k.draw(function(){ st.wake = 4; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.age += dt; if (st.file > 0){ st.wake = 4; st.at += dt; if (st.at > 0.1){ st.at = 0; st.file--; ouvre(); } } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c04-poisson> */

/* 3 ---------------------------------------------------------------- */
/* <v8 us-c04-normale> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : 200 patients rangés sous la cloche ; l'aire entre a et b = la part des patients ; on compte les distances en écarts-types */
var M = D.M, H = 620, NP = 200, QZ = null, p1 = function(v){ return D.fx(100 * v, 1) + " %"; }, n2 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id: "us-c04-normale", ch: "c04", tag: "Loi normale",
  titre: "Loi normale : aires, scores z et règle 68–95–99,7",
  resume: "Une glycémie N(μ ; σ²) : glisse deux bornes, lis l'aire (proportion) et les scores z.",
  but: "Chaque point est un patient, rangé selon sa glycémie à jeun (mg/dL). Glisse les deux bornes a et b : les points bleus, entre les bornes, donnent la proportion cherchée. Règle aussi la moyenne μ et l'écart-type σ : compte toujours la distance à μ en écarts-types.",
  aRetenir: "z = (x − μ)/σ ramène à la loi N(0 ; 1). À peu près 68 % des valeurs sont à moins de 1σ de μ, 95 % à moins de 2σ (exactement 1,96σ), 99,7 % à moins de 3σ.",
  piege: "Pour une loi continue, P(X = a) = 0 : seules les aires entre deux bornes ont un sens. La règle 68–95–99,7 n'est valable que pour une distribution (approximativement) normale.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, drag = null, wake = 5, win = [90, 32], v = {a: 82, b: 106, m: 90, s: 8};
    var mu = k.slider("Moyenne μ", 70, 120, 1, 90, "mg/dL", stop), sg = k.slider("Écart-type σ", 4, 20, 1, 8, "mg/dL", stop), a = k.slider("Borne a", 10, 180, 1, 82, "mg/dL", stop), b = k.slider("Borne b", 10, 180, 1, 106, "mg/dL", stop);
    [1, 2, 3].forEach(function(q){ k.button("μ ± " + q + "σ", function(){ stop(); a.set(mu.value - q * sg.value); b.set(mu.value + q * sg.value); k.redraw(); }, q === 1); });
    var bd = k.toggle("Montrer μ ± 1σ, 2σ, 3σ", false), demo = D.demo(k, function(){ mu.set(90); sg.set(8); drive(0); }), ro = k.readouts(["z(a)", "z(b)", "Proportion entre a et b", "Hors de [a ; b]"]), nt = D.note(k);
    function lire(){ v = {a: Math.min(+a.value, +b.value), b: Math.max(+a.value, +b.value), m: +mu.value, s: +sg.value}; }
    function stop(){ if (demo.on){ demo.stop(); } lire(); wake = 2; }
    /* ---- démo : les bornes se déduisent du temps ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {a: va(t, [[13.3, 82], [14.1, 74], [17.2, 74], [18, 66], [20.8, 66], [21.8, 82]]), b: va(t, [[8.6, 106], [9.8, 98], [13.3, 98], [14.1, 106], [17.2, 106], [18, 114], [20.8, 114], [21.8, 106]]), m: 90, s: 8}; a.set(Math.round(v.a)); b.set(Math.round(v.b)); }
    var TI = [[0, [["Combien de patients entre "], ["82", "BL"], [" et "], ["106", "BL"], [" ?"]]],
      [3.7, [["On compte en "], ["écarts-types", "OR"]], ["82 est un écart-type sous la moyenne, 106 deux au-dessus", "un en dessous, deux au-dessus"]],
      [8.6, [["Un écart-type : "], ["68,3 %", "RO"]], ["de 82 à 98 mg/dL : environ deux patients sur trois"]],
      [13.3, [["Deux écarts-types : "], ["95,4 %", "RO"]], ["de 74 à 106 mg/dL"]],
      [17.2, [["Trois écarts-types : "], ["99,7 %", "RO"]], ["de 66 à 114 mg/dL : presque tout le monde"]],
      [20.8, [["Entre 82 et 106 : "], ["81,9 %", "RO"]], ["la moitié de 68,3 % à gauche, la moitié de 95,4 % à droite", "moitié de 68,3 % + moitié de 95,4 %"]]];
    var GL = [[8.6, 10], [13.3, 14.3], [17.2, 18.2], [20.8, 22]];   /* les bornes glissent : « ? » à la place du résultat */
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd2 = 30; if (!A) return; wake = 6;
      (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd2){ bd2 = d; best = h[0]; } });
      if (!best && p.y > A.T && p.y < A.B + 40) (G.h || []).forEach(function(h){ var d = Math.abs(p.x - h[1]); if (d < 14 && d < bd2){ bd2 = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "ew-resize" : "default"; return; }
      if (type === "down" && best){ drag = (+a.value <= +b.value) === (best === "a") ? a : b; stop(); }
      if (type === "drag" && drag){ drag.set(D.clamp(Math.round(D.clamp(A.ix(p.x), win[0] - win[1], win[0] + win[1])), 10, 180)); lire(); }
      if (type === "up") drag = null; render(); });
    /* ---- dessin ---- */
    function dens(x){ return Math.exp(-0.5 * Math.pow((x - v.m) / v.s, 2)) / (v.s * Math.sqrt(2 * Math.PI)); }
    function part(ctx, o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), za = (v.a - v.m) / v.s, zb = (v.b - v.m) / v.s, ar = Phi(zb) - Phi(za), i, gl = on && GL.some(function(g){ return t >= g[0] && t < g[1]; }); M.page(ctx, W, H);
      /* ---- titre et grande formule, toujours à la même place ---- */
      if (!on) M.head(ctx, W, [["Entre "], [n2(v.a), "BL"], [" et "], [n2(v.b), "BL"], [" : "], [p1(ar), "RO"]], ["l'aire entre les bornes est la part des patients ; glisse a et b", "aire = part des patients ; glisse a et b"]);
      else if (mob && t < 3.7){ M.T(ctx, "Combien de patients", 20, 32, {s: 25, st: "b"}); var wq = M.T(ctx, "entre ", 20, 62, {s: 25, st: "b"}); [["82", "BL"], [" et ", "EN"], ["106", "BL"], [" ?", "EN"]].forEach(function(z){ wq += M.T(ctx, z[0], 20 + wq, 62, {s: 25, st: "b", c: z[1]}); }); }
      else M.head(ctx, W, gl ? h[1].slice(0, -1).concat([["?", "RO"]]) : h[1], gl ? null : h[2], t < h[0] + 0.25 ? D.u(t, h[0], h[0] + 0.25) : 1);
      var ye = 120, big = mob ? 27 : 33, e2 = null, zt = function(z){ return (Math.abs(z * 100 - Math.round(z * 100)) < 1e-6 ? "" : "≈ ") + n2(z); }, L;
      if (on && t >= 3.7 && t < 8.6){ var g = t < 6.1, x = g ? 82 : 106; L = [["*z*", "OR"], " = ", {f: [[["*x*", "BL"], " − ", ["*μ*", "VE"]], [["*σ*", "OR"]]]}, " = ", {f: [[[String(x), "BL"], " − ", ["90", "VE"]], [["8", "OR"]]]}, [g ? " = −1" : " = 2", "OR"]]; }
      else if (on && t >= 22) L = [{f: [["68,3"], ["2"]]}, " + ", {f: [["95,4"], ["2"]]}, [" ≈ 81,9 %", "RO"]];
      else if (on && t >= 8.6 && t < 20.8){ var q = t < 13.3 ? 1 : t < 17.2 ? 2 : 3, su = gl; L = [["*P*", "EN"], "(", ["*μ*", "VE"], " − ", [(q > 1 ? q : "") + "*σ*", "OR"], " ≤ ", ["*X*", "BL"], " ≤ ", ["*μ*", "VE"], " + ", [(q > 1 ? q : "") + "*σ*", "OR"], ") ", su ? "" : "≈ ", [su ? "= ?" : ["68,3 %", "95,4 %", "99,7 %"][q - 1], "RO"]]; }
      else { L = ["*P*(", [on ? "82" : n2(v.a), "BL"], " ≤ ", ["*X*", "BL"], " ≤ ", [on ? "106" : n2(v.b), "BL"], ")", on ? "" : " ≈ ", [on ? " = ?" : p1(ar), "RO"]]; if (!on) e2 = [["*Φ*(", "GR"], [n2(zb), "OR"], [") − *Φ*(", "GR"], [n2(za), "OR"], [") ;  ", "GR"], ["*Φ*(*z*) : aire à gauche de *z*", "GR"]]; }
      M.eq(ctx, L, W / 2, e2 ? ye - 13 : ye, {s: big, mx: W - 34}); if (e2) M.eq(ctx, e2, W / 2, ye + 20, {s: mob ? 16 : 18, mx: W - 34});
      /* ---- fenêtre du graphe : elle ne s'élargit que si la cloche ou une borne l'exige ---- */
      if (!drag) win = [90, Math.max(32, Math.abs(v.m - 90) + 3.3 * v.s, Math.abs(v.a - 90) + 3, Math.abs(v.b - 90) + 3)]; if (v.m !== 90 && !drag){ var lo = Math.min(v.m - Math.max(3.3 * v.s, 28), v.a - 3), hi = Math.max(v.m + Math.max(3.3 * v.s, 28), v.b + 3); win = [(lo + hi) / 2, (hi - lo) / 2]; }
      var x0 = win[0] - win[1], x1 = win[0] + win[1], y1 = Math.max(0.0545, dens(v.m) * 1.09), pas = D.nice(win[1] * 2 / 7), xt = []; for (i = Math.ceil(x0 / pas) * pas; i <= x1; i += pas) xt.push([i, D.fx(i, 0)]);
      var A = G.A = {L: 22, R: W - 22, T: 186, B: 452}; A.X = function(z){ return A.L + (z - x0) / (x1 - x0) * (A.R - A.L); }; A.Y = function(z){ return A.B - z / y1 * (A.B - A.T); }; A.ix = function(q){ return x0 + (q - A.L) / (A.R - A.L) * (x1 - x0); };
      /* ---- les patients : 200 points de même taille, empilés sous la courbe ; quantiles réguliers de la loi ---- */
      if (!QZ){ QZ = []; for (i = 0; i < NP; i++) QZ.push(ST.invPhi((i + 0.5) / NP)); }
      var ux = (A.R - A.L) / (x1 - x0), uy = (A.B - A.T) / y1, w = Math.sqrt(ux * uy / NP), col = {}, P2 = []; QZ.forEach(function(z){ var j = Math.round(z * v.s * ux / w); col[j] = (col[j] || 0) + 1; }); Object.keys(col).forEach(function(j){ var X = A.X(v.m) + j * w, n = col[j], hc = Math.min(w, (A.B - A.Y(dens(A.ix(X)))) / n), q; for (q = 0; q < n; q++) P2.push([X, A.B - (n > 1 ? (q + 0.5) * hc : 0.5 * w)]); });
      var Xa = A.X(v.a), Xb = A.X(v.b), fr = on && t < 3.4 ? D.lerp(A.L, A.R, D.u(t, -0.2, 2.9)) : A.R + 9, r = w * 0.40, fin = on && t >= 22, Xm = A.X(v.m);
      function points(x2, x3, c1, plein){ if (x3 <= x2) return; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(x2, A.T - 30, x3 - x2, A.B - A.T + 31); ctx.clip(); ctx.beginPath(); P2.forEach(function(q){ if (q[0] + r < x2 || q[0] - r > x3) return; ctx.moveTo(q[0] + r, q[1]); ctx.arc(q[0], q[1], r, 0, 6.2832); }); if (plein){ ctx.fillStyle = M.col(ctx, c1); ctx.fill(); } else { ctx.fillStyle = M.col(ctx, M.pale(ctx, "CL", 0.35)); ctx.fill(); } ctx.restore(); }); }
      var B0 = Math.max(A.L - 9, Math.min(Xa, fr)), B1 = Math.min(Xb, fr); points(A.L - 9, Xa, "CL", 0); points(Xb, A.R + 9, "CL", 0); if (fr < Xb) points(Math.max(Xa, fr), Xb, "CL", 0); points(B0, B1, "BL", 1);
      /* courbe, moyenne */
      var K = []; for (i = 0; i <= 220; i++){ var xx = x0 + (x1 - x0) * i / 220; K.push([A.X(xx), A.Y(dens(xx))]); } M.line(ctx, K, "EN", 2.6);
      M.line(ctx, [[Xm, A.B + 4], [Xm, A.T - 12]], "VE", 1.6, [6, 4]); M.T(ctx, "*μ* = " + n2(v.m), Xm, A.T - 21, {s: 18, c: "VE", a: "center"});
      if (on && t < 22) M.T(ctx, "1 point = 1 patient", A.L - 4, A.T - 2, {s: 14.5, c: "GR", st: "i"});
      if (bd.value) [1, 2, 3].forEach(function(q){ [-1, 1].forEach(function(s){ var z = v.m + s * q * v.s; if (z > x0 && z < x1) M.line(ctx, [[A.X(z), A.B], [A.X(z), A.Y(dens(z))]], "OR", 1.5, [4, 3]); }); });
      /* axe des glycémies */
      M.fl(ctx, A.L - 8, A.B, A.R + 12, A.B, "EN", 1.4, 9); xt.forEach(function(q){ var X = A.X(q[0]); M.line(ctx, [[X, A.B - 3], [X, A.B + 4]], "EN", 1.2); M.T(ctx, q[1], X, A.B + 16, {s: 14.5, c: "GR", a: "center"}); });
      /* bornes : poignées sur la courbe */
      var Ya = A.Y(dens(v.a)), Yb = A.Y(dens(v.b)), la = v.a <= v.m, lb = v.b < v.m; G.h = [["a", Xa, Ya], ["b", Xb, Yb]]; M.line(ctx, [[Xa, A.B], [Xa, Ya]], "BL", 2.4); M.line(ctx, [[Xb, A.B], [Xb, Yb]], "BL", 2.4); M.poi(ctx, Xa, Ya, "BL", 8, on ? null : T0); M.poi(ctx, Xb, Yb, "BL", 8, on ? null : T0 + 0.6);
      var ta = "*a* = " + D.fx(v.a, 0), tb = "*b* = " + D.fx(v.b, 0), wa = M.w(ctx, ta, 18), wb = M.w(ctx, tb, 18), ca = D.clamp(Xa + (la ? -14 : 14), la ? 14 + wa : 0, la ? W : W - 14 - wa), cb = D.clamp(Xb + (lb ? -14 : 14), lb ? 14 + wb : 0, lb ? W : W - 14 - wb), da = Ya - (Xa - 14 < 14 + wa ? 25 : 14), db = Yb - (Xb + 14 > W - 14 - wb ? 25 : 14);
      if (la === lb && Math.abs(da - db) < 22 && Math.abs(Xa - Xb) < wa + 20){ if (la) db = Math.min(db, da - 22); else da = Math.min(da, db - 22); }
      M.T(ctx, ta, ca, da, {s: 18, c: "BL", a: la ? "right" : "left"}); M.T(ctx, tb, cb, db, {s: 18, c: "BL", a: lb ? "right" : "left"});
      /* ---- deuxième règle : la distance à la moyenne, en écarts-types ---- */
      var yz = 524, oz = on && t < 3.7 ? 0 : on ? D.u(t, 3.7, 4.2) : 1, zmin = Math.ceil((x0 - v.m) / v.s + 1e-6), zmax = Math.floor((x1 - v.m) / v.s - 1e-6), sz = Math.max(1, Math.ceil((zmax - zmin) / 9));
      part(ctx, 0.35 + 0.65 * oz, function(){ M.fl(ctx, A.L - 8, yz, A.R + 12, yz, "OR", 1.4, 9); for (var q = Math.ceil(zmin / sz) * sz; q <= zmax; q += sz){ var X = A.X(v.m + q * v.s); M.line(ctx, [[X, yz - 4], [X, yz + 4]], "OR", 1.3); M.T(ctx, D.fx(q, 0), X, yz + 17, {s: 15.5, c: "OR", a: "center"}); } M.T(ctx, "*z*", A.R + 8, yz - 15, {s: 18, c: "OR", a: "right"}); });
      var u1 = on ? D.ease(D.u(t, 4, 5.4)) : 1, u2 = on ? D.ease(D.u(t, 6.1, 7.6)) : 1; if (on && t < 3.7) u1 = u2 = 0;
      [[v.a, u1, za], [v.b, u2, zb]].forEach(function(q){ if (q[1] <= 0.02) return; var X = D.lerp(Xm, A.X(q[0]), q[1]), yc = yz - 20; part(ctx, q[1] * 2, function(){ M.line(ctx, [[A.X(q[0]), A.B + 26], [A.X(q[0]), yz - 5]], M.pale(ctx, "BL", 0.3), 1.2, [3, 3]); if (Math.abs(X - Xm) > 10) M.fl(ctx, Xm, yc, X, yc, "OR", 3, 11); });
        if (q[1] > 0.96 && !gl){ var tz = n2(Math.abs(q[2])) + " *σ*", wz = M.w(ctx, tz, 17), pl = Math.abs(X - Xm) > wz + 24; if (pl && zb * za <= 0) M.T(ctx, tz, (X + Xm) / 2, yc - 13, {s: 17, c: "OR", a: "center"}); } }); M.line(ctx, [[Xm, A.B + 26], [Xm, yz]], "VE", 1.3, [6, 4]);
      if (fin){ var of = D.u(t, 22, 22.5); part(ctx, of, function(){ var sp = 8 * ux, yl = A.T + 30; M.T(ctx, "68,3 % ÷ 2", A.L - 4, yl, {s: 18}); M.fl(ctx, A.L + 46, yl + 13, Xm - 0.72 * sp, A.T + 72, "EN", 1.4, 8); M.T(ctx, "95,4 % ÷ 2", A.R + 4, yl, {s: 18, a: "right"}); M.fl(ctx, A.R - 46, yl + 13, Xm + 0.72 * sp, A.T + 72, "EN", 1.4, 8); }); }
      M.leg(ctx, W, H - 38, [["*X* : glycémie (mg/dL)", "BL"], ["*μ* : moyenne", "VE"], ["*σ* : écart-type (" + n2(v.s) + " mg/dL)", "OR"]], mob ? 14.5 : 15.5); V.end();
      /* ---- cases et note ---- */
      var voit = !on || t >= 10 && !gl; ro.set(0, on && t < 5.4 ? "?" : D.fx(za, 2)); ro.set(1, on && t < 7.6 ? "?" : D.fx(zb, 2)); ro.set(2, voit ? p1(ar) : "?"); ro.set(3, voit ? p1(1 - ar) : "?");
      var c95 = Math.abs(za + 1.96) < 0.03 && Math.abs(zb - 1.96) < 0.03;
      nt(on && t < 10 ? "200 patients (valeurs d'exemple), répartis comme la loi normale le prévoit : moyenne 90 mg/dL, écart-type 8 mg/dL. La part cherchée est l'aire sous la courbe entre les deux bornes." : c95 ? "Bornes à ±1,96σ : 95 % des valeurs sont à l'intérieur." : voit ? "Aire sous la courbe entre a et b = proportion de la population. Calcul : Φ(" + D.fx(zb, 2) + ") − Φ(" + D.fx(za, 2) + ") ≈ " + p1(ar) + "." : "Les bornes se déplacent : l'aire change avec elles.", "ok"); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c04-normale> */

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c04-approx-normale", ch: "c04", tag: "Approximation",
  titre: "Approcher la binomiale par une normale : avec ou sans correction de continuité",
  resume: "Compare P(X ≤ k) exacte, approchée par la normale, avec et sans correction de continuité.",
  but: "Choisis n, p et k (touche une barre pour fixer k). Vérifie quand la courbe normale épouse les barres et quelle valeur (k ou k + 0,5) donne la meilleure approximation.",
  aRetenir: "B(n ; p) ≈ N(np ; np(1 − p)) si np et n(1 − p) sont suffisamment grands (règle usuelle ≥ 5, parfois ≥ 10). Correction de continuité : P(X ≤ k) ≈ Φ((k + 0,5 − np)/σ).",
  piege: "Sans correction, on perd une demi-barre : l'erreur est surtout visible pour n petit. Si p est proche de 0 ou 1, la normale est inadaptée : utilise la loi exacte ou Poisson.",
  build: function(k, S){
    var c = ST.canvas(k, 320, .72, 400);
    var n = k.slider("n", 5, 200, 1, 40, ""), p = k.slider("p", 0.02, 0.98, 0.01, 0.3, ""), kk = k.slider("k", 0, 200, 1, 10, "");
    var ro = k.readouts(["Exacte P(X ≤ k)", "Normale sans correction", "Normale avec correction", "Erreur avec correction"]);
    var nt = k.note("", "");
    var lay = {};
    c.pointer(function(type, q){ if ((type === "down" || type === "drag") && lay.ax){ kk.set(ST.clamp(Math.round(lay.ax.ix(q.x)), 0, n.value)); k.redraw(); } });
    k.draw(function(){
      c.clear();
      var N = n.value, q = p.value, K = Math.min(kk.value, N), m = N * q, s = Math.sqrt(N * q * (1 - q)), v = [], j, ex = 0;
      for (j = 0; j <= N; j++){ v.push(binom(N, q, j)); if (j <= K) ex += v[j]; }
      var x0 = Math.max(-1, m - 4.2 * s), x1 = Math.min(N + 1, m + 4.2 * s);
      var dens = function(x){ return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); };
      var ymax = Math.max(Math.max.apply(null, v), dens(m)) * 1.2;
      var ax = S.draw.axes(c, {x0: x0, x1: x1, y0: 0, y1: ymax, xl: "k", yl: "P(X = k)", stepX: Math.max(1, Math.round((x1 - x0) / 10)), t: 24}); lay.ax = ax;
      bars(c, ax, v, 0, S.draw.tint(P.mat, .42), function(t){ return t <= K; }, S.draw.tint(P.red, .55));
      S.draw.fn(c, ax, dens, P.green, 2.8);
      S.draw.line(c, ax.X(K + 0.5), ax.Y(0), ax.X(K + 0.5), ax.T, P.ink, 1.6, [5, 4]);
      S.draw.label(c, "k + 0,5", ax.X(K + 0.5), ax.T - 2, {color: P.ink, size: 11, base: "bottom"});
      S.draw.legend(c, [[S.draw.tint(P.mat, .7), "binomiale (X ≤ k en rouge)"], [P.green, "normale N(np ; np(1−p))"]], ax.L + 8, ax.T + 4);
      var a1 = Phi((K - m) / s), a2 = Phi((K + 0.5 - m) / s);
      ro.set(0, F(ex, 4)); ro.set(1, F(a1, 4)); ro.set(2, F(a2, 4)); ro.set(3, F(a2 - ex, 4));
      var okk = m >= 5 && N * (1 - q) >= 5;
      nt.set(okk ? "np = " + F(m, 1) + " et n(1 − p) = " + F(N * (1 - q), 1) + " : conditions usuelles remplies. La correction (k + 0,5) rapproche presque toujours de la valeur exacte." : "np = " + F(m, 1) + " ou n(1 − p) = " + F(N * (1 - q), 1) + " est inférieur à 5 : la loi est asymétrique, l'approximation normale est médiocre.", okk ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
/* aides de dessin des simulations refaites en vague 7 (29/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; propres à ce fichier */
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
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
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
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
  /* silhouette rapide (image gardée en mémoire), pour les foules : mêmes proportions que X.perso */
  var SP = {}, SN = 0; X.pion = function(ctx, x, y, r, col, al){ var dk = X.dk(ctx), q = Math.max(1.5, Math.round(r * 4) / 4), key = col + (dk ? "n" : "j") + q, s = SP[key], z = 4;
    if (!s){ if (++SN > 300){ SP = {}; SN = 1; } s = SP[key] = document.createElement("canvas"); s.width = s.height = Math.ceil(q * 4 + 4) * z; var g = s.getContext("2d"); g.scale(z, z); X.perso(g, q * 2 + 2, q * 1.3 + 2, q, X.nt(ctx, col), {bord: dk ? X.N.card : "#ffffff"}); }
    var k = r / q, w = s.width / z * k; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(s, x - (q * 2 + 2) * k, y - (q * 1.3 + 2) * k, w, w); ctx.restore(); };
  X.losange = function(ctx, x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); };
  /* fond de zone, transparent, le même de jour et de nuit */
  X.zone = function(ctx, x, y, w, h, col, a, r){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, r || 0); ctx.fillStyle = X.rgba(X.nt(ctx, col), a); ctx.fill(); }); };
  X.trait = function(ctx, x0, y0, x1, y1){ X.raw(ctx, function(){ X.line(ctx, [[x0, y0], [x1, y1]], X.dk(ctx) ? "#8a97aa" : "#5f6b7a", 1.5); }); };
  /* p-valeur arrondie à deux chiffres significatifs au moins (trois décimales), jamais « 0,000 » ni « 1,000 » */
  X.pv = function(p){ return p < 0.0001 ? " < 0,0001" : p >= 0.9995 ? (p > 0.99995 ? " = 1" : " > 0,999") : " ≈ " + X.fx(p, p < 0.001 ? 4 : p < 0.1 ? 3 : 2); };
})(LX);

(function(){
var D = LX;
/* refonte vague 7 (29/12/2026) : 24 patients empilés sur leur dosage, et leurs 24 tubes rangés puis écartés comme le voudrait une loi normale (droite de Henry) ; le logarithme fait glisser les graduations, les niveaux se redressent */
var GR = 1859, M0 = Math.log(8), NB = 16;   /* graine de la démo, choisie parce que ses logarithmes s'alignent presque parfaitement (mieux que 99,8 % des tirages de 24) : la note le dit ; moyenne 9,9 et médiane 7,7 mg/L */
SFA.sim({
  id: "us-c04-log-qq", ch: "c04", tag: "Normalité",
  titre: "Reconnaître l'asymétrie : histogramme, droite de Henry, logarithme",
  resume: "24 dosages à queue droite : rangés comme une loi normale, leurs niveaux dessinent une courbe ; en logarithme, ils s'alignent.",
  but: "Chaque patient a un tube : la hauteur du liquide est son dosage. Rangés du plus faible au plus fort, puis écartés comme le voudrait une loi normale, les niveaux devraient suivre la droite de Henry. Passe en logarithme (bouton mg/L ou ln dans la scène) et tire un niveau à la souris ou au doigt pour créer une valeur extrême.",
  aRetenir: "Dans un diagramme quantile–quantile (droite de Henry), des points alignés sont compatibles avec une loi normale ; une courbure en « banane » indique une asymétrie. Le logarithme corrige une asymétrie à droite quand les valeurs sont positives.",
  piege: "Ces données sont simulées pour être log-normales : en pratique, aucun jeu de données n'est parfaitement normal ; on juge l'écart à l'œil, avec la taille de l'échantillon en tête. Pour des valeurs nulles, le logarithme n'est pas défini.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25.6;
    var sg = k.slider("Dispersion de ln(x) : σ", 0.1, 1, 0.05, 0.7, "", function(){ stop(); st.ov = {}; });
    var nb = k.seg("Nombre de patients", [[24, "24 (tubes)"], [240, "240 (points)"]], 24, function(){ stop(); tire(st.seed); });
    var lg = k.toggle("Passer au logarithme", false, function(){ stop(); });
    k.button("Nouveaux patients", function(){ stop(); tire(Math.floor(Math.random() * 4294967296)); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Moyenne", "Médiane", "Asymétrie (g₁)", "Moyenne − 2s"]), nt = D.note(k);
    var st = {seed: GR, z: [], ov: {}, a: [], rg: [], u: 0, q1: 1, q2: 1, dr: 1, mm: 1, cl: 1, hi: 40, lw: 1.9, T: 0, wake: 7, drag: -1}, ZT = {};
    function tire(seed){ var r = ST.rng(seed), n = nb.value, i; st.seed = seed; st.z = []; st.ov = {}; for (i = 0; i < n; i++){ st.z.push(ST.gauss(r)); st.a[i] = 1; } st.rg = rangs(); st.hi = cible(); st.lw = largeur(); }
    function x(i){ return st.ov[i] != null ? st.ov[i] : Math.exp(M0 + sg.value * st.z[i]); }
    function rangs(){ var n = st.z.length, o = [], i, r = []; for (i = 0; i < n; i++) o.push(i); o.sort(function(a, b){ return x(a) - x(b) || a - b; }); o.forEach(function(j, q){ r[j] = q; }); return r; }
    function zt(n){ if (!ZT[n]){ ZT[n] = []; for (var i = 0; i < n; i++) ZT[n].push(ST.invPhi((i + 0.5) / n)); } return ZT[n]; }
    /* haut de l'axe en mg/L, et demi-largeur de l'axe en ln, selon les données */
    function cible(){ var m = 0; st.z.forEach(function(z, i){ m = Math.max(m, x(i)); }); return [12, 20, 40, 60, 80, 120, 160, 200, 300, 400].filter(function(v){ return m <= v * 0.97; })[0] || 600; }
    function largeur(){ var m = 0; st.z.forEach(function(z, i){ m = Math.max(m, Math.abs(Math.log(x(i)) - M0)); }); return Math.max(1, 1.2 * m); }
    function stop(){ if (demo.on){ for (var i = 0; i < st.z.length; i++) st.a[i] = 1; st.rg = rangs(); } demo.stop(); st.q1 = st.q2 = st.dr = st.mm = st.cl = 1; }
    function start(){ sg.set(0.7); nb.set(24); lg.set(false); tire(GR); st.hi = 40; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i, e = function(a, b){ return D.ease(D.u(t, a, b)); }; for (i = 0; i < 24; i++) st.a[i] = D.u(t, 0.05 + i * 0.105, 0.5 + i * 0.105);
      st.mm = D.u(t, 3, 3.4); st.cl = D.u(t, 9.2, 10); st.q1 = e(5.8, 7.2); st.q2 = e(7.9, 9.1); st.dr = e(9.2, 10); st.u = e(14.8, 17.4); lg.set(t > 14.8); }
    var q0 = null; function cal(){ sg.set(0.7); nb.set(24); tire(GR); q0 = stats(0); q0.l = stats(1); }
    function stats(ln){ var d = [], i, n = st.z.length, m, s2 = 0, s3 = 0; for (i = 0; i < n; i++) d.push(ln ? Math.log(x(i)) : x(i)); m = ST.mean(d); d.forEach(function(v){ s2 += (v - m) * (v - m); s3 += Math.pow(v - m, 3); }); var o = ST.asc(d); return {m: m, md: ST.med(o), s: Math.sqrt(s2 / (n - 1)), g: s3 / n / Math.pow(s2 / n, 1.5)}; }
    function titre(t){ return D.titre(t, [[0, "24 dosages : une loi normale ?", ["un patient, un tube : la hauteur du liquide est son dosage", "un patient, un tube, un dosage"]],
        [3, [["Moyenne " + D.fx(q0.m, 1), D.RED], [" > ", D.INK], ["médiane " + D.fx(q0.md, 1), D.GREEN]], ["quelques dosages très hauts tirent la moyenne vers eux", "quelques dosages très hauts la tirent"]],
        [5.6, "On range les tubes", ["du dosage le plus faible au plus fort"]],
        [7.8, "Chacun à sa place « normale »", ["serrés au milieu, écartés aux deux bouts", "serrés au milieu, écartés aux bouts"]],
        [10.2, [["Courbés : pas une loi normale", D.RED]], ["au-dessus de la droite de Henry aux deux bouts, dessous au milieu", "ils s'écartent de la droite"]],
        [14.4, "On passe à ln(x)", ["les graduations glissent, les tubes restent les mêmes", "les graduations glissent"]],
        [17.8, [["Les niveaux s'alignent", D.GREEN]], ["ln(x) suit à peu près une loi normale : loi log-normale", "ln(x) : à peu près normal"]],
        [21.8, "Queue à droite ? Essaie ln(x)", ["moyenne et médiane de ln(x) se rejoignent : " + D.fx(q0.l.m, 2) + " et " + D.fx(q0.l.md, 2), "ln(x) : moyenne " + D.fx(q0.l.m, 2) + ", médiane " + D.fx(q0.l.md, 2)]]]); }
    /* ---- gestes : bouton d'échelle, niveau d'un tube ---- */
    function proche(p){ if (!G.tb || p.y < G.B2[1] || p.y > G.B2[3]) return -1; var b = -1, bd = 13; G.tb.forEach(function(q, i){ var d = st.z.length > 24 ? Math.hypot(q[0] - p.x, q[1] - p.y) : Math.abs(q[0] - p.x); if (d < bd){ bd = d; b = i; } }); return b; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.pill, p, 6), j = g ? -1 : proche(p);
      if (type === "move"){ c.cv.style.cursor = g ? "pointer" : j >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (g){ stop(); lg.set(p.x > (G.pill[0] + G.pill[2]) / 2); } else if (j >= 0){ stop(); st.drag = j; } }
      if (type === "drag" && st.drag >= 0){ var v = D.clamp((G.B2[3] - 43 - p.y) / G.hp, 0.004, 0.985); v = st.u > 0.5 ? Math.exp(M0 + (2 * v - 1) * st.lw) : v * st.hi; st.ov[st.drag] = Math.max(0.1, Math.round(v * 10) / 10); }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function pos(v){ var a = v / st.hi, b = (Math.log(v) - M0 + st.lw) / (2 * st.lw); return a + (b - a) * st.u; }
    function grad(mob){ var pas = st.hi <= 13 ? 2 : st.hi <= 20 ? 5 : st.hi <= 41 ? 10 : st.hi <= 81 ? 20 : st.hi <= 161 ? 40 : st.hi <= 301 ? 100 : 200, L = [], i, u = st.u, a = M0 - st.lw, b = M0 + st.lw, vu = {};
      for (i = 0; i <= st.hi + 0.01; i += pas) vu[i] = [1 - D.u(u, i ? 0.8 : 0, i ? 1 : 0.15), 0]; [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200].forEach(function(v){ var l = Math.log(v); if (l < a + 0.05 || l > b - 0.02 || mob && st.lw > 2.6 && (v === 0.5 || v === 5 || v === 50)) return; vu[v] = vu[v] || [0, 0]; vu[v][1] = D.u(u, 0.55, 0.95); });
      Object.keys(vu).forEach(function(v){ var al = Math.max(vu[v][0], vu[v][1]); if (vu[v].length && u > 0 && u < 1 && [10, 20, 50, 100, 200].indexOf(+v) >= 0 && vu[v][0] + vu[v][1] > 0 && +v % pas === 0 && Math.log(+v) < b - 0.02) al = 1; v = +v; if (al > 0) L.push([v, v > 0 ? pos(v) : u > 0 ? -1 : 0, al]); }); return L.filter(function(q){ return q[1] >= -0.001 && q[1] <= 1.001; }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n = st.z.length, i, j, h, ln = st.u > 0.5, s = stats(ln), pat = n === 24;
      var P = [], vu = 0; for (i = 0; i < n; i++){ P.push(pos(x(i))); if (st.a[i] >= 1) vu++; } var mp = ST.mean(P), sp = ST.sd(P), md = ST.med(ST.asc(P)), fg = "g_{1} ≈ " + D.fx(s.g, 2);
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Asymétrie " + fg, Math.abs(s.g) > 0.7 ? D.RED : D.GREEN]], [(ln ? "ln(x) : " : "") + "moyenne " + D.fx(s.m, ln ? 2 : 1) + ", médiane " + D.fx(s.md, ln ? 2 : 1) + (ln ? "" : " mg/L") + (Math.abs(s.g) > 0.7 ? " ; niveaux écartés de la droite" : " ; niveaux presque alignés"), "moyenne " + D.fx(s.m, ln ? 2 : 1) + ", médiane " + D.fx(s.md, ln ? 2 : 1) + (ln ? " (ln x)" : " mg/L")]);
      /* ---- les patients, empilés sur leur dosage ---- */
      var y0 = 90, hA = 240, L = mob ? 30 : 36, R = W - 30, base = y0 + hA - 50, haut = y0 + 72, wb = (R - L) / NB, X = function(p){ return L + p * (R - L); }; D.card(ctx, 10, y0, W - 20, hA);
      /* bouton d'échelle */
      var wp = 104, xp = W - 22 - wp, yp = y0 + 9; G.pill = [xp, yp, xp + wp, yp + 24];
      D.raw(ctx, function(){ D.rr(ctx, xp, yp, wp, 24, 12); ctx.fillStyle = dk ? "#22324c" : "#e6ecf4"; ctx.fill(); D.rr(ctx, xp + 2 + (wp / 2 - 1) * D.ease(st.u), yp + 2, wp / 2 - 3, 20, 10); ctx.fillStyle = dk ? "#2f6fbe" : D.BLUE; ctx.fill(); ["mg/L", "ln"].forEach(function(q, z){ var cv = D.ease(st.u); D.T(ctx, q, xp + wp * (z ? 0.75 : 0.25), yp + 12.5, {s: 13, w: 800, c: D.mix(dk ? "#b9c8de" : "#41526b", "#ffffff", 2 * (z ? cv : 1 - cv) - 0.6)}); }); });
      D.fit(ctx, [n + " patients, empilés sur leur dosage", n + " patients, par dosage", n + " patients"], 22, y0 + 21, W - 56 - wp, {s: 13.5, w: 800, a: "left"});
      var GT = grad(mob); GT.forEach(function(q){ ctx.save(); ctx.globalAlpha = q[2]; D.line(ctx, [[X(q[1]), base], [X(q[1]), base + 5]], D.MUT, 1.3); if (st.u < 0.5 || X(q[1]) < W - 64) D.T(ctx, D.nz(q[0], 1), X(q[1]), base + 16, {s: 12.5, w: 600, c: D.MUT}); ctx.restore(); });
      /* sous l'axe : l'unité, puis les valeurs de ln(x), pour lire « 2,07 » juste après le 2 */
      if (st.u < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * st.u; D.T(ctx, "dosage (mg/L)", (L + R) / 2, base + 35, {s: 12.8, w: 700, c: D.MUT}); ctx.restore(); }
      else { ctx.save(); ctx.globalAlpha = 2 * st.u - 1; var pl = st.lw < 1.25 ? 0.5 : 1, wn = D.T(ctx, "ln(x)", W - 20, base + 35, {s: 13.5, w: 800, c: D.VI, a: "right"}), v0 = Math.ceil((M0 - st.lw) / pl) * pl, xl; D.T(ctx, "mg/L", W - 20, base + 16, {s: 12.5, w: 700, c: D.MUT, a: "right"}); for (; v0 <= M0 + st.lw; v0 += pl){ xl = X((v0 - M0 + st.lw) / (2 * st.lw)); if (xl > 24 && xl < W - 34 - wn) D.T(ctx, v0 < 0 ? "−" + D.nz(-v0, 1) : D.nz(v0, 1), xl, base + 35, {s: 13.5, w: 800, c: D.VI}); } ctx.restore(); }
      /* piles dans les deux échelles : 16 classes égales, sur x ou sur ln(x) */
      function piles(f){ var h = [], q = [], z, m = 1; for (z = 0; z < NB; z++) h.push(0); for (z = 0; z < n; z++){ if (st.a[z] <= 0){ q.push(null); continue; } var b = D.clamp(Math.floor(f(x(z)) * NB), 0, NB - 1); q.push([b, h[b]]); m = Math.max(m, ++h[b]); } return {q: q, m: m}; }
      var A = piles(function(v){ return v / st.hi; }), B = piles(function(v){ return (Math.log(v) - M0 + st.lw) / (2 * st.lw); }), mx = Math.max(pat ? 5 : 1, D.lerp(A.m, B.m, st.u), st.cl > 0 ? n / NB / sp * 0.4 : 1), hb = Math.min(pat ? wb : 12, (base - haut) / mx), tri = rangs();
      var ord = []; for (i = 0; i < n; i++) if (st.a[i] > 0) ord.push(i);
      if (!pat) D.raw(ctx, function(){ ctx.fillStyle = D.shade(D.nt(ctx, D.BLUE), dk ? -0.12 : 0.18); ctx.beginPath(); ord.forEach(function(z){ var a = A.q[z], b = B.q[z]; ctx.rect(X((D.lerp(a[0], b[0], st.u)) / NB) + 1, base - (D.lerp(a[1], b[1], st.u) + 1) * hb, wb - 2, Math.max(0.7, hb - Math.min(0.8, hb * 0.3))); }); ctx.fill(); });
      else ord.forEach(function(z){ var a = A.q[z], b = B.q[z], e = D.u(st.a[z], 0, 0.8), yy = base - (D.lerp(a[1], b[1], st.u) + 1) * hb, ee = e * e, r = Math.min(hb, wb) * 0.27; D.pion(ctx, X((D.lerp(a[0], b[0], st.u) + 0.5) / NB), D.lerp(haut - 6, yy, ee) + hb - r * 2.55, r, tri[z] >= n - 3 && st.cl > 0.5 ? D.ORANGE : D.TONS[z % 4], D.u(e, 0, 0.25)); });
      D.trait(ctx, L - 6, base, R + 8, base);
      /* loi normale de même moyenne et de même écart-type */
      if (st.cl > 0 && sp > 0){ var C = []; for (i = 0; i <= 90; i++){ var pp = i / 90; C.push([X(pp), base - n / NB / sp * ST.phi((pp - mp) / sp) * hb]); } ctx.save(); ctx.globalAlpha = st.cl; ctx.beginPath(); ctx.rect(L - 2, y0 + 30, R - L + 4, base - y0 - 30); ctx.clip(); D.line(ctx, C, D.VI, 2.2, [6, 4]); ctx.restore(); }
      if (st.mm > 0){ var al = st.mm * Math.abs(2 * st.u - 1), xm = X(mp), xd = X(md), dr = xm >= xd, fm = ln ? D.fx(s.m, 2) : D.fx(s.m, 1), fd = ln ? D.fx(s.md, 2) : D.fx(s.md, 1);
        D.line(ctx, [[xm, base], [xm, y0 + (ln ? 55 : 42)]], D.RED, 2.4); D.line(ctx, [[xd, base], [xd, y0 + (ln ? 62 : 58)]], D.GREEN, 2.4); ctx.save(); ctx.globalAlpha = al;
        if (ln){ var tl = "moyenne de ln(x) : " + fm, wl0 = D.tw(ctx, tl, 14, 800) / 2; D.T(ctx, tl, D.clamp(xm, 18 + wl0, W - 18 - wl0), y0 + 47, {s: 14, w: 800, c: D.RED, halo: true}); } else etiq(["moyenne " + fm], xm, y0 + 42, dr ? 1 : -1, D.RED, Math.max(xm, xd)); etiq(["médiane " + fd, "méd. " + fd], xd, y0 + (ln ? 63 : 59), dr ? -1 : 1, D.GREEN, Math.max(xm, xd)); ctx.restore(); }
      /* étiquette à gauche du trait si elle y tient (au besoin abrégée), sinon à droite des deux traits */
      function etiq(Q, xx, y, sens, col, xmax){ var q = sens < 0 ? D.pick(ctx, Q, 14, 800, xx - 26) : Q[0], w = D.tw(ctx, q, 14, 800), x1 = sens > 0 ? xx + 7 : xx - 7 - w; if (x1 < 18){ q = Q[0]; x1 = xmax + 7; } w = D.tw(ctx, q, 14, 800); if (x1 + w > W - 18) x1 = Math.min(xm, xd) - 7 - w; D.T(ctx, q, D.clamp(x1, 18, W - 18 - w), y, {s: 14, w: 800, c: col, a: "left", halo: true}); }
      /* ---- les tubes : hauteur = dosage, place = quantile de la loi normale ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, L2 = 50, R2 = W - 24, T2 = yb + 36, B2 = 610 - 43, hp = B2 - T2, zm = pat ? 2.3 : 3.1, zz = zt(n), Yv = function(p){ return B2 - p * hp; }, XZ = function(z){ return L2 + 6 + (z + zm) / (2 * zm) * (R2 - L2 - 12); }; G.hp = hp; G.B2 = [L2, T2 - 6, R2, 610]; D.card(ctx, 10, yb, W - 20, hB);
      D.fit(ctx, [(pat ? "hauteur du liquide = dosage" : "un point par patient : son dosage") + (ln ? ", échelle ln" : " (mg/L)"), "hauteur = dosage" + (ln ? " (éch. ln)" : " (mg/L)"), ln ? "dosage (éch. ln)" : "dosage (mg/L)"], 22, yb + 18, W - 44 - (st.dr > 0 ? 140 : 0), {s: 13.5, w: 800, a: "left"});
      if (st.dr > 0){ ctx.save(); ctx.globalAlpha = st.dr; var wl = D.T(ctx, "droite de Henry", W - 22, yb + 18, {s: 13.5, w: 800, c: D.VI, a: "right"}); D.line(ctx, [[W - 28 - wl, yb + 18], [W - 44 - wl, yb + 18]], D.VI, 2.6); var yn = y0 + (mp < md ? 76 : 59) + 4 * st.u; D.fit(ctx, ["loi normale"], W - 22, yn, 90, {s: 13.5, w: 800, c: D.VI, a: "right"}); if (pat){ var gd = X(mp) + 12 > W - 26 - D.tw(ctx, "les 3 plus hauts", 13.5, 800); D.T(ctx, "les 3 plus hauts", gd ? 22 : W - 22, yn + 17, {s: 13.5, w: 800, c: D.OTX, a: gd ? "left" : "right"}); } ctx.restore(); }
      GT.forEach(function(q){ ctx.save(); ctx.globalAlpha = q[2]; D.raw(ctx, function(){ D.line(ctx, [[L2, Yv(q[1])], [R2, Yv(q[1])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, D.nz(q[0], 1), L2 - 8, Yv(q[1]), {s: 12.5, w: 600, c: D.MUT, a: "right"}); ctx.restore(); });
      function rk(f){ var a = Math.floor(f), b = Math.min(n - 1, a + 1); return zz[a] + (zz[b] - zz[a]) * (f - a); }
      G.tb = []; var pas = (R2 - L2) / n, tw = pat ? Math.min(10, (XZ(zz[12]) - XZ(zz[11])) * 0.84) : 0;
      if (pat) D.raw(ctx, function(){ D.rr(ctx, L2 - 4, B2 - 1, R2 - L2 + 8, 7, 3); ctx.fillStyle = dk ? "#2d3f5e" : "#c5d0de"; ctx.fill(); });
      for (i = 0; i < n; i++){ var f = st.rg[i], xe = L2 + (i + 0.5) * pas, xt = D.lerp(D.lerp(xe, L2 + (f + 0.5) * pas, st.q1), XZ(rk(f)), st.q2), a = st.a[i], yl = Yv(P[i] * D.ease(D.u(a, 0.4, 1))); G.tb.push([xt, Yv(D.clamp(P[i], 0, 1))]); if (a <= 0) continue; if (pat) tube(ctx, xt, tw, T2 - 4, B2, yl, tri[i] >= n - 3 && st.cl > 0.5 ? D.ORANGE : D.BLUE, D.u(a, 0, 0.3), i === st.drag); }
      /* droite de Henry : moyenne + écart-type × z */
      if (st.dr > 0){ var za = -zm, ze = D.lerp(-zm, zm, st.dr); ctx.save(); ctx.beginPath(); ctx.rect(L2, T2 - 8, R2 - L2, hp + 8); ctx.clip(); D.line(ctx, [[XZ(za), Yv(mp + sp * za)], [XZ(ze), Yv(mp + sp * ze)]], D.VI, 2.6); ctx.restore(); }
      for (i = 0; i < n; i++) if (st.a[i] >= 1 && (st.dr > 0 || !pat)){ var co = tri[i] >= n - 3 ? D.ORANGE : D.BLUE; if (pat) D.dot(ctx, G.tb[i][0], G.tb[i][1], co, 3.4 * D.u(st.dr, 0, 0.3)); else D.disc(ctx, G.tb[i][0], G.tb[i][1], 2.8, D.rgba(D.BLUE, 0.75)); }
      if (st.drag >= 0){ var q3 = G.tb[st.drag], tv = D.nz(x(st.drag), 1) + " mg/L", w3 = D.tagW(ctx, tv, 13.5); D.tag(ctx, tv, D.clamp(q3[0], L2 + w3 / 2, R2 - w3 / 2 + 6), Math.max(T2 + 6, q3[1] - 20), {s: 13.5, c: D.OTX}); }
      else if (!on && pat){ for (j = i = 0; i < n; i++) if (tri[i] === n - 1) j = i; D.appel(ctx, G.tb[j][0], G.tb[j][1], 6, D.ORANGE, st.T); }
      D.trait(ctx, L2, B2, R2, B2);
      if (st.q2 > 0){ ctx.save(); ctx.globalAlpha = D.u(st.q2, 0.4, 1); for (i = -3; i <= 3; i++) if (Math.abs(i) < zm) D.T(ctx, i < 0 ? "−" + -i : String(i), XZ(i), B2 + 15, {s: 12.5, w: 600, c: D.MUT}); ctx.restore(); }
      D.fit(ctx, st.q2 > 0.6 ? ["place = quantile z de la loi normale", "place = quantile z (loi normale)"] : st.q1 > 0.5 ? ["rangés du plus faible au plus fort"] : ["dans l'ordre d'arrivée"], (L2 + R2) / 2, B2 + (st.q2 > 0.6 ? 31 : 18), W - 90, {s: 12.5, w: 700, c: D.MUT});
      V.end();
      var v1 = !on || t >= 3, v2 = !on || t >= 10.2; ro.set(0, !v1 ? "—" : ln ? "ln : " + D.fx(s.m, 2) : D.fx(s.m, 1) + " mg/L"); ro.set(1, !v1 ? "—" : ln ? "ln : " + D.fx(s.md, 2) : D.fx(s.md, 1) + " mg/L"); ro.set(2, v2 ? D.fx(s.g, 2) : "—"); ro.set(3, !v2 ? "—" : ln ? "ln : " + D.fx(s.m - 2 * s.s, 2) : D.fx(s.m - 2 * s.s, 1) + " mg/L");
      var m2 = s.m - 2 * s.s; if (on) nt("Données fictives. Dans la démo, le tirage est toujours le même, choisi parce que ses logarithmes s'alignent presque parfaitement. Avec 24 patients au hasard, l'alignement est presque toujours moins net : clique « Nouveaux patients » pour le voir. Violet : la loi normale de même moyenne et de même écart-type (cloche en haut, droite en bas).");
      else if (ln) nt("Lectures en ln(mg/L). On revient en mg/L par l'exponentielle : exp(" + D.fx(s.m, 3) + ") ≈ " + D.fx(Math.exp(s.m), 1) + " mg/L, la moyenne géométrique. " + (Math.abs(s.g) > 0.7 ? (pat && !Object.keys(st.ov).length ? "Il reste une asymétrie : avec 24 patients, le hasard peut suffire." : "Il reste une asymétrie : le logarithme ne corrige pas tout, surtout une valeur isolée.") : "Niveaux à peu près alignés : ln(x) est compatible avec une loi normale.") + " Données fictives.", Math.abs(s.g) > 0.7 ? "warn" : "ok");
      else nt(s.g > 0.7 ? "Asymétrie à droite : la moyenne est au-dessus de la médiane et les niveaux s'écartent de la droite. " + (m2 < 0 ? "Autre signal : moyenne − 2s ≈ " + D.fx(m2, 1) + " mg/L, un dosage négatif, impossible. " : "") + "Essaie le logarithme. Données fictives." : s.g < -0.7 ? "Asymétrie à gauche : le logarithme ne la corrigerait pas, il l'accentuerait. Données fictives." : "Asymétrie faible : niveaux proches de la droite. Moyenne et écart-type sont alors un résumé raisonnable. Données fictives.", Math.abs(s.g) > 0.7 ? "warn" : "ok");
    }
    /* tube à essai : verre, liquide, ménisque */
    function tube(ctx, x, w, haut, bas, niv, col, al, sel){ var dk = D.dk(ctx), cn = D.nt(ctx, col), r = w / 2; niv = Math.min(bas - 1, niv); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){
        function corps(y){ ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r, bas - r); ctx.arc(x, bas - r, r, Math.PI, 0, true); ctx.lineTo(x + r, y); ctx.closePath(); }
        corps(haut); ctx.fillStyle = dk ? "rgba(160,190,235,.07)" : "rgba(214,226,240,.42)"; ctx.fill();
        ctx.save(); corps(haut); ctx.clip(); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, [[0, D.shade(cn, dk ? -0.15 : 0.12)], [0.35, D.shade(cn, 0.42)], [1, D.shade(cn, -0.12)]]); ctx.fillRect(x - r, niv, w, bas - niv); ctx.restore();
        corps(haut); ctx.strokeStyle = sel ? cn : dk ? "rgba(170,195,235,.32)" : "rgba(95,115,145,.38)"; ctx.lineWidth = sel ? 1.8 : 1; ctx.stroke(); }); ctx.restore(); }
    cal(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i, r, g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.u = D.clamp(st.u + (lg.value ? 1 : -1) * dt / 1.1, 0, 1); r = rangs(); for (i = 0; i < r.length; i++){ g = r[i] - st.rg[i]; st.rg[i] = Math.abs(g) < 0.01 ? r[i] : st.rg[i] + g * Math.min(1, dt * 10); }
        if (st.drag < 0){ g = cible() - st.hi; st.hi = Math.abs(g) < 0.05 ? st.hi + g : st.hi + g * Math.min(1, dt * 5); g = largeur() - st.lw; st.lw = Math.abs(g) < 0.002 ? st.lw + g : st.lw + g * Math.min(1, dt * 5); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
