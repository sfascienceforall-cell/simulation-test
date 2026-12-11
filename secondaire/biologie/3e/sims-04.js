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
function nf(x,d){ var a = F(x,d||0).split(","); a[0] = a[0].replace(/\B(?=(\d{3})+(?!\d))/g," "); return a.join(","); }

/* ===== 1 · Zoom sur l'intestin : plier la paroi ===== */
SFA.sim({
  id:"b3-c04-surface-intestin", ch:"c04", tag:"Classique · tombe souvent",
  titre:"Plis, villosités, microvillosités : la surface d'absorption",
  resume:"Un tube lisse de 4 m offre 0,3 m² : plisse sa paroi à trois échelles et regarde la surface exploser.",
  but:"Règle le facteur de multiplication de chaque niveau de repliement et observe la coupe de la paroi et la surface totale d'échange.",
  aRetenir:"La paroi de l'intestin grêle est repliée à trois échelles : plis, villosités, microvillosités. Les facteurs se multiplient : une longueur modeste devient une très grande surface d'échange (de l'ordre de dizaines à centaines de m² selon les estimations), ce qui permet d'absorber beaucoup de nutriments rapidement.",
  piege:"Ce n'est pas « la surface d'un terrain de tennis » à prendre au pied de la lettre : les mesures varient de 30 à 250 m² selon les méthodes. Retiens l'idée : replier = agrandir la surface sans agrandir le volume. Une villosité n'est pas un poil ni un tube vide : elle contient un capillaire sanguin et un vaisseau chylifère.",
  build:function(k,S){
    var c = k.canvas(330);
    var L = k.slider("Longueur du grêle", 3, 7, .5, 4, "m");
    var f1 = k.slider("Plis (facteur)", 1, 3, .5, 3, "×");
    var f2 = k.slider("Villosités (facteur)", 1, 10, 1, 10, "×");
    var f3 = k.slider("Microvillosités (facteur)", 1, 20, 1, 20, "×");
    var ro = k.readouts(["Tube lisse","Surface avec replis","Multiplication","Équivalent en « peaux »"]);
    var nt = k.note("","");
    k.draw(function(){
      c.clear(); var g = c.ctx, W = c.W, yb = 250, x0 = 20, x1 = W-20;
      var a1 = (f1.value-1)/2*34, h2 = (f2.value-1)/9*34, h3 = (f3.value-1)/19*6;
      function yc(x){ return yb - a1*(1-Math.cos(2*Math.PI*(x-x0)/(x1-x0)*3))/2; }
      /* lumière en haut, paroi en bas */
      rect(c,x0,20,x1-x0,yb-20+60,"#fdf3e6");
      g.fillStyle="#f2b9a8"; g.beginPath(); g.moveTo(x0,yb+70); g.lineTo(x0,yc(x0)); 
      var nv = 16, i;
      for (var x=x0; x<=x1; x+=2) g.lineTo(x,yc(x));
      g.lineTo(x1,yb+70); g.closePath(); g.fill();
      g.strokeStyle="#b56a50"; g.lineWidth=2; g.beginPath(); for (x=x0; x<=x1; x+=2){ if (x===x0) g.moveTo(x,yc(x)); else g.lineTo(x,yc(x)); } g.stroke();
      if (f2.value>1){
        for (i=0;i<nv;i++){
          var vx = x0 + (i+.5)*(x1-x0)/nv, vy = yc(vx), vw = 8;
          g.fillStyle="#f2b9a8"; g.strokeStyle="#b56a50"; g.lineWidth=1.6; g.beginPath(); g.moveTo(vx-vw/2,vy+2); g.lineTo(vx-vw/2,vy-h2+vw/2); g.arc(vx,vy-h2+vw/2,vw/2,Math.PI,0); g.lineTo(vx+vw/2,vy+2); g.fill(); g.stroke();
          g.strokeStyle=P.red; g.lineWidth=1.4; g.beginPath(); g.moveTo(vx,vy+2); g.lineTo(vx,vy-h2+2); g.stroke();
          if (h3>.4){ g.strokeStyle="#7a3a28"; g.lineWidth=1; for (var m=-3;m<=3;m++){ var ang = m*.3-Math.PI/2; g.beginPath(); g.moveTo(vx+Math.cos(ang)*(vw/2),vy-h2+vw/2+Math.sin(ang)*(vw/2)); g.lineTo(vx+Math.cos(ang)*(vw/2+h3),vy-h2+vw/2+Math.sin(ang)*(vw/2+h3)); g.stroke(); } }
        }
      }
      T(c,"lumière de l'intestin (aliments digérés)",c.W/2,34,{size:12,color:P.amber});
      T(c,"paroi (coupe schématique)",c.W/2,yb+50,{size:12,color:"#7a3a28"});
      var s0 = Math.PI*.025*L.value, fac = f1.value*f2.value*f3.value, st = s0*fac;
      ro.set(0,S.fmt(s0,2)+" m²"); ro.set(1,st>=10 ? S.fmt(st,0)+" m²" : S.fmt(st,1)+" m²"); ro.set(2,"× "+S.fmt(fac,fac%1 ? 1 : 0)); ro.set(3,S.fmt(st/1.8,0)+" × la peau (1,8 m²)");
      nt.set(fac===1 ? "Paroi lisse : peu de surface. Replie-la !" : "Facteurs : "+S.fmt(f1.value,1)+" × "+f2.value+" × "+f3.value+" = "+S.fmt(fac,fac%1 ? 1 : 0)+". La surface est multipliée sans que le volume de l'intestin change.","ok");
    });
  }
});

/* ===== 2 · Glucose dans le sang ===== */
SFA.sim({
  id:"b3-c04-glycemie", ch:"c04", tag:"Modèle chiffré",
  titre:"Après le repas : la glycémie en montagnes russes",
  resume:"Un repas sucré ou un repas complet : comment le glucose absorbé fait monter puis redescendre la glycémie.",
  but:"Règle la quantité de glucose absorbée et la vitesse d'absorption. Compare un fonctionnement normal et une régulation insuffisante (diabète).",
  aRetenir:"Le glucose absorbé arrive dans le sang (veine porte puis foie). La glycémie monte, puis redescend : le glucose est mis en réserve (glycogène du foie et des muscles) ou utilisé par les cellules, sous l'action de l'insuline du pancréas. Normale : environ 0,7 à 1,1 g/L ; une glycémie à jeun supérieure à 1,26 g/L signale un diabète.",
  piege:"Aliments rapides (boissons sucrées) = pic haut et rapide ; aliments à fibres = montée plus lente et plus basse, pour la même quantité de glucose. Le glucose ne disparaît pas : il est stocké ou consommé. (Modèle simplifié, valeurs indicatives ; l'insuline n'est pas modélisée en détail.)",
  build:function(k,S){
    var c = k.canvas(300);
    var A = k.slider("Glucose absorbé au repas", 0, 100, 5, 50, "g");
    var v = k.seg("Type de repas", [[20,"Rapide (boisson sucrée)"],[60,"Lent (repas à fibres)"]], 20);
    var reg = k.seg("Régulation", [["n","Normale"],["d","Insuffisante (diabète)"]], "n");
    var tm = k.slider("Temps après le repas", 0, 300, 10, 60, "min");
    var ro = k.readouts(["Glycémie à cet instant","Pic de glycémie","Heure du pic","Glucose retiré du sang"]);
    var nt = k.note("","");
    function run(){
      var tau = +v.value, V = 15, G0 = reg.value==="n" ? .9 : 1.3, kb = reg.value==="n" ? .02 : .005, be = reg.value==="n" ? .12 : .018, dt = .25, G = G0, cl = 0, out = [], pk = G0, tp = 0;
      for (var i=0;i<=1200;i++){
        var t = i*dt, ra = A.value*t/(tau*tau)*Math.exp(-t/tau), x = G-G0, cc = (kb+be*Math.max(0,x))*x;
        out.push([t,G,cl]); if (G>pk){ pk = G; tp = t; }
        cl += cc*V*dt; G += dt*(ra/V - cc);
      }
      return {out:out,pk:pk,tp:tp};
    }
    k.draw(function(){
      c.clear(); var r = run(), ax = D.axes(c,{x0:0,x1:300,y0:.5,y1:Math.max(2.4,Math.ceil(r.pk*5)/5+.1),xl:"temps (min)",yl:"glycémie (g/L)",stepX:60,stepY:.5,l:50});
      c.ctx.fillStyle = "rgba(46,107,85,.13)"; c.ctx.fillRect(ax.L,ax.Y(1.1),ax.R-ax.L,ax.Y(.7)-ax.Y(1.1));
      T(c,"zone normale",ax.R-4,ax.Y(.78),{size:12,align:"right",color:P.green});
      c.ctx.save(); c.ctx.setLineDash([5,4]); c.ctx.strokeStyle = P.red; c.ctx.beginPath(); c.ctx.moveTo(ax.L,ax.Y(1.26)); c.ctx.lineTo(ax.R,ax.Y(1.26)); c.ctx.stroke(); c.ctx.restore();
      T(c,"1,26 g/L",ax.R-4,ax.Y(1.26)-9,{size:12,align:"right",color:P.red});
      D.fn(c,ax,function(x){ var j = Math.min(1200,Math.round(x*4)); return r.out[j][1]; },P.acc,3);
      var j = Math.min(1200,Math.round(tm.value*4)), cur = r.out[j];
      D.dot(c,ax.X(tm.value),ax.Y(cur[1]),6,P.violet);
      ro.set(0,S.fmt(cur[1],2)+" g/L"); ro.set(1,S.fmt(r.pk,2)+" g/L"); ro.set(2,A.value>0 ? S.fmt(r.tp,0)+" min" : "—"); ro.set(3,S.fmt(cur[2],0)+" g sur "+A.value+" g");
      var last = r.out[1200][1];
      if (A.value===0){ nt.set(reg.value==="d" ? "Aucun glucose absorbé : la glycémie à jeun reste à 1,30 g/L, au-dessus de 1,26 g/L. C'est le signe d'un diabète, même sans repas." : "Aucun glucose absorbé : la glycémie reste à sa valeur de base (0,90 g/L). Ajoute du glucose pour voir la montée.", reg.value==="d" ? "warn" : "ok"); return; }
      nt.set(reg.value==="d" && last>1.26 ? "Régulation insuffisante : cinq heures après, la glycémie reste au-dessus de 1,26 g/L : le glucose n'est pas rangé assez vite." : r.pk>1.26 && reg.value==="n" ? "Pic au-dessus de 1,26 g/L, mais la glycémie revient dans la zone normale : l'organisme régule." : "Montée modérée puis retour à la normale : le glucose est stocké ou utilisé.", reg.value==="d" && last>1.26 ? "warn" : "ok");
    });
  }
});

/* ===== 3 · Circuit du nutriment ===== */
SFA.sim({
  id:"b3-c04-circuit", ch:"c04", tag:"Animation · corps humain",
  titre:"Suivre un nutriment de l'intestin aux organes",
  resume:"Glucose ou graisse : deux routes différentes au départ de l'intestin. Qui passe par le foie en premier ?",
  but:"Choisis un nutriment, lance le trajet ou avance étape par étape. Touche un organe sur le schéma pour sauter à cette étape. Lis la concentration relative à chaque étape.",
  aRetenir:"Glucose et acides aminés traversent la paroi dans les capillaires sanguins, rejoignent la veine porte et passent par le foie avant le cœur : le foie filtre, stocke et régule. Les graisses (acides gras, glycérol) sont reconstituées dans la cellule et empruntent les vaisseaux chylifères puis la lymphe, et rejoignent le sang près du cœur, sans passer d'abord par le foie.",
  piege:"Le sang quittant l'intestin ne va pas directement au cœur : il passe d'abord par le foie (veine porte). Lymphe et sang sont deux liquides circulants différents. (Concentrations relatives indicatives.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1.15});
    var nu = k.seg("Nutriment", [["g","Glucose"],["a","Acides aminés"],["l","Lipides (graisses)"]], "g", function(){ st.set(0); lp.pause(); t = 0; });
    var st = k.slider("Étape du trajet", 0, 8, 1, 0, "", function(){ t = st.value; });
    var t = 0;
    var lp = k.loop(function(dt){ t += dt*.7; if (t >= 8){ t = 8; lp.pause(); } st.set(Math.round(t)); k.redraw(); });
    k.button("▶ Lire le trajet", function(){ if (lp.running) lp.pause(); else { if (t>=8) t = 0; lp.play(); } }, true);
    var ro = k.readouts(["Où est le nutriment ?","Concentration relative"]);
    var nt = k.note("","");
    var PTS = {
      sang:[[.5,.82],[.4,.71],[.28,.6],[.36,.49],[.44,.4],[.73,.24],[.56,.41],[.5,.25],[.5,.07]],
      lymphe:[[.5,.82],[.62,.73],[.65,.58],[.63,.3],[.44,.4],[.73,.24],[.56,.41],[.5,.25],[.5,.07]]
    };
    var R = {
      sang:{lab:["Villosité (capillaire)","Veine porte","Foie","Veine cave inférieure","Cœur (droit)","Poumons","Cœur (gauche)","Aorte","Organes"],
        txt:["Le nutriment traverse la paroi intestinale et entre dans un capillaire sanguin de la villosité.","Les veines de l'intestin se réunissent en la veine porte, qui mène directement au foie.","Le foie capte, stocke (glycogène, réserves) et transforme : premier filtre.","Le sang sorti du foie repart par la veine cave inférieure.","Il arrive dans le cœur droit.","Le cœur droit l'envoie aux poumons, où il se recharge en dioxygène.","Retour au cœur gauche.","Le cœur gauche propulse le sang dans l'aorte, vers tout le corps.","Les cellules des organes reçoivent le nutriment et l'utilisent."]},
      lymphe:{lab:["Villosité (chylifère)","Vaisseau lymphatique","Lymphe","Veine sous-clavière","Cœur (droit)","Poumons","Cœur (gauche)","Aorte","Organes"],
        txt:["Les graisses reconstituées sont absorbées dans le chylifère central de la villosité.","Elles gagnent les vaisseaux lymphatiques de l'intestin.","La lymphe laiteuse circule dans les vaisseaux lymphatiques et le canal thoracique.","La lymphe se déverse dans une veine près du cœur (veine sous-clavière).","Le mélange entre dans le cœur droit : pas de passage direct par le foie.","Les poumons.","Cœur gauche.","L'aorte distribue vers tout le corps (le foie reçoit alors sa part par l'artère hépatique).","Les cellules et le tissu adipeux utilisent ou stockent les graisses."]}
    };
    var CONC = {g:[100,100,66,66,66,66,66,66,66], a:[100,100,60,60,60,60,60,60,60], l:[100,100,100,100,100,100,100,100,100]};
    var cur = function(){ return nu.value==="l" ? "lymphe" : "sang"; };
    c.pointer(function(type,p){ if (type!=="down") return; var pts = PTS[cur()], best=-1, bd=30; pts.forEach(function(q,i){ var d=Math.hypot(p.x-q[0]*c.W,p.y-q[1]*c.H); if (d<bd){ bd=d; best=i; } }); if (best>=0){ lp.pause(); t=best; st.set(best); k.redraw(); } });
    function blob(g,pts,fill,stroke){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for (var i=1;i<=pts.length;i++){ var a=pts[i-1], b=pts[i%pts.length]; g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); } g.closePath(); g.fillStyle=fill; g.fill(); if (stroke){ g.strokeStyle=stroke; g.lineWidth=1.4; g.stroke(); } }
    k.draw(function(){
      c.clear(); var g = c.ctx, W=c.W, H=c.H, key = cur(), r = R[key], pts = PTS[key].map(function(q){ return [q[0]*W,q[1]*H]; }), s = Math.round(st.value), col = key==="sang" ? "#c0321d" : "#d99a1c", i;
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eef4fb"); bgc.addColorStop(1,"#e6eef8"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      /* silhouette */
      g.fillStyle="#fbe9dc"; g.strokeStyle="#e3c8b4"; g.lineWidth=2;
      g.beginPath(); g.arc(W*.5,H*.075,W*.085,0,6.3); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(W*.3,H*.17); g.quadraticCurveTo(W*.5,H*.13,W*.7,H*.17); g.quadraticCurveTo(W*.82,H*.4,W*.7,H*.92); g.lineTo(W*.3,H*.92); g.quadraticCurveTo(W*.18,H*.4,W*.3,H*.17); g.closePath(); g.fill(); g.stroke();
      /* organes */
      var u=W/380;
      blob(g,[[W*.3,H*.2],[W*.4,H*.17],[W*.43,H*.3],[W*.38,H*.4],[W*.3,H*.38],[W*.27,H*.28]],"#f3b6b6","#d98787");
      blob(g,[[W*.58,H*.17],[W*.7,H*.2],[W*.74,H*.3],[W*.68,H*.4],[W*.6,H*.38],[W*.57,H*.28]],"#f3b6b6","#d98787");
      var onLiver = key==="sang";
      blob(g,[[W*.18,H*.55],[W*.3,H*.5],[W*.4,H*.56],[W*.36,H*.64],[W*.24,H*.66]],onLiver?"#b9674a":"#cfa591","#7a3d27");
      g.strokeStyle="#e5a0a0"; g.lineWidth=11*u; g.lineCap="round"; g.lineJoin="round"; g.beginPath();
      g.moveTo(W*.37,H*.76); g.bezierCurveTo(W*.37,H*.7,W*.63,H*.7,W*.63,H*.76); g.bezierCurveTo(W*.65,H*.83,W*.52,H*.78,W*.5,H*.84); g.bezierCurveTo(W*.46,H*.89,W*.35,H*.84,W*.37,H*.76); g.stroke();
      g.strokeStyle="#f3c4c4"; g.lineWidth=6*u; g.stroke();
      g.fillStyle="#d4455b"; g.strokeStyle="#8f2338"; g.lineWidth=1.5; g.beginPath(); g.moveTo(W*.5,H*.46); g.bezierCurveTo(W*.38,H*.36,W*.44,H*.31,W*.5,H*.37); g.bezierCurveTo(W*.58,H*.31,W*.64,H*.36,W*.5,H*.46); g.fill(); g.stroke();
      D.text(c,"foie",W*.2,H*.64,{size:11,color:"#6e3523"}); D.text(c,"poumon",W*.34,H*.2,{size:10.5,color:"#a35050"}); D.text(c,"poumon",W*.64,H*.2,{size:10.5,color:"#a35050"});
      D.text(c,"cœur",W*.5,H*.44,{size:10.5,color:"#fff"}); D.text(c,"intestin grêle",W*.5,H*.9,{size:10.5,color:"#a35050"});
      /* route */
      g.save(); g.strokeStyle=col; g.lineWidth=5; g.lineJoin="round"; g.lineCap="round"; g.globalAlpha=.3; g.beginPath(); pts.forEach(function(q,j){ j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]); }); g.stroke(); g.restore();
      g.save(); g.strokeStyle=col; g.lineWidth=5; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); for (i=0;i<=Math.min(8,Math.floor(t));i++){ i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]); } if (t<8 && t>Math.floor(t)){ var a0=Math.floor(t),uu=t-a0; g.lineTo(pts[a0][0]+(pts[a0+1][0]-pts[a0][0])*uu,pts[a0][1]+(pts[a0+1][1]-pts[a0][1])*uu); } g.stroke(); g.restore();
      for (i=0;i<9;i++){ var act=i===s; g.beginPath(); g.arc(pts[i][0],pts[i][1],act?9:6,0,6.3); g.fillStyle=act?"#fff":(i<s?col:"#fff"); g.fill(); g.lineWidth=act?3:2; g.strokeStyle=act?P.violet:(i<=s?col:P.grey); g.stroke(); }
      var a = Math.min(8,Math.floor(t)), b = Math.min(8,a+1), uu2 = t-a, dx = pts[a][0]+(pts[b][0]-pts[a][0])*uu2, dy = pts[a][1]+(pts[b][1]-pts[a][1])*uu2;
      D.glow(c,dx,dy,22,col,.5); g.beginPath(); g.arc(dx,dy,7,0,6.3); g.fillStyle=col; g.fill(); g.lineWidth=2.5; g.strokeStyle="#fff"; g.stroke();
      /* bulle d'étape */
      var lab = (s+1)+". "+r.lab[s]; var bx = Math.min(W-12, Math.max(12, pts[s][0])); var left = pts[s][0] > W*.5;
      D.label(c,lab,left?pts[s][0]-14:pts[s][0]+14,pts[s][1]-(s===8?-18:0),{size:11.5,color:P.violet,align:left?"right":"left"});
      D.label(c,key==="sang"?"route du sang":"route de la lymphe",8,H*.97,{size:11.5,color:col,align:"left"});
      ro.set(0,r.lab[s]); ro.set(1,CONC[nu.value][s]+" %");
      nt.set(r.txt[s], "ok");
    });
  }
});

/* ===== 4 · Chirurgie de l'intestin ===== */
SFA.sim({
  id:"b3-c04-chirurgie", ch:"c04", tag:"Original · niche",
  titre:"Retirer un tronçon d'intestin : quelles carences ?",
  resume:"Chaque nutriment est surtout absorbé dans une zone précise de l'intestin grêle. Retire un tronçon et vois ce qui n'est plus absorbé.",
  but:"Les nutriments (points colorés) avancent dans l'intestin grêle, du duodénum à l'iléon, et passent dans le sang là où ils sont absorbés. Le tronçon retiré (en pointillés) se déplace tout seul au début : attrape-le pour le placer toi-même, ou règle son début et sa longueur. Ce qui devait être absorbé dans ce tronçon continue sa route : le glucose, les acides aminés et les graisses sont en grande partie « rattrapés » par le grêle restant (points cerclés de blanc), mais le fer, le calcium et la vitamine B12, propres à une zone, filent vers le gros intestin sans être absorbés.",
  aRetenir:"L'absorption n'est pas uniforme le long de l'intestin grêle : le fer et le calcium surtout au début (duodénum), le glucose, les acides aminés et les graisses dans la première moitié (jéjunum), la vitamine B12 et les sels biliaires à la fin (iléon). Si on retire un tronçon, le reste du grêle compense en grande partie pour le glucose, les acides aminés et les graisses (absorption ralentie), mais pas pour ce qui est propre à une zone : retirer le duodénum expose à une carence en fer et en calcium, retirer la fin de l'iléon à une carence en vitamine B12.",
  piege:"Retirer 20 % de l'intestin ne fait pas perdre 20 % de tout : cela dépend de la zone. Le corps compense en partie (adaptation de l'intestin restant, réserves), mais la fin de l'iléon est irremplaçable pour la vitamine B12. L'eau et les sels non absorbés par le grêle sont en grande partie récupérés par le gros intestin. (Cartes d'absorption simplifiées ; le grêle mesure 5 à 7 m, le modèle prend 5 m.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var demo = true, T = 0, drag = null, G = null, parts = [], acc = [0, 0, 0, 0, 0];
    function stop(){ demo = false; }
    var s0 = k.slider("Début du tronçon retiré", 0, 90, 5, 30, "% du grêle", stop);
    var ln = k.slider("Longueur retirée", 0, 100, 5, 30, "% du grêle", stop);
    k.button("▶ Démo", function(){ demo = true; });
    var ro = k.readouts(["Longueur restante (modèle : grêle de 5 m)","Le plus touché (hors eau)"]);
    var nt = k.note("",""); var tb = k.note("","");
    var NU = [
      {n:"Fer, calcium", s:"Fer, calcium", col:"#9a5b2a", f:function(x){ return Math.exp(-x/.06); }},
      {n:"Glucose, acides aminés", s:"Glucose, ac. aminés", col:"#2e8b57", f:function(x){ return Math.exp(-Math.pow((x-.25)/.2,2)/2); }},
      {n:"Graisses (acides gras)", s:"Graisses", col:"#d4a017", f:function(x){ return Math.exp(-Math.pow((x-.35)/.28,2)/2); }},
      {n:"Eau, sels", s:"Eau, sels", col:"#3a8fd0", f:function(x){ return 1; }},
      {n:"Vitamine B12, sels biliaires", s:"Vitamine B12", col:"#7b4bc4", f:function(x){ return Math.exp(-Math.pow((x-.92)/.07,2)/2); }}
    ];
    NU.forEach(function(q){ var s=0,i,cdf=[0]; for (i=0;i<1000;i++){ s += q.f((i+.5)/1000); cdf.push(s); } q.tot = s; q.cdf = cdf.map(function(v){ return v / s; }); });
    /* nutriments propres à un segment (fer et calcium : duodénum ; vitamine B12 et sels biliaires : iléon terminal) : ce qui devait être absorbé dans le tronçon retiré est perdu.
       Les autres (glucose, acides aminés, graisses, eau) : ce qui n'est pas absorbé avant la coupure est absorbé plus loin, d'autant mieux qu'il reste de grêle après (1 − e^(−L/1 m)). */
    var SPEC = [true, false, false, false, true];
    function resid(b){ return 1 - Math.exp(-5 * (1 - b) / 1.0); }
    function kept(q,a,b){ if (b <= a) return 1; var j = NU.indexOf(q), s=0,i;
      if (SPEC[j]){ for (i=0;i<1000;i++){ var x=(i+.5)/1000; if (x<a||x>b) s += q.f(x); } return s/q.tot; }
      for (i=0;i<1000;i++){ var x2=(i+.5)/1000; if (x2<a) s += q.f(x2); } var P = s/q.tot; return P + (1 - P) * resid(b); }
    function sample(q){ var u = Math.random(), lo = 0, hi = 1000; while (hi - lo > 1){ var m = (lo + hi) >> 1; if (q.cdf[m] < u) lo = m; else hi = m; } return (lo + Math.random()) / 1000; }
    function range(){ var a = s0.value / 100; return [a, Math.min(1, a + ln.value / 100)]; }
    /* ---------- géométrie : intestin grêle en coordonnées de l'abdomen ---------- */
    function geo(){
      var W = c.W, H = c.H, g = {W: W, H: H};
      g.tx = W * 0.5; g.ty0 = mob ? 84 : 80; g.ty1 = H - (mob ? 34 : 26); g.tb = H + 10; g.tw = mob ? W * 0.98 : W * 0.84;
      g.ax = g.tx - g.tw * 0.36; g.aw = g.tw * 0.72; g.ay = g.ty0 + (g.ty1 - g.ty0) * 0.12; g.ah = (g.ty1 - g.ty0) * 0.8;
      var X = function(u){ return g.ax + u * g.aw; }, Y = function(v){ return g.ay + v * g.ah; }, P = [];
      g.X = X; g.Y = Y;
      /* duodénum en C à partir du pylore */
      var d = [[0.44, 0.2], [0.36, 0.23], [0.31, 0.3], [0.31, 0.37], [0.35, 0.42], [0.43, 0.44], [0.5, 0.41], [0.55, 0.35]], i, j;
      var duo = d.map(function(p){ return [X(p[0]), Y(p[1])]; });
      /* jéjunum puis iléon : anses en lacets */
      var coil = [[X(0.55), Y(0.35)]], rows = [0.4, 0.49, 0.58, 0.67, 0.76, 0.85], xl = 0.25, xr = 0.78, rr = 0.045;
      coil.push([X(0.66), Y(0.39)]);
      for (j = 0; j < rows.length; j++){
        var dir = j % 2 === 0 ? 1 : -1, xs = j === 0 ? 0.66 : (dir > 0 ? xl : xr), xe = dir > 0 ? xr : xl, y = rows[j];
        if (j === rows.length - 1) xe = 0.3;
        for (i = 1; i <= 14; i++){ var u = i / 14, xx = xs + (xe - xs) * u; coil.push([X(xx), Y(y + 0.014 * Math.sin(u * 6.2832 * 2 + j))]); }
        if (j < rows.length - 1){ var cx = X(xe), cy = Y(y + rr), R = rr * g.ah; for (i = 1; i < 8; i++){ var an = -Math.PI / 2 + dir * Math.PI * i / 8; coil.push([cx + Math.cos(an) * R * 0.9, cy + Math.sin(an) * R]); } }
      }
      coil.push([X(0.2), Y(0.86)]); coil.push([X(0.15), Y(0.82)]);
      function cum(pts){ var L = [0]; for (var q = 1; q < pts.length; q++) L.push(L[q - 1] + Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1])); return L; }
      g.duo = duo; g.dL = cum(duo); g.coil = coil; g.cL = cum(coil);
      g.w = Math.max(9, g.aw * 0.055);
      return g;
    }
    /* position anatomique s (0 = pylore, 1 = jonction avec le gros intestin) : 5 % de duodénum */
    function pos(s){
      var pts, L, f;
      if (s <= 0.05){ pts = G.duo; L = G.dL; f = s / 0.05; } else { pts = G.coil; L = G.cL; f = (s - 0.05) / 0.95; }
      var tl = Math.max(0, Math.min(1, f)) * L[L.length - 1], i = 1; while (i < L.length - 1 && L[i] < tl) i++;
      var a = pts[i - 1], b = pts[i], q = (tl - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
      return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[1] - a[1], b[0] - a[0])];
    }
    function nearest(p){ var best = 0, bd = 1e9; for (var s = 0; s <= 1; s += 0.004){ var q = pos(s), d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd){ bd = d; best = s; } } return [best, bd]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!G) return; var r = range(), nb = nearest(p);
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : nb[1] < G.w * 1.4 ? "grab" : "default"; return; }
      if (t === "down" && nb[1] < G.w * 1.6){ stop(); var mid = nb[0]; if (ln.value === 0) ln.set(20); drag = {off: mid - (r[0] + r[1]) / 2}; if (mid < r[0] || mid > r[1]) drag.off = 0; }
      if ((t === "down" || t === "drag") && drag){ var half = ln.value / 200, st = nb[0] - drag.off - half; s0.set(Math.max(0, Math.min(0.9, Math.round(st * 20) / 20)) * 100); k.redraw(); }
      if (t === "up") drag = null;
    });
    function tube(ctx, s1, s2, w, col, ghost){
      if (s2 - s1 < 0.002) return; var pts = []; for (var s = s1; s <= s2 + 1e-9; s += 0.003) pts.push(pos(Math.min(s, s2)));
      function path(dy){ ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1] + dy); else ctx.moveTo(p[0], p[1] + dy); }); }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (ghost){ ctx.strokeStyle = "#c0392b"; ctx.lineWidth = w + 5; path(0); ctx.stroke(); ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = w + 1; path(0); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = w * 0.3; path(-w * 0.18); ctx.stroke(); ctx.restore(); return; }
      ctx.shadowColor = "rgba(80,20,20,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.strokeStyle = D.sh(col, -0.35); ctx.lineWidth = w + 2; path(0); ctx.stroke(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = col; ctx.lineWidth = w * 0.82; path(0); ctx.stroke();
      ctx.strokeStyle = D.sh(col, 0.35); ctx.lineWidth = w * 0.32; path(-w * 0.18); ctx.stroke();
      ctx.restore();
    }
    function along(pts, d){ for (var i = 1; i < pts.length; i++){ var L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= L){ var f = d / L; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; } d -= L; } return pts[pts.length - 1]; }
    function body(ctx, g){
      var W = g.W, H = g.H;
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#eef1f4"); bg.addColorStop(1, "#dfe5ea"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* silhouette du tronc */
      var x = g.tx, t0 = g.ty0, t1 = g.tb, hw = g.tw / 2, sk = "#e8bfa0";
      D.shadow(ctx, x, t1 + 4, hw * 0.9, 10, 0.18);
      ctx.beginPath(); ctx.moveTo(x - hw * 0.98, t0); ctx.quadraticCurveTo(x - hw * 0.84, t0 + (t1 - t0) * 0.45, x - hw * 0.78, t0 + (t1 - t0) * 0.62); ctx.quadraticCurveTo(x - hw * 0.98, t0 + (t1 - t0) * 0.85, x - hw * 0.94, t1);
      ctx.lineTo(x + hw * 0.94, t1); ctx.quadraticCurveTo(x + hw * 0.98, t0 + (t1 - t0) * 0.85, x + hw * 0.78, t0 + (t1 - t0) * 0.62); ctx.quadraticCurveTo(x + hw * 0.84, t0 + (t1 - t0) * 0.45, x + hw * 0.98, t0); ctx.closePath();
      var gs = ctx.createLinearGradient(x - hw, 0, x + hw, 0); gs.addColorStop(0, D.sh(sk, -0.18)); gs.addColorStop(0.3, D.sh(sk, 0.12)); gs.addColorStop(0.7, sk); gs.addColorStop(1, D.sh(sk, -0.28)); ctx.fillStyle = gs; ctx.fill();
      /* fenêtre ouverte sur la cavité abdominale */
      var ax = g.ax - g.aw * 0.06, ay = g.ay - g.ah * 0.1, aw = g.aw * 1.12, ah = g.ah * 1.16;
      ctx.save(); D.rr(ctx, ax, ay, aw, ah, aw * 0.18); var gc = ctx.createRadialGradient(x, ay + ah * 0.5, 10, x, ay + ah * 0.5, aw * 0.7); gc.addColorStop(0, "#f6d9cf"); gc.addColorStop(1, "#d9a596"); ctx.fillStyle = gc; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(170,90,80,.45)"; ctx.stroke(); ctx.restore();
      var X = g.X, Y = g.Y;
      /* foie en volume : lobe droit, lobe gauche, vésicule */
      ctx.save(); ctx.shadowColor = "rgba(60,15,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      var gl = ctx.createRadialGradient(X(0.12), Y(-0.02), 2, X(0.2), Y(0.06), g.aw * 0.36); gl.addColorStop(0, "#c25a48"); gl.addColorStop(0.55, "#963629"); gl.addColorStop(1, "#6a2219"); ctx.fillStyle = gl;
      ctx.beginPath(); ctx.moveTo(X(-0.03), Y(-0.03)); ctx.bezierCurveTo(X(0.1), Y(-0.09), X(0.38), Y(-0.08), X(0.52), Y(-0.01)); ctx.bezierCurveTo(X(0.46), Y(0.06), X(0.3), Y(0.12), X(0.2), Y(0.19)); ctx.bezierCurveTo(X(0.08), Y(0.23), X(-0.04), Y(0.18), X(-0.03), Y(-0.03)); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(60,15,10,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(0.3), Y(-0.06)); ctx.quadraticCurveTo(X(0.28), Y(0.02), X(0.32), Y(0.09)); ctx.stroke();
      ctx.fillStyle = "rgba(255,225,215,.22)"; ctx.beginPath(); ctx.ellipse(X(0.12), Y(-0.01), g.aw * 0.09, g.ah * 0.02, -0.2, 0, 6.2832); ctx.fill();
      /* estomac */
      var gst = ctx.createRadialGradient(X(0.72), Y(0.04), 2, X(0.7), Y(0.08), g.aw * 0.25); gst.addColorStop(0, "#f6c6ba"); gst.addColorStop(1, "#c97b6e"); ctx.fillStyle = gst;
      ctx.beginPath(); ctx.moveTo(X(0.62), Y(-0.05)); ctx.quadraticCurveTo(X(0.94), Y(-0.06), X(0.87), Y(0.13)); ctx.quadraticCurveTo(X(0.76), Y(0.27), X(0.48), Y(0.22)); ctx.lineTo(X(0.44), Y(0.18)); ctx.quadraticCurveTo(X(0.62), Y(0.17), X(0.66), Y(0.08)); ctx.quadraticCurveTo(X(0.66), Y(0.02), X(0.58), Y(-0.01)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(140,60,55,.35)"; ctx.lineWidth = 1; ctx.stroke();
      /* gros intestin (cadre colique) avec ses bosselures, derrière le grêle */
      var col = [[0.15, 0.84], [0.1, 0.64], [0.1, 0.3], [0.16, 0.25], [0.5, 0.27], [0.86, 0.24], [0.92, 0.3], [0.92, 0.7], [0.86, 0.88], [0.66, 0.93], [0.58, 0.97]].map(function(p){ return [X(p[0]), Y(p[1])]; });
      var cw = g.w * 1.9, tot = 0, q; for (q = 1; q < col.length; q++) tot += Math.hypot(col[q][0] - col[q - 1][0], col[q][1] - col[q - 1][1]);
      function cp(dy){ ctx.beginPath(); col.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1] + dy); else ctx.moveTo(p[0], p[1] + dy); }); }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.shadowColor = "rgba(60,30,15,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      ctx.strokeStyle = "#a5785a"; ctx.lineWidth = cw + 2; cp(0); ctx.stroke(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#cfa47c"; ctx.lineWidth = cw * 0.86; cp(0); ctx.stroke(); ctx.strokeStyle = "rgba(245,222,195,.55)"; ctx.lineWidth = cw * 0.3; cp(-cw * 0.2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(130,90,60,.32)"; ctx.lineWidth = 1.4; ctx.lineCap = "round";
      for (var d = cw * 0.6; d < tot - cw * 0.3; d += cw * 0.7){ var p0 = along(col, d), p1 = along(col, d + 2), ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) + Math.PI / 2; ctx.beginPath(); ctx.moveTo(p0[0] - Math.cos(ang) * cw * 0.4, p0[1] - Math.sin(ang) * cw * 0.4); ctx.quadraticCurveTo(p0[0] + Math.cos(ang - 1.57) * 3, p0[1] + Math.sin(ang - 1.57) * 3, p0[0] + Math.cos(ang) * cw * 0.4, p0[1] + Math.sin(ang) * cw * 0.4); ctx.stroke(); }
      ctx.restore();
      g.colEnd = col[0]; g.col = col;
    }
    function step(dt){
      var r = range(), rate = 5;
      if (Math.random() < dt * rate){ var qi = Math.floor(Math.random() * 5); if (AFF.length && Math.random() < 0.7) qi = AFF[Math.floor(Math.random() * AFF.length)];
        parts.push({q: qi, s: 0, xa: sample(NU[qi]), st: 0, a: 1, off: (Math.random() - 0.5) * 0.5}); }
      parts.forEach(function(p){
        if (p.st === 0){ var inGap = p.s > r[0] && p.s < r[1]; p.s += dt * (inGap ? 0.16 : 0.065);
          if (p.s >= p.xa && !p.dec && r[1] > r[0] && p.xa > r[0]){ p.dec = true;
            if (SPEC[p.q]){ if (p.xa < r[1]) p.xa = 9; }
            else if (Math.random() < resid(r[1])){ if (p.xa < r[1]){ p.xa = r[1] + Math.random() * (1 - r[1]) * 0.6; p.late = true; } }
            else p.xa = 9; }
          if (p.s >= p.xa){ p.st = 1; p.t = 0; var q = pos(p.xa); p.x = q[0]; p.y = q[1]; p.ang = q[2] + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2; }
          else if (p.s >= 1){ p.st = 2; p.t = 0; } }
        else { p.t += dt; p.a = Math.max(0, 1 - p.t / (p.st === 1 ? 0.6 : 2.4)); }
      });
      parts = parts.filter(function(p){ return p.a > 0; });
    }
    var AFF = [];
    function regions(a, b){ var R = [["duodénum", 0, 0.05], ["jéjunum", 0.05, 0.4], ["iléon", 0.4, 1]], out = []; R.forEach(function(q){ if (Math.min(b, q[2]) - Math.max(a, q[1]) > 0.02) out.push(q[0]); }); return out.join(" et ") || "—"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, r = range(), i;
      if (!G || G.W !== W || G.H !== H) G = geo();
      var ks = NU.map(function(q){ return kept(q, r[0], r[1]); }), worst = 1, wi = -1;
      ks.forEach(function(v, j){ if (j !== 3 && v < worst){ worst = v; wi = j; } });
      var spW = Math.min(ks[0], ks[4]), spI = ks[0] <= ks[4] ? 0 : 4, cpW = Math.min(ks[1], ks[2]), cpI = ks[1] <= ks[2] ? 1 : 2;
      AFF = [0, 1, 2, 4].filter(function(j){ return 1 - ks[j] > 0.03; }).sort(function(a, b){ return ks[a] - ks[b]; }).slice(0, 2);
      c.clear(); body(ctx, G);
      var pink = "#e79a8e", has = r[1] > r[0];
      if (has){ tube(ctx, 0, r[0], G.w, pink); tube(ctx, r[0], r[1], G.w, pink, true); tube(ctx, r[1], 1, G.w, pink); }
      else tube(ctx, 0, 1, G.w, pink);
      /* les deux bouts agrafés */
      if (has) [r[0], r[1]].forEach(function(s){ var q = pos(s), a = q[2] + Math.PI / 2; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(a); ctx.fillStyle = "#5d6670"; D.rr(ctx, -G.w * 0.7, -2.5, G.w * 1.4, 5, 2.5); ctx.fill(); ctx.strokeStyle = "#e9edf2"; ctx.lineWidth = 1.2; for (var k2 = -1; k2 <= 1; k2++){ ctx.beginPath(); ctx.moveTo(k2 * G.w * 0.4 - 2, -4); ctx.lineTo(k2 * G.w * 0.4 + 2, 4); ctx.stroke(); } ctx.restore(); });
      /* nutriments : seuls les plus touchés en couleur */
      parts.forEach(function(p){
        var q, x, y, on = AFF.indexOf(p.q) >= 0;
        if (p.st === 0){ q = pos(Math.min(1, p.s)); x = q[0] - Math.sin(q[2]) * p.off * G.w; y = q[1] + Math.cos(q[2]) * p.off * G.w; }
        else if (p.st === 1){ x = p.x + Math.cos(p.ang) * p.t * G.w * 1.1; y = p.y + Math.sin(p.ang) * p.t * G.w * 1.1; }
        else { var e = along(G.col, p.t * G.ah * 0.22); x = e[0]; y = e[1]; }
        if (on && p.late){ ctx.save(); ctx.globalAlpha = p.a; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, Math.max(3.4, G.w * 0.36) + 2.5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
        if (on) D.ball(ctx, x, y, Math.max(3.4, G.w * 0.36), NU[p.q].col, p.a); else D.ball(ctx, x, y, Math.max(2.2, G.w * 0.2), "#b8aaa6", p.a * 0.6);
      });
      /* étiquettes des régions (à gauche et à droite de l'abdomen) */
      var lab = [[0.025, "duodénum", -1], [0.22, "jéjunum", 1], [0.93, "iléon → gros intestin", -1]], used = [];
      lab.forEach(function(L){ var q = pos(L[0]), tw = D.tw(ctx, L[1], 12, 800) + 16, lx = L[2] < 0 ? Math.max(4, G.ax - G.aw * 0.06 - tw) : Math.min(W - tw - 4, G.ax + G.aw * 1.06);
        var ly = q[1] + (L[0] === 0.025 ? -G.ah * 0.05 : 0); used.push([L[2], ly]);
        F.lead(ctx, L[2] < 0 ? lx + tw : lx, ly, q[0], q[1]); F.lab(ctx, L[1], lx, ly, {a: "left"}); });
      F.lab(ctx, "foie", G.X(0.1), G.Y(-0.14), {}); F.lab(ctx, "estomac", G.X(0.82), G.Y(-0.14), {});
      if (has){
        /* ciseaux sur le tronçon retiré, étiquette à droite avec ligne de rappel */
        var qm = pos((r[0] + r[1]) / 2), tw2 = D.tw(ctx, "tronçon retiré", 12, 800) + 29, rx = Math.min(W - tw2 - 4, G.ax + G.aw * 1.06), ry = qm[1];
        used.forEach(function(u){ if (u[0] > 0 && Math.abs(u[1] - ry) < 28) ry = u[1] + (ry >= u[1] ? 30 : -30); });
        F.lead(ctx, rx, ry, qm[0], qm[1]); F.lab(ctx, "tronçon retiré", rx, ry, {a: "left", dot: "#c0392b"});
        if (r[1] < 0.93 && resid(r[1]) > 0.1 && AFF.some(function(j){ return !SPEC[j]; })){ var qr = pos(r[1] + (1 - r[1]) * 0.3), ryr = [ry + 32, ry + 64, ry + 96, ry - 32].filter(function(yy){ return yy > G.Y(-0.05) && yy < G.Y(1.0) && !used.some(function(u){ return u[0] > 0 && Math.abs(u[1] - yy) < 26; }); })[0] || ry + 32, twr = D.tw(ctx, "le grêle restant rattrape", 12, 800) + 29, rxr = Math.min(W - twr - 4, rx);
          F.lead(ctx, rxr, ryr, qr[0], qr[1]); F.lab(ctx, "le grêle restant rattrape", rxr, ryr, {a: "left", dot: "#ffffff"}); }
        var sc0 = pos(r[0]), sa = sc0[2], ss = Math.max(9, G.w * 0.9);
        ctx.save(); ctx.translate(sc0[0] - Math.sin(sa) * G.w * 1.6, sc0[1] + Math.cos(sa) * G.w * 1.6); ctx.rotate(sa - 0.6);
        ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-ss, -ss * 0.25); ctx.lineTo(ss * 0.6, ss * 0.12); ctx.moveTo(-ss, ss * 0.25); ctx.lineTo(ss * 0.6, -ss * 0.12); ctx.stroke();
        ctx.lineWidth = 1.8; ctx.strokeStyle = "#3d4550"; ctx.beginPath(); ctx.arc(-ss * 1.25, -ss * 0.38, ss * 0.28, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(-ss * 1.25, ss * 0.38, ss * 0.28, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      if (demo && T < 5) F.lab(ctx, "attrape le tronçon retiré", G.tx, G.Y(1.0), {});
      var rem = 5 * (1 - (r[1] - r[0])), reg = has ? regions(r[0], r[1]) : "aucun";
      /* cartouche du haut : tronçon retiré et nutriment le plus touché */
      D.card(ctx, 8, 8, W - 16, mob ? 66 : 62, {r: 12, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, "tronçon retiré : " + reg + " · reste " + S.fmt(rem, 1) + " m sur 5" + (mob ? "" : " (modèle)"), 20, 23, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var big = wi >= 0 && worst < 0.98 ? "le plus touché : " + NU[wi].s + " (−" + S.fmt((1 - worst) * 100, 0) + " %)" : "aucun nutriment touché", bs = mob ? 18 : 22;
      while (bs > 14 && D.tw(ctx, big, bs, 800) > W - 50) bs -= 1;
      if (wi >= 0 && worst < 0.98) D.ball(ctx, 26, mob ? 48 : 46, 6, NU[wi].col);
      D.T(ctx, big, wi >= 0 && worst < 0.98 ? 38 : 20, mob ? 48 : 46, {s: bs, w: 800, c: (SPEC[wi] && worst < 0.7) || worst < 0.6 ? "#a3281a" : "#13233a", a: "left"});
      /* tableau complet sous le canevas */
      tb.set("<b>Encore absorbé</b> · " + NU.map(function(q, j){ return q.n + " : <b>" + S.fmt(ks[j] * 100, 0) + " %</b>" + (j === 3 ? " (le côlon en réabsorbe une grande partie)" : ""); }).join(" · "), "");
      ro.set(0, S.fmt(rem, 1) + " m"); ro.set(1, worst < 0.98 ? NU[wi].s + " (−" + S.fmt((1 - worst) * 100, 0) + " %)" : "aucun");
      var msg = !has ? "Rien n'est retiré : absorption complète." : "Tronçon retiré : " + reg + ". ";
      if (has){
        if (rem < 2) msg += "Moins de 2 m de grêle restant : « syndrome de l'intestin court », nutrition spécialisée nécessaire. ";
        if (spW < 0.7) msg += "Risque de <b>carence</b> en " + NU[spI].n.toLowerCase() + " (−" + S.fmt((1 - spW) * 100, 0) + " %) : " + (spI === 0 ? "le duodénum (et le tout début du jéjunum) est" : "la fin de l'iléon est") + " le seul endroit où ils sont absorbés, le reste du grêle ne peut pas le remplacer. ";
        if (cpW < 0.85) msg += "Glucose, acides aminés et graisses : absorption réduite (" + NU[cpI].s.toLowerCase() + " −" + S.fmt((1 - cpW) * 100, 0) + " %), le grêle restant n'en rattrape qu'une partie. ";
        else msg += "Le grêle restant rattrape l'essentiel du glucose, des acides aminés et des graisses (au moins " + S.fmt(cpW * 100, 0) + " % absorbés) : pas de carence énergétique, l'absorption est seulement ralentie. ";
        if (spW >= 0.7 && cpW >= 0.85 && rem >= 2) msg += "Les carences restent limitées.";
      }
      nt.set(msg, rem < 2 || spW < 0.7 || cpW < 0.85 ? "warn" : "ok");
    }
    k.draw(render);
    var dT = 0;
    for (var w0 = 0; w0 < 200; w0++) step(0.05);
    var L = k.loop(function(dt){ T += dt; step(dt);
      if (demo){ dT += dt; var u = (dT % 20) / 20, tri = u < 0.5 ? u * 2 : 2 - u * 2; ln.set(30); s0.set(Math.round(tri * 70 / 5) * 5); }
      render(); });
    L.play();
  }
});
})();

/*B3D-LIB*/
window.B3D = window.B3D || (function(){
  var B = {}, BG = [244,246,251];
  B.hex = function(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; };
  B.mix = function(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; };
  B.css = function(a,al){ return "rgba("+Math.round(a[0])+","+Math.round(a[1])+","+Math.round(a[2])+","+(al===undefined?1:al)+")"; };
  B.cam = function(yaw,pitch,dist){ return {yaw:yaw, pitch:pitch, dist:dist||7, auto:true, hold:false}; };
  B.rot = function(cam,x,y,z){
    var cy=Math.cos(cam.yaw), sy=Math.sin(cam.yaw), cp=Math.cos(cam.pitch), sp=Math.sin(cam.pitch);
    var x1=cy*x+sy*z, z1=-sy*x+cy*z, y1=cp*y+sp*z1, z2=-sp*y+cp*z1; return [x1,y1,z2];
  };
  /* glisser = tourner (souris et doigt) */
  B.drag = function(c, cam, redraw){
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    var lx=0, ly=0, dn=false;
    c.pointer(function(t,p){
      if (t==="down"){ dn=true; lx=p.x; ly=p.y; cam.hold=true; c.cv.style.cursor="grabbing"; }
      else if (t==="drag" && dn){ cam.yaw -= (p.x-lx)*0.012; cam.pitch += (p.y-ly)*0.01; cam.pitch = Math.max(-1.45, Math.min(1.45, cam.pitch)); lx=p.x; ly=p.y; if (redraw) redraw(); }
      else if (t==="up"){ dn=false; cam.hold=false; c.cv.style.cursor="grab"; }
    });
  };
  B.spin = function(cam, dt, speed){ if (cam.auto && !cam.hold) cam.yaw += dt*(speed||0.35); };
  B.background = function(c){
    var ctx=c.ctx, g=ctx.createLinearGradient(0,0,0,c.H); g.addColorStop(0,"#fbfcff"); g.addColorStop(1,"#e9eef7");
    ctx.fillStyle=g; ctx.fillRect(0,0,c.W,c.H);
  };
  B.hint = function(c, txt){
    var ctx=c.ctx; ctx.save(); ctx.font="600 11px Mulish,system-ui,sans-serif"; ctx.fillStyle="#8a95a3"; ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    ctx.fillText(txt || "Glisse pour tourner la vue en 3D", 10, c.H-10); ctx.restore();
  };
  B.scene = function(c, cam, scale, fogD){
    var items=[], labels=[], ctx=c.ctx, fd=fogD||4;
    var S = {};
    S.P = function(p){ var r=B.rot(cam,p[0],p[1],p[2]); var k=cam.dist/(cam.dist+r[2]); return {x:c.W/2+r[0]*k*scale, y:c.H/2-r[1]*k*scale, z:r[2], k:k}; };
    function fog(z){ return Math.max(0, Math.min(1, (z+fd)/(2*fd)))*0.5; }
    S.sphere = function(p, r, col, al, ring){
      var q=S.P(p), rr=r*q.k*scale; if (rr<0.4) return;
      items.push({z:q.z, f:function(){
        var base=B.mix(col, BG, fog(q.z));
        var g=ctx.createRadialGradient(q.x-.35*rr,q.y-.4*rr,rr*.08,q.x,q.y,rr);
        g.addColorStop(0,B.css(B.mix(base,[255,255,255],.6))); g.addColorStop(.5,B.css(base)); g.addColorStop(1,B.css(B.mix(base,[0,0,20],.42)));
        ctx.globalAlpha = al===undefined?1:al; ctx.fillStyle=g; ctx.beginPath(); ctx.arc(q.x,q.y,rr,0,6.2832); ctx.fill();
        if (ring){ ctx.strokeStyle=ring; ctx.lineWidth=Math.max(1,rr*.12); ctx.stroke(); }
        ctx.globalAlpha=1; }});
      return q;
    };
    S.line = function(a, b, w, col, al, dash){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=w*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round"; ctx.strokeStyle=B.css(B.mix(col,BG,fog(z)));
        if (dash) ctx.setLineDash(dash);
        ctx.lineWidth=Math.max(.6,wd); ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1; }});
    };
    /* cylindre ombré entre a et b (rayon r) */
    S.tube = function(a, b, r, col, al){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=2*r*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round";
        var ws=[1,.7,.4,.18], cs=[B.mix(base,[0,0,20],.4), B.mix(base,[0,0,20],.12), base, B.mix(base,[255,255,255],.5)];
        var dx=(q.x-p.x), dy=(q.y-p.y), L=Math.sqrt(dx*dx+dy*dy)||1, nx=-dy/L, ny=dx/L;
        for (var i=0;i<4;i++){ var off=(i>=2? -0.18:0)*wd/2; ctx.strokeStyle=B.css(cs[i]); ctx.lineWidth=Math.max(.6,wd*ws[i]);
          ctx.beginPath(); ctx.moveTo(p.x+nx*off,p.y+ny*off); ctx.lineTo(q.x+nx*off,q.y+ny*off); ctx.stroke(); }
        ctx.globalAlpha=1; }});
    };
    /* face plane (liste de points 3D), normale n (3D), ombrage de Lambert */
    S.poly = function(pts, col, n, al, stroke, back){
      var ps=pts.map(S.P), z=0; ps.forEach(function(p){ z+=p.z; }); z/=ps.length; if (back) z=99;
      var sh=0.75;
      if (n){ var r=B.rot(cam,n[0],n[1],n[2]), L=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1; var d=(-0.35*r[0]+0.55*r[1]-0.75*r[2])/L; sh=0.55+0.45*Math.abs(d); }
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); base=B.mix([0,0,20],base,Math.min(1,sh)); if (sh>1) base=B.mix(base,[255,255,255],sh-1);
        ctx.globalAlpha=al===undefined?1:al; ctx.fillStyle=B.css(base); ctx.beginPath(); ctx.moveTo(ps[0].x,ps[0].y);
        for (var i=1;i<ps.length;i++) ctx.lineTo(ps[i].x,ps[i].y); ctx.closePath(); ctx.fill();
        if (stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=.8; ctx.stroke(); } ctx.globalAlpha=1; }});
    };
    S.label = function(p, txt, col, size, dx, dy, align){ labels.push({q:S.P(p), t:txt, c:col||"#0f1b2d", s:size||12, dx:dx||0, dy:dy||0, a:align||"center"}); };
    S.flush = function(){
      items.sort(function(a,b){ return b.z-a.z; });
      for (var i=0;i<items.length;i++) items[i].f();
      ctx.save(); ctx.textBaseline="middle";
      labels.forEach(function(l){ ctx.font="700 "+l.s+"px Mulish,system-ui,sans-serif"; ctx.textAlign=l.a;
        var w=ctx.measureText(l.t).width, x=l.q.x+l.dx, y=l.q.y+l.dy;
        ctx.fillStyle="rgba(255,255,255,.82)"; var bx = l.a==="center"? x-w/2 : (l.a==="left"? x : x-w); ctx.fillRect(bx-3,y-l.s*.62,w+6,l.s*1.25);
        ctx.fillStyle=l.c; ctx.fillText(l.t,x,y); });
      ctx.restore();
    };
    return S;
  };
  return B;
})();
/*B3D-LIB-END*/

/*B3D-ADD:b3-3d-villosite*/
SFA.sim({
  id:"b3-3d-villosite", ch:"c04", tag:"3D · absorption",
  titre:"Une forêt de villosités : où partent les nutriments absorbés ?",
  resume:"Des villosités de l'intestin grêle en 3D : le glucose et les acides aminés partent dans le sang, les lipides dans la lymphe.",
  but:"Choisis un nutriment et la concentration dans la lumière de l'intestin. Observe où il est absorbé et par quel vaisseau il quitte la villosité. Supprime les villosités (paroi lisse) et compare le nombre de molécules absorbées. Glisse pour tourner.",
  aRetenir:"La paroi de l'intestin grêle est couverte de villosités (puis de microvillosités) : cela multiplie la surface d'absorption. Dans chaque villosité, un réseau de capillaires sanguins reçoit le glucose, les acides aminés, l'eau et les sels : ce sang passe par la veine porte puis par le foie avant le reste du corps. Un vaisseau lymphatique central (chylifère) reçoit les lipides (sous forme de petites gouttelettes) : la lymphe rejoint le sang sans passer d'abord par le foie.",
  piege:"« Tout ce qui est absorbé va dans le sang » est inexact : les lipides empruntent d'abord la lymphe. Et l'absorption n'est pas la digestion : un nutriment doit d'abord être découpé en petites molécules (glucose, acides aminés, acides gras) pour traverser la paroi.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(430), cam = B.cam(0.7, 0.45, 8);
    var nut = k.seg("Nutriment", [["glu","Glucose"],["aa","Acides aminés"],["lip","Lipides"],["mix","Les trois"]], "mix", function(){ reset(); });
    var conc = k.slider("Concentration dans la lumière", 10, 100, 5, 60, "%");
    var vil = k.toggle("Paroi avec villosités", true, function(){ reset(); });
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var ro = k.readouts(["Absorbés (cumul)", "Vers le sang (foie)", "Vers la lymphe", "Débit (par 10 s)"]);
    var nt = k.note("", "");
    cam.auto = false;
    var TY = {glu:{c:B.hex("#f59e0b"), n:"glucose"}, aa:{c:B.hex("#7c3aed"), n:"acide aminé"}, lip:{c:B.hex("#facc15"), n:"lipide"}};
    var VX = [-0.9, 0, 0.9], VH = 1.3, VR = 0.27, P = [], tot = 0, toBlood = 0, toLymph = 0, hist = [], T = 0, acc = 0;
    function reset(){ P = []; tot = 0; toBlood = 0; toLymph = 0; hist = []; T = 0; acc = 0; }
    function rnd(){ return Math.random() * 2 - 1; }
    function pick(){ if (nut.value !== "mix") return nut.value; return ["glu", "aa", "lip"][Math.floor(Math.random() * 3)]; }
    function step(dt){
      T += dt; acc += dt * (conc.value / 100) * 14;
      while (acc >= 1){ acc -= 1; if (P.filter(function(p){ return p.s === 0; }).length < 70) P.push({s:0, t:pick(), x:rnd() * 1.6, y:2.1 + Math.random() * 0.2, z:rnd() * 1.6, vx:rnd(), vz:rnd(), vy:-0.35 - Math.random() * 0.3, u:0}); }
      P.forEach(function(p){
        if (p.s === 0){
          p.vx = 0.95 * p.vx + 0.3 * rnd(); p.vz = 0.95 * p.vz + 0.3 * rnd();
          p.x += p.vx * dt * 0.8; p.z += p.vz * dt * 0.8; p.y += p.vy * dt;
          p.x = Math.max(-1.6, Math.min(1.6, p.x)); p.z = Math.max(-1.6, Math.min(1.6, p.z));
          if (vil.value){
            for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++){
              var d = Math.hypot(p.x - VX[i], p.z - VX[j]);
              if (p.y < VH + 0.1 && p.y > 0.1 && d < VR + 0.12){ p.s = 1; p.vi = VX[i]; p.vj = VX[j]; p.u = 0; p.ang = Math.atan2(p.z - VX[j], p.x - VX[i]); p.ytop = Math.min(VH, p.y); }
            }
            if (p.y < 0.05){ p.y = 0.05; p.vy = Math.abs(p.vy) * 0.6; }
          } else {
            if (p.y < 0.05){ if (Math.random() < 0.12){ p.s = 2; p.u = 0; p.vi = p.x; p.vj = p.z; p.y = 0; } else { p.y = 0.05; p.vy = 0.5; } }
          }
          if (p.y > 2.4) p.dead = true;
        } else if (p.s === 1){
          /* à l'intérieur de la villosité : vers le bas, dans le capillaire ou le chylifère */
          p.u += dt * 0.9; var f = Math.min(1, p.u);
          var inner = p.t === "lip" ? 0 : 0.14;
          p.x = p.vi + inner * Math.cos(p.ang * (1 - f)); p.z = p.vj + inner * Math.sin(p.ang * (1 - f));
          p.y = p.ytop * (1 - f); if (f >= 1){ p.s = 2; p.u = 0; }
        } else if (p.s === 2){
          p.u += dt * 0.5; var g = Math.min(1, p.u), tx = p.t === "lip" ? 1.9 : -1.9;
          if (g === 1 && !p.counted){ p.counted = true; tot++; if (p.t === "lip") toLymph++; else toBlood++; hist.push(T); }
          p.x = p.vi + (tx - p.vi) * g; p.y = -0.22 * Math.sin(Math.PI * Math.min(1, g * 1.0)) - 0.02; p.z = p.vj + ((p.t === "lip" ? 1.0 : -1.0) * 1.8 - p.vj) * (g > 0.7 ? (g - 0.7) / 0.3 : 0) * 0.0 + (p.vj) * (1 - g);
          if (g >= 1){ p.s = 3; p.u = 0; }
        } else if (p.s === 3){
          p.u += dt * 0.7; p.z += (p.t === "lip" ? 1 : -1) * dt * 1.2 * 1.0; p.x = p.t === "lip" ? 1.9 : -1.9; p.y = -0.06; if (p.u > 1.6) p.dead = true;
        }
      });
      P = P.filter(function(p){ return !p.dead; });
      hist = hist.filter(function(h){ return h > T - 10; });
    }
    B.drag(c, cam, function(){ render(); });
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 4.3, c.H / 4.4), 4);
      var FL = B.hex("#f0c6b4");
      /* sol : muqueuse */
      for (var a = -2; a < 2; a++) for (var b = -2; b < 2; b++) sc.poly([[a * 0.85 - 0.0, 0, b * 0.85], [a * 0.85 + 0.85, 0, b * 0.85], [a * 0.85 + 0.85, 0, b * 0.85 + 0.85], [a * 0.85, 0, b * 0.85 + 0.85]], FL, [0, 1, 0], 1, "rgba(160,80,60,.25)", true);
      /* vaisseaux collecteurs sous la paroi */
      sc.tube([-1.9, -0.12, -1.9], [-1.9, -0.12, 1.9], 0.07, B.hex("#dc2626")); sc.tube([1.9, -0.12, -1.9], [1.9, -0.12, 1.9], 0.07, B.hex("#f5e6a8"));
      sc.label([-1.9, -0.4, 1.9], "vers le foie", "#b91c1c", 10, 0, 0); sc.label([1.9, -0.4, 1.9], "vers la lymphe", "#a16207", 10, 0, 0);
      if (vil.value) for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++){
        var x = VX[i], z = VX[j];
        sc.tube([x, 0, z], [x, VH, z], VR, B.hex("#e9a8a0"), 0.55); sc.sphere([x, VH, z], VR, B.hex("#e9a8a0"), 0.55);
        sc.tube([x + 0.14, 0, z], [x + 0.14, VH - 0.05, z], 0.05, B.hex("#dc2626")); sc.tube([x - 0.14, 0, z], [x - 0.14, VH - 0.05, z], 0.05, B.hex("#b91c1c"));
        sc.tube([x, 0, z], [x, VH - 0.1, z], 0.06, B.hex("#fde68a"), 0.9);
      }
      P.forEach(function(p){ sc.sphere([p.x, p.y, p.z], p.t === "lip" ? 0.11 : 0.075, TY[p.t].c, 1, p.t === "lip" ? "#a16207" : null); });
      sc.label([0, 2.4, 0], "lumière de l'intestin", "#0f1b2d", 10, 0, 0);
      if (vil.value) sc.label([VX[2], VH + 0.45, VX[0]], "villosité", "#0f1b2d", 10, 0, 0);
      sc.flush(); B.hint(c);
      var ctx = c.ctx; ctx.save(); ctx.font = "700 11px Mulish,system-ui,sans-serif"; ctx.textBaseline = "middle";
      [["glucose", "#f59e0b"], ["acide aminé", "#7c3aed"], ["lipide", "#facc15"]].forEach(function(q, n){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(14, 16 + n * 17, 5, 0, 6.3); ctx.fill(); ctx.fillStyle = "#0f1b2d"; ctx.fillText(q[0], 24, 16 + n * 17); });
      ctx.fillStyle = "#dc2626"; ctx.fillRect(10, 68, 9, 4); ctx.fillStyle = "#0f1b2d"; ctx.fillText("capillaire sanguin", 24, 70);
      ctx.fillStyle = "#e8c95a"; ctx.fillRect(10, 85, 9, 4); ctx.fillStyle = "#0f1b2d"; ctx.fillText("chylifère (lymphe)", 24, 87); ctx.restore();
      ro.set(0, tot); ro.set(1, toBlood); ro.set(2, toLymph); ro.set(3, hist.length);
      var msg, kind = "";
      if (!vil.value){ msg = "Paroi lisse : seule la surface plane absorbe. Le débit d'absorption s'effondre : sans villosités, un grêle de 5 à 7 m n'absorberait presque rien."; kind = "warn"; }
      else if (nut.value === "glu") msg = "Le glucose traverse l'épithélium et entre dans un capillaire sanguin : direction la veine porte, puis le foie.";
      else if (nut.value === "aa") msg = "Les acides aminés suivent la même route que le glucose : capillaire sanguin, veine porte, foie.";
      else if (nut.value === "lip") msg = "Les lipides (petites gouttelettes) entrent dans le chylifère, vaisseau lymphatique au centre de la villosité : ils rejoignent le sang sans passer d'abord par le foie.";
      else msg = "Deux routes : glucose et acides aminés vont dans les capillaires (côté gauche, vers le foie), les lipides dans le chylifère (côté droit, lymphe).";
      nt.set(msg, kind);
    }
    k.draw(render);
    for (var w0 = 0; w0 < 160; w0++) step(0.05);
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b3-3d-villosite*/
