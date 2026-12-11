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
function actY(t){ return t<=35 ? Math.pow(2,(t-35)/10) : Math.max(0,1-Math.pow((t-35)/20,2)); }

/* ===== 1 · Bilan de la respiration ===== */
SFA.sim({
  id:"b3-c06-bilan", ch:"c06", tag:"Classique · tombe souvent",
  titre:"Le bilan de la respiration cellulaire",
  resume:"Glucose + dioxygène → dioxyde de carbone + eau + énergie. Choisis les quantités et lis les produits.",
  but:"Règle la masse de glucose et de dioxygène disponibles. Observe ce qui est consommé, produit, ce qui reste (réactif limitant) et comment l'énergie libérée se partage entre ATP et chaleur.",
  aRetenir:"Respiration cellulaire : glucose + dioxygène → dioxyde de carbone + eau + énergie. Les masses se conservent : 180 g de glucose + 192 g de O₂ donnent 264 g de CO₂ + 108 g d'eau. L'énergie libérée (environ 15,6 kJ par gramme de glucose) est en partie stockée sous forme d'ATP (environ un tiers), le reste est de la chaleur.",
  piege:"L'énergie n'est pas « une matière » qui s'ajoute dans le bilan des masses. Le glucose ne devient pas de l'énergie « stockée telle quelle » : l'énergie de ses liaisons est libérée par réaction avec O₂. Et sans O₂, le glucose n'est pas entièrement dégradé (fermentation). (Valeurs arrondies.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1.12});
    var gl = k.slider("Glucose disponible", 0, 180, 1, 90, "g");
    var ox = k.slider("Dioxygène disponible", 0, 250, 1, 96, "g");
    var ro = k.readouts(["Énergie libérée","dont ATP (≈ 32 %)","CO₂ produit","Eau produite","Réactif limitant"]);
    var nt = k.note("","");
    var MG = 180.16, MO = 6*31.998, MC = 6*44.01, MW = 6*18.015;
    function ball(g,x,y,r,col){ var gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r); gr.addColorStop(0,"#fff"); gr.addColorStop(.25,col); gr.addColorStop(1,col); g.beginPath(); g.arc(x,y,r,0,6.3); g.fillStyle=col; g.fill(); g.fillStyle="rgba(255,255,255,.4)"; g.beginPath(); g.arc(x-r*.3,y-r*.3,r*.35,0,6.3); g.fill(); g.strokeStyle="rgba(0,0,0,.25)"; g.lineWidth=.8; g.beginPath(); g.arc(x,y,r,0,6.3); g.stroke(); }
    var CC="#566170", OO="#d4443a", HH="#eef2f7";
    function mol(g,type,x,y,u){ g.save(); g.strokeStyle="#7b8694"; g.lineWidth=u*.35;
      if (type==="O2"){ g.beginPath(); g.moveTo(x-u,y); g.lineTo(x+u,y); g.stroke(); ball(g,x-u,y,u*.95,OO); ball(g,x+u,y,u*.95,OO); }
      else if (type==="CO2"){ g.beginPath(); g.moveTo(x-u*1.6,y); g.lineTo(x+u*1.6,y); g.stroke(); ball(g,x-u*1.6,y,u*.9,OO); ball(g,x,y,u*1.1,CC); ball(g,x+u*1.6,y,u*.9,OO); }
      else if (type==="H2O"){ g.beginPath(); g.moveTo(x,y); g.lineTo(x-u*1.1,y+u*.9); g.moveTo(x,y); g.lineTo(x+u*1.1,y+u*.9); g.stroke(); ball(g,x,y,u*1.05,OO); ball(g,x-u*1.1,y+u*.9,u*.6,HH); ball(g,x+u*1.1,y+u*.9,u*.6,HH); }
      else { for (var i=0;i<6;i++){ var a=i*Math.PI/3, px=x+Math.cos(a)*u*1.5, py=y+Math.sin(a)*u*1.5, qx=x+Math.cos(a+Math.PI/3)*u*1.5, qy=y+Math.sin(a+Math.PI/3)*u*1.5; g.beginPath(); g.moveTo(px,py); g.lineTo(qx,qy); g.stroke(); }
        for (i=0;i<6;i++){ a=i*Math.PI/3; ball(g,x+Math.cos(a)*u*1.5,y+Math.sin(a)*u*1.5,u*(i%2?.7:.8),i%2?OO:CC); } ball(g,x,y,u*.6,OO); }
      g.restore(); }
    k.draw(function(){
      c.clear(); var g=c.ctx, W=c.W, H=c.H;
      var xi = Math.min(gl.value/MG, ox.value/MO), used_g = xi*MG, used_o = xi*MO, co2 = xi*MC, h2o = xi*MW, left_g = gl.value-used_g, left_o = ox.value-used_o;
      var E = xi*2803, atp = E*.32;
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#f7f9fc"); bgc.addColorStop(1,"#edf1f7"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      /* béchers */
      var bw=Math.min(W*.3,112), bh=H*.42, y0=H*.08, x1=W*.1, x2=W-W*.1-bw, tot=Math.max(300,gl.value+ox.value,left_g+left_o+co2+h2o), sc=(bh-8)/tot;
      D.text(c,"Avant",x1+bw/2,y0-9,{size:12.5}); D.text(c,"Après",x2+bw/2,y0-9,{size:12.5});
      function beaker(x,items){ g.save(); g.fillStyle="rgba(255,255,255,.8)"; D.rrect(c,x,y0,bw,bh,10); g.fill(); g.clip(); var y=y0+bh-4; items.forEach(function(it){ var h=it[0]*sc; if (h>.5){ y-=h; g.fillStyle=it[1]; g.fillRect(x+2,y,bw-4,h); g.fillStyle="rgba(255,255,255,.35)"; g.fillRect(x+4,y,5,h); if (h>15) D.text(c,it[2]+" "+S.fmt(it[0],0)+" g",x+bw/2+3,y+h/2,{size:11.5,color:P.ink}); } }); g.restore(); D.rrect(c,x,y0,bw,bh,10); g.strokeStyle="#9fb0c4"; g.lineWidth=2.2; g.stroke(); }
      beaker(x1,[[gl.value,"#f6d77f","glucose"],[ox.value,"#b5d1f2","O₂"]]);
      beaker(x2,[[left_g,"#f6d77f","glucose"],[left_o,"#b5d1f2","O₂"],[co2,"#cdd3da","CO₂"],[h2o,"#7cc3e8","H₂O"]]);
      var my=y0+bh/2; D.arrow(c,x1+bw+10,my,x2-10,my,P.ink,3); D.label(c,"+ énergie",W/2,my-16,{size:12,color:P.amber});
      D.text(c,"masse : "+S.fmt(gl.value+ox.value,0)+" g → "+S.fmt(left_g+left_o+co2+h2o,0)+" g",W/2,y0+bh+16,{size:11.5,color:P.grey});
      /* équation moléculaire */
      var ey=H*.66, u=Math.max(4.4,W/64);
      D.panel(c,6,ey-34,W-12,68,{shadow:false});
      var xs=W*.035; mol(g,"glu",xs+u*2,ey,u); D.text(c,"+",xs+u*5.2,ey,{size:15});
      var qx=xs+u*7.4; for (var i=0;i<3;i++){ mol(g,"O2",qx+i*u*3.6,ey-u*1.8,u*.8); mol(g,"O2",qx+i*u*3.6,ey+u*1.8,u*.8); }
      var ax=qx+u*11.4; D.arrow(c,ax,ey,ax+u*3.6,ey,P.ink,2.5);
      var rx=ax+u*6.6; for (i=0;i<3;i++){ mol(g,"CO2",rx+i*u*5.6,ey-u*1.9,u*.62); mol(g,"CO2",rx+i*u*5.6,ey+u*1.9,u*.62); }
      D.text(c,"+",rx+u*16.2,ey,{size:15});
      var wx=rx+u*18.4; for (i=0;i<3;i++){ mol(g,"H2O",wx+i*u*3.2,ey-u*1.9,u*.62); mol(g,"H2O",wx+i*u*3.2,ey+u*1.2,u*.62); }
      D.text(c,"1 glucose + 6 O₂  →  6 CO₂ + 6 H₂O",W/2,ey+45,{size:11.5,color:P.grey});
      /* énergie */
      var by=H*.87, bwid=W-24; D.text(c,"Énergie libérée : "+S.fmt(E,0)+" kJ",12,by-14,{size:12,align:"left"});
      D.rrect(c,12,by,bwid,16,8); g.fillStyle="#e3e8ef"; g.fill();
      var fw=Math.min(1,E/2803*(180.16/Math.max(gl.value,1)>1?1:1)); var scE=Math.max(2803, E); var wa=bwid*atp/scE, wh=bwid*(E-atp)/scE;
      g.save(); D.rrect(c,12,by,bwid,16,8); g.clip(); g.fillStyle=P.green; g.fillRect(12,by,wa,16); g.fillStyle=P.orange; g.fillRect(12+wa,by,wh,16); g.restore();
      D.label(c,"ATP "+S.fmt(atp,0)+" kJ",12,by+30,{size:11,color:P.green,align:"left"}); D.label(c,"chaleur "+S.fmt(E-atp,0)+" kJ",W-12,by+30,{size:11,color:"#b4560c",align:"right"});
      ro.set(0,S.fmt(E,0)+" kJ"); ro.set(1,S.fmt(atp,0)+" kJ"); ro.set(2,S.fmt(co2,0)+" g"); ro.set(3,S.fmt(h2o,0)+" g");
      var rg = gl.value/MG, rox = ox.value/MO, tie = Math.abs(rg-rox) <= .006*Math.max(rg,rox);
      var lim = xi===0 ? "—" : tie ? "aucun (juste)" : (rg<rox ? "glucose" : "dioxygène");
      ro.set(4,lim);
      nt.set(xi===0 ? "Il faut du glucose et du dioxygène pour que la respiration ait lieu." : tie ? "Proportions exactes : tout le glucose et tout le dioxygène sont consommés (180 g de glucose pour 192 g de O₂)." : ox.value/MO<gl.value/MG ? "Il manque du dioxygène : il reste "+S.fmt(left_g,0)+" g de glucose qui ne peut pas être entièrement dégradé par respiration (la cellule passerait à la fermentation)." : "Tout le glucose est consommé, il reste "+S.fmt(left_o,0)+" g de O₂ : le glucose est le réactif limitant.","ok");
    });
  }
});

/* ===== 2 · Levures ===== */
SFA.sim({
  id:"b3-c06-levures", ch:"c06", tag:"Expérience virtuelle",
  titre:"Levures dans un flacon : le ballon qui se gonfle",
  resume:"Sucre, température, temps : combien de CO₂ les levures produisent-elles dans un flacon fermé ?",
  but:"Règle la quantité de sucre et la température. Fais avancer le temps : le ballon se gonfle selon le CO₂ produit.",
  aRetenir:"Les levures libèrent de l'énergie en dégradant le sucre et rejettent du CO₂ qui gonfle le ballon. Sans dioxygène (flacon fermé), c'est une fermentation : glucose → alcool + CO₂ + peu d'énergie. La vitesse dépend de la température (optimum vers 35 °C), et la quantité totale de CO₂ dépend du sucre disponible.",
  piege:"Le ballon ne se gonfle pas plus vite à 60 °C : la chaleur tue les levures. Une température plus basse ralentit la production sans la supprimer. Et sans sucre, il n'y a presque pas de CO₂ : les levures n'ont plus de « carburant ». (Modèle simplifié ; CO₂ dissous négligé.)",
  build:function(k,S){
    var c1 = k.canvas(225), c2 = k.canvas(190);
    var su = k.slider("Sucre au départ", 0, 10, .5, 5, "g");
    var tp = k.slider("Température", 0, 70, 1, 35, "°C");
    var tm = k.slider("Temps écoulé", 0, 120, 5, 60, "min");
    var ro = k.readouts(["CO₂ produit","Sucre restant","Vitesse de production","Levures"]);
    var nt = k.note("","");
    function run(){
      var v = .25*actY(tp.value), s = su.value, out = [], dt = .1, co = 0, Vm = 22.41*(tp.value+273.15)/273.15;
      for (var i=0;i<=1200;i++){
        var r = v*s/(1+s);
        if (i%10===0) out.push([i*dt,co,s,r]);
        var d = Math.min(s,r*dt); s -= d; co += d/180.16*2*Vm*1000;
      }
      return out;
    }
    k.draw(function(){
      var out = run(), cur = out[Math.min(120,Math.round(tm.value))], vmax = su.value/180.16*2*22.41*(tp.value+273.15)/273.15*1000;
      c2.clear(); var ax = D.axes(c2,{x0:0,x1:120,y0:0,y1:Math.max(100,Math.ceil(vmax/100)*100*1.0),xl:"temps (min)",yl:"CO₂ (mL)",stepX:20,l:56});
      D.fn(c2,ax,function(x){ var j = Math.min(119,Math.floor(x)), f = x-j; return out[j][1]+(out[j+1][1]-out[j][1])*f; },P.green,3);
      D.dot(c2,ax.X(tm.value),ax.Y(cur[1]),6,P.violet);
      /* flacon + ballon */
      c1.clear(); var cx = c1.W/2, g = c1.ctx, r = 10 + 38*Math.sqrt(Math.min(1,cur[1]/2900));
      rect(c1,cx-45,128,90,78,"rgba(244,210,122,.6)",P.ink,2.5,10); rect(c1,cx-14,98,28,36,"rgba(255,255,255,.6)",P.ink,2.5);
      for (var j=0;j<14;j++){ var rr = rng(j+3); circ(c1,cx-38+rr()*76,146+rr()*52,2+rr()*2,"#b5651d"); }
      g.save(); g.fillStyle = "rgba(240,140,130,.8)"; g.strokeStyle = "#b8473c"; g.lineWidth = 2; g.beginPath(); g.ellipse(cx,98-r*.9,r*.8,r,0,0,6.2832); g.fill(); g.stroke(); g.restore();
      T(c1,"flacon : eau + sucre + levures",c1.W/2,216,{size:12,color:P.grey});
      ro.set(0,S.fmt(cur[1],0)+" mL"); ro.set(1,S.fmt(cur[2],1)+" g"); ro.set(2,S.fmt(cur[3]/180.16*2*(22.41*(tp.value+273.15)/273.15)*1000,0)+" mL/min");
      ro.set(3, tp.value>=55 ? "mortes" : tp.value<8 ? "très lentes" : "actives");
      nt.set(tp.value>=55 ? "À 55 °C et plus, les levures sont tuées : aucune production de CO₂." : su.value===0 ? "Sans sucre, pas de CO₂ : rien à fermenter." : cur[2]<.05 && tm.value>0 ? "Le sucre est épuisé : le ballon cesse de grossir (la quantité de CO₂ dépend du sucre de départ)." : tp.value<10 ? "Au froid, les levures travaillent très lentement." : "Le ballon se gonfle d'autant plus vite que la température est proche de 35 °C.","ok");
    });
  }
});

/* ===== 3 · Effort et énergie ===== */
SFA.sim({
  id:"b3-c06-effort-energie", ch:"c06", tag:"Chiffré · utile",
  titre:"Combien d'énergie, de O₂ et de glucose pour une activité ?",
  resume:"Du sommeil à la course : dépense d'énergie, dioxygène consommé et équivalent en glucose.",
  but:"Une démonstration passe d'une activité à l'autre : regarde le cœur, les poumons et les muscles de la jambe travailler, le dioxygène (points bleus) et le glucose (points orangés) aller vers les muscles, et les compteurs se remplir pendant la durée choisie (temps accéléré). Touche une activité dans la bande du bas, ou un organe pour savoir ce qu'il fait ; règle ta masse et la durée.",
  aRetenir:"Plus l'activité est intense, plus les cellules musculaires réalisent de respiration cellulaire : elles consomment plus de glucose et de dioxygène et rejettent plus de CO₂ et de chaleur. Pour les approvisionner, le cœur bat plus vite et la respiration s'accélère. Même au repos (ou en dormant), les cellules respirent en continu.",
  piege:"Le corps utilise un mélange de glucose et de lipides : l'équivalent en glucose est un repère, pas ce qui est « brûlé » exactement. Et la plus grande part de l'énergie finit en chaleur : environ les trois quarts pendant un effort, la quasi-totalité au repos (aucun travail mécanique). (Valeurs moyennes à partir des MET : 1 MET ≈ 1 kcal par kg et par heure, soit 3,5 mL de O₂ par kg et par minute ; fréquences du cœur et de la respiration indicatives.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.45, 610 / Math.max(300, window.innerWidth - 56)) : 1.02});
    var ACT = [["0.95","Dormir","Dormir (0,95 MET)","dormir"],["1.3","Devoir","Assis, faire un devoir (1,3 MET)","devoir assis"],["3.5","Marche","Marche à 5 km/h (3,5 MET)","marche"],["4","Vélo","Vélo tranquille (4 MET)","vélo tranquille"],["8.3","Jogging","Jogging à 8 km/h (8,3 MET)","jogging"],["9.8","Course","Course à 10 km/h (9,8 MET)","course"]];
    var demo = 2, tA = 0, chrono = 0, T = 0, tip = null, hits = [], tabs = [], fade = 1, prevAct = null;
    function stop(){ demo = -1; chrono = 0; }
    var ac = k.select("Activité", ACT.map(function(a){ return [a[0], a[2]]; }), "3.5", function(){ stop(); change(); });
    var kg = k.slider("Masse corporelle", 30, 90, 1, 55, "kg", stop);
    var mn = k.slider("Durée", 10, 120, 5, 60, "min", stop);
    k.button("▶ Démo : toutes les activités", function(){ demo = 0; ac.set(ACT[0][0]); change(); });
    var ro = k.readouts(["Énergie dépensée","O₂ consommé","Équivalent glucose","Dont chaleur"]);
    var nt = k.note("","");
    function change(){ chrono = 0; fade = 0; }
    function idx(){ for (var i = 0; i < ACT.length; i++) if (Math.abs(+ACT[i][0] - +ac.value) < 1e-6) return i; return 2; }
    var parts = [], rnd = Math.random;
    c.cv.style.touchAction = "manipulation";
    c.pointer(function(t, p){
      if (t === "move"){ var on = tabs.some(function(b){ return p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h; }) || hits.some(function(h){ return Math.hypot(p.x - h.x, p.y - h.y) < h.r; }); c.cv.style.cursor = on ? "pointer" : "default"; return; }
      if (t !== "down") return;
      for (var i = 0; i < tabs.length; i++){ var b = tabs[i]; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h){ stop(); ac.set(ACT[b.i][0]); change(); k.redraw(); return; } }
      var best = null, bd = 1e9; hits.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < h.r && d < bd){ bd = d; best = h; } });
      tip = best ? {x: best.x, y: best.y, txt: best.txt, at: T} : null;
    });
    /* ---------- décor ---------- */
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#eef2f5"); g.addColorStop(1, "#dde4ea"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      ctx.fillStyle = "rgba(255,255,255,.55)"; for (var x = 30; x < W; x += 120) ctx.fillRect(x, 0, 2, fy);
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#9aa3ad"); gf.addColorStop(1, "#c4cbd2"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(60,70,80,.12)"; ctx.lineWidth = 1; for (var y = fy + 10, s = 10; y < H; s *= 1.3, y += s){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = "#f4f6f8"; ctx.fillRect(0, fy - 6, W, 6); ctx.fillStyle = "rgba(40,50,60,.25)"; ctx.fillRect(0, fy, W, 2);
    }
    function treadmill(ctx, x0, x1, dy, h, v, t){
      D.shadow(ctx, (x0 + x1) / 2, dy + h * 0.07, (x1 - x0) * 0.62, h * 0.03, 0.35);
      var gb = ctx.createLinearGradient(0, dy - 4, 0, dy + h * 0.06); gb.addColorStop(0, "#5b636e"); gb.addColorStop(1, "#262b31");
      ctx.fillStyle = gb; D.rr(ctx, x0, dy - 3, x1 - x0, h * 0.06, 6); ctx.fill();
      ctx.fillStyle = "#1b1f24"; ctx.fillRect(x0 + 6, dy - 3, x1 - x0 - 12, 5);
      ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, dy - 3, x1 - x0 - 12, 5); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1;
      var off = (t * v * h * 0.9) % 14; for (var xx = x1 + 14 - off; xx > x0; xx -= 14){ ctx.beginPath(); ctx.moveTo(xx, dy - 3); ctx.lineTo(xx - 3, dy + 2); ctx.stroke(); } ctx.restore();
      /* montant et console */
      var mx = x1 - 6; F.seg(ctx, [mx, dy], [mx + h * 0.05, dy - h * 0.62], h * 0.035, h * 0.03, "#7d8792", false);
      F.seg(ctx, [mx - h * 0.02, dy - h * 0.5], [mx - h * 0.2, dy - h * 0.5], h * 0.025, h * 0.025, "#4a525c", false);
      var cx = mx + h * 0.05, cy = dy - h * 0.66; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.35);
      var gc = ctx.createLinearGradient(0, -h * 0.05, 0, h * 0.05); gc.addColorStop(0, "#56606b"); gc.addColorStop(1, "#2c3238"); ctx.fillStyle = gc; D.rr(ctx, -h * 0.09, -h * 0.045, h * 0.16, h * 0.09, 5); ctx.fill();
      ctx.fillStyle = "#0e2a22"; D.rr(ctx, -h * 0.075, -h * 0.03, h * 0.13, h * 0.055, 3); ctx.fill(); ctx.restore();
      return [cx, cy];
    }
    function bike(ctx, hip, h, th){
      var cxk = hip[0] + 0.12 * h, cyk = hip[1] + 0.43 * h, fy = cyk + 0.2 * h;
      D.shadow(ctx, hip[0] + 0.1 * h, fy + 2, 0.42 * h, 0.035 * h, 0.35);
      F.seg(ctx, [hip[0] - 0.3 * h, fy], [hip[0] + 0.45 * h, fy], 0.04 * h, 0.04 * h, "#3a4048", false);
      F.seg(ctx, [hip[0] - 0.02 * h, hip[1] + 0.03 * h], [cxk, cyk], 0.05 * h, 0.05 * h, "#c8ccd2", false);
      F.seg(ctx, [cxk, cyk], [hip[0] + 0.34 * h, fy], 0.05 * h, 0.05 * h, "#c8ccd2", false);
      F.seg(ctx, [cxk - 0.05 * h, cyk], [hip[0] - 0.2 * h, fy], 0.045 * h, 0.045 * h, "#aab0b8", false);
      F.seg(ctx, [cxk, cyk], [hip[0] + 0.36 * h, hip[1] - 0.12 * h], 0.045 * h, 0.04 * h, "#c8ccd2", false);
      F.seg(ctx, [hip[0] + 0.36 * h, hip[1] - 0.12 * h], [hip[0] + 0.33 * h, hip[1] - 0.2 * h], 0.03 * h, 0.03 * h, "#3a4048", false);
      /* volant d'inertie */
      var fx = hip[0] + 0.33 * h, fyy = cyk + 0.02 * h, r = 0.13 * h, gw = ctx.createRadialGradient(fx - r * 0.3, fyy - r * 0.3, r * 0.1, fx, fyy, r);
      gw.addColorStop(0, "#e9edf1"); gw.addColorStop(0.7, "#9aa3ad"); gw.addColorStop(1, "#5d6670"); ctx.fillStyle = gw; ctx.beginPath(); ctx.arc(fx, fyy, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(40,50,60,.35)"; ctx.lineWidth = 1.2; for (var i = 0; i < 5; i++){ var a = th * 2 + i * 1.2566; ctx.beginPath(); ctx.moveTo(fx, fyy); ctx.lineTo(fx + Math.cos(a) * r * 0.85, fyy + Math.sin(a) * r * 0.85); ctx.stroke(); }
      /* selle */
      ctx.fillStyle = "#24282e"; ctx.beginPath(); ctx.ellipse(hip[0] - 0.01 * h, hip[1] + 0.035 * h, 0.07 * h, 0.018 * h, 0, 0, 6.2832); ctx.fill();
      return {crank: [cxk, cyk], bar: [hip[0] + 0.33 * h, hip[1] - 0.2 * h]};
    }
    function bed(ctx, x0, x1, y, h){
      D.shadow(ctx, (x0 + x1) / 2, y + h * 0.2, (x1 - x0) * 0.58, h * 0.03, 0.35);
      var gw = ctx.createLinearGradient(0, y, 0, y + h * 0.18); gw.addColorStop(0, "#b48a62"); gw.addColorStop(1, "#7c5a3c"); ctx.fillStyle = gw; D.rr(ctx, x0, y + h * 0.04, x1 - x0, h * 0.14, 5); ctx.fill();
      ctx.fillStyle = "#8a6646"; ctx.fillRect(x0, y - h * 0.12, h * 0.04, h * 0.32);
      var gm = ctx.createLinearGradient(0, y - h * 0.03, 0, y + h * 0.05); gm.addColorStop(0, "#f6f7fa"); gm.addColorStop(1, "#cfd6df"); ctx.fillStyle = gm; D.rr(ctx, x0 + h * 0.04, y - h * 0.03, x1 - x0 - h * 0.05, h * 0.08, 8); ctx.fill();
      var gp = ctx.createRadialGradient(x0 + h * 0.13, y - h * 0.06, 2, x0 + h * 0.14, y - h * 0.04, h * 0.1); gp.addColorStop(0, "#ffffff"); gp.addColorStop(1, "#d5dbe4"); ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(x0 + h * 0.14, y - h * 0.045, h * 0.1, h * 0.035, 0, 0, 6.2832); ctx.fill();
    }
    function desk(ctx, x, y, h, fy){
      D.shadow(ctx, x + 0.15 * h, fy + 2, 0.3 * h, 0.03 * h, 0.3);
      var gt = ctx.createLinearGradient(0, y, 0, y + 0.03 * h); gt.addColorStop(0, "#c9a57a"); gt.addColorStop(1, "#94714c"); ctx.fillStyle = gt; ctx.fillRect(x - 0.08 * h, y, 0.42 * h, 0.03 * h);
      ctx.fillStyle = "#7d5f40"; ctx.fillRect(x + 0.28 * h, y + 0.03 * h, 0.025 * h, fy - y - 0.03 * h); ctx.fillRect(x - 0.06 * h, y + 0.03 * h, 0.02 * h, fy - y - 0.03 * h);
      ctx.fillStyle = "#fbfbf7"; ctx.save(); ctx.translate(x + 0.02 * h, y - 0.004 * h); ctx.fillRect(0, -0.006 * h, 0.16 * h, 0.008 * h); ctx.restore();
    }
    function chair(ctx, hip, h, fy){
      ctx.fillStyle = "#4f5964"; ctx.fillRect(hip[0] - 0.1 * h, hip[1] + 0.03 * h, 0.2 * h, 0.03 * h);
      F.seg(ctx, [hip[0] - 0.09 * h, hip[1] + 0.04 * h], [hip[0] - 0.13 * h, hip[1] - 0.3 * h], 0.03 * h, 0.03 * h, "#4f5964", false);
      ctx.fillStyle = "#3d454e"; ctx.fillRect(hip[0] - 0.08 * h, hip[1] + 0.06 * h, 0.02 * h, fy - hip[1] - 0.06 * h); ctx.fillRect(hip[0] + 0.07 * h, hip[1] + 0.06 * h, 0.02 * h, fy - hip[1] - 0.06 * h);
    }
    /* ---------- organes (planche médicale par-dessus le corps) ---------- */
    function organs(ctx, J, st){
      var h = J.h, br = 1 + 0.07 * Math.sin(st.bph), lu = F.at(J, 0.7, -0.005), he = F.at(J, 0.62, 0.035), ab = F.at(J, 0.28, 0.02);
      ctx.save(); ctx.globalAlpha = 0.9;
      /* trachée */
      ctx.strokeStyle = "rgba(200,120,120,.8)"; ctx.lineWidth = Math.max(1.5, h * 0.012); ctx.beginPath(); var tr = F.at(J, 1.08, 0.03); ctx.moveTo(tr[0], tr[1]); ctx.lineTo(lu[0] + h * 0.01, lu[1] - h * 0.04); ctx.stroke();
      [[-0.012, 0.75], [0.01, 1]].forEach(function(o){ var p = [lu[0] + o[0] * h, lu[1]], g = ctx.createRadialGradient(p[0] - h * 0.015, p[1] - h * 0.03, 1, p[0], p[1], h * 0.08);
        g.addColorStop(0, "rgba(255,205,205," + (0.9 * o[1]) + ")"); g.addColorStop(0.6, "rgba(232,140,145," + (0.85 * o[1]) + ")"); g.addColorStop(1, "rgba(180,80,90," + (0.8 * o[1]) + ")");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1], h * 0.048 * br, h * 0.088 * br, J.t, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,60,70,.55)"; ctx.lineWidth = 1; ctx.stroke(); });
      var hb = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(st.hph)), 6), gh = ctx.createRadialGradient(he[0] - h * 0.008, he[1] - h * 0.01, 1, he[0], he[1], h * 0.03 * hb);
      gh.addColorStop(0, "#f07a6e"); gh.addColorStop(0.6, "#c8352c"); gh.addColorStop(1, "#7c1a16"); ctx.fillStyle = gh;
      ctx.beginPath(); ctx.ellipse(he[0], he[1], h * 0.03 * hb, h * 0.037 * hb, J.t + 0.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,20,15,.5)"; ctx.lineWidth = 1; ctx.stroke();
      /* muscles de la cuisse et du mollet (jambe proche) */
      var m = st.mus, kn = J.kN, an = J.aN, hp = J.hip;
      function muscle(p, q, w){ var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
        var g = ctx.createRadialGradient(mx, my, 1, mx, my, L * 0.55); g.addColorStop(0, "rgba(235," + Math.round(120 - 60 * m) + ",70," + (0.35 + 0.55 * m) + ")"); g.addColorStop(1, "rgba(200,60,50,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(mx, my, L * 0.5, w, a, 0, 6.2832); ctx.fill(); }
      muscle([hp[0] + (kn[0] - hp[0]) * 0.1, hp[1] + (kn[1] - hp[1]) * 0.1], kn, h * 0.04); muscle(kn, [kn[0] + (an[0] - kn[0]) * 0.75, kn[1] + (an[1] - kn[1]) * 0.75], h * 0.026);
      ctx.restore();
      return {lu: lu, he: he, ab: ab, th: [(hp[0] + kn[0]) / 2, (hp[1] + kn[1]) / 2], mo: F.at(J, 1.16, 0.075)};
    }
    function flow(ctx, pts, u, col, r){
      var n = pts.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), q = f - i, a = pts[i], b = pts[i + 1];
      var x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; D.ball(ctx, x, y, r, col);
    }
    /* ---------- bocal de sucres et éprouvette de O₂ ---------- */
    function jar(ctx, x, y, w, h, n, nMax){
      D.shadow(ctx, x + w / 2, y + h + 3, w * 0.6, 5, 0.3);
      var cols = Math.max(4, Math.floor((w - 10) / 11)), cs = (w - 10) / cols, rows = Math.ceil(nMax / cols), ch = Math.min(cs, (h - 14) / Math.max(1, rows));
      for (var i = 0; i < n; i++){ var cx = x + 5 + (i % cols) * cs + (Math.floor(i / cols) % 2) * cs * 0.15, cy = y + h - 5 - (Math.floor(i / cols) + 1) * ch;
        var g = ctx.createLinearGradient(cx, cy, cx + cs, cy + ch); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d9dee6"); ctx.fillStyle = g; ctx.fillRect(cx + 0.5, cy + 0.5, cs - 1.5, ch - 1.5); ctx.strokeStyle = "rgba(120,130,145,.5)"; ctx.lineWidth = 0.8; ctx.strokeRect(cx + 0.5, cy + 0.5, cs - 1.5, ch - 1.5); }
      var gl = ctx.createLinearGradient(x, 0, x + w, 0); gl.addColorStop(0, "rgba(255,255,255,.55)"); gl.addColorStop(0.15, "rgba(255,255,255,.08)"); gl.addColorStop(0.85, "rgba(255,255,255,.05)"); gl.addColorStop(1, "rgba(255,255,255,.4)");
      D.rr(ctx, x, y, w, h, 10); ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#8a6a48"; D.rr(ctx, x - 3, y - 9, w + 6, 11, 4); ctx.fill();
    }
    function tube(ctx, x, y, w, h, frac, maxL){
      D.shadow(ctx, x + w / 2, y + h + 3, w * 0.7, 5, 0.3);
      var lv = y + h - 4 - (h - 8) * Math.min(1, frac), g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "rgba(90,150,215,.55)"); g.addColorStop(0.4, "rgba(150,195,240,.45)"); g.addColorStop(1, "rgba(60,120,190,.6)");
      ctx.save(); D.rr(ctx, x, y, w, h, w / 2.2); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(x, lv, w, y + h - lv); ctx.restore();
      var gl = ctx.createLinearGradient(x, 0, x + w, 0); gl.addColorStop(0, "rgba(255,255,255,.6)"); gl.addColorStop(0.2, "rgba(255,255,255,.1)"); gl.addColorStop(1, "rgba(255,255,255,.35)");
      D.rr(ctx, x, y, w, h, w / 2.2); ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
      var step = maxL > 300 ? 100 : maxL > 120 ? 50 : maxL > 50 ? 20 : 10;
      for (var v = step; v < maxL; v += step){ var yy = y + h - 4 - (h - 8) * v / maxL; ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w - 8, yy); ctx.lineTo(x + w, yy); ctx.stroke();
        }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i = idx(), A = ACT[i], met = +A[0], m = kg.value, dur = mn.value;
      var kJ = met * 4.184 * m * dur / 60, o2 = met * 3.5 * m * dur / 1000, glu = kJ / 15.6, vo2 = met * 3.5 * m / 1000;
      var fr = Math.min(1, chrono / 4.5), tmin = fr * dur, kJc = kJ * fr, o2c = o2 * fr, gluc = glu * fr;
      var hr = 60 + 11 * (met - 1), rr = 12 + 2.5 * (met - 1), hf = i <= 1 ? 1 : 0.75, bedTop = null;
      c.clear(); hits = []; tabs = [];
      var stripH = mob ? 108 : 110, fy = H - stripH - (mob ? 12 : 14), top = 8;
      room(ctx, W, H, fy);
      if (i <= 1){ var wx = mob ? W * 0.08 : W * 0.36, wy = mob ? 96 : 104, ww = mob ? W * 0.4 : W * 0.28, wh = Math.min(fy * 0.28, 110);
        var gs = ctx.createLinearGradient(0, wy, 0, wy + wh); if (i === 0){ gs.addColorStop(0, "#1b2a4a"); gs.addColorStop(1, "#3d5480"); } else { gs.addColorStop(0, "#9cc7ea"); gs.addColorStop(1, "#dcecf7"); }
        ctx.fillStyle = "#f7f8fa"; ctx.fillRect(wx - 6, wy - 6, ww + 12, wh + 12); ctx.fillStyle = gs; ctx.fillRect(wx, wy, ww, wh);
        if (i === 0){ D.ball(ctx, wx + ww * 0.72, wy + wh * 0.32, 9, "#f3ead0"); ctx.fillStyle = "rgba(255,255,255,.8)"; [[0.2, 0.3], [0.4, 0.6], [0.55, 0.2], [0.85, 0.75]].forEach(function(q){ ctx.fillRect(wx + ww * q[0], wy + wh * q[1], 1.6, 1.6); }); }
        ctx.fillStyle = "#f7f8fa"; ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh); ctx.fillRect(wx, wy + wh / 2 - 2, ww, 4); }
      /* grand compteur */
      var big = S.fmt(kJc, 0) + " kJ", cw = Math.max(D.tw(ctx, big, mob ? 26 : 30, 800) + 28, mob ? 196 : 230);
      D.card(ctx, 10, top + 6, cw, mob ? 64 : 70, {r: 12, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, "énergie dépensée", 22, top + 20, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, big, 22, top + (mob ? 44 : 47), {s: mob ? 26 : 30, w: 800, c: "#a3281a", a: "left"});
      D.T(ctx, "en " + S.fmt(tmin, 0) + " min · " + A[3], 22, top + (mob ? 63 : 68), {s: 12, w: 700, c: "#3d4b5e", a: "left"});
      /* chronomètre (temps accéléré) */
      var chx = 10 + cw + (mob ? 22 : 25) + 14, chy = top + (mob ? 38 : 41), chr = mob ? 22 : 25;
      D.shadow(ctx, chx, chy + chr + 4, chr, 4, 0.25);
      var gc = ctx.createRadialGradient(chx - chr * 0.3, chy - chr * 0.3, 2, chx, chy, chr); gc.addColorStop(0, "#ffffff"); gc.addColorStop(1, "#d3d9e1"); ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(chx, chy, chr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#7d8794"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#7d8794"; ctx.fillRect(chx - 3, chy - chr - 6, 6, 5);
      ctx.fillStyle = "rgba(163,40,26,.25)"; ctx.beginPath(); ctx.moveTo(chx, chy); ctx.arc(chx, chy, chr - 3, -1.5708, -1.5708 + 6.2832 * fr); ctx.closePath(); ctx.fill();
      D.cap(ctx, chx, chy, chx + Math.sin(fr * 6.2832) * (chr - 5), chy - Math.cos(fr * 6.2832) * (chr - 5), 2, "#a3281a");
      if (!mob || W > 380) D.T(ctx, "temps accéléré", chx, chy + chr + 13, {s: 12, w: 700, c: "#5f6b7a"});
      /* zone de la scène */
      var colX = mob ? W * 0.7 : W * 0.72, sceneR = colX - 6, ph = (fy - (mob ? 82 : 92)) / 1.1, cx0 = mob ? W * 0.36 : W * 0.37;
      var phase = T, J, st = {bph: T * rr / 60 * 6.2832, hph: T * hr / 60 * 3.1416, mus: Math.min(1, (met - 0.9) / 9)}, kind = i, h = ph, sp = 0, cons = null;
      ctx.save(); ctx.globalAlpha = Math.min(1, fade * 2.5);
      if (kind === 0){
        /* couché */
        h = mob ? Math.min(h * 1.25, (W - 16) / 1.12) : Math.min(h, (sceneR - 16) / 1.12); cx0 = 10 + h * 0.62; bedTop = fy - h * 0.46; var by = fy - h * 0.22; bed(ctx, cx0 - h * 0.62, cx0 + h * 0.48, by, h);
        J = F.pose({x: 0, y: 0, h: h * 0.92, torso: 0, head: 0, legN: [0.02, 0.02], legF: [0.05, 0.04], armN: [0.05, 0.1], armF: [0.08, 0.1], footN: 0.1, footF: 0.1});
        ctx.save(); ctx.translate(cx0 - h * 0.08, by - h * 0.065); ctx.rotate(-1.5708);
        F.draw(ctx, J, {shirt: "#7d93b5", pants: "#6f84a6", sleeves: true, over: function(cx, JJ){ cons = organs(cx, JJ, st); cons.M = cx.getTransform(); }}); ctx.restore();
        var gbl = ctx.createLinearGradient(0, by - h * 0.12, 0, by + h * 0.06); gbl.addColorStop(0, "rgba(176,196,222,.96)"); gbl.addColorStop(1, "rgba(110,135,172,.98)");
        var bx0 = cx0 - h * 0.02, bx1 = cx0 + h * 0.5; ctx.fillStyle = gbl; ctx.beginPath(); ctx.moveTo(bx0, by + h * 0.05); ctx.quadraticCurveTo(bx0 - h * 0.01, by - h * 0.1, bx0 + h * 0.06, by - h * 0.1); ctx.quadraticCurveTo((bx0 + bx1) / 2, by - h * 0.13, bx1 - h * 0.1, by - h * 0.2); ctx.quadraticCurveTo(bx1 + h * 0.03, by - h * 0.2, bx1 + h * 0.02, by + h * 0.06); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; for (var fq = 1; fq < 4; fq++){ ctx.beginPath(); ctx.moveTo(bx0 + fq * (bx1 - bx0) / 4, by - h * 0.11); ctx.quadraticCurveTo(bx0 + fq * (bx1 - bx0) / 4 + 6, by - h * 0.02, bx0 + fq * (bx1 - bx0) / 4 + 2, by + h * 0.05); ctx.stroke(); }
      } else if (kind === 1){
        var hip = [cx0 - h * 0.08, fy - h * 0.27]; chair(ctx, hip, h, fy); desk(ctx, hip[0] + h * 0.22, hip[1] - h * 0.05, h, fy);
        J = F.pose({x: hip[0], y: hip[1], h: h, torso: 0.18, head: 0.35, legN: [1.5708, 1.5708], legF: [1.5, 1.5], footN: 0, footF: 0});
        var desk_y = hip[1] - h * 0.05, wr = [hip[0] + h * 0.3, desk_y - h * 0.015 + Math.sin(T * 5) * 1.2], el = F.ik(J.sho[0], J.sho[1], wr[0], wr[1], J.L.ua, J.L.fa, -0.3, 1);
        J.eN = el; J.wN = wr; var wr2 = [hip[0] + h * 0.26, desk_y - h * 0.015]; J.eF = F.ik(J.sho[0], J.sho[1], wr2[0], wr2[1], J.L.ua, J.L.fa, -0.3, 1); J.wF = wr2;
        F.draw(ctx, J, {shirt: "#5c7fa8", pants: "#3a4558", sleeves: true, over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
      } else if (kind === 3){
        var hipB = [cx0 - h * 0.08, fy - h * 0.63], th = T * 6.2832 * 60 / 60, bk = bike(ctx, hipB, h, th), rk = 0.075 * h;
        J = F.pose({x: hipB[0], y: hipB[1], h: h, torso: 0.55, head: -0.35});
        [["N", th], ["F", th + Math.PI]].forEach(function(q){ var pd = [bk.crank[0] + Math.cos(q[1]) * rk, bk.crank[1] + Math.sin(q[1]) * rk], an = [pd[0] - 0.02 * h, pd[1] - 0.025 * h];
          J["k" + q[0]] = F.ik(hipB[0], hipB[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.2); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + J.L.ft * 0.97, an[1] + J.L.ft * 0.2]; });
        J.wN = [bk.bar[0] - 0.01 * h, bk.bar[1]]; J.eN = F.ik(J.sho[0], J.sho[1], J.wN[0], J.wN[1], J.L.ua, J.L.fa, -0.2, 1); J.wF = [bk.bar[0] - 0.03 * h, bk.bar[1] - 0.01 * h]; J.eF = F.ik(J.sho[0], J.sho[1], J.wF[0], J.wF[1], J.L.ua, J.L.fa, -0.2, 1);
        F.draw(ctx, J, {shirt: "#3f7d6a", shorts: "#2a3240", over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
        ctx.fillStyle = "#2a2f36"; ctx.beginPath(); ctx.arc(bk.crank[0], bk.crank[1], 0.03 * h, 0, 6.2832); ctx.fill();
      } else {
        var run = kind >= 4, v = kind === 2 ? 5 : kind === 4 ? 8 : 10, dyk = fy - h * 0.1, x0t = cx0 - h * (mob ? 0.4 : 0.45), x1t = Math.min(cx0 + h * (mob ? 0.36 : 0.42), colX - 10 - h * 0.15);
        var co = treadmill(ctx, x0t, x1t, dyk, h, v / 3.6 / 1.7, T);
        D.T(ctx, S.fmt(v, 1) + " km/h", co[0] - h * 0.01, co[1] + 1, {s: 11, w: 800, c: "#7ef0b8", mono: true});
        var cad = run ? (kind === 4 ? 1.35 : 1.45) : 0.9; phase = T * cad * 6.2832;
        var duty = run ? 0.38 : 0.62, Sx = run ? 0.26 * h : 0.15 * h, lift = run ? 0.15 * h : 0.05 * h, hy = dyk - 0.03 * h - (run ? 0.42 : 0.482) * h + (run ? -0.022 * h * Math.cos(2 * phase) : 0.01 * h * Math.cos(2 * phase));
        var hipT = [cx0 - 0.02 * h, hy], axOf = function(ps){ ps = ((ps % 6.2832) + 6.2832) % 6.2832; if (ps < 6.2832 * duty) return 1 - 2 * ps / (6.2832 * duty); var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)); return -1 + 2 * u2 * u2 * (3 - 2 * u2); };
        J = F.pose({x: hipT[0], y: hipT[1], h: h, torso: run ? 0.16 : 0.05, head: run ? -0.08 : 0, armN: [-(run ? 0.75 : 0.45) * axOf(phase), run ? 1.5 : 0.25], armF: [-(run ? 0.75 : 0.45) * axOf(phase + Math.PI), run ? 1.5 : 0.25]});
        [["N", phase], ["F", phase + Math.PI]].forEach(function(q){ var ps = ((q[1] % 6.2832) + 6.2832) % 6.2832, ax, ay, ft;
          if (ps < 6.2832 * duty){ var u = ps / (6.2832 * duty); ax = Sx * (1 - 2 * u); ay = dyk - 0.03 * h; ft = [J.L.ft, 0.004 * h]; }
          else { var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)), e = u2 * u2 * (3 - 2 * u2); ax = -Sx + 2 * Sx * e; ay = dyk - 0.03 * h - lift * Math.sin(Math.PI * u2); var fa = -0.5 * Math.sin(Math.PI * u2); ft = [J.L.ft * Math.cos(fa), -J.L.ft * Math.sin(fa)]; }
          var an = [hipT[0] + ax, ay]; J["k" + q[0]] = F.ik(hipT[0], hipT[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.3); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + ft[0], an[1] + ft[1]]; });
        D.shadow(ctx, hipT[0] + 0.02 * h, dyk - 1, 0.24 * h, 0.022 * h, 0.4);
        F.draw(ctx, J, {shirt: run ? "#b5523b" : "#4f6f9a", shorts: "#2a3240", over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
      }
      ctx.restore();
      /* flux : O₂ (bleu) bouche → poumons → cœur → muscles ; glucose (orangé) ventre → muscles */
      if (cons){
        var P = function(p){ if (!cons.M) return p; var mm = cons.M, dpr = window.devicePixelRatio || 1; return [(mm.a * p[0] + mm.c * p[1] + mm.e) / dpr, (mm.b * p[0] + mm.d * p[1] + mm.f) / dpr]; };
        var lu = P(cons.lu), he = P(cons.he), ab = P(cons.ab), thg = P(cons.th), mo = P(cons.mo);
        var nO = 4, spd = 0.12 + 0.05 * met, pr = Math.max(2.2, h * 0.008);
        for (var q = 0; q < nO; q++){ var u = ((T * spd + q / nO) % 1); flow(ctx, [lu, he, thg], u, "#4f86c0", pr); }
        var nG = 3; for (q = 0; q < nG; q++){ var u3 = ((T * spd * 0.8 + q / nG + 0.37) % 1); flow(ctx, [ab, [(ab[0] + thg[0]) / 2 + h * 0.03, (ab[1] + thg[1]) / 2], thg], u3, "#c9963c", pr); }
        /* chaleur : halo chaud sur le corps */
        var hc = F.at(J, 0.5, 0), hcp = P(hc); S.draw.glow(c, hcp[0], hcp[1], h * 0.55, "#ff7038", Math.min(0.34, 0.06 + 0.03 * met));
        hits.push({x: lu[0], y: lu[1], r: h * 0.08, txt: "poumons : " + S.fmt(rr, 0) + " respirations/min environ, pour faire entrer le O₂"});
        hits.push({x: he[0], y: he[1], r: h * 0.05, txt: "cœur : ≈ " + Math.round(hr / 5) * 5 + " battements/min, il pousse le sang vers les muscles"});
        hits.push({x: thg[0], y: thg[1], r: h * 0.09, txt: "ton corps consomme " + S.fmt(vo2, 2) + " L de O₂ par minute, surtout dans les muscles"});
        hits.push({x: ab[0], y: ab[1], r: h * 0.06, txt: "glucose apporté par le sang (réserves, repas)"});
        /* étiquettes sobres à gauche, lignes de rappel fines */
        var lx = mob ? 6 : 12, labs = [["poumons", lu, "#d07a86"], [mob ? "cœur" : "cœur ≈ " + Math.round(hr / 5) * 5 + " /min", he, "#c0392b"], ["muscles", thg, "#d9733a"]];
        if (kind !== 0){
          var ys = [lu[1] - h * 0.06, he[1] + h * 0.07, thg[1] + h * 0.02].map(function(y, j){ return Math.max(top + 110 + j * 30, y); });
          labs.forEach(function(L, j){ var tw2 = D.tw(ctx, L[0], 12, 800) + 29, ex = Math.min(L[1][0] - h * 0.06, lx + tw2 + 30);
            F.lead(ctx, lx + tw2, ys[j], L[1][0], L[1][1]);
            F.lab(ctx, L[0], lx, ys[j], {a: "left", dot: L[2]}); });
        }
      }
      /* colonne de droite : glucose et O₂ */
      var jw = mob ? Math.min(74, W - colX - 60) : Math.min(84, (W - colX) * 0.5), jx = colX + 4, jy = mob ? 128 : 122, jh = (bedTop !== null && mob ? bedTop : fy) - jy - 80;
      var nMax = Math.ceil(9.8 * 4.184 * kg.value * mn.value / 60 / 15.6 / 5), nC = Math.round(gluc / 5);
      D.T(ctx, "glucose", jx + jw / 2, jy - 26, {s: 12, w: 800, c: "#9a5a08"});
      jar(ctx, jx, jy, jw, jh, nC, Math.max(nMax, 10));
      D.T(ctx, S.fmt(gluc, 0) + " g", jx + jw / 2, jy + jh + 20, {s: 18, w: 800, c: "#9a5a08"});
      var tx = jx + jw + (mob ? 14 : 22), tw3 = mob ? 26 : 30, maxL = Math.max(20, 9.8 * 3.5 * kg.value * mn.value / 1000);
      var nS = Math.round(gluc / 5), ccx = (jx + tx + tw3) / 2; D.T(ctx, "≈ " + nS + (nS > 1 ? " morceaux" : " morceau"), ccx, jy + jh + 42, {s: mob ? 15 : 16, w: 800, c: "#9a5a08"}); D.T(ctx, "de sucre", ccx, jy + jh + 60, {s: 13, w: 800, c: "#9a5a08"});
      D.T(ctx, "O₂", tx + tw3 / 2, jy - 26, {s: 12, w: 800, c: "#1f5fa8"});
      tube(ctx, tx, jy - 6, tw3, jh + 6, o2c / maxL, maxL);
      D.T(ctx, S.fmt(o2c, o2c < 10 ? 1 : 0) + " L", tx + tw3 / 2, jy + jh + 20, {s: 18, w: 800, c: "#1f5fa8"});
      /* chaleur */
      if (cons){ var hp0 = P(J.head); F.lab(ctx, kind <= 1 ? "chaleur ≈ 100 %" : "chaleur ≈ 75 %", kind === 0 ? (mob ? 10 : hp0[0] + h * 0.3) : hp0[0] - h * 0.11, kind === 0 ? hp0[1] - h * (mob ? 0.17 : 0.2) : hp0[1] - h * 0.02, {a: kind === 0 ? "left" : "right", dot: "#e0662a"}); }
      /* bande du bas : énergie de chaque activité (on peut la toucher) */
      var sy = fy + 8, sx0 = 8, sw = W - 16; D.card(ctx, sx0, sy, sw, stripH, {r: 10, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, mob ? "énergie en " + dur + " min (kJ)" : "énergie en " + dur + " min (kJ) · touche une activité", sx0 + 10, sy + 13, {s: 13, w: 800, c: "#5f6b7a", a: "left"});
      var kMax = 9.8 * 4.184 * m * dur / 60, cw6 = (sw - 12) / 6;
      ACT.forEach(function(a, j){ var on = j === i, x = sx0 + 6 + j * cw6, kj = +a[0] * 4.184 * m * dur / 60, bh = Math.max(3, (stripH - 66) * kj / kMax), bb = sy + stripH - 36;
        if (on){ ctx.fillStyle = "rgba(19,35,58,.06)"; D.rr(ctx, x + 2, sy + 20, cw6 - 4, stripH - 22, 8); ctx.fill(); }
        var gb = ctx.createLinearGradient(x, 0, x + cw6, 0); gb.addColorStop(0, on ? "#c4503c" : "#c3cbd5"); gb.addColorStop(1, on ? "#8e2a1c" : "#9aa5b2"); ctx.fillStyle = gb; D.rr(ctx, x + cw6 * 0.3, bb - bh, cw6 * 0.4, bh, 3); ctx.fill();
        D.T(ctx, S.fmt(kj, 0), x + cw6 / 2, bb + 11, {s: 13, w: 800, c: on ? "#a3281a" : "#3d4b5e"});
        D.T(ctx, a[1], x + cw6 / 2, bb + 27, {s: 13, w: on ? 900 : 700, c: on ? "#13233a" : "#5f6b7a"});
        tabs.push({x: x, y: sy, w: cw6, h: stripH, i: j}); });
      /* info-bulle */
      if (tip && T - tip.at < 4){ var tw4 = Math.min(W - 12, D.tw(ctx, tip.txt, 12, 800) + 20), tx2 = D.cl(tip.x - tw4 / 2, 6, W - tw4 - 6), ty2 = Math.max(top + 80, tip.y - 40);
        D.card(ctx, tx2, ty2, tw4, 28, {r: 8, fill: "#13233a", stroke: false}); ctx.save(); ctx.beginPath(); ctx.rect(tx2, ty2, tw4, 28); ctx.clip(); D.T(ctx, tip.txt, tx2 + tw4 / 2, ty2 + 14.5, {s: 12, w: 800, c: "#fff"}); ctx.restore(); }
      else tip = null;
      ro.set(0, S.fmt(kJ, 0) + " kJ"); ro.set(1, S.fmt(o2, 1) + " L"); ro.set(2, S.fmt(glu, 0) + " g"); ro.set(3, S.fmt(kJ * hf, 0) + " kJ");
      nt.set(A[2].replace(/ \(.*/, "") + " pendant " + dur + " min pour " + m + " kg : " + S.fmt(kJ, 0) + " kJ, soit " + S.fmt(o2, 1) + " L de O₂ consommés par les cellules (" + S.fmt(vo2, 2) + " L par minute) et l'équivalent de " + S.fmt(glu, 0) + " g de glucose (≈ " + S.fmt(glu / 5, 0) + " morceaux de sucre de 5 g, ou " + S.fmt(kJ / 2250, 2) + " tablette de chocolat de 100 g). " + (i <= 1 ? "Au repos, il n'y a pas de travail mécanique : la quasi-totalité de cette énergie (≈ " + S.fmt(kJ, 0) + " kJ) devient de la chaleur." : "Environ les trois quarts (≈ " + S.fmt(kJ * 0.75, 0) + " kJ) deviennent de la chaleur, le reste fait bouger les muscles."), "ok");
    }
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; chrono += dt; fade = Math.min(1, fade + dt);
      if (demo >= 0 && chrono > 7){ demo = (demo + 1) % ACT.length; ac.set(ACT[demo][0]); change(); }
      render(); });
    ac.set(ACT[2][0]); L.play();
  }
});

/* ===== 4 · Dette d'oxygène ===== */
SFA.sim({
  id:"b3-c06-dette-oxygene", ch:"c06", tag:"Modèle chiffré",
  titre:"Sprint, dette d'oxygène et acide lactique",
  resume:"Un sprint demande plus de O₂ que ce que le corps peut livrer : le manque est comblé sans O₂ (lactate), puis remboursé.",
  but:"Un coureur équipé d'un masque d'analyse des gaz se repose, sprinte puis récupère (temps accéléré). L'écran de l'analyseur trace le besoin en O₂ (pointillés) et le O₂ réellement consommé ; la loupe montre ses cellules musculaires, où le lactate (points verts) s'accumule. Règle l'intensité et la durée du sprint ; glisse sur l'écran pour revenir à un instant précis.",
  aRetenir:"Quand l'effort dépasse ce que les poumons, le cœur et le sang peuvent apporter en O₂, les muscles produisent une partie de l'énergie sans O₂ (fermentation lactique) : le lactate s'accumule, ce qui s'accompagne d'une fatigue. Après l'effort, la consommation de O₂ reste élevée un moment (la « dette d'oxygène ») : le lactate est éliminé et les réserves sont reconstituées. C'est pourquoi on reste essoufflé après l'arrivée.",
  piege:"Le lactate n'est pas un « déchet qui reste » : il est repris par le foie, le cœur et les muscles. Et la dette d'oxygène n'est pas due à un manque pendant la récupération, mais à ce qui s'est passé pendant l'effort. (Modèle simplifié : consommation maximale de O₂ de 3,0 L/min, 0,3 L/min au repos ; ici la dette rembourse exactement le déficit, alors qu'en réalité l'O₂ consommé après l'effort dépasse un peu le déficit.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.04});
    var touched = false, auto = true, tSim = 0, T = 0, hold = 0, scrub = false, R = null, gx = null;
    function restart(){ R = run(); tSim = 0; hold = 0; auto = true; }
    var it = k.slider("Intensité du sprint (100 % = effort juste maximal en O₂)", 110, 250, 10, 200, "%", restart);
    var du = k.slider("Durée du sprint", 10, 120, 5, 40, "s", restart);
    k.button("▶ Rejouer la course", function(){ restart(); });
    var ro = k.readouts(["Déficit en O₂ (anaérobie)","Lactate maximal","Dette remboursée (O₂ en plus)","Retour du lactate sous 4 mmol/L"]);
    var nt = k.note("","");
    var REST = .3, VMAX = 3.0, T0 = 60;
    function run(){
      var dt = .5, out = [], v = REST, def = 0, lac = 1, t0 = T0, t1 = T0 + du.value, Dm = it.value/100*VMAX, tau = 30, tr = null, vEnd = 0, lEnd = 1, rep = 0, capped = false, kl = Math.LN2/20, i;
      for (i=0;i<=2400;i++){
        var t = i*dt, dem = (t>=t0 && t<t1) ? Dm : REST;
        if (t >= t0 && t < t1){
          v += (Math.min(Dm,VMAX)-v)*(1-Math.exp(-dt/tau)); def += Math.max(0,Dm-v)*dt/60;
          if (def > 5){ def = 5; capped = true; } lac = 1 + 3.5*def;
        } else if (t >= t1){
          if (tr === null){ vEnd = v; lEnd = lac; tr = Math.max(.5, def/Math.max(.05,vEnd-REST)); }
          v = REST + (vEnd-REST)*Math.exp(-(t-t1)/60/tr); rep += (v-REST)*dt/60;
          lac = 1 + (lEnd-1)*Math.exp(-kl*(t-t1)/60);
        }
        out.push([t/60,v,lac,dem]);
      }
      var back = lEnd>4 ? Math.log((lEnd-1)/3)/kl : 0;
      return {out:out, def:def, lmax:lEnd, rep:rep, back:back, capped:capped, t1:t1, tr:tr, Dm:Dm, vEnd:vEnd};
    }
    R = run();
    function tEnd(){ return Math.min(1200, Math.max(240, R.t1 + 180 * R.tr + 20)); }
    function f1(x){ return x.toFixed(1).replace(".", ","); }
    function f2(x){ return x.toFixed(2).replace(".", ","); }
    function at(t){ var i = Math.max(0, Math.min(R.out.length - 1, Math.round(t * 2))); return R.out[i]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return;
      var inG = p.x > gx.L - 10 && p.x < gx.R + 10 && p.y > gx.T - 10 && p.y < gx.B + 16;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; touched = true; }
      if ((t === "down" || t === "drag") && scrub){ tSim = Math.max(0, Math.min(gx.TM, (p.x - gx.L) / (gx.R - gx.L) * gx.TM)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    /* stade : piste en perspective, tribunes floues, défilement pendant le sprint */
    function stadium(ctx, W, H, y0, hy, off){
      var gs = ctx.createLinearGradient(0, y0, 0, hy); gs.addColorStop(0, "#bcd6ee"); gs.addColorStop(1, "#e6eef5"); ctx.fillStyle = gs; ctx.fillRect(0, y0, W, hy - y0);
      /* tribunes */
      var tb = hy - (hy - y0) * 0.55, gt = ctx.createLinearGradient(0, tb, 0, hy); gt.addColorStop(0, "#7d8796"); gt.addColorStop(1, "#5b6574"); ctx.fillStyle = gt; ctx.fillRect(0, tb, W, hy - tb);
      var cols = ["#c95a4a", "#e0b04a", "#4a7fc9", "#e8e8e8", "#5aa36e", "#a86ab8"];
      for (var r = 0; r < 5; r++){ var yy = tb + 6 + r * (hy - tb - 8) / 5; for (var x = -((off * 0.25) % 14) - 14; x < W + 14; x += 14){ var q = Math.abs(Math.floor((x + off * 0.25) / 14) * 7 + r * 3) % 6; ctx.fillStyle = cols[q]; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(x + (r % 2) * 7, yy, 3.2, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; } }
      ctx.fillStyle = "#e9ecef"; ctx.fillRect(0, hy - 6, W, 6);
      /* gazon puis piste */
      var py = hy + (H - hy) * 0.18, gg = ctx.createLinearGradient(0, hy, 0, py); gg.addColorStop(0, "#6c9a55"); gg.addColorStop(1, "#5d8c48"); ctx.fillStyle = gg; ctx.fillRect(0, hy, W, py - hy);
      var gp = ctx.createLinearGradient(0, py, 0, H); gp.addColorStop(0, "#b4523c"); gp.addColorStop(1, "#cf6a4e"); ctx.fillStyle = gp; ctx.fillRect(0, py, W, H - py);
      ctx.strokeStyle = "rgba(255,255,255,.85)"; for (var l = 0; l < 5; l++){ var ly = py + (H - py) * (Math.pow((l + 0.15) / 4.4, 1.25)); ctx.lineWidth = 1 + l * 0.5; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke(); }
      /* repères au sol qui défilent */
      ctx.fillStyle = "rgba(255,255,255,.7)"; for (var m = -((off) % 160); m < W + 40; m += 160){ ctx.save(); ctx.translate(m, py + (H - py) * 0.52); ctx.transform(1, 0, -0.6, 1, 0, 0); ctx.fillRect(0, 0, 4, (H - py) * 0.2); ctx.restore(); }
      return py;
    }
    function loupe(ctx, x, y, r, st, tm){
      D.shadow(ctx, x + 4, y + r + 6, r * 0.8, 6, 0.25);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, "#e9a3a0"); g.addColorStop(1, "#c96e6c"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      /* deux fibres musculaires striées et un capillaire entre elles */
      var fh = r * 0.62;
      [[y - r * 0.52], [y + r * 0.52]].forEach(function(q){ var fy = q[0], gf = ctx.createLinearGradient(0, fy - fh / 2, 0, fy + fh / 2); gf.addColorStop(0, "#f2b8b3"); gf.addColorStop(0.5, "#dc8580"); gf.addColorStop(1, "#b55a58");
        ctx.fillStyle = gf; D.rr(ctx, x - r - 10, fy - fh / 2, 2 * r + 20, fh, fh / 2); ctx.fill();
        ctx.strokeStyle = "rgba(120,40,45,.22)"; ctx.lineWidth = 1.4; for (var sx = x - r; sx < x + r; sx += 7){ ctx.beginPath(); ctx.moveTo(sx, fy - fh / 2 + 3); ctx.lineTo(sx + 1, fy + fh / 2 - 3); ctx.stroke(); }
        for (var mi = 0; mi < 3; mi++){ var mx = x - r * 0.6 + mi * r * 0.6, my = fy + (mi % 2 ? 4 : -5); ctx.fillStyle = "#a8484a"; ctx.beginPath(); ctx.ellipse(mx, my, 8, 4, 0.2, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,220,210,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(mx - 5, my); ctx.quadraticCurveTo(mx, my - 3, mx + 5, my); ctx.stroke(); } });
      var gc = ctx.createLinearGradient(0, y - 9, 0, y + 9); gc.addColorStop(0, "#d24a3e"); gc.addColorStop(0.5, "#e86a5c"); gc.addColorStop(1, "#a8302a"); ctx.fillStyle = gc; ctx.fillRect(x - r, y - 8, 2 * r, 16);
      for (var b = 0; b < 6; b++){ var bx = x - r + ((tm * (20 + 60 * st.v / 3) + b * 2 * r / 6) % (2 * r)); ctx.fillStyle = "#b8231c"; ctx.beginPath(); ctx.ellipse(bx, y, 5, 3.4, 0, 0, 6.2832); ctx.fill(); }
      /* O₂ qui entre dans les fibres */
      var nO = Math.round(2 + 2 * st.v / 3);
      for (var o = 0; o < nO; o++){ var u = (tm * 0.7 + o / nO) % 1, side = o % 2 ? 1 : -1, ox = x - r * 0.8 + ((o * 37) % 100) / 100 * r * 1.6; D.ball(ctx, ox, y + side * (6 + u * r * 0.45), 2.6, "#4f86c0", 1 - u * 0.6); }
      /* lactate */
      var nL = Math.min(30, Math.round((st.lac - 1) * 2)), rnd = 0;
      for (var l = 0; l < nL; l++){ rnd = (l * 9301 + 49297) % 233280 / 233280; var rnd2 = (l * 4271 + 1237) % 1000 / 1000, side2 = l % 2 ? 1 : -1;
        var lx = x - r * 0.9 + rnd * r * 1.8 + Math.sin(tm * 2 + l) * 2, ly = y + side2 * (r * 0.32 + rnd2 * r * 0.42) + Math.cos(tm * 2.3 + l) * 2;
        D.ball(ctx, lx, ly, 3, "#7f9e4a"); }
      ctx.restore();
      ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r - 3, 3.6, 4.6); ctx.stroke();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, TM = tEnd() / 60, tm = tSim / 60, cur = at(tSim), v = cur[1], lac = cur[2], dem = cur[3];
      var ph = tSim < T0 ? 0 : tSim < R.t1 ? 1 : 2;
      c.clear();
      /* ---------- écran de l'analyseur (en haut) ---------- */
      var sx = 8, sy = 8, sw = W - 16, sh = mob ? 150 : 140;
      D.card(ctx, sx, sy, sw, sh, {r: 12, fill: "#1d2633", stroke: false, sa: 0.3});
      var L = sx + 34, Rr = sx + sw - 14, Tt = sy + 30, Bb = sy + sh - 24, ymax = Math.max(4, Math.ceil(R.Dm + 0.5));
      gx = {L: L, R: Rr, T: Tt, B: Bb, TM: tEnd()};
      var X = function(m){ return L + m / TM * (Rr - L); }, Y = function(q){ return Bb - q / ymax * (Bb - Tt); };
      D.T(ctx, mob ? "Analyseur de gaz · O₂ (L/min)" : "Analyseur de gaz · O₂ consommé (L/min)", sx + 12, sy + 14, {s: 12, w: 800, c: "#cfe0f0", a: "left"});
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; for (var gy = 0; gy <= ymax; gy++){ ctx.beginPath(); ctx.moveTo(L, Y(gy)); ctx.lineTo(Rr, Y(gy)); ctx.stroke(); if (gy % (ymax > 5 ? 3 : 2) === 0) D.T(ctx, String(gy), L - 6, Y(gy), {s: 12, w: 700, c: "#8ea3b8", a: "right"}); }
      var stepM = TM > 12 ? 4 : TM > 6 ? 2 : 1; for (var gm = 0; gm <= TM + 1e-6; gm += stepM){ if (X(gm) > Rr - 30) continue; D.T(ctx, String(gm), X(gm), Bb + 12, {s: 12, w: 700, c: "#8ea3b8"}); }
      D.T(ctx, "min", Rr, Bb + 12, {s: 12, w: 700, c: "#8ea3b8", a: "right"});
      ctx.save(); ctx.setLineDash([2, 4]); ctx.strokeStyle = "rgba(200,215,230,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(REST)); ctx.lineTo(Rr, Y(REST)); ctx.stroke(); ctx.restore();
      D.T(ctx, "repos", Rr - 4, Y(REST) - 8, {s: 12, w: 700, c: "#a9bccf", a: "right"});
      /* aires : déficit (orange) et dette (bleu) jusqu'à l'instant affiché */
      var o = R.out, j, nUp = Math.min(o.length - 1, Math.round(tSim * 2));
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tt - 4, Rr - L, Bb - Tt + 8); ctx.clip();
      ctx.fillStyle = "rgba(240,150,60,.38)"; ctx.beginPath(); var first = true;
      for (j = T0 * 2; j <= Math.min(nUp, Math.round(R.t1 * 2)); j++){ var p = o[j]; if (first){ ctx.moveTo(X(p[0]), Y(p[3])); first = false; } else ctx.lineTo(X(p[0]), Y(p[3])); }
      for (j = Math.min(nUp, Math.round(R.t1 * 2)); j >= T0 * 2; j--) ctx.lineTo(X(o[j][0]), Y(o[j][1]));
      if (!first) ctx.fill();
      if (nUp > T0 * 2){ ctx.fillStyle = "rgba(80,150,230,.28)"; ctx.beginPath(); ctx.moveTo(X(T0 / 60), Y(0)); for (j = T0 * 2; j <= Math.min(nUp, Math.round(R.t1 * 2)); j++) ctx.lineTo(X(o[j][0]), Y(o[j][1])); ctx.lineTo(X(o[Math.min(nUp, Math.round(R.t1 * 2))][0]), Y(0)); ctx.closePath(); ctx.fill(); }
      if (nUp > R.t1 * 2){ ctx.fillStyle = "rgba(80,150,230,.42)"; ctx.beginPath(); ctx.moveTo(X(R.t1 / 60), Y(REST)); for (j = Math.round(R.t1 * 2); j <= nUp; j++) ctx.lineTo(X(o[j][0]), Y(o[j][1])); ctx.lineTo(X(o[nUp][0]), Y(REST)); ctx.closePath(); ctx.fill(); }
      /* besoin (pointillés) et consommation */
      ctx.setLineDash([5, 4]); ctx.strokeStyle = "#f3c37a"; ctx.lineWidth = 1.8; ctx.beginPath(); for (j = 0; j <= nUp; j += 2){ var pd = o[j]; if (j) ctx.lineTo(X(pd[0]), Y(pd[3])); else ctx.moveTo(X(pd[0]), Y(pd[3])); } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#7fd0ff"; ctx.lineWidth = 2.6; ctx.beginPath(); for (j = 0; j <= nUp; j += 2){ var pc = o[j]; if (j) ctx.lineTo(X(pc[0]), Y(pc[1])); else ctx.moveTo(X(pc[0]), Y(pc[1])); } ctx.stroke();
      ctx.restore();
      var hx = X(tm); D.ball(ctx, hx, Y(v), 5, "#7fd0ff"); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, Tt - 4); ctx.lineTo(hx, Bb); ctx.stroke();
      /* valeurs dans les aires */
      var defNow = 0, repNow = 0; for (j = 1; j <= nUp; j++){ var pp = o[j]; if (pp[0] * 60 >= T0 && pp[0] * 60 < R.t1) defNow += Math.max(0, pp[3] - pp[1]) * 0.5 / 60; else if (pp[0] * 60 >= R.t1) repNow += (pp[1] - REST) * 0.5 / 60; }
      if (R.capped) defNow = Math.min(defNow, 5);
      function dl(txt, x, y, col, al){ var w = D.tw(ctx, txt, 13, 800) + 10, x0 = al === "right" ? x - w : al === "left" ? x : x - w / 2; x0 = Math.max(L + 2, Math.min(Rr - w, x0)); ctx.fillStyle = "rgba(29,38,51,.92)"; D.rr(ctx, x0, y - 10, w, 20, 5); ctx.fill(); D.T(ctx, txt, x0 + w / 2, y, {s: 13, w: 800, c: col}); }
      if (ph >= 1) dl("besoin " + f1(R.Dm) + " L/min", X(R.t1 / 60) + 8, Y(R.Dm), "#f3c37a", "left");
      if (ph >= 1) dl("déficit " + f1(defNow) + " L", X(T0 / 60) - 6, Y((R.Dm + 2.6) / 2), "#f6b66a", "right");
      if (ph === 2){ dl((mob ? "dette : " : "dette remboursée : ") + f1(repNow) + " L sur " + f1(R.def) + " L", Rr, Y(Math.min(ymax * 0.6, R.vEnd + 1.1)), "#9fd2ff", "right"); }
      /* ---------- stade ---------- */
      var y0 = sy + sh + 6, hy = y0 + (H - y0) * (mob ? 0.2 : 0.24);
      var off = 0; if (tSim > T0){ var ts = Math.min(tSim, R.t1) - T0; off = ts * 7.5 * 9; }
      var py = stadium(ctx, W, H, y0, hy, off);
      /* coureur */
      var gyr = H - (mob ? 22 : 14), h = (gyr - y0) * (mob ? 0.82 : 0.9), cx0 = mob ? W * 0.3 : W * 0.4, J, phase = T * 2.3 * 6.2832;
      var exc = Math.max(0, Math.min(1, (v - REST) / Math.max(0.1, R.vEnd - REST))), br = 0.25 + 1.6 * (v - REST) / 2.7;
      var st = {v: v, lac: lac};
      D.shadow(ctx, cx0, gyr, h * 0.22, h * 0.035, 0.35);
      if (ph === 1){
        var duty = 0.34, Sx = 0.22 * h, lift = 0.18 * h, hyy = gyr - 0.03 * h - 0.45 * h - 0.02 * h * Math.cos(2 * phase), hip = [cx0, hyy];
        var axOf = function(ps){ ps = ((ps % 6.2832) + 6.2832) % 6.2832; if (ps < 6.2832 * duty) return 0.8 - 1.8 * ps / (6.2832 * duty); var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)); return -1 + 1.8 * u2 * u2 * (3 - 2 * u2); };
        J = F.pose({x: hip[0], y: hip[1], h: h, torso: 0.22, head: -0.12, armN: [-0.9 * axOf(phase), 1.45], armF: [-0.9 * axOf(phase + Math.PI), 1.45]});
        [["N", phase], ["F", phase + Math.PI]].forEach(function(q){ var ps = ((q[1] % 6.2832) + 6.2832) % 6.2832, ax, ay, ft;
          if (ps < 6.2832 * duty){ var u = ps / (6.2832 * duty); ax = Sx * (0.8 - 1.8 * u); ay = gyr - 0.03 * h; ft = [J.L.ft, 0.004 * h]; }
          else { var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)), e = u2 * u2 * (3 - 2 * u2); ax = -Sx + 1.8 * Sx * e; ay = gyr - 0.03 * h - lift * Math.sin(Math.PI * u2); var fa = -0.6 * Math.sin(Math.PI * u2); ft = [J.L.ft * Math.cos(fa), -J.L.ft * Math.sin(fa)]; }
          var an = [hip[0] + ax, ay]; J["k" + q[0]] = F.ik(hip[0], hip[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.3); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + ft[0], an[1] + ft[1]]; });
      } else if (ph === 2 && exc > 0.45){
        /* plié en deux, mains posées sur les genoux, souffle court */
        var bob = Math.sin(T * 6.2832 * br * 0.5) * 0.008 * h, hip2 = [cx0 - 0.09 * h, gyr - 0.03 * h - 0.43 * h + bob], aN2 = [cx0 + 0.04 * h, gyr - 0.03 * h], aF2 = [cx0 - 0.03 * h, gyr - 0.03 * h];
        J = F.pose({x: hip2[0], y: hip2[1], h: h, torso: 1.0 + Math.sin(T * 6.2832 * br * 0.5) * 0.025, head: -0.8});
        J.kN = F.ik(hip2[0], hip2[1], aN2[0], aN2[1], J.L.th, J.L.sn, 1, 0); J.aN = aN2; J.tN = [aN2[0] + J.L.ft, aN2[1] + 0.004 * h];
        J.kF = F.ik(hip2[0], hip2[1], aF2[0], aF2[1], J.L.th, J.L.sn, 1, 0); J.aF = aF2; J.tF = [aF2[0] + J.L.ft, aF2[1] + 0.004 * h];
        var onThigh = function(k){ var dx = k[0] - hip2[0], dy = k[1] - hip2[1], Lt = Math.hypot(dx, dy); return [hip2[0] + dx * 0.86 - dy / Lt * 0.05 * h, hip2[1] + dy * 0.86 + dx / Lt * 0.05 * h]; };
        J.wN = onThigh(J.kN); J.eN = F.ik(J.sho[0], J.sho[1], J.wN[0], J.wN[1], J.L.ua, J.L.fa, -1, 0);
        J.wF = onThigh(J.kF); J.eF = F.ik(J.sho[0], J.sho[1], J.wF[0], J.wF[1], J.L.ua, J.L.fa, -1, 0); J.bent = true;
      } else {
        var hip3 = [cx0, gyr - 0.03 * h - 0.492 * h];
        J = F.pose({x: hip3[0], y: hip3[1], h: h, torso: 0.02, head: 0, armN: [0.06, 0.25 + 0.05 * Math.sin(T * 3)], armF: [0.1, 0.3], footN: 0.02, footF: 0.02});
      }
      var bph = T * 6.2832 * br * 0.5;
      F.draw(ctx, J, {shirt: "#2f5d8a", shorts: "#1f2733", mask: true, pack: "#3c4654", farArmOff: J.bent ? 0 : 0.028, over: function(cx, JJ){
        var lu = F.at(JJ, 0.7, 0), s2 = 1 + 0.09 * Math.sin(bph) * Math.min(1, br), gl = cx.createRadialGradient(lu[0], lu[1] - h * 0.02, 1, lu[0], lu[1], h * 0.09);
        gl.addColorStop(0, "rgba(255,205,205,.85)"); gl.addColorStop(1, "rgba(200,90,100,.75)"); cx.fillStyle = gl; cx.beginPath(); cx.ellipse(lu[0], lu[1], h * 0.045 * s2, h * 0.082 * s2, JJ.t, 0, 6.2832); cx.fill();
        cx.strokeStyle = "rgba(150,60,70,.5)"; cx.lineWidth = 1; cx.stroke();
        var th = [(JJ.hip[0] + JJ.kN[0]) / 2, (JJ.hip[1] + JJ.kN[1]) / 2], a = Math.atan2(JJ.kN[1] - JJ.hip[1], JJ.kN[0] - JJ.hip[0]), m = Math.min(1, (lac - 1) / 10);
        var gm = cx.createRadialGradient(th[0], th[1], 1, th[0], th[1], h * 0.12); gm.addColorStop(0, "rgba(225,90,60," + (0.25 + 0.45 * m) + ")"); gm.addColorStop(1, "rgba(225,90,60,0)");
        cx.fillStyle = gm; cx.beginPath(); cx.ellipse(th[0], th[1], h * 0.12, h * 0.045, a, 0, 6.2832); cx.fill();
        st.th = th; st.head = JJ.head; }});
      /* buée de la respiration */
      var nb = 3, hd = st.head; for (var b = 0; b < nb; b++){ var u = ((bph / 6.2832 + b / nb) % 1); ctx.save(); ctx.globalAlpha = 0.35 * (1 - u) * Math.min(1, 0.3 + br); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(hd[0] + h * 0.09 + u * h * 0.12, hd[1] + h * 0.03 - u * h * 0.03, 3 + u * 8, 0, 6.2832); ctx.fill(); ctx.restore(); }
      /* loupe sur la cuisse */
      var lr = mob ? Math.min(66, W * 0.18) : Math.min(84, W * 0.16), lxp = W - lr - (mob ? 12 : 22), lyp = mob ? y0 + lr + 70 : y0 + lr + 70;
      ctx.strokeStyle = "rgba(29,42,58,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(st.th[0], st.th[1]); ctx.lineTo(lxp - lr * 0.95, lyp + lr * 0.3); ctx.stroke();
      loupe(ctx, lxp, lyp, lr, st, T);
      F.lab(ctx, "cellules musculaires", lxp, lyp + lr + 15, {});
      var lgx = lxp - lr; var w1 = F.lab(ctx, "lactate", lgx, lyp + lr + 43, {a: "left", dot: "#7f9e4a"}).w; F.lab(ctx, "O₂", lgx + w1 + 6, lyp + lr + 43, {a: "left", dot: "#4f86c0"});
      /* grands chiffres */
      var bx0 = mob ? 10 : W * 0.5, by0 = y0 + 12, bw0 = mob ? W * 0.5 : lxp - lr - W * 0.5 - 14;
      D.card(ctx, lxp - lr - 6, lyp - lr - 54, lr * 2 + 12, 44, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, "lactate", lxp - lr + 6, lyp - lr - 42, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, f1(lac) + " mmol/L", lxp - lr + 6, lyp - lr - 23, {s: mob ? 17 : 19, w: 800, c: "#55801a", a: "left"});
      var phTxt = ph === 0 ? "repos" : ph === 1 ? "sprint !" : "récupération", mm = Math.floor(tSim / 60), ss = Math.floor(tSim % 60);
      D.card(ctx, 10, y0 + 8, mob ? 150 : 172, 50, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, phTxt + " · " + mm + " min " + (ss < 10 ? "0" : "") + ss + " s", 20, y0 + 21, {s: 12, w: 800, c: ph === 1 ? "#a3281a" : "#5f6b7a", a: "left"});
      D.T(ctx, "O₂ : " + f2(v) + " L/min", 20, y0 + 43, {s: mob ? 17 : 19, w: 800, c: "#1f5fa8", a: "left"});
      if (!touched && !mob) D.T(ctx, "glisse sur l'écran pour choisir l'instant", Rr, sy + 14, {s: 12, w: 700, c: "#a9bccf", a: "right"});
      ro.set(0, S.fmt(R.def, 1) + " L"); ro.set(1, S.fmt(R.lmax, 1) + " mmol/L"); ro.set(2, S.fmt(R.rep, 1) + " L"); ro.set(3, R.back <= 0 ? "immédiat" : "≈ " + S.fmt(R.back, 0) + " min");
      nt.set((R.capped ? "Déficit maximal atteint (≈ 5 L) : épuisement. Aucun humain ne peut maintenir cette intensité aussi longtemps. " : "") + "Pendant le sprint, le besoin (" + S.fmt(R.Dm, 1) + " L/min) dépasse ce que le corps peut livrer (3,0 L/min au plus, atteint progressivement) : il manque " + S.fmt(R.def, 1) + " L de O₂, compensés par la fermentation lactique (lactate jusqu'à " + S.fmt(R.lmax, 1) + " mmol/L). Après l'arrivée, le coureur reste essoufflé : il consomme " + S.fmt(R.rep, 1) + " L de O₂ en plus du repos, c'est la dette d'oxygène. Le lactate redescend sous 4 mmol/L " + (R.back <= 0 ? "aussitôt." : "en ≈ " + S.fmt(R.back, 0) + " min."), R.capped ? "warn" : "ok");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (auto){ var rate = tSim < T0 ? 14 : tSim < R.t1 ? 5 : 36; if (tSim >= tEnd()){ hold += dt; if (hold > 2.5){ tSim = 0; hold = 0; } } else tSim = Math.min(tEnd(), tSim + dt * rate); }
      render(); });
    Lp.play();
  }
});
})();
