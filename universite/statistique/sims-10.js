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
function corr(x,y){ var mx=ST.mean(x), my=ST.mean(y), sxy=0, sxx=0, syy=0; for(var i=0;i<x.length;i++){ sxy+=(x[i]-mx)*(y[i]-my); sxx+=(x[i]-mx)*(x[i]-mx); syy+=(y[i]-my)*(y[i]-my); } return sxy/Math.sqrt(sxx*syy); }
function ols(x,y){ var mx=ST.mean(x), my=ST.mean(y), sxy=0, sxx=0; for(var i=0;i<x.length;i++){ sxy+=(x[i]-mx)*(y[i]-my); sxx+=(x[i]-mx)*(x[i]-mx); } var a=sxy/sxx; return {a:a,b:my-a*mx}; }
function stdz(v){ var m=ST.mean(v), s=ST.sd(v); return v.map(function(t){ return (t-m)/s; }); }
/* jauge horizontale de −1 à +1 */
function gauge(c,S,v,y,L,R){
  var ctx=c.ctx, X=function(t){ return L+(t+1)/2*(R-L); }, g=ctx.createLinearGradient(L,0,R,0);
  g.addColorStop(0,S.draw.tint(P.red,.75)); g.addColorStop(.5,S.draw.tint(P.grey,.25)); g.addColorStop(1,S.draw.tint(P.green,.75));
  ctx.fillStyle=g; S.draw.rrect(c,L,y-5,R-L,10,5); ctx.fill();
  [-1,0,1].forEach(function(t){ S.draw.text(c,t===0?"0":S.fmt(t,0),X(t),y+16,{size:10.5,color:"#6b7685",weight:600}); });
  if(isFinite(v)) S.draw.dot(c,X(UI.clamp(v,-1,1)),y,8,P.ink);
}

/* <v8 us-c10-nuage-coefficient-r> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D » : chaque point pousse r vers +1 (bleu) ou vers −1 (orange) selon son côté de la croix des moyennes ; le nuage change de forme, r = bleu − orange */
var H = 604, BLp = "#1a5fa8", ORp = "#dd7a1c", FORMES = [["lin", "Relation linéaire"], ["neg", "Relation linéaire décroissante"], ["u", "Parabole (relation en U)"], ["circ", "Cercle"], ["grp", "Deux sous-groupes"], ["out", "Linéaire + un point extrême"]];
/* même tirage que l'ancienne page : 777 + N */
function nuage(f, bz, N){ var r = ST.rng(777 + N), L = [], i, t, g, x, y; for (i = 0; i < N; i++){ var e1 = ST.randn(r), e2 = ST.randn(r), u = r() * 2 - 1;
    if (f === "neg"){ x = u; y = -u + bz * e1; } else if (f === "u"){ x = u; y = 2 * u * u - 0.7 + bz * 0.5 * e1; } else if (f === "circ"){ t = r() * 2 * Math.PI; x = Math.cos(t) + bz * 0.3 * e1; y = Math.sin(t) + bz * 0.3 * e2; }
    else if (f === "grp"){ g = i % 2 ? 0.8 : -0.8; x = g + 0.45 * e1 * (0.4 + bz); y = g - 0.5 * (x - g) + 0.45 * e2 * (0.4 + bz); } else { x = u; y = u + bz * e1; }
    L.push([x, y]); } if (f === "out") L[0] = [1.9, -2.6]; return L; }
/* r, part bleue (produits positifs), part orange (produits négatifs), moyennes, droite */
function bilan(P){ var n = P.length, mx = 0, my = 0, xx = 0, yy = 0, p = 0, q = 0; P.forEach(function(a){ mx += a[0] / n; my += a[1] / n; }); P.forEach(function(a){ var u = a[0] - mx, v = a[1] - my; xx += u * u; yy += v * v; if (u * v > 0) p += u * v; else q -= u * v; }); var d = Math.sqrt(xx * yy); return {mx:mx, my:my, p:p / d, q:q / d, r:(p - q) / d, a:(p - q) / xx}; }
SFA.sim({
  id:"us-c10-nuage-coefficient-r", ch:"c10", tag:"Classique · P1",
  titre:"Nuage de points et coefficient de corrélation r",
  resume:"Chaque point pousse r vers +1 ou vers −1. Un lien très net peut donner r ≈ 0 s'il n'est pas linéaire.",
  but:"La croix passe par les deux moyennes. Un point bleu (les deux valeurs au-dessus, ou les deux au-dessous de leur moyenne) pousse r vers +1, un point orange vers −1. Attrape un point et déplace-le : son rectangle montre son poids. Change la forme du nuage et le bruit.",
  aRetenir:"r ∈ [−1 ; 1] mesure uniquement la force du lien linéaire ; r² est la part de variance de y expliquée par la droite. r = 0 n'implique pas l'indépendance.",
  piege:"Un seul point extrême peut créer ou détruire une corrélation. Mélanger deux sous-groupes peut inverser le signe de r. Et une corrélation, même forte, ne prouve pas une cause.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 29.8, T0 = 0, G = {}, mv = {}, nm = 0, drag = -1, sur = -1, wake = 5, P = [], C = [], zx = 1.3, zy = 1.9;
    function reset(){ demo.stop(); mv = {}; nm = 0; drag = sur = -1; wake = 4; }
    var sh = k.select("Forme du nuage", FORMES, "lin", reset), bz = k.slider("Bruit", 0, 1, 0.05, 0.3, "", reset), n = k.slider("Nombre de points", 10, 200, 5, 60, "", reset);
    k.button("Replacer les points", reset, true); var demo = D.demo(k, function(){ mv = {}; nm = 0; bz.set(0.3); n.set(60); drive(0); }), ro = k.readouts(["r", "r²", "Pente de la droite"]), nt = D.note(k);
    var F = {}; ["lin", "neg", "u", "out"].forEach(function(f){ F[f] = nuage(f, 0.3, 60); F[f].b = bilan(F[f]); }); C = P = F.lin.slice(); var f2 = function(v){ return D.fx(v, 2); };
    var ET = [[0, "lin"], [7.4, "neg"], [12.2, "u"], [17.4, "out"], [23.2, "u"], [28.6, "lin"]];
    function drive(t){ var i = 0, u, a, b, s; while (i < ET.length - 1 && t >= ET[i + 1][0]) i++; b = F[ET[i][1]]; a = i ? F[ET[i - 1][1]] : b; if (String(sh.value) !== ET[i][1]) sh.set(ET[i][1]);
      P = b.map(function(q, j){ s = (j * 7 % 60) / 60 * 0.45; u = i === 0 ? 1 : D.ease((t - ET[i][0] - s) / 0.95); var x = D.lerp(a[j][0], q[0], u), y = D.lerp(a[j][1], q[1], u), w = t < 3 ? (1 - D.ease(t / 2.6)) * 0.35 + 0.02 : 0.02; return [x + w * Math.sin(t * 2.1 + j * 2.4) * 0.5, y + w * Math.cos(t * 1.8 + j * 1.7)]; }); if (t > 3) P = P.map(function(q, j){ return i && t - ET[i][0] < 1.5 ? q : b[j].slice(); }); C = P; G.mue = t < 3 || (i && t - ET[i][0] < 1.5); }
    var TI = [[0, "Un nombre résume-t-il un nuage ?"],
      [3.2, [["Nuage qui monte : "], ["r ≈ " + f2(F.lin.b.r), D.BLUE]], ["le bleu pousse r vers +1, l'orange vers −1", "bleu vers +1, orange vers −1"]],
      [7.4, [["Nuage qui descend"]]], [8.95, [["Nuage qui descend : "], ["r ≈ " + f2(F.neg.b.r), D.OTX]], ["presque tous les points sont orange"]],
      [12.2, [["Nuage en U"]]], [13.75, [["Nuage en U : "], ["r ≈ " + f2(F.u.b.r), D.RED]], ["lien net, mais bleu et orange s'annulent presque", "bleu et orange s'annulent presque"]],
      [17.4, [["Un seul point s'écarte"]]], [18.95, [["Un seul point : "], ["r ≈ " + f2(F.out.b.r), D.RED]], ["sans lui, r vaudrait " + f2(bilan(F.out.slice(1)).r)]],
      [23.2, [["Non : "], ["r ne voit que les droites", D.RED]], ["regarde toujours le nuage avant de lire r", "regarde le nuage avant de lire r"]]];
    c.pointer(function(type, q){ var p = V.pt(q), b = -1, bd = 18; if (G.A) C.forEach(function(a, i){ var d = Math.hypot(p.x - G.A.X(a[0]), p.y - G.A.Y(a[1])); if (d < bd){ bd = d; b = i; } });
      if (type === "move"){ c.cv.style.cursor = b >= 0 ? "grab" : "default"; if (b !== sur && !demo.on){ sur = b; wake = 1; } return; }
      if (type === "down" && b >= 0){ if (demo.on){ var z = P.map(function(a){ return a.slice(); }); demo.stop(); mv = {}; nm = 0; C = P = z; cible(); } drag = sur = b; c.cv.style.cursor = "grabbing"; }
      if (type === "drag" && drag >= 0){ if (!mv[drag]) nm++; mv[drag] = [D.clamp(D.clamp(G.A.ix(p.x), -zx, zx), -2.5, 2.5), D.clamp(D.clamp(G.A.iy(p.y), -zy, zy), -3, 3)]; cible(); P[drag] = mv[drag].slice(); }
      if (type === "up") drag = -1; wake = 2; render(0); });
    function cible(){ C = nuage(String(sh.value), +bz.value, +n.value); for (var i in mv) if (C[i]) C[i] = mv[i]; if (P.length !== C.length) P = C.map(function(a, j){ return P[j] ? P[j].slice() : a.slice(); }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), i, f = String(sh.value), ok = true;
      if (!on){ cible(); P = P.map(function(a, j){ var b = C[j], dx = b[0] - a[0], dy = b[1] - a[1]; if (Math.abs(dx) + Math.abs(dy) < 0.004) return b.slice(); ok = false; var s = Math.min(1, (dt || 0.02) * 7); return [a[0] + dx * s, a[1] + dy * s]; }); if (!ok) wake = Math.max(wake, 0.5); }
      var B = bilan(C), BP = bilan(P), N = P.length, spec = f === "out" && !mv[0] ? 0 : -1;
      if (on){ var h = D.titre(t, TI), cont = t >= 8.95 && t < 9.2 || t >= 13.75 && t < 14 || t >= 18.95 && t < 19.2; if (h[2]){ D.head(ctx, W, h[1], h[2], null, cont ? 1 : D.u(t, h[0], h[0] + 0.25)); } else { var z0 = mob ? 23 : 27, TT = typeof h[1] === "string" ? [[h[1]]] : h[1]; D.card(ctx, 10, 10, W - 20, 72); while (z0 > 15 && D.segW(ctx, TT, z0) > W - 46) z0 -= 0.5; ctx.save(); ctx.globalAlpha *= D.u(t, h[0], h[0] + 0.25); D.seg(ctx, TT, 24, h[0] ? 37.5 : 47, z0, "left"); ctx.restore(); } }
      else { var ab = Math.abs(B.r), cr = B.r > 0 ? D.BLUE : D.OTX, tx = nm ? [nm + (nm > 1 ? " points déplacés" : " point déplacé") + " : r a suivi"] : (f === "u" || f === "circ") && ab < 0.3 ? ["le lien est net, mais ce n'est pas une droite", "lien net, mais pas une droite"] : f === "grp" ? ["chaque sous-groupe descend, l'ensemble monte"] : f === "out" ? ["un seul point extrême suffit à changer r"] : ab > 0.995 ? ["tous les points sont sur la droite"] : [(ab > 0.7 ? "lien linéaire fort" : ab > 0.3 ? "lien linéaire moyen" : "lien linéaire faible") + " : attrape un point pour voir", "attrape un point pour voir"]; D.head(ctx, W, [["r " + (ab > 0.99999 ? "= " + (B.r > 0 ? "1" : "−1") : "≈ " + f2(B.r)), cr]], tx); }
      /* ---- nuage ---- */
      D.card(ctx, 10, 90, W - 20, 366); if (drag < 0){ var mx = 1.18, my = 1.5; C.forEach(function(a){ mx = Math.max(mx, Math.abs(a[0]) * 1.1); my = Math.max(my, Math.abs(a[1]) * 1.1); }); if (on){ mx = t > 17.2 && t < 23.2 ? 2.12 : 1.15; my = t > 17.2 && t < 23.2 ? 2.9 : 1.68; } mx = Math.min(mx, 2.6); my = Math.min(my, 4.6); var e = Math.min(1, (dt || 0.03) * 4); zx = Math.abs(mx - zx) < 0.004 ? mx : zx + (mx - zx) * e; zy = Math.abs(my - zy) < 0.004 ? my : zy + (my - zy) * e; if (zx !== mx || zy !== my) wake = Math.max(wake, 0.4); }
      var L = 38, R = W - 24, T = 106, Bt = 436, A = G.A = {X:function(v){ return (L + R) / 2 + v / zx * (R - L) / 2; }, Y:function(v){ return (T + Bt) / 2 - v / zy * (Bt - T) / 2; }, ix:function(p){ return (p - (L + R) / 2) / (R - L) * 2 * zx; }, iy:function(p){ return ((T + Bt) / 2 - p) / (Bt - T) * 2 * zy; }}, X0 = A.X(BP.mx), Y0 = A.Y(BP.my);
      D.raw(ctx, function(){ var b = dk ? "rgba(90,150,235,.13)" : "rgba(26,95,168,.075)", o = dk ? "rgba(255,162,92,.11)" : "rgba(224,138,30,.10)"; D.rr(ctx, L, T, R - L, Bt - T, 8); ctx.save(); ctx.clip(); [[X0, T, R, Y0, b], [L, Y0, X0, Bt, b], [L, T, X0, Y0, o], [X0, Y0, R, Bt, o]].forEach(function(z){ ctx.fillStyle = z[4]; ctx.fillRect(z[0], z[1], z[2] - z[0], z[3] - z[1]); }); ctx.restore(); });
      D.line(ctx, [[X0, T], [X0, Bt]], D.MUT, 1.4, [5, 4]); D.line(ctx, [[L, Y0], [R, Y0]], D.MUT, 1.4, [5, 4]);
      /* droite des moindres carrés, coupée au cadre */
      var ya = BP.my + BP.a * (-zx - BP.mx), yb = BP.my + BP.a * (zx - BP.mx); ctx.save(); ctx.beginPath(); ctx.rect(L, T, R - L, Bt - T); ctx.clip(); D.line(ctx, [[L, A.Y(ya)], [R, A.Y(yb)]], D.INK, 2); ctx.restore();
      /* rectangle du point tenu, survolé ou extrême : son poids dans r */
      var vr = drag >= 0 ? drag : sur >= 0 && !on ? sur : spec >= 0 && (!on || t > 18.3 && t < 23.2) ? spec : -1; if (vr >= 0 && P[vr]){ var px = A.X(P[vr][0]), py = A.Y(P[vr][1]), po = (P[vr][0] - BP.mx) * (P[vr][1] - BP.my) > 0; D.raw(ctx, function(){ ctx.fillStyle = D.rgba(po ? BLp : ORp, dk ? 0.35 : 0.24); ctx.fillRect(Math.min(X0, px), Math.min(Y0, py), Math.abs(px - X0), Math.abs(py - Y0)); }); D.raw(ctx, function(){ ctx.strokeStyle = po ? BLp : ORp; ctx.lineWidth = 1.4; ctx.strokeRect(Math.min(X0, px), Math.min(Y0, py), Math.abs(px - X0), Math.abs(py - Y0)); }); }
      var rp = N > 120 ? 4.2 : N > 80 ? 5 : mob ? 5.4 : 6.2; D.raw(ctx, function(){ P.forEach(function(a, j){ var x = A.X(a[0]), y = A.Y(a[1]), pos = (a[0] - BP.mx) * (a[1] - BP.my) > 0, g = j === vr || mv[j]; D.disc(ctx, x, y, (g ? rp + 2.4 : rp) + 1.5, dk ? D.N.card : "#ffffff"); D.disc(ctx, x, y, g ? rp + 2.4 : rp, pos ? (dk ? "#6ea8f5" : BLp) : (dk ? "#ffa25c" : ORp)); if (rp > 4.5) D.disc(ctx, x - rp * 0.3, y - rp * 0.32, rp * 0.3, "rgba(255,255,255,.35)"); }); });
      if (!on && nm === 0 && P.length){ var hi = 0; P.forEach(function(a, j){ if (a[0] > P[hi][0]) hi = j; }); D.appel(ctx, A.X(P[hi][0]), A.Y(P[hi][1]), rp + 4, D.INK, T0); }
      if (spec >= 0 && (!on || t > 18.3 && t < 23.2)) D.T(ctx, "point extrême", A.X(P[0][0]) + 11, A.Y(P[0][1]) - 19, {s:15, w:800, c:D.OTX, a:"right", halo:true});
      D.T(ctx, "moyenne de x", X0, Bt + 11, {s:13, w:700, c:D.MUT}); ctx.save(); ctx.translate(L - 12, D.clamp(Y0, T + 62, Bt - 46)); ctx.rotate(-Math.PI / 2); D.T(ctx, "moyenne de y", 0, 0, {s:13, w:700, c:D.MUT}); ctx.restore();
      D.raw(ctx, function(){ D.line(ctx, [[L, T - 2], [L, Bt], [R, Bt]], dk ? "#8a97aa" : "#5f6b7a", 1.5); }); D.T(ctx, "y", L - 13, T + 4, {s:15, w:800, c:D.INK}); D.T(ctx, "x", R - 4, Bt + 11, {s:15, w:800, c:D.INK});
      /* ---- jauge : le bleu pousse à droite, l'orange ramène à gauche ---- */
      var y0 = 464, gL = 40, gR = W - 40, X = function(v){ return gL + (v + 1) / 2 * (gR - gL); }, K = on ? BP : B, bu = [y0 + 36, y0 + 50]; D.card(ctx, 10, y0, W - 20, 130); if (!on && !ok) K = BP;
      D.raw(ctx, function(){ D.rr(ctx, gL, bu[0], gR - gL, 27, 5); ctx.fillStyle = dk ? "#24344f" : "#edf1f6"; ctx.fill(); ctx.fillStyle = dk ? "#6ea8f5" : BLp; ctx.fillRect(X(0), bu[0], X(K.p) - X(0), 13); ctx.fillStyle = dk ? "#ffa25c" : ORp; ctx.fillRect(X(K.p - K.q), bu[1], X(K.p) - X(K.p - K.q), 13); D.line(ctx, [[X(K.p), bu[0]], [X(K.p), bu[1] + 13]], dk ? "#dfe9f8" : "#13233a", 1.5); });
      [-1, -0.5, 0, 0.5, 1].forEach(function(z){ D.line(ctx, [[X(z), bu[1] + 13], [X(z), bu[1] + 19]], D.MUT, 1.4); D.T(ctx, z ? D.nz(z, 1).replace(/^(\d)/, "+$1") : "0", X(z), bu[1] + 29, {s:13.5, w:700, c:D.MUT}); }); D.raw(ctx, function(){ D.line(ctx, [[X(0), bu[0] - 2], [X(0), bu[1] + 13]], dk ? "#8a97aa" : "#5f6b7a", 1.3); });
      var xr = X(K.r); D.line(ctx, [[xr, bu[0] - 4], [xr, bu[1] + 16]], D.RED, 3.4); ctx.fillStyle = D.RED; ctx.beginPath(); ctx.moveTo(xr, bu[0] - 2); ctx.lineTo(xr - 7, bu[0] - 12); ctx.lineTo(xr + 7, bu[0] - 12); ctx.closePath(); ctx.fill(); D.T(ctx, "r", D.clamp(xr, 24, W - 24), y0 + 14, {s:18, w:800, c:D.RED});
      D.seg(ctx, mob ? [["r ≈ "], [f2(K.p), D.BLUE], [" − "], [f2(K.q), D.OTX], [" ≈ "], [f2(K.r), D.RED]] : [["r = "], ["bleu", D.BLUE], [" − "], ["orange", D.OTX], [" ≈ "], [f2(K.p), D.BLUE], [" − "], [f2(K.q), D.OTX], [" ≈ "], [f2(K.r), D.RED]], W / 2, y0 + 110, mob ? 17 : 18, "center");
      V.end();
      var ex = Math.abs(K.r) > 0.999999; ro.set(0, ex ? (K.r > 0 ? "1" : "−1") : "≈ " + D.fx(K.r, 3)); ro.set(1, ex ? "1" : "≈ " + D.fx(K.r * K.r, 3)); ro.set(2, "≈ " + f2(K.a));
      if (on) nt("La croix passe par les deux moyennes : un point bleu pousse r vers +1, un point orange vers −1."); else if (nm) nt((nm > 1 ? nm + " points déplacés" : "1 point déplacé") + " : r vaut maintenant ≈ " + f2(B.r) + ". Un ou deux points suffisent à changer le verdict ; « Replacer les points » rétablit le nuage.", "warn");
      else if (Math.abs(B.r) < 0.3 && (f === "u" || f === "circ")) nt("r proche de 0 alors que les deux variables sont liées : r ne détecte que les liens linéaires.", "warn"); else if (f === "grp") nt("Chaque sous-groupe a une pente négative, l'ensemble est lié positivement : r global ne dit rien des sous-groupes.", "warn"); else if (f === "out") nt("À lui seul, le point extrême fait chuter r. Calcule toujours r avec et sans les valeurs extrêmes. Déplace-le pour voir.", "warn"); else nt("Plus le bruit est grand, plus r s'éloigne de ±1. Essaie de déplacer un point loin du nuage.", "ok"); }
    k.draw(function(){ wake = Math.max(wake, 3); render(0.02); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(dt); } else if ((wake -= dt) > 0 || drag >= 0) render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 us-c10-nuage-coefficient-r> */

/* <v8 us-c10-droite-moindres-carres> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : chaque écart à la droite devient un vrai carré, et les dix carrés un seul grand carré qu'on rend le plus petit possible */
var M = D.M, H = 620, PX = [2, 4, 5, 7, 8, 10, 11, 13, 14, 16], PY = [3.1, 5.9, 5.2, 9.4, 8.1, 12.6, 11.0, 15.2, 14.8, 18.9], N = 10;
SFA.sim({
  id:"us-c10-droite-moindres-carres", ch:"c10", tag:"Classique · P1",
  titre:"Ajuster la droite à la main : les moindres carrés",
  resume:"Chaque écart à la droite devient un vrai carré. Déplace la droite avec deux poignées : la meilleure est celle qui donne la plus petite aire totale.",
  but:"Dix patients : dose d'un médicament (x, mg) et baisse de pression (y, mmHg), valeurs d'exemple. Fais glisser les deux poignées bleues pour rendre la somme des carrés des résidus (le carré orange du bas, dessiné à échelle réduite) la plus petite possible.",
  aRetenir:"La droite des moindres carrés minimise Σ(y<sub>i</sub> − ŷ<sub>i</sub>)². Pente a = s<sub>xy</sub>/s<sub>x</sub>² = r·s<sub>y</sub>/s<sub>x</sub> ; ordonnée b = ȳ − a·x̄ ; la droite passe par (x̄ ; ȳ).",
  piege:"La droite ne doit pas être utilisée hors de l'étendue des x observés (extrapolation). La pente de y sur x n'est pas l'inverse de la pente de x sur y.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.5, T0 = 0, G = {}, drag = null, wake = 4, H1 = 1.5, H2 = 16.5, mx = 0, my = 0, sxx = 0, sxy = 0, syy = 0, i;
    for (i = 0; i < N; i++){ mx += PX[i] / N; my += PY[i] / N; } for (i = 0; i < N; i++){ sxx += (PX[i] - mx) * (PX[i] - mx); sxy += (PX[i] - mx) * (PY[i] - my); syy += (PY[i] - my) * (PY[i] - my); }
    var FA = sxy / sxx, FB = my - FA * mx, RR = sxy / Math.sqrt(sxx * syy); function som(a, b){ var s = 0; for (var i = 0; i < N; i++){ var e = PY[i] - a * PX[i] - b; s += e * e; } return s; } var MIN = som(FA, FB);
    var a = k.slider("Pente a", 0, 2, 0.02, 0.5, "mmHg/mg", stop), b = k.slider("Ordonnée à l'origine b", -5, 10, 0.1, 3, "mmHg", stop), sq = k.toggle("Afficher les carrés des résidus", true, stop), op = k.toggle("Afficher la droite optimale", true, stop);
    k.button("Droite optimale", function(){ demo.stop(); a.set(FA); b.set(FB); lire(); wake = 2; }, true);
    var demo = D.demo(k, function(){ sq.set(true); op.set(true); drive(0); }), ro = k.readouts(["Σ des carrés (ta droite)", "Σ des carrés (minimum)", "Droite optimale", "r"]), nt = D.note(k), v = {a:0.5, b:3};
    function stop(){ demo.stop(); lire(); wake = 2; } function lire(){ v = {a:+a.value, b:+b.value}; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var u = D.ease(D.u(t, 9.7, 12.3)), w = D.ease(D.u(t, 16.2, 17.8)) * (1 - D.ease(D.u(t, 19.3, 20.4))); v.a = D.lerp(0.5, FA, u) + (1.4 - FA) * w; v.b = D.lerp(3, FB, u) + (my - 1.4 * mx - FB) * w; a.set(Math.round(v.a * 50) / 50); b.set(Math.round(v.b * 10) / 10); }
    var TI = [[0, "Quelle est la meilleure droite ?"],
      [3.2, "Un écart par point"],
      [5.8, [["On élève chaque écart "], ["au carré", "OR"]]],
      [9.5, [["On déplace "], ["la droite", "BL"]]],
      [12.4, [["Le plus petit total : "], ["10,3", "VE"]], ["c'est la droite des moindres carrés"]],
      [16.2, "Trop raide : le total remonte"],
      [17.8, "Trop raide : le total remonte", ["31,3 au lieu de 10,3"]],
      [20.5, [["Elle passe par "], ["le point moyen", "RO"]], ["dose moyenne 9 mg, baisse moyenne 10,42 mmHg"]]];
    /* ---- gestes : deux poignées ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 30; if (!A) return; wake = 6; [[1, H1], [2, H2]].forEach(function(h){ var d = Math.hypot(p.x - A.X(h[1]), p.y - D.clamp(A.Y(v.a * h[1] + v.b), A.T, A.B)); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "ns-resize" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var y = A.iy(p.y), y1 = drag === 1 ? y : v.a * H1 + v.b, y2 = drag === 2 ? y : v.a * H2 + v.b, na = D.clamp(Math.round((y2 - y1) / (H2 - H1) * 50) / 50, 0, 2), fx = drag === 1 ? H2 : H1, fy = drag === 1 ? y2 : y1; a.set(na); b.set(D.clamp(Math.round((fy - na * fx) * 10) / 10, -5, 10)); lire(); k.redraw(); } if (type === "up") drag = null; });
    /* accent circonflexe de « y chapeau » (absent de la police) */
    function chapeau(ctx, x, y, s, col){ M.line(ctx, [[x + s * 0.13, y - s * 0.36], [x + s * 0.29, y - s * 0.52], [x + s * 0.43, y - s * 0.36]], col, Math.max(1.2, s * 0.055)); }
    function carre(ctx, x, y, w, h, col, al, lw){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = ctx.strokeStyle = M.col(ctx, col); ctx.save(); ctx.globalAlpha *= al; ctx.fillRect(x, y, w, h); ctx.restore(); ctx.lineWidth = lw || 1.3; ctx.strokeRect(x, y, w, h); ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, ss = som(v.a, v.b), ok = ss <= MIN + 0.05, pres = ss <= MIN + 0.5, sv = sq.value, e1 = on ? D.ease(D.u(t, 3.2, 4.9)) : 1, e2 = on ? D.ease(D.u(t, 5.8, 7.6)) : 1, tot = on ? D.ease(D.u(t, 8, 8.8)) : 1, mini = on ? D.u(t, 12.4, 13) : 1, i; function part(o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; fn(); ctx.restore(); } }
      M.page(ctx, W, H); var TS = D.fx(ss, 1);
      if (on) M.head(ctx, W, h[1], h[2], h[0] === 17.8 ? 1 : D.u(t, h[0], h[0] + 0.3));
      else if (pres) M.head(ctx, W, [[ok ? "Le plus petit total : " : "Presque le minimum : "], [TS, "VE"]], ok ? "c'est la droite des moindres carrés" : "la droite des moindres carrés donne 10,3");
      else M.head(ctx, W, [["Total des carrés : "], [TS, "OR"]], [D.fx(ss / MIN, ss / MIN < 10 ? 1 : 0) + " fois le minimum : rapproche la droite des points", "le minimum possible est 10,3"]);
      /* ---- la somme à rendre minimale, puis l'équation de la droite ---- */
      var s1 = mob ? 32 : 38, pre = [{g:"∑"}, {p:["*y*_{*i*} − ", ["*y*_{*i*}", "BL"]], e:"2"}], L = pre.concat(tot > 0.02 ? [" = ", [TS, pres ? "VE" : "OR"]] : []), w = M.eqb(ctx, L, s1).w; while (w > W - 40 && s1 > 20){ s1 -= 0.5; w = M.eqb(ctx, L, s1).w; } var wr = M.eqb(ctx, pre.concat([" = ", ["156,7", "OR"]]), s1).w, x0 = (W - Math.max(w, wr)) / 2, y0 = 116;
      M.eq(ctx, pre, x0, y0, {s:s1, a:"left"}); chapeau(ctx, x0 + M.eqb(ctx, [{g:"∑"}], s1).w + s1 * 0.30 + M.w(ctx, "*y*_{*i*} − ", s1), y0, s1, "BL"); part(1 - tot, function(){ M.eq(ctx, [" = ", ["?", "OR"]], x0 + M.eqb(ctx, pre, s1).w, y0, {s:s1, a:"left"}); }); part(tot, function(){ M.eq(ctx, [" = ", [TS, pres ? "VE" : "OR"]], x0 + M.eqb(ctx, pre, s1).w, y0, {s:s1, a:"left"}); });
      var s2 = mob ? 22 : 25, bb = Math.round(v.b * 100) / 100, L2 = [["*y*", "BL"], " = ", [D.fx(v.a, 2), "BL"], " *x*" + (bb < 0 ? " − " : " + "), [D.nz(Math.abs(bb), 2), "BL"]], w2 = M.eqb(ctx, L2, s2).w, x2 = (W - w2) / 2; M.eq(ctx, L2, x2, 160, {s:s2, a:"left"}); chapeau(ctx, x2, 160, s2, "BL");
      /* ---- le nuage, la droite, les écarts et leurs carrés ---- */
      var A = G.A = M.axes(ctx, {L:mob ? 44 : 54, R:W - 32, T:208, B:466, x0:0, x1:18, y0:0, y1:22, quad:true, xt:[4, 8, 12, 16].map(function(z){ return [z, String(z)]; }), yt:[5, 10, 15, 20].map(function(z){ return [z, String(z)]; })}), f = function(x){ return v.a * x + v.b; };
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 8, A.R - A.L + 14, A.B - A.T + 8); ctx.clip();
      if (!on && op.value && !pres) M.courbe(ctx, function(x){ return FA * x + FB; }, A, 0, 18, "VE", 2, [7, 5]); if (on && t > 16.2 && t < 20.4) M.courbe(ctx, function(x){ return FA * x + FB; }, A, 0, 18, "VE", 2, [7, 5]);
      if (sv) for (i = 0; i < N; i++){ var X = A.X(PX[i]), Y = A.Y(PY[i]), Z = A.Y(f(PX[i])), d = Math.abs(Z - Y), g = PY[i] > f(PX[i]) ? -1 : 1, top = Math.min(Y, Z); if (g < 0 && X - d < A.L && X + d <= A.R) g = 1; else if (g > 0 && X + d > A.R + 12 && X - d >= A.L) g = -1; if (d * e2 > 0.5) carre(ctx, g > 0 ? X : X - d * e2, top, d * e2, d, "OR", 0.17); }
      M.courbe(ctx, f, A, 0, 18, "BL", 3.2); for (i = 0; i < N; i++){ var X1 = A.X(PX[i]), Y1 = A.Y(PY[i]), Z1 = A.Y(f(PX[i])); if (e1 > 0.01) M.line(ctx, [[X1, Y1], [X1, D.lerp(Y1, Z1, e1)]], "OR", 2.6); M.pt(ctx, X1, Y1, "EN", 5); }
      part(on ? D.u(t, 20.5, 21) : 0, function(){ var X = A.X(mx), Y = A.Y(my); M.line(ctx, [[X, A.B], [X, Y], [A.L, Y]], "RO", 1.7, [5, 4]); M.pt(ctx, X, Y, "RO", 7.5); M.T(ctx, "(9 ; 10,42)", X + 14, Y + 17, {s:18, c:"RO", fond:1}); });
      ctx.restore(); M.T(ctx, "dose *x* (mg)", A.R + 12, A.B - 14, {s:17, a:"right", fond:1}); M.T(ctx, "baisse *y* (mmHg)", A.L + 10, A.T - 9, {s:17, fond:1}); [H1, H2].forEach(function(z){ var y = A.Y(f(z)); M.poi(ctx, A.X(z), D.clamp(y, A.T, A.B), "BL", 8, T0); });
      /* ---- le grand carré : même aire que les dix carrés réunis ---- */
      var bas = H - 42, u = (mob ? 78 : 84) / Math.sqrt(MIN * 15.3), cs = Math.min(Math.sqrt(ss) * u, mob ? 84 : 92), cm = Math.sqrt(MIN) * u, xs = mob ? 30 : 66, xt = xs + (mob ? 92 : 104), coupe = Math.sqrt(ss) * u > cs + 0.5;
      var c0 = Math.sqrt(156.68) * u, wt = W - 18 - xt - 10 - M.w(ctx, ss < 999.95 ? "156,7" : TS, 23), t1 = M.pick(ctx, ["aire des dix carrés réunis :", "dix carrés réunis :", "dix carrés :"], 17, "", wt), t2 = M.pick(ctx, ["la plus petite possible :", "minimum :"], 17, "", M.w(ctx, t1, 17) + 2), xv = xt + M.w(ctx, t1, 17) + 10; M.T(ctx, t1, xt, bas - 58, {s:17});   /* la valeur suit son texte */
      if (on && sv) M.line(ctx, [[xs, bas - c0], [xs + c0, bas - c0], [xs + c0, bas], [xs, bas], [xs, bas - c0]], M.pale(ctx, "OR", 0.45), 1.5, [5, 4]); part(1 - tot, function(){ M.T(ctx, "?", xv, bas - 58, {s:23, c:"OR"}); });
      part(tot, function(){ if (sv) carre(ctx, xs, bas - cs, cs, cs, pres ? "VE" : "OR", 0.17, 1.8); M.T(ctx, TS, xv, bas - 58, {s:23, c:pres ? "VE" : "OR"}); });
      part(mini, function(){ if (!pres && sv) M.line(ctx, [[xs, bas - cm], [xs + cm, bas - cm], [xs + cm, bas], [xs, bas], [xs, bas - cm]], "VE", 2); M.T(ctx, t2, xt, bas - 22, {s:17, c:"VE"}); M.T(ctx, "10,3", xv, bas - 22, {s:23, c:"VE"}); });
      M.leg(ctx, W, H - 18, [["droite", "BL"], ["écarts et carrés", "OR"], ["minimum", "VE"]], 15.5); V.end();
      ro.set(0, TS + " mmHg²"); ro.set(1, D.fx(MIN, 1) + " mmHg²"); ro.set(2, "ŷ = " + D.fx(FA, 3) + " x + " + D.fx(FB, 2)); ro.set(3, D.fx(RR, 3));
      nt(ok ? "C'est la droite des moindres carrés : aucune autre droite ne donne un total plus petit." : pres ? "Presque optimal : tu as retrouvé la droite des moindres carrés à très peu près." : "Σ = " + TS + " contre 10,3 au minimum" + (coupe && sv ? " (le grand carré est plus grand que la place disponible)" : "") + " : ajuste la pente et l'ordonnée, la droite doit passer près du point moyen (9 ; 10,42).", pres ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c10-droite-moindres-carres> */

SFA.sim({
  id:"us-c10-quatre-jeux-memes-statistiques", ch:"c10", tag:"Original · P1",
  titre:"Quatre jeux, mêmes statistiques, structures différentes",
  resume:"Mêmes moyennes, mêmes écarts-types, même r, même droite : mais un nuage linéaire, une courbe, un point aberrant et un point à fort effet de levier.",
  but:"Passe d'un jeu à l'autre : tous les chiffres restent identiques. Retire ensuite le point influent des jeux 3 et 4, ou fais-le glisser à la souris : r et la droite changent radicalement (jeu 3 : r monte à presque 1 ; jeu 4 : plus aucune droite calculable).",
  aRetenir:"Les indicateurs numériques ne remplacent jamais le graphique : regarde toujours le nuage de points. Un point à fort effet de levier ou aberrant peut déterminer à lui seul la droite et r.",
  piege:"r = 0,82 dans les quatre cas ne signifie pas que la droite convient aux quatre. Le jeu 2 est une courbe (la droite est inadaptée) ; les jeux 3 et 4 dépendent d'un seul point.",
  build:function(k,S){
    var c=UI.canvas(k,330,.8,430), R=0.82, MX=9, SX=3.2, MY=7.5, SY=2, mv={};
    var xs=[[3,4,5,6,7,8,9,10,11,12,13],[3,4,5,6,7,8,9,10,11,12,13],[3,4,5,6,7,8,9,10,11,12,13],[7,7,7,7,7,7,7,7,7,7,17]];
    var rw=[[0.9,-0.3,0.6,-1.1,0.2,0.8,-0.5,1.0,-0.8,0.4,-0.2],null,null,[0.5,-0.9,0.3,1.2,-0.4,0.8,-1.1,0.1,-0.6,1.0,0]];
    var raw=[], i, j;
    raw[0]=xs[0].map(function(x,j){ return 0.8*(x-8)+rw[0][j]*1.2; });
    raw[1]=xs[1].map(function(x){ return -Math.pow(x-8,2)/4; });
    raw[2]=xs[2].map(function(x,j){ return 0.8*(x-8)+[0.2,-0.1,0.15,-0.2,0.1,0,-0.1,0.2,-0.15,0.05,0][j]+(j===8?5.5:0); });
    raw[3]=xs[3].map(function(x,j){ return j===10?10:rw[3][j]*1.2; });
    var ds=[];
    for(i=0;i<4;i++){ var zx=stdz(xs[i]), f=ols(xs[i],raw[i]), res=xs[i].map(function(x,j){ return raw[i][j]-(f.a*x+f.b); }), zr=stdz(res);
      ds.push({x:zx.map(function(z){ return MX+SX*z; }), y:zx.map(function(z,j){ return MY+SY*(R*z+Math.sqrt(1-R*R)*zr[j]); })}); }
    var which=k.seg("Jeu de données",[["0","Jeu 1"],["1","Jeu 2"],["2","Jeu 3"],["3","Jeu 4"]],"0",function(){ mv={}; });
    var rm=k.toggle("Retirer le point influent (jeux 3 et 4)",false);
    k.button("Replacer les points",function(){ mv={}; });
    var ro=k.readouts(["Moyenne de x ; de y","Écart-type de x ; de y","r","Droite ŷ = a·x + b"]);
    var nt=k.note("","");
    var infl=[-1,-1,8,10], lay={}, cur=[];
    UI.drag(c,function(){ if(!lay.ax) return []; return cur.map(function(p,j){ return {id:j,x:lay.ax.X(p[0]),y:lay.ax.Y(p[1]),r:(j===infl[+which.value]?18:13)}; }); },
      function(id,q){ mv[which.value+"_"+id]=[UI.clamp(lay.ax.ix(q.x),0,22),UI.clamp(lay.ax.iy(q.y),0,14)]; k.redraw(); });
    k.draw(function(){
      var w=+which.value, d=ds[w], x=d.x.slice(), y=d.y.slice(), pi=infl[w], nm=0;
      for(var q=0;q<x.length;q++){ var m=mv[w+"_"+q]; if(m){ x[q]=m[0]; y[q]=m[1]; nm++; } }
      cur=x.map(function(v,j){ return [v,y[j]]; });
      var removed=rm.value&&pi>=0;
      var xr=x.slice(), yr=y.slice(); if(removed){ xr.splice(pi,1); yr.splice(pi,1); }
      var f0=ols(x,y), degen=ST.sd(xr)<1e-6, f=degen?{a:0,b:0}:ols(xr,yr), rr=degen?NaN:corr(xr,yr);
      c.clear(); var ax=S.draw.axes(c,{x0:0,x1:22,y0:0,y1:14,xl:"x",yl:"y",stepX:2,stepY:2,t:20}); lay.ax=ax;
      S.draw.fn(c,ax,function(t){ return f0.a*t+f0.b; },removed?S.draw.tint(P.grey,.9):P.red,removed?2:2.8,removed?[6,4]:null);
      if(removed&&!degen) S.draw.fn(c,ax,function(t){ return f.a*t+f.b; },P.mat,3);
      x.forEach(function(v,j){ var isI=(j===pi), mvd=!!mv[w+"_"+j]; S.draw.dot(c,ax.X(v),ax.Y(y[j]),isI?7:5,isI?(removed?P.orange:P.red):mvd?P.orange:P.ink); });
      if(pi>=0) S.draw.label(c,"point influent",ax.X(x[pi])+(x[pi]>15?-12:12),ax.Y(y[pi])-(y[pi]>12?-16:14),{color:P.red,align:x[pi]>15?"right":"left",size:11});
      S.draw.display(c,isFinite(rr)?"r = "+S.fmt(rr,2):"r = —",ax.L+70,ax.T+34,{w:112,h:46,caption:"coefficient de corrélation"});
      UI.hint(c,"glisse n'importe quel point",ax.X(15),ax.B-14,P.mat);
      ro.set(0,S.fmt(ST.mean(xr),2)+" ; "+S.fmt(ST.mean(yr),2)); ro.set(1,S.fmt(ST.sd(xr),2)+" ; "+S.fmt(ST.sd(yr),2)); ro.set(2,degen?"—":S.fmt(rr,3)); ro.set(3,degen?"—":S.fmt(f.a,3)+" x + "+S.fmt(f.b,2));
      if(nm) nt.set(nm+" point(s) déplacé(s) (en orange) : les statistiques ne sont plus identiques d'un jeu à l'autre. « Replacer les points » rétablit les données d'origine.","warn");
      else if(degen) nt.set("Sans le point influent, tous les x sont identiques : aucune droite ni aucun r ne peuvent être calculés. Toute la « corrélation » du jeu 4 venait d'un seul sujet.","warn"); else nt.set(w===0?"Nuage linéaire raisonnable : la droite résume bien.":w===1?"Relation courbe : la droite est inadaptée, malgré r = 0,82.":removed?"Sans le point influent, les statistiques changent : r et la droite dépendaient d'un seul sujet (pointillé : droite avec tous les points).":"Un point (en rouge) dicte la droite et r. Coche « retirer » ou fais-le glisser pour voir ce qui reste.",w===0?"ok":"warn");
    });
  }
});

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
/* refonte vague 7 (29/12/2026) : 200 personnes placées selon leur café et leur score de risque ; à tabac égal, le nuage se sépare en trois groupes plats ; si le café est tiré au sort, la flèche tabac → café est coupée et la corrélation s'efface */
var NMX = 400, GR = 5142, ZV = [-Math.sqrt(1.5), 0, Math.sqrt(1.5)];   /* graine de la démo, choisie pour être représentative : r brut 0,48 pour 0,49 attendu */
SFA.sim({
  id:"us-c10-correlation-contre-causalite", ch:"c10", tag:"Original · confusion",
  titre:"Corrélation n'est pas causalité : la variable cachée",
  resume:"Café et risque cardiaque corrélés… à cause du tabac. À tabac égal, ou si on tire le café au sort, le lien s'efface presque.",
  but:"Un facteur Z (tabac) influence à la fois X (tasses de café) et Y (score de risque cardiaque). Fais glisser le bouton de chaque flèche pour la rendre plus ou moins forte, puis compare trois façons de regarder : observer, comparer à tabac égal, tirer le café au sort. Clique une personne pour lire ses valeurs.",
  aRetenir:"Une corrélation observée entre X et Y peut provenir d'une variable de confusion Z qui agit sur les deux. Ajuster sur Z (stratifier, régression multiple) ou randomiser permet d'isoler l'effet propre de X.",
  piege:"Ajuster sur toutes les variables n'est pas toujours la solution : ajuster sur un médiateur ou un collisionneur crée des biais. Et on n'ajuste que sur ce qu'on a mesuré ; seul le tirage au sort protège aussi, en moyenne, des facteurs inconnus.",
  build:function(k,S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30.5;
    var vue = k.seg("Que fait-on ?", [["obs", "observer"], ["str", "à tabac égal"], ["alea", "tirer le café au sort"]], "obs", function(){ stop(); });
    var a = k.slider("Effet du tabac Z sur le café X", 0, 0.95, 0.05, 0.7, "", function(){ stop(); }), b = k.slider("Effet du tabac Z sur le risque Y", 0, 0.95, 0.05, 0.7, "", function(){ stop(); }), d = k.slider("Effet direct réel de X sur Y", 0, 0.6, 0.05, 0, "", function(){ stop(); }), n = k.slider("Nombre de personnes", 50, NMX, 10, 200, "", function(){ stop(); });
    k.button("Nouvelles personnes", function(){ stop(); tire(Math.floor(Math.random() * 4294967296)); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["r (X, Y)", "r ajusté sur Z", "Pente (points par tasse)", "Pente ajustée sur Z"]), nt = D.note(k);
    var st = {p: [], cz: 1, sp: 0, rd: 0, dr: 1, g3: 1, sel: -1, T: 0, wake: 7, drag: null, a: 9, lo: 20, hi: 80, pul: 0, z: 1, v: 1, f: 1};
    var COL = ["#7f93ad", D.ORANGE, D.RED], CT = ["#56687f", D.OTX, D.RED], NOM = [["ne fume pas", "non-fumeurs"], ["fume un peu", "un peu"], ["fume beaucoup", "beaucoup"]];
    function tire(seed){ var r = ST.rng(seed), i; st.p = []; st.sel = -1; for (i = 0; i < NMX; i++) st.p.push({g: Math.min(2, Math.floor(r() * 3)), e1: UI.gauss(r), e2: UI.gauss(r), e3: UI.gauss(r)}); }
    /* café observé X, café tiré au sort Xr (même moyenne, même dispersion), scores correspondants */
    function data(al){ var i, o = {x: [], y: [], z: [], g: []}; for (i = 0; i < n.value; i++){ var p = st.p[i], z = ZV[p.g], x = al ? p.e3 : a.value * z + Math.sqrt(1 - a.value * a.value) * p.e1; o.z.push(z); o.g.push(p.g); o.x.push(4 + x); o.y.push(50 + 10 * (b.value * z + d.value * x + 0.7 * p.e2)); } return o; }
    function calc(al){ var o = data(al), xz = corr(o.x, o.z), yz = corr(o.y, o.z), f = ols(o.x, o.y), q; o.r = corr(o.x, o.y); o.ra = (o.r - xz * yz) / Math.sqrt((1 - xz * xz) * (1 - yz * yz)); o.b1 = f.a; o.b0 = f.b; o.ba = o.ra * ST.sd(o.y) / ST.sd(o.x) * Math.sqrt((1 - yz * yz) / (1 - xz * xz)); o.gr = [0, 1, 2].map(function(j){ var X = [], Y = []; o.g.forEach(function(g, i){ if (g === j){ X.push(o.x[i]); Y.push(o.y[i]); } }); q = X.length > 2 ? ols(X, Y) : {a: 0, b: 50}; return {n: X.length, r: X.length > 2 ? corr(X, Y) : 0, a: q.a, b: q.b, x0: Math.min.apply(null, X), x1: Math.max.apply(null, X)}; }); return o; }
    function stop(){ demo.stop(); st.a = 9; st.cz = st.dr = st.g3 = st.z = st.v = st.f = 1; st.pul = 0; }
    var X0, X1; function start(){ a.set(0.7); b.set(0.7); d.set(0); n.set(200); tire(GR); X0 = calc(0); X1 = calc(1); var q = besoin(); st.lo = q[0]; st.hi = q[1]; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(u, v){ return D.ease(D.u(t, u, v)); }; st.a = t; st.dr = e(2.8, 3.6) * (1 - D.u(t, 9.3, 9.6)) + e(23.4, 24.1); st.cz = D.u(t, 6.6, 7.8); st.sp = e(9.6, 11.2) - e(19.6, 21); st.g3 = e(12.2, 13) - D.u(t, 19.3, 19.6); st.rd = e(21.3, 22.8); st.pul = t > 16.8 && t < 19 ? 1 : 0; st.z = D.ease(D.u(t, 6.5, 7.1)); st.v = D.u(t, 12.2, 12.6); st.f = D.ease(D.u(t, 15.8, 16.8)); vue.set(t < 9.3 ? "obs" : t < 19.6 ? "str" : "alea"); }
    function titre(t){ var r = function(v){ return D.fx(v, 2); }; return D.titre(t, [[0, "Le café abîme-t-il le cœur ?", ["200 personnes, données fictives", "200 personnes, données fictives"]],
        [2.8, [["Plus de café, plus de risque", D.INK]], ["corrélation nette : r ≈ " + r(X0.r) + ". Est-ce le café ?", "corrélation nette : r ≈ " + r(X0.r)]],
        [6.4, "Qui fume, dans ce nuage ?", ["chaque personne prend la couleur de son tabac", "une couleur selon le tabac"]],
        [9.4, "On compare à tabac égal", ["trois groupes : dans chacun, tous fument autant", "dans chaque groupe, tous fument autant"]],
        [12.2, [["Le lien s'efface presque", D.GREEN]], ["dans les groupes : r ≈ " + X0.gr.map(function(q){ return r(q.r); }).join(" ; "), "r ≈ " + X0.gr.map(function(q){ return r(q.r); }).join(" ; ")]],
        [15.8, [["Le tabac agit sur les deux", D.RED]], ["ici, qui fume plus boit plus de café et a plus de risque", "plus de café et plus de risque"]],
        [19.4, "Et si on tire le café au sort ?", ["c'est le hasard qui fixe le nombre de tasses", "le hasard fixe le nombre de tasses"]],
        [23.4, [["Tirage au sort : r ≈ " + r(X1.r), D.GREEN]], ["la flèche tabac → café est coupée, le lien s'efface", "la flèche tabac → café est coupée"]],
        [27.2, "Corrélation n'est pas causalité", ["compare à facteur égal, ou tire au sort"]]]); }
    /* ---- gestes : boutons des flèches, personnes ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), h = null, j = -1, bd = 12; (G.kn || []).forEach(function(q){ if (Math.hypot(q[0] - p.x, q[1] - p.y) < 18) h = q; }); if (!h) (G.pt || []).forEach(function(q, i){ var e = Math.hypot(q[0] - p.x, q[1] + 2 - p.y); if (e < bd){ bd = e; j = i; } });
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : j >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.drag = h; } else if (j >= 0){ stop(); st.sel = st.sel === j ? -1 : j; } }
      if (type === "drag" && st.drag){ var q = st.drag, vx = q[4] - q[2], vy = q[5] - q[3], u = ((p.x - q[2]) * vx + (p.y - q[3]) * vy) / (vx * vx + vy * vy); q[6].set(Math.round(D.clamp((u - 0.24) / 0.52, 0, 1) * q[7] / 0.05) * 0.05); }
      if (type === "up") st.drag = null; k.redraw(); });
    /* ---- petits dessins ---- */
    function tasse(ctx, x, y, col){ D.raw(ctx, function(){ var q = D.nt(ctx, col); ctx.strokeStyle = q; ctx.fillStyle = q; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x + 6, y - 0.5, 3.4, -1.4, 1.5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 7, y - 5); ctx.lineTo(x + 5.5, y - 5); ctx.lineTo(x + 5, y + 1); ctx.quadraticCurveTo(x + 4, y + 6, x - 0.8, y + 6); ctx.quadraticCurveTo(x - 5.5, y + 6, x - 6.5, y + 1); ctx.closePath(); ctx.fill(); [-3.5, 1.5].forEach(function(v){ ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x + v, y - 7); ctx.quadraticCurveTo(x + v + 2, y - 9, x + v, y - 11); ctx.stroke(); }); }); }
    function cigarette(ctx, x, y, col){ D.raw(ctx, function(){ var q = D.nt(ctx, col); D.rr(ctx, x - 9, y + 1, 6, 5, 1); ctx.fillStyle = "#d9964a"; ctx.fill(); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#ffffff"; ctx.fillRect(x - 3, y + 1, 9, 5); ctx.strokeStyle = "#7d8998"; ctx.lineWidth = 0.8; ctx.strokeRect(x - 3, y + 1, 9, 5); ctx.fillStyle = q; ctx.fillRect(x + 6, y + 1, 3, 5); ctx.strokeStyle = "#8c98a8"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x + 7.5, y - 1); ctx.bezierCurveTo(x + 4, y - 4, x + 10, y - 5, x + 6.5, y - 9); ctx.stroke(); }); }
    function coeur(ctx, x, y, col){ D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, col); ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.bezierCurveTo(x - 11, y - 1, x - 7, y - 9, x, y - 3.5); ctx.bezierCurveTo(x + 7, y - 9, x + 11, y - 1, x, y + 7); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 2.4, y); ctx.lineTo(x - 0.8, y - 3); ctx.lineTo(x + 1.2, y + 3); ctx.lineTo(x + 2.4, y); ctx.lineTo(x + 6, y); ctx.stroke(); }); }
    function de(ctx, x, y){ D.raw(ctx, function(){ D.rr(ctx, x - 8, y - 8, 16, 16, 4); ctx.fillStyle = D.dk(ctx) ? "#e8eef8" : "#ffffff"; ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.3; ctx.stroke(); [[-3.6, -3.6], [3.6, 3.6], [0, 0], [3.6, -3.6], [-3.6, 3.6]].forEach(function(q){ D.disc(ctx, x + q[0], y + q[1], 1.5, "#13233a"); }); }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, al = st.rd > 0.5, o = calc(al), oo = st.rd > 0 && st.rd < 1 ? calc(!al) : null, N = n.value, i, j, h, r2 = function(v){ return D.fx(v, 2); }, cf = a.value * b.value / Math.sqrt(b.value * b.value + 0.49) > 0.15, pts = function(v){ return r2(v) + (Math.abs(v) < 2 ? " point" : " points"); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (vue.value === "str") D.head(ctx, W, [["À tabac égal : ", D.INK], ["r ajusté ≈ " + r2(o.ra), Math.abs(o.ra) < 0.15 ? D.GREEN : D.RED]], ["sans tenir compte du tabac : r ≈ " + r2(o.r) + " ; dans chaque groupe, voir ci-dessous", "sans tenir compte du tabac : r ≈ " + r2(o.r), "tabac ignoré : r ≈ " + r2(o.r)]);
      else D.head(ctx, W, [[al ? "Café tiré au sort : " : "On observe : ", D.INK], ["r ≈ " + r2(o.r), Math.abs(o.r) < 0.15 ? D.GREEN : D.RED]], al ? ["le tabac ne décide plus du café : ce qui reste vient du café, ou du hasard", "ce qui reste vient du café, ou du hasard", "ce qui reste : le café ou le hasard"] : ["café et risque ; à tabac égal, r ajusté ≈ " + r2(o.ra), "à tabac égal, r ajusté ≈ " + r2(o.ra)]);
      /* ---- schéma causal ---- */
      var y0 = 90, hA = 140, yz = y0 + 29, yx = y0 + D.lerp(70, 110, st.z); D.card(ctx, 10, y0, W - 20, hA); G.kn = [];
      /* pastille : icône et nom côte à côte ; z < 1 : grande carte, icône au-dessus du nom */
      function puce(T, x, y, al0, col, ic, z){ var tx = Array.isArray(T) ? D.pick(ctx, T, 14, 800, mob ? 90 : 220) : T, s = D.lerp(16.5, 14, z), t0 = D.tw(ctx, tx, 14, 800), w = D.lerp(Math.max(mob ? 106 : 126, D.tw(ctx, tx, 16.5, 800) + 30), t0 + 42, z), h = D.lerp(98, 32, z), mg = (mob ? 4 : 34) * (1 - z), x0 = al0 === "l" ? x + mg : al0 === "r" ? x - w - mg : x - w / 2, zi = Math.min(1, z * 1.7), ec = D.lerp(2.5, 1, zi);
        D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, 16); ctx.fillStyle = dk ? "#1d2e4a" : "#ffffff"; ctx.fill(); }); D.zone(ctx, x0, y - h / 2, w, h, col, dk ? 0.16 : 0.08, 16); ctx.strokeStyle = col; ctx.lineWidth = 1.8; D.rr(ctx, x0, y - h / 2, w, h, 16); ctx.stroke();
        ctx.save(); ctx.translate(D.lerp(x0 + w / 2, x0 + 19, zi), D.lerp(y - 12, y + 0.5, zi)); ctx.scale(ec, ec); ic(ctx, 0, 0, col); ctx.restore(); D.T(ctx, tx, D.lerp(x0 + w / 2, x0 + 33 + t0 / 2, z), D.lerp(y + 31, y + 0.5, z), {s: s, w: 800, c: col}); return [x0, y - h / 2, x0 + w, y + h / 2]; }
      ctx.save(); ctx.globalAlpha = D.u(st.z, 0.7, 1); var bz = puce("Z : tabac", W / 2, yz + (1 - st.z) * -8, "c", D.RED, cigarette, 1); ctx.restore(); var bx = puce("X : café", 22, yx, "l", D.BLUE, al ? de : tasse, st.z), by = puce(["Y : risque cardiaque", "Y : risque"], W - 22, yx, "r", D.OTX, coeur, st.z);
      function fleche(xa, ya, xb, yb, v, col, sl, vmax, coupe, av){ if (av <= 0) return; if (av < 1){ xb = D.lerp(xa, xb, av); yb = D.lerp(ya, yb, av); } var w = v > 0 && !coupe ? 1.6 + v * 6.4 : 1.6, pu = st.pul && sl !== d ? 1 + 0.35 * Math.sin(st.T * 7) : 1;
        if (v <= 0 || coupe) D.line(ctx, [[xa, ya], [xb, yb]], D.MUT, 1.6, [4, 4]); else D.arrow(ctx, xa, ya, xb, yb, col, w * pu, 11 + v * 6);
        if (coupe){ var xm = D.lerp(xa, xb, 0.5), ym = D.lerp(ya, yb, 0.5); D.raw(ctx, function(){ D.disc(ctx, xm, ym, 11, dk ? D.N.card : "#ffffff"); }); D.line(ctx, [[xm - 7, ym - 7], [xm + 7, ym + 7]], D.RED, 3.4); D.line(ctx, [[xm + 7, ym - 7], [xm - 7, ym + 7]], D.RED, 3.4); return; }
        var u = 0.24 + 0.52 * v / vmax, kx = D.lerp(xa, xb, u), ky = D.lerp(ya, yb, u); G.kn.push([kx, ky, xa, ya, xb, yb, sl, vmax]); if (!on){ D.dot(ctx, kx, ky, v > 0 ? col : D.MUT, 7.5); if (!st.drag) D.appel(ctx, kx, ky, 8, v > 0 ? col : D.MUT, st.T); } }
      var xm1 = (bx[0] + bx[2]) / 2, xm2 = (by[0] + by[2]) / 2; fleche(bz[0] + 4, yz + 10, xm1 + 16, bx[1] - 5, a.value, D.RED, a, 0.95, al, st.f); fleche(bz[2] - 4, yz + 10, xm2 - 16, by[1] - 5, b.value, D.RED, b, 0.95, 0, st.f); fleche(bx[2] + 7, yx, by[0] - 7, yx, d.value, D.BLUE, d, 0.6, 0, 1);
      ctx.save(); ctx.globalAlpha = D.u(st.f, 0.6, 1); D.T(ctx, al ? "coupé" : on ? "agit sur" : "effet " + D.nz(a.value, 2), D.lerp(bz[0], xm1, 0.5) - 14, yz + 16, {s: 13.5, w: 800, c: al ? D.MUT : D.RED, a: "right"}); D.T(ctx, on ? "agit sur" : "effet " + D.nz(b.value, 2), D.lerp(bz[2], xm2, 0.5) + 14, yz + 16, {s: 13.5, w: 800, c: D.RED, a: "left"}); ctx.restore();
      if (st.v < 1){ ctx.save(); ctx.globalAlpha = 1 - st.v; var xq = (bx[2] + by[0]) / 2, rq = D.lerp(mob ? 19 : 23, 14, st.z) + (on ? 1.2 * Math.sin(st.T * 4) : 0); D.raw(ctx, function(){ D.disc(ctx, xq, yx, rq, dk ? D.N.card : "#ffffff"); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xq, yx, rq, 0, 6.2832); ctx.stroke(); D.T(ctx, "?", xq, yx + 1, {s: D.lerp(mob ? 25 : 30, 18, st.z), w: 800, c: D.INK}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = st.v; D.fit(ctx, d.value > 0 ? ["effet direct " + D.nz(d.value, 2), "effet " + D.nz(d.value, 2)] : ["aucun effet direct", "aucun effet", "effet 0"], (bx[2] + by[0]) / 2, yx - 19, by[0] - bx[2] - 12, {s: 13, w: 800, c: d.value > 0 ? D.BLUE : D.MUT}); ctx.restore();
      /* ---- les personnes ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, L = 46, R = W - 24, T = yb + D.lerp(60, 70, st.sp), B = 610 - 42, lo = st.lo, hi = st.hi, gap = mob ? 8 : 14, pw = (R - L - 2 * gap) / 3, sp = st.sp, Y = function(v){ return D.clamp(B - (v - lo) / (hi - lo) * (B - T), T - 4, B); }, XS = function(x, g){ x = (D.clamp(x, 0.5, 7.5) - 0.5) / 7; return D.lerp(L + x * (R - L), L + g * (pw + gap) + x * pw, sp); }; D.card(ctx, 10, yb, W - 20, hB);
      D.fit(ctx, ["score de risque cardiaque (fictif)", "score de risque (fictif)"], 22, yb + 18, W * 0.6, {s: 13.5, w: 800, a: "left"}); if (sp < 0.5 && (st.dr > 0 || !on)){ ctx.save(); ctx.globalAlpha = D.clamp(st.dr, 0, 1) * (1 - 2 * sp); D.T(ctx, "r ≈ " + r2(o.r), W - 22, yb + 19, {s: 19, w: 800, c: D.INK, a: "right"}); ctx.restore(); }
      var ps = hi - lo > 90 ? 20 : 10; for (i = -20; i <= 120; i += ps) if (i > lo + 1 && i < hi - 1){ D.raw(ctx, function(){ D.line(ctx, [[L, Y(i)], [R, Y(i)]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", 1); }); D.T(ctx, i < 0 ? "−" + -i : i, L - 8, Y(i), {s: 12.5, w: 600, c: D.MUT, a: "right"}); }
      if (sp < 1){ ctx.save(); ctx.globalAlpha = 1 - D.u(sp, 0, 0.5); for (i = 1; i <= 7; i++) D.T(ctx, i, L + (i - 0.5) / 7 * (R - L), B + 13, {s: 12.5, w: 600, c: D.MUT}); D.trait(ctx, L, B, R, B); ctx.restore(); }
      if (sp > 0.5){ ctx.save(); ctx.globalAlpha = D.u(sp, 0.5, 1); for (j = 0; j < 3; j++){ var lj = L + j * (pw + gap); D.zone(ctx, lj - 2, T - 4, pw + 4, B - T + 4, COL[j], dk ? 0.1 : 0.07, 5); D.trait(ctx, lj, B, lj + pw, B); for (i = 2; i <= 6; i += 2) D.T(ctx, i, lj + (i - 0.5) / 7 * pw, B + 13, {s: 12.5, w: 600, c: D.MUT}); D.fit(ctx, NOM[j], lj + pw / 2, yb + 38, pw + gap - 4, {s: 13.5, w: 800, c: CT[j]}); if (st.g3 > 0){ ctx.save(); ctx.globalAlpha *= st.g3; D.T(ctx, "r ≈ " + r2(o.gr[j].r), lj + pw / 2, yb + 55, {s: 15, w: 800, c: CT[j], halo: true}); ctx.restore(); } } ctx.restore(); }
      D.T(ctx, "tasses de café par jour", (L + R) / 2, B + 30, {s: 13, w: 700, c: D.MUT});
      /* légende des couleurs */
      if (st.cz > 0 && sp < 0.5){ ctx.save(); ctx.globalAlpha = st.cz * (1 - 2 * sp); var lx = 22; for (j = 0; j < 3; j++){ D.pion(ctx, lx + 6, yb + 37, 3.4, COL[j]); lx += 17 + D.T(ctx, D.pick(ctx, NOM[j], 13, 800, mob ? 70 : 110), lx + 16, yb + 40, {s: 13, w: 800, c: CT[j], a: "left"}) + (mob ? 9 : 16); } ctx.restore(); }
      G.pt = []; var rp = N > 260 ? 2.7 : N > 120 ? 3.3 : 4; for (i = 0; i < N; i++){ var x = o.x[i], y = o.y[i]; if (oo){ var e = al ? 1 - st.rd : st.rd; x = D.lerp(x, oo.x[i], e); y = D.lerp(y, oo.y[i], e); } var g = o.g[i], q = st.p[i], ap = on ? D.u(st.a, 0.05 + (x / 8) * 1.9, 0.4 + (x / 8) * 1.9) : 1; if (ap <= 0){ G.pt.push([-99, -99]); continue; } var px = XS(x, g), py = Y(y) - (1 - ap) * 16; G.pt.push([px, py]); if (st.cz < 1) D.pion(ctx, px, py - rp * 0.7, rp, D.TONS[i % 4], ap * (1 - st.cz)); if (st.cz > 0) D.pion(ctx, px, py - rp * 0.7, rp, COL[g], ap * st.cz); }
      /* droites de régression */
      if (st.dr > 0 && sp < 0.5){ var xa = Math.min.apply(null, o.x), xb = Math.max.apply(null, o.x), xe = D.lerp(xa, xb, D.clamp(st.dr, 0, 1)); ctx.save(); ctx.globalAlpha = 1 - 2 * sp; D.raw(ctx, function(){ D.line(ctx, [[XS(xa, 0), Y(o.b0 + o.b1 * xa)], [XS(xe, 0), Y(o.b0 + o.b1 * xe)]], dk ? D.N.card : "#ffffff", 6.5); }); D.line(ctx, [[XS(xa, 0), Y(o.b0 + o.b1 * xa)], [XS(xe, 0), Y(o.b0 + o.b1 * xe)]], D.INK, 3.4); ctx.restore(); }
      if (sp > 0.5 && st.g3 > 0) for (j = 0; j < 3; j++){ var f = o.gr[j]; if (f.n < 3) continue; var x1 = D.lerp(f.x0, f.x1, st.g3), P = [[XS(f.x0, j), Y(f.b + f.a * f.x0)], [XS(x1, j), Y(f.b + f.a * x1)]]; D.raw(ctx, function(){ D.line(ctx, P, dk ? D.N.card : "#ffffff", 6.5); }); D.line(ctx, P, D.INK, 3.4); }
      if (st.sel >= 0 && st.sel < N && !oo){ var s = st.sel, ps2 = G.pt[s], tx = D.fx(o.x[s], 1) + " tasses · score " + D.fx(o.y[s], 0), wt = D.tagW(ctx, tx, 13); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ps2[0], ps2[1], rp * 2.4 + 1, 0, 6.2832); ctx.stroke(); D.tag(ctx, tx, D.clamp(ps2[0], 18 + wt / 2, W - 18 - wt / 2), ps2[1] < T + 40 ? ps2[1] + 26 : ps2[1] - 24, {s: 13, c: CT[o.g[s]]}); }
      V.end();
      ro.set(0, !on || t >= 2.8 && (t < 19.4 || t >= 23.4) ? r2(o.r) : "—"); ro.set(1, !on || t >= 12.2 && t < 19.4 ? r2(o.ra) : "—"); ro.set(2, !on || t >= 2.8 && (t < 19.4 || t >= 23.4) ? r2(o.b1) : "—"); ro.set(3, !on || t >= 12.2 && t < 19.4 ? r2(o.ba) : "—");
      if (on) nt("Données et liens fictifs : aucune conclusion médicale. " + (t < 12.2 ? "" : "Ici, le café n'a aucun effet direct sur le score (réglage 0). ") + "Dans la démo, le tirage est toujours le même, choisi pour être représentatif.");
      else if (al) nt((d.value > 0 ? "Le café a un effet direct (" + D.nz(d.value, 2) + ") : tirer au sort ne l'efface pas, la pente mesure cet effet, environ " + pts(o.b1) + " par tasse, pour un effet réglé à " + D.nz(10 * d.value, 1) + "." : "Le café n'a aucun effet direct : une fois le café tiré au sort, il ne reste qu'une petite corrélation due au hasard.") + " Données fictives.", "ok");
      else if (d.value === 0 && cf && Math.abs(o.r) > 0.2) nt("X n'a aucun effet direct sur Y, pourtant r ≈ " + r2(o.r) + " : la corrélation vient du tabac. Après ajustement, r ≈ " + r2(o.ra) + ". Données fictives.", "warn");
      else if (d.value > 0) nt("Il existe un vrai effet direct de X : réglé à " + D.nz(10 * d.value, 1) + (d.value < 0.2 ? " point" : " points") + " par tasse. La pente ajustée l'estime à " + pts(o.ba) + " par tasse ; la pente brute, " + r2(o.b1) + (cf ? ", y mélange l'effet du tabac" : ", est proche, car le tabac n'agit pas à la fois sur les deux") + ". Données fictives.", "ok");
      else nt("Peu de confusion : le tabac agit faiblement, ou pas du tout, sur l'un des deux. " + (Math.abs(o.r) > 0.15 ? "La corrélation observée, r ≈ " + r2(o.r) + ", vient surtout du hasard de l'échantillon." : "Café et risque sont à peine corrélés.") + " Données fictives.", "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    function besoin(){ var o = data(vue.value === "alea"), m = [35, 65]; o.y.forEach(function(v){ m[0] = Math.min(m[0], v); m[1] = Math.max(m[1], v); }); return [m[0] - 3, m[1] + 2]; }
    k.loop(function(){ var dt = tick(), v = vue.value, s = dt / 1.1; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.sp = D.clamp(st.sp + (v === "str" && st.rd <= 0 ? s : v === "str" ? 0 : -s), 0, 1); st.rd = D.clamp(st.rd + (v === "alea" && st.sp <= 0 ? s : v === "alea" ? 0 : -s), 0, 1); if (!st.drag){ var q = besoin(); ["lo", "hi"].forEach(function(z, i){ var e = q[i] - st[z]; st[z] += Math.abs(e) < 0.05 ? e : e * Math.min(1, dt * 7); }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* <v8 us-c10-regression-logistique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : 40 patients, une droite qui sort de [0 ; 1], puis la courbe en S qui s'ajuste ; l'équation suit */
var M = D.M, H = 620, XM = 12;
SFA.sim({
  id:"us-c10-regression-logistique", ch:"c10", tag:"Option · introduction",
  titre:"Régression logistique : probabilité, odds et courbe en S",
  resume:"Expliquer un événement oui/non (complication) par une variable continue : p = 1/(1 + e^−(β₀ + β₁x)).",
  but:"40 patients fictifs : concentration d'un biomarqueur (x) et survenue d'une complication (points pleins en haut) ou non (cercles en bas). Glisse la courbe en S par ses poignées, verte (centre) et orange (pente), ou cherche l'ajustement optimal ; glisse le point bleu pour lire la probabilité, les odds (la cote) et l'odds ratio.",
  aRetenir:"ln(odds) = β₀ + β₁x. e<sup>β₁</sup> est l'odds ratio pour une augmentation de x d'une unité. La probabilité vaut 50 % en x = −β₀/β₁. Les coefficients se trouvent par maximum de vraisemblance, pas par moindres carrés.",
  piege:"Une droite ajustée sur des 0/1 prédit des « probabilités » hors de [0 ; 1] ; la sigmoïde reste entre 0 et 1. Un OR de e<sup>β₁</sup> concerne les odds, pas la probabilité.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 19.5, T0 = 0, G = {}, drag = null, wake = 5, r = ST.rng(2), X = [], Y = [], i;
    for (i = 0; i < 40; i++){ var x = 0.25 + i * 0.25; X.push(x); Y.push(r() < 1 / (1 + Math.exp(-(-3.5 + 0.7 * x))) ? 1 : 0); } var n1 = Y.reduce(function(a, b){ return a + b; }, 0);
    function sg(z){ return 1 / (1 + Math.exp(-z)); }
    function ll(b0, b1){ var s = 0; for (var j = 0; j < 40; j++){ var p = Math.min(1 - 1e-12, Math.max(1e-12, sg(b0 + b1 * X[j]))); s += Y[j] ? Math.log(p) : Math.log(1 - p); } return s; }
    var best = (function(){ var b0 = 0, b1 = 0, j; for (var it = 0; it < 50; it++){ var g0 = 0, g1 = 0, a = 0, b = 0, d = 0; for (j = 0; j < 40; j++){ var p = sg(b0 + b1 * X[j]), w = p * (1 - p); g0 += Y[j] - p; g1 += (Y[j] - p) * X[j]; a += w; b += w * X[j]; d += w * X[j] * X[j]; } var q = a * d - b * b; b0 += (d * g0 - b * g1) / q; b1 += (-b * g0 + a * g1) / q; } return [b0, b1]; })(), lin = ols(X, Y), LM = ll(best[0], best[1]), O0 = Math.round(best[0] * 10) / 10, O1 = Math.round(best[1] * 100) / 100;
    var b0 = k.slider("β₀ (ordonnée)", -10, 2, 0.1, -1, "", stop), b1 = k.slider("β₁ (effet du biomarqueur)", -0.5, 2.5, 0.01, 0.2, "", stop), x0 = k.slider("Biomarqueur x pour lire la probabilité", 0, 10, 0.25, 6, "", stop), cmp = k.toggle("Comparer à une droite ajustée par moindres carrés", false, stop);
    k.button("Ajustement optimal (maximum de vraisemblance)", function(){ stop(); b0.set(O0); b1.set(O1); }, true);
    var demo = D.demo(k, function(){ cmp.set(false); drive(0); }), ro = k.readouts(["Probabilité en x", "Odds en x", "OR pour +1 unité", "x où p = 50 %", "Log-vraisemblance (max : " + D.fx(LM, 1) + ")"]), nt = D.note(k), v = {b0:-1, b1:0.2, x:6, u:1};
    function stop(){ demo.stop(); wake = 3; }
    function drive(t){ var w = D.ease(D.u(t, 10.4, 12.9)); v = {b0:D.lerp(-1, O0, w), b1:D.lerp(0.2, O1, w), x:6, u:D.ease(D.u(t, 7.3, 8.6))}; b0.set(Math.round(v.b0 * 10) / 10); b1.set(Math.round(v.b1 * 100) / 100); x0.set(Math.round(v.x * 4) / 4); }
    var p6 = sg(O0 + O1 * 6), f2 = function(z){ return D.fx(z, 2); }, pc0 = function(p){ return D.fx(p * 100, 0) + " %"; };
    var TI = [[0, "Taux de 6 dans le sang : quel risque ?"],
      [3.2, [["À 12, une droite donne "], [pc0(lin.a * 12 + lin.b) + " !", "RO"]], ["impossible : une probabilité s'arrête à 100 %", "une probabilité s'arrête à 100 %"]],
      [7.3, [["Un S "], ["reste entre 0 et 100 %", "BL"]]],
      [10.3, "On garde la courbe qui colle le mieux"],
      [13.2, [["Taux de 6 : "], ["environ " + pc0(p6) + " de risque", "BL"]], ["la courbe en S répond pour chaque taux"]]];
    function poignees(){ var B1 = +b1.value, B0 = +b0.value, x5 = B1 ? -B0 / B1 : null; return {x5:x5 !== null && x5 >= 0 && x5 <= XM ? x5 : null, x9:B1 > 0.02 && x5 + Math.log(9) / B1 < XM && x5 + Math.log(9) / B1 > 0 ? x5 + Math.log(9) / B1 : null}; }
    c.pointer(function(type, qq){ var p = V.pt(qq), b = null, bd = 26; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; b = h; } }); wake = 3;
      if (type === "move"){ c.cv.style.cursor = b ? "ew-resize" : "default"; return; } if (type === "down" && b){ stop(); drag = b[0]; G.x5 = +b1.value ? -b0.value / b1.value : 5; }
      if (type === "drag" && drag){ var z = D.clamp(G.A.ix(p.x), 0, XM); if (drag === "x") x0.set(D.clamp(Math.round(z * 4) / 4, 0, 10)); if (drag === "c") b0.set(D.clamp(Math.round(-b1.value * z * 10) / 10, -10, 2)); if (drag === "s"){ var B = D.clamp(Math.round(Math.log(9) / Math.max(0.3, z - G.x5) * 100) / 100, 0.05, 2.5); b1.set(B); b0.set(D.clamp(Math.round(-B * G.x5 * 10) / 10, -10, 2)); } }
      if (type === "up") drag = null; render(); });
    function part(ctx, o, fn){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= Math.min(1, o); fn(); ctx.restore(); } }
    function zt(B0, B1, fin){ return [["*z*", "EN"], [" = ", "EN"], [D.nz(B0, 1), "VE"], [B1 < 0 ? " − " : " + ", "EN"], [D.nz(Math.abs(B1), 2), "OR"], fin ? [" × " + fin, "EN"] : [" *x*", "EN"]]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI); if (!on) v = {b0:+b0.value, b1:+b1.value, x:+x0.value, u:1}; var B0 = v.b0, B1 = v.b1, z = B0 + B1 * v.x, p = sg(z), L = ll(B0, B1), opt = L >= LM - 0.1, fl = function(x){ return lin.a * x + lin.b; }, fn = function(x){ return v.u >= 1 ? sg(B0 + B1 * x) : D.lerp(fl(x), sg(B0 + B1 * x), v.u); };
      M.page(ctx, W, H); if (on){ ctx.save(); if (!h[2]) ctx.translate(0, 10); M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); ctx.restore(); }
      else M.head(ctx, W, [["*x* = " + D.nz(v.x, 2) + " : "], [(p > 0.995 && p < 1 ? "plus de 99 %" : p < 0.005 ? "moins de 1 %" : pc0(p)) + " de risque", "BL"]], opt ? ["c'est la courbe qui colle le mieux aux 40 patients", "la courbe qui colle le mieux"] : ["glisse les poignées pour coller aux 40 patients", "glisse les poignées"]);
      /* ---- équation ---- */
      var s = mob ? 25 : 30, eqs = {s:s, mx:W - 34}, ye = 122, log = [["*p*", "BL"], [" = ", "EN"], {f:[["1"], ["1 + e^{−*z*}"]]}, ["   ", "EN"]], E;
      if (!on || (t >= 7.3 && t < 13.2)) E = [7.3, log.concat(zt(Math.round(B0 * 10) / 10, Math.round(B1 * 100) / 100))]; else if (t < 3.2) E = [0, [["*p*", "BL"], [" = ?", "EN"]]]; else if (t < 7.3) E = [3.2, [["*p*", "RO"], [" = 0,0987 × 12 − 0,0308 ≈ ", "EN"], ["1,15", "RO"]]];
      else E = [13.2, [["*p*", "BL"], [" = ", "EN"], {f:[["1"], ["1 + e^{−" + f2(O0 + O1 * 6) + "}"]]}, [" ≈ ", "EN"], [f2(p6), "BL"], mob ? ["", "EN"] : ["     ", "EN"]].concat(mob ? [] : zt(O0, O1, "6"))];
      part(ctx, on ? D.u(t, E[0], E[0] + 0.3) : 1, function(){ M.eq(ctx, E[1], W / 2, ye, eqs); });
      /* ---- graphe ---- */
      var A = G.A = M.axes(ctx, {L:mob ? 62 : 70, R:W - 30, T:192, B:480, x0:0, x1:XM, y0:-0.10, y1:1.2, xt:[2, 4, 6, 8, 10, 12].map(function(q){ return [q, on && q === 6 && (t < 3.2 || t >= 13.2) ? "" : String(q)]; }), yt:[[0, "0 %"], [0.5, "50 %"], [1, "100 %"]], ny:""}), y1 = A.Y(1), ya = A.Y(0), cx = A.X(v.x);
      M.T(ctx, "probabilité de complication", 20, A.T - 20, {s:15.5, st:"i", c:"BL"}); M.line(ctx, [[A.L, y1], [A.R, y1]], "GR", 1.2, [5, 5]); M.T(ctx, mob ? "taux *x*" : "taux du biomarqueur *x*", A.R + 10, ya + 35, {s:15.5, a:"right"});
      var dr = on ? Math.min(D.u(t, 3.2, 3.6), 1 - D.u(t, 7.3, 8)) : cmp.value ? 1 : 0, dx = on ? D.lerp(0, XM, D.ease(D.u(t, 3.2, 4.1))) : XM;
      if (dr > 0) part(ctx, dr, function(){ M.zone(ctx, function(g){ g.rect(A.L, A.T, A.R - A.L, y1 - A.T); }, "RO", 0.08); M.courbe(ctx, fl, A, 0, dx, "RO", 2.4, [8, 5]); if (dx >= XM){ M.pt(ctx, A.X(XM), A.Y(fl(XM)), "RO", 6); M.T(ctx, pc0(fl(XM)), A.X(XM) - 12, A.Y(fl(XM)) - 5, {s:18, c:"RO", st:"b", a:"right"}); } });
      /* écart de chaque patient à la courbe, pendant l'ajustement */
      var ga = on ? Math.min(D.u(t, 10.3, 10.6), 1 - D.u(t, 13.2, 13.6)) : drag === "c" || drag === "s" ? 1 : 0; if (ga > 0) part(ctx, ga * 0.75, function(){ X.forEach(function(q, j){ M.line(ctx, [[A.X(q), A.Y(Y[j])], [A.X(q), A.Y(fn(q))]], M.pale(ctx, Y[j] ? "EN" : "GR", 0.45), 1.3); }); });
      var vs = !on || t >= 7.3; if (vs) M.courbe(ctx, fn, A, 0, XM, "BL", 3.4);
      X.forEach(function(q, j){ if (Y[j]) M.pt(ctx, A.X(q), y1, "EN", mob ? 3.6 : 4.6); else M.cercle(ctx, A.X(q), ya, mob ? 3.6 : 4.6, "GR", 1.8, true); });
      var yl = y1 - 15; M.pt(ctx, A.L + 12, yl, "EN", 4.5); M.T(ctx, "complication (" + n1 + ")", A.L + 22, yl, {s:15}); M.cercle(ctx, 27, ya + 35, 4.5, "GR", 1.8, true); M.T(ctx, "pas de complication (" + (40 - n1) + ")", 38, ya + 35, {s:mob ? 14.5 : 15, c:"GR"});
      /* lecture en x */
      var lec = vs && (!on || t >= 13.2), hv = on ? D.ease(D.u(t, 13.2, 13.7)) : 1, hh = on ? D.ease(D.u(t, 13.6, 14.3)) : 1, hq = on && t < 3.5 ? D.ease(D.u(t, 0.1, 1.1)) * (1 - D.u(t, 3.2, 3.5)) : 0;
      if (hq > 0) M.line(ctx, [[cx, ya], [cx, D.lerp(ya, y1 + 12, hq)]], "BL", 1.7, [5, 4]); if (lec){ M.line(ctx, [[cx, ya], [cx, D.lerp(ya, A.Y(p), hv)]], "BL", 1.7, [5, 4]); if (hh > 0) M.line(ctx, [[cx, A.Y(p)], [D.lerp(cx, A.L, hh), A.Y(p)]], "BL", 1.7, [5, 4]); }
      if (on && (t < 3.2 || lec)){ M.pt(ctx, cx, ya, "BL", 5); M.T(ctx, "6", cx, ya + 15, {s:17, c:"BL", st:"b", a:"center"}); }
      if (on && t < 3.5) part(ctx, 1 - D.u(t, 3.2, 3.5), function(){ M.T(ctx, "?", cx + 15, A.Y(0.5) + 3 * Math.sin(t * 4), {s:34, c:"BL", st:"b", a:"center"}); });
      G.h = []; if (!on){ var P = poignees(); if (P.x5 !== null){ M.poi(ctx, A.X(P.x5), A.Y(0.5), "VE", 7, T0); G.h.push(["c", A.X(P.x5), A.Y(0.5)]); } if (P.x9 !== null){ M.poi(ctx, A.X(P.x9), A.Y(0.9), "OR", 7, T0 + 0.6); G.h.push(["s", A.X(P.x9), A.Y(0.9)]); } }
      if (lec){ if (on && SFA.studio) M.pt(ctx, cx, A.Y(p), "BL", 6.5); else { M.poi(ctx, cx, A.Y(p), "BL", 7.5, on && t < 14.3 ? null : T0 + 0.3); G.h.push(["x", cx, A.Y(p)]); }
        var ht = B1 >= 0, yt = A.Y(p), bas = ht && cx - A.L > 62 ? yt > A.T + 40 && p < 0.86 : false; M.T(ctx, (p > 0.995 ? "> 99" : p < 0.005 ? "< 1" : D.fx(p * 100, 0)) + " %", bas ? cx - 13 : cx + 13, bas ? yt - 17 : p > 0.5 ? yt + 21 : yt - 17, {s:21, c:"BL", st:"b", a:bas ? "right" : "left"}); }
      /* ---- vraisemblance : plus elle est haute, mieux la courbe colle ---- */
      var la = 40, lb = W - 44, yv = 556, lo = -40, hi = -19, LX = function(q){ return la + (D.clamp(q, lo, hi) - lo) / (hi - lo) * (lb - la); }; M.fl(ctx, la, yv, lb + 12, yv, "EN", 1.3, 9); M.T(ctx, "log-vraisemblance", 20, yv - 24, {s:15.5, st:"i"}); [-40, -35, -30, -25].forEach(function(q){ M.line(ctx, [[LX(q), yv - 3.5], [LX(q), yv + 3.5]], "EN", 1.2); M.T(ctx, D.fx(q, 0), LX(q), yv + 16, {s:14, c:"GR", a:"center"}); });
      M.line(ctx, [[LX(LM), yv - 9], [LX(LM), yv + 8]], "RO", 2.2); M.T(ctx, "max " + D.fx(LM, 1), LX(LM), yv + 18, {s:15, c:"RO", a:"center"});
      if (!on || t >= 10.3) part(ctx, on ? D.u(t, 10.3, 10.6) : 1, function(){ var xl = LX(L); M.line(ctx, [[la, yv], [xl, yv]], opt ? "RO" : "EN", 4.5); M.pt(ctx, xl, yv, opt ? "RO" : "EN", 6.5); if (!opt || !on) M.T(ctx, (L < lo ? "← " : "") + D.fx(L, 1), Math.max(xl, L < lo ? 190 : 172), yv - 20, {s:17, c:opt ? "RO" : "EN", a:"center"}); });
      M.leg(ctx, W, H - 20, [["*β*_{0} : décale", "VE"], ["*β*_{1} : raidit", "OR"], ["*p* : probabilité", "BL"]], mob ? 14.5 : 16); V.end();
      if (on && t < 13.2){ [0, 1, 2, 3].forEach(function(q){ ro.set(q, "?"); }); ro.set(4, t < 10.3 ? "?" : "≈ " + D.fx(L, 1)); nt(t < 3.2 ? "40 patients fictifs : 19 ont eu une complication. On cherche la probabilité de complication pour un taux de 6." : t < 7.3 ? "La droite des moindres carrés passe au mieux entre les points, mais elle sort de [0 ; 1] : ici 1,15 pour x = 12." : t < 10.3 ? "La courbe en S (sigmoïde) s'approche de 0 et de 1 sans jamais les atteindre." : "On décale et on raidit la courbe : la log-vraisemblance monte jusqu'à son maximum, " + D.fx(LM, 1) + "."); return; }
      ro.set(0, (p > 0.9999 ? "> 99,9" : "≈ " + D.fx(100 * p, 1)) + " %"); ro.set(1, p > 0.9999 ? "> 10 000" : "≈ " + f2(p / (1 - p))); ro.set(2, "≈ " + f2(Math.exp(B1))); ro.set(3, Math.abs(B1) < 1e-9 ? "—" : (Math.abs(-B0 / B1 * 100 - Math.round(-B0 / B1 * 100)) < 1e-6 ? "" : "≈ ") + f2(-B0 / B1)); ro.set(4, "≈ " + D.fx(L, 1));
      nt(opt ? "Vraisemblance maximale, à 0,1 près. Le maximum est en z = ln(odds) = " + D.nz(O0, 1) + " + " + D.nz(O1, 2) + " x : là, chaque unité de biomarqueur multiplie les odds par e^" + D.nz(O1, 2) + " ≈ " + f2(Math.exp(O1)) + "." : cmp.value ? "La droite rouge sort de [0 ; 1] : une « probabilité » négative ou supérieure à 1 n'a pas de sens. La sigmoïde reste dans [0 ; 1]." : "z = ln(odds) = β₀ + β₁x. Rapproche la log-vraisemblance de son maximum (" + D.fx(LM, 1) + ") en glissant le centre (poignée verte, 50 %) et la pente (poignée orange, 90 %).", opt ? "ok" : ""); }
    k.draw(function(){ wake = Math.max(wake, 2); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 us-c10-regression-logistique> */
})();
