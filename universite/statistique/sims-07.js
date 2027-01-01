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

var UI = SFA.st, P = SFA.draw.palette;

/* <v8 us-c07-test-conformite-moyenne> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la statistique t écrite en grand, et 200 échantillons du hasard empilés sous la loi de Student */
var M = D.M, H = 620, MU0 = 5.2, NP = 200;
SFA.sim({
  id:"us-c07-test-conformite-moyenne", ch:"c07", tag:"Classique · P1",
  titre:"Test de conformité d'une moyenne : de la donnée à la décision",
  resume:"La statistique t écrite avec tes nombres, 200 échantillons du hasard empilés sous la courbe, et la décision.",
  but:"On compare la cholestérolémie moyenne d'un échantillon à la référence μ₀ = 5,2 mmol/L (valeurs d'exemple). Glisse le point bleu x̄ : les points bleus sous la courbe sont les échantillons du hasard au moins aussi loin de μ₀ que le tien. Glisse aussi un bord rouge pour changer le seuil α.",
  aRetenir:"t = (x̄ − μ₀)/(s/√n) suit une loi de Student à n − 1 ddl si H₀ est vraie et si la variable est normale (sinon, bonne approximation dès que n ≥ 30). La p-valeur est la probabilité, sous H₀, d'obtenir un résultat au moins aussi extrême. On rejette H₀ si p ≤ α.",
  piege:"La p-valeur n'est pas la probabilité que H₀ soit vraie. Ne pas rejeter H₀ ne prouve pas que H₀ est vraie.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, wake = 5, QT = {}, OR = [];
    var xb = k.slider("Moyenne observée x̄", 4.5, 6.5, 0.05, 5.5, "mmol/L", stop), s = k.slider("Écart-type s", 0.5, 2, 0.1, 1.1, "mmol/L", stop), n = k.slider("Taille n", 5, 200, 1, 30, "", stop);
    var al = k.seg("Seuil α", [[0.10, "10 %"], [0.05, "5 %"], [0.01, "1 %"]], 0.05, stop), alt = k.seg("Hypothèse alternative", [["bi", "μ ≠ μ₀"], ["dr", "μ > μ₀"], ["ga", "μ < μ₀"]], "bi", stop);
    var demo = D.demo(k, function(){ xb.set(5.5); s.set(1.1); al.set(0.05); alt.set("bi"); drive(0); }), ro = k.readouts(["Statistique de test", "Degrés de liberté", "p-valeur", "Décision"]), nt = D.note(k);
    function stop(){ demo.stop(); wake = 2; }
    function drive(t){ n.set(Math.round(D.lerp(30, 100, D.ease(D.u(t, 17.4, 20.2))))); }
    /* ordre de chute des 200 échantillons */
    (function(){ var r = ST.rng(4127), i, j, x; for (i = 0; i < NP; i++) OR.push(i); for (i = NP - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); x = OR[i]; OR[i] = OR[j]; OR[j] = x; } })();
    /* répartition attendue de 200 valeurs de t (quantiles de la loi de Student), rangées par colonnes de largeur 0,25 */
    function quant(df){ if (QT.df === df) return QT; var q = [], i, lo, hi, m, j, P; for (i = 0; i < NP / 2; i++){ P = 1 - (i + 0.5) / NP; lo = 0; hi = 60; for (j = 0; j < 34; j++){ m = (lo + hi) / 2; if (ST.tcdf(m, df) < P) lo = m; else hi = m; } q[NP - 1 - i] = lo; q[i] = -lo; }
      var ic = q.map(function(v){ return Math.floor(v * 4 + 1e-9); }), co = {}; ic.forEach(function(g, j){ (co[g] = co[g] || []).push(j); }); Object.keys(co).forEach(function(g){ co[g].sort(function(a, b){ return Math.abs(q[b]) - Math.abs(q[a]); }); }); QT = {df:df, q:q, ic:ic, co:co}; return QT; }
    var TI = [[0, [["Cholestérol : "], ["5,5", "BL"], [" au lieu de "], ["5,2", "VE"], [". Hasard ?"]]],
      [3.7, "Voici ce que fait le hasard", ["200 échantillons de 30 patients, si la vraie moyenne est 5,2", "200 échantillons, si la vraie moyenne est 5,2"]],
      [8.6, [["Notre échantillon : "], ["*t* ≈ 1,49", "BL"]], ["*t* compte les erreurs standard entre 5,5 et 5,2"]],
      [12.8, [["*p* ≈ 0,15", "BL"], [" : un écart banal"]], ["30 échantillons du hasard sur 200 sont au moins aussi loin", "30 points sur 200 sont au moins aussi loin"]],
      [17.4, "Même écart, avec 100 patients"],
      [20.9, [["*p* ≈ 0,008", "BL"], [" : un écart rare"]], ["rare si la vraie moyenne est 5,2 : on rejette cette hypothèse", "rare si la moyenne est 5,2 : hypothèse rejetée"]]];
    function calc(){ var N = +n.value, df = N - 1, se = s.value / Math.sqrt(N), t = (xb.value - MU0) / se, a = +al.value, A = alt.value; if (Math.abs(xb.value - MU0) < 1e-9) t = 0;
      return {N:N, df:df, se:se, t:t, a:a, A:A, p:A === "bi" ? Math.min(1, 2 * (1 - ST.tcdf(Math.abs(t), df))) : A === "dr" ? 1 - ST.tcdf(t, df) : ST.tcdf(t, df), cr:A === "bi" ? ST.tppf(1 - a / 2, df) : ST.tppf(1 - a, df), h:ST.tppf(0.975, df) * se}; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, b = null, bd = 24; if (!A) return; wake = 6; (G.h || []).forEach(function(h){ var d = h[3] ? Math.abs(p.x - h[1]) + (p.y > h[2] && p.y < h[3] ? 4 : 99) : Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; b = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = b ? "ew-resize" : "default"; return; } if (type === "down" && b){ stop(); drag = b; }
      if (type === "drag" && drag === "x") xb.set(D.clamp(Math.round((MU0 + A.ix(p.x) * calc().se) * 20) / 20, 4.5, 6.5));
      if (type === "drag" && drag === "a"){ var x = Math.abs(A.ix(p.x)), o = calc(), best = 0.05, e = 1e9; [0.10, 0.05, 0.01].forEach(function(z){ var v = Math.abs(ST.tppf(1 - (o.A === "bi" ? z / 2 : z), o.df) - x); if (v < e){ e = v; best = z; } }); if (best !== +al.value) al.set(best); }
      if (type === "up") drag = null; render(); });
    /* x̄ : x italique et barre tracée */
    function xbar(ctx, x, y, z, col, a){ var w = M.w(ctx, "*x*", z), x0 = a === "center" ? x - w / 2 : x; M.T(ctx, "*x*", x0, y, {s:z, c:col}); M.line(ctx, [[x0 + w * 0.10, y - z * 0.36], [x0 + w * 1.02, y - z * 0.36]], col, Math.max(1.1, z * 0.055)); return w; }
    function suite(ctx, L, x, y, z, go){ var w = 0; L.forEach(function(q){ var l = q[0] === "x̄" ? M.w(ctx, "*x*", z) + z * 0.04 : M.w(ctx, q[0], z); if (go){ if (q[0] === "x̄") xbar(ctx, x + w, y, z, q[1]); else M.T(ctx, q[0], x + w, y, {s:z, c:q[1]}); } w += l; }); return w; }
    function frac(ctx, a, b, x, y, z, go){ var k2 = z * 0.86, wa = suite(ctx, a, 0, 0, k2), wb = suite(ctx, b, 0, 0, k2), w = Math.max(wa, wb) + z * 0.3; if (go){ suite(ctx, a, x + (w - wa) / 2, y - z * 0.58, k2, 1); suite(ctx, b, x + (w - wb) / 2, y + z * 0.62, k2, 1); M.line(ctx, [[x, y], [x + w, y]], "EN", Math.max(1.3, z * 0.045)); } return w; }
    /* équation : lettres, puis nombres (o.nb = opacité), puis résultat */
    function equation(ctx, W, y, o, nb, re){ var z = W < 420 ? 27 : 35, L1 = [["x̄", "BL"], [" − ", "EN"], ["*μ*_{0}", "VE"]], L2 = [["*s*/√", "OR"], ["*n*", "OR"]], N1 = [[D.nz(+xb.value, 2), "BL"], [" − ", "EN"], ["5,2", "VE"]], N2 = [[D.nz(+s.value, 1) + "/√" + o.N, "OR"]], R = (Math.abs(o.t - +o.t.toFixed(2)) < 1e-9 ? " = " : " ≈ "), w, x;
      function tout(go, x){ var v = 0; v += suite(ctx, [["*t* = ", "EN"]], x + v, y, z, go); v += frac(ctx, L1, L2, x + v, y, z, go); ctx.save(); ctx.globalAlpha *= nb; v += suite(ctx, [[" = ", "EN"]], x + v, y, z, go); v += frac(ctx, N1, N2, x + v, y, z, go); ctx.restore(); var wr = suite(ctx, [[R, "EN"], [D.fx(o.t, 2), "BL"]], 0, y, z); if (go && re > 0.01){ ctx.save(); ctx.globalAlpha *= re; suite(ctx, [[R, "EN"], [D.fx(o.t, 2), "BL"]], x + v, y, z, 1); ctx.restore(); } if (go && re < 0.3) suite(ctx, [[" = ", "EN"], [" ?", "BL"]], x + v, y, z, 1); return v + wr; }
      while ((w = tout(0, 0)) > W - 32 && z > 14) z -= 0.5; x = (W - w) / 2; tout(1, x); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), o = calc(), i, rej = o.p <= o.a, dt3 = function(v){ var d = v < 0.001 || Math.abs(v - o.a) < 0.0006 ? 4 : 3; return v < 0.0001 ? "< 0,0001" : (Math.abs(v - +v.toFixed(d)) < 1e-9 ? "= " : "≈ ") + D.fx(v, d); };
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["*p* " + dt3(o.p), "BL"], [rej ? " : on rejette H₀" : " : H₀ non rejetée"]], rej ? ["un tel écart serait rare si la vraie moyenne était 5,2", "rare si la vraie moyenne était 5,2"] : ["un tel écart reste courant si la vraie moyenne est 5,2", "courant si la vraie moyenne est 5,2"]);
      var nb = 1, re = on ? D.u(t, 9.8, 10.3) : 1, pv = on ? D.u(t, 12.8, 13.4) : 1, mo = on ? D.ease(D.u(t, 8.8, 10)) : 1; equation(ctx, W, 124, o, nb, re);
      /* axe de t et courbe */
      var xm = Math.min(12, Math.max(5, Math.abs(o.t) + 1, o.cr + 1.4)), pas = xm > 8 ? 4 : xm > 6.5 ? 2 : 1, L = 26, R = W - 30, B = 388, T = 196, ym = 0.43, f = function(x){ return ST.tpdf(x, o.df); }, xt = []; for (i = -Math.floor((xm - 0.3) / pas) * pas; i <= xm - 0.3; i += pas) xt.push([i, D.fx(i, 0)]);
      var A = G.A = {L:L, R:R, T:T, B:B, X:function(v){ return L + (v + xm) / (2 * xm) * (R - L); }, ix:function(p){ return (p - L) / (R - L) * 2 * xm - xm; }, Y:function(v){ return B - v / ym * (B - T); }}; G.h = [];
      function zone(x0, x1, col, a){ M.zone(ctx, function(g){ g.moveTo(A.X(x0), A.Y(0)); for (var j = 0; j <= 50; j++){ var x = x0 + (x1 - x0) * j / 50; g.lineTo(A.X(x), A.Y(f(x))); } g.lineTo(A.X(x1), A.Y(0)); g.closePath(); }, col, a); }
      /* bandes de rejet, sur toute la hauteur */
      function bande(x0, x1, sg){ M.zone(ctx, function(g){ g.rect(A.X(x0), T, A.X(x1) - A.X(x0), B - T); }, "RO", 0.10); var xe = sg > 0 ? x0 : x1, xc = (A.X(x0) + A.X(x1)) / 2; M.line(ctx, [[A.X(xe), T], [A.X(xe), B]], "RO", 1.6); if (A.X(x1) - A.X(x0) > 44){ M.T(ctx, "rejet", xc, T + 14, {s:16, c:"RO", a:"center"}); M.T(ctx, (o.A === "bi" ? D.nz(o.a * 50, 1) : D.nz(o.a * 100, 0)) + " %", xc, T + 34, {s:16, c:"RO", a:"center"}); } if (!on) M.poi(ctx, A.X(xe), T, "RO", 6); G.h.push(["a", A.X(xe), T - 12, B - 20]); }
      if (o.A !== "ga") bande(o.cr, xm, 1); if (o.A !== "dr") bande(-xm, -o.cr, -1);
      /* 200 échantillons : un point chacun ; en bleu, ceux qui sont au moins aussi loin que le nôtre */
      var QQ = quant(o.df), Q = QQ.q, bw = 0.25, px = A.X(bw) - A.X(0), ph = (B - T) / ym / (NP * bw), r = Math.min(px, ph) * 0.40, col = {}, nbl = 0, y, x, tb = Math.round(1e6 * o.t) / 1e6;
      var rg = [];
      function loin(v){ return o.A === "bi" ? Math.abs(v) >= Math.abs(tb) : o.A === "dr" ? v >= tb : v <= tb; }
      OR.forEach(function(j, m){ var g = QQ.ic[j], lv = col[g] || 0, v = Q[QQ.co[g][lv]], t1 = on ? -1.1 + 6.9 * m / NP : -9, u = on ? D.u(t, t1, t1 + 0.75) : 1, bl = loin(v); col[g] = lv + 1; if (bl) nbl++; if (u <= 0 || Math.abs(v) > xm) return; x = A.X((g + 0.5) * bw); y = B - (lv + 0.5) * ph; y = D.lerp(Math.abs(v) > 1.7 ? T + 56 : T - 2, y, u * u); rg.push([x, y, bl]); });
      D.raw(ctx, function(){ [0, 1].forEach(function(z){ ctx.fillStyle = z && pv > 0.5 ? M.col(ctx, "BL") : M.col(ctx, M.pale(ctx, "GR", 0.45)); ctx.beginPath(); rg.forEach(function(q){ if (+(q[2] && pv > 0.5) === z){ ctx.moveTo(q[0] + r, q[1]); ctx.arc(q[0], q[1], r, 0, 6.2832); } }); ctx.fill(); }); });
      M.courbe(ctx, f, A, -xm, xm, "EN", 2.4, null, 220);
      M.fl(ctx, L - 6, B, R + 14, B, "EN", 1.3, 9); xt.forEach(function(q){ M.line(ctx, [[A.X(q[0]), B - 3], [A.X(q[0]), B + 3]], "EN", 1.2); M.T(ctx, q[1], A.X(q[0]), B + 15, {s:14.5, c:"GR", a:"center"}); }); M.T(ctx, "*t*", R + 10, B + 15, {s:18, a:"center"});
      /* axe des moyennes en dessous : même position, autre unité */
      var yb = 474, ys = 442, ex = xm * o.se, st = [0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5].filter(function(z){ return z / o.se * (A.X(1) - A.X(0)) >= (z < 0.1 ? 40 : 26); })[0] || 5, v0 = MU0 - ex, v1 = MU0 + ex, Xm = function(v){ return A.X((v - MU0) / o.se); }, hors = Math.abs(o.t) > xm - 0.2, tt = D.clamp(o.t, -xm + 0.2, xm - 0.2);
      M.line(ctx, [[A.X(0), B + 26], [A.X(0), yb]], "VE", 1.5, [5, 4]); M.fl(ctx, L - 6, yb, R + 14, yb, "EN", 1.3, 9);
      for (i = -12; i <= 12; i++){ var vv = MU0 + i * st; if (vv < v0 + ex * 0.02 || vv > v1 - ex * 0.02) continue; M.line(ctx, [[Xm(vv), yb - 3], [Xm(vv), yb + 3]], "EN", 1.2); M.T(ctx, D.nz(vv, st < 0.1 ? 2 : 1), Xm(vv), yb + 16, {s:i ? 14.5 : 16.5, c:i ? "GR" : "VE", a:"center"}); }
      M.T(ctx, "moyenne (mmol/L)", R + 10, yb + 37, {s:14.5, c:"GR", a:"right"}); M.T(ctx, "*μ*_{0}", A.X(0) - 8, B + 36, {s:17, c:"VE", a:"right"});
      /* intervalle de confiance et moyenne observée */
      var xo = A.X(tt), hx = o.h / o.se; if (pv > 0.01){ ctx.save(); ctx.globalAlpha *= pv; var a0 = Math.max(L - 4, A.X(o.t - hx)), a1 = Math.min(R + 8, A.X(o.t + hx)); if (a1 > a0){ M.line(ctx, [[a0, ys], [a1, ys]], "BL", 3); [[a0, o.t - hx], [a1, o.t + hx]].forEach(function(z){ if (Math.abs(A.X(z[1]) - z[0]) < 1) M.line(ctx, [[z[0], ys - 6], [z[0], ys + 6]], "BL", 2); }); } ctx.restore(); }
      var yh = A.Y(f(tt)) - 12; var yt = D.lerp(ys - 12, yh, mo); if (mo > 0) M.line(ctx, [[xo, ys - 12], [xo, Math.max(yt, B + 25)]], "BL", 2.4); if (yt < B + 4) M.line(ctx, [[xo, B + 4], [xo, yt]], "BL", 2.4); if (mo > 0.99) M.pt(ctx, xo, yh, "BL", 3.5);
      if (on) M.pt(ctx, xo, ys, "BL", 7); else M.poi(ctx, xo, ys, "BL", 8, T0); G.h.push(["x", xo, ys]); xbar(ctx, xo + (o.t < 0 !== hors ? -28 : 12), ys - 16, 18, "BL"); if (hors) M.fl(ctx, xo + (o.t > 0 ? 6 : -6), yh, xo + (o.t > 0 ? 20 : -20), yh, "BL", 2, 8);
      /* résultat */
      if (pv < 0.3) M.eq(ctx, [["*p* = ?", "BL"]], W / 2, 540, {s:mob ? 24 : 28}); ctx.save(); ctx.globalAlpha *= pv; var de = o.h >= Math.abs(xb.value - MU0), di = Math.abs(o.h - Math.abs(xb.value - MU0)) < 0.006 ? 3 : 2; M.eq(ctx, [["*p* " + dt3(o.p), "BL"], [rej ? " ≤ " : " > ", "EN"], ["*α* = " + D.nz(o.a, 2), "RO"]], W / 2, 540, {s:mob ? 24 : 28, mx:W - 40}); M.T(ctx, M.pick(ctx, ["intervalle de confiance à 95 % : [" + D.fx(xb.value - o.h, di) + " ; " + D.fx(+xb.value + o.h, di) + "], " + (de ? "il contient 5,2" : "sans 5,2"), "IC à 95 % : [" + D.fx(xb.value - o.h, di) + " ; " + D.fx(+xb.value + o.h, di) + "], " + (de ? "contient 5,2" : "sans 5,2")], 15.5, "i", W - 36), W / 2, 568, {s:15.5, st:"i", c:"GR", a:"center"}); ctx.restore();
      var z = mob ? 14 : 15.5, L9 = [["x̄", "BL"], [" : observée", "BL"], ["    ", "EN"], ["*μ*_{0} : référence", "VE"], ["    ", "EN"], ["*s*/√*n* : " + (mob ? "err. standard" : "erreur standard"), "OR"]], wl = suite(ctx, L9, 0, 0, z); suite(ctx, L9, (W - wl) / 2, 599, z, 1); V.end();
      var att = on && t < 10.3, atp = on && t < 13.2; ro.set(0, att ? "?" : D.fx(o.t, 2)); ro.set(1, o.df); ro.set(2, atp ? "?" : ST.pval(o.p)); ro.set(3, atp ? "?" : rej ? "rejet de H₀" : "H₀ non rejetée");
      if (atp) nt("Chaque point gris est un échantillon du hasard : voici la répartition attendue de 200 valeurs de t si H₀ est vraie (μ = 5,2)."); else nt((!nbl ? "Aucun des 200 échantillons du hasard ne va aussi loin que le nôtre. " : nbl === 1 ? "Point bleu : un seul échantillon du hasard sur 200 va au moins aussi loin que le nôtre. " : o.A === "bi" ? "Points bleus : " + nbl + " échantillons du hasard sur 200 sont au moins aussi loin de 5,2 que le nôtre. " : "Points bleus : " + nbl + " échantillons du hasard sur 200 vont au moins aussi loin du côté testé. ") + (rej ? "p ≤ α : l'écart s'explique mal par la seule fluctuation d'échantillonnage. Reste à juger s'il est cliniquement important." : "p > α : les données restent compatibles avec H₀. Ce n'est pas une preuve que μ = μ₀ : l'échantillon est peut-être trop petit."), rej ? "ok" : "warn"); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c07-test-conformite-moyenne> */

/* <v8 us-c07-erreurs-alpha-beta-puissance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 (schéma plat animé) : les deux situations l'une au-dessus de l'autre, 100 études par situation, un seul seuil qui les traverse ; à droite du seuil le test dit « oui » */
var H = 620, NE = 100, QZ = null, GB = "#8296b0", p1 = function(v){ return v > 0.9995 ? "99,9 %" : v < 0.0005 ? "0,1 %" : D.nz(100 * v, 1) + " %"; }, eg = function(v){ return v > 0.9995 ? " > " : v < 0.0005 ? " < " : D.sg(100 * v, 1); };
SFA.sim({
  id: "us-c07-erreurs-alpha-beta-puissance", ch: "c07", tag: "Classique · P1",
  titre: "Deux cloches : α, β et puissance",
  resume: "Sous H₀ et sous H₁ : déplace l'effet réel, n et le seuil, et lis les erreurs de 1re et 2e espèce.",
  but: "On teste H₀ : μ = μ₀ (σ connu, simplification). En haut, 100 études d'un médicament sans effet (H₀ vraie) ; en bas, 100 études d'un médicament qui a un effet réel (H₁ vraie). Le même seuil juge les deux. Glisse le seuil, ou la poignée bleue pour changer l'effet : α et β se compensent.",
  aRetenir: "α = P(rejeter H₀ | H₀ vraie) ; β = P(ne pas rejeter H₀ | H₁ vraie) ; puissance = 1 − β. Augmenter n ou l'effet réel écarte les cloches et augmente la puissance ; baisser α diminue le risque de faux positif mais fait baisser la puissance.",
  piege: "α et β ne se rapportent pas à la même situation : α suppose H₀ vraie, β suppose H₁ vraie. Ce ne sont pas des probabilités que la décision soit fausse.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, drag = "", wake = 5, pos = null, cle = "", saut = true;
    var d = k.slider("Effet réel (en écarts-types σ)", 0, 1.5, 0.05, 0.5, "σ", stop), n = k.slider("Taille n", 1, 200, 1, 25, "", stop), al = k.slider("Seuil α", 0.5, 20, 0.5, 5, "%", stop), bi = k.seg("Test", [["bi", "bilatéral"], ["un", "unilatéral droit"]], "un", stop);
    var demo = D.demo(k, function(){ d.set(0.5); bi.set("un"); saut = true; drive(0); }), ro = k.readouts(["Risque de 1re espèce (α)", "Risque de 2e espèce (β)", "Puissance (1 − β)", "Décalage des cloches"]), nt = D.note(k), v = {d: 0.5, n: 25, a: 0.05, bil: false};
    function lire(){ v = {d: +d.value, n: +n.value, a: al.value / 100, bil: bi.value === "bi"}; }
    function stop(){ demo.stop(); lire(); wake = 4; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function zde(a, bil){ return ST.nppf(bil ? 1 - a / 2 : 1 - a); }
    /* ---- démo : le seuil se durcit, puis on double n ---- */
    function drive(t){ v = {d: 0.5, n: Math.round(va(t, [[17.9, 25], [19.4, 50]])), a: va(t, [[12, 0.05], [13.4, 0.01]]), bil: false}; var sl = Math.round(v.a * 200) / 2; if (+al.value !== sl) al.set(sl); if (+n.value !== v.n) n.set(v.n); }
    var Q = [["?", D.RED]], TI = [[0, "Comment un test peut-il se tromper ?"],
      [3.7, [["Fausse alarme : ", D.INK], ["5 études sur 100", D.RED]], ["le médicament ne fait rien, mais le test dit oui", "aucun effet, mais le test dit oui"]],
      [7.8, [["Effet manqué : ", D.INK], ["20 sur 100", D.OTX]], ["le médicament marche, mais le test dit non", "il marche, mais le test dit non"]],
      [12, [["Seuil plus sévère : ", D.INK]].concat(Q)], [13.8, [["Seuil plus sévère : ", D.INK], ["43 manqués", D.OTX]], ["1 fausse alarme au lieu de 5, mais 43 effets manqués au lieu de 20", "1 fausse alarme, mais 43 effets manqués"]],
      [17.9, [["Patients × 2 : ", D.INK]].concat(Q)], [19.8, [["Patients × 2 : ", D.INK], ["11 manqués", D.OTX]], ["les deux cloches s'écartent, le seuil les sépare mieux", "les deux cloches s'écartent"]],
      [23.6, "Fausse alarme ou effet manqué", ["le seuil échange l'une contre l'autre ; plus de patients : moins d'effets manqués", "plus de patients : moins d'effets manqués"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), dd = G.x ? Math.abs(p.x - G.x) : 99, sb = G.b && Math.hypot(p.x - G.b[0], p.y - G.b[1]) < 26, ss = dd < 20 && p.y > 90 || G.x2 != null && Math.abs(p.x - G.x2) < 16 && p.y > 120; wake = 6;
      if (type === "move"){ c.cv.style.cursor = sb || ss ? "ew-resize" : "default"; return; }
      if (type === "down"){ drag = sb ? "b" : ss ? (dd < 20 ? "z" : "y") : ""; if (drag) stop(); }
      if (type === "drag" && drag && G.ix){ var x = G.ix(p.x); if (drag === "b") d.set(D.clamp(Math.round(x / Math.sqrt(v.n) * 20) / 20, 0, 1.5)); else { var z = drag === "y" ? -x : x; al.set(D.clamp(Math.round((v.bil ? 2 : 1) * (1 - ST.ncdf(v.bil ? Math.abs(z) : z)) * 200) / 2, 0.5, 20)); } lire(); }
      if (type === "up") drag = ""; render(); });
    /* ---- places des 100 études d'une situation : colonnes alignées sur le seuil, donc jamais une bille à cheval ---- */
    function places(sh, zc, bil, X, w, base){ if (!QZ){ QZ = []; for (var i = 0; i < NE; i++) QZ.push(ST.nppf((i + 0.5) / NE)); } var C = {}, xc = X(zc), xg = X(-zc), nm = Math.max(1, Math.floor((xc - xg) / w)), wm = (xc - xg) / nm;
      return QZ.map(function(z){ var x = sh + z, px = X(x), g = x > zc ? 1 : bil && x < -zc ? -1 : 0, j, cx; if (g === 1){ j = Math.floor((px - xc) / w); cx = xc + (j + 0.5) * w; } else if (g === -1){ j = Math.floor((xg - px) / w); cx = xg - (j + 0.5) * w; } else { var wl = bil ? wm : w; j = Math.floor((xc - px) / wl); cx = xc - (j + 0.5) * wl; } var q = C[g + "/" + j] = (C[g + "/" + j] || 0) + 1; return {x: cx, y: base - (q - 0.5) * w, q: q, g: g}; }); }
    function tete(ctx, W, big, small){ if (small) return D.head(ctx, W, big, small); var L = typeof big === "string" ? [[big]] : big, s = W < 420 ? 23 : 27; D.card(ctx, 10, 10, W - 20, 72); if (L.length === 1 && D.segW(ctx, L, s) > W - 46){ var m = L[0][0].split(" "), Z = ["", ""]; m.forEach(function(w){ Z[Z[1] || Z[0].length + w.length > L[0][0].length * 0.56 ? 1 : 0] += w + " "; }); Z.forEach(function(z, i){ D.fit(ctx, z.trim(), 24, 34 + 26 * i, W - 46, {s: 21.5, w: 800, a: "left"}); }); return; } while (s > 15 && D.segW(ctx, L, s) > W - 46) s -= 0.5; D.seg(ctx, L, 24, 47, s, "left"); }
    function poignee(ctx, x, y, col, T){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, 12, D.dk(ctx) ? "#0d1421" : "#ffffff"); ctx.restore(); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.2832); ctx.stroke(); ctx.fillStyle = cn; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(x + s * 8, y); ctx.lineTo(x + s * 2.2, y - 4.6); ctx.lineTo(x + s * 2.2, y + 4.6); ctx.closePath(); ctx.fill(); }); }); if (T != null) D.appel(ctx, x, y, 13, col, T); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, sh = v.d * Math.sqrt(v.n), zc = zde(v.a, v.bil), pw = v.bil ? (1 - ST.ncdf(zc - sh)) + ST.ncdf(-zc - sh) : 1 - ST.ncdf(zc - sh), be = 1 - pw, nul = v.d === 0, h = D.titre(t, TI), i;
      if (on) tete(ctx, W, h[1], h[2]); else if (nul) D.head(ctx, W, "Effet nul : H₀ est vraie", ["chaque « oui » du test est alors une fausse alarme", "chaque « oui » est une fausse alarme"]); else D.head(ctx, W, [["Puissance" + eg(pw), D.INK], [p1(pw), pw < 0.8 ? D.OTX : D.GREEN]], ["fausse alarme : α = " + p1(v.a) + " ; effet manqué : β" + eg(be) + p1(be), "α = " + p1(v.a) + " ; β" + eg(be) + p1(be)]);
      D.card(ctx, 10, 90, W - 20, 520); var L = 24, R = W - 24, x0 = -4, x1 = Math.max(6.6, sh + 4), X = function(z){ return L + (z - x0) / (x1 - x0) * (R - L); }, ux = (R - L) / (x1 - x0), HB = 144, B = [330, 556], lab = [148, 373], w = Math.min(14, 0.95 * Math.sqrt(ux * HB / 0.3989 / NE)), xs = X(zc), xg = X(-zc); G.x = xs; G.x2 = v.bil ? xg : null; G.ix = function(q){ return x0 + (q - L) / (R - L) * (x1 - x0); }; G.b = [X(sh), 346];
      /* ---- côté « oui » du seuil, sur toute la hauteur ---- */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(125,178,255,.08)" : "rgba(26,95,168,.06)"; ctx.fillRect(xs, 128, W - 11 - xs, B[1] - 128); if (v.bil) ctx.fillRect(11, 128, xg - 11, B[1] - 128); });
      var fo = [on ? (t < 7.8 ? 1 : t < 12 ? 1 - 0.72 * D.ease(D.u(t, 7.8, 8.3)) : 0.28 + 0.72 * D.ease(D.u(t, 12, 12.5))) : 1, on ? (t < 3.7 ? 1 : t < 7.8 ? 1 - 0.72 * D.ease(D.u(t, 3.7, 4.2)) : 0.28 + 0.72 * D.ease(D.u(t, 7.8, 8.3))) : 1], vu = [!on || t >= 3.7, !on || t >= 7.8];
      var K = [Math.round(W), ux.toFixed(2)].join("/"), cib = [places(0, zc, v.bil, X, w, B[0]), places(sh, zc, v.bil, X, w, B[1])]; if (!pos || K !== cle || saut){ pos = cib.map(function(L){ return L.map(function(o){ return [o.x, o.y]; }); }); cle = K; saut = false; } var mv = 0, kk = Math.min(1, (dt || 0.016) * 16);
      [0, 1].forEach(function(r){ var m = r ? sh : 0, b = B[r], col = r ? D.BLUE : "#5f6f86", P = []; ctx.save(); ctx.globalAlpha = fo[r]; for (i = 0; i <= 150; i++){ var z = x0 + (x1 - x0) * i / 150; P.push([X(z), b - HB * Math.exp(-(z - m) * (z - m) / 2)]); }
        D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(L, b); P.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(R, b); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, col), dk ? 0.16 : 0.10); ctx.fill(); });
        var qm = 0; cib[r].forEach(function(o){ qm = Math.max(qm, o.q); });
        cib[r].forEach(function(o, j){ var p = pos[r][j], dx = o.x - p[0], dy = o.y - p[1]; p[0] += dx * kk; p[1] += dy * kk; if (Math.abs(dx) + Math.abs(dy) > 0.6) mv = 1; var y = p[1], cl = !vu[r] ? (r ? D.BLUE : GB) : r && !nul ? (o.g ? D.GREEN : D.ORANGE) : (o.g ? D.RED : GB);
          if (on && t < 3.6){ var tl = -0.9 + 4 * (o.q - 1 + ((j * 0.618) % 1)) / (qm + 0.5), u = D.u(t, tl - 0.5, tl); if (u <= 0) return; y = D.lerp(b - HB + 2, y, u * u); }
          D.disc(ctx, p[0], y, w * 0.43, cl); });
        D.line(ctx, P, col, 2.6); D.raw(ctx, function(){ D.line(ctx, [[L, b], [R, b]], dk ? "#8a97aa" : "#5f6b7a", 1.5); });
        /* qui est vrai, et combien d'études de chaque côté */
        var s1 = mob ? 15.5 : 18, s2 = mob ? 14 : 17; D.fit(ctx, r ? (nul ? ["Effet réel nul : même cloche", "Effet réel nul"] : ["Si le médicament marche (effet " + D.nz(v.d, 2) + " σ)", "S'il marche (effet " + D.nz(v.d, 2) + " σ)"]) : ["Si le médicament ne fait rien (H₀ vraie)", "S'il ne fait rien (H₀ vraie)"], L, lab[r], R - L, {s: s1, w: 800, c: col, a: "left", halo: true});
        if (vu[r]){ var y2 = lab[r] + 24; if (!r || nul){ D.T(ctx, "correct : " + p1(1 - v.a), L, y2, {s: s2, w: 700, c: D.MUT, a: "left", halo: true}); D.fit(ctx, ["fausse alarme : α = " + p1(v.a), "alarme α = " + p1(v.a)], R, y2, mob ? 178 : 220, {s: s2, w: 800, c: D.RED, a: "right", halo: true}); } else { D.T(ctx, (mob ? "manqué : β" : "effet manqué : β") + eg(be) + p1(be), L, y2, {s: s2, w: 800, c: D.OTX, a: "left", halo: true}); D.T(ctx, "puissance" + eg(pw) + p1(pw), R, y2, {s: s2, w: 800, c: D.GREEN, a: "right", halo: true}); } } ctx.restore(); });
      /* ---- écart entre les deux cloches ---- */
      var ye = 346; D.raw(ctx, function(){ D.line(ctx, [[X(0), B[0]], [X(0), ye + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.2); }); var dp = on ? 9 : 19; if (sh > 0.25){ D.arrow(ctx, X(0), ye, X(sh), ye, D.BLUE, 2.4, 9); var te = D.sg(sh, 2) + D.nz(sh, 2), o = {s: mob ? 13.5 : 15, w: 800, c: D.BLUE, a: "left", halo: true}, tl2 = ["écart des cloches" + te, "écart" + te], pd = R - X(sh) - dp, pg = X(0) - L - 9, wt = D.tw(ctx, tl2[1], o.s, 800); if (pd >= wt) D.fit(ctx, tl2, X(sh) + dp, ye, pd, o); else if (pg >= wt){ o.a = "right"; D.fit(ctx, tl2, X(0) - 9, ye, pg, o); } else { o.a = "center"; o.hw = 9; D.T(ctx, tl2[1], (X(0) + X(sh)) / 2, ye, o); } }
      /* ---- axe ---- */
      var pa = D.nice((x1 - x0) / 9); for (i = Math.ceil(x0 / pa) * pa; i <= x1 - 0.2; i += pa){ var xx = X(i); D.raw(ctx, function(){ D.line(ctx, [[xx, B[1]], [xx, B[1] + 5]], dk ? "#8a97aa" : "#5f6b7a", 1.3); }); D.T(ctx, D.fx(i, 0), xx, B[1] + 16, {s: 13, w: 700, c: D.MUT}); } D.fit(ctx, ["résultat Z de chaque étude (1 point = 1 étude)", "résultat Z (1 point = 1 étude)"], R, B[1] + 38, R - L, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      /* ---- le seuil ---- */
      [xs].concat(v.bil ? [xg] : []).forEach(function(x){ [[122, lab[0] - 13], [B[0] - HB - 6, B[0]], [B[1] - HB - 6, B[1]]].forEach(function(z){ D.line(ctx, [[x, z[0]], [x, z[1]]], D.INK, 2.4, [7, 5]); }); }); var yh = 109, pl = xs - L - 18, pr = R - xs - 18; if (v.bil){ D.fit(ctx, ["oui", "oui"], Math.max(L + 2, xg - 18), yh, 60, {s: 14.5, w: 800, c: D.BLUE, a: xg - 18 < L + 30 ? "left" : "right"}); D.T(ctx, xs - xg > 130 ? "le test dit non" : xs - xg > 60 ? "non" : "", (xs + xg) / 2 - 6, yh, {s: 14.5, w: 800, c: D.MUT}); } else D.fit(ctx, pl > 104 ? ["le test dit non"] : ["non"], xs - 19, yh, pl, {s: 14.5, w: 800, c: D.MUT, a: "right"}); D.fit(ctx, pr > 104 ? ["le test dit oui"] : ["oui"], xs + 19, yh, pr, {s: 14.5, w: 800, c: D.BLUE, a: "left"});
      poignee(ctx, xs, yh, D.INK, on ? null : T0); if (!on) poignee(ctx, G.b[0], G.b[1], D.BLUE, T0 + 0.5); V.end(); if (mv) wake = Math.max(wake, 0.3);
      /* ---- cases et note ---- */
      var gl = on && (t >= 12 && t < 13.8 || t >= 17.9 && t < 19.8); ro.set(0, vu[0] && !gl ? D.fx(100 * v.a, 1) + " %" : "?"); ro.set(1, vu[1] && !gl ? (be < 0.0005 ? "< 0,1 %" : D.fx(100 * be, 1) + " %") : "?"); ro.set(2, vu[1] && !gl ? (pw > 0.9995 ? "> 99,9 %" : D.fx(100 * pw, 1) + " %") : "?"); ro.set(3, D.fx(sh, 2) + " (en unités de Z)");
      if (on && t < 7.8) nt("Chaque point est une étude de " + v.n + " patients ; les 100 points suivent la répartition attendue. Au-delà du seuil, le test rejette H₀ : il dit « oui, il y a un effet »."); else if (nul) nt("Effet réel nul : H₀ est vraie. La « puissance » affichée est alors égale à α, c'est le taux de faux positifs.", "warn"); else if (pw < 0.8) nt("Puissance inférieure à 80 % : l'étude risque de manquer un effet réel (erreur de 2e espèce). Augmente n, l'effet ou α.", "warn"); else nt("Puissance d'au moins 80 %, la valeur minimale couramment visée.", "ok"); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; saut = true; } drive(demo.t); render(dt); } else if ((wake -= dt) > 0 || drag) render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 us-c07-erreurs-alpha-beta-puissance> */

/* <v8 us-c07-taille-echantillon-puissance> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : les deux groupes de l'essai prennent place sur le terrain ; un effet deux fois plus petit remplit quatre fois plus de places */
var Q = D.Q, H = 620, CT = "#2f6fb8", CO = "#c2600a", PAS = 0.080, PB = 0.082;
SFA.sim({
  id:"us-c07-taille-echantillon-puissance", ch:"c07", tag:"Planifier une étude",
  titre:"Combien de sujets faut-il inclure ?",
  resume:"Les deux groupes d'un essai prennent place sur le terrain : 63 patients par groupe pour un effet moyen, 252 pour un effet deux fois plus petit.",
  but:"Choisis l'effet à détecter (différence divisée par l'écart-type), α et la puissance visée : le terrain se remplit avec le nombre de patients qu'il faut. Glisse le point rouge de la courbe pour changer l'effet, glisse la maquette pour la tourner.",
  aRetenir:"Une moyenne contre une référence : n = ((z<sub>1−α/2</sub> + z<sub>1−β</sub>)/d)². Deux groupes indépendants (même effectif, même écart-type) : n par groupe = 2·((z<sub>1−α/2</sub> + z<sub>1−β</sub>)/d)². Diviser l'effet par 2 multiplie n par 4.",
  piege:"Formule approchée (loi normale) : avec Student, il faut quelques sujets de plus pour les petits n. L'effet d doit être fixé avant l'étude, d'après ce qui est cliniquement important.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, mem = {}, sp = {}, drag = false, orb = Q.orbite(c), nv = 4, dv = 0.5, XM = 270;
    var d = k.slider("Effet à détecter d = différence/σ", 0.1, 1.5, 0.05, 0.5, "", stop), al = k.seg("Seuil α (bilatéral)", [[0.01, "1 %"], [0.05, "5 %"], [0.10, "10 %"]], 0.05, stop), pw = k.seg("Puissance visée", [[0.8, "80 %"], [0.9, "90 %"], [0.95, "95 %"]], 0.8, stop), pl = k.seg("Plan", [["1", "un échantillon"], ["2", "deux groupes"]], "2", stop);
    var demo = D.demo(k, function(){ al.set(0.05); pw.set(0.8); pl.set("2"); orb.remet(); drive(0); }), ro = k.readouts(["n minimal", "Total de sujets", "n si l'effet est 2 fois plus petit"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function power(nn, dd, a, p){ var z = ST.nppf(1 - a / 2), sh = dd * Math.sqrt(p === "2" ? nn / 2 : nn); return 1 - ST.ncdf(z - sh) + ST.ncdf(-z - sh); }
    function nreq(dd, a, w, p){ var f = (ST.nppf(1 - a / 2) + ST.nppf(w)) / dd; return Math.ceil((p === "2" ? 2 : 1) * f * f - 1e-9); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ nv = va(t, [[0.1, 4], [2.6, 15], [7.6, 15], [9.7, 63], [17, 63], [20.8, 252]]); dv = va(t, [[14.7, 0.5], [16.5, 0.25]]); d.set(Math.round(dv * 20) / 20); }
    var TI = [[0, "Combien de patients faut-il ?"],
      [3.4, [["15 par groupe : "], ["28 % de chances", "#c8372d"]], ["de détecter un effet moyen"]],
      [7.4, "On ajoute des patients"],
      [10, [["63 par groupe : "], ["80 % de chances", "#0f7a5c"]], ["l'objectif habituel d'un essai clinique"]],
      [14.4, "Et si l'effet est 2 fois plus petit ?"],
      [21.1, [["Il faut "], ["4 fois plus", "#c8372d"], [" de patients"]], ["252 par groupe pour garder 80 % de chances", "252 par groupe pour garder 80 %"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 12 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 22; if (orb.geste(type, p, p.y > G.y0 - 6)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.y0 - 6 ? "grab" : "default"; return; }
      if (type === "down" && h){ demo.stop(); drag = true; G.xm = A.xm; } if (drag && (type === "down" || type === "drag")){ var nn = Math.max(2, D.clamp((p.x - A.L) / (A.R - A.L), 0, 1) * G.xm), z = ST.nppf(1 - al.value / 2) + ST.nppf(+pw.value); d.set(D.clamp(Math.round(z * Math.sqrt((pl.value === "2" ? 2 : 1) / nn) * 20) / 20, 0.1, 1.5)); k.redraw(); } if (type === "up") drag = false; });
    /* places : quatre carrés de 7 × 9 = 63 places par groupe, remplis de l'avant vers l'arrière */
    function bloc(sg, ext, fond){ var L = [], i, j; for (j = 0; j < 9; j++) for (i = 0; i < 7; i++) L.push([sg * (0.10 + (ext ? 0.59 : 0) + i * PAS), 0.90 - (fond ? 0.76 : 0) - j * PB]); return L; }
    var PL = {g:[], t:[], u:[]}; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function(q){ PL.g = PL.g.concat(bloc(-1, q[0], q[1])); PL.t = PL.t.concat(bloc(1, q[0], q[1])); }); [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function(q){ PL.u = PL.u.concat(bloc(-1, q[0], q[1]), bloc(1, q[0], q[1])); });
    /* une personne, dessinée une fois puis recopiée */
    function pion(Y, r, col){ var s = Y.S * 1.16, w = Math.ceil(0.10 * s), h = Math.ceil(0.25 * s), m = document.createElement("canvas"); m.width = Math.ceil(w * 2 * r); m.height = Math.ceil((h + w) * r); var x = m.getContext("2d"); x._raw = true; x.scale(r, r); x.translate(w, h); var e = s / Y.S, rx = 0.034 * Y.rx * e, ry = 0.034 * Y.ry * e, hb = 0.118 * Y.vz * e, rs = 0.027 * Y.rx * e, rh = 0.036 * s;
      x.fillStyle = Y.n ? "rgba(0,8,20,.42)" : "rgba(40,50,70,.22)"; x.beginPath(); x.ellipse(0.014 * s, 0.014 * s, rx * 1.25, ry * 1.25, 0, 0, 6.2832); x.fill();
      x.fillStyle = D.lin(x, -rx, 0, rx, 0, [[0, D.shade(col, 0.02)], [0.34, D.shade(col, 0.24)], [0.7, D.shade(col, -0.08)], [1, D.shade(col, -0.30)]]); x.beginPath(); x.ellipse(0, 0, rx * 0.80, ry * 0.80, 0, 0, Math.PI); x.lineTo(-rs * 1.15, -hb * 0.72); x.bezierCurveTo(-rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 0.72); x.closePath(); x.fill();
      var y = -hb * 0.96 - rh * 0.62; x.beginPath(); x.arc(0, y, rh, 0, 6.2832); x.fillStyle = D.shade(col, -0.22); x.fill(); x.save(); x.clip(); x.fillStyle = D.shade(col, 0.16); x.beginPath(); x.arc(-rh * 0.2, y - rh * 0.22, rh * 0.96, 0, 6.2832); x.fill(); x.fillStyle = D.shade(col, 0.48); x.beginPath(); x.arc(-rh * 0.34, y - rh * 0.38, rh * 0.42, 0, 6.2832); x.fill(); x.restore(); return {c:m, x:w, y:h, w:m.width / r, h:m.height / r}; }
    var A1 = 1.30, B0 = -1.02, B1 = 1.02;
    function decor(x, Y, un){ var n = Y.n; Y.socle(x, -A1, A1, B0, B1, {sol:"beton", ep:0.14, pas:0.20});
      /* carrés de 63 places, tracés au sol, et une pastille par place */
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function(q){ [-1, 1].forEach(function(sg){ var P = bloc(sg, q[0], q[1]), a0 = Math.min(P[0][0], P[6][0]) - 0.048, a1 = Math.max(P[0][0], P[6][0]) + 0.048, b1 = P[0][1] + 0.05, b0 = P[62][1] - 0.05, col = un ? (n ? "#3a4d6b" : "#f3f6fa") : sg < 0 ? (n ? "#24426b" : "#dbe8f7") : (n ? "#56401f" : "#fbe8d2"); Y.poly(x, [[a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0]], col);
        P.forEach(function(z){ Y.disque(x, z[0], z[1], 0, 0.018, un ? (n ? "#566c8e" : "#c9d3df") : sg < 0 ? (n ? "#3a5f93" : "#aecbea") : (n ? "#80602f" : "#f0c795")); }); }); }); }
    /* écran : les deux populations et leur écart d */
    function ecran(x, Y, dd, un){ var n = Y.n, a0 = -0.86, L = 1.72, z0 = 0.13, hh = 0.56, b = -0.90; [-0.62, 0.62].forEach(function(a){ Y.boite(x, a - 0.02, b - 0.05, 0, 0.04, 0.10, z0, n ? "#3a4d6b" : "#8fa0b5"); }); Y.boite(x, a0 - 0.03, b - 0.045, z0 - 0.03, L + 0.06, 0.04, hh + 0.06, n ? ["#4d6a93", "#22324c", "#1b2a42"] : ["#5f7088", "#33445c", "#26364c"]);
      Y.plan(x, [a0, b - 0.004, z0 + hh], [L, 0, 0], [0, 0, -hh], function(g){ g.scale(0.01 / L, 0.01 / hh); var l = 100 * L, h = 100 * hh, sg = 20.5, cx = l / 2, X = function(v){ return cx + v * sg; }, K = h * 0.66; g.fillStyle = n ? "#101a2b" : "#ffffff"; g.fillRect(0, 0, l, h);
        [[-dd / 2, CT], [dd / 2, CO]].forEach(function(q){ var i, v; g.beginPath(); g.moveTo(X(q[0] - 3.3), h - 7); for (i = 0; i <= 60; i++){ v = -3.3 + 6.6 * i / 60; g.lineTo(X(q[0] + v), h - 7 - K * Math.exp(-v * v / 2)); } g.closePath(); g.globalAlpha = 0.34; g.fillStyle = n ? D.shade(q[1], 0.3) : q[1]; g.fill(); g.globalAlpha = 1; g.strokeStyle = n ? D.shade(q[1], 0.4) : q[1]; g.lineWidth = 1.5; g.stroke(); g.setLineDash([2.5, 2]); g.lineWidth = 1.1; g.beginPath(); g.moveTo(X(q[0]), h - 7); g.lineTo(X(q[0]), 6); g.stroke(); g.setLineDash([]); });
        g.strokeStyle = n ? "#8a97aa" : "#5f6b7a"; g.lineWidth = 1; g.beginPath(); g.moveTo(6, h - 7); g.lineTo(l - 6, h - 7); g.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), p = pl.value, un = p === "1", a = +al.value, w = +pw.value, dd = on ? dv : +d.value, N = nreq(dd, a, w, p), N2 = nreq(dd / 2, a, w, p), yc = G.y0 = mob ? 372 : 404, nb = Math.round(nv), cap = un ? 504 : 252, ec = [1, 2, 5, 10, 20].filter(function(z){ return (on ? 252 : N) / z <= cap; })[0] || 20, P0 = power(Math.max(1, on ? nb : N), dd, a, p), pc = Math.round(w * 100);
      Q.fond(ctx, c.W, c.H); var des = D.nz(dd, 2);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [[D.fx(N, 0) + (un ? " patients : " : " par groupe : ")], [pc + " % de chances", "#0f7a5c"]], ["de détecter un effet de " + des + " écart-type, au seuil de " + Math.round(a * 100) + " %", "de détecter un effet de " + des + " écart-type"]);
      var haut = mob ? 92 : 84, bas = yc - 14, SS = Math.min((W - 24) / 4.10, (bas - haut) / 2.80, 124), CY = haut + 1.58 * SS + Math.max(0, (bas - haut - 2.80 * SS) / 2), PT = [[-A1, B0], [A1, B0], [A1, B1], [-A1, B1], [-0.86, -0.9, 0.72], [0.86, -0.9, 0.72]], Y = Q.cadre(SS, W / 2 - 0.0 * SS, CY, dk, orb, PT, W, haut, bas), rt = ctx.getTransform().a;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "sol" + un, function(x){ decor(x, Y, un); }, orb);
        var ck = [Y.S.toFixed(2), orb.e.toFixed(3), dk, rt.toFixed(2)].join(); if (sp.k !== ck) sp = {k:ck, g:pion(Y, rt, dk ? "#5b93d8" : "#4a86c8"), t:pion(Y, rt, dk ? "#f0a050" : "#e8862a")};
        var L = [[0, -0.9, function(){ ecran(ctx, Y, dd, un); }]], m = nv / ec; function foule(P, s){ P.forEach(function(q, i){ var u = D.clamp((m - i) / (on ? 3 : 2), 0, 1); if (m - i >= 0.999 && m - i < 1.001) u = 1; if (i >= m - 1e-6) return; if (i <= m - 1 && Math.abs(m - Math.round(m)) < 0.02) u = 1; L.push([q[0], q[1], function(){ var z = Y.I(q[0], q[1], 0.26 * (1 - D.ease(u)) + 0.005 * Math.abs(Math.sin(T0 * 1.6 + i * 2.4))); ctx.save(); if (u < 1) ctx.globalAlpha *= Math.min(1, 0.25 + u); ctx.drawImage(s.c, z[0] - s.x, z[1] - s.y, s.w, s.h); ctx.restore(); }]); }); }
        if (un) foule(PL.u, sp.t); else { foule(PL.g, sp.g); foule(PL.t, sp.t); } Y.trie(ctx, L); });
      /* étiquettes */
      var f = mob ? 14 : 15, nn = D.fx(Math.max(1, nb), 0), e1 = Y.I(-0.5, 0.94, 0), e2 = Y.I(1.20, 0.30, 0), e0 = Y.I(0.30, -0.9, 0.69);
      Q.tag(ctx, W - 74, haut + (mob ? 6 : 14), [["effet à détecter", 0, f], [des + " écart-type", "#0f7a5c", f]], e0[0], e0[1], W);
      if (un) Q.tag(ctx, 62, bas - 34, [["patients", CO, f], [nn, CO, f + 3]], e1[0] , e1[1], W); else { Q.tag(ctx, 60, bas - 32, [["témoins", CT, f], [nn, CT, f + 3]], e1[0], e1[1], W); Q.tag(ctx, W - 58, bas - 32, [["traités", CO, f], [nn, CO, f + 3]], e2[0], e2[1], W); }
      if (ec > 1) D.T(ctx, "1 silhouette = " + ec + " patients", 18, haut + 2, {s:14, w:800, c:dk ? "#b9cdea" : "#2c5d96", a:"left"}); else if (!SFA.studio) orb.conseil(ctx, 96, haut + 4, T0);
      /* ---- carte : la puissance en fonction de n ---- */
      var xm = on ? XM : drag ? G.xm : Math.max(20, Math.ceil(Math.min(N2 * 1.10, N * 4.3) / 10) * 10), sx = D.nice(xm / (mob ? 4.2 : 6)), xt = [], i; for (i = 0; i <= xm + 1e-9; i += sx) xt.push([i, D.fx(i, 0)]);
      Q.carte(ctx, 14, yc, W - 28, H - yc - 14); var A = G.A = D.plot(ctx, {L:66, R:W - 38, T:yc + 42, B:H - 58, x0:0, x1:xm, y0:0, y1:1, xt:xt, yt:[[0, "0"], [0.5, "50 %"], [1, "100 %"]]}); A.xm = xm;
      D.T(ctx, mob ? "chances de détecter l'effet" : "chances de détecter l'effet (puissance)", 28, yc + 18, {s:14, w:800, c:D.MUT, a:"left"}); D.T(ctx, un ? "nombre de patients" : "patients par groupe", A.R + 8, A.B + 29, {s:14, w:700, c:D.MUT, a:"right"});
      function courbe(z, col, x1, dash, l){ var K = [], j; for (j = 0; j <= 120; j++){ var x = x1 * j / 120; K.push([A.X(x), A.Y(power(Math.max(x, 1e-6), z, a, p))]); } D.line(ctx, K, col, l || 3, dash); }
      D.line(ctx, [[A.L, A.Y(w)], [A.R, A.Y(w)]], "#0f7a5c", 1.6, [6, 4]);
      var X1 = on ? nb : N, px = A.X(Math.min(xm, X1)), py = A.Y(P0);
      if (on){ if (t > 14.7) courbe(0.5, dk ? "#5f7391" : "#a9b6c6", 63, [5, 4], 2.2); courbe(dd, D.BLUE, Math.max(1, X1)); if (t > 14.7) D.dot(ctx, A.X(63), A.Y(0.8), dk ? "#8fa5c4" : "#7c8a9c", 4.5); } else { courbe(dd / 2, dk ? "#5f7391" : "#a9b6c6", xm, [6, 4], 2.2); courbe(dd, D.BLUE, xm); if (N2 <= xm){ D.line(ctx, [[A.X(N2), A.B], [A.X(N2), A.Y(w)]], dk ? "#8fa5c4" : "#7c8a9c", 1.4, [4, 4]); D.dot(ctx, A.X(N2), A.Y(w), dk ? "#8fa5c4" : "#7c8a9c", 5); D.T(ctx, "effet ÷ 2 :", A.X(N2) - 9, A.Y(0.30), {s:14, w:800, c:D.MUT, a:"right"}); D.T(ctx, D.fx(N2, 0), A.X(N2) - 9, A.Y(0.30) + 18, {s:15, w:800, c:D.MUT, a:"right"}); } }
      D.line(ctx, [[px, A.B], [px, py]], D.RED, 1.6, [4, 4]); if (!on) D.appel(ctx, px, py, 9, D.RED, T0); D.dot(ctx, px, py, D.RED, 7.5);
      var tx = (on ? D.pc(P0, 0) : D.fx(N, 0)), dr = px > W - 92; D.T(ctx, tx, px + (dr ? -13 : 13), on && P0 > 0.7 && dr ? py - 15 : Math.min(py + 17, A.B - 13), {s:18, w:900, c:D.RED, a:dr ? "right" : "left", halo:true}); V.end();
      /* cases et note */
      var att = on && (t < 10 || t > 14.6 && t < 21.1), at2 = on && t < 21.1; ro.set(0, att ? "?" : D.fx(N, 0) + (un ? "" : " par groupe")); ro.set(1, att ? "?" : D.fx(un ? N : 2 * N, 0)); ro.set(2, at2 ? "?" : D.fx(N2, 0) + (un ? "" : " par groupe"));
      if (att) nt("Avec " + nn + " patients par groupe, un effet de " + des + " écart-type serait détecté (p < 0,05) dans " + D.pc(P0, 0) + " des essais : c'est la puissance. Valeurs d'exemple."); else nt((un ? "n = (" : "n par groupe = 2 × (") + "(" + D.fx(ST.nppf(1 - a / 2), 2) + " + " + D.fx(ST.nppf(w), 2) + ")/" + des + ")² ≈ " + D.fx((un ? 1 : 2) * Math.pow((ST.nppf(1 - a / 2) + ST.nppf(w)) / dd, 2), 1) + ", arrondi vers le haut : " + D.fx(N, 0) + ". Effet deux fois plus petit : " + (at2 ? "il en faudra plus." : D.fx(N2, 0) + ", soit environ 4 fois plus."), "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var N = nreq(+d.value, +al.value, +pw.value, pl.value), e = N - nv; nv = Math.abs(e) < 0.5 ? N : nv + e * Math.min(1, dt * 4); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c07-taille-echantillon-puissance> */

/* <v8 us-c07-pvaleur-grands-echantillons> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la foule des patients grandit devant un grand tensiomètre ; l'intervalle se resserre, la baisse reste de 1 mmHg, loin de la zone utile */
var Q = D.Q, H = 620, SIG = 15, MX = 400, GRIS = "#6b7888", ORA = "#d9650f", VER = "#0f7a5c", BLE = "#1a5fa8";
var A1 = 1.3, B0 = -0.62, B1 = 0.62, TA = -1.06, TL = 1.72, TB = -0.50, TZ = 0.07, TH = 1.34, MM = 0.036;   /* socle ; tableau : début, largeur, plan, pied, hauteur ; hauteur d'un mmHg */
SFA.sim({
  id: "us-c07-pvaleur-grands-echantillons", ch: "c07", tag: "Original · significatif ≠ pertinent",
  titre: "Significatif… mais utile ? Le poids de n",
  resume: "Un effet cliniquement négligeable devient « hautement significatif » quand n devient énorme.",
  but: "Un médicament baisse la pression de Δ mmHg en moyenne (σ = 15 mmHg : écart-type des baisses, d'un patient à l'autre). Fais croître n sur la règle du bas : l'intervalle se resserre autour de Δ et s'éloigne de 0 (« significatif »), alors que l'effet ne change pas. Compare-le à la zone verte, celle de la pertinence clinique. Glisse le niveau « après » pour changer Δ ; glisse la maquette pour la tourner.",
  aRetenir: "p dépend de l'effet ET de n (statistique z = Δ√n/σ). La significativité statistique ne dit rien de l'importance de l'effet : il faut lire l'estimation de l'effet et son intervalle de confiance.",
  piege: "« p &lt; 0,001 » ne signifie pas « effet important ». À l'inverse, un effet important peut être non significatif si n est trop petit.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, G = {}, mem = {}, drag = "", orb = Q.orbite(c), sp = {k: ""}, N = 100, dv = 1;
    var dl = k.slider("Effet réel Δ", 0.2, 10, 0.1, 1, "mmHg", stop), ln = k.slider("log₁₀ n  (n de 10 à 100 000)", 1, 5, 0.05, 2, "", stop), cl = k.slider("Seuil de pertinence clinique", 1, 10, 0.5, 5, "mmHg", stop);
    var demo = D.demo(k, function(){ dl.set(1); cl.set(5); orb.remet(); drive(0); }), ro = k.readouts(["n", "z", "p-valeur", "IC 95 % de l'effet", "Verdict"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var l = va(t, [[8.4, 2], [11, 3], [15.4, 3], [17.8, 4]]); N = Math.round(Math.pow(10, l)); dv = D.ease(D.u(t, 0.5, 2)); l = Math.round(l * 20) / 20; if (Math.abs(ln.value - l) > 1e-6) ln.set(l); }
    var TI = [[0, "Un résultat significatif est-il utile ?"],
      [3.8, [["100 patients : ", 0], ["non significatif", GRIS]], ["l'intervalle contient 0 : peut-être aucun effet"]],
      [8.2, [["1 000 patients : ", 0], ["?", ORA]]], [11.2, [["1 000 patients : ", 0], ["significatif", ORA]], ["l'intervalle ne contient plus 0 : p ≈ 0,035"]],
      [15.2, [["10 000 patients : ", 0], ["?", ORA]]], [18, [["10 000 patients : ", 0], ["très significatif", ORA]], ["p < 0,0001, et la baisse est toujours de 1 mmHg", "p < 0,0001, toujours 1 mmHg de baisse"]],
      [22.6, [["Significatif, ", 0], ["mais pas utile", "#c8372d"]], ["1 mmHg de baisse, alors qu'il en faudrait au moins 5", "1 mmHg de baisse, il en faudrait 5"]]];
    /* ---- places des patients : rangées serrées, les premiers près du tableau ---- */
    var PL = (function(){ var L = [], i, j, r = ST.rng(91); for (j = 0; j < 13; j++) for (i = 0; i < 32; i++) L.push({a: -1.2 + 2.4 * i / 31 + (r() - 0.5) * 0.02, b: -0.24 + 0.78 * j / 12 + (r() - 0.5) * 0.014, ph: r() * 6.28, s: Math.floor(r() * 3), w: 0}); L.forEach(function(e){ e.w = Math.hypot(e.a * 0.75, (e.b + 0.05) * 1.5) + r() * 0.10; }); L.sort(function(x, y){ return x.w - y.w; }); return L.slice(0, MX); })();
    function parSil(n){ return n <= 10000 ? 25 : 250; }
    /* ---- gestes : règle de n, niveau « après », rotation ---- */
    c.pointer(function(type, q){ var p = V.pt(q), nA = G.g && Math.hypot(p.x - G.g[0], p.y - G.g[1]) < 24, nR = G.r && p.y > G.r.y - 22 && p.y < G.r.y + 30 && p.x > G.r.L - 16 && p.x < G.r.R + 16; if (orb.geste(type, p, nA || p.y > (G.yc || 440) - 6)) return;
      if (type === "move"){ c.cv.style.cursor = nA ? "ns-resize" : nR ? "ew-resize" : p.y < (G.yc || 440) ? "grab" : "default"; return; }
      if (type === "down"){ drag = nA ? "d" : nR ? "n" : ""; if (drag) stop(); } if (type === "up"){ drag = ""; return; } if (!drag || type !== "down" && type !== "drag") return;
      if (drag === "n") ln.set(D.clamp(Math.round((1 + 4 * (p.x - G.r.L) / (G.r.R - G.r.L)) * 20) / 20, 1, 5)); else if (type === "drag") dl.set(D.clamp(Math.round((p.y - G.y140) / G.pmm * 10) / 10, 0.2, 10)); });
    /* ---- dessins de la maquette ---- */
    function pion(Y, r, col){ var e = 0.82, w = Math.ceil(0.16 * Y.S), h = Math.ceil(0.28 * Y.S), m = document.createElement("canvas"); m.width = Math.ceil(w * 2 * r); m.height = Math.ceil((h + w) * r); var x = m.getContext("2d"); x._raw = true; x.scale(r, r); x.translate(w, h); x.scale(e, e); var s = Y.S, rx = 0.036 * Y.rx, ry = 0.036 * Y.ry, hb = 0.128 * Y.vz, rs = 0.029 * Y.rx, rh = 0.036 * s;
      x.fillStyle = Y.n ? "rgba(0,8,20,.42)" : "rgba(40,50,70,.22)"; x.beginPath(); x.ellipse(0.016 * s, 0.016 * s, rx * 1.35, ry * 1.35, 0, 0, 6.2832); x.fill();
      x.fillStyle = D.lin(x, -rx, 0, rx, 0, [[0, D.shade(col, 0.02)], [0.34, D.shade(col, 0.24)], [0.7, D.shade(col, -0.08)], [1, D.shade(col, -0.30)]]); x.beginPath(); x.ellipse(0, 0, rx * 0.80, ry * 0.80, 0, 0, Math.PI); x.lineTo(-rs * 1.15, -hb * 0.72); x.bezierCurveTo(-rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 1.06, rs * 1.15, -hb * 0.72); x.closePath(); x.fill();
      var y = -hb * 0.96 - rh * 0.62; x.beginPath(); x.arc(0, y, rh, 0, 6.2832); x.fillStyle = D.shade(col, -0.20); x.fill(); x.save(); x.clip(); x.fillStyle = D.shade(col, 0.20); x.beginPath(); x.arc(-rh * 0.2, y - rh * 0.22, rh * 0.96, 0, 6.2832); x.fill(); x.fillStyle = D.shade(col, 0.5); x.beginPath(); x.arc(-rh * 0.34, y - rh * 0.38, rh * 0.42, 0, 6.2832); x.fill(); x.restore(); return {c: m, x: w, y: h, w: m.width / r, h: m.height / r}; }
    function sol(x, Y){ var n = Y.n; Y.socle(x, -A1, A1, B0, B1, {sol: n ? "#2b3c57" : "#e6ebf1", ep: 0.14}); PL.forEach(function(e){ Y.disque(x, e.a, e.b, 0, 0.011, n ? "#4b6288" : "#b6c2d1"); }); }
    /* tableau : deux colonnes sur la même échelle, de 120 à 150 mmHg ; u = 1 centième de la maquette */
    var yP = function(p){ return 21 + (150 - p) * MM * 100; };
    function tableau(ctx, Y, dd, lo, hi, col, vic, mob){ var n = Y.n, cv = cl.value, h = TH * 100, w = TL * 100;
      [0.05, 0.10, 0.15].forEach(function(e){ Y.poly(ctx, [[TA - 0.02, TB - 0.05, 0], [TA + TL + 0.02 + e * 0.4, TB - 0.05, 0], [TA + TL + 0.04 + e * 0.5, TB + e, 0], [TA + 0.02, TB + e, 0]], n ? "#000814" : "#34506f", n ? 0.2 : 0.10); }); [0.16, TL - 0.22].forEach(function(z){ Y.boite(ctx, TA + z, TB - 0.06, 0, 0.06, 0.14, TZ, n ? "#3a4d6e" : "#7c8ca1"); });
      Y.boite(ctx, TA - 0.03, TB - 0.07, TZ - 0.02, TL + 0.06, 0.07, TH + 0.04, n ? ["#6f87ad", "#3c5175", "#2b3c59"] : ["#ffffff", "#8fa3bb", "#71859e"]);
      Y.plan(ctx, [TA, TB + 0.001, TZ + TH], [TL, 0, 0], [0, 0, -TH], function(x){ x.scale(1 / w, 1 / h); x.fillStyle = n ? "#1a2940" : "#fbfcfe"; x.fillRect(0, 0, w, h);
        /* zone utile, sous 140 − seuil */
        x.fillStyle = n ? "rgba(56,199,147,.24)" : "rgba(31,154,115,.20)"; x.fillRect(96, yP(140 - cv), w - 96, yP(120) - yP(140 - cv)); x.fillStyle = n ? "#38c793" : "#1f9a73"; x.fillRect(96, yP(140 - cv) - 0.6, w - 96, 1.2);
        /* échelle */
        x.textBaseline = "middle"; x.textAlign = "center"; for (var p = 120; p <= 150; p++){ var g = p % 10 === 0 ? 7 : p % 5 === 0 ? 5 : 2.6; x.fillStyle = n ? "#8fa5c4" : "#8492a6"; x.fillRect(46, yP(p) - 0.3, g, 0.7); x.fillRect(96 - g, yP(p) - 0.3, g, 0.7); } x.font = D.font(13.5, 800); x.fillStyle = n ? "#dce7f7" : "#33445c"; [120, 130, 140, 150].forEach(function(p){ x.fillText(p, 71, yP(p) + (p === 120 ? -3 : 0)); });
        x.font = D.font(14, 800); x.fillText("avant", 30, 8); x.fillText("après", 112, 8); x.fillStyle = n ? "#5fe0b0" : VER; x.fillText("utile", 149, (yP(140 - cv) + yP(120)) / 2 + 1);
        /* tubes */
        [[30, 140, n ? "#9db2cf" : "#7f92aa"], [112, 140 - dd, n ? "#5b9bea" : BLE]].forEach(function(q){ x.fillStyle = n ? "#0f1b2e" : "#e4ebf3"; x.fillRect(q[0] - 9, yP(150) - 2, 18, yP(120) - yP(150) + 6); x.fillStyle = D.lin(x, q[0] - 9, 0, q[0] + 9, 0, [[0, D.shade(q[2], -0.12)], [0.3, D.shade(q[2], 0.35)], [0.6, q[2]], [1, D.shade(q[2], -0.25)]]); x.fillRect(q[0] - 9, yP(q[1]), 18, yP(120) + 4 - yP(q[1])); x.strokeStyle = n ? "#6f87ad" : "#9aabc0"; x.lineWidth = 1; x.strokeRect(q[0] - 9, yP(150) - 2, 18, yP(120) - yP(150) + 6); });
        /* niveau « avant » reporté */
        x.strokeStyle = n ? "#eef4ff" : "#13233a"; x.lineWidth = 1.2; x.setLineDash([4, 2.6]); x.beginPath(); x.moveTo(39, yP(140)); x.lineTo(58, yP(140)); x.moveTo(84, yP(140)); x.lineTo(w - 4, yP(140)); x.stroke(); x.setLineDash([]);
        /* intervalle de confiance, à droite du tube */
        if (vic > 0.01){ var m = 140 - dd, y0 = yP(D.clamp(m + (hi - lo) / 2 * vic, 120, 150)), y1 = yP(D.clamp(m - (hi - lo) / 2 * vic, 120, 150)); x.fillStyle = col; x.fillRect(126, y0, 5, Math.max(1, y1 - y0)); x.fillRect(122.5, y0 - 0.9, 12, 1.8); x.fillRect(122.5, y1 - 0.9, 12, 1.8); } }); }
    function pt(p){ return p < 0.0001 ? "p < 0,0001" : "p ≈ " + D.fx(p, p < 0.001 ? 4 : 3); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), yc = 448, n = on ? N : Math.round(Math.pow(10, ln.value)), DL = +dl.value, cv = +cl.value, z = DL * Math.sqrt(n) / SIG, p = 2 * (1 - ST.ncdf(z)), hw = 1.96 * SIG / Math.sqrt(n), lo = DL - hw, hi = DL + hw, sig = p < 0.05, ut = lo >= cv ? 1 : hi < cv ? -1 : 0, col = sig ? (ut === 1 ? VER : ORA) : GRIS, vic = on ? D.ease(D.u(t, 3, 3.8)) : 1, dd = on ? DL * dv : DL, per = n < 25 ? n : parSil(n); G.yc = yc; if (orb.a > 0.36) orb.a = 0.36;   /* au-delà, on verrait le tableau par la tranche */
      if (on && !dv && vic) vic = 0; Q.fond(ctx, c.W, c.H); var fn = function(v, d){ return D.fx(v, d); };
      if (on && mob && t < 3.8) D.raw(ctx, function(){ D.T(ctx, "Un résultat significatif", W / 2, 30, {s: 24, w: 900, c: dk ? "#ffffff" : "#10305c"}); D.T(ctx, "est-il utile ?", W / 2, 59, {s: 24, w: 900, c: dk ? "#ffffff" : "#10305c"}); }); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, sig ? [["Significatif", ut === 1 ? VER : ORA], ut === 1 ? [" et utile", VER] : ut ? [", mais pas utile", "#c8372d"] : [", peut-être utile", 0]] : ut ? [["Ni significatif, ", 0], ["ni utile", GRIS]] : [["Non significatif : ", GRIS], ["on ne sait pas", 0]], [fn(n, 0) + " patients, " + pt(p) + ", baisse de " + D.nz(DL, 1) + " mmHg", pt(p) + ", baisse de " + D.nz(DL, 1) + " mmHg"]);
      var SS = Math.min((W - 22) / 3.37, 109), cyb = 84 + 2.20 * SS, CY = cyb + Math.max(0, yc - 12 - (cyb + 1.10 * SS)) * 0.6, Y = Q.cadre(SS, W / 2, CY, dk, orb, [[-A1, B0, 0], [A1, B0, 0], [A1, B1, -0.14], [-A1, B1, -0.14], [A1, B0, -0.14], [-A1, B0, -0.14], [TA, TB, TZ + TH + 0.03], [TA + TL, TB, TZ + TH + 0.03]], W, 82, yc - 10), rt = ctx.getTransform().a;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "sol", function(x){ sol(x, Y); }); tableau(ctx, Y, dd, lo, hi, dk ? D.nt(ctx, col) : col, vic, mob);
        var ck = [Y.S.toFixed(2), orb.e.toFixed(3), dk, rt.toFixed(2)].join(); if (sp.k !== ck) sp = {k: ck, L: (dk ? ["#5b93d8", "#7fb0ea", "#4377b8"] : ["#4a86c8", "#6fa0d8", "#3a6ca8"]).map(function(q){ return pion(Y, rt, q); })};
        var nb = D.clamp(n / per, 1, MX), L = PL.slice(0, Math.ceil(nb)); L.forEach(function(e, i){ e.p = Y.prof(e.a, e.b); e.i = i; }); L.sort(function(x, y){ return x.p - y.p; }); L.forEach(function(e){ var u = D.clamp(nb - e.i, 0, 1), s = sp.L[e.s], q = Y.I(e.a, e.b, (1 - u) * 0.3 * (nb < 399 ? 1 : 0) + 0.008 * Math.abs(Math.sin(T0 * 1.7 + e.ph))); ctx.save(); ctx.globalAlpha *= 0.3 + 0.7 * u; ctx.drawImage(s.c, q[0] - s.x, q[1] - s.y, s.w, s.h); ctx.restore(); }); });
      /* niveau « après » : poignée */
      var la = TA + 1.12, g0 = Y.I(la, TB, TZ + TH - yP(140) / 100), ga = Y.I(la, TB, TZ + TH - yP(140 - dd) / 100); G.y140 = g0[1]; G.pmm = MM * Y.vz; G.g = ga; if (!on){ D.raw(ctx, function(){ D.disc(ctx, ga[0], ga[1], 8, dk ? "#0d1421" : "#ffffff"); ctx.strokeStyle = dk ? "#8fc0ff" : BLE; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(ga[0], ga[1], 8, 0, 6.2832); ctx.stroke(); }); D.appel(ctx, ga[0], ga[1], 9, D.BLUE, T0); }
      /* étiquettes */
      var f = mob ? 14 : 15.5, tr = Y.I(TA + TL, TB, TZ + TH), ef = Y.I(TA + TL + 0.03, TB, TZ + TH - yP(140 - dd) / 100); if (!on || t > 2) { ctx.save(); ctx.globalAlpha = on ? D.u(t, 2, 2.4) : 1; Q.tag(ctx, tr[0] + (mob ? 46 : 62), D.clamp(tr[1] - 6, 116, 200), [["baisse", BLE, mob ? 13 : 14.5], [D.nz(DL, 1) + " mmHg", BLE, f]].concat(!on || t >= 3.8 ? [[pt(p), col, mob ? 13.5 : 15]] : []), ef[0], ef[1], W); ctx.restore(); }
      Q.tag(ctx, 10, yc - 36, [[fn(n, 0) + " patients", "#10305c", f], ["1 silhouette = " + per, "#4d6a8c", 12.5]], null, null, W); if (!SFA.studio) orb.conseil(ctx, W - 92, yc - 22, T0);
      /* ---- carte : l'effet et son intervalle, face à 0 et à la zone utile ---- */
      var x0 = 12, w0 = W - 24, L = 28, R = W - 28, X = function(v){ return L + (v + 4) / 16 * (R - L); }, ya = yc + 92, yb = yc + 60; Q.carte(ctx, x0, yc, w0, H - yc - 10); D.T(ctx, mob ? "effet mesuré et intervalle à 95 %" : "effet mesuré et son intervalle de confiance à 95 %", 26, yc + 17, {s: 14, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(56,199,147,.20)" : "rgba(31,154,115,.15)"; ctx.fillRect(X(cv), yc + 32, R + 6 - X(cv), ya - yc - 32); D.line(ctx, [[X(cv), yc + 32], [X(cv), ya]], dk ? "#38c793" : "#1f9a73", 2); D.line(ctx, [[L - 6, ya], [R + 6, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.5); for (var v = -4; v <= 12; v += 2) D.line(ctx, [[X(v), ya], [X(v), ya + 4]], dk ? "#8a97aa" : "#5f6b7a", 1.3); });
      [-4, 0, 4, 8, 12].forEach(function(v){ D.T(ctx, D.fx(v, 0) + (v === 12 ? "" : ""), X(v), ya + 14, {s: 13, w: 700, c: D.MUT}); }); D.T(ctx, "mmHg", X(10), ya + 14, {s: 13, w: 700, c: D.MUT}); D.line(ctx, [[X(0), yc + 30], [X(0), ya]], D.INK, 2, [6, 4]); D.fit(ctx, ["zone utile", "utile"], R, yc + 43, R - X(cv) - 6, {s: 14, w: 800, c: VER, a: "right"}); D.fit(ctx, "aucun effet", X(0) - 7, yc + 43, X(0) - 28, {s: 14, w: 700, c: D.MUT, a: "right"});
      if (vic > 0.02) D.barre(ctx, X(DL - hw * vic), X(DL + hw * vic), yb + 8, L - 2, R + 2, col, 7, 9); D.dot(ctx, X(dd), yb + 8, col, vic > 0.5 ? D.clamp((X(hw) - X(0)) * 0.55, 3.4, 7) : 7);
      if (on && t > 22.8){ ctx.save(); ctx.globalAlpha = D.u(t, 22.8, 23.3); D.arrow(ctx, X(hi) + 7, yb + 8, D.lerp(X(hi) + 20, X(cv) - 3, D.ease(D.u(t, 22.8, 23.8))), yb + 8, "#c8372d", 2.6, 10); D.fit(ctx, ["il manque 4 mmHg", "il manque 4", "manque 4"], (X(DL) + X(cv)) / 2, yc + 43, X(cv) - X(0) - 14, {s: 14, w: 800, c: "#c8372d"}); ctx.restore(); }
      /* ---- règle de n, échelle logarithmique ---- */
      var yr = yc + 131, Lr = mob ? 62 : 70, Rr = W - 46; G.r = {y: yr, L: Lr, R: Rr}; D.T(ctx, "n", 30, yr, {s: 17, w: 800, a: "left"}); D.raw(ctx, function(){ D.line(ctx, [[Lr, yr], [Rr, yr]], dk ? "#3a5580" : "#cbd6e3", 6); }); var xn = Lr + (Rr - Lr) * (Math.log(n) / Math.LN10 - 1) / 4; D.line(ctx, [[Lr, yr], [xn, yr]], D.BLUE, 6); for (var i = 1; i <= 5; i++) D.T(ctx, D.fx(Math.pow(10, i), 0), Lr + (Rr - Lr) * (i - 1) / 4, yr + 18, {s: 13, w: 700, c: D.MUT}); if (!on) D.appel(ctx, xn, yr, 9, D.BLUE, T0 + 0.5); D.dot(ctx, xn, yr, D.BLUE, 8); V.end();
      /* ---- cases et note ---- */
      var fini = !on || t >= 3.8 && !(t >= 8.2 && t < 11.2) && !(t >= 15.2 && t < 18); ro.set(0, fn(n, 0)); ro.set(1, fini ? D.fx(z, 2) : "?"); ro.set(2, fini ? (p < 0.0001 ? "&lt; 0,0001" : D.fx(p, 4)) : "?"); ro.set(3, fini ? "[" + D.fx(lo, 2) + " ; " + D.fx(hi, 2) + "]" : "?"); ro.set(4, fini ? (sig ? "significatif" : "non significatif") + ", " + (ut === 1 ? "pertinent" : ut ? "négligeable" : "pertinence incertaine") : "?");
      nt(!fini ? (t < 4 ? "On mesure la pression des mêmes patients avant et après le médicament : en moyenne, elle baisse de 1 mmHg. Valeurs d'exemple. Modèle simplifié : pas de groupe témoin, et l'étude mesure exactement l'effet réel." : "L'effet reste le même : seul le nombre de patients augmente, et l'intervalle se resserre comme 1/√n.") : sig && ut < 0 ? "Statistiquement significatif mais cliniquement négligeable : l'effet de " + D.fx(DL, 1) + " mmHg est sous le seuil de " + D.fx(cv, 1) + " mmHg, et tout l'intervalle aussi. Un tout petit effet devient « significatif » dès que n est grand." : sig && ut ? "Significatif et pertinent : l'IC exclut 0 et se trouve tout entier au-dessus du seuil clinique de " + D.fx(cv, 1) + " mmHg." : sig ? "Significatif : l'IC exclut 0. Mais il contient le seuil de " + D.fx(cv, 1) + " mmHg : on ne sait pas encore si l'effet est utile, il faut plus de patients." : ut ? "Ni significatif ni pertinent : l'IC contient 0 et reste sous le seuil clinique de " + D.fx(cv, 1) + " mmHg." : "Non significatif, mais l'IC contient aussi le seuil clinique : n est trop petit pour conclure (étude sous-puissante).", sig && ut < 1 ? "warn" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c07-pvaleur-grands-echantillons> */

/* <v8 us-c07-tests-multiples-p-hacking> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style labo épuré : une plaque de 20 puits (un puits = un critère testé), lue puits par puits, puis la même étude refaite 100 fois */
var H = 620, RG = "#c8372d", GR = "#0f7a5c", KG = 5413 * 7919, B0 = 22 * 65537 + 20;
SFA.sim({
  id:"us-c07-tests-multiples-p-hacking", ch:"c07", tag:"Original · P1",
  titre:"20 tests, 1 découverte : les faux positifs s'accumulent",
  resume:"Vingt critères testés, aucun vrai effet : sur 100 études pareilles, 64 annoncent pourtant une « découverte ».",
  but:"Aucun critère n'est réellement associé à l'issue (H₀ vraie partout). Chaque puits de la plaque est un critère testé : il rougit si p passe sous le seuil. Clique une des 100 études pour la lire, glisse le point du graphe pour changer le nombre de tests, puis active la correction de Bonferroni.",
  aRetenir:"Pour m tests indépendants au seuil α, P(au moins un faux positif) = 1 − (1 − α)<sup>m</sup> ; pour m = 20 et α = 5 %, elle vaut 64 %. Bonferroni teste chaque critère au seuil α/m, ce qui ramène ce risque à environ α (au prix d'une puissance moindre).",
  piege:"Annoncer seulement le critère « significatif » parmi 20 testés (p-hacking) est trompeur : il faut déclarer tous les tests effectués, et corriger le seuil.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29, T0 = 0, G = {}, drag = false, wake = 5, cur = 0, lu = 1e9, sel = -1, ST100 = [];
    var m = k.slider("Nombre de tests m", 1, 100, 1, 20, "", function(){ stop(); sel = -1; }), al = k.seg("Seuil α", [[0.01, "1 %"], [0.05, "5 %"], [0.10, "10 %"]], 0.05, stop), bf = k.toggle("Correction de Bonferroni (seuil α/m)", false, stop);
    k.button("Nouvelle étude (révélation une à une)", function(){ stop(); cur = (cur + 1) % 100; lu = 0; sel = -1; wake = 12; }, true);
    var demo = D.demo(k, function(){ m.set(20); al.set(0.05); bf.set(false); cur = 0; sel = -1; lu = 1e9; drive(0); }), ro = k.readouts(["Seuil appliqué à chaque test", "Tests « significatifs » ici", "Risque d'au moins 1 faux positif", "Observé sur 100 études"]), nt = D.note(k);
    function stop(){ if (demo.on){ cur = 0; lu = 1e9; } demo.stop(); wake = 2; }
    (function(){ for (var j = 0; j < 100; j++){ var r = ST.rng((B0 + j * KG) >>> 0), p = [], i; for (i = 0; i < 100; i++) p.push(r()); ST100.push(p); } })();
    function drive(t){ bf.set(t >= 19.6); }
    /* état de la démo : seuil, études faites, étude lue, puits lus */
    function etat(){ var M = +m.value, a = +al.value, o = {M:M, a:a, th:bf.value ? a / M : a, fait:100, j:cur, lu:lu, on:demo.on, t:demo.t}; if (!demo.on) return o; var t = demo.t; o.th = a * Math.pow(M, -D.ease(D.u(t, 19.6, 21))); o.j = t < 9.4 || t > 14 ? 0 : Math.min(99, 7 * Math.floor((t - 9.4) / 0.32)); o.fait = t < 9.4 ? 0 : Math.round(100 * D.u(t, 9.4, 14)); o.lu = t < 9.4 ? lecture(t) : 1e9; return o; }
    /* lecture puits par puits : on s'attarde sur le 5e */
    function lecture(t){ return t < 3.9 ? D.u(t, 0.3, 3.9) * 5 : t < 5 ? 5 : 5 + 15.2 * D.u(t, 5, 8.6); }
    var TI = [[0, "Combien de fausses découvertes ?"],
      [4.2, [["Critère n° 5 : "], ["p ≈ 0,02", RG]], ["« significatif »… et pourtant c'est un hasard", "« significatif », mais c'est un hasard"]],
      [9.2, "On refait l'étude 100 fois"],
      [14.3, [["64 études sur 100", RG], [" se trompent"]], ["elles annoncent au moins une fausse découverte"]],
      [19.2, "Un seuil 20 fois plus strict", ["p < 0,0025 au lieu de 0,05 : correction de Bonferroni", "p < 0,0025 au lieu de 0,05 (Bonferroni)"]],
      [23.4, [["De 64 à "], ["5 études sur 100", GR]], ["plus tu testes, plus tu dois durcir le seuil", "plus tu testes, plus tu durcis le seuil"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = null, i; if (!A) return; wake = 6; if (p.x > A.L - 12 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 20) h = "m"; else if (G.E && D.inBox(G.E, p)) h = "e"; else if (G.P) for (i = 0; i < G.P.length; i++) if (Math.hypot(p.x - G.P[i][0], p.y - G.P[i][1]) < G.r + 3){ h = "p" + i; break; }
      if (type === "move"){ c.cv.style.cursor = h === "m" ? "ew-resize" : h ? "pointer" : "default"; return; } if (type === "down" && h){ stop(); if (h === "m") drag = true; else if (h === "e"){ cur = D.clamp(Math.floor((p.y - G.E[1]) / G.cs), 0, 9) * 10 + D.clamp(Math.floor((p.x - G.E[0]) / G.cs), 0, 9); lu = 1e9; sel = -1; } else sel = sel === +h.slice(1) ? -1 : +h.slice(1); }
      if (drag && (type === "down" || type === "drag")){ m.set(D.clamp(Math.round(A.ix(p.x)), 1, 100)); lu = 1e9; sel = -1; } if (type === "up") drag = false; if (h || drag) k.redraw(); });
    function pf(v){ return v < 0.0005 ? "< 0,001" : v < 0.01 ? D.fx(v, 3) : D.fx(v, 2); }
    /* ---- plaque de puits ---- */
    function plaque(ctx, x, y, w, h, dk){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(25,45,75,.28)"; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8; function ct(d){ var a = x + d, b = y + d, e = x + w - d, f = y + h - d, r = 13 - d, n = 20 - d * 0.6; ctx.beginPath(); ctx.moveTo(a + n, b); ctx.lineTo(e - r, b); ctx.arcTo(e, b, e, b + r, r); ctx.lineTo(e, f - r); ctx.arcTo(e, f, e - r, f, r); ctx.lineTo(a + n, f); ctx.lineTo(a, f - n); ctx.lineTo(a, b + n); ctx.closePath(); }
      ct(0); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#3c4f6e"], [1, "#22314a"]] : [[0, "#ffffff"], [1, "#ccd6e2"]]); ctx.fill(); ctx.restore(); ct(6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#26364f"], [1, "#2d3f5c"]] : [[0, "#e6ecf3"], [1, "#f5f8fb"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(170,195,235,.20)" : "rgba(60,80,110,.16)"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function puits(ctx, x, y, r, e, col, dk){ D.raw(ctx, function(){ D.disc(ctx, x, y + r * 0.10, r * 1.09, dk ? "rgba(190,215,250,.16)" : "#ffffff"); D.disc(ctx, x, y, r * 1.05, dk ? "#131f33" : "#b3c0d0"); D.disc(ctx, x, y + r * 0.04, r, dk ? "#1a2940" : "#dfe6ee");
      if (e > 0){ ctx.save(); ctx.globalAlpha *= e; ctx.fillStyle = D.rad(ctx, x - r * 0.25, y - r * 0.3, 0, r * 1.5, [[0, D.shade(col, 0.34)], [0.55, col], [1, D.shade(col, -0.28)]]); ctx.beginPath(); ctx.arc(x, y + r * 0.03, r * 0.92, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = Math.max(0.8, r * 0.06); ctx.beginPath(); ctx.arc(x, y + r * 0.03, r * 0.78, 3.5, 4.9); ctx.stroke(); ctx.restore(); } }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), o = etat(), M = o.M, P = ST100[o.j], h = D.titre(o.t, TI), i, np = 0, first = -1, risk = 1 - Math.pow(1 - o.th, M), ob = 0; for (i = 0; i < M; i++) if (i < Math.floor(o.lu + 1e-6) && P[i] < o.th){ np++; if (first < 0) first = i; }
      var faux = ST100.map(function(p){ for (var q = 0; q < M; q++) if (p[q] < o.th) return 1; return 0; }); for (i = 0; i < o.fait; i++) ob += faux[i];
      if (o.on) D.head(ctx, W, h[1], h[2] || "", null, D.u(o.t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["risque " + (risk > 0.995 && risk < 1 ? "> 99" : D.nz(100 * risk, risk < 0.0995 ? 1 : 0)) + " %", bf.value ? GR : RG], [" avec " + M + " test" + (M > 1 ? "s" : "")]], ["d'annoncer au moins une fausse découverte" + (bf.value ? ", seuil corrigé" : ""), "d'au moins une fausse découverte" + (bf.value ? ", seuil corrigé" : ""), "d'au moins une fausse découverte"]);
      /* la plaque : une étude */
      var px = 14, py = 94, pw = W - 28, ph = 270, mx = 43; plaque(ctx, px, py, pw, ph, dk);
      var ths = "seuil : p < " + D.nz(o.th, o.th < 0.00099 ? 5 : o.th < 0.01 ? 4 : 3); D.T(ctx, "étude n° " + (o.j + 1), px + 26, py + 22, {s:15, w:800, a:"left"}); D.T(ctx, ths, px + pw - 18, py + 22, {s:15, w:800, c:o.th < o.a - 1e-9 ? GR : RG, a:"right"});
      var cols = M <= 5 ? M : M <= 20 ? 5 : M <= 24 ? 6 : M <= 40 ? 8 : M <= 60 ? 10 : mob ? 10 : 14, rows = Math.ceil(M / cols), iw = pw - 36, ih = ph - mx - 31, cy = Math.min(ih / rows, 74), cx = Math.min(iw / cols, cy * 1.62), r = G.r = Math.min(cx * 0.45, cy * 0.455, 31), x0 = px + pw / 2 - cx * (cols - 1) / 2, y0 = py + mx + ih / 2 - cy * (rows - 1) / 2 + 2, NEU = dk ? "#4d6788" : "#a9bdd3"; G.P = [];
      for (i = 0; i < M; i++){ var x = x0 + (i % cols) * cx, y = y0 + Math.floor(i / cols) * cy, e = D.clamp((o.lu - i) * 2.2, 0, 1), hit = P[i] < o.th; G.P.push([x, y]); puits(ctx, x, y, r, e, hit ? "#d8392c" : NEU, dk); if (e > 0.6 && r >= 15) D.raw(ctx, function(){ D.T(ctx, D.fx(P[i], 2), x, y + 0.5, {s:Math.min(15.5, r * 0.80), w:800, c:hit || dk ? "#ffffff" : "#1c2f49"}); }); }
      /* tête de lecture */
      if (o.lu < M && o.lu > 0){ var u = Math.min(M - 1, Math.floor(o.lu)), f = D.ease(D.clamp((o.lu - u - 0.6) / 0.4, 0, 1)), v = Math.min(M - 1, u + 1), xa = x0 + (u % cols) * cx, ya = y0 + Math.floor(u / cols) * cy, xb = x0 + (v % cols) * cx, yb = y0 + Math.floor(v / cols) * cy; if (o.on && o.lu >= 5 && o.t < 5){ xa = xb = G.P[4][0]; ya = yb = G.P[4][1]; } var hx = D.lerp(xa, xb, f), hy = D.lerp(ya, yb, f); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(20,50,100,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.strokeStyle = D.lin(ctx, hx, hy - r, hx, hy + r, dk ? [[0, "#dfeaff"], [1, "#7f9cc8"]] : [[0, "#5b7ba6"], [1, "#1d3a63"]]); ctx.lineWidth = Math.max(3, r * 0.17); ctx.beginPath(); ctx.arc(hx, hy, r * 1.22, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
      if (!o.on && sel >= 0 && sel < M){ var z = G.P[sel]; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#9cc4ff" : "#1a5fa8"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(z[0], z[1], r * 1.2, 0, 6.2832); ctx.stroke(); }); }
      var bas = !o.on && sel >= 0 && sel < M ? ["critère n° " + (sel + 1) + " : p " + (P[sel] < 0.0005 ? "" : "≈ ") + pf(P[sel]) + (P[sel] < o.th ? ", faux positif" : ", non significatif")] : ["chaque puits : la valeur p d'un critère, sans aucun vrai effet", "un puits = un critère, sans vrai effet"]; D.fit(ctx, bas, W / 2, py + ph - 18, pw - 48, {s:14, w:700, c:sel >= 0 && !o.on ? D.INK : D.MUT});
      /* carte du bas : 100 études, et le risque selon m */
      var cyb = 376, hb = H - cyb - 14; D.card(ctx, 14, cyb, W - 28, hb); var cs = G.cs = Math.min(15.6, (W - 28) * 0.040), ex = 30, ey = cyb + 38; G.E = [ex, ey, ex + 10 * cs, ey + 10 * cs]; D.T(ctx, mob ? "100 études" : "100 études pareilles", ex, cyb + 20, {s:mob ? 13.5 : 14.5, w:800, a:"left"});
      D.raw(ctx, function(){ for (var q = 0; q < 100; q++){ var qx = ex + (q % 10) * cs, qy = ey + Math.floor(q / 10) * cs; D.rr(ctx, qx + 1.2, qy + 1.2, cs - 2.4, cs - 2.4, 3); if (q < o.fait){ ctx.fillStyle = faux[q] ? "#d8392c" : dk ? "#4d6788" : "#b9c8da"; ctx.fill(); } else { ctx.strokeStyle = dk ? "#4a5d7c" : "#c3cedb"; ctx.lineWidth = 1.2; ctx.stroke(); } if (q === o.j && (!o.on || o.t < 14.2)){ D.rr(ctx, qx - 0.8, qy - 0.8, cs + 1.6, cs + 1.6, 4); ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 2.2; ctx.stroke(); } } });
      var vn = o.on && o.t < 9.4 ? "?" : String(ob); D.seg(ctx, [[vn, o.th < o.a - 1e-9 ? GR : RG], [ob === 1 ? " se trompe" : " se trompent", D.INK]], ex, ey + 10 * cs + 21, mob ? 16 : 18, "left", 800);
      var gl = ex + 10 * cs + (mob ? 52 : 74), A = G.A = D.plot(ctx, {L:gl, R:W - 38, T:cyb + 46, B:H - 62, x0:0, x1:100, y0:0, y1:1, xt:mob ? [[0, "0"], [50, "50"], [100, "100"]] : [[0, "0"], [20, "20"], [40, "40"], [60, "60"], [80, "80"], [100, "100"]], yt:[[0, "0"], [0.5, "50 %"], [1, "100 %"]]}); D.T(ctx, mob ? "risque d'erreur" : "risque d'au moins un faux positif", gl - (mob ? 40 : 46), cyb + 20, {s:mob ? 13.5 : 14.5, w:800, a:"left"}); D.T(ctx, "nombre de tests", A.R + 8, A.B + 29, {s:13.5, w:700, c:D.MUT, a:"right"});
      function cb(fn, x1, col){ if (x1 < 0.5) return; var L = [], q; for (q = 0; q <= 100; q++){ var xx = x1 * q / 100; L.push([A.X(xx), A.Y(fn(xx))]); } D.line(ctx, L, col, 3.2); }
      var x1 = o.on ? 100 * D.ease(D.u(o.t, 14.3, 16.6)) : 100, xg = o.on ? 100 * D.ease(D.u(o.t, 21, 22.6)) : 100, sh = x1 >= M; cb(function(x){ return 1 - Math.pow(1 - o.a, x); }, x1, RG); cb(function(x){ return 1 - Math.pow(1 - o.a / Math.max(x, 1), Math.max(x, 1)); }, xg, GR);
      var X = A.X(M), Y = A.Y(risk), col = bf.value ? GR : RG, lb = risk > 0.995 && risk < 1 ? "> 99 %" : D.nz(100 * risk, risk < 0.0995 ? 1 : 0) + " %"; D.line(ctx, [[X, A.B], [X, sh ? Y : A.Y(0.45)]], D.MUT, 1.5, [4, 4]); if (!sh) D.T(ctx, "?", X + 1, A.Y(0.55), {s:20, w:900, c:D.MUT}); else { if (!o.on) D.appel(ctx, X, Y, 9, col, T0); D.dot(ctx, X, Y, col, 7); D.T(ctx, lb, X + (M > 50 ? -12 : 13), Y + (M > 50 ? (risk > 0.8 ? 25 : -17) : risk > 0.35 ? 17 : -17), {s:18, w:900, c:col, a:M > 50 ? "right" : "left", halo:true}); }
      if (xg > 95 && M <= 60 && risk > 0.35) D.T(ctx, mob ? "corrigé" : "avec correction", A.R + 6, A.Y(0.05) - 13, {s:13.5, w:800, c:GR, a:"right"}); else if (x1 > 99 && M <= 60 && risk <= 0.35) D.T(ctx, mob ? "sans corr." : "sans correction", A.R + 6, A.Y(0.74), {s:13.5, w:800, c:RG, a:"right"}); V.end();
      /* cases et note */
      var a2 = o.on && o.t < 14.3; ro.set(0, D.nz(o.th, o.th < 0.00099 ? 5 : o.th < 0.01 ? 4 : 3)); ro.set(1, np + " sur " + M); ro.set(2, a2 ? "?" : D.fx(100 * risk, 1) + " %"); ro.set(3, a2 ? "?" : ob + " avec une fausse découverte");
      if (a2) nt(o.t < 9.2 ? "On lit les 20 valeurs p d'une seule étude. Aucun critère n'a de vrai effet : tout puits rouge est un faux positif." : "On recommence la même étude : en rouge, celles qui ont au moins un puits rouge."); else nt((first >= 0 ? "Étude n° " + (o.j + 1) + " : le critère n° " + (first + 1) + " passe sous le seuil alors qu'il n'a aucun effet, c'est un faux positif. " : "Étude n° " + (o.j + 1) + " : aucun faux positif. ") + "Théorie : 1 − (1 − " + D.nz(o.th, o.th < 0.01 ? 5 : 3) + ")<sup>" + M + "</sup> ≈ " + D.fx(100 * risk, 1) + " % ; sur ces 100 études simulées : " + ob + ". Série d'exemple, choisie proche de la théorie : une autre série donnerait un nombre un peu différent.", risk > 0.2 ? "warn" : "ok"); }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (lu < +m.value){ lu += dt * Math.max(6, m.value / 4); wake = 2; if (lu >= +m.value) lu = 1e9; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 us-c07-tests-multiples-p-hacking> */
})();
