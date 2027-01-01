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
(function(){
/* Outils statistiques locaux (aucune dépendance externe) */
var ST = (function(){
  var T = {};
  T.rng = function(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  T.randn = function(r){ var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  T.erf = function(x){ var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  T.lgam = function(x){ var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  /* loi normale : cdf précise (fraction continue / série de Cody simplifiée via erfc de haute précision) */
  T.erfc = function(x){ var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
  T.ncdf = function(x){ return 0.5 * T.erfc(-x / Math.SQRT2); };
  T.npdf = function(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); };
  T.nppf = function(p){ var lo = -10, hi = 10; for (var i = 0; i < 80; i++){ var m = (lo + hi) / 2; if (T.ncdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  function betacf(a, b, x){ var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; var h = d;
    for (var m = 1; m <= 300; m++){ var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; }
  T.betai = function(a, b, x){ if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(T.lgam(a + b) - T.lgam(a) - T.lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  T.tcdf = function(t, df){ var x = df / (df + t * t), p = 0.5 * T.betai(df / 2, 0.5, x); return t > 0 ? 1 - p : p; };
  T.tpdf = function(t, df){ return Math.exp(T.lgam((df + 1) / 2) - T.lgam(df / 2)) / Math.sqrt(df * Math.PI) * Math.pow(1 + t * t / df, -(df + 1) / 2); };
  T.tppf = function(p, df){ var lo = -200, hi = 200; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.gammp = function(a, x){ if (x <= 0) return 0; if (x < a + 1){ var ap = a, sum = 1 / a, del = sum; for (var n = 0; n < 500; n++){ ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return sum * Math.exp(-x + a * Math.log(x) - T.lgam(a)); }
    var b = x + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d; for (var i = 1; i < 500; i++){ var an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30; c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; var dl = d * c; h *= dl; if (Math.abs(dl - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - T.lgam(a)) * h; };
  T.chi2cdf = function(x, k){ return T.gammp(k / 2, x / 2); };
  T.chi2pdf = function(x, k){ if (x <= 0) return 0; return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - T.lgam(k / 2)); };
  T.chi2ppf = function(p, k){ var lo = 0, hi = 500; for (var i = 0; i < 100; i++){ var m = (lo + hi) / 2; if (T.chi2cdf(m, k) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  T.fcdf = function(f, d1, d2){ if (f <= 0) return 0; return T.betai(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); };
  T.fpdf = function(f, d1, d2){ if (f <= 0) return 0; return Math.exp(T.lgam((d1 + d2) / 2) - T.lgam(d1 / 2) - T.lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(f) - ((d1 + d2) / 2) * Math.log(1 + d1 * f / d2)); };
  T.mean = function(a){ var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; };
  T.sd = function(a){ var m = T.mean(a), s = 0; for (var i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m); return Math.sqrt(s / (a.length - 1)); };
  T.lfact = function(n){ return T.lgam(n + 1); };
  T.pval = function(p){ return p < 0.0001 ? "&lt; 0,0001" : S_fmt(p, 4); };
  function S_fmt(x, d){ return SFA.fmt(x, d); }
  /* remplissage sous une courbe entre xa et xb */
  T.fill = function(c, ax, f, xa, xb, color){ var ctx = c.ctx, n = 120; ctx.save(); ctx.beginPath(); ctx.moveTo(ax.X(xa), ax.Y(0));
    for (var i = 0; i <= n; i++){ var x = xa + (xb - xa) * i / n; ctx.lineTo(ax.X(x), ax.Y(f(x))); } ctx.lineTo(ax.X(xb), ax.Y(0)); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.restore(); };
  return T;
})();


var UI = SFA.st;
var P = SFA.draw.palette;

SFA.sim({
  id:"us-c06-ic-100-echantillons", ch:"c06", tag:"Classique · P1",
  titre:"100 intervalles de confiance côte à côte",
  resume:"Cent études sur la même population : combien d'intervalles contiennent la vraie moyenne ?",
  but:"Population de pressions systoliques (μ = 120 mmHg, σ = 15 mmHg). Lance 100 études (elles s'affichent une à une), compte les intervalles qui contiennent μ, puis cumule 1 000 tirages de plus.",
  aRetenir:"Le niveau de confiance est la proportion d'intervalles qui contiendraient μ si on répétait l'étude : environ 95 % pour un niveau de 95 %. Une fois calculé, un intervalle contient μ ou ne le contient pas.",
  piege:"Avec σ remplacé par s et la loi normale (z) au lieu de Student, les petits échantillons donnent moins de 95 % de réussite : l'intervalle est trop étroit.",
  build:function(k,S){
    var MU=120, SIG=15, c=UI.canvas(k,420,.95,520), shown=100, accu=0;
    var n=k.slider("Taille n de chaque étude",3,100,1,10,"",function(){ shown=100; });
    var lev=k.seg("Niveau de confiance",[[0.90,"90 %"],[0.95,"95 %"],[0.99,"99 %"]],0.95,function(){ shown=100; });
    var meth=k.seg("Calcul de l'intervalle",[["z","z, σ connu"],["zs","z avec s estimé (erreur)"],["t","t de Student, s estimé"]],"t",function(){ shown=100; });
    var seed=7, cum={key:"",hit:0,tot:0};
    var ro=k.readouts(["Contiennent la vraie moyenne","Cumul des tirages","Largeur moyenne"]);
    var nt=k.note("","");
    function key(){ return n.value+"|"+lev.value+"|"+meth.value; }
    function crit(){ var p=(1+lev.value)/2; return meth.value==="t" ? ST.tppf(p,n.value-1) : ST.nppf(p); }
    function one(r,cr){ var nn=n.value, x=[],i; for(i=0;i<nn;i++) x.push(MU+SIG*ST.randn(r)); var m=ST.mean(x), s=meth.value==="z"?SIG:ST.sd(x), h=cr*s/Math.sqrt(nn); return {lo:m-h,hi:m+h,m:m}; }
    var ani=k.loop(function(dt){ accu+=dt*40; var m=Math.floor(accu); accu-=m; shown=Math.min(100,shown+m); if(shown>=100) ani.pause(); k.redraw(); });
    k.button("Nouveau tirage de 100 études",function(){ seed++; shown=0; accu=0; ani.play(); },true);
    k.button("1 000 tirages de plus (cumul)",function(){ var r=ST.rng(seed*977+13), cr=crit(), i, st; if(cum.key!==key()){cum={key:key(),hit:0,tot:0};}
      for(i=0;i<1000;i++){ st=one(r,cr); cum.tot++; if(st.lo<=MU&&MU<=st.hi) cum.hit++; } seed++; });
    k.draw(function(){
      c.clear(); if(cum.key!==key()) cum={key:key(),hit:0,tot:0};
      var r=ST.rng(seed*7919+n.value), cr=crit(), nn=n.value, half=3.4*SIG/Math.sqrt(nn);
      var ax=S.draw.axes(c,{x0:MU-half,x1:MU+half,y0:0,y1:101,xl:"Moyenne (mmHg)",grid:false,stepY:1000,t:34,b:40});
      var ctx=c.ctx, ok=0, wsum=0, i, st, y, col;
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L,ax.T,ax.R-ax.L,ax.B-ax.T); ctx.clip();
      S.draw.line(c,ax.X(MU),ax.T,ax.X(MU),ax.B,P.ink,1.5,[5,4]);
      for(i=0;i<100;i++){ st=one(r,cr); var hit=st.lo<=MU&&MU<=st.hi; wsum+=st.hi-st.lo; if(i>=shown) continue; ok+=hit?1:0;
        y=ax.Y(100-i); col=hit?P.green:P.red; S.draw.line(c,ax.X(st.lo),y,ax.X(st.hi),y,S.draw.tint(col,hit?.8:1),hit?1.7:3); S.draw.dot(c,ax.X(st.m),y,1.8,col); }
      ctx.restore();
      S.draw.label(c,"μ = 120",ax.X(MU)+6,ax.T-12,{align:"left",size:12,color:P.ink});
      var tally=Math.min(shown,100);
      S.draw.label(c,ok+" / "+tally+" contiennent μ",ax.L+4,ax.T-12,{color:ok>=tally*0.9?P.green:P.red,align:"left",size:12.5});
      S.draw.legend(c,[[P.green,"contient μ"],[P.red,"ne contient pas μ"]],ax.R-4,ax.T-30,{align:"right",box:false});
      ro.set(0,ok+" / "+tally); ro.set(1,cum.tot?S.fmt(100*cum.hit/cum.tot,1)+" % ("+cum.tot+" études)":"—"); ro.set(2,S.fmt(wsum/100,1)+" mmHg");
      if(meth.value==="zs"&&nn<30) nt.set("z (1,96) avec s estimé et un petit n : l'intervalle est trop étroit, la réussite à long terme est inférieure au niveau choisi. Cumule des tirages pour le voir.","warn");
      else if(meth.value==="zs") nt.set("z avec s estimé : pour n ≥ 30, la perte est faible (t ≈ z), mais Student reste la méthode correcte.","ok");
      else if(meth.value==="t") nt.set("Avec Student, la fréquence de réussite à long terme est égale au niveau choisi, même pour un petit n.","ok");
      else nt.set("σ connu : loi normale exacte, la fréquence de réussite tend vers le niveau choisi.","ok");
    });
  }
});

SFA.sim({
  id:"us-c06-ic-largeur", ch:"c06", tag:"Classique",
  titre:"Largeur d'un intervalle : n, niveau et dispersion",
  resume:"Marge = t × s / √n : ce qui l'élargit, ce qui la resserre, et le coût d'une précision double.",
  but:"Une pression moyenne observée de 120 mmHg sur n patients (les points). Modifie n (aussi en glissant le point rouge de la courbe), le niveau et l'écart-type s : l'intervalle s'élargit ou se resserre.",
  aRetenir:"Marge = t<sub>1−α/2 ; n−1</sub> · s/√n. Pour diviser la marge par 2, il faut multiplier n par 4. Un niveau plus élevé ou une dispersion plus grande élargit l'intervalle.",
  piege:"Un intervalle étroit ne prouve pas que l'échantillon est bien choisi : l'IC ne corrige aucun biais de sélection.",
  build:function(k,S){
    var a=UI.canvas(k,200,.42,250), c=UI.canvas(k,250,.58,330);
    var n=k.slider("Taille n",5,400,1,25,"");
    var s=k.slider("Écart-type s",5,40,1,15,"mmHg");
    var lev=k.seg("Niveau",[[0.90,"90 %"],[0.95,"95 %"],[0.99,"99 %"]],0.95);
    var ro=k.readouts(["Quantile t","Marge d'erreur","Intervalle","n pour diviser la marge par 2"]);
    function marge(nn,l,ss){ return ST.tppf((1+l)/2,nn-1)*ss/Math.sqrt(nn); }
    var lay={};
    UI.drag(c,function(){ return lay.ax?[{id:"n",x:lay.ax.X(n.value),y:lay.ax.Y(marge(n.value,lev.value,s.value)),r:16}]:[]; },function(id,q){ n.set(UI.clamp(Math.round(lay.ax.ix(q.x)),5,400)); k.redraw(); });
    k.draw(function(){
      var m=marge(n.value,lev.value,s.value), x0=60, x1=180, N=n.value;
      a.clear(); var L=24,R=a.W-24, y=a.H-46, X=function(v){ return L+(v-x0)/(x1-x0)*(R-L); };
      UI.haxis(a,x0,x1,L,24,y,20,"pression systolique (mmHg)");
      var cnt=Math.min(N,200);
      for(var i=0;i<cnt;i++){ var z=UI.invPhi((i+0.5)/cnt), v=120+s.value*z, row=i%4; if(v>x0&&v<x1) S.draw.dot(a,X(v),y-10-row*7,cnt>100?2:2.8,S.draw.tint(P.mat,.55)); }
      [0.90,0.95,0.99].forEach(function(l,j){ var mj=marge(N,l,s.value), act=l===lev.value; S.draw.line(a,X(120-mj),44+j*12,X(120+mj),44+j*12,act?P.red:S.draw.tint(P.grey,.55),act?6:3); if(act){ S.draw.line(a,X(120-mj),38+j*12,X(120-mj),50+j*12,P.red,2.5); S.draw.line(a,X(120+mj),38+j*12,X(120+mj),50+j*12,P.red,2.5);} });
      S.draw.line(a,X(120),22,X(120),y,S.draw.tint(P.ink,.4),1.2,[4,4]); S.draw.label(a,"x̄ = 120",X(120)+6,12,{color:P.ink,align:"left",size:11.5});
      S.draw.label(a,"± "+S.fmt(m,1),X(120+m)+8,44+[0.90,0.95,0.99].indexOf(lev.value)*12,{color:P.red,align:"left",size:12});
      S.draw.legend(a,[[P.mat,"patients (étalement s)"],[P.red,"IC du niveau choisi"],[P.grey,"autres niveaux"]],a.W-8,6,{align:"right",box:false});
      c.clear(); var ymax=Math.max(10,marge(5,lev.value,s.value)*1.05);
      var ax=S.draw.axes(c,{x0:0,x1:400,y0:0,y1:ymax,xl:"effectif n",yl:"marge (mmHg)",stepX:50,t:24}); lay.ax=ax;
      [0.90,0.95,0.99].forEach(function(l){ S.draw.fn(c,ax,function(x){ return marge(Math.max(5,x),l,s.value); },l===lev.value?P.mat:"#c8d0dc",l===lev.value?3:1.6); });
      S.draw.line(c,ax.X(N),ax.Y(m),ax.X(N),ax.Y(0),S.draw.tint(P.red,.5),1.2,[3,3]); S.draw.line(c,ax.X(N),ax.Y(m),ax.X(0),ax.Y(m),S.draw.tint(P.red,.5),1.2,[3,3]);
      if(4*N<=400){ S.draw.dot(c,ax.X(4*N),ax.Y(marge(4*N,lev.value,s.value)),5.5,P.amber); S.draw.label(c,"4n : marge ÷ 2",ax.X(4*N),ax.Y(marge(4*N,lev.value,s.value))-15,{color:P.amber,size:11}); }
      S.draw.dot(c,ax.X(N),ax.Y(m),7.5,P.red);
      S.draw.label(c,"99 %",ax.X(385),ax.Y(marge(385,0.99,s.value))-12,{color:"#6b7685",size:10.5,align:"right"}); S.draw.label(c,"90 %",ax.X(385),ax.Y(marge(385,0.90,s.value))+12,{color:"#6b7685",size:10.5,align:"right"});
      UI.hint(c,"glisse le point rouge",c.W-90,ax.T+8,P.red);
      ro.set(0,S.fmt(ST.tppf((1+lev.value)/2,n.value-1),3)); ro.set(1,"± "+S.fmt(m,2)+" mmHg");
      ro.set(2,"["+S.fmt(120-m,1)+" ; "+S.fmt(120+m,1)+"]"); var n2=n.value; while(n2<100000&&marge(n2,lev.value,s.value)>m/2) n2++; ro.set(3,n2+" (≈ 4n = "+(4*n.value)+")");
    });
  }
});

SFA.sim({
  id:"us-c06-ic-proportion-sondage", ch:"c06", tag:"Classique · marge d'erreur",
  titre:"Une proportion : marge d'erreur et taille d'enquête",
  resume:"Intervalle d'une proportion (Wald et Wilson) et taille d'échantillon pour une marge voulue.",
  but:"Dans un échantillon de n personnes, une proportion p̂ présente le caractère (par exemple une allergie). Glisse p̂ (point rouge du haut), observe les intervalles de Wald et de Wilson et la taille nécessaire pour la marge visée (ligne rouge du bas, déplaçable).",
  aRetenir:"Marge de Wald : z·√(p̂(1−p̂)/n), maximale pour p̂ = 0,5. Taille requise pour une marge m : n = z²·p(1−p)/m² ; avec p = 0,5 on est sûr d'être large.",
  piege:"L'intervalle de Wald est peu fiable quand n·p̂ ou n·(1−p̂) est inférieur à 10 : il peut sortir de [0 ; 1]. L'intervalle de Wilson reste cohérent.",
  build:function(k,S){
    var a=UI.canvas(k,190,.4,230), c=UI.canvas(k,260,.56,340);
    var p=k.slider("Proportion observée p̂",0.01,0.99,0.01,0.35,"");
    var n=k.slider("Taille n",10,3000,10,400,"");
    var lev=k.seg("Niveau",[[0.90,"90 %"],[0.95,"95 %"],[0.99,"99 %"]],0.95);
    var mm=k.slider("Marge visée",1,10,0.5,3,"points de %");
    var ro=k.readouts(["Wald","Wilson","Marge de Wald","n requis (avec la proportion observée)","n requis (cas le plus défavorable)"]);
    var nt=k.note("","");
    function wald(pp,nn,z){ var h=z*Math.sqrt(pp*(1-pp)/nn); return [pp-h,pp+h]; }
    function wilson(pp,nn,z){ var d=1+z*z/nn, ce=(pp+z*z/(2*nn))/d, h=z*Math.sqrt(pp*(1-pp)/nn+z*z/(4*nn*nn))/d; return [ce-h,ce+h]; }
    function pc(v){ return S.fmt(100*v,1)+" %"; }
    var la={}, lc={};
    UI.drag(a,function(){ return la.X?[{id:"p",x:la.X(p.value),y:49,r:16}]:[]; },function(id,q){ p.set(UI.clamp(Math.round((q.x-la.L)/(la.R-la.L)*100)/100,0.01,0.99)); k.redraw(); });
    UI.drag(c,function(){ if(!lc.ax) return []; var z=ST.nppf((1+lev.value)/2); return [{id:"n",x:lc.ax.X(n.value),y:lc.ax.Y(100*z*Math.sqrt(p.value*(1-p.value)/n.value)),r:16},{id:"m",x:lc.ax.X(2700),y:lc.ax.Y(mm.value),r:14,dist:function(q){ return Math.abs(q.y-lc.ax.Y(mm.value)); }}]; },
      function(id,q){ if(id==="n") n.set(UI.clamp(Math.round(lc.ax.ix(q.x)/10)*10,10,3000)); else mm.set(UI.clamp(Math.round(lc.ax.iy(q.y)*2)/2,1,10)); k.redraw(); });
    k.draw(function(){
      var z=ST.nppf((1+lev.value)/2), w=wald(p.value,n.value,z), wi=wilson(p.value,n.value,z);
      a.clear(); var L=50,R=a.W-20, y=a.H-44; la.L=L; la.R=R; la.X=function(v){ return L+v*(R-L); };
      UI.haxis(a,0,1,L,20,y,0.2,"");
      var lo=Math.max(0,w[0]),hi=Math.min(1,w[1]), out=w[0]<0||w[1]>1;
      S.draw.line(a,la.X(lo),30,la.X(hi),30,P.violet,7); S.draw.label(a,"Wald",L-6,30,{color:P.violet,align:"right",size:11.5});
      S.draw.line(a,la.X(wi[0]),68,la.X(wi[1]),68,P.teal,7); S.draw.label(a,"Wilson",L-6,68,{color:P.teal,align:"right",size:11.5});
      if(out){ S.draw.label(a,"Wald sort de [0 ; 1]",la.X(w[0]<0?0.02:0.98),12,{color:P.red,size:11,align:w[0]<0?"left":"right"}); }
      S.draw.line(a,la.X(p.value),20,la.X(p.value),y,S.draw.tint(P.red,.4),1.2,[3,3]);
      S.draw.dot(a,la.X(p.value),49,8,P.red); S.draw.label(a,"p̂ = "+S.fmt(p.value*100,0)+" %",la.X(p.value)+(p.value>0.8?-14:14),49,{color:P.red,align:p.value>0.8?"right":"left",size:12});
      S.draw.label(a,pc(w[0])+" ; "+pc(w[1]),la.X((lo+hi)/2),30-0,{color:P.violet,size:10.5,fill:"rgba(255,255,255,.9)",base:"bottom"});
      S.draw.label(a,pc(wi[0])+" ; "+pc(wi[1]),la.X((wi[0]+wi[1])/2),86,{color:P.teal,size:10.5});
      UI.hint(a,"glisse p̂",la.X(p.value),y-14,P.red);
      c.clear(); var m0=z*Math.sqrt(0.25/20); var ax=S.draw.axes(c,{x0:0,x1:3000,y0:0,y1:Math.min(0.25,m0*1.05)*100,xl:"effectif n",yl:"marge (points de %)",stepX:500,t:24}); lc.ax=ax;
      S.draw.fn(c,ax,function(x){ return 100*z*Math.sqrt(0.25/Math.max(x,20)); },P.violet,2.8);
      S.draw.fn(c,ax,function(x){ return 100*z*Math.sqrt(p.value*(1-p.value)/Math.max(x,20)); },P.teal,2.4,[6,4]);
      S.draw.line(c,ax.L,ax.Y(mm.value),ax.R,ax.Y(mm.value),P.red,1.8,[5,4]); S.draw.dot(c,ax.X(2700),ax.Y(mm.value),6.5,P.red);
      S.draw.label(c,"marge visée "+S.fmt(mm.value,1),ax.X(2700)-10,ax.Y(mm.value)-14,{color:P.red,align:"right",size:11});
      S.draw.dot(c,ax.X(n.value),ax.Y(100*z*Math.sqrt(p.value*(1-p.value)/n.value)),7.5,P.teal);
      S.draw.legend(c,[[P.violet,"p = 0,5 (cas le plus défavorable)"],[P.teal,"p = p̂ observé",1]],ax.R-6,ax.T+4,{align:"right"});
      ro.set(0,"["+pc(w[0])+" ; "+pc(w[1])+"]"); ro.set(1,"["+pc(wi[0])+" ; "+pc(wi[1])+"]"); ro.set(2,"± "+S.fmt(100*z*Math.sqrt(p.value*(1-p.value)/n.value),2)+" pts");
      var mr=mm.value/100; ro.set(3,Math.ceil(z*z*p.value*(1-p.value)/(mr*mr))); ro.set(4,Math.ceil(z*z*0.25/(mr*mr)));
      if(n.value*Math.min(p.value,1-p.value)<10) nt.set("n·min(p̂ ; 1−p̂) &lt; 10 : l'intervalle de Wald n'est pas fiable"+(out?" (il dépasse [0 ; 1])":"")+". Préfère Wilson.","warn");
      else nt.set("Conditions d'approximation normale respectées (n·p̂ et n·(1−p̂) ≥ 10). Les deux intervalles sont proches.","ok");
    });
  }
});

/* <v8 us-c06-student-contre-normale> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : la même coupe ± 1,96 laisse plus d'aire dehors avec Student ; on écarte les bornes jusqu'à retrouver 5 % : c'est t ; une loupe suit la queue, les deux intervalles sont alignés sous l'axe */
var TQ = {}, NMX = 101, r2 = function(v){ return D.fx(v, 2); };
function tq(p, v){ var q = p + "|" + Math.round(v * 1e4); return TQ[q] || (TQ[q] = ST.tppf(p, v)); }
SFA.sim({
  id: "us-c06-student-contre-normale", ch: "c06", tag: "Classique",
  titre: "Student contre normale : l'effet des petits effectifs",
  resume: "Six patients : si tu gardes 1,96, l'intervalle rate μ 10,7 % du temps au lieu de 5 %. Écarte les bornes jusqu'à t = 2,57.",
  but: "Glisse la borne bleue : l'aire rouge est ce qui reste dehors. Pour la ramener à 5 %, il faut reculer jusqu'à t, plus loin que z. Glisse la petite loupe sur la queue : c'est là que Student diffère de la normale. Puis change ν = n − 1.",
  aRetenir: "ν = n − 1 pour une moyenne. t<sub>0,975</sub> = 12,71 pour ν = 1, 2,26 pour ν = 9, 2,04 pour ν = 30, tend vers 1,96. Pour n ≥ 30, la différence entre t et z est faible, mais elle existe.",
  piege: "Utiliser z (1,96) avec s estimé sur un petit échantillon sous-estime la marge d'erreur.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 26.5;
    var df = k.slider("Degrés de liberté ν", 1, 100, 1, 5, "", function(){ stop(); st.libre = 0; }), lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(){ stop(); st.libre = 0; });
    k.button("Bornes à ± z", function(){ stop(); st.libre = 1; st.cut = ST.nppf((1 + lev.value) / 2); }, true); k.button("Bornes à ± t", function(){ stop(); st.libre = 0; });
    var demo = D.demo(k, start), ro = k.readouts(["t critique", "z critique", "t / z", "Largeur supplémentaire"]), nt = D.note(k);
    var st = {nu: 5, cut: 2.57, hx: 6, mix: 1, dz: 1, lp: 1, xs: 3.4, libre: 0, T: 0, wake: 7, drag: "", zn: 1, r1: 1, r2: 1};
    function vals(){ var p = (1 + lev.value) / 2, v = df.value, o = {p: p, v: v, n: v + 1, z: ST.nppf(p)}; o.t = tq(p, v); o.a = 100 * (1 - lev.value); o.err = 200 * (1 - ST.tcdf(o.z, v)); o.pl = 100 * (o.t / o.z - 1); return o; }
    function hx(t){ return D.clamp(1.13 * t, 6, 15); }
    function stop(){ demo.stop(); st.mix = st.dz = st.lp = st.zn = st.r1 = st.r2 = 1; }
    function start(){ lev.set(0.95); st.libre = 0; st.xs = 3.4; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function nut(t){ if (t < 14.6) return 5; if (t < 19.2) return D.lerp(5, 1, D.u(t, 14.6, 16)); return Math.exp(D.lerp(0, Math.log(30), D.u(t, 19.2, 22))); }
    function drive(t){ var v = nut(t), z = ST.nppf(0.975); st.nu = v; df.set(Math.round(v)); st.dz = D.ease(D.u(t, 0.1, 1.5)); st.zn = D.u(t, 1.6, 2.2); st.mix = D.ease(D.u(t, 4.1, 5.4)); st.lp = D.ease(D.u(t, 4.9, 5.5)); st.r1 = D.u(t, 6.7, 7.1); st.r2 = D.u(t, 11.2, 11.6);
      var tt = tq(0.975, v); st.cut = t < 14.6 ? D.lerp(z, tt, D.ease(D.u(t, 9.3, 11.1))) : tt; st.hx = hx(tt); }
    function titre(t, o){ return D.titre(t, [[0, "6 patients : 1,96 suffit ?", ["intervalle à 95 % : z de la loi normale, ou t de Student ?", "z de la normale ou t de Student ?"]],
        [1.6, "Loi normale : 5 % dehors", ["au-delà de ± 1,96 ; valable si tu connais σ", "au-delà de ± 1,96, si σ est connu"]],
        [4, [["Student : queues plus épaisses", D.BLUE]], ["6 patients : σ est remplacé par s, estimé, donc incertain", "σ est remplacé par s, estimé"]],
        [6.7, [["Avec 1,96 : 10,7 % dehors", D.RED]], ["deux fois plus d'intervalles ratés que prévu", "deux fois plus d'IC ratés que prévu"]],
        [9.2, "On écarte les bornes", ["jusqu'à ce qu'il ne reste que 5 % dehors"]],
        [11.2, [["Il faut ± 2,57, pas 1,96", D.BLUE]], ["n = 6, donc ν = 5 : l'intervalle est 31 % plus large", "n = 6, ν = 5 : 31 % plus large"]],
        [14.5, "Et avec 2 patients ?", ["on retire des patients : s est de moins en moins sûr", "s est de moins en moins sûr"]],
        [16.1, [["2 patients : t = 12,71", D.RED]], ["l'intervalle est 6,5 fois plus large qu'avec 1,96", "6,5 fois plus large qu'avec 1,96"]],
        [19.1, "On ajoute des patients", ["les queues s'affinent, les bornes reviennent", "les queues s'affinent"]],
        [22.1, [["31 patients : t = 2,04", D.GREEN]], ["Student se rapproche de la normale : t tend vers 1,96", "Student tend vers la normale"]]]); }
    /* ---- gestes : bornes et loupe ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = ""; if (G.X){ var xa = G.X(st.cut), d1 = Math.min(Math.abs(p.x - xa), Math.abs(p.x - G.X(-st.cut))), ok1 = d1 < 20 && p.y > G.B - 70 && p.y < G.yb + 16, d2 = Math.hypot(p.x - G.src[0], p.y - G.src[1]); g = d2 < G.src[2] + 5 && (!ok1 || d2 < Math.hypot(p.x - xa, p.y - G.B)) ? "loupe" : ok1 ? "cut" : ""; }
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : "default"; return; }
      if (type === "down" && g){ if (g === "cut" && demo.on) st.libre = 1; stop(); st.drag = g; st.sg = p.x < G.X(0) ? -1 : 1; }
      if (type === "drag" && st.drag === "cut"){ var o = vals(), v = D.clamp(st.sg * G.X.inv(p.x), 0.3, st.hx * 0.97); if (Math.abs(v - o.t) < 0.05) v = o.t; else if (Math.abs(v - o.z) < 0.05) v = o.z; else v = Math.round(v * 100) / 100; st.cut = v; st.libre = v === o.t ? 0 : 1; }
      if (type === "drag" && st.drag === "loupe") st.xs = D.clamp(G.X.inv(p.x), 0, st.hx - 0.7);
      if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = vals(), i, h, x;
      if (!on){ st.nu = o.v; if (!st.libre) st.cut = o.t; }
      var HX = st.hx, L = 22, R = W - 22, mx = W / 2, T = 152, B = 396, X = function(v){ return mx + v / HX * (R - L) / 2; }, Y = function(v){ return B - v / 0.415 * (B - T); }; X.inv = function(p){ return (p - mx) / (R - L) * 2 * HX; }; G.X = X; G.B = B;
      var nu = st.nu, nz = ST.npdf, ft = function(v){ return st.mix >= 1 ? ST.tpdf(v, nu) : D.lerp(nz(v), ST.tpdf(v, nu), st.mix); }, cut = st.cut, CR = D.RED;
      /* ---- bandeau ---- */
      var de = 200 * (1 - ST.tcdf(cut, o.v)), q = D.fx(100 * lev.value, 0), lar = o.pl >= 199.5 ? D.fx(o.t / o.z, 1) + " fois" : D.fx(o.pl, o.pl < 9.95 ? 1 : 0) + " %";
      if (on){ h = titre(t, o); D.head(ctx, W, h[1], h[2]); }
      else if (!st.libre) D.head(ctx, W, [["n = " + o.n + " : t = ", D.INK], [r2(o.t), D.BLUE], [mob ? "" : ", pas " + r2(o.z), D.INK]], ["il reste " + D.fx(o.a, 0) + " % dehors ; intervalle " + lar + " plus large qu'avec z", "intervalle " + lar + " plus large qu'avec z"]);
      else D.head(ctx, W, [["± " + r2(cut) + " : ", D.INK], [D.fx(de, 1) + " % dehors", CR]], de > o.a ? ["trop : écarte jusqu'à t = " + r2(o.t) + " pour laisser " + D.fx(o.a, 0) + " % dehors", "écarte jusqu'à t = " + r2(o.t) + " pour " + D.fx(o.a, 0) + " %"] : ["plus large que nécessaire : t = " + r2(o.t) + " suffit pour " + D.fx(o.a, 0) + " % dehors", "plus large que nécessaire : t = " + r2(o.t)]);
      D.card(ctx, 10, 90, W - 20, 520);
      /* ---- patients ---- */
      var r = mob ? 5.2 : 6.2, pas = r * 4, tx = "n = " + o.n + ", ν = " + o.v, xt = 24 + D.tw(ctx, tx, 15, 800) + 14, mxp = Math.floor((R - xt) / pas), np = Math.min(o.n, o.n > mxp ? mxp - 2 : mxp); D.T(ctx, tx, 24, 113, {s: 15, w: 800, a: "left"}); for (i = 0; i < np; i++) D.perso(ctx, xt + (i + 0.5) * pas, 108, r, D.TONS[i % 4]); if (np < o.n) D.T(ctx, "+ " + (o.n - np), xt + np * pas + 5, 114, {s: 14, w: 800, c: D.MUT, a: "left"});
      /* ---- courbes ---- */
      function courbe(f, a, b, N){ var P = []; for (var j = 0; j <= N; j++){ var v = a + (b - a) * j / N; P.push([X(v), Y(f(v))]); } return P; }
      function aire(f, a, b, N, col){ if (b <= a) return; var P = courbe(f, a, b, N); ctx.beginPath(); ctx.moveTo(X(a), B); P.forEach(function(z){ ctx.lineTo(z[0], z[1]); }); ctx.lineTo(X(b), B); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      function scene(w1, al){ var e = HX * 1.03; D.raw(ctx, function(){ var bl = D.nt(ctx, D.BLUE), rd = D.nt(ctx, CR); aire(ft, -Math.min(cut, e) , Math.min(cut, e), 90, D.lin(ctx, 0, T, 0, B, [[0, D.rgba(bl, 0.26)], [1, D.rgba(bl, 0.07)]])); if (st.zn > 0 && cut < e){ aire(ft, -e, -cut, 40, D.rgba(rd, 0.72 * st.zn)); aire(ft, cut, e, 40, D.rgba(rd, 0.72 * st.zn)); } });
        D.line(ctx, courbe(nz, -e, e, 130), D.MUT, 2.2 * w1, al ? null : [7, 5]); if (st.mix > 0) D.line(ctx, courbe(ft, -e, e, 130), D.BLUE, 3.2 * w1); }
      ctx.save(); ctx.beginPath(); ctx.rect(L - 8, T - 8, (R - L + 16) * st.dz, B - T + 9); ctx.clip(); scene(1, st.mix <= 0); ctx.restore();
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, B], [R + 6, B]], dk ? "#8a97aa" : "#5f6b7a", 1.6); });
      var ps = HX > 9 ? 4 : mob || HX > 6.5 ? 2 : 1; for (x = -Math.floor(HX / ps) * ps; x <= HX; x += ps){ D.raw(ctx, function(){ D.line(ctx, [[X(x), B], [X(x), B + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); if (st.zn <= 0 || Math.min(Math.abs(Math.abs(X(x) - mx) - (X(cut) - mx)), Math.abs(Math.abs(X(x) - mx) - (X(o.z) - mx))) > 11) D.T(ctx, D.fx(x, 0), X(x), B + 17, {s: 12.5, w: 700, c: D.MUT}); }
      /* légende à gauche : aire restée dehors */
      var po = on ? t < 4 ? o.a : t < 6.7 ? null : t < 9.2 ? o.err : t < 11.2 ? 200 * (1 - ST.tcdf(cut, 5)) : o.a : st.libre ? de : o.a, yl = T + 8; if (st.mix > 0) D.T(ctx, "Student", 24, yl, {s: 14, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "normale", 24, yl + (st.mix > 0 ? 18 : 0), {s: 14, w: 800, c: D.MUT, a: "left"});
      if (st.zn > 0 && po !== null){ ctx.save(); ctx.globalAlpha = st.zn; D.T(ctx, D.fx(po, 1) + "\u00a0%", 24, yl + 54, {s: mob ? 25 : 32, w: 800, c: CR, a: "left"}); D.T(ctx, on && t < 4 ? "dehors (normale)" : "dehors", 24, yl + (mob ? 76 : 82), {s: 13.5, w: 700, c: CR, a: "left"}); ctx.restore(); }
      /* ---- loupe ---- */
      var rl = mob ? 53 : 78, lx = R - rl - 2, ly = T + rl + 2, mg = 4, rs = rl / mg, sx = X(st.xs), sy = B - rs * 0.72; G.src = [sx, sy, rs];
      if (st.lp > 0){ ctx.save(); ctx.globalAlpha = st.lp; var dx = lx - sx, dy = ly - sy, dl = Math.hypot(dx, dy), ux = -dy / dl, uy = dx / dl; D.line(ctx, [[sx + ux * rs, sy + uy * rs], [lx + ux * rl, ly + uy * rl]], D.MUT, 1, [3, 3]); D.line(ctx, [[sx - ux * rs, sy - uy * rs], [lx - ux * rl, ly - uy * rl]], D.MUT, 1, [3, 3]);
        ctx.save(); D.raw(ctx, function(){ if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } D.disc(ctx, lx, ly, rl, dk ? "#1a2a44" : "#ffffff"); }); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.clip(); ctx.translate(lx, ly); ctx.scale(mg, mg); ctx.translate(-sx, -sy); scene(1 / 1.35, true); D.raw(ctx, function(){ D.line(ctx, [[L - 60, B], [R + 60, B]], dk ? "#8a97aa" : "#5f6b7a", 0.5); }); ctx.restore();
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9fb0c9" : "#43546c"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, ly, rl, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(lx, ly, rl - 0.5, 3.5, 4.6); ctx.stroke(); });
        ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, rs, 0, 6.2832); ctx.stroke(); if (!on && !st.drag) D.appel(ctx, sx, sy, rs, D.INK, st.T + 0.6);
        var ra = ST.tpdf(st.xs, nu) / nz(st.xs), rt = ra < 9.95 ? D.fx(ra, 1) : ra < 999 ? D.fx(ra, 0) : "plus de 1\u202f000"; if (st.mix >= 1) D.T(ctx, ra < 1.05 && ra > 0.95 ? "même hauteur" : ra > 1 ? rt + " fois plus haut" : "un peu plus bas", lx, ly + rl + 15, {s: mob ? 12.6 : 14, w: 800, c: D.BLUE, halo: true}); ctx.restore(); }
      /* ---- bornes, et les deux intervalles alignés sous l'axe ---- */
      var y1 = B + 62, y2 = B + 112; G.yb = y2; ctx.save(); ctx.globalAlpha = st.zn;
      [-1, 1].forEach(function(s){ D.line(ctx, [[X(s * o.z), B - 40], [X(s * o.z), y1]], D.MUT, 1.5, [4, 4]); if (cut < HX) D.line(ctx, [[X(s * cut), B - 62], [X(s * cut), y2]], D.BLUE, 2.2); });
      D.barre(ctx, X(-o.z), X(o.z), y1, L - 4, R + 4, D.MUT, 6, 8); D.T(ctx, D.pick(ctx, ["avec z : ± " + r2(o.z) + " s/√n", "z : ± " + r2(o.z) + " s/√n", "z : ± " + r2(o.z), "± " + r2(o.z)], 13.5, 800, 2 * (X(o.z) - mx) - 8), mx, y1 - 17, {s: 13.5, w: 800, c: D.MUT, halo: true, hw: 6});
      if (cut > o.z){ D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.ORANGE), dk ? 0.35 : 0.3); [-1, 1].forEach(function(s){ var a = D.clamp(X(s * o.z), L - 4, R + 4), b = D.clamp(X(s * cut), L - 4, R + 4); ctx.fillRect(Math.min(a, b), y2 - 11, Math.abs(b - a), 22); }); }); }
      if (!on || t >= 9.2){ D.barre(ctx, X(-cut), X(cut), y2, L - 4, R + 4, D.BLUE, 7, 9); var est = on ? t > 11.1 : Math.abs(cut - o.t) < 0.006, vb = r2(on && t > 14.5 ? o.t : cut); D.T(ctx, D.pick(ctx, est ? ["avec t : ± " + vb + " s/√n", "t : ± " + vb + " s/√n", "t : ± " + vb] : ["tes bornes : ± " + vb + " s/√n", "bornes : ± " + vb, "± " + vb], 14.5, 800, cut < HX ? Math.max(60, 2 * (X(cut) - mx) - 8) : W - 80), mx, y2 - 18, {s: 14.5, w: 800, c: D.BLUE, halo: true, hw: 6}); }
      if (cut < HX){ [-1, 1].forEach(function(s){ if (!on && !st.drag) D.appel(ctx, X(s * cut), B, 8, D.BLUE, st.T); D.dot(ctx, X(s * cut), B, D.BLUE, 7.5); }); } ctx.restore();
      /* ---- deux bilans ---- */
      var yc = B + 138, hc = 66, wc = (W - 20 - 20 - 8) / 2, tr = on && t > 14.5 && t < 16.1, C = [["si tu gardes " + r2(o.z) + " : IC ratés", "garder " + r2(o.z) + " : IC ratés", st.r1 > 0 && !tr ? D.fx(o.err, 1) + "\u00a0%" : "?", CR], ["si tu passes à t : largeur", "passer à t : largeur", st.r2 > 0 && !tr ? (o.pl >= 199.5 ? "× " + D.fx(o.t / o.z, 1) : "+ " + D.fx(o.pl, o.pl < 9.95 ? 1 : 0) + "\u00a0%") : "?", D.BLUE]];
      C.forEach(function(z, j){ var xx = 20 + j * (wc + 8); D.raw(ctx, function(){ D.rr(ctx, xx, yc, wc, hc, 10); ctx.fillStyle = dk ? "#1f3150" : j ? "#e9f0f9" : "#fbeeec"; ctx.fill(); }); D.fit(ctx, [z[0], z[1]], xx + wc / 2, yc + 18, wc - 12, {s: 13.5, w: 700, c: D.INK}); D.T(ctx, z[2], xx + wc / 2, yc + 44, {s: 25, w: 800, c: z[2] === "?" ? D.MUT : z[3]}); });
      V.end();
      var vt = !on || t >= 11.2 && !tr; ro.set(0, vt ? D.fx(o.t, 3) : "?"); ro.set(1, D.fx(o.z, 3)); ro.set(2, vt ? D.fx(o.t / o.z, 3) : "?"); ro.set(3, vt ? "+ " + D.fx(o.pl, 1) + " %" : "?");
      if (on && t < 6.7) nt("Les bornes s'expriment en erreurs standard s/√n autour de la moyenne. Avec σ connu, la loi normale convient ; avec s estimé sur n patients, c'est la loi de Student à ν = n − 1 degrés de liberté.");
      else if (on && t < 11.2) nt("Avec ν = 5, l'aire de Student au-delà de ± 1,96 vaut 10,7 % : un intervalle à « 95 % » fait avec z ne contient μ que 89,3 % du temps.", "warn");
      else if (!on && st.libre) nt("Bornes à ± " + r2(cut) + " : l'intervalle contient μ " + D.fx(100 - de, 1) + " % du temps à la longue. " + (Math.abs(cut - o.z) < 1e-6 ? "C'est ce qui arrive si tu prends z avec s estimé sur " + o.n + " patients." : "Le niveau " + q + " % demande t = " + r2(o.t) + "."), "warn");
      else if (tr) nt("Moins de patients : l'écart-type s est moins bien estimé, les queues de Student s'épaississent.");
      else nt("n = " + o.n + ", ν = " + o.v + ", niveau " + q + " % : t ≈ " + D.fx(o.t, 3) + " et z ≈ " + D.fx(o.z, 3) + ". Avec z, l'intervalle ne contient μ que " + D.fx(100 - o.err, 1) + " % du temps (population normale, s estimé)." + (o.v >= 29 ? " L'écart est faible, mais il existe." : ""), o.v >= 29 ? "ok" : "");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var e = hx(vals().t) - st.hx; if (Math.abs(e) > 0.01){ st.hx += e * Math.min(1, dt * 7); st.wake = Math.max(st.wake, 1); } else st.hx += e; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-student-contre-normale> */

/* <v8 us-c06-interpretation-ic> */
(function(){
var D = SFA.LX8;
/* refonte vague 9 (01/01/2027) : « 95 % de quoi ? » ; un intervalle observé fixe ; 300 moyennes d'études, puis 300 patients, tombent sur son axe ; enfin 40 études donnent chacune leur propre intervalle */
var MU = 120, SIG = 15, NB = 300, NI = 40, f1 = function(v){ return D.fx(v, 1); }, f0 = function(v){ return D.fx(v, 0) + "\u00a0%"; };
SFA.sim({
  id: "us-c06-interpretation-ic", ch: "c06", tag: "Original · piège d'interprétation",
  titre: "Que signifie vraiment « 95 % » ?",
  resume: "Un intervalle à 95 % : 95 % de quoi ? Des moyennes, des patients ou des intervalles ? On les fait pleuvoir sur l'axe et on compte.",
  but: "Une étude (σ connu = 15 mmHg, μ = 120 mmHg) donne un intervalle de confiance. Regarde ce qui tombe dedans : 300 moyennes d'études refaites, puis 300 patients. Glisse l'intervalle bleu : sa réussite change. Clique les cases du bas pour changer de question.",
  aRetenir: "95 % décrit la procédure : à la longue, 95 % des intervalles contiennent μ. Ce n'est pas la probabilité que cet intervalle-ci contienne μ. Les moyennes d'une étude répétée retombent dans l'intervalle environ 83 % du temps en moyenne.",
  piege: "« 95 % des patients ont une valeur dans l'IC » est faux : l'IC concerne la moyenne, pas les individus. Il est bien plus étroit que l'étendue des valeurs individuelles.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 20.5, M = ["moy", "pat", "ic"], SP = {};
    var n = k.slider("Taille n", 5, 200, 1, 25, "", function(){ stop(); neuf(); }), lev = k.seg("Niveau", [[0.90, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, function(){ stop(); });
    var mode = k.seg("Ce qui tombe", [["moy", "moyennes"], ["pat", "patients"], ["ic", "intervalles"]], "moy", function(){ stop(); st.p = 0; });
    var st = {seed: 3, d: 0, p: 9, hr: 13, al: 1, bar: 1, T: 0, wake: 7, drag: 0, z: [], y: []};
    k.button("Nouvelle étude", function(){ stop(); st.seed++; neuf(); st.p = 0; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Intervalle observé", "Vraie moyenne dans l'intervalle ?", "Moyennes répétées dans l'intervalle", "Individus dans l'intervalle"]), nt = D.note(k);
    function neuf(){ var i, r = ST.rng(st.seed * 104729 + n.value), s = 0; for (i = 0; i < n.value; i++) s += MU + SIG * ST.randn(r); st.m0 = s / n.value; st.d = 0; r = ST.rng((st.seed + 911) * 31 + 5); for (i = 0; i < NB; i++) st.z[i] = ST.randn(r); for (i = 0; i < NB; i++) st.y[i] = ST.randn(r); }
    function calc(){ var o = {n: n.value, se: SIG / Math.sqrt(n.value), z: ST.nppf((1 + lev.value) / 2)}, i, a = 0, b = 0, q = 0; o.h = o.z * o.se; o.m = st.m0 + st.d; o.lo = o.m - o.h; o.hi = o.m + o.h; o.ok = o.lo <= MU && MU <= o.hi;
      for (i = 0; i < NB; i++){ if (dans(o, MU + o.se * st.z[i])) a++; if (dans(o, MU + SIG * st.y[i])) b++; if (i < NI && Math.abs(st.z[i]) <= o.z) q++; }
      o.a = a; o.b = b; o.q = q; o.ta = 100 * (ST.ncdf((o.hi - MU) / o.se) - ST.ncdf((o.lo - MU) / o.se)); o.tb = 100 * (ST.ncdf((o.hi - MU) / SIG) - ST.ncdf((o.lo - MU) / SIG)); o.hr = {moy: 4.3 * o.se, pat: 3.45 * SIG, ic: (o.z + 2.95) * o.se}; return o; }
    function dans(o, v){ return v >= o.lo && v <= o.hi; }
    function stop(){ if (demo.on) st.p = 9; demo.stop(); st.al = st.bar = 1; }
    function start(){ st.seed = 3; n.set(25); lev.set(0.95); mode.set("moy"); neuf(); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var o = calc(), h = o.hr, L = function(a, b, u){ return Math.exp(D.lerp(Math.log(a), Math.log(b), D.ease(u))); };
      st.bar = D.ease(D.u(t, 0.1, 0.9)); mode.set(t < 6.9 ? "moy" : t < 11.5 ? "pat" : "ic");
      st.hr = t < 9 ? L(h.moy, h.pat, D.u(t, 6.8, 7.5)) : L(h.pat, h.ic, D.u(t, 11.4, 12)); st.al = t < 6.9 ? 1 - D.u(t, 6.5, 6.9) : t < 11.5 ? 1 - D.u(t, 11.1, 11.5) : 1;
      st.p = t < 6.9 ? D.u(t, 1.3, 4.1) : t < 11.5 ? D.u(t, 7.4, 9) : D.u(t, 11.9, 13.9); }
    function titre(t, o){ var nn = ["une étude de 25 patients donne cet intervalle", "une étude, 25 patients, cet intervalle"]; return D.titre(t, [[0, "IC à 95 % : 95 % de quoi ?", nn],
        [1.5, "Des moyennes ?", ["on refait l'étude 300 fois ; une bille = une moyenne", "300 études : une bille = une moyenne"]],
        [4.1, [["Non : " + f0(o.a / 3) + " des moyennes", D.RED]], ["l'intervalle n'est pas centré sur μ : il en rate un quart", "pas centré sur μ, il en rate un quart"]],
        [6.7, "Des patients, alors ?", ["même intervalle, axe élargi ; une bille = un patient", "axe élargi : une bille = un patient"]],
        [9, [["Non : " + f0(o.b / 3) + " des patients", D.RED]], ["l'IC encadre la moyenne μ, pas les individus", "l'IC vise μ, pas les individus"]],
        [11.4, "Des intervalles ?", ["40 études : chacune donne son propre intervalle", "40 études, chacune son intervalle"]],
        [13.9, [["Oui : 95 % des intervalles", D.GREEN]], [o.q + " sur " + NI + " contiennent μ : c'est la méthode qui réussit", o.q + " sur " + NI + " contiennent μ"]],
        [17.6, "Et ton intervalle à toi ?", ["il contient μ ou non : plus rien n'y est au hasard", "il contient μ ou non : c'est fait"]]]); }
    /* ---- gestes : l'intervalle se glisse, les cases se cliquent ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), h = G.X && p.y > 118 && p.y < 156 && p.x > G.X(G.o.lo) - 12 && p.x < G.X(G.o.hi) + 12, g = -1; (G.ca || []).forEach(function(r, i){ if (D.inBox(r, p)) g = i; });
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.drag = 1; st.off = G.o.m - G.X.inv(p.x); } else if (g >= 0){ stop(); mode.set(M[g]); st.p = 0; } }
      if (type === "drag" && st.drag){ var v = D.clamp(G.X.inv(p.x) + st.off, MU - 3.6 * G.o.se, MU + 3.6 * G.o.se); if (Math.abs(v - MU) < 0.06 * G.o.se) v = MU; st.d = v - st.m0; }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* bille dessinée une fois, puis copiée */
    function bille(ctx, x, y, r, col){ var dk = D.dk(ctx), key = col + dk + r.toFixed(2), e = SP[key]; if (!e){ var q = Math.ceil(r * 3) + 2, cv = document.createElement("canvas"), g, cn = D.nt(ctx, col); cv.width = cv.height = 2 * q; g = cv.getContext("2d"); g.beginPath(); g.arc(q, q, r * 3 - 0.9, 0, 6.2832); g.fillStyle = D.rad(g, q - r, q - r * 1.1, 0, r * 4.2, [[0, D.shade(cn, 0.55)], [0.4, cn], [1, D.shade(cn, -0.35)]]); g.fill(); e = SP[key] = {cv: cv, q: q / 3}; } ctx.drawImage(e.cv, x - e.q, y - e.q, 2 * e.q, 2 * e.q); }
    function chute(i, N, p){ var a = Math.pow(i / N, 0.62) * 0.8; return D.u(p, a, a + 0.2); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = calc(), md = mode.value, i, h, ic = md === "ic"; G.o = o;
      if (!on){ var tg = o.hr[md]; st.hr = Math.abs(Math.log(tg / st.hr)) < 0.01 ? tg : st.hr; }
      /* ---- scène ---- */
      var y0 = 90, yb = 134, B = 464, L = 24, R = W - 24, X = function(v){ return (L + R) / 2 + (v - MU) / st.hr * (R - L) / 2; }; X.inv = function(z){ return MU + (z - (L + R) / 2) / (R - L) * 2 * st.hr; }; G.X = X; D.card(ctx, 10, y0, W - 20, 424);
      var xa = X(D.lerp(o.m, o.lo, st.bar)), xb = X(D.lerp(o.m, o.hi, st.bar)), cb = on ? (t < 17.6 ? D.BLUE : D.GREEN) : !ic ? D.BLUE : o.ok ? D.GREEN : D.RED;
      D.fit(ctx, ["intervalle de confiance à " + D.fx(100 * lev.value, 0) + " % de ton étude (n = " + o.n + ")", "IC à " + D.fx(100 * lev.value, 0) + " % de ton étude (n = " + o.n + ")"], W / 2, y0 + 18, W - 44, {s: 14, w: 800, c: D.BLUE});
      if (!ic){ ctx.save(); ctx.beginPath(); ctx.rect(L - 8, yb, R - L + 16, B - yb); ctx.clip(); ctx.globalAlpha = st.bar; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb, 0, B, dk ? [[0, "rgba(90,160,240,.30)"], [1, "rgba(90,160,240,.13)"]] : [[0, "rgba(26,95,168,.24)"], [1, "rgba(26,95,168,.09)"]]); ctx.fillRect(xa, yb, xb - xa, B - yb); }); D.line(ctx, [[xa, yb], [xa, B]], D.BLUE, 1.4, [4, 4]); D.line(ctx, [[xb, yb], [xb, B]], D.BLUE, 1.4, [4, 4]); ctx.restore(); }
      /* axe */
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, B], [R + 6, B]], dk ? "#8a97aa" : "#5f6b7a", 1.6); });
      var ps = D.nice(2 * st.hr / (mob ? 7 : 8)), v, xm = X(MU), wm = D.tagW(ctx, "μ = 120", 13.5) / 2 + 4; for (v = Math.ceil((MU - st.hr) / ps) * ps; v <= MU + st.hr + 1e-6; v += ps){ var xv = X(v), lv = D.nz(v, 1), lw = D.tw(ctx, lv, 12.5, 700) / 2; D.raw(ctx, function(){ D.line(ctx, [[xv, B], [xv, B + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); if (Math.abs(xv - xm) > wm + lw && xv - lw > 16 && xv + lw < W - 16) D.T(ctx, lv, xv, B + 15, {s: 12.5, w: 700, c: D.MUT}); }
      D.fit(ctx, md === "pat" ? ["pression systolique d'un patient (mmHg)", "pression d'un patient (mmHg)"] : ["pression systolique moyenne d'une étude (mmHg)", "pression moyenne d'une étude (mmHg)"], W / 2, B + 36, W - 44, {s: 13, w: 700, c: D.MUT});
      D.line(ctx, [[xm, yb + (ic ? 46 : 12)], [xm, B]], D.INK, ic ? 2.4 : 1.6, ic ? null : [6, 4]);
      var nb = 0, okc = 0, u;
      if (!ic){ /* billes : colonnes calées sur les bornes de l'intervalle de départ */
        var T0 = o.hr[md], data = md === "moy" ? st.z : st.y, sg = md === "moy" ? o.se : SIG, l0 = st.m0 - o.h, bw = 2 * o.h / Math.max(1, Math.round(2 * o.h / (2 * T0 / 42))), col = {}, pos = [], mx = 1; if (2 * o.h < 1.2 * T0 / 42) bw = 2 * o.h;
        if (bw < 2 * T0 / 60) bw = 2 * T0 / 42; for (i = 0; i < NB; i++){ v = MU + sg * data[i]; var j = Math.floor((v - l0) / bw); col[j] = col[j] || 0; pos[i] = [l0 + (j + 0.5) * bw, col[j]++, dans(o, v)]; mx = Math.max(mx, col[j]); }
        var dia = Math.min(bw / (2 * T0) * (R - L), (B - yb - 44) / mx), ct = 0; ctx.save(); ctx.globalAlpha = st.al; for (i = 0; i < NB; i++){ u = chute(i, NB, st.p); if (u <= 0) continue; var yf = B - (pos[i][1] + 0.5) * dia - 1; bille(ctx, X(pos[i][0]), D.lerp(yb + 16, yf, u * u), dia / 2 - 0.25, pos[i][2] ? D.BLUE : "#a3afbf"); if (u >= 1){ nb++; if (pos[i][2]) ct++; } } ctx.restore(); okc = ct;
        if (nb > 0){ var g = o.m >= MU, xt = g ? 24 : W - 24, al = g ? "left" : "right"; ctx.save(); ctx.globalAlpha = st.al; if (nb === NB) D.T(ctx, f0(100 * ct / nb), xt, yb + 42, {s: mob ? 30 : 40, w: 800, c: D.BLUE, a: al, halo: true}); D.T(ctx, ct + " sur " + nb, xt, yb + (mob ? 68 : 74), {s: mob ? 14.5 : 17, w: 800, c: D.INK, a: al, halo: true}); D.T(ctx, "dans l'IC", xt, yb + (mob ? 87 : 95), {s: mob ? 13.5 : 15, w: 700, c: D.MUT, a: al, halo: true}); ctx.restore(); } }
      else { var yt = yb + 46, ph = (B - 4 - yt) / NI, ca; for (i = 0; i < NI; i++){ u = chute(i, NI, st.p); if (u <= 0) continue; var mi = MU + o.se * st.z[i], bon = Math.abs(st.z[i]) <= o.z, yy = D.lerp(yt, B - 4 - (i + 0.5) * ph, u * u), cc = bon ? D.GREEN : D.RED; if (u >= 1){ nb++; if (bon) okc++; }
          D.line(ctx, [[Math.max(L - 4, X(mi - o.h)), yy], [Math.min(R + 4, X(mi + o.h)), yy]], bon ? cc : cc, bon ? 2.6 : 4.2); D.disc(ctx, X(mi), yy, bon ? 2.9 : 3.8, cc); }
        if (nb > 0){ ca = okc + " sur " + nb + (okc > 1 ? " contiennent μ" : " contient μ"); D.T(ctx, ca, W / 2, yb + 30, {s: 17, w: 800, c: D.GREEN, halo: true, hw: 7}); } }
      D.tag(ctx, "μ = 120", xm, B + 15, {s: 13.5, c: D.INK});
      /* l'intervalle observé, sa poignée et ses bornes */
      D.barre(ctx, xa, xb, yb, L - 6, R + 6, cb, 7, 9); var xh = X(o.m); if (xh > L && xh < R){ if (!on && !st.drag) D.appel(ctx, xh, yb, 9, D.BLUE, st.T); D.dot(ctx, xh, yb, cb, 8); }
      /* ---- les trois réponses ---- */
      D.card(ctx, 10, 522, W - 20, 88); D.T(ctx, D.fx(100 * lev.value, 0) + " % de quoi ?", 24, 536, {s: 13.5, w: 800, a: "left"}); var gp = 7, wc = (W - 20 - 20 - 2 * gp) / 3, R3 = [["moyennes", o.a / NB, 4.1, D.BLUE, o.a + " sur " + NB], ["patients", o.b / NB, 9, D.BLUE, o.b + " sur " + NB], ["intervalles", o.q / NI, 13.9, D.GREEN, o.q + " sur " + NI]]; G.ca = [];
      R3.forEach(function(r, q){ var x = 20 + q * (wc + gp), y = 548, hc = 54, sel = md === M[q], vu = on ? t >= r[2] : !(sel && st.p < 1), cc = r[3]; G.ca.push([x, y, x + wc, y + hc]);
        D.raw(ctx, function(){ D.rr(ctx, x, y, wc, hc, 9); ctx.fillStyle = dk ? (sel ? "#223656" : "#1a2a44") : sel ? "#e6eef8" : "#f4f6f9"; ctx.fill(); }); if (sel){ ctx.strokeStyle = cc; ctx.lineWidth = 2; D.rr(ctx, x + 1, y + 1, wc - 2, hc - 2, 8); ctx.stroke(); }
        D.fit(ctx, r[0], x + wc / 2, y + 13, wc - 14, {s: 13, w: 700, c: sel ? D.INK : D.MUT}); D.T(ctx, vu ? f0(100 * r[1]) : "?", x + wc / 2, y + 33, {s: 20, w: 800, c: vu ? cc : D.MUT});
        D.raw(ctx, function(){ var x1 = x + 10, w1 = wc - 20; D.rr(ctx, x1, y + 45, w1, 4, 2); ctx.fillStyle = dk ? "#33476a" : "#d7dee8"; ctx.fill(); if (vu && r[1] > 0.01){ D.rr(ctx, x1, y + 45, Math.max(4, w1 * r[1]), 4, 2); ctx.fillStyle = D.nt(ctx, cc); ctx.fill(); } }); });
      /* ---- bandeau ---- */
      var sub, big, cen = Math.abs(o.m - MU) < 0.1 * o.se; if (on){ h = titre(t, o); D.head(ctx, W, h[1], h[2]); }
      else if (st.p < 1) D.head(ctx, W, md === "moy" ? "On refait l'étude 300 fois" : md === "pat" ? "On mesure 300 patients" : "40 études, 40 intervalles", md === "moy" ? ["une bille = la moyenne d'une étude"] : md === "pat" ? ["une bille = un patient"] : ["chaque étude donne son propre intervalle"]);
      else { if (md === "moy"){ big = [[f0(o.a / 3) + " des moyennes", D.BLUE], [" dans l'IC"]]; sub = cen ? ["centré sur μ, cet intervalle en capte le maximum", "centré sur μ : le maximum"] : o.ok ? ["l'intervalle contient μ, mais il n'est pas centré dessus", "il contient μ, sans être centré dessus"] : ["cet intervalle rate μ : il rate aussi beaucoup de moyennes", "cet intervalle rate μ"]; }
        else if (md === "pat"){ big = [[f0(o.b / 3) + " des patients", D.BLUE], [" dans l'IC"]]; sub = ["l'IC encadre la moyenne μ, pas les individus", "l'IC vise μ, pas les individus"]; }
        else { big = [[o.q + " intervalles sur " + NI, D.GREEN]]; sub = ["contiennent μ ; à la longue : " + D.fx(100 * lev.value, 0) + " % des études", "contiennent μ ; à la longue : " + D.fx(100 * lev.value, 0) + " %"]; } D.head(ctx, W, big, sub); }
      V.end();
      /* ---- cases et note ---- */
      var va = on ? t >= 4.1 : !(md === "moy" && st.p < 1), vb = on ? t >= 9 : !(md === "pat" && st.p < 1); ro.set(0, "[" + f1(o.lo) + " ; " + f1(o.hi) + "]"); ro.set(1, o.ok ? "oui" : "non"); ro.set(2, va ? D.fx(o.a / 3, 1) + " %" : "?"); ro.set(3, vb ? D.fx(o.b / 3, 1) + " %" : "?");
      var ta = " Calcul avec la loi normale : " + f1(o.ta) + " %.", tb = " Calcul avec la loi normale : " + f1(o.tb) + " %.", lp = D.fx(100 * lev.value, 0);
      if (on ? t < 4.1 : st.p < 1) nt("Valeurs simulées : pressions normales, μ = 120 mmHg, σ = 15 mmHg. Dans la réalité, μ est inconnue ; ici on la connaît, donc on peut vérifier.");
      else if (md === "moy") nt("Sur 300 études refaites, " + o.a + " ont leur moyenne dans cet intervalle-ci." + ta + (o.ok ? "" : " L'intervalle a raté μ : cela arrive " + D.fx(100 - 100 * lev.value, 0) + " fois sur 100 à la longue."), o.ok ? "" : "warn");
      else if (md === "pat") nt((!on || t >= 9 ? "Sur 300 patients, " + o.b + " ont une pression dans l'intervalle." + tb : "Les mêmes bornes, mais des individus : leur écart-type est σ = 15 mmHg, pas l'erreur standard σ/√n = " + D.fx(o.se, 1) + " mmHg.") + (on && t < 9 ? "" : " Avec n plus grand, l'intervalle se resserre : il en contient encore moins."));
      else nt(!on || t >= 13.9 ? o.q + " intervalles sur " + NI + " contiennent μ" + (Math.abs(o.q / NI - lev.value) < 0.001 ? ", soit " + lp + " %" : " ; l'écart à " + lp + " % vient du hasard : avec des milliers d'études, on s'approche de " + lp + " %") + ". Le niveau de confiance est le taux de réussite de la méthode." : "Chaque étude a sa moyenne, donc son intervalle. En vert, il contient μ ; en rouge, il la rate.", "ok");
    }
    st.hr = 4.3 * 3; start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var tg = Math.log(calc().hr[mode.value]), e = tg - Math.log(st.hr); if (Math.abs(e) > 0.01){ st.hr = Math.exp(Math.log(st.hr) + e * Math.min(1, dt * 7)); st.wake = Math.max(st.wake, 1); } if (st.p < 1){ st.p = Math.min(1, st.p + dt / (mode.value === "ic" ? 2 : 2.4)); st.wake = Math.max(st.wake, 1); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 us-c06-interpretation-ic> */
})();
