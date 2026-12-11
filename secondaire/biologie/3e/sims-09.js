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

/* ===== 1 · Cycle du carbone ===== */
SFA.sim({
  id:"b3-c09-cycle-carbone", ch:"c09", tag:"Modèle chiffré · tombe souvent",
  titre:"Le cycle du carbone : émissions, forêts et CO₂ de l'air",
  resume:"Combustion, déforestation, reforestation : comment évolue la quantité de CO₂ dans l'atmosphère d'ici 2125 ?",
  but:"Règle les émissions fossiles, la déforestation et la reforestation. Lis la teneur en CO₂ de l'air à l'année choisie et au bout de 100 ans.",
  aRetenir:"Le carbone circule entre l'atmosphère (CO₂), les êtres vivants (photosynthèse le fixe, respiration et décomposition le libèrent), le sol, l'océan et les roches. La combustion de pétrole, charbon et gaz libère du carbone stocké depuis des millions d'années. Les océans et les végétaux en absorbent environ la moitié ; le reste s'accumule dans l'air.",
  piege:"Les « puits » (forêts, océans) ne sont pas illimités : ici le modèle est linéaire et très simplifié, il ne prévoit pas leur saturation. Et stabiliser le CO₂ dans l'air demande de ramener les émissions au niveau de ce que les puits peuvent absorber, pas seulement de les « réduire un peu ». (Valeurs de départ proches de 2025 : 425 ppm ; 1 ppm ≈ 2,1 GtC.)",
  build:function(k,S){
    var c1 = k.canvas(170), c2 = k.canvas(230);
    var ef = k.slider("Émissions de combustibles fossiles", 0, 15, .5, 10, "GtC/an");
    var df = k.slider("Déforestation (carbone libéré)", 0, 3, .25, 1, "GtC/an");
    var rf = k.slider("Reforestation (carbone absorbé en plus)", 0, 3, .25, 0, "GtC/an");
    var an = k.slider("Année lue", 2025, 2125, 5, 2025, "");
    var ro = k.readouts(["CO₂ dans l'air l'année lue","CO₂ en 2100","Puits naturels l'année lue","Équilibre à long terme"]);
    var nt = k.note("","");
    var K = .0185, PPM = 2.12, C0 = 280;
    function run(){
      var C = 425, out = [C], e = ef.value+df.value-rf.value;
      for (var y=0;y<100;y++){ for (var s=0;s<10;s++){ var sink = K*Math.max(0,C-C0); C += .1*(e/PPM - sink); C = Math.max(C0,C); } out.push(C); }
      return out;
    }
    k.draw(function(){
      var o = run(), yr = an.value-2025, Cy = o[yr], e = ef.value+df.value-rf.value, sink = K*Math.max(0,Cy-C0)*PPM, eq = Math.max(C0, C0 + e/(PPM*K));
      c2.clear(); var ymax = Math.max(500,Math.ceil(Math.max.apply(null,o)/50)*50+25), ax = D.axes(c2,{x0:2025,x1:2125,y0:250,y1:ymax,xl:"année",yl:"CO₂ (ppm)",stepX:25,stepY:50,l:52});
      c2.ctx.save(); c2.ctx.setLineDash([5,4]); c2.ctx.strokeStyle = P.grey; c2.ctx.beginPath(); c2.ctx.moveTo(ax.L,ax.Y(280)); c2.ctx.lineTo(ax.R,ax.Y(280)); c2.ctx.stroke(); c2.ctx.restore();
      T(c2,"avant l'ère industrielle : 280 ppm",ax.R-4,ax.Y(280)-9,{size:12,align:"right",color:P.grey});
      D.fn(c2,ax,function(x){ var j = Math.min(100,Math.max(0,x-2025)), i = Math.floor(j), f = j-i; return o[i]+(o[Math.min(100,i+1)]-o[i])*f; },P.red,3.2);
      D.dot(c2,ax.X(an.value),ax.Y(Cy),6,P.violet);
      /* schéma des flux */
      c1.clear(); var W = c1.W;
      rect(c1,W*.30,12,W*.40,46,"#e6edfa",P.acc,2,8); T(c1,"Atmosphère",W*.5,28,{size:13}); T(c1,S.fmt(Cy*PPM,0)+" GtC ("+S.fmt(Cy,0)+" ppm)",W*.5,46,{size:12,color:P.grey});
      rect(c1,8,100,W*.34,44,"#dff1e5",P.green,2,8); T(c1,"Végétation, sols",8+W*.17,116,{size:12}); T(c1,"photosynthèse",8+W*.17,134,{size:12,color:P.grey});
      rect(c1,W-8-W*.30,100,W*.30,44,"#d9ecf7",P.teal,2,8); T(c1,"Océans",W-8-W*.15,122,{size:13});
      D.arrow(c1,W*.34,60,8+W*.17,98,P.green,2.5); D.arrow(c1,W*.66,60,W-8-W*.15,98,P.teal,2.5);
      T(c1,"puits : "+S.fmt(sink,1)+" GtC/an",W*.5,86,{size:12,color:P.green});
      D.arrow(c1,W*.5,160,W*.5,62,P.red,2.5); T(c1,"émissions nettes : "+S.fmt(e,1)+" GtC/an",W*.5,166,{size:12,color:P.red});
      ro.set(0,S.fmt(Cy,0)+" ppm"); ro.set(1,S.fmt(o[75],0)+" ppm"); ro.set(2,S.fmt(sink,1)+" GtC/an"); ro.set(3,S.fmt(eq,0)+" ppm");
      var sink25 = K*(425-C0)*PPM;
      nt.set(e<=0 ? "Les puits absorbent plus que ce qui est émis : le CO₂ diminue vers son niveau d'avant l'ère industrielle (limite du modèle : 280 ppm)." : o[100]>o[0]+5 ? "Les émissions ("+S.fmt(e,1)+" GtC/an) dépassent ce que les puits absorbent : le CO₂ de l'air continue d'augmenter. Pour le stabiliser à "+S.fmt(425,0)+" ppm, les émissions nettes devraient tomber vers "+S.fmt(sink25,1)+" GtC/an." : o[100]<o[0]-5 ? "Les puits dépassent les émissions : le CO₂ diminue lentement." : "Émissions et puits s'équilibrent : le CO₂ reste à peu près stable.","ok");
    });
  }
});

/* ===== 2 · Lynx et lièvre ===== */
SFA.sim({
  id:"b3-c09-lynx-lievre", ch:"c09", tag:"Modèle chiffré · classique",
  titre:"Proies et prédateurs : lièvres et lynx",
  resume:"Deux populations qui s'influencent : les courbes oscillent, décalées. Change les paramètres et vois ce qui se passe.",
  but:"Règle la reproduction des proies, l'efficacité de la chasse et la mortalité des prédateurs. Observe les oscillations et le portrait de phase.",
  aRetenir:"Plus il y a de proies, plus les prédateurs prospèrent ; plus il y a de prédateurs, plus les proies diminuent, puis les prédateurs manquent de nourriture… : les deux populations oscillent, le maximum des prédateurs suivant celui des proies. Un écosystème est en équilibre dynamique, pas figé.",
  piege:"Le prédateur ne « détruit » pas sa proie : il la régule. Si la nourriture des proies est limitée, les oscillations s'amortissent vers un équilibre. Mais si cette limite est trop basse, les prédateurs disparaissent. (Modèle de Lotka-Volterra, simplifié ; nombres en unités arbitraires.)",
  build:function(k,S){
    var c1 = k.canvas(220), c2 = k.canvas(190);
    var r = k.slider("Reproduction des lièvres", .2, 1.2, .05, .55, "/an");
    var a = k.slider("Efficacité de la chasse", .01, .04, .0025, .02, "");
    var m = k.slider("Mortalité des lynx", .2, 1.2, .05, .8, "/an");
    var lim = k.toggle("Nourriture limitée pour les lièvres (plafond : 100)", false);
    var ro = k.readouts(["Équilibre : lièvres","Équilibre : lynx","Période des cycles","Issue"]);
    var nt = k.note("","");
    function run(){
      var H = 30, L = 15, dt = .02, out = [], Kc = 100, i, s;
      function d(h,l){ return [r.value*h*(lim.value ? 1-h/Kc : 1) - a.value*h*l, a.value*h*l - m.value*l]; }
      for (i=0;i<=3000;i++){
        if (i%10===0) out.push([i*dt,H,L]);
        var k1 = d(H,L), k2 = d(H+dt/2*k1[0],L+dt/2*k1[1]), k3 = d(H+dt/2*k2[0],L+dt/2*k2[1]), k4 = d(H+dt*k3[0],L+dt*k3[1]);
        H = Math.max(1e-3,H+dt*(k1[0]+2*k2[0]+2*k3[0]+k4[0])/6); L = Math.max(1e-3,L+dt*(k1[1]+2*k2[1]+2*k3[1]+k4[1])/6);
      }
      return out;
    }
    k.draw(function(){
      var o = run(), Hs = m.value/a.value, Ls = lim.value ? r.value*(1-Hs/100)/a.value : r.value/a.value, mx = 0, i;
      if (lim.value && Hs >= 100){ Hs = 100; Ls = 0; }
      o.forEach(function(q){ mx = Math.max(mx,q[1],q[2]); }); mx = Math.max(60,Math.ceil(mx/20)*20);
      c1.clear(); var ax = D.axes(c1,{x0:0,x1:60,y0:0,y1:mx,xl:"temps (années)",yl:"effectif",stepX:10,l:46});
      D.fn(c1,ax,function(x){ return o[Math.min(o.length-1,Math.round(x/.2))][1]; },P.amber,3);
      D.fn(c1,ax,function(x){ return o[Math.min(o.length-1,Math.round(x/.2))][2]; },P.violet,3);
      T(c1,"lièvres",ax.X(22),ax.T+8,{size:12,align:"left",color:P.amber}); T(c1,"lynx",ax.X(36),ax.T+8,{size:12,align:"left",color:P.violet});
      c2.clear(); var bx = D.axes(c2,{x0:0,x1:mx,y0:0,y1:mx,xl:"lièvres",yl:"lynx",l:46,stepX:Math.max(20,mx/5),stepY:Math.max(20,mx/5)});
      var g = c2.ctx; g.save(); g.strokeStyle = P.teal; g.lineWidth = 2; g.beginPath(); o.forEach(function(q,j){ if (j) g.lineTo(bx.X(q[1]),bx.Y(q[2])); else g.moveTo(bx.X(q[1]),bx.Y(q[2])); }); g.stroke(); g.restore();
      D.dot(c2,bx.X(Math.min(mx,Hs)),bx.Y(Math.min(mx,Ls)),5,P.red);
      /* période : écart entre deux maxima de lièvres */
      var pk = []; for (i=2;i<o.length-1;i++) if (o[i][1]>o[i-1][1] && o[i][1]>=o[i+1][1] && o[i][1]>Hs*1.05) pk.push(o[i][0]);
      var per = pk.length>=2 ? pk[1]-pk[0] : null, last = o[o.length-1], gone = last[2]<.5 || (lim.value && m.value/a.value>=100);
      ro.set(0,S.fmt(Hs,0)); ro.set(1,S.fmt(Ls,0)); ro.set(2, per ? S.fmt(per,1)+" ans" : "—");
      var amort = pk.length>=2 && (o[o.length-1][1]-Hs)<Hs*.05;
      ro.set(3, gone ? "lynx disparus" : lim.value && (Math.abs(last[1]-Hs)<Hs*.05) ? "équilibre stable" : "oscillations");
      nt.set(gone ? "La nourriture des lièvres est trop limitée pour faire vivre des lynx : les prédateurs disparaissent." : lim.value ? "Avec une nourriture limitée, les oscillations s'amortissent et les deux populations tendent vers un équilibre (point rouge)." : "Sans limite de nourriture, les cycles se répètent indéfiniment autour de l'équilibre (point rouge). Le maximum des lynx suit celui des lièvres.","ok");
    });
  }
});

/* ===== 3 · Mini-écosystème en bocal ===== */
SFA.sim({
  id:"b3-c09-bocal", ch:"c09", tag:"Défi",
  titre:"Un écosystème en bocal : équilibre ou effondrement ?",
  resume:"Plantes, animaux, lumière : peut-on fermer un bocal et le laisser vivre un mois ?",
  but:"Règle la masse de plantes, le nombre d'escargots et l'éclairage, puis fais défiler les jours (ou lance le film). Défi : garde tous les animaux en vie pendant 30 jours.",
  aRetenir:"Un bocal fermé échange de l'énergie (lumière) mais pas de matière : pour durer, la photosynthèse des plantes doit produire autant de O₂ que la respiration de tous les êtres vivants en consomme. Trop d'animaux, trop peu de plantes ou trop peu de lumière : le dioxygène s'épuise et les animaux meurent.",
  piege:"Les plantes respirent aussi, jour et nuit. Et l'équilibre n'est pas figé : un léger déséquilibre s'accumule jour après jour. (Modèle très simplifié : CO₂ supposé non limitant, nourriture non modélisée, plantes toujours vivantes.)",
  build:function(k,S){
    var cj = k.canvas(0,{ratio:.74}), c1 = k.canvas(190), c2 = k.canvas(110);
    var pl = k.slider("Plantes (masse)", 5, 60, 1, 24, "g");
    var an = k.slider("Animaux (escargots)", 0, 20, 1, 5, "");
    var li = k.slider("Intensité lumineuse", 10, 100, 5, 70, "%");
    var ph = k.slider("Heures d'éclairage par jour", 0, 24, 1, 12, "h");
    var dy = k.slider("Jour affiché", 0, 30, 1, 0, "j");
    var ro = k.readouts(["O₂ produit par jour (brut)","O₂ consommé par jour","Bilan par jour","Issue après 30 jours"]);
    var nt = k.note("","");
    var bub=[], seed=9, play=false;
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    k.button("Lancer le film (30 jours)", function(){ if (dy.value>=30) dy.set(0); play=!play; lp.play(); }, true);
    var lp = k.loop(function(dt){ if (play){ var nd=dy.value+dt*2.2; if (nd>=30){ nd=30; play=false; } dy.set(nd); }
      var on = (li.value>0 && ph.value>0); if (on && rnd()<dt*pl.value*.25) bub.push({x:.28+rnd()*.44,y:.58,a:0});
      bub.forEach(function(b){ b.a+=dt; b.y-=dt*.12; b.x+=Math.sin(b.a*4+b.x*10)*.0007; }); bub=bub.filter(function(b){ return b.y>.2 && b.a<5; }); k.redraw(); }); lp.play();
    var VG = 2000, TOT = .2094*VG;
    function f(l){ return 1.3*l/(l+30); }
    function run(){
      var o2 = TOT, n = an.value, out = [], gross = pl.value*.9*f(li.value), resp = pl.value*.1, i;
      for (i=0;i<=720;i++){
        var hrs = i%24, on = hrs < ph.value, dO = (on ? gross : 0) - resp - n*1.5;
        if (i%24===0) out.push([i/24,o2/VG*100,n]);
        o2 = Math.max(0,Math.min(.35*VG,o2 + dO)); if (o2/VG*100 < 12) n = Math.max(0,n*(1-.03)); 
      }
      return out;
    }
    function scene(o2d,nd){
      var g=cj.ctx, W=cj.W, H=cj.H, tt=Date.now()/1000; cj.clear();
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eef3f8"); bgc.addColorStop(1,"#dfe8f0"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      g.fillStyle="#b9a182"; g.fillRect(0,H*.92,W,H*.08);
      var jx=W*.24, jw=W*.52, jy=H*.2, jh=H*.7, k1=Math.max(0,Math.min(1,(o2d-8)/13));
      /* lampe */
      var Lv=li.value/100*(ph.value>0?1:0); g.fillStyle="#6b7686"; g.fillRect(W*.43,H*.02,W*.14,6); g.fillStyle="#6b7686"; g.beginPath(); g.moveTo(W*.4,H*.02+6); g.lineTo(W*.6,H*.02+6); g.lineTo(W*.56,H*.1); g.lineTo(W*.44,H*.1); g.closePath(); g.fill();
      if (Lv>0){ var bm=g.createLinearGradient(0,H*.1,0,H*.7); bm.addColorStop(0,"rgba(255,235,140,"+(.55*Lv)+")"); bm.addColorStop(1,"rgba(255,235,140,0)"); g.fillStyle=bm; g.beginPath(); g.moveTo(W*.44,H*.1); g.lineTo(W*.56,H*.1); g.lineTo(jx+jw,H*.8); g.lineTo(jx,H*.8); g.closePath(); g.fill(); }
      D.glow(cj,W*.5,H*.1,40,"#f4c542",.15+.55*Lv);
      D.label(cj,Lv>0?"lumière "+li.value+" % · "+ph.value+" h/jour":"lampe éteinte",W*.5,H*.015+0,{size:10.5,color:P.ink,base:"top"});
      /* air du bocal */
      g.save(); D.rrect(cj,jx,jy,jw,jh,18); g.clip(); g.fillStyle="rgba(190,225,245,"+(.3+.2*k1)+")"; g.fillRect(jx,jy,jw,jh); if (k1<.55){ g.fillStyle="rgba(110,95,70,"+(.45*(1-k1/.55))+")"; g.fillRect(jx,jy,jw,jh); }
      g.fillStyle="#8a6a45"; g.fillRect(jx,jy+jh*.82,jw,jh*.18); g.fillStyle="#6f5434"; for (var i=0;i<14;i++){ g.beginPath(); g.arc(jx+((i*.071+.05)%1)*jw,jy+jh*(.86+(i%3)*.05),2.5,0,6.3); g.fill(); }
      /* plantes */
      var np=Math.max(1,Math.round(pl.value/8));
      for (i=0;i<np;i++){ var px=jx+jw*(.12+.76*(i+.5)/np), ph2=jh*(.28+.3*((i*37)%5)/5); g.strokeStyle="#3f8f4a"; g.lineWidth=3; g.beginPath(); g.moveTo(px,jy+jh*.82); g.quadraticCurveTo(px+Math.sin(tt+i)*3,jy+jh*.82-ph2*.6,px,jy+jh*.82-ph2); g.stroke();
        for (var q=0;q<4;q++){ var yy=jy+jh*.82-ph2*(q+1)/4.6, sd=q%2?1:-1; g.fillStyle=q%2?"#4ea65b":"#3a8f4f"; g.beginPath(); g.ellipse(px+sd*11,yy,12,5,sd*-.5,0,6.3); g.fill(); } }
      /* escargots */
      for (i=0;i<an.value;i++){ var alive=i<nd, sx=jx+jw*.1+((i*0.137+.05)%.8)*jw+(alive?Math.sin(tt*.4+i)*6:0), sy=jy+jh*.82+4; g.globalAlpha=alive?1:.35;
        g.fillStyle=alive?"#d9b383":"#999"; g.beginPath(); g.ellipse(sx,sy,9,3.2,0,0,6.3); g.fill(); g.fillStyle=alive?"#b9783d":"#888"; g.beginPath(); g.arc(sx-2,sy-5,6,0,6.3); g.fill(); g.strokeStyle="#6b3f17"; g.lineWidth=1; g.beginPath(); g.arc(sx-2,sy-5,3.2,0,5); g.stroke(); g.globalAlpha=1; }
      bub.forEach(function(b){ g.globalAlpha=.8; g.beginPath(); g.arc(jx+(b.x-.24)/.52*jw*.0+b.x*W*1-jx*0,jy+(b.y-.2)/.7*jh*0+b.y*H,2.6,0,6.3); g.strokeStyle=P.acc; g.lineWidth=1.3; g.stroke(); g.globalAlpha=1; });
      g.restore();
      D.rrect(cj,jx,jy,jw,jh,18); g.strokeStyle="#7fa3bd"; g.lineWidth=3; g.stroke(); g.fillStyle="#8b5a2b"; D.rrect(cj,jx+jw*.2,jy-12,jw*.6,16,5); g.fill();
      /* jauge O2 */
      var gx=W-34, gt=H*.2, gh=H*.62; D.rrect(cj,gx,gt,14,gh,7); g.fillStyle="#fff"; g.fill(); g.strokeStyle="#aab4c1"; g.lineWidth=1.5; g.stroke();
      var fh=gh*Math.min(1,o2d/30); g.save(); D.rrect(cj,gx,gt,14,gh,7); g.clip(); g.fillStyle=o2d<12?P.red:P.acc; g.fillRect(gx,gt+gh-fh,14,fh); g.restore();
      g.strokeStyle=P.red; g.lineWidth=2; g.beginPath(); g.moveTo(gx-6,gt+gh*(1-12/30)); g.lineTo(gx+20,gt+gh*(1-12/30)); g.stroke();
      D.text(cj,"O₂",gx+7,gt-10,{size:11,color:P.ink}); D.text(cj,S.fmt(o2d,1)+" %",gx+7,gt+gh+12,{size:11,color:o2d<12?P.red:P.ink}); D.text(cj,"12 %",gx-12,gt+gh*(1-12/30),{size:10.5,color:P.red,align:"right"});
      D.label(cj,"jour "+Math.round(dy.value)+" · "+nd+" / "+an.value+" escargots vivants",10,H-12,{size:11.5,color:nd<an.value?P.red:P.green,align:"left"});
    }
    k.draw(function(){
      var o = run(), g1 = pl.value*.9*f(li.value)*ph.value, rp = pl.value*.1*24, ra = an.value*1.5*24, last = o[o.length-1];
      var di = Math.max(0,Math.min(29,Math.floor(dy.value))), o2d = o[di][1]+(o[Math.min(30,di+1)][1]-o[di][1])*(dy.value-di), nd = Math.round(o[Math.min(30,Math.round(dy.value))][2]);
      scene(o2d,nd);
      c1.clear(); var ax = D.axes(c1,{x0:0,x1:30,y0:0,y1:35,xl:"jour",yl:"O₂ dans l'air (%)",stepX:5,stepY:10,l:50});
      c1.ctx.fillStyle = "rgba(180,35,24,.09)"; c1.ctx.fillRect(ax.L,ax.Y(12),ax.R-ax.L,ax.Y(0)-ax.Y(12)); T(c1,"zone mortelle (< 12 %)",ax.R-4,ax.Y(6),{size:12,align:"right",color:P.red});
      D.fn(c1,ax,function(x){ var j = Math.min(29,Math.floor(x)), f = x-j; return o[j][1]+(o[j+1][1]-o[j][1])*f; },P.acc,3);
      c2.clear(); var bx = D.axes(c2,{x0:0,x1:30,y0:0,y1:Math.max(5,an.value+1),xl:"jour",yl:"animaux",stepX:5,l:50});
      D.fn(c2,bx,function(x){ var j = Math.min(29,Math.floor(x)), f = x-j; return o[j][2]+(o[j+1][2]-o[j][2])*f; },P.violet,3);
      var net = g1-rp-ra;
      ro.set(0,S.fmt(g1,0)+" mL"); ro.set(1,S.fmt(rp+ra,0)+" mL"); ro.set(2,(net>=0?"+":"")+S.fmt(net,0)+" mL"); ro.set(3, last[2]<an.value*.5 ? "effondrement ("+S.fmt(last[2],0)+" animaux)" : last[2]<an.value ? "pertes ("+S.fmt(last[2],0)+" animaux)" : "équilibre");
      nt.set(an.value===0 ? "Sans animaux, les plantes seules produisent un excédent de O₂ : rien ne le consomme." : last[2]<an.value ? "Effondrement : le O₂ passe sous 12 % et des animaux meurent. Ajoute des plantes, de la lumière ou retire des animaux." : net<-20 ? "Bilan négatif : le O₂ baisse chaque jour, l'effondrement n'est qu'une question de temps." : "L'équilibre tient 30 jours : la photosynthèse compense la respiration de tous.", last[2]<an.value ? "warn" : "ok");
    });
  }
});

/* ===== 4 · Croissance d'une population de levures ===== */
SFA.sim({
  id:"b3-c09-croissance-levures", ch:"c09", tag:"Modèle chiffré",
  titre:"Croissance d'une population de levures : sucre limité",
  resume:"Une population qui explose, puis plafonne quand le sucre manque. Compte les levures au microscope.",
  but:"Le fermenteur contient de l'eau sucrée et quelques levures, à la température choisie (48 h en accéléré). Au microscope, une goutte est posée sur une cellule de comptage : le rectangle encadré contient 0,01 mm³, donc chaque levure comptée dedans vaut 0,1 million par mL. Regarde le liquide se troubler, les bulles de CO₂ sortir, le sucre baisser. Règle le sucre de départ, la température et la population initiale ; glisse sur le graphique pour revenir à un instant.",
  aRetenir:"Une population croît d'abord de façon exponentielle (chaque levure bourgeonne et en produit d'autres), puis ralentit quand les ressources se raréfient et atteint un plafond : la capacité du milieu. Cette capacité dépend des ressources (ici le sucre) ; la vitesse dépend de la température (optimum vers 35 °C ; au-delà de 40 °C environ, les levures ne se multiplient plus). Sans sucre, la population finit par diminuer.",
  piege:"Le plafond n'est pas « la fin de la reproduction » : naissances et morts s'équilibrent un moment, puis les morts l'emportent quand le sucre est épuisé. En échelle linéaire, la phase exponentielle ressemble à un coude ; en échelle logarithmique, c'est une droite. (Modèle simplifié : rendement de 2 millions de levures par mL pour 1 g/L de sucre, mortalité 2 % par heure.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var T = 0, tH = 0, hold = 0, auto = true, scrub = false, R = null, gx = null, bub = [], trap = [];
    function restart(){ R = run(); tH = 0; hold = 0; auto = true; }
    var s0 = k.slider("Sucre au départ", 1, 20, 1, 10, "g/L", restart);
    var tp = k.slider("Température", 10, 45, 1, 30, "°C", restart);
    var n0 = k.slider("Population de départ", .1, 2, .1, .2, "million/mL", restart);
    var lg = k.toggle("Échelle logarithmique (population)", false);
    k.button("▶ Rejouer", function(){ restart(); });
    var ro = k.readouts(["Capacité du milieu (théorique)","Maximum atteint","Temps pour doubler (début)"]);
    var nt = k.note("","");
    var Y = 2, KS = .5, DR = .02;
    function run(){
      var N = n0.value, Sg = s0.value, mu0 = .55*growT(tp.value), dt = .05, out = [], i, Dd = 0;
      for (i=0;i<=960;i++){
        var mu = mu0*Sg/(KS+Sg); if (i%4===0) out.push([i*dt,N,Sg,mu,Dd]);
        var dN = (mu-DR)*N, dS = -mu*N/Y;
        Dd += DR*N*dt; N = Math.max(1e-6,N+dt*dN); Sg = Math.max(0,Sg+dt*dS);
      }
      var mx = 0, tm = 0; out.forEach(function(q){ if (q[1] > mx){ mx = q[1]; tm = q[0]; } });
      return {out:out, mu0:mu0, max:mx, tmax:tm};
    }
    /* effet de la température sur la multiplication des levures (propre à cette simulation) : optimum vers 35 °C, arrêt vers 42 °C */
    function growT(t){ return t <= 35 ? Math.pow(2, (t - 35) / 10) : Math.max(0, 1 - Math.pow((t - 35) / 7, 2)); }
    R = run();
    function at(t){ var f = Math.max(0, Math.min(R.out.length - 1.001, t / 0.2)), i = Math.floor(f), q = f - i, a = R.out[i], b = R.out[i + 1]; return [t, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, a[3] + (b[3] - a[3]) * q, a[4] + (b[4] - a[4]) * q]; }
    function f1(x){ return x.toFixed(1).replace(".", ","); }
    var GEO = null;
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return; var inG = p.x > gx.L - 8 && p.x < gx.R + 8 && p.y > gx.T - 8 && p.y < gx.B + 14;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; }
      if ((t === "down" || t === "drag") && scrub){ tH = Math.max(0, Math.min(48, (p.x - gx.L) / (gx.R - gx.L) * 48)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    function bench(ctx, W, H, by){
      var g = ctx.createLinearGradient(0, 0, 0, by); g.addColorStop(0, "#eef2f6"); g.addColorStop(1, "#dce3ea"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, by);
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; for (var y = by - 40; y > 0; y -= 40){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var x = 20; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, by); ctx.stroke(); }
      var gb = ctx.createLinearGradient(0, by, 0, H); gb.addColorStop(0, "#c9d1da"); gb.addColorStop(0.06, "#eef1f5"); gb.addColorStop(1, "#d3dae2"); ctx.fillStyle = gb; ctx.fillRect(0, by, W, H - by);
    }
    function flask(ctx, x, y, w, h, st){
      /* plaque chauffante */
      var ph = h * 0.12, py = y + h; D.shadow(ctx, x, py + ph + 3, w * 0.7, 7, 0.3);
      var gp = ctx.createLinearGradient(0, py, 0, py + ph); gp.addColorStop(0, "#f1f3f6"); gp.addColorStop(1, "#aab3be"); ctx.fillStyle = gp; D.rr(ctx, x - w * 0.62, py, w * 1.24, ph, 6); ctx.fill();
      ctx.fillStyle = "#13261d"; D.rr(ctx, x - w * 0.3, py + ph * 0.22, w * 0.6, ph * 0.56, 3); ctx.fill();
      D.T(ctx, tp.value + " °C", x, py + ph * 0.5 + 0.5, {s: 12, w: 800, c: "#7ef0b8", mono: true});
      if (tp.value > 36){ ctx.fillStyle = "rgba(255,110,60," + Math.min(0.5, (tp.value - 36) / 18) + ")"; ctx.fillRect(x - w * 0.6, py - 2, w * 1.2, 3); }
      /* erlenmeyer */
      var nw = w * 0.22, nh = h * 0.3, bx = x - w / 2, path = function(){ ctx.beginPath(); ctx.moveTo(x - nw / 2, y); ctx.lineTo(x - nw / 2, y + nh); ctx.lineTo(bx, py - 6); ctx.quadraticCurveTo(bx, py, bx + 8, py); ctx.lineTo(bx + w - 8, py); ctx.quadraticCurveTo(bx + w, py, bx + w, py - 6); ctx.lineTo(x + nw / 2, y + nh); ctx.lineTo(x + nw / 2, y); ctx.closePath(); };
      var lv = y + nh + (h - nh) * 0.32;
      ctx.save(); path(); ctx.clip();
      var turb = Math.min(1, st.N / 30), gl = ctx.createLinearGradient(bx, 0, bx + w, 0);
      gl.addColorStop(0, "rgba(" + Math.round(236 - 20 * turb) + "," + Math.round(214 - 30 * turb) + "," + Math.round(140 - 10 * turb) + "," + (0.55 + 0.4 * turb) + ")"); gl.addColorStop(0.4, "rgba(250,236,180," + (0.45 + 0.45 * turb) + ")"); gl.addColorStop(1, "rgba(205,180,110," + (0.6 + 0.35 * turb) + ")");
      ctx.fillStyle = gl; ctx.fillRect(bx, lv, w, py - lv);
      ctx.fillStyle = "rgba(255,250,235," + (0.15 + 0.5 * turb) + ")"; ctx.fillRect(bx, lv, w, 3);
      bub.forEach(function(b){ ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bx + b.x * w, b.y, b.r, 0, 6.2832); ctx.stroke(); });
      ctx.restore();
      var gg = ctx.createLinearGradient(bx, 0, bx + w, 0); gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(0.12, "rgba(255,255,255,.08)"); gg.addColorStop(0.85, "rgba(255,255,255,.05)"); gg.addColorStop(1, "rgba(255,255,255,.45)");
      path(); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.8)"; ctx.lineWidth = 1.6; ctx.stroke();
      /* bouchon et tube vers le flacon laveur */
      ctx.fillStyle = "#8a6a4a"; D.rr(ctx, x - nw * 0.62, y - 10, nw * 1.24, 14, 3); ctx.fill();
      return {lv: lv, bx: bx, py: py, top: y - 10};
    }
    function trapJar(ctx, x, y, w, h, fx, fy){
      var sg = x > fx ? 1 : -1;
      D.shadow(ctx, x, y + h + 3, w * 0.7, 5, 0.3);
      ctx.strokeStyle = "rgba(120,130,140,.9)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 8); ctx.quadraticCurveTo(fx, fy - 18, fx + 12 * sg, fy - 18); ctx.lineTo(x - 10 * sg, fy - 18); ctx.quadraticCurveTo(x, fy - 18, x, fy - 8); ctx.lineTo(x, y + h - 10); ctx.stroke();
      var wl = y + h * 0.3; ctx.fillStyle = "rgba(140,195,235,.5)"; ctx.fillRect(x - w / 2 + 2, wl, w - 4, y + h - wl - 2);
      trap.forEach(function(b){ ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(x + b.x, b.y, b.r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,140,190,.6)"; ctx.lineWidth = 0.8; ctx.stroke(); });
      var gg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gg.addColorStop(0, "rgba(255,255,255,.5)"); gg.addColorStop(0.2, "rgba(255,255,255,.05)"); gg.addColorStop(1, "rgba(255,255,255,.35)");
      D.rr(ctx, x - w / 2, y, w, h, 6); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.8)"; ctx.lineWidth = 1.5; ctx.stroke();
      return wl;
    }
    function scope(ctx, x, y, r, st){
      D.shadow(ctx, x + 5, y + r + 8, r * 0.8, 9, 0.3);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, "#fbf8ee"); g.addColorStop(0.85, "#efe8d4"); g.addColorStop(1, "#cbbf9c"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      /* quadrillage de la cellule de comptage */
      var gw = r * 1.1, gh = r * 0.88, gx0 = x - gw / 2, gy0 = y - gh / 2;
      ctx.strokeStyle = "rgba(70,80,100,.4)"; ctx.lineWidth = 1; for (var i = -6; i <= 6; i++){ ctx.beginPath(); ctx.moveTo(x + i * gw / 5, y - r); ctx.lineTo(x + i * gw / 5, y + r); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r, y + i * gh / 4); ctx.lineTo(x + r, y + i * gh / 4); ctx.stroke(); }
      ctx.strokeStyle = "rgba(50,60,80,.8)"; ctx.lineWidth = 1.2; [-4, 0, 4].forEach(function(o){ ctx.strokeRect(gx0 - o, gy0 - o, gw + 2 * o, gh + 2 * o); });
      /* levures : même densité dans le rectangle et autour ; n vivantes et nD mortes dans le rectangle */
      var nIn = Math.round(st.N * 10), nDead = Math.round(st.Dd * 10), cr0 = Math.max(2.4, r * 0.026), grow = st.mu > 0.02, ratio = (Math.PI * r * r - gw * gh) / (gw * gh);
      function cells(nRect, seed, dead){
        var nOut = Math.round(nRect * ratio), k1 = 0, placed = 0;
        for (k1 = 0; placed < nRect && k1 < nRect * 2 + 10; k1++){ var px = gx0 + cr0 + hash(seed + k1 * 2) * (gw - 2 * cr0), py = gy0 + cr0 + hash(seed + k1 * 2 + 1) * (gh - 2 * cr0); placed++; cell(px, py, seed + k1, dead); }
        placed = 0;
        for (k1 = 0; placed < nOut && k1 < nOut * 4 + 40; k1++){ var qx = x - r + hash(seed + 90000 + k1 * 2) * 2 * r, qy = y - r + hash(seed + 90001 + k1 * 2) * 2 * r;
          if (qx > gx0 && qx < gx0 + gw && qy > gy0 && qy < gy0 + gh) continue; if (Math.hypot(qx - x, qy - y) > r + cr0) continue; placed++; cell(qx, qy, seed + 50000 + k1, dead); }
      }
      function cell(px, py, id, dead){
        var cr = cr0 * (0.75 + 0.5 * hash(id + 911)), an = hash(id + 3) * 3;
        ctx.fillStyle = dead ? "#5c6370" : "#e2cd9c"; ctx.beginPath(); ctx.ellipse(px, py, cr, cr * 0.82, an, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = dead ? "rgba(40,44,52,.7)" : "rgba(150,122,70,.75)"; ctx.lineWidth = 0.8; ctx.stroke();
        if (!dead){ ctx.fillStyle = "rgba(255,252,240,.85)"; ctx.beginPath(); ctx.arc(px - cr * 0.3, py - cr * 0.3, cr * 0.32, 0, 6.2832); ctx.fill();
          if (grow && hash(id + 333) < 0.4){ var bs = ((T * 0.6 + hash(id + 77)) % 1) * 0.6, ba = hash(id + 5) * 6.28; ctx.fillStyle = "#ecdcb2"; ctx.beginPath(); ctx.arc(px + Math.cos(ba) * cr * (0.95 + bs * 0.4), py + Math.sin(ba) * cr * (0.95 + bs * 0.4), cr * (0.25 + bs * 0.7), 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,122,70,.7)"; ctx.stroke(); } }
      }
      cells(nDead, 7000, true); cells(nIn, 1, false);
      /* légende dans le zoom */
      var lw = D.tw(ctx, "vivante", 12, 800) + D.tw(ctx, "morte", 12, 800) + 60, lx0 = x - lw / 2, ly0 = y + r * 0.66;
      ctx.fillStyle = "rgba(255,255,255,.9)"; D.rr(ctx, lx0, ly0 - 11, lw, 22, 11); ctx.fill();
      ctx.fillStyle = "#e2cd9c"; ctx.beginPath(); ctx.arc(lx0 + 13, ly0, 5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,122,70,.9)"; ctx.stroke(); D.T(ctx, "vivante", lx0 + 22, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      var lx2 = lx0 + 34 + D.tw(ctx, "vivante", 12, 800); ctx.fillStyle = "#5c6370"; ctx.beginPath(); ctx.arc(lx2 + 6, ly0, 5, 0, 6.2832); ctx.fill(); D.T(ctx, "morte", lx2 + 15, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      ctx.restore();
      ctx.strokeStyle = "#3d454f"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r + 2, 0, 6.2832); ctx.stroke();
      return {gx0: gx0, gy0: gy0, gw: gw, gh: gh, nIn: nIn, nDead: nDead};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, st0 = at(tH), st = {N: st0[1], S: st0[2], mu: st0[3], Dd: st0[4]};
      c.clear();
      var gH = mob ? 166 : 166, gy = H - gH - (mob ? 10 : 6), by = gy - (mob ? 14 : 16);
      bench(ctx, W, H, by - 30);
      /* fermenteur et flacon laveur */
      var fw = mob ? W * 0.4 : W * 0.36, fh = mob ? (by - 168) * 1.0 : by * 0.66, fx = mob ? W * 0.33 : W * 0.2, fy = by - fh - fh * 0.12 - 4;
      var FL = flask(ctx, fx, fy, fw, fh, st);
      var tw = mob ? 40 : 54, th = mob ? 60 : 96, tx = mob ? 26 : fx + fw * 0.5 + 58, ty = by - th - 4; GEO = {lv: FL.lv, py: FL.py, ty: ty, th: th};
      trapJar(ctx, tx, ty, tw, th, fx, FL.top);
      D.T(ctx, "CO₂", mob ? tx : tx - tw / 2 - 6, mob ? ty - 30 : ty + 10, {s: 12, w: 800, c: "#3d4b5e", a: mob ? "center" : "right"});
      /* étiquette du fermenteur : sucre restant */
      D.tag(ctx, "sucre : " + S.fmt(st.S, 1) + " g/L", fx, FL.lv + (FL.py - FL.lv) * 0.45, {s: 12, c: "#7a5208"});
      /* microscope */
      var mr = mob ? W * 0.25 : Math.min(W * 0.24, (by - 40) * 0.42), mx = W - mr - (mob ? 10 : 20), my = mob ? 84 + mr : 14 + mr + 24;
      ctx.strokeStyle = "rgba(29,42,58,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fx + fw * 0.3, FL.lv + 20); ctx.lineTo(mx - mr * 0.96, my + mr * 0.25); ctx.stroke();
      var sc = scope(ctx, mx, my, mr, st);
      var cap1 = sc.nIn + " levures vivantes dans 0,01 mm³", cap2 = "→ " + f1(sc.nIn / 10) + " millions par mL"; F.lab(ctx, mob ? sc.nIn + " vivantes / 0,01 mm³" : cap1, mx, my + mr + 16, {s: 13}); F.lab(ctx, cap2, mx, my + mr + 42, {s: 13, c: "#1f6a42"});
      /* chiffres en grand */
      var cw = mob ? W * 0.5 - 14 : W - 2 * mr - 60;
      D.card(ctx, 10, 10, mob ? W - 20 : 236, mob ? 64 : 92, {r: 12, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "t = " + S.fmt(tH, 0) + " h", 22, mob ? 30 : 32, {s: 24, w: 800, c: "#13233a", a: "left"});
      D.T(ctx, f1(sc.nIn / 10) + " millions/mL", mob ? W - 22 : 22, mob ? 30 : 60, {s: 18, w: 800, c: "#2e7d4f", a: mob ? "right" : "left"});
      D.T(ctx, sc.nIn + " vivantes · " + sc.nDead + " mortes", 22, mob ? 56 : 84, {s: 13, w: 700, c: "#3d4b5e", a: "left"});
      /* graphique (on peut glisser) */
      var L = mob ? 42 : 48, Rr = W - 14, Tt = gy + 46, Bb = gy + gH - 22; gx = {L: L, R: Rr, T: Tt, B: Bb};
      D.card(ctx, 8, gy, W - 16, gH, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      var Kc = n0.value + Y * s0.value, o = R.out, ymax = Math.max(5, Math.ceil(Math.max(Kc, R.max) * 1.08 / 5) * 5), lgv = lg.value;
      var X = function(t){ return L + t / 48 * (Rr - L); }, Yf = lgv ? function(v){ return Bb - (Math.log10(Math.max(0.05, v)) + 1.3) / (Math.log10(ymax) + 1.3) * (Bb - Tt); } : function(v){ return Bb - v / ymax * (Bb - Tt); };
      ctx.strokeStyle = "#e3e7ed"; ctx.lineWidth = 1; for (var tt = 0; tt <= 48; tt += 8){ ctx.beginPath(); ctx.moveTo(X(tt), Tt); ctx.lineTo(X(tt), Bb); ctx.stroke(); D.T(ctx, tt + (tt === 48 ? " h" : ""), X(tt), Bb + 10, {s: 12, w: 700, c: "#5f6b7a"}); }
      (lgv ? [0.1, 1, 10] : [0, 10, 20, 30, 40].filter(function(v){ return v <= ymax; })).forEach(function(v){ if (lgv && v > ymax) return; D.T(ctx, S.fmt(v, v < 1 ? 1 : 0), L - 5, Yf(v), {s: 12, w: 700, c: "#5f6b7a", a: "right"}); });
      D.T(ctx, "population (millions/mL)" + (lgv ? ", échelle log." : ""), L + 4, gy + 11, {s: 12, w: 800, c: "#2e7d4f", a: "left"});
      if (!mob) D.T(ctx, "glisse pour choisir l'instant", Rr, gy + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Yf(Kc)); ctx.lineTo(Rr, Yf(Kc)); ctx.stroke(); ctx.restore();
      /* sucre (aire dorée, échelle à droite implicite : 0 → sucre de départ) */
      ctx.fillStyle = "rgba(226,170,50,.18)"; ctx.beginPath(); ctx.moveTo(X(0), Bb); o.forEach(function(q){ if (q[0] <= 48) ctx.lineTo(X(q[0]), Bb - q[2] / Math.max(1, s0.value) * (Bb - Tt) * 0.5); }); ctx.lineTo(X(48), Bb); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#2e8b57"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); o.forEach(function(q, i){ if (q[0] > 48) return; var xx = X(q[0]), yy = Yf(q[1]); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }); ctx.stroke();
      var cx = X(tH); ctx.strokeStyle = "rgba(19,35,58,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, Tt - 4); ctx.lineTo(cx, Bb); ctx.stroke(); D.ball(ctx, cx, Yf(st.N), 5.5, "#2e8b57");
      F.lab(ctx, "maximum possible : " + f1(Kc) + " millions/mL", cx > (L + Rr) / 2 ? L + 8 : Rr - 4, Yf(Kc) - 13, {a: cx > (L + Rr) / 2 ? "left" : "right"});
      D.T(ctx, "sucre", X(1.2), Bb - (Bb - Tt) * 0.5 - 8, {s: 12, w: 800, c: "#9a6a10", a: "left"});
      var mu0 = R.mu0, mue = mu0 * s0.value / (KS + s0.value), td = mue > DR ? Math.LN2 / (mue - DR) : null;
      ro.set(0, S.fmt(Kc, 1) + " million/mL"); ro.set(1, S.fmt(R.max, 1) + " vers " + S.fmt(R.tmax, 0) + " h"); ro.set(2, td && td < 100 ? S.fmt(td, 1) + " h" : "pas de croissance");
      nt.set(mu0 <= DR ? (tp.value > 35 ? "À " + tp.value + " °C, il fait trop chaud : les levures ne se multiplient plus (arrêt vers 42 °C) et la population ne fait que diminuer." : "Il fait trop froid : les levures ne se multiplient presque pas.") : (tp.value > 37 ? "Au-delà de 35 °C, la chaleur freine les levures (arrêt vers 42 °C). " : "") + "Au début, la population double toutes les " + S.fmt(td, 1) + " h (phase exponentielle). Capacité du milieu ≈ population de départ + 2 × sucre = " + S.fmt(Kc, 1) + " millions/mL ; le maximum réellement atteint (" + S.fmt(R.max, 1) + " vers " + S.fmt(R.tmax, 0) + " h) est un peu plus bas, car des levures meurent pendant la croissance. Une fois le sucre épuisé, la population diminue. Plus de sucre : plafond plus haut. Plus chaud (jusqu'à ≈ 35 °C) : plafond atteint plus vite, mais pas plus haut.", "ok");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (auto){ if (tH >= 48){ hold += dt; if (hold > 2.5){ tH = 0; hold = 0; } } else tH = Math.min(48, tH + dt * 3); }
      var st = at(tH), prod = st[3] * st[1];
      if (Math.random() < dt * Math.min(45, prod * 6)) bub.push({x: 0.25 + Math.random() * 0.5, y: 9999, r: 1.2 + Math.random() * 2.2, v: 24 + Math.random() * 24});
      if (Math.random() < dt * Math.min(18, prod * 2.5)) trap.push({x: (Math.random() - 0.5) * 6, y: 9999, r: 2.5 + Math.random() * 2.5, v: 30});
      render();
      if (!GEO) return; var lv = GEO.lv, py = GEO.py;
      bub.forEach(function(b){ if (b.y > 9000) b.y = py - 4; b.y -= b.v * dt; }); bub = bub.filter(function(b){ return b.y > lv; });
      var ty = GEO.ty, th = GEO.th, wl = ty + th * 0.3; trap.forEach(function(b){ if (b.y > 9000) b.y = ty + th - 12; b.y -= b.v * dt; }); trap = trap.filter(function(b){ return b.y > wl; });
    });
    Lp.play();
  }
});
})();
