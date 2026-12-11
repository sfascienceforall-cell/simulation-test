/*B6S-LIB*/
/*B6S-LIB : petites aides de dessin des scènes (lot refonte Terminale), identiques dans chaque fichier qui les utilise */
window.B6S = window.B6S || (function(){
  var D = {}, F = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
  D.F = F;
  D.cl = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  D.ease = function(t){ t = D.cl(t, 0, 1); return t * t * (3 - 2 * t); };
  D.rgb = function(h){ if (h.indexOf("rgb") === 0) return h.replace(/[^0-9.,]/g, "").split(",").map(Number); h = h.replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
  /* éclaircit (f > 0) ou assombrit (f < 0) une couleur hex */
  D.sh = function(h, f, a){ var c = D.rgb(h), t = f > 0 ? 255 : 0, k = Math.abs(f); return "rgba(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + "," + (a == null ? 1 : a) + ")"; };
  D.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  /* texte : o = {s: taille, w: graisse, c: couleur, a: alignement, b: ligne de base, halo: couleur, mono, it} */
  D.T = function(ctx, s, x, y, o){
    o = o || {}; ctx.save(); var sz = Math.max(11, o.s || 12);
    ctx.font = (o.it ? "italic " : "") + (o.w || 700) + " " + sz + "px " + (o.mono ? "'JetBrains Mono', ui-monospace, monospace" : F);
    ctx.textAlign = o.a || "center"; ctx.textBaseline = o.b || "middle";
    if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = o.c || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
  };
  D.tw = function(ctx, s, size, w){ ctx.save(); ctx.font = (w || 700) + " " + Math.max(11, size) + "px " + F; var m = ctx.measureText(s).width; ctx.restore(); return m; };
  /* étiquette sobre : texte sombre sur blanc 85 %, sans liseré ; renvoie la largeur */
  D.tag = function(ctx, txt, x, y, o){
    o = o || {}; var sz = Math.max(11, o.s || 11.5), w = D.tw(ctx, txt, sz, o.w || 800) + 14, h = sz + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    ctx.save(); D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    D.T(ctx, txt, x0 + w / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#1d2a3a"}); return w;
  };
  /* cartouche blanc avec ombre portée */
  D.card = function(ctx, x, y, w, h, o){
    o = o || {}; ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sa == null ? 0.18 : o.sa) + ")"; ctx.shadowBlur = o.blur == null ? 12 : o.blur; ctx.shadowOffsetY = 3;
    D.rr(ctx, x, y, w, h, o.r == null ? 10 : o.r); ctx.fillStyle = o.fill || "rgba(255,255,255,.95)"; ctx.fill();
    ctx.shadowColor = "transparent"; if (o.stroke !== false){ ctx.lineWidth = o.lw || 1; ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.stroke(); }
    ctx.restore();
  };
  D.shadow = function(ctx, x, y, rx, ry, a){ ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? 0.28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)"); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  /* sphère ombrée */
  D.ball = function(ctx, x, y, r, col, a){
    ctx.save(); if (a != null) ctx.globalAlpha = a;
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, D.sh(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, D.sh(col, -0.42));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
  };
  D.cap = function(ctx, x1, y1, x2, y2, w, col){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  /* personnage debout, pieds en (x, y), hauteur h, lumière venant de la gauche. o = {shirt, pants, skin, hair, long, child, grey, alpha} */
  D.person = function(ctx, x, y, h, o){
    o = o || {}; ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    var ch = !!o.child, hr = h * (ch ? 0.106 : 0.072), legH = h * (ch ? 0.33 : 0.46), torH = h * (ch ? 0.31 : 0.3), sw = h * (ch ? 0.135 : 0.115);
    var hip = y - legH, sho = hip - torH, hy = sho - hr * 1.12, skin = o.skin || "#e8b996", shirt = o.shirt || "#3d6fb6", pants = o.pants || "#2d3a4f";
    D.shadow(ctx, x + h * 0.03, y, h * 0.2, h * 0.035, 0.34);
    /* jambes et chaussures */
    var lw = sw * 0.6, gp = ctx.createLinearGradient(x - sw, 0, x + sw, 0); gp.addColorStop(0, D.sh(pants, 0.2)); gp.addColorStop(0.55, pants); gp.addColorStop(1, D.sh(pants, -0.35));
    D.cap(ctx, x - sw * 0.36, hip + lw * 0.3, x - sw * 0.4, y - lw * 0.45, lw, gp); D.cap(ctx, x + sw * 0.36, hip + lw * 0.3, x + sw * 0.4, y - lw * 0.45, lw, gp);
    ctx.fillStyle = "#2a221d"; ctx.beginPath(); ctx.ellipse(x - sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.ellipse(x + sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.fill();
    /* bras, mains */
    var aw = sw * 0.44, gs = ctx.createLinearGradient(x - sw * 1.3, 0, x + sw * 1.3, 0); gs.addColorStop(0, D.sh(shirt, 0.22)); gs.addColorStop(0.5, shirt); gs.addColorStop(1, D.sh(shirt, -0.38));
    D.cap(ctx, x - sw * 0.84, sho + sw * 0.42, x - sw * 1.0, hip - torH * 0.02, aw, gs); D.cap(ctx, x + sw * 0.84, sho + sw * 0.42, x + sw * 1.0, hip - torH * 0.02, aw, gs);
    var gk = function(px){ var g = ctx.createRadialGradient(px - aw * 0.2, hip - aw * 0.1, 0, px, hip + aw * 0.1, aw * 0.6); g.addColorStop(0, D.sh(skin, 0.15)); g.addColorStop(1, D.sh(skin, -0.25)); return g; };
    ctx.fillStyle = gk(x - sw * 1.02); ctx.beginPath(); ctx.ellipse(x - sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = gk(x + sw * 1.02); ctx.beginPath(); ctx.ellipse(x + sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    /* torse aux épaules arrondies */
    ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho); ctx.quadraticCurveTo(x - sw * 1.02, sho - sw * 0.02, x - sw * 1.0, sho + sw * 0.5);
    ctx.lineTo(x - sw * 0.84, hip + 2); ctx.quadraticCurveTo(x, hip + sw * 0.2, x + sw * 0.84, hip + 2); ctx.lineTo(x + sw * 1.0, sho + sw * 0.5); ctx.quadraticCurveTo(x + sw * 1.02, sho - sw * 0.02, x + sw * 0.3, sho); ctx.closePath();
    ctx.fillStyle = gs; ctx.fill();
    ctx.strokeStyle = D.sh(shirt, -0.3, 0.6); ctx.lineWidth = Math.max(0.8, sw * 0.05); ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho + 1); ctx.quadraticCurveTo(x, sho + sw * 0.32, x + sw * 0.3, sho + 1); ctx.stroke();
    /* cou */
    var gn = ctx.createLinearGradient(x - hr * 0.35, 0, x + hr * 0.35, 0); gn.addColorStop(0, D.sh(skin, -0.05)); gn.addColorStop(1, D.sh(skin, -0.35)); ctx.fillStyle = gn; D.rr(ctx, x - hr * 0.33, hy + hr * 0.6, hr * 0.66, sho - hy - hr * 0.45, hr * 0.15); ctx.fill();
    /* tête */
    var gh = ctx.createRadialGradient(x - hr * 0.4, hy - hr * 0.35, hr * 0.1, x + hr * 0.1, hy, hr * 1.15); gh.addColorStop(0, D.sh(skin, 0.28)); gh.addColorStop(0.6, skin); gh.addColorStop(1, D.sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(x, hy, hr * 0.84, hr, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = D.sh(skin, -0.15); ctx.beginPath(); ctx.ellipse(x + hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.ellipse(x - hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.fill();
    /* cheveux en volume */
    var hc = o.grey ? "#b9b4ad" : (o.hair || "#3b2a20"), ghc = ctx.createRadialGradient(x - hr * 0.35, hy - hr * 0.9, hr * 0.05, x, hy - hr * 0.3, hr * 1.2); ghc.addColorStop(0, D.sh(hc, 0.35)); ghc.addColorStop(0.5, hc); ghc.addColorStop(1, D.sh(hc, -0.4));
    ctx.fillStyle = ghc;
    if (o.long){ ctx.beginPath(); ctx.moveTo(x - hr * 0.95, hy + hr * 1.3); ctx.quadraticCurveTo(x - hr * 1.15, hy - hr * 0.4, x - hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x, hy - hr * 1.3, x + hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x + hr * 1.15, hy - hr * 0.4, x + hr * 0.95, hy + hr * 1.3); ctx.lineTo(x + hr * 0.62, hy + hr * 1.3); ctx.quadraticCurveTo(x + hr * 0.75, hy - hr * 0.2, x + hr * 0.2, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.5, hy - hr * 0.35, x - hr * 0.62, hy + hr * 1.3); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x - hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x - hr * 0.98, hy - hr * 1.15, x + hr * 0.1, hy - hr * 1.08); ctx.quadraticCurveTo(x + hr * 0.98, hy - hr * 0.95, x + hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x + hr * 0.6, hy - hr * 0.45, x - hr * 0.1, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.6, hy - hr * 0.4, x - hr * 0.86, hy + hr * 0.05); ctx.closePath(); ctx.fill(); }
    /* visage */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(x - hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.arc(x + hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.fill();
    if (hr > 5){ ctx.strokeStyle = D.sh(skin, -0.45); ctx.lineWidth = Math.max(0.8, hr * 0.07); ctx.beginPath(); ctx.arc(x, hy + hr * 0.32, hr * 0.24, 0.6, 2.54); ctx.stroke(); }
    ctx.restore();
    return {head: hy - hr, top: hy - hr * 1.15, hr: hr, sw: sw, chest: sho + torH * 0.35};
  };
  return D;
})();
/*B6S-LIB-END*/
/*B3F-LIB*/
/* B3F : personnage de profil articulé, style planche médicale (lot refonte-bio-b), identique dans chaque fichier qui l'utilise.
   Il regarde vers la droite. Angles en radians : 0 = membre vers le bas, positif = vers l'avant. Nécessite B6S. */
window.B3F = window.B3F || (function(){
  var F = {}, TAU = 6.2832;
  function sh(h, f, a){ return window.B6S.sh(h, f, a); }
  F.len = function(h){ return {th: 0.245 * h, sn: 0.25 * h, ft: 0.13 * h, to: 0.3 * h, nk: 0.045 * h, hr: 0.066 * h, ua: 0.165 * h, fa: 0.15 * h}; };
  /* articulation intermédiaire (genou, coude) entre a et b, du côté qui maximise pref·x (pref = +1 : vers l'avant) */
  F.ik = function(ax, ay, bx, by, l1, l2, pref, prefY){
    var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy) || 1e-6, dd = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(d, l1 + l2 - 0.01));
    var a = Math.atan2(dy, dx), cc = Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))), q = Math.acos(cc);
    var p1 = [ax + Math.cos(a + q) * l1, ay + Math.sin(a + q) * l1], p2 = [ax + Math.cos(a - q) * l1, ay + Math.sin(a - q) * l1];
    var s1 = (pref || 0) * p1[0] + (prefY || 0) * p1[1], s2 = (pref || 0) * p2[0] + (prefY || 0) * p2[1];
    return s1 >= s2 ? p1 : p2;
  };
  function dn(a){ return [Math.sin(a), Math.cos(a)]; }
  /* o = {x, y (hanche), h (taille), torso (inclinaison), head, legN:[cuisse, genou], legF, armN:[bras, coude], armF, footN, footF} */
  F.pose = function(o){
    var L = F.len(o.h), J = {h: o.h, L: L, hip: [o.x, o.y]}, t = o.torso || 0;
    function leg(p, ft){ var a = p[0], k = p[1], kn = [o.x + Math.sin(a) * L.th, o.y + Math.cos(a) * L.th], ps = a - k, an = [kn[0] + Math.sin(ps) * L.sn, kn[1] + Math.cos(ps) * L.sn], fa = ps + (ft || 0);
      return {k: kn, a: an, t: [an[0] + Math.cos(fa) * L.ft, an[1] - Math.sin(fa) * L.ft]}; }
    var lN = leg(o.legN || [0, 0], o.footN), lF = leg(o.legF || [0, 0], o.footF);
    J.kN = lN.k; J.aN = lN.a; J.tN = lN.t; J.kF = lF.k; J.aF = lF.a; J.tF = lF.t;
    J.sho = [o.x + Math.sin(t) * L.to, o.y - Math.cos(t) * L.to];
    var ht = t + (o.head || 0); J.neck = [J.sho[0] + Math.sin(t) * L.nk, J.sho[1] - Math.cos(t) * L.nk];
    J.head = [J.neck[0] + Math.sin(ht) * L.hr * 0.85, J.neck[1] - Math.cos(ht) * L.hr * 0.85]; J.ht = ht; J.t = t;
    function arm(p){ var b = p[0], e = p[1], el = [J.sho[0] + Math.sin(b) * L.ua, J.sho[1] + Math.cos(b) * L.ua]; return {e: el, w: [el[0] + Math.sin(b + e) * L.fa, el[1] + Math.cos(b + e) * L.fa]}; }
    var aN = arm(o.armN || [0, 0.15]), aF = arm(o.armF || [0, 0.15]);
    J.eN = aN.e; J.wN = aN.w; J.eF = aF.e; J.wF = aF.w;
    return J;
  };
  /* repère du tronc : point à la fraction s de la hanche à l'épaule, décalé de d (× taille) vers l'avant */
  F.at = function(J, s, d){ var t = J.t, u = [Math.sin(t), -Math.cos(t)], f = [Math.cos(t), Math.sin(t)]; return [J.hip[0] + u[0] * s * J.L.to + f[0] * d * J.h, J.hip[1] + u[1] * s * J.L.to + f[1] * d * J.h]; };
  /* segment effilé en volume, lumière venant du haut à gauche */
  F.seg = function(ctx, p, q, w1, w2, col, dark){
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1e-6, nx = -dy / L, ny = dx / L;
    if (nx + ny > 0){ nx = -nx; ny = -ny; }   /* n pointe vers le haut / la gauche : côté éclairé */
    var a = Math.atan2(dy, dx), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], wm = Math.max(w1, w2) / 2;
    var g = ctx.createLinearGradient(m[0] + nx * wm, m[1] + ny * wm, m[0] - nx * wm, m[1] - ny * wm), base = dark ? sh(col, -0.22) : col;
    g.addColorStop(0, sh(base, 0.3)); g.addColorStop(0.45, base); g.addColorStop(1, sh(base, -0.35));
    ctx.fillStyle = g; ctx.beginPath();
    ctx.arc(p[0], p[1], Math.max(0.1, w1 / 2), a + Math.PI / 2, a - Math.PI / 2); ctx.arc(q[0], q[1], Math.max(0.1, w2 / 2), a - Math.PI / 2, a + Math.PI / 2); ctx.closePath(); ctx.fill();
  };
  function lerp(p, q, f){ return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; }
  /* o = {skin, shirt, shorts, pants (jambes longues), sleeves (manches longues), hair, shoe, alpha, gown} */
  F.draw = function(ctx, J, o){
    o = o || {}; var h = J.h, skin = o.skin || "#e3b08c", shirt = o.shirt || "#3f6fa6", shorts = o.shorts || "#2c3546", shoe = o.shoe || "#30343c";
    ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    function leg(k, a, tt, dark){
      var top = J.hip, wT = 0.09 * h, wK = 0.062 * h, wA = 0.044 * h;
      if (o.pants){ F.seg(ctx, top, k, wT, wK, o.pants, dark); F.seg(ctx, k, a, wK, wA * 1.15, o.pants, dark); }
      else { var mid = lerp(top, k, 0.55); F.seg(ctx, lerp(top, k, 0.4), k, wT * 0.86, wK, skin, dark); F.seg(ctx, k, a, wK, wA, skin, dark); F.seg(ctx, top, mid, wT, wT * 0.9, shorts, dark); }
      var fx = tt[0] - a[0], fy = tt[1] - a[1], fl = Math.sqrt(fx * fx + fy * fy) || 1, ux = fx / fl, uy = fy / fl, nx = -uy, ny = ux; if (ny < 0){ nx = -nx; ny = -ny; }
      var P = function(f, d){ return [a[0] + ux * f * h + nx * d * h, a[1] + uy * f * h + ny * d * h]; }, L = fl / h;
      var pts = [P(-0.035, -0.024), P(0.03, -0.016), P(L - 0.015, 0.004), P(L + 0.012, 0.016), P(L + 0.004, 0.026), P(-0.05, 0.026), P(-0.058, 0.004)];
      var g = ctx.createLinearGradient(P(0, -0.02)[0], P(0, -0.02)[1], P(0, 0.03)[0], P(0, 0.03)[1]), sc = dark ? sh(shoe, -0.2) : shoe; g.addColorStop(0, sh(sc, 0.25)); g.addColorStop(0.6, sc); g.addColorStop(1, sh(sc, -0.3));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var q = 1; q < pts.length; q++){ var m = [(pts[q][0] + pts[(q + 1) % pts.length][0]) / 2, (pts[q][1] + pts[(q + 1) % pts.length][1]) / 2]; ctx.quadraticCurveTo(pts[q][0], pts[q][1], m[0], m[1]); } ctx.closePath(); ctx.fill();
      /* semelle claire et talon */
      var so = [P(-0.06, 0.022), P(L + 0.008, 0.022), P(L + 0.004, 0.034), P(0.02, 0.034), P(0.0, 0.04), P(-0.058, 0.04)];
      ctx.fillStyle = dark ? "#b9bdc3" : "#eceef0"; ctx.beginPath(); so.forEach(function(p, k){ if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(60,65,72,.35)"; ctx.lineWidth = 0.8; ctx.stroke();
    }
    function arm(e, w, dark){
      var wS = 0.06 * h, wE = 0.046 * h, wW = 0.034 * h;
      F.seg(ctx, J.sho, e, wS, wE, o.sleeves || o.gown ? shirt : (o.tee === false ? skin : shirt), dark);
      if (!o.sleeves && !o.gown && o.tee !== false){ F.seg(ctx, lerp(J.sho, e, 0.5), e, wE * 1.02, wE, skin, dark); }
      F.seg(ctx, e, w, wE, wW, o.sleeves ? shirt : skin, dark);
      var dx = w[0] - e[0], dy = w[1] - e[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      var hc = [w[0] + dx / L * 0.032 * h, w[1] + dy / L * 0.032 * h], gk = ctx.createRadialGradient(hc[0] - 0.008 * h, hc[1] - 0.008 * h, 0.002 * h, hc[0], hc[1], 0.03 * h); gk.addColorStop(0, sh(skin, dark ? 0 : 0.18)); gk.addColorStop(1, sh(skin, dark ? -0.38 : -0.22));
      ctx.fillStyle = gk; ctx.beginPath(); ctx.ellipse(hc[0], hc[1], 0.021 * h, 0.03 * h, Math.atan2(dy, dx) - Math.PI / 2, 0, 6.2832); ctx.fill();
    }
    if (!o.noFarArm){ var bo = o.farArmOff == null ? 0.028 : o.farArmOff, bx2 = -Math.cos(J.t) * bo * h, by2 = -Math.sin(J.t) * bo * h, s0 = J.sho; J.sho = [s0[0] + bx2, s0[1] + by2]; arm([J.eF[0] + bx2, J.eF[1] + by2], [J.wF[0] + bx2, J.wF[1] + by2], true); J.sho = s0; }
    leg(J.kF, J.aF, J.tF, true);
    /* tronc */
    var P = function(s, d){ return F.at(J, s, d); };
    var pts = [[0, 0.062], [0.38, 0.07], [0.72, 0.092], [0.97, 0.06], [1.03, 0], [0.97, -0.064], [0.7, -0.074], [0.32, -0.06], [0.02, -0.076], [-0.12, -0.036], [-0.12, 0.036]];
    ctx.beginPath(); var q0 = P(pts[0][0], pts[0][1]); ctx.moveTo(q0[0], q0[1]);
    for (var i = 1; i < pts.length; i++){ var a = P(pts[i][0], pts[i][1]), b = P(pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1]); ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    ctx.closePath();
    var bk = P(0.5, -0.07), fr = P(0.5, 0.08), g = ctx.createLinearGradient(bk[0], bk[1], fr[0], fr[1]);
    g.addColorStop(0, sh(shirt, 0.28)); g.addColorStop(0.5, shirt); g.addColorStop(1, sh(shirt, -0.3)); ctx.fillStyle = g; ctx.fill();
    if (!o.pants && !o.gown){ ctx.save(); ctx.clip(); var w0 = P(0.18, -0.2), w1 = P(0.18, 0.2), w2 = P(-0.3, 0.2), w3 = P(-0.3, -0.2); ctx.fillStyle = shorts; ctx.beginPath(); ctx.moveTo(w0[0], w0[1]); ctx.lineTo(w1[0], w1[1]); ctx.lineTo(w2[0], w2[1]); ctx.lineTo(w3[0], w3[1]); ctx.fill(); ctx.restore(); }
    else if (o.pants && !o.gown){ ctx.save(); ctx.clip(); var v0 = P(0.12, -0.2), v1 = P(0.12, 0.2), v2 = P(-0.3, 0.2), v3 = P(-0.3, -0.2); ctx.fillStyle = sh(o.pants, 0.05); ctx.beginPath(); ctx.moveTo(v0[0], v0[1]); ctx.lineTo(v1[0], v1[1]); ctx.lineTo(v2[0], v2[1]); ctx.lineTo(v3[0], v3[1]); ctx.fill(); ctx.restore(); }
    if (o.pack){ var p1 = P(0.25, -0.06), p2 = P(0.95, -0.06), pw = 0.09 * h; F.seg(ctx, p1, p2, pw, pw * 0.85, o.pack, false); }
    if (o.organs) o.organs(ctx, J);
    leg(J.kN, J.aN, J.tN, false);
    /* cou et tête */
    F.seg(ctx, J.sho, J.neck, 0.05 * h, 0.044 * h, skin, false);
    var hr = J.L.hr, c = J.head, ht = J.ht;
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ht);
    var gh = ctx.createRadialGradient(-hr * 0.2, -hr * 0.45, hr * 0.1, 0, 0, hr * 1.2); gh.addColorStop(0, sh(skin, 0.25)); gh.addColorStop(0.6, skin); gh.addColorStop(1, sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(-hr * 0.05, 0, hr * 0.95, hr, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hr * 0.86, -hr * 0.12); ctx.quadraticCurveTo(hr * 1.12, hr * 0.12, hr * 0.84, hr * 0.22); ctx.fill();   /* nez */
    ctx.fillStyle = sh(skin, -0.12); ctx.beginPath(); ctx.ellipse(-hr * 0.12, hr * 0.06, hr * 0.15, hr * 0.22, 0, 0, TAU); ctx.fill();   /* oreille */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(hr * 0.5, -hr * 0.1, Math.max(0.8, hr * 0.09), 0, TAU); ctx.fill();
    var hc = o.hair || "#3a2a20", ghc = ctx.createRadialGradient(-hr * 0.3, -hr * 0.8, hr * 0.05, -hr * 0.2, -hr * 0.3, hr * 1.2); ghc.addColorStop(0, sh(hc, 0.3)); ghc.addColorStop(1, sh(hc, -0.35));
    var hk = o.hairK == null ? 1 : o.hairK;
    if (hk > 0.02){ ctx.save(); ctx.globalAlpha *= Math.min(1, 0.25 + 0.75 * hk); ctx.fillStyle = ghc; ctx.beginPath(); ctx.moveTo(hr * 0.62, -hr * 0.62);
      ctx.quadraticCurveTo(hr * 0.1, -hr * (1.08 + 0.1 * hk), -hr * 0.62, -hr * 0.72); ctx.quadraticCurveTo(-hr * 1.12, -hr * 0.2, -hr * 0.82, hr * (0.35 + 0.15 * hk));
      ctx.quadraticCurveTo(-hr * 0.55, hr * 0.1, -hr * 0.35, -hr * 0.18); ctx.quadraticCurveTo(hr * 0.1, -hr * 0.5, hr * 0.62, -hr * 0.62); ctx.fill(); ctx.restore(); }
    if (o.mask){ ctx.fillStyle = "#3b4350"; ctx.beginPath(); ctx.ellipse(hr * 0.78, hr * 0.35, hr * 0.36, hr * 0.42, 0.2, 0, TAU); ctx.fill(); ctx.strokeStyle = "#20252d"; ctx.lineWidth = Math.max(1, hr * 0.1); ctx.beginPath(); ctx.moveTo(hr * 0.5, hr * 0.0); ctx.lineTo(-hr * 0.4, -hr * 0.2); ctx.stroke(); }
    if (o.hat){ var gt = ctx.createLinearGradient(0, -hr * 1.2, 0, -hr * 0.3); gt.addColorStop(0, sh(o.hat, 0.25)); gt.addColorStop(1, sh(o.hat, -0.25)); ctx.fillStyle = gt; ctx.beginPath(); ctx.ellipse(-hr * 0.05, -hr * 0.42, hr * 1.0, hr * 0.72, 0, Math.PI, TAU); ctx.fill(); ctx.fillRect(-hr * 1.05, -hr * 0.46, hr * 2.0, hr * 0.16); }
    ctx.restore();
    if (o.armsAfter) o.armsAfter(ctx, J);
    arm(J.eN, J.wN, false);
    if (o.over) o.over(ctx, J);
    ctx.restore();
  };
  /* étiquette sobre : texte gris foncé sur blanc 85 %, petit repère coloré facultatif (o.dot) ; renvoie {w, x0} */
  F.lab = function(ctx, txt, x, y, o){
    o = o || {}; var D = window.B6S, sz = Math.max(12, o.s || 12), dw = o.dot ? 13 : 0, w = D.tw(ctx, txt, sz, o.w || 800) + 16 + dw, hh = sz + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, cwd = ctx.canvas.clientWidth || 9999;
    x0 = Math.max(3, Math.min(cwd - w - 3, x0));
    ctx.save(); D.rr(ctx, x0, y - hh / 2, w, hh, hh / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + 12, y + 0.5, 4, 0, 6.2832); ctx.fill(); }
    D.T(ctx, txt, x0 + 8 + dw + (w - 16 - dw) / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#2b3644"}); return {w: w, x0: x0};
  };
  /* ligne de rappel fine */
  F.lead = function(ctx, x1, y1, x2, y2){ ctx.save(); ctx.strokeStyle = "rgba(43,54,68,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.fillStyle = "rgba(43,54,68,.6)"; ctx.beginPath(); ctx.arc(x2, y2, 2, 0, 6.2832); ctx.fill(); ctx.restore(); };
  return F;
})();
/*B3F-LIB-END*/
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rect(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect&&r) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();} }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function mix(c1,c2,t){ t=clamp(t,0,1); return "rgb("+Math.round(c1[0]+(c2[0]-c1[0])*t)+","+Math.round(c1[1]+(c2[1]-c1[1])*t)+","+Math.round(c1[2]+(c2[2]-c1[2])*t)+")"; }
function poly(c,pts,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]); g.closePath(); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} }
function rng(seed){ var s=seed>>>0; return function(){ s=(s+0x6D2B79F5)>>>0; var t=s; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function nf(x,d){ var a = F(x,d||0).split(","); a[0] = a[0].replace(/\B(?=(\d{3})+(?!\d))/g,"\u202f"); return a.join(","); }


/* ===== 1 · Pyramide énergétique ===== */
SFA.sim({
  id:"b3-c02-pyramide-energie", ch:"c02", tag:"Classique · tombe souvent",
  titre:"Pyramide énergétique : où passe l'énergie ?",
  resume:"De la lumière du Soleil au dernier maillon : l'énergie fond à chaque transfert.",
  but:"Règle l'énergie solaire reçue, la part captée par les producteurs et le rendement de chaque transfert. Lis l'énergie à chaque niveau et la surface nécessaire pour nourrir un individu.",
  aRetenir:"Les producteurs ne captent qu'une petite part de la lumière (de l'ordre de 1 % ou moins en production nette). À chaque transfert, environ 10 % seulement de l'énergie passe au niveau suivant : le reste est perdu en respiration (chaleur), en déchets et en parties non mangées. L'énergie ne se recycle pas.",
  piege:"Les « 10 % » sont un ordre de grandeur : de 5 à 20 % selon les milieux. Et les pertes ne disparaissent pas : la chaleur est dispersée, les déchets nourrissent les décomposeurs.",
  build:function(k,S){
    var c = k.canvas(350);
    var sol = k.slider("Énergie solaire reçue", 1000, 8000, 200, 3600, "MJ/m²/an");
    var cap = k.slider("Part captée par les producteurs", .2, 2, .1, .5, "%");
    var eta = k.slider("Rendement d'un transfert", 5, 20, 1, 10, "%");
    var lev = k.seg("Individu à nourrir", [[1,"Consommateur I"],[2,"Consommateur II"],[3,"Consommateur III"]], 3);
    var ro = k.readouts(["Production des producteurs","Énergie du consommateur III","Surface pour un humain (10 MJ/jour)"]);
    var nt = k.note("","");
    k.draw(function(){
      c.clear();
      var E = [sol.value*1000*cap.value/100], e = eta.value/100;
      for (var i=1;i<4;i++) E.push(E[i-1]*e);
      var names = ["Producteurs","Consommateurs I","Consommateurs II","Consommateurs III"], cols = ["#9ccfae","#f1d27d","#f1a97d","#d98a7a"];
      var cx = c.W/2+14, maxw = c.W-62, y0 = 44, bh = 24, row = 62;
      T(c,"Soleil : "+nf(sol.value*1000)+" kJ/m²/an",c.W/2,16,{size:13,color:P.amber});
      for (i=0;i<4;i++){
        var w = Math.max(5, maxw*E[i]/E[0]), y = y0 + i*row;
        T(c,names[i],12,y+2,{size:12,align:"left",color:P.ink});
        T(c,nf(E[i],E[i]<10?1:0)+" kJ/m²/an",c.W-12,y+2,{size:12,align:"right",color:P.ink});
        rect(c,cx-w/2,y+12,w,bh,cols[i],P.ink,1.2);
        B3H.badge(c,["herbe","sauterelle","grenouille","buse"][i],Math.max(22,cx-w/2-16),y+12+bh/2,15,P.ink);
        if (i<3) T(c,"↓ × "+S.fmt(e,2)+"  (perdu : "+S.fmt(100*(1-e),0)+" %)",cx,y+row-9,{size:12,color:P.green});
      }
      
      var yb = y0 + 4*row + 6;
      T(c,"Perdu entre producteurs et C III : "+S.fmt(100*(1-Math.pow(e,3)),1)+" %",c.W/2,yb,{size:13,color:P.red});
      var need = 10*365, area = need*1e3/ (E[lev.value] ) ;  /* MJ/an -> kJ/an ÷ kJ/m²/an */
      ro.set(0,nf(E[0])+" kJ/m²/an"); ro.set(1,nf(E[3],1)+" kJ/m²/an");
      ro.set(2, area>=1e6 ? S.fmt(area/1e6,2)+" km²" : area>=1e4 ? S.fmt(area/1e4,1)+" ha" : nf(area)+" m²");
      nt.set(area>1e6 ? "Plus d'un km² pour un seul individu : voilà pourquoi les grands carnivores sont rares." : area>1e5 ? "Plus de 10 hectares pour un seul individu : le sommet de la chaîne est toujours peu nombreux." : "Plus on mange bas dans la chaîne, plus la surface nécessaire est petite.","ok");
    });
  }
});

/* ===== 2 · Pyramides de nombre, de biomasse, d'énergie ===== */
SFA.sim({
  id:"b3-c02-pyramides", ch:"c02", tag:"Comparaison",
  titre:"Trois pyramides, trois histoires",
  resume:"Nombre, biomasse ou énergie : dans quel milieu la pyramide est-elle inversée, et pourquoi jamais celle d'énergie ?",
  but:"Choisis un écosystème et une pyramide. Active l'échelle logarithmique pour mieux voir les bas. Repère les inversions.",
  aRetenir:"La pyramide d'énergie (flux par an) est toujours « droite » : on ne peut pas transférer plus d'énergie qu'on n'en reçoit. Les pyramides de nombre et de biomasse (une photographie à un instant donné) peuvent être inversées : un arbre porte des milliers d'insectes ; le plancton, vite renouvelé, pèse parfois moins que ses consommateurs.",
  piege:"Pyramide de nombre ≠ pyramide d'énergie : peu d'arbres portent beaucoup d'insectes, mais l'énergie reste largement plus grande au niveau des arbres. (Valeurs indicatives, ordres de grandeur.)",
  build:function(k,S){
    var c = k.canvas(330);
    var eco = k.seg("Écosystème", [["p","Prairie"],["f","Forêt"],["o","Océan (plancton)"]], "p");
    var typ = k.seg("Pyramide", [["n","Nombre"],["b","Biomasse"],["e","Énergie"]], "n");
    var lg = k.toggle("Échelle logarithmique", true);
    var ro = k.readouts(["Forme de la pyramide","Niveau le plus large"]);
    var nt = k.note("","");
    var DATA = {
      p:{lv:["Herbes","Insectes herbivores","Insectes carnivores","Oiseaux insectivores"], n:[1000,200,8,.05], b:[500,20,3,.2], e:[15000,1500,150,15], un:{n:"individus/m²",b:"g/m²",e:"kJ/m²/an"}},
      f:{lv:["Arbres","Insectes herbivores","Araignées, insectes carnivores","Oiseaux insectivores"], n:[.05,100,6,.05], b:[25000,20,4,.4], e:[20000,2000,200,20], un:{n:"individus/m²",b:"g/m²",e:"kJ/m²/an"}},
      o:{lv:["Phytoplancton","Zooplancton","Petits poissons","Grands poissons"], n:[1e10,1e6,10,.02], b:[4,20,10,3], e:[6000,600,60,6], un:{n:"individus/m²",b:"g/m²",e:"kJ/m²/an"}}
    };
    k.draw(function(){
      c.clear(); var d = DATA[eco.value], v = d[typ.value], i, cols = ["#9ccfae","#f1d27d","#f1a97d","#d98a7a"];
      var cx = c.W/2, maxw = c.W-24, y0 = 40, bh = 46, gap = 10;
      var f = function(x){ if (lg.value) { var lo = Math.log10(Math.min.apply(null,v)) - 1, hi = Math.log10(Math.max.apply(null,v)); return Math.max(.03,(Math.log10(x)-lo)/(hi-lo)); } return Math.max(.012, x/Math.max.apply(null,v)); };
      T(c,d.un[typ.value]+(lg.value?" (largeur ∝ log)":" (largeur ∝ valeur)"),c.W/2,18,{size:12,color:P.grey});
      for (i=0;i<4;i++){
        var w = maxw*f(v[i]), y = y0 + (3-i)*(bh+gap);
        rect(c,cx-w/2,y,w,bh,cols[i],P.ink,1.2);
        B3H.badge(c,({p:["herbe","sauterelle","grenouille","buse"],f:["arbre","sauterelle","couleuvre","buse"],o:["plancton","plancton","poisson","poisson"]})[eco.value][i],20,y+bh/2,17,P.ink);
        T(c,d.lv[i],cx,y+13,{size:12,color:P.ink,bg:"rgba(255,255,255,.7)"});
        T(c,S.sci(v[i]),cx,y+32,{size:13,color:P.ink,bg:"rgba(255,255,255,.7)"});
      }
      T(c,"▲ sommet",c.W-8,y0-2,{size:12,align:"right",color:P.grey});
      var inv = false, wid = 0; for (i=1;i<4;i++) if (v[i]>v[i-1]) inv = true; for (i=0;i<4;i++) if (v[i]>v[wid]) wid = i;
      ro.set(0, inv ? "inversée" : "droite"); ro.set(1, d.lv[wid]);
      nt.set(typ.value==="e" ? "Pyramide d'énergie : toujours droite. Chaque niveau reçoit moins que le précédent." : inv ? "Pyramide inversée ! C'est possible pour le nombre ou la biomasse : "+(eco.value==="o"?"le phytoplancton est consommé au fur et à mesure et se renouvelle en quelques jours.":"un seul arbre nourrit des milliers d'insectes.") : "Pyramide droite : chaque niveau est plus petit que celui d'en dessous.", inv ? "warn" : "ok");
    });
  }
});

/* ===== 3 · Manger moins haut ===== */
SFA.sim({
  id:"b3-c02-regime-surface", ch:"c02", tag:"Défi",
  titre:"Manger moins haut : quelle surface pour nourrir une personne ?",
  resume:"Fais varier la part de calories d'origine animale et vois, vue du ciel, la surface agricole nécessaire.",
  but:"Vue du ciel, la parcelle qui nourrit une personne pendant un an : en doré les cultures qu'elle mange directement, en vert celles qui nourrissent les animaux qu'elle mange. Glisse le doigt sur l'assiette (ou règle le curseur) pour changer la part animale du régime ; règle aussi le rendement de conversion plante → animal. Défi : nourrir 1 000 personnes avec 100 hectares, c'est-à-dire tenir dans le carré pointillé de 1 000 m².",
  aRetenir:"Produire une calorie animale demande plusieurs calories végétales, car l'animal perd l'essentiel de l'énergie de ce qu'il mange en vivant (chaleur, mouvement, respiration). Plus la part animale est grande, plus la surface cultivée nécessaire augmente : surface = surface végétale × [(1 − p) + p / rendement].",
  piege:"Modèle simple : énergie alimentaire (calories) seulement, cultures à haut rendement (350 m² par personne pour un régime 100 % végétal), animaux nourris avec des cultures. En réalité, une partie de l'élevage utilise des prairies où l'on ne peut pas cultiver (ces prairies ne sont pas comptées ici), et un régime équilibré demande aussi des protéines et des vitamines. Le rendement varie : environ 3 à 5 % pour le bœuf, 10 à 20 % pour le porc, la volaille ou les œufs, jusqu'à 40 % environ pour le lait.",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.2 : 0.84});
    var demo = true, T = 0, dT = 5.8, drag = false, Ashow = null, kShow = null, plate = null;
    function stop(){ demo = false; }
    var p = k.slider("Part de l'énergie alimentaire (calories) d'origine animale", 0, 100, 5, 40, "%", stop);
    var eta = k.slider("Rendement plante → animal", 3, 25, 1, 10, "%", stop);
    k.button("▶ Démo", function(){ demo = true; dT = 0; });
    var ro = k.readouts(["Surface par personne","Personnes nourries par 100 ha","Comparé au régime 100 % végétal"]);
    var nt = k.note("","");
    var S0m = 350, TG = 1000;
    function area(pp){ return S0m*((1-pp/100)+(pp/100)/(eta.value/100)); }
    function nf(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, q){
      if (!plate) return; var d = Math.hypot(q.x - plate.x, q.y - plate.y), on = d < plate.r * 1.15;
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (t === "down" && on){ drag = true; stop(); }
      if ((t === "down" || t === "drag") && drag){ var a = Math.atan2(q.x - plate.x, -(q.y - plate.y)); if (a < 0) a += 6.2832; p.set(Math.round(a / 6.2832 * 20) * 5); k.redraw(); }
      if (t === "up") drag = false;
    });
    function rnd(i){ var x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
    function drawPlate(ctx, x, y, r, pp){
      D.shadow(ctx, x + 4, y + r * 0.92, r * 1.05, r * 0.2, 0.3);
      var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, "#ffffff"); g.addColorStop(0.75, "#eef1f4"); g.addColorStop(1, "#c3cad3");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(150,160,175,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 6.2832); ctx.stroke();
      var a0 = -Math.PI / 2, a1 = a0 + 6.2832 * pp / 100, ri = r * 0.78;
      function sector(b0, b1){ ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, ri, b0, b1); ctx.closePath(); }
      /* part végétale : riz, haricots verts, rondelles de carotte */
      if (pp < 99.5){ ctx.save(); sector(a1, a0 + 6.2832); ctx.clip();
        var gr = ctx.createRadialGradient(x, y, 2, x, y, ri); gr.addColorStop(0, "#f7f0dc"); gr.addColorStop(1, "#e5d8b5"); ctx.fillStyle = gr; ctx.fillRect(x - ri, y - ri, 2 * ri, 2 * ri);
        for (var i = 0; i < 40; i++){ var aa = rnd(i + 200) * 6.2832, rr = ri * Math.sqrt(rnd(i + 300)), px = x + Math.cos(aa) * rr, py = y + Math.sin(aa) * rr;
          if (i % 3 === 0){ ctx.save(); ctx.translate(px, py); ctx.rotate(aa); var gb = ctx.createLinearGradient(0, -2, 0, 2); gb.addColorStop(0, "#8fc062"); gb.addColorStop(1, "#4d7f2f"); ctx.fillStyle = gb; D.rr(ctx, -r * 0.13, -r * 0.03, r * 0.26, r * 0.06, r * 0.03); ctx.fill(); ctx.restore(); }
          else if (i % 3 === 1){ ctx.fillStyle = "#e8873a"; ctx.beginPath(); ctx.ellipse(px, py, r * 0.065, r * 0.055, aa, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(170,80,20,.5)"; ctx.lineWidth = 0.8; ctx.stroke(); }
          else { ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.ellipse(px, py, r * 0.03, r * 0.015, aa, 0, 6.2832); ctx.fill(); } }
        ctx.restore(); }
      /* part animale : viande grillée */
      if (pp > 0.5){ ctx.save(); sector(a0, a1); ctx.clip();
        var gm = ctx.createRadialGradient(x - ri * 0.2, y - ri * 0.2, 2, x, y, ri); gm.addColorStop(0, "#b4643f"); gm.addColorStop(1, "#7a3420"); ctx.fillStyle = gm; ctx.fillRect(x - ri, y - ri, 2 * ri, 2 * ri);
        ctx.strokeStyle = "rgba(45,18,8,.45)"; ctx.lineWidth = Math.max(2, r * 0.05); for (var k3 = -3; k3 <= 3; k3++){ ctx.beginPath(); ctx.moveTo(x - ri + k3 * r * 0.28, y - ri); ctx.lineTo(x + ri + k3 * r * 0.28 - r * 0.6, y + ri); ctx.stroke(); }
        ctx.fillStyle = "rgba(255,235,215,.18)"; ctx.beginPath(); ctx.ellipse(x - ri * 0.25, y - ri * 0.3, ri * 0.25, ri * 0.08, -0.5, 0, 6.2832); ctx.fill();
        ctx.restore(); }
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.5; ctx.beginPath(); if (pp > 0.5 && pp < 99.5){ ctx.moveTo(x + Math.cos(a1) * ri, y + Math.sin(a1) * ri); ctx.lineTo(x, y); ctx.lineTo(x, y - ri); } ctx.stroke();
      D.ball(ctx, x + Math.cos(a1) * r * 0.9, y + Math.sin(a1) * r * 0.9, 7, "#2b3644");
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, pp = p.value, A = area(pp), Ah = S0m * (1 - pp / 100), Aa = A - Ah;
      if (Ashow === null) Ashow = A; Ashow += (A - Ashow) * 0.12; if (Math.abs(A - Ashow) < 0.5) Ashow = A;
      c.clear();
      /* ciel lointain et campagne vue de haut */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#a9c98a"); bg.addColorStop(1, "#8fb46f"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.05)"; for (var i = 0; i < 6; i++){ ctx.save(); ctx.translate(W * rnd(i), H * rnd(i + 9)); ctx.rotate(0.5); ctx.fillRect(-70, -8, 140, 16); ctx.restore(); }
      /* haies et arbres autour */
      [[0.05, 0.4], [0.95, 0.45], [0.06, 0.92], [0.94, 0.94], [0.2, 0.66]].forEach(function(q, tI){ var txx = W * q[0], tyy = H * q[1], tr = mob ? 14 : 18;
        D.shadow(ctx, txx + tr * 0.8, tyy + tr * 0.7, tr * 1.25, tr * 0.5, 0.32);
        var gt = ctx.createRadialGradient(txx - tr * 0.35, tyy - tr * 0.4, tr * 0.1, txx, tyy, tr); gt.addColorStop(0, "#86b066"); gt.addColorStop(0.6, "#56813d"); gt.addColorStop(1, "#38602a"); ctx.fillStyle = gt; ctx.beginPath(); ctx.arc(txx, tyy, tr, 0, 6.2832); ctx.fill(); });
      /* chemin */
      ctx.strokeStyle = "rgba(205,190,150,.85)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, H * 0.95); ctx.quadraticCurveTo(W * 0.4, H * 0.82, W + 10, H * 0.98); ctx.stroke();
      /* projection isométrique : (u, v) en mètres */
      var Lmax = Math.sqrt(Math.max(A, TG) * 1.08), topY = mob ? 226 : 112, botY = H - 10;
      var kk = Math.min((W - 12) / (1.732 * Lmax), (botY - topY - 8) / Lmax); if (kShow === null) kShow = kk; kShow += (kk - kShow) * 0.1;
      var ox = W / 2, oy = topY + 4, L = Math.sqrt(Ashow), k2 = kShow, L0 = Math.sqrt(Lmax * Lmax);
      oy = topY + (botY - topY - L0 * k2) / 2;
      function iso(u, v, z){ return [ox + (u - v) * 0.866 * k2, oy + (u + v) * 0.5 * k2 - (z || 0) * k2]; }
      function quad(pts, fill){ ctx.beginPath(); pts.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      /* tranche de terre (épaisseur) */
      var th = 2.2, u1 = L, wHum = L * Ah / Math.max(1, Ashow) ;
      quad([iso(0, L, 0), iso(L, L, 0), iso(L, L, -th), iso(0, L, -th)], "#7a5a3c"); quad([iso(L, 0, 0), iso(L, L, 0), iso(L, L, -th), iso(L, 0, -th)], "#5e442c");
      /* champ de céréales pour la personne (doré) : bande 0 ≤ u ≤ wHum */
      var gh = "#e3c35e";
      quad([iso(0, 0), iso(wHum, 0), iso(wHum, L), iso(0, L)], gh);
      ctx.strokeStyle = "rgba(150,110,25,.3)"; ctx.lineWidth = 1; for (var v = 0.8; v < L; v += 1.6){ var a = iso(0, v), b = iso(wHum, v); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      /* cultures pour les animaux (vert) */
      if (wHum < L - 0.05){ var ga = "#6f9d48";
        quad([iso(wHum, 0), iso(L, 0), iso(L, L), iso(wHum, L)], ga);
        ctx.strokeStyle = "rgba(40,75,25,.28)"; for (var u = wHum + 0.8; u < L; u += 1.4){ var a2 = iso(u, 0), b2 = iso(u, L); ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke(); }
        /* étable et vaches au fond du champ des animaux */
        if (L - wHum > 4){ var bu = L - 3.2, bv = 0.6, bw = Math.min(5, (L - wHum) * 0.5), bd = Math.min(3, L * 0.3), bh = 2.4;
          D.shadow(ctx, iso(bu, bv + bd)[0], iso(bu, bv + bd)[1], bw * k2, bw * k2 * 0.3, 0.3);
          quad([iso(bu - bw, bv + bd, 0), iso(bu, bv + bd, 0), iso(bu, bv + bd, bh), iso(bu - bw, bv + bd, bh)], "#b8473a");
          quad([iso(bu, bv, 0), iso(bu, bv + bd, 0), iso(bu, bv + bd, bh), iso(bu, bv, bh)], "#8e3328");
          quad([iso(bu - bw, bv, bh), iso(bu, bv, bh), iso(bu, bv + bd, bh), iso(bu - bw, bv + bd, bh)], "#6d6f73");
          var nc = Math.max(2, Math.min(6, Math.round(Aa / 300)));
          for (var cI = 0; cI < nc; cI++){ var cu = wHum + 1.5 + ((L - wHum - 3) * rnd(cI + 3) + Math.sin(T * 0.2 + cI) * 0.6), cv = L * (0.35 + 0.55 * rnd(cI + 7)) + Math.cos(T * 0.17 + cI) * 0.6, q = iso(Math.min(L - 1, cu), Math.min(L - 1, cv), 0), lbq = iso((wHum + L) / 2, L * 0.42), lbw = D.tw(ctx, "fourrage pour les animaux : 0000 m²", 12, 800) / 2 + 24;
            if (Math.abs(q[0] - lbq[0]) < lbw && Math.abs(q[1] - lbq[1]) < 26) continue;
            D.shadow(ctx, q[0] + 3, q[1] + 3, Math.max(9, 1.6 * k2), Math.max(3, 0.5 * k2), 0.4);
            ctx.save(); ctx.translate(q[0], q[1] - 0.6 * k2); ctx.rotate(0.4 + cI); var cs = Math.max(8, 1.3 * k2); ctx.fillStyle = "#f4f1ea"; ctx.beginPath(); ctx.ellipse(0, 0, cs, cs * 0.55, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#2c2a28"; ctx.beginPath(); ctx.ellipse(-cs * 0.2, -cs * 0.1, cs * 0.35, cs * 0.25, 0.3, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(cs * 1.05, 0, cs * 0.3, 0, 6.2832); ctx.fill(); ctx.restore(); } }
      }
      /* tracteur sur le champ doré */
      if (wHum > 2){ var tu = (T * 1.3) % (2 * L), tv = Math.min(L - 1, 1 + Math.floor(T * 1.3 / L) % Math.max(1, Math.floor(L - 2))), tq = iso(Math.min(wHum - 0.8, wHum * 0.5 + Math.sin(T * 0.5) * wHum * 0.35), tv, 0);
        D.shadow(ctx, tq[0] + 2, tq[1] + 2, Math.max(5, 1.2 * k2), Math.max(2, 0.4 * k2), 0.35); var ts = Math.max(4, 0.9 * k2);
        ctx.fillStyle = "#c63b2c"; D.rr(ctx, tq[0] - ts, tq[1] - ts * 1.2, ts * 2, ts * 1.1, 2); ctx.fill(); ctx.fillStyle = "#2b2b2b"; ctx.beginPath(); ctx.arc(tq[0] - ts * 0.6, tq[1] - ts * 0.1, ts * 0.45, 0, 6.2832); ctx.arc(tq[0] + ts * 0.7, tq[1] - ts * 0.15, ts * 0.32, 0, 6.2832); ctx.fill(); }
      /* carré objectif : 1 000 m² */
      var Lt = Math.sqrt(TG), okD = A <= TG + 1e-9;
      ctx.save(); ctx.setLineDash([7, 5]); ctx.lineWidth = 2.4; ctx.strokeStyle = okD ? "#ffffff" : "rgba(255,255,255,.95)"; ctx.beginPath(); [iso(0, 0, 0.05), iso(Lt, 0, 0.05), iso(Lt, Lt, 0.05), iso(0, Lt, 0.05)].forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); ctx.restore();
      var tq2 = iso(0, 0); if (!mob) F.lab(ctx, "objectif (pointillés) : 1 000 m²", tq2[0], tq2[1] - 16, {});
      /* nuages (ombres qui passent) */
      for (var n = 0; n < 2; n++){ var cx = ((T * 12 + n * W * 0.6) % (W + 200)) - 100, cy = H * (0.4 + 0.3 * n); ctx.fillStyle = "rgba(30,50,30,.08)"; ctx.beginPath(); ctx.ellipse(cx, cy, 70, 26, 0.3, 0, 6.2832); ctx.ellipse(cx + 40, cy + 8, 50, 20, 0.3, 0, 6.2832); ctx.fill(); }
      /* étiquettes des parties */
      var txh = "cultures que tu manges : " + nf(Ah) + " m²", txa = "fourrage pour les animaux : " + nf(Aa) + " m²";
      if (wHum > 0.05){ ctx.save(); ctx.strokeStyle = "#fff4c2"; ctx.lineWidth = 2.2; ctx.beginPath(); [iso(0, 0, 0.05), iso(wHum, 0, 0.05), iso(wHum, L, 0.05), iso(0, L, 0.05)].forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      if (!mob){
        if (wHum > 0.05){ var qh = iso(wHum * 0.4, L * 0.3), qe = iso(0, L * 0.3), twh = D.tw(ctx, txh, 12, 800) + 29, lxh = Math.max(4, qe[0] - 18 - twh), lyh = qe[1] - 22; F.lead(ctx, lxh + twh, lyh, qh[0], qh[1]); F.lab(ctx, txh, lxh, lyh, {a: "left", dot: "#d9b13f"}); }
        if (L - wHum > 0.5){ var qa = iso((wHum + L) / 2, L * 0.42); F.lab(ctx, txa, qa[0], qa[1], {dot: "#5f8f3e"}); }
      }
      /* barre d'échelle */
      var sc0 = iso(L + 1.5, L + 0.8), sc1 = iso(L + 1.5 + 10, L + 0.8); if (sc1[1] < botY + 20 && sc1[0] < W - 10){ D.cap(ctx, sc0[0], sc0[1], sc1[0], sc1[1], 3, "#ffffff"); D.T(ctx, "10 m", (sc0[0] + sc1[0]) / 2 + 12, (sc0[1] + sc1[1]) / 2 + 4, {s: 12, w: 800, c: "#ffffff", a: "left"}); }
      /* cartouche du résultat */
      var persons = 1e6 / A, cw = mob ? W - 20 : Math.min(300, W - 150);
      D.card(ctx, 10, 10, cw, mob ? 76 : 92, {r: 12, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "surface pour nourrir 1 personne", 22, 26, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, nf(A) + " m²", 22, mob ? 52 : 55, {s: mob ? 24 : 28, w: 800, c: okD ? "#1d6a4f" : "#a3281a", a: "left"});
      D.T(ctx, "soit " + nf(persons) + " personnes pour 100 ha", 22, mob ? 74 : 82, {s: 12, w: 700, c: "#3d4b5e", a: "left"});
      D.T(ctx, okD ? "défi réussi" : "défi : ≤ 1 000 m²", 10 + cw - 12, mob ? 52 : 55, {s: 12, w: 800, c: okD ? "#1d6a4f" : "#9a5208", a: "right"});
      /* l'assiette */
      var pr = mob ? 50 : 60, px = W - pr - 14, py = pr + 12;
      if (mob){ px = pr + 12; py = 92 + pr; }
      plate = {x: px, y: py, r: pr}; drawPlate(ctx, px, py, pr, pp);
      F.lab(ctx, Math.round(pp) + " % animal", mob ? px + pr + 10 : px, mob ? 130 : py + pr + 15, {dot: "#9a4a2c", a: mob ? "left" : "center"});
      if (mob){ F.lab(ctx, txh, px + pr + 10, 156, {a: "left", dot: "#d9b13f"}); F.lab(ctx, txa, px + pr + 10, 182, {a: "left", dot: "#5f8f3e"}); F.lab(ctx, "objectif (pointillés) : 1 000 m²", px + pr + 10, 208, {a: "left"}); }
      if (mob) F.lab(ctx, "← glisse sur l'assiette", px + pr + 10, 104, {a: "left"});
      else F.lab(ctx, "glisse sur l'assiette", px, py + pr + 42, {});
      F.lab(ctx, "prairies non comptées", mob ? 6 : W - 6, mob ? topY + 6 : H - 16, {a: mob ? "left" : "right", dot: "#9ab57a"});
      ro.set(0, nf(A) + " m²"); ro.set(1, nf(persons)); ro.set(2, "× " + S.fmt(A / S0m, 1));
      var pmax = (TG / S0m - 1) / (1 / (eta.value / 100) - 1) * 100;
      nt.set(okD ? "Défi réussi : " + nf(persons) + " personnes pour 100 ha (" + nf(A) + " m² chacune, dont " + nf(Aa) + " m² pour nourrir les animaux)." : "Pas encore : avec un rendement de " + eta.value + " %, il faut descendre sous <b>" + S.fmt(pmax, 1) + " %</b> de calories animales (objectif : 1 000 personnes, soit 1 000 m² par personne). Ici, " + nf(Aa) + " m² sur " + nf(A) + " servent à nourrir les animaux, pour seulement " + Math.round(pp) + " % des calories.", okD ? "ok" : "warn");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ dT += dt; p.set(50 + 40 * Math.cos(dT / 20 * 6.2832)); }
      render(); });
    Lp.play();
  }
});

/* ===== 4 · Bioaccumulation ===== */
SFA.sim({
  id:"b3-c02-bioaccumulation", ch:"c02", tag:"Original · niche",
  titre:"Bioaccumulation : un poison de plus en plus concentré",
  resume:"Un polluant très dilué dans l'eau s'accumule le long de la chaîne alimentaire. Qui franchit le seuil de sécurité ?",
  but:"Règle la concentration dans l'eau et le facteur de concentration à chaque maillon. Observe les concentrations (échelle logarithmique) et le niveau qui dépasse le seuil.",
  aRetenir:"Un polluant persistant (mercure, PCB, certains pesticides) n'est pas éliminé : il se stocke dans les tissus. Un prédateur mange de nombreuses proies contaminées, donc sa concentration est plus élevée que celle de ses proies. Les derniers maillons (grands poissons, oiseaux, humains) sont les plus exposés.",
  piege:"Un poison peu concentré dans l'eau n'est pas inoffensif : son danger se joue en haut de la chaîne. Mais tous les polluants ne s'accumulent pas : ceux que l'organisme élimine ou dégrade ne se concentrent pas.",
  build:function(k,S){
    var c = k.canvas(320);
    var cw = k.slider("Polluant dans l'eau", .1, 5, .1, 1, "ng/L");
    var m = k.slider("Facteur de concentration à chaque maillon", 2, 10, .5, 5, "×");
    var el = k.toggle("Polluant éliminé par l'organisme (non persistant)", false);
    var ro = k.readouts(["Phytoplancton","Grand poisson","Dernier maillon"]);
    var nt = k.note("","");
    var BCF = 1e4, SEUIL = 500;                 /* µg/kg : valeur de référence (ordre de grandeur de la limite sanitaire pour le mercure dans le poisson) */
    k.draw(function(){
      c.clear(); var f = el.value ? .8 : m.value, v = [cw.value*BCF/1000], i;   /* ng/kg → µg/kg */
      for (i=1;i<5;i++) v.push(v[i-1]*f);
      var names = ["Phytoplancton","Zooplancton","Petit poisson","Grand poisson","Oiseau / humain"], cols = ["#9ccfae","#f1d27d","#f1a97d","#d98a7a","#b97a9a"];
      var lo = -1, hi = 6, L = 20, R = c.W-16, y0 = 24, bh = 34, gap = 12, X = function(val){ return L + (Math.log10(Math.max(val,.1))-lo)/(hi-lo)*(R-L); };
      for (var e = lo; e <= hi; e++){ D.line(c,X(Math.pow(10,e)),y0-6,X(Math.pow(10,e)),y0+5*(bh+gap)-gap+4,"#edf0f4",1); T(c,e<0?"0,1":(e<4?String(Math.pow(10,e)):"10"+["⁴","⁵","⁶"][e-4]),X(Math.pow(10,e)),y0+5*(bh+gap)+6,{size:12,color:P.grey}); }
      for (i=0;i<5;i++){
        var y = y0 + i*(bh+gap), w = X(v[i]) - L;
        rect(c,L,y,Math.max(w,3),bh,cols[i],v[i]>SEUIL?P.red:P.ink,v[i]>SEUIL?3:1.2);
        T(c,names[i],L+6,y+11,{size:12,align:"left",color:P.ink});
        T(c,S.sci(v[i],2)+" µg/kg",L+6,y+26,{size:12,align:"left",color:P.ink});
      }
      var xs = X(SEUIL); D.line(c,xs,y0-6,xs,y0+5*(bh+gap)-gap+4,P.red,2,[6,4]); T(c,"seuil 500 µg/kg",Math.min(xs,c.W-70),y0-14,{size:12,color:P.red});
      T(c,"concentration (µg/kg, échelle logarithmique)",c.W/2,y0+5*(bh+gap)+24,{size:12,color:P.grey});
      ro.set(0,S.sci(v[0],2)+" µg/kg"); ro.set(1,S.sci(v[3],2)+" µg/kg"); ro.set(2,S.sci(v[4],2)+" µg/kg");
      var first = -1; for (i=0;i<5;i++) if (v[i]>SEUIL){ first = i; break; }
      nt.set(first<0 ? "Aucun maillon ne dépasse le seuil de référence. Augmente le polluant ou le facteur pour voir la bioaccumulation." : "Dès le maillon « "+names[first]+" », le seuil est dépassé : les consommateurs de ce niveau sont menacés alors que l'eau est très peu polluée.", first<0 ? "ok" : "warn");
    });
  }
});
})();
