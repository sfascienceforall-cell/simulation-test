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

/* ===== 1 · Thorax-modèle ===== */
SFA.sim({
  id:"b3-c05-thorax-modele", ch:"c05", tag:"Classique · tombe souvent",
  titre:"Le thorax-modèle : abaisse le diaphragme",
  resume:"Une cloche, un ballon, une membrane : pourquoi l'air entre quand le volume augmente ?",
  but:"Tire la membrane (diaphragme) vers le bas. Compare le modèle avec ballon, l'air enfermé sans ballon (loi de Boyle) et la cloche percée.",
  aRetenir:"Quand le diaphragme descend (et les côtes montent), le volume de la cage thoracique augmente : la pression qui y règne diminue, devient plus faible que la pression atmosphérique et l'air entre dans les poumons, qui se gonflent. À l'expiration, le volume diminue et l'air sort. Pour une quantité d'air fixée : pression × volume = constante (loi de Boyle).",
  piege:"Les poumons ne se gonflent pas « tout seuls » ni par des muscles à l'intérieur : ils suivent le volume du thorax. Si la cage thoracique est percée (pneumothorax), l'air entre dans l'espace autour du poumon et celui-ci ne suit plus le mouvement. (Modèle simplifié, ordres de grandeur.)",
  build:function(k,S){
    var c = k.canvas(340);
    var mode = k.seg("Modèle", [["b","Cloche + ballon"],["s","Air enfermé, sans ballon"],["p","Cloche percée"]], "b");
    var dv = k.slider("Volume gagné par la cloche (membrane tirée)", 0, .6, .05, 0, "L");
    var tt = 0, lp = k.loop(function(dt){ tt += dt; dv.set(Math.round(.3*(1-Math.cos(2*Math.PI*tt/4))/.05)*.05); k.redraw(); });
    k.button("▶ Respirer / pause", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    var ro = k.readouts(["Pression dans la cloche","Pression atmosphérique","Volume du ballon"]);
    var nt = k.note("","");
    var P0 = 101.3, Vj0 = 1.0, E = .5;
    function solve(d){
      var lo = 0, hi = d, i;
      if (d <= 0) return 0;
      for (i=0;i<60;i++){ var x = (lo+hi)/2, f = P0*(1 - Vj0/(Vj0+d-x)) - E*x; if (f > 0) lo = x; else hi = x; }
      return (lo+hi)/2;
    }
    k.draw(function(){
      c.clear(); var g = c.ctx, d = dv.value, m = mode.value, x = 0, pj = P0;
      if (m==="b"){ x = solve(d); pj = P0 - E*x; }
      else if (m==="s"){ pj = P0*Vj0/(Vj0+d); }
      var cx = c.W/2, jw = Math.min(200,c.W-120), jt = 70, jb = 250, jl = cx-jw/2, jr = cx+jw/2;
      /* cloche */
      g.save(); g.strokeStyle = P.ink; g.lineWidth = 3; g.fillStyle = "rgba(190,215,240,.35)";
      g.beginPath(); g.moveTo(jl,jb); g.lineTo(jl,jt+30); g.quadraticCurveTo(jl,jt,cx-20,jt); g.lineTo(cx+20,jt); g.quadraticCurveTo(jr,jt,jr,jt+30); g.lineTo(jr,jb); g.fill(); g.stroke(); g.restore();
      /* tube en Y */
      D.line(c,cx,jt-34,cx,jt+36,P.ink,5);
      T(c,"air extérieur",cx,jt-46,{size:12,color:P.grey});
      /* ballon */
      if (m==="b"){ var r = 10 + 105*Math.sqrt(x/.6)*.55; r = Math.min(r,(jw/2)-8); ctxBalloon(c,cx,jt+36+r*.8,r,x); }
      else if (m==="p"){ D.line(c,jl,jt+90,jl-30,jt+90,P.red,4); T(c,"trou",jl-32,jt+76,{size:12,color:P.red,align:"right"}); ctxBalloon(c,cx,jt+36+11*.8,11,0); }
      /* membrane / diaphragme */
      var dy = d/.6*40;
      g.save(); g.strokeStyle = "#b56a50"; g.lineWidth = 6; g.beginPath(); g.moveTo(jl,jb); g.quadraticCurveTo(cx,jb+dy*1.3,jr,jb); g.stroke(); g.restore();
      D.line(c,cx,jb+dy*.65,cx,jb+dy*.65+28,P.ink,3); circ(c,cx,jb+dy*.65+32,5,P.ink);
      T(c,"membrane (diaphragme)",cx,jb+66+10,{size:12,color:"#b56a50"});
      if (d>0.01 && m!=="s"){ D.arrow(c,cx,jt-22,cx,jt+6,P.acc,3); }
      ro.set(0,S.fmt(pj,m==="s"?1:2)+" kPa"); ro.set(1,S.fmt(P0,1)+" kPa"); ro.set(2,m==="b" ? S.fmt(x,2)+" L" : m==="p" ? "0 L" : "pas de ballon");
      nt.set(m==="s" ? "Air enfermé : P × V = constante. Volume ×"+S.fmt((Vj0+d)/Vj0,2)+" donc pression ÷ "+S.fmt((Vj0+d)/Vj0,2)+". Dans un vrai thorax, cette baisse de pression fait entrer l'air." : m==="p" ? "Cloche percée : l'air entre aussi autour du ballon, la pression est la même partout : le ballon ne se gonfle plus." : d<=0 ? "Membrane au repos : pas de gonflement." : "La pression dans la cloche baisse de "+S.fmt(P0-pj,2)+" kPa : l'air entre par le tube et gonfle le ballon de "+S.fmt(x,2)+" L.","ok");
    });
    function ctxBalloon(c,x,y,r,v){ var g = c.ctx; g.save(); g.fillStyle = "rgba(242,150,140,.75)"; g.strokeStyle = "#b8473c"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x,y,r*.82,r,0,0,6.2832); g.fill(); g.stroke(); g.restore(); }
  }
});

/* ===== 2 · Échanges alvéolaires ===== */
SFA.sim({
  id:"b3-c05-air-inspire-expire", ch:"c05", tag:"Comparaison · animation",
  titre:"Air inspiré, air expiré : ce que les poumons changent",
  resume:"Compare la composition de l'air entré et sorti, au repos et à l'effort : combien de dioxygène est prélevé ?",
  but:"Règle l'intensité de l'effort. Les poumons respirent à la bonne cadence : les molécules d'air qui entrent et sortent n'ont pas la même composition. Lis les pourcentages et les volumes échangés par minute.",
  aRetenir:"L'air inspiré contient environ 21 % de O₂ et 0,04 % de CO₂ ; l'air expiré environ 16 à 17 % de O₂ et 3,5 à 5 % de CO₂ (et de la vapeur d'eau). On n'expire donc pas que du CO₂ : on n'a utilisé qu'une petite partie du dioxygène inspiré. À l'effort, on ventile plus et on prélève plus de O₂.",
  piege:"L'air expiré contient encore beaucoup de dioxygène (environ 16 %) : c'est pourquoi le bouche-à-bouche fonctionne. Et le diazote (≈ 78 %) n'est pas utilisé par le corps. (Composition en air sec, valeurs moyennes simplifiées.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1.3});
    var ef = k.slider("Intensité de l'effort", 0, 100, 5, 0, "%");
    var ro = k.readouts(["Ventilation","O₂ consommé","CO₂ produit","Quotient CO₂ / O₂"]);
    var nt = k.note("","");
    var parts = [], tph = 0, seed = 7;
    function rnd(){ seed = (seed*16807)%2147483647; return seed/2147483647; }
    function comp(E){ var o2e = 17.0 - 1.1*E, co2e = 3.5 + 1.6*E; return {in:[79.03,20.93,.04], out:[100-o2e-co2e,o2e,co2e], o2e:o2e, co2e:co2e}; }
    var lp = k.loop(function(dt){
      var E = ef.value/100, fr = 14 + 26*E, per = 60/fr*2.2; tph += dt/per; var ph = tph%1, inh = ph<.5, cm = comp(E);
      var nSp = (6+24*E)*dt*(inh?1:1)*2.2;
      if (rnd() < nSp){ var src = inh ? cm.in : cm.out, r = rnd()*100, ty = r<src[2] ? 2 : r<src[2]+src[1] ? 1 : 0; if (ty===2 && inh && rnd()<.85) ty=0; parts.push({ty:ty, s:inh?0:1, dir:inh?1:-1, off:(rnd()-.5)*2, sp:.35+rnd()*.25}); }
      parts.forEach(function(p){ p.s += p.dir*dt*p.sp*(1+E*1.6); });
      parts = parts.filter(function(p){ return p.s>-.02 && p.s<1.02; });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      c.clear(); var g=c.ctx, W=c.W, H=c.H, E = ef.value/100, o2e = 17.0 - 1.1*E, co2e = 3.5 + 1.6*E, vent = 6 + 54*E;
      var vo2 = vent*(20.93-o2e)/100, vco2 = vent*(co2e-.04)/100, cm = comp(E);
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#f4f8fc"); bgc.addColorStop(1,"#e9f0f8"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      /* barres 100 % */
      var bx=Math.max(70,W*.2), bw=W-bx-12, bh=24;
      D.text(c,"Composition de l'air sec (100 %)",10,13,{size:11.5,color:P.grey,align:"left"});
      [["Inspiré",cm.in,38],["Expiré",cm.out,74]].forEach(function(q){
        D.text(c,q[0],bx-8,q[2]+bh/2,{size:12,align:"right",color:P.ink});
        var x=bx, cols=["#cfd6df",P.acc,P.orange], nm=["N₂","O₂","CO₂"];
        D.rrect(c,bx,q[2],bw,bh,6); g.save(); g.clip();
        q[1].forEach(function(v,i){ var w=bw*v/100; g.fillStyle=cols[i]; g.fillRect(x,q[2],Math.max(v>0?1.5:0,w),bh); x+=w; });
        g.restore(); D.rrect(c,bx,q[2],bw,bh,6); g.strokeStyle="#b7c1ce"; g.lineWidth=1; g.stroke();
        D.text(c,"N₂ "+S.fmt(q[1][0],1)+" %",bx+8,q[2]+bh/2,{size:11,align:"left",color:"#41506a"});
      });
      /* étiquettes O2 et CO2 hors barres */
      D.label(c,"O₂ "+S.fmt(cm.in[1],1)+" % → "+S.fmt(o2e,1)+" %",bx+bw,114,{size:11.5,color:P.acc,align:"right"});
      D.label(c,"CO₂ "+S.fmt(cm.in[2],2)+" % → "+S.fmt(co2e,1)+" %",bx+bw,133,{size:11.5,color:"#b4560c",align:"right"});
      /* poumons */
      var cx=W/2, top=H*.47, bot=H*.95, ph=tph%1, s2 = 1 + .1*Math.sin(Math.PI*ph);
      g.save(); g.translate(cx,(top+bot)/2+20); g.scale(s2,s2); g.translate(-cx,-(top+bot)/2-20);
      var lh=(bot-top)*.78, lw=Math.min(W*.3,110);
      [-1,1].forEach(function(sd){ var lx=cx+sd*(lw*.62+6);
        g.beginPath(); g.moveTo(cx+sd*6,top+lh*.28); g.bezierCurveTo(cx+sd*(lw*.2),top+lh*.1,lx+sd*lw*.6,top+lh*.18,lx+sd*lw*.55,top+lh*.55); g.bezierCurveTo(lx+sd*lw*.5,top+lh*.95,lx-sd*lw*.2,top+lh*1.02,cx+sd*8,top+lh*.9); g.closePath();
        var gr=g.createLinearGradient(0,top,0,top+lh); gr.addColorStop(0,"#f6c0c0"); gr.addColorStop(1,"#e89a9f"); g.fillStyle=gr; g.fill(); g.strokeStyle="#c97078"; g.lineWidth=1.6; g.stroke();
        g.strokeStyle="rgba(201,112,120,.55)"; g.lineWidth=2; for (var j=0;j<3;j++){ g.beginPath(); g.moveTo(cx+sd*8,top+lh*.3); g.lineTo(lx+sd*lw*(.05+.12*j),top+lh*(.45+.15*j)); g.stroke(); } });
      g.restore();
      /* trachée */
      g.fillStyle="#f3ece0"; g.strokeStyle="#bfa98a"; g.lineWidth=1.4; D.rrect(c,cx-9,H*.35,18,top+lh*.32-H*.35+8,6); g.fill(); g.stroke();
      D.label(c,"trachée",cx+14,H*.4,{size:11,color:P.grey,align:"left"}); D.label(c,"poumons",cx+lw*1.2,top+lh*.82,{size:11,color:"#8e3d46"});
      /* particules */
      parts.forEach(function(p){ var y=H*.35+p.s*(top+lh*.7-H*.35), x=cx+p.off*(p.s<.5?5:5+(p.s-.5)*lw*.9*1.2)*(p.s>.5?1:1);
        var col = p.ty===1 ? P.acc : p.ty===2 ? P.orange : "#b9c2ce", r = p.ty===0?2.6:3.8; g.beginPath(); g.arc(x,y,r,0,6.3); g.fillStyle=col; g.fill(); if (p.ty>0){ g.strokeStyle="#fff"; g.lineWidth=1; g.stroke(); } });
      g.fillStyle="#fff"; g.fillRect(0,0,0,0);
      D.arrow(c,cx-W*.2,H*.38,cx-W*.2,H*.5,P.acc,3); D.text(c,"inspiré",cx-W*.2,H*.35,{size:11.5,color:P.acc});
      D.arrow(c,cx+W*.22,H*.5,cx+W*.22,H*.38,"#b4560c",3); D.text(c,"expiré",cx+W*.22,H*.35,{size:11.5,color:"#b4560c"});
      D.text(c,(ph<.5?"inspiration":"expiration")+" · "+S.fmt(14+26*E,0)+" resp./min (film accéléré)",W/2,H*.985,{size:11,color:P.grey});
      ro.set(0,S.fmt(vent,0)+" L/min"); ro.set(1,S.fmt(vo2,2)+" L/min"); ro.set(2,S.fmt(vco2,2)+" L/min"); ro.set(3,S.fmt(vco2/vo2,2));
      nt.set(E===0 ? "Au repos : on inspire environ 6 L d'air par minute et on prélève environ un quart de litre de O₂." : "À l'effort : "+S.fmt(vent/6,1)+" fois plus d'air brassé, et "+S.fmt(vo2/(6*(20.93-17)/100),1)+" fois plus de O₂ prélevé qu'au repos.","ok");
    });
  }
});

/* ===== 3 · Effort physique ===== */
SFA.sim({
  id:"b3-c05-effort", ch:"c05", tag:"Défi",
  titre:"À l'effort : respiration et cœur s'emballent",
  resume:"Cœur, fréquence respiratoire, débits et O₂ consommé quand l'intensité augmente. Place ton cœur dans la zone d'endurance.",
  but:"Règle l'intensité de l'effort et l'âge. Les barres bougent avec un temps de réaction. Défi : amener la fréquence cardiaque entre 60 et 70 % de la fréquence maximale.",
  aRetenir:"À l'effort, les muscles consomment plus de dioxygène et produisent plus de CO₂ : la fréquence cardiaque, la fréquence respiratoire et le volume d'air inspiré augmentent ensemble. Poumons et cœur forment un système : l'air n'apporte du O₂ qu'à condition que le sang le transporte jusqu'aux muscles.",
  piege:"La fréquence cardiaque maximale diminue avec l'âge (environ 220 − âge, valeur moyenne approximative). Le cœur bat plus vite, mais chaque battement envoie aussi plus de sang (volume d'éjection plus grand). (Valeurs moyennes simplifiées.)",
  build:function(k,S){
    var cs = k.canvas(0,{ratio:.5});
    var c = k.canvas(300);
    var it = k.slider("Intensité de l'effort", 0, 100, 5, 20, "%");
    var ag = k.slider("Âge", 12, 60, 1, 15, "ans");
    var ro = k.readouts(["Fréquence cardiaque","Fréquence respiratoire","Air brassé","Débit cardiaque","O₂ consommé"]);
    var nt = k.note("","");
    var cur = {fc:70,fr:14,vt:.5,vent:7,q:4.9,vo2:.245};
    function target(){
      var I = it.value/100, fcmax = 220 - ag.value, fc = 70 + (fcmax-70)*I, fr = 14 + 26*I, vt = .5 + 1.5*I, q = fc*(70+50*I)/1000, vo2 = q*(50+100*I)/1000;
      return {fc:fc, fr:fr, vt:vt, vent:fr*vt, q:q, vo2:vo2, fcmax:fcmax};
    }
    var lp = k.loop(function(dt){
      var tg = target(); if (!cur) cur = {fc:70,fr:14,vt:.5,vent:7,q:4.9,vo2:.245};
      var a = 1-Math.exp(-dt*8/20);   /* temps accéléré ×8, constante ≈ 20 s */
      ["fc","fr","vt","vent","q","vo2"].forEach(function(n){ cur[n] += (tg[n]-cur[n])*a; });
      var I=it.value/100; ph.run += dt*(I>0.02? 2.2+I*7 : 0); ph.hb += dt*cur.fc/60*.9; ph.br += dt*cur.fr/60*.9; k.redraw();
    });
    var ph = {run:0,hb:0,br:0};
    lp.play();
    function scene(tg){
      var g=cs.ctx, W=cs.W, H=cs.H, I=it.value/100; cs.clear(); var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eaf3fb"); bgc.addColorStop(1,"#f4f8f1"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      g.fillStyle="#b8d9a0"; g.fillRect(0,H*.86,W,H*.14);
      /* coureur */
      var rx=W*.2, ry=H*.52, u=H*.0085, sw=Math.sin(ph.run), lean=.05+I*.25;
      g.save(); g.translate(rx,ry+Math.abs(Math.sin(ph.run*2))*-3*I); g.lineCap="round"; g.lineJoin="round";
      g.strokeStyle="#334155"; g.lineWidth=5; var hip=[0,0], sh=[Math.sin(lean)*30*u/ (H*.0085) *.0+lean*28,-32];
      function limb(x0,y0,a1,l1,a2,l2){ var kx=x0+Math.sin(a1)*l1, ky=y0+Math.cos(a1)*l1, ex=kx+Math.sin(a2)*l2, ey=ky+Math.cos(a2)*l2; g.beginPath(); g.moveTo(x0,y0); g.lineTo(kx,ky); g.lineTo(ex,ey); g.stroke(); }
      var amp=.15+I*.9; limb(0,0,sw*amp,22,sw*amp-.35-I*.5*Math.max(0,Math.cos(ph.run)),22); limb(0,0,-sw*amp,22,-sw*amp-.35-I*.5*Math.max(0,-Math.cos(ph.run)),22);
      g.strokeStyle="#4a7fc1"; g.lineWidth=9; g.beginPath(); g.moveTo(0,0); g.lineTo(sh[0],sh[1]); g.stroke();
      g.strokeStyle="#f2c9a0"; g.lineWidth=4.5; var sa=-sw*(.2+I*.9); g.beginPath(); g.moveTo(sh[0],sh[1]+4); g.lineTo(sh[0]+Math.sin(sa)*14,sh[1]+4+Math.cos(sa)*14); g.lineTo(sh[0]+Math.sin(sa)*14+Math.sin(sa-1+I*.4)*13,sh[1]+4+Math.cos(sa)*14+Math.cos(sa-1+I*.4)*13); g.stroke();
      g.fillStyle="#f2c9a0"; g.strokeStyle="#2a3340"; g.lineWidth=1.2; g.beginPath(); g.arc(sh[0]+4,sh[1]-10,8,0,6.3); g.fill(); g.stroke();
      g.restore();
      /* sueur */
      if (I>.5){ g.fillStyle="rgba(90,170,230,.8)"; for (var i=0;i<Math.round((I-.4)*8);i++){ var q=((ph.run*.4+i*.37)%1); g.beginPath(); g.arc(rx+16+i*3,ry-52+q*20,1.8,0,6.3); g.fill(); } }
      /* coeur */
      var hx=W*.5, hy=H*.45, pul=Math.pow(Math.max(0,Math.sin(ph.hb*2*Math.PI)),6), hs=H*.3*(1+.16*pul);
      g.save(); g.translate(hx,hy); g.scale(hs/60,hs/60); g.fillStyle="#d4455b"; g.strokeStyle="#8f2338"; g.lineWidth=2; g.beginPath(); g.moveTo(0,28); g.bezierCurveTo(-42,0,-26,-34,0,-14); g.bezierCurveTo(26,-34,42,0,0,28); g.fill(); g.stroke(); g.restore();
      D.glow(cs,hx,hy,hs*.9,"#ff5a73",.25*pul);
      D.label(cs,S.fmt(cur.fc,0)+" bpm",hx,H*.88,{size:12,color:P.red});
      /* poumons */
      var lx=W*.8, ly=H*.45, bs=1+.18*Math.sin(ph.br*2*Math.PI)*(.4+I*.9);
      g.save(); g.translate(lx,ly); g.scale(bs,bs); [-1,1].forEach(function(sd){ g.fillStyle="#f1a9ad"; g.strokeStyle="#c97078"; g.lineWidth=1.6; g.beginPath(); g.moveTo(sd*4,-H*.12); g.bezierCurveTo(sd*H*.2,-H*.12,sd*H*.22,H*.1,sd*H*.12,H*.18); g.bezierCurveTo(sd*H*.04,H*.2,sd*3,H*.1,sd*4,-H*.12); g.fill(); g.stroke(); }); g.restore();
      D.label(cs,S.fmt(cur.fr,0)+" resp./min",lx,H*.88,{size:12,color:P.acc});
      D.label(cs,I<.02?"au repos":"effort "+it.value+" %",rx,H*.88,{size:12,color:P.ink});
      D.label(cs,"film ralenti",W-8,12,{size:10.5,color:P.grey,align:"right"});
    }
    k.draw(function(){
      scene(target());
      c.clear(); var tg = target(); if (!cur) cur = {fc:70,fr:14,vt:.5,vent:7,q:4.9,vo2:.245};
      var items = [["Fréq. cardiaque (bpm)",cur.fc,tg.fcmax,P.red,0],["Fréq. respiratoire (/min)",cur.fr,45,P.acc,0],["Air brassé (L/min)",cur.vent,90,P.teal,1],["Débit cardiaque (L/min)",cur.q,28,P.violet,1],["O₂ consommé (L/min)",cur.vo2,4,P.green,2]];
      var y = 16, h = 22, x0 = 16, w = c.W-32;
      items.forEach(function(q,i){
        var yy = y + i*50; T(c,q[0],x0,yy,{size:12,align:"left",color:P.ink});
        rect(c,x0,yy+10,w,h,"#eef1f5",P.light); rect(c,x0,yy+10,Math.max(2,w*Math.min(1,q[1]/q[2])),h,q[3],null);
        T(c,S.fmt(q[1],q[4]),x0+8,yy+10+h/2,{size:13,align:"left",color:"#fff",bg:"rgba(0,0,0,.35)"});
      });
      var z0 = .6*tg.fcmax, z1 = .7*tg.fcmax;
      c.ctx.save(); c.ctx.fillStyle = "rgba(46,107,85,.35)"; c.ctx.fillRect(x0+w*z0/tg.fcmax,y+10,w*(z1-z0)/tg.fcmax,h); c.ctx.restore();
      T(c,"zone d'endurance",Math.min(x0+w*z0/tg.fcmax,c.W-112),y+10+h+9,{size:12,align:"left",color:P.green});
      ro.set(0,S.fmt(tg.fc,0)+" bpm"); ro.set(1,S.fmt(tg.fr,0)+" /min"); ro.set(2,S.fmt(tg.vent,0)+" L/min"); ro.set(3,S.fmt(tg.q,1)+" L/min"); ro.set(4,S.fmt(tg.vo2,2)+" L/min");
      var pc = tg.fc/tg.fcmax*100;
      nt.set(pc>=60&&pc<=70 ? "Zone d'endurance atteinte ("+S.fmt(pc,0)+" % de la fréquence maximale de "+tg.fcmax+" bpm). Défi réussi." : pc<60 ? "À "+S.fmt(pc,0)+" % de ta fréquence maximale ("+tg.fcmax+" bpm) : augmente l'effort pour entrer dans la zone d'endurance (60 à 70 %)." : "À "+S.fmt(pc,0)+" % de ta fréquence maximale : effort intense, au-dessus de la zone d'endurance.", pc>=60&&pc<=70 ? "ok" : "warn");
    });
  }
});

/* ===== 4 · Altitude, tabac et hémoglobine ===== */
SFA.sim({
  id:"b3-c05-altitude", ch:"c05", tag:"Original · niche",
  titre:"Altitude et monoxyde de carbone : le sang transporte moins de O₂",
  resume:"En montagne la pression de l'air chute : l'hémoglobine se charge moins en O₂. Et le monoxyde de carbone (tabac, chauffage défectueux) prend sa place.",
  but:"Fais grimper l'alpiniste (glisse-le sur la pente ou règle l'altitude) et regarde dans la loupe : l'air inspiré contient toujours 21 % de O₂ (≈ 14 % dans l'alvéole), mais il y a moins de molécules à chaque inspiration ; les globules rouges du capillaire chargent alors moins de O₂ sur leur hémoglobine. Ajoute du monoxyde de carbone : il occupe des places de l'hémoglobine, même au niveau de la mer. Une démonstration tourne au départ.",
  aRetenir:"L'air inspiré contient toujours 21 % de O₂ (≈ 14 % dans l'alvéole, où il se mêle au CO₂ et à la vapeur d'eau), mais la pression de l'air diminue avec l'altitude : il y a moins de molécules de O₂ dans chaque litre d'air inspiré. Dans les poumons, le O₂ passe de l'air des alvéoles au sang et se fixe sur l'hémoglobine des globules rouges ; leur chargement (saturation) baisse quand la pression de O₂ baisse. Le monoxyde de carbone se fixe sur l'hémoglobine à la place de O₂ et réduit la quantité transportée, à toute altitude.",
  piege:"« Moins d'oxygène en altitude » ne veut pas dire que l'air contient moins de O₂ en pourcentage, mais qu'il y en a moins par litre d'air. Et il n'y a pas besoin d'altitude pour manquer d'oxygène : un fumeur a souvent 3 à 10 % de son hémoglobine occupée par le CO ; un chauffage ou un réchaud mal réglé dans une pièce fermée peut en faire fixer bien plus (maux de tête dès 10 à 20 %, perte de connaissance possible vers 40 %). Le CO est invisible et sans odeur. (Modèle simplifié : pression de l'air mesurée en montagne, courbe de saturation moyenne, 150 g d'hémoglobine par litre de sang. Près du sommet de l'Everest (vers 8 400 m), des alpinistes acclimatés sans oxygène en bouteille ont été mesurés vers 55 % de saturation. L'acclimatation augmente aussi la quantité d'hémoglobine en quelques semaines, ce qui n'est pas modélisé ici.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var demo = true, T = 0, dT = 0, drag = false, geo = null;
    function stop(){ demo = false; }
    var h = k.slider("Altitude", 0, 8800, 100, 0, "m", stop);
    var ac = k.slider("Acclimatation (respiration plus rapide)", 0, 100, 10, 0, "%", stop);
    var co = k.slider("Monoxyde de carbone fixé sur l'hémoglobine (tabac, chauffage défectueux)", 0, 40, 1, 0, "%", stop);
    k.button("▶ Démo", function(){ demo = true; dT = 0; });
    var ro = k.readouts(["Pression atmosphérique","Pression de O₂ dans les alvéoles","Hémoglobine chargée en O₂","O₂ transporté par litre de sang"]);
    var nt = k.note("","");
    function state(){
      /* pression barométrique en montagne (modèle de West, 1996), en kPa ; hyperventilation : plus forte en altitude, encore plus après acclimatation */
      var hh = h.value, A = ac.value/100, km = hh/1000, Patm = Math.exp(6.63268-0.1112*km-0.00149*km*km)*0.133322, pio2 = .2093*(Patm-6.3);
      var zf = 1 - Patm/101.325, paco2 = 5.3-zf*(2.7+2.6*A), pao2 = pio2 - paco2/.8, p50 = 3.57 - .5*A;
      var s = pao2>0 ? Math.pow(pao2,2.7)/(Math.pow(p50,2.7)+Math.pow(pao2,2.7)) : 0;
      return {patm:Patm, pao2:pao2, p50:p50, s:s, cont:201*(1-co.value/100)*s};
    }
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    /* pente : position de l'alpiniste pour une altitude a (0 à 8 800 m) */
    function slope(a){ var g = geo, u = a / 8849, x = g.x0 + (g.xs - g.x0) * (u + 0.06 * Math.sin(u * 9)); return [x, g.yb - (g.yb - g.yt) * u]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!geo) return; var q = slope(h.value), near = Math.hypot(p.x - q[0], p.y - (q[1] - geo.ah * 0.5)) < Math.max(30, geo.ah * 0.6);
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : near ? "grab" : "default"; return; }
      if (t === "down" && near){ drag = true; stop(); }
      if (t === "drag" && drag){ var a = (geo.yb - p.y) / (geo.yb - geo.yt) * 8800; h.set(Math.round(Math.max(0, Math.min(8800, a)) / 100) * 100); k.redraw(); }
      if (t === "up") drag = false;
    });
    function mountains(ctx, W, H, g){
      var sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#86aed6"); sky.addColorStop(0.55, "#cddff0"); sky.addColorStop(1, "#eaf1f7"); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      /* chaînes lointaines dans la brume */
      [[0.45, 0.22, "rgba(150,170,195,", 0.019, 1.3], [0.3, 0.16, "rgba(128,148,172,", 0.027, 0.4]].forEach(function(L){
        var y0 = g.yb - (g.yb - g.yt) * L[0], gg = ctx.createLinearGradient(0, y0 - (g.yb - g.yt) * L[1], 0, g.yb); gg.addColorStop(0, L[2] + ".75)"); gg.addColorStop(1, L[2] + ".25)");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(0, g.yb);
        for (var x = 0; x <= W + 10; x += W / 16) ctx.lineTo(x, y0 - (g.yb - g.yt) * L[1] * Math.abs(Math.sin(x * L[3] + L[4])) - 6 * Math.sin(x * 0.09));
        ctx.lineTo(W, g.yb); ctx.closePath(); ctx.fill(); });
      /* massif principal : face éclairée (gauche) et face à l'ombre (droite) */
      var pts = []; for (var a = 0; a <= 8800; a += 200) pts.push(slope(a));
      var R1 = [g.xs + (g.xs - g.x0) * 0.28, g.yt + (g.yb - g.yt) * 0.24], R2 = [g.xs + (g.xs - g.x0) * 0.62, g.yt + (g.yb - g.yt) * 0.42], R3 = [W + 10, g.yb - (g.yb - g.yt) * 0.22];
      function massif(){ ctx.beginPath(); ctx.moveTo(-10, g.yb + 4); pts.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(R3[0], R3[1]); ctx.lineTo(W + 10, H); ctx.lineTo(-10, H); ctx.closePath(); }
      var gm = ctx.createLinearGradient(g.x0, g.yt, g.xs + (g.xs - g.x0) * 0.4, g.yb); gm.addColorStop(0, "#a7aaa1"); gm.addColorStop(0.5, "#878b82"); gm.addColorStop(1, "#666b63");
      massif(); ctx.fillStyle = gm; ctx.fill();
      ctx.save(); massif(); ctx.clip();
      /* face à l'ombre */
      var go = ctx.createLinearGradient(g.xs, 0, R2[0], 0); go.addColorStop(0, "rgba(40,50,62,.42)"); go.addColorStop(1, "rgba(40,50,62,.22)");
      ctx.fillStyle = go; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(R2[0] - 10, g.yb); ctx.lineTo(g.xs + (g.xs - g.x0) * 0.05, g.yb); ctx.closePath(); ctx.fill();
      /* neige au-dessus de ≈ 4 000 m */
      var sn = slope(4000), gs = ctx.createLinearGradient(g.x0, g.yt, g.xs + 60, sn[1]); gs.addColorStop(0, "#ffffff"); gs.addColorStop(1, "#dfe7f0"); ctx.fillStyle = gs;
      ctx.beginPath(); ctx.moveTo(0, sn[1]); for (var xx = 0; xx <= W; xx += 12) ctx.lineTo(xx, sn[1] + 7 * Math.sin(xx * 0.13) + (xx > sn[0] ? (xx - sn[0]) * 0.22 : 0)); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(70,90,120,.22)"; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(g.xs + (g.xs - g.x0) * 0.1, sn[1] + 40); ctx.closePath(); ctx.fill();
      /* arêtes et couloirs */
      ctx.lineCap = "round";
      [[0.25, 0.9, 0.5], [0.45, 0.75, 0.62], [0.65, 0.55, 0.8], [0.85, 0.3, 1.0]].forEach(function(q, k2){ var p0 = slope(8800 * q[0]), p1 = [p0[0] + (g.xs - g.x0) * q[2] * 0.6, p0[1] + (g.yb - g.yt) * (1 - q[0]) * q[1]];
        ctx.strokeStyle = "rgba(50,58,68,.28)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p0[0] + 4, p0[1] + 4); ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + 6, (p0[1] + p1[1]) / 2 - 8, p1[0], p1[1]); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p0[0] + 2, p0[1] + 6); ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + 3, (p0[1] + p1[1]) / 2 - 6, p1[0] - 3, p1[1]); ctx.stroke(); });
      ctx.strokeStyle = "rgba(40,50,62,.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(60,75,95,.45)"; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
      /* vallée, herbe éteinte */
      var gv = ctx.createLinearGradient(0, g.yb - 10, 0, H); gv.addColorStop(0, "#98a688"); gv.addColorStop(1, "#7f8e70"); ctx.fillStyle = gv; ctx.beginPath(); ctx.moveTo(0, g.yb - 6); ctx.quadraticCurveTo(W * 0.5, g.yb + 8, W, g.yb - 2); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      /* règle des altitudes, avec deux repères */
      [[0, "0 m"], [2000, "2 000 m"], [6000, "6 000 m"]].forEach(function(q){ var y = g.yb - (g.yb - g.yt) * q[0] / 8849; ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4, y); ctx.lineTo(12, y); ctx.stroke(); D.T(ctx, q[1], 14, y, {s: 12, w: 800, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.8)"}); });
      var mbp = slope(4806), evp = slope(8849);
      ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(43,54,68,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(12, evp[1]); ctx.lineTo(evp[0] - 4, evp[1]); ctx.moveTo(12, mbp[1]); ctx.lineTo(mbp[0] - 4, mbp[1]); ctx.stroke(); ctx.restore();
      D.T(ctx, "Everest 8 849 m", 14, evp[1] - 9, {s: 12, w: 800, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.85)"}); D.T(ctx, "Mont-Blanc 4 806 m", 14, mbp[1] - 9, {s: 12, w: 700, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.85)"});
    }
    function tentStove(ctx, x, y, s){
      D.shadow(ctx, x, y + 2, 40 * s, 6 * s, 0.3);
      var gt = ctx.createLinearGradient(x - 40 * s, 0, x + 40 * s, 0); gt.addColorStop(0, "#e2843a"); gt.addColorStop(1, "#a8551f"); ctx.fillStyle = gt;
      ctx.beginPath(); ctx.moveTo(x - 42 * s, y); ctx.lineTo(x, y - 40 * s); ctx.lineTo(x + 42 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3a2a20"; ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x, y - 30 * s); ctx.lineTo(x + 14 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#6c7480"; ctx.fillRect(x - 6 * s, y - 7 * s, 12 * s, 7 * s);
      var fl = 0.8 + 0.2 * Math.sin(T * 13); ctx.fillStyle = "rgba(90,150,255,.9)"; ctx.beginPath(); ctx.ellipse(x, y - 10 * s, 4 * s, 5 * s * fl, 0, 0, 6.2832); ctx.fill();
      for (var i = 0; i < 4; i++){ var u = (T * 0.4 + i / 4) % 1; ctx.fillStyle = "rgba(90,90,100," + (0.35 * (1 - u)) + ")"; ctx.beginPath(); ctx.arc(x + Math.sin(u * 6 + i) * 6 * s, y - 34 * s - u * 40 * s, (4 + u * 10) * s, 0, 6.2832); ctx.fill(); }
    }
    function rbc(ctx, x, y, r, id, st, coF){
      D.shadow(ctx, x, y + r * 0.75, r * 0.9, r * 0.25, 0.25);
      var g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r); g.addColorStop(0, "#e2685c"); g.addColorStop(0.55, "#c0332a"); g.addColorStop(0.85, "#a3221b"); g.addColorStop(1, "#7d1712");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.82, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(255,190,180,.25)"; ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.18, -0.4, 0, 6.2832); ctx.fill();
      var sr = r * 0.24;
      [[-0.38, -0.3], [0.38, -0.3], [-0.38, 0.32], [0.38, 0.32]].forEach(function(o, j){ var key = hash(id * 4 + j), sx = x + o[0] * r, sy = y + o[1] * r;
        if (key < coF){ D.ball(ctx, sx, sy, sr, "#3a3f47"); }
        else if (key < coF + (1 - coF) * st.s){ D.ball(ctx, sx - sr * 0.45, sy, sr * 0.75, "#3d8fe0"); D.ball(ctx, sx + sr * 0.45, sy, sr * 0.75, "#3d8fe0"); }
        else { ctx.strokeStyle = "rgba(255,220,210,.85)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(sx, sy, sr * 0.8, 0, 6.2832); ctx.stroke(); } });
    }
    function loupe(ctx, x, y, r, st){
      D.shadow(ctx, x + 6, y + r + 8, r * 0.8, 9, 0.3);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var wy = y + r * 0.02;
      /* air de l'alvéole : toujours 21 % de O₂, mais moins de molécules en altitude */
      var ga = ctx.createLinearGradient(0, y - r, 0, wy); ga.addColorStop(0, "#f4f8fc"); ga.addColorStop(1, "#e3edf6"); ctx.fillStyle = ga; ctx.fillRect(x - r, y - r, 2 * r, wy - y + r);
      var nA = Math.round(32 * st.patm / 101.325), mr2 = Math.max(2.4, r * 0.026);
      for (var i = 0; i < nA; i++){ var hx = hash(i + 900), hy = hash(i + 1700), isO = hash(i + 2500) < 0.21, px = x - r + 10 + hx * (2 * r - 20) + Math.sin(T * 2 + i) * 3, py = y - r + 34 + hy * (wy - y + r - 44) + Math.cos(T * 1.7 + i) * 3;
        if (Math.hypot(px - x, py - y) > r - 8) continue;
        if (isO){ D.ball(ctx, px - mr2 * 0.8, py, mr2, "#4f86c0"); D.ball(ctx, px + mr2 * 0.8, py, mr2, "#4f86c0"); } else { D.ball(ctx, px - mr2 * 0.7, py, mr2 * 0.85, "#aab2bc"); D.ball(ctx, px + mr2 * 0.7, py, mr2 * 0.85, "#aab2bc"); } }
      /* paroi de l'alvéole et du capillaire */
      var gw = ctx.createLinearGradient(0, wy - 6, 0, wy + 8); gw.addColorStop(0, "#f0c3bd"); gw.addColorStop(1, "#d99a92"); ctx.fillStyle = gw; ctx.fillRect(x - r, wy - 5, 2 * r, 11);
      var gp = ctx.createLinearGradient(0, wy + 6, 0, y + r); gp.addColorStop(0, "#f6d7c9"); gp.addColorStop(1, "#ecbfae"); ctx.fillStyle = gp; ctx.fillRect(x - r, wy + 6, 2 * r, y + r - wy);
      /* O₂ qui traverse la paroi */
      var nX = Math.max(0, Math.round(st.pao2 / 4));
      for (i = 0; i < nX; i++){ var u = (T * 0.6 + i / Math.max(1, nX)) % 1, px2 = x - r * 0.6 + hash(i + 40) * r * 1.2; D.ball(ctx, px2, wy - 12 + u * 30, mr2 * 0.9, "#4f86c0", 1 - u * 0.7); }
      /* globules rouges qui circulent */
      var rr = r * 0.22, n = 5, span = 2 * r + 2 * rr;
      for (i = 0; i < n; i++){ var gx2 = x - r - rr + ((T * r * 0.22 + i * span / n) % span), gy2 = wy + 6 + (y + r - wy - 6) * (i % 2 ? 0.66 : 0.3) + Math.sin(T + i) * 2; rbc(ctx, gx2, gy2, rr, i + 10 * Math.floor((T * r * 0.22 + i * span / n) / span), st, co.value / 100); }
      ctx.restore();
      ctx.strokeStyle = "#57606b"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 4, 3.5, 4.5); ctx.stroke();
      /* légende dans l'alvéole */
      var lw = D.tw(ctx, "O₂", 12, 800) + D.tw(ctx, "autres gaz", 12, 800) + 52, lx0 = x - lw / 2, ly0 = y - r * 0.62;
      ctx.save(); D.rr(ctx, lx0, ly0 - 10, lw, 20, 10); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
      D.ball(ctx, lx0 + 11, ly0, 4, "#4f86c0"); D.T(ctx, "O₂", lx0 + 19, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      var x2 = lx0 + 26 + D.tw(ctx, "O₂", 12, 800); D.ball(ctx, x2 + 6, ly0, 4, "#aab2bc"); D.T(ctx, "autres gaz", x2 + 14, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      return wy;
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, st = state(), coF = co.value / 100, oc = (1 - coF) * st.s;
      c.clear();
      var ah = mob ? 60 : 78, yb = mob ? H - 30 : H - 22, yt = mob ? 92 + ah * 1.15 : 74 + ah * 1.1;
      geo = {x0: mob ? 74 : 92, xs: mob ? W * 0.44 : W * 0.44, yb: yb, yt: yt, ah: ah};
      mountains(ctx, W, H, geo);
      /* alpiniste (on peut le faire glisser) */
      /* alpiniste posé sur la crête : pieds sur la pente (genoux calculés) */
      var q = slope(h.value), q2 = slope(Math.min(8849, h.value + 100)), q1 = slope(Math.max(0, h.value - 100)), d100 = Math.max(1, Math.hypot(q2[0] - q1[0], q2[1] - q1[1]) / 2);
      var walk = demo || drag, ph = T * (walk ? 3.2 : 0), sw = Math.sin(ph), da = 100 * 0.13 * ah / d100;
      var fN = slope(Math.max(0, Math.min(8849, h.value + da * (walk ? sw : 0.6)))), fF = slope(Math.max(0, Math.min(8849, h.value - da * (walk ? sw : 0.6))));
      var liftN = walk ? Math.max(0, Math.cos(ph)) * 0.05 * ah : 0, liftF = walk ? Math.max(0, -Math.cos(ph)) * 0.05 * ah : 0;
      var aN = [fN[0], fN[1] - 0.025 * ah - liftN], aF = [fF[0], fF[1] - 0.025 * ah - liftF], hip = [(aN[0] + aF[0]) / 2 - 0.05 * ah, Math.min(aN[1], aF[1]) - 0.4 * ah];
      var J = F.pose({x: hip[0], y: hip[1], h: ah, torso: 0.3, head: -0.15, armN: [0.5, 0.3], armF: [-0.2 + 0.2 * sw, 0.4]});
      var dir = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]);
      J.kN = F.ik(hip[0], hip[1], aN[0], aN[1], J.L.th, J.L.sn, 1, 0); J.aN = aN; J.tN = [aN[0] + Math.cos(dir) * J.L.ft, aN[1] + Math.sin(dir) * J.L.ft];
      J.kF = F.ik(hip[0], hip[1], aF[0], aF[1], J.L.th, J.L.sn, 1, 0); J.aF = aF; J.tF = [aF[0] + Math.cos(dir) * J.L.ft, aF[1] + Math.sin(dir) * J.L.ft];
      if (coF > 0.11) tentStove(ctx, q[0] + ah * 0.62, q[1] + 2, mob ? 0.9 : 1.1);
      D.shadow(ctx, q[0] + 2, q[1] + 1, ah * 0.2, ah * 0.035, 0.38);
      F.draw(ctx, J, {shirt: "#c4412f", pants: "#2c3546", sleeves: true, pack: "#3f5f7f", hair: "#5a3a26", hat: "#2a5a8a", shoe: "#4a3a2c", over: function(cx, JJ){ var bt = slope(Math.min(8849, h.value + da * 1.6)); F.seg(cx, [JJ.wN[0] + 0.02 * ah, JJ.wN[1]], [bt[0], bt[1] - 1], 2, 2, "#5f6670", false); }});
      if (coF > 0.005 && coF <= 0.11){ var hd = J.head; for (var i2 = 0; i2 < 3; i2++){ var u2 = (T * 0.5 + i2 / 3) % 1; ctx.fillStyle = "rgba(120,120,130," + (0.4 * (1 - u2)) + ")"; ctx.beginPath(); ctx.arc(hd[0] + 10 + u2 * 8, hd[1] - 6 - u2 * 30, 2.5 + u2 * 6, 0, 6.2832); ctx.fill(); } }
      /* loupe : une alvéole pulmonaire et son capillaire */
      var lr = mob ? W * 0.24 : W * 0.185, lx = W - lr - (mob ? 10 : 18), ly = (mob ? 112 : 104) + lr;
      F.lab(ctx, "alvéole pulmonaire", lx, ly - lr - 12, {});
      var ch = F.at(J, 0.7, 0.02); F.lead(ctx, lx - lr * 0.97, ly + lr * 0.1, ch[0], ch[1]);
      loupe(ctx, lx, ly, lr, st);
      F.lab(ctx, "capillaire : globules rouges", lx, ly + lr + 14, {});
      var cx2 = lx - lr - 6, cy2 = ly + lr + 40, w1 = F.lab(ctx, "O₂ fixé", cx2 + 8, cy2, {a: "left", dot: "#4f86c0"}).w, w2 = F.lab(ctx, "CO", cx2 + 14 + w1, cy2, {a: "left", dot: "#3a3f47"}).w; F.lab(ctx, "libre", cx2 + 20 + w1 + w2, cy2, {a: "left", dot: "#e3b2aa"});
      /* courbe de saturation, avec le point du moment */
      var gw = mob ? 160 : 190, gh = mob ? 104 : 108, gx0 = W - gw - (mob ? 8 : 12), gy0 = cy2 + 16;
      D.card(ctx, gx0, gy0, gw, gh, {r: 10, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "hémoglobine chargée", gx0 + 10, gy0 + 13, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var pl = gx0 + 46, pr = gx0 + gw - 10, pt = gy0 + 26, pb = gy0 + gh - 20, XX = function(v){ return pl + v / 15 * (pr - pl); }, YY = function(v){ return pb - v * (pb - pt); };
      ctx.strokeStyle = "#d5dbe2"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      D.T(ctx, "100 %", pl - 4, pt, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "0 %", pl - 4, pb, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "0", pl, pb + 11, {s: 12, w: 700, c: "#5f6b7a"}); D.T(ctx, "15", pr, pb + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "O₂ (kPa)", (pl + pr) / 2, pb + 11, {s: 12, w: 700, c: "#5f6b7a"});
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 2.2; ctx.beginPath(); for (var k3 = 0; k3 <= 60; k3++){ var pv = k3 / 4, sv = Math.pow(pv, 2.7) / (Math.pow(st.p50, 2.7) + Math.pow(pv, 2.7)); if (k3) ctx.lineTo(XX(pv), YY(sv)); else ctx.moveTo(XX(pv), YY(sv)); } ctx.stroke();
      var pp = Math.max(0, Math.min(15, st.pao2)); D.ball(ctx, XX(pp), YY(st.s), 5, "#5b3fa8");
      /* aide : à droite du grimpeur, jamais sur la loupe ni sur la carte de la courbe */
      var glw = D.tw(ctx, "glisse l'alpiniste", 12, 800) + 16, glx = q[0] + ah * 0.45, gly = q[1] - ah * 0.55, lpx = lx - lr - 6, cardTop = gy0 - 4;
      var hitL = glx + glw > lpx && gly < ly + lr + 56, hitC = glx + glw > gx0 - 4 && gly > cardTop - 12 && gly < gy0 + gh + 12;
      if (hitL || hitC){ glx = Math.max(4, Math.min(gx0 - glw - 8, q[0] - glw / 2)); gly = q[1] - ah * 1.3; hitL = false; hitC = glx + glw > gx0 - 4 && gly > cardTop - 12; }
      if (!drag && (T < 6 || demo) && h.value < 3600 && !hitL && !hitC) F.lab(ctx, "glisse l'alpiniste", glx, gly, {a: "left", s: 12});
      /* cartouches : altitude, O₂ transporté */
      var cw = mob ? 150 : 172, chh = mob ? 76 : 58; D.card(ctx, 10, 10, cw, chh, {r: 10, fill: "rgba(255,255,255,.93)", stroke: false});
      D.T(ctx, "altitude · air " + S.fmt(st.patm, 0) + " kPa", 20, 24, {s: 12, w: 800, c: "#5f6b7a", a: "left"}); D.T(ctx, grp(h.value) + " m", 20, 48, {s: mob ? 20 : 22, w: 800, c: "#13233a", a: "left"});
      var rx = 10 + cw + 8, rw = W - rx - 10; D.card(ctx, rx, 10, rw, chh, {r: 10, fill: "rgba(255,255,255,.93)", stroke: false});
      D.T(ctx, mob ? "O₂ par litre de sang" : "O₂ transporté par litre de sang", rx + 10, 24, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, S.fmt(st.cont, 0) + " mL", rx + 10, 48, {s: mob ? 20 : 22, w: 800, c: st.cont < 150 ? "#a3281a" : "#1f5fa8", a: "left"});
      D.T(ctx, mob ? "places : O₂ " + S.fmt(oc * 100, 0) + " %" + (coF > 0 ? ", CO " + co.value + " %" : "") : "O₂ sur " + S.fmt(oc * 100, 0) + " %" + (coF > 0 ? " · CO " + co.value + " %" : "") + " des places", mob ? rx + 10 : rx + rw - 10, mob ? 68 : 48, {s: 12, w: 800, c: "#3d4b5e", a: mob ? "left" : "right"});
      ro.set(0, S.fmt(st.patm, 0) + " kPa"); ro.set(1, st.pao2 > 0 ? S.fmt(st.pao2, 1) + " kPa" : "≈ 0 kPa"); ro.set(2, S.fmt(oc * 100, 0) + " %"); ro.set(3, S.fmt(st.cont, 0) + " mL");
      var cov = co.value;
      nt.set(st.pao2 <= 0 || (st.s < .5 && ac.value < 50) ? "Sans acclimatation (montée brutale, comme lors d'une dépressurisation en avion), la pression de O₂ dans les alvéoles devient trop faible : hémoglobine chargée à " + S.fmt(st.s * 100, 0) + " % seulement, perte de connaissance en quelques minutes. Un alpiniste acclimaté (respiration beaucoup plus rapide) garde environ 55 à 65 % près du sommet de l'Everest (mesuré vers 8 400 m)." :
        cov >= 20 ? cov + " % de l'hémoglobine est occupée par le CO : intoxication grave (maux de tête, nausées, malaise, perte de connaissance possible). Il faut sortir à l'air libre et appeler les secours (15 ou 112). Le CO d'un chauffage ou d'un réchaud mal réglé est invisible et sans odeur." :
        st.s < .75 ? "Saturation inférieure à 75 % : hypoxie sévère. Les alpinistes de très haute altitude utilisent de l'oxygène en bouteille." :
        st.s < .9 ? "Saturation inférieure à 90 % : hypoxie, essoufflement, maux de tête (mal des montagnes). L'air inspiré contient toujours 21 % de O₂, mais il y a moins de molécules par litre : " + S.fmt(st.patm, 0) + " kPa au lieu de 101 kPa au niveau de la mer." :
        cov >= 5 ? "Même sans altitude, " + cov + " % de monoxyde de carbone sur l'hémoglobine réduisent d'autant le O₂ transporté : les places occupées par le CO ne peuvent plus fixer de O₂ (" + S.fmt(st.cont, 0) + " mL par litre de sang au lieu d'environ " + S.fmt(201 * st.s, 0) + " mL)." :
        "Saturation normale : l'hémoglobine est presque entièrement chargée en O₂ (" + S.fmt(st.s * 100, 0) + " %).", st.pao2 <= 0 || st.s < .9 || cov >= 20 ? "warn" : "ok");
    }
    k.draw(render);
    /* démo : montée jusqu'à 8 800 m, descente, puis un réchaud dans une tente au niveau de la mer */
    var L = k.loop(function(dt){ T += dt;
      if (demo){ dT += dt; var cyc = dT % 30, alt, cov;
        if (cyc < 11){ alt = 8800 * Math.min(1, cyc / 10); cov = 0; } else if (cyc < 18){ alt = 8800 * Math.max(0, 1 - (cyc - 11) / 6); cov = 0; } else { alt = 0; var u = (cyc - 18) / 12; cov = u < 0.7 ? 30 * Math.min(1, u / 0.5) : 30 * Math.max(0, 1 - (u - 0.7) / 0.3); }
        h.set(Math.round(alt / 100) * 100); co.set(Math.round(cov)); ac.set(Math.round(Math.max(0, Math.min(100, (alt - 1500) / 45)) / 10) * 10); }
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

/*B3D-ADD:b3-3d-coeur*/
SFA.sim({
  id:"b3-3d-coeur", ch:"c05", tag:"3D · cycle cardiaque",
  titre:"Un battement de cœur en 3D, synchronisé avec les pressions et le volume",
  resume:"Un cœur 3D qui bat et, dessous, le diagramme de Wiggers : valves, pression du ventricule gauche, volume et ECG au même instant.",
  but:"Lance le film (ralenti) ou avance phase par phase. Change la fréquence cardiaque : la diastole raccourcit, le ventricule se remplit moins, le débit finit par plafonner. Glisse sur le cœur pour le tourner.",
  aRetenir:"Un cycle cardiaque a 3 temps : systole des oreillettes (elles finissent de remplir les ventricules), systole des ventricules (valves auriculo-ventriculaires fermées, puis ouverture des valves de l'aorte et de l'artère pulmonaire : éjection), puis diastole (tout le cœur se relâche et se remplit). Les valves imposent un sens unique au sang. Débit cardiaque = fréquence × volume d'éjection systolique (≈ 5 L/min au repos). Modèle simplifié du cœur gauche.",
  piege:"Le sang rouge n'est pas « dans le cœur gauche parce qu'il est propre » : le cœur gauche reçoit le sang oxygéné des poumons, le cœur droit le sang pauvre en O₂ des organes. Et quand la fréquence monte beaucoup, c'est la diastole qui raccourcit le plus : le ventricule n'a plus le temps de se remplir, donc plus de fréquence ne veut plus dire plus de débit.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(340), w = k.canvas(250), cam = B.cam(0.35, 0.1, 8);
    var fc = k.slider("Fréquence cardiaque", 45, 190, 5, 75, "bpm");
    var spd = k.slider("Vitesse du film", 0.1, 1, 0.05, 0.35, "×");
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var ro = k.readouts(["Phase", "Volume d'éjection", "Débit cardiaque", "Systole / diastole"]);
    var nt = k.note("", "");
    cam.auto = false;
    var t = 0, playing = true, PH = ["Systole des oreillettes", "Contraction isovolumétrique", "Éjection", "Relaxation isovolumétrique", "Remplissage (diastole)"];
    var PCOL = ["#fde68a", "#fecaca", "#fca5a5", "#bfdbfe", "#dbeafe"];
    k.button("Lecture / pause", function(){ playing = !playing; }, true);
    k.button("Phase suivante", function(){ var m = model(); var s = m.st, i = 0; for (var q = 0; q < 5; q++) if (t >= s[q]) i = q; t = s[(i + 1) % 5] + 0.002; playing = false; });
    B.drag(c, cam, function(){ render(); });
    function model(){
      var T = 60 / fc.value, sc = Math.sqrt(T / 0.8), ta = Math.min(0.1 * sc, T * 0.14), ts = Math.min(0.3 * sc, T * 0.42);
      var te = ta + 0.12 * ts, tc = ta + 0.7 * ts, tE = ta + ts, Td = T - tE;
      var ESV = 55, g = function(x){ return 1 - Math.exp(-x / 0.14); };
      var EDVpre = ESV + (130 - 20 - ESV) * g(Td), EDV = EDVpre + 20 * Math.min(1, ta / 0.1), SV = EDV - ESV;
      var e0 = Math.exp(-(T - tc + te) / 0.6), P0 = 65 + 20.3 * e0 / (1 - e0), Pc = P0 + 20.3;
      return {T:T, ta:ta, ts:ts, te:te, tc:tc, tE:tE, Td:Td, ESV:ESV, EDVpre:EDVpre, EDV:EDV, SV:SV, P0:P0, Pc:Pc, st:[0, ta, te, tc, tE], g:g};
    }
    function at(m, x){      /* valeurs à l'instant x du cycle */
      var ph, V, Pv, Pao, a = 0;
      if (x < m.ta){ ph = 0; a = x / m.ta; V = m.EDVpre + (m.EDV - m.EDVpre) * (1 - Math.cos(Math.PI * a)) / 2; Pv = 6 + 4 * Math.sin(Math.PI * a); }
      else if (x < m.te){ ph = 1; V = m.EDV; var r = (x - m.ta) / (m.te - m.ta); Pv = 10 + (m.P0 - 10) * r * r; }
      else if (x < m.tc){ ph = 2; var u = (x - m.te) / (m.tc - m.te); V = m.EDV - m.SV * (1 - Math.cos(Math.PI * u)) / 2; Pv = m.P0 + 45 * Math.sin(Math.PI * u * 0.85); }
      else if (x < m.tE){ ph = 3; V = m.ESV; Pv = 8 + (m.Pc - 8) * Math.exp(-(x - m.tc) / 0.035); }
      else { ph = 4; var tau = x - m.tE; V = m.ESV + (m.EDVpre - m.ESV) * m.g(tau) / m.g(m.Td); Pv = 6 + 3 * (tau / m.Td); }
      if (ph === 2) Pao = Pv;
      else { var tauC = (x >= m.tc ? x - m.tc : x + m.T - m.tc); Pao = 65 + (m.Pc - 65) * Math.exp(-tauC / 0.6) + (ph === 3 && x - m.tc < 0.05 ? 3 * Math.sin(Math.PI * (x - m.tc) / 0.05) : 0); }
      return {ph:ph, V:V, Pv:Pv, Pao:Pao, a:a};
    }
    function ecg(m, x){
      function bump(c0, wd, h){ return h * Math.exp(-Math.pow((x - c0) / wd, 2)); }
      return bump(m.ta * 0.45, m.ta * 0.25, 0.15) + bump(m.ta - 0.005 > 0 ? m.ta + 0.012 : m.ta, 0.008, -0.12) + bump(m.ta + 0.03, 0.012, 1) + bump(m.ta + 0.046, 0.01, -0.22) + bump(m.ta + 0.7 * m.ts * 0.85, m.ts * 0.14, 0.3);
    }
    function render(){
      var m = model(), x = t % m.T, v = at(m, x), ph = v.ph;
      /* --- cœur 3D --- */
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 4.6, c.H / 5.6), 4);
      var RED = B.hex("#dc2626"), BLU = B.hex("#2563eb"), DRED = B.hex("#b91c1c"), DBLU = B.hex("#1d4ed8");
      var atr = 0.42 - 0.12 * (ph === 0 ? Math.sin(Math.PI * v.a) : 0) + (ph >= 1 && ph <= 3 ? 0.05 : 0);
      var vr = 0.34 + 0.46 * Math.cbrt(v.V / 125), vrR = 0.3 + 0.42 * Math.cbrt(v.V / 125);
      var LA = [0.95, 0.95, -0.15], RA = [-0.95, 0.95, 0.1], LV = [0.6, -0.65, -0.1], RV = [-0.65, -0.55, 0.3];
      /* vaisseaux */
      sc.tube([-1.0, 1.2, 0.1], [-1.2, 2.0, 0.1], 0.17, DBLU); sc.label([-1.25, 2.25, 0.1], "veine cave", "#1d4ed8", 10, 0, 0);
      sc.tube([1.0, 1.1, -0.2], [1.35, 1.7, -0.3], 0.15, DRED); sc.label([1.4, 1.95, -0.3], "veines pulm.", "#b91c1c", 10, 0, 0);
      sc.tube([0.3, 0.1, 0.45], [0.05, 1.5, 0.5], 0.2, RED); sc.tube([0.05, 1.5, 0.5], [-0.3, 2.0, 0.5], 0.2, RED); sc.tube([-0.3, 2.0, 0.5], [-0.65, 1.8, 0.5], 0.2, RED); sc.label([0.0, 2.25, 0.5], "aorte", "#b91c1c", 10, 0, 0);
      sc.tube([-0.3, 0.1, 0.6], [-0.25, 1.1, 0.8], 0.17, BLU); sc.tube([-0.25, 1.1, 0.8], [0.5, 1.5, 0.8], 0.17, BLU); sc.label([0.55, 1.75, 0.8], "art. pulm.", "#1d4ed8", 10, 0, 0);
      /* cavités */
      sc.sphere(RA, atr, BLU, 0.92); sc.sphere(LA, atr, RED, 0.92);
      sc.sphere(RV, vrR, DBLU, 0.95); sc.sphere(LV, vr, DRED, 0.95);
      sc.label(RA, "OD", "#fff", 11, 0, 0); sc.label(LA, "OG", "#fff", 11, 0, 0); sc.label([RV[0], RV[1], RV[2] - 0.4], "VD", "#fff", 11, 0, 0); sc.label([LV[0], LV[1], LV[2] - 0.5], "VG", "#fff", 12, 0, 0);
      /* valves : ouverte (vert) ou fermée (rouge) */
      var avOpen = (ph === 0 || ph === 4), aoOpen = ph === 2;
      function valve(p, open, nm){ sc.sphere(p, 0.12, open ? B.hex("#16a34a") : B.hex("#f59e0b"), 1, "#fff"); }
      valve([0.85, 0.25, -0.2], avOpen); valve([-0.85, 0.25, 0.1], avOpen); valve([0.35, 0.15, -0.1], aoOpen); valve([-0.35, 0.15, 0.35], aoOpen);
      /* flux de sang */
      var q, n;
      if (ph === 2) for (q = 0; q < 5; q++){ n = ((t * 2 + q / 5) % 1); sc.sphere([0.4 - 0.1 * n, 0.2 + 2.0 * n, -0.15], 0.07, B.hex("#fecaca")); }
      if (avOpen) for (q = 0; q < 4; q++){ n = ((t * 2 + q / 4) % 1); sc.sphere([0.7 - 0.2 * n, 1.0 - 1.4 * n, -0.15], 0.07, B.hex("#fecaca")); sc.sphere([-0.7 + 0.15 * n, 1.0 - 1.4 * n, 0.15], 0.07, B.hex("#bfdbfe")); }
      sc.flush(); B.hint(c);
      var ctx = c.ctx; ctx.save(); ctx.font = "800 12px Mulish,system-ui,sans-serif"; ctx.fillStyle = "#0f1b2d"; ctx.fillText(PH[ph], 10, 18);
      ctx.font = "600 11px Mulish,system-ui,sans-serif"; ctx.fillStyle = "#16a34a"; ctx.fillText("● valve ouverte", 10, c.H - 44); ctx.fillStyle = "#f59e0b"; ctx.fillText("● valve fermée", 10, c.H - 28); ctx.restore();
      /* --- diagramme de Wiggers --- */
      w.clear(); var W = w.W, H = w.H, L = 44, R = W - 10, pw = R - L, c2 = w.ctx;
      var rows = [{y:8, h:34, n:"ECG"}, {y:50, h:110, n:"Pression (mmHg)"}, {y:168, h:70, n:"Volume VG (mL)"}];
      function X(tt){ return L + tt / m.T * pw; }
      var bounds = [[0, m.ta], [m.ta, m.te], [m.te, m.tc], [m.tc, m.tE], [m.tE, m.T]];
      bounds.forEach(function(b, i){ c2.fillStyle = PCOL[i]; c2.globalAlpha = 0.45; c2.fillRect(X(b[0]), 6, X(b[1]) - X(b[0]), 234); c2.globalAlpha = 1; });
      c2.font = "700 10px Mulish,system-ui,sans-serif"; c2.fillStyle = "#475569"; c2.textAlign = "left";
      rows.forEach(function(r){ c2.fillText(r.n, 4, r.y + 8); });
      c2.strokeStyle = "#94a3b8"; c2.lineWidth = 1; rows.forEach(function(r){ c2.strokeRect(L, r.y, pw, r.h); });
      function trace(r, f, lo, hi, col, lw){ c2.beginPath(); for (var i = 0; i <= 160; i++){ var tt = m.T * i / 160, val = f(tt), px = X(tt), py = r.y + r.h - (val - lo) / (hi - lo) * r.h; if (i) c2.lineTo(px, py); else c2.moveTo(px, py); } c2.strokeStyle = col; c2.lineWidth = lw || 2; c2.stroke(); }
      trace(rows[0], function(tt){ return ecg(m, tt); }, -0.4, 1.2, "#0f1b2d", 1.6);
      trace(rows[1], function(tt){ return at(m, tt).Pao; }, 0, 135, "#475569", 2);
      trace(rows[1], function(tt){ return at(m, tt).Pv; }, 0, 135, "#dc2626", 2.2);
      trace(rows[2], function(tt){ return at(m, tt).V; }, 40, 140, "#2563eb", 2.2);
      c2.font = "700 10px Mulish,system-ui,sans-serif"; c2.fillStyle = "#dc2626"; c2.fillText("VG", X(m.te) + 4, rows[1].y + 22); c2.fillStyle = "#475569"; c2.fillText("aorte", X(m.T) - 36, rows[1].y + rows[1].h - ((m.P0 + 8 - 0) / 135) * rows[1].h - 6);
      c2.fillStyle = "#64748b"; c2.fillText("0", L - 8, 248); c2.fillText(S.fmt(m.T, 2) + " s", R - 36, 248);
      c2.strokeStyle = "#0f1b2d"; c2.lineWidth = 1.5; c2.setLineDash([4, 3]); c2.beginPath(); c2.moveTo(X(x), 4); c2.lineTo(X(x), 240); c2.stroke(); c2.setLineDash([]);
      /* lecture */
      ro.set(0, PH[ph]); ro.set(1, S.fmt(m.SV, 0) + " mL"); ro.set(2, S.fmt(m.SV * fc.value / 1000, 1) + " L/min"); ro.set(3, S.fmt((m.ta + m.ts), 2) + " s / " + S.fmt(m.Td, 2) + " s");
      var msgs = ["Les oreillettes se contractent et finissent de remplir les ventricules (≈ 20 % du remplissage). Les valves auriculo-ventriculaires sont ouvertes, celles de l'aorte fermées.",
        "Les ventricules commencent à se contracter : toutes les valves sont fermées, la pression monte sans que le volume change (isovolumétrique).",
        "La pression du ventricule dépasse celle de l'aorte : la valve aortique s'ouvre et le sang est éjecté. Le volume chute de " + S.fmt(m.SV, 0) + " mL.",
        "La valve aortique se referme (le « dicrote » sur la pression de l'aorte) : le ventricule se relâche, toutes les valves fermées, pression qui s'effondre.",
        "Le cœur est relâché : les valves auriculo-ventriculaires s'ouvrent, le sang des oreillettes remplit passivement les ventricules."];
      var warn = fc.value > 150 ? " Fréquence très élevée : la diastole ne dure plus que " + S.fmt(m.Td, 2) + " s, le remplissage est incomplet et le volume d'éjection baisse." : "";
      nt.set(msgs[ph] + warn, warn ? "warn" : "");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ B.spin(cam, dt, 0.25); if (playing) t += dt * spd.value; render(); });
    Lp.play();
  }
});
/*B3D-ADD-END:b3-3d-coeur*/
