/* Biologie 4e · chapitre 10 · Cycle cellulaire et mitose */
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
SFA.sim({
  id:"b4-c10-mitose", ch:"c10", tag:"Animation · défi",
  titre:"Mitose pas à pas : chromosomes, chromatides, ADN",
  resume:"Fais avancer le cycle d'une cellule à 6 chromosomes, glisse sur la frise des phases et relève chromosomes, chromatides et ADN.",
  but:"Anime le cycle ou glisse le curseur rouge sur la frise du bas (ou touche une phase). Relève les compteurs, puis relève les défis.",
  aRetenir:"L'ADN est répliqué pendant la phase S de l'interphase, pas pendant la mitose. Prophase : les chromosomes (à 2 chromatides) se condensent. Métaphase : alignés au centre. Anaphase : les chromatides sœurs se séparent et migrent vers les pôles. Télophase : deux noyaux se reforment, puis la cytocinèse sépare deux cellules filles à 2n chromosomes identiques à la cellule mère.",
  piege:"En anaphase, il y a momentanément 12 chromosomes (chaque chromatide devient un chromosome) dans la cellule, avant la division en deux cellules de 6. Une cellule fille a 2C d'ADN, comme la cellule en G1.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:.98});
    var ph = k.slider("Avancement du cycle", 0, 6.99, 0.01, 0, "");
    var ro = k.readouts(["Phase", "Chromosomes (dans la cellule)", "Chromatides", "ADN par noyau (2C = quantité en G1)"]);
    var ntD = k.note("", "");
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ var u = ph.value + dt * 0.55; if (u >= 6.99){ ph.set(6.99); lp.pause(); } else ph.set(u); k.redraw(); });
    k.button("▶ Animer le cycle", function(){ if (ph.value >= 6.95) ph.set(0); lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    var GOALS = [
      ["Trouve un moment où la cellule contient 12 chromosomes (et non 6).", function(u){ return u >= 5.05 && u < 6.6; }],
      ["Trouve un moment où il y a 12 chromatides mais seulement 6 chromosomes.", function(u){ return u >= 2 && u < 5; }],
      ["Arrête-toi quand la quantité d'ADN du noyau est en train de doubler.", function(u){ return u >= 1.1 && u < 1.95; }],
      ["Place les chromosomes alignés sur le plan équatorial.", function(u){ return u >= 4.15 && u < 5; }],
      ["Trouve l'instant où une cellule fille a 6 chromosomes et 2C d'ADN.", function(u){ return u >= 6.6; }]
    ], gi = 0;
    k.button("Défi suivant", function(){ gi = (gi + 1) % GOALS.length; });
    var NAMES = ["Interphase : G1", "Interphase : phase S", "Interphase : G2", "Prophase", "Métaphase", "Anaphase", "Télophase et cytocinèse"];
    var SHORT = ["G1", "S", "G2", "P", "M", "A", "T"];
    var TXT = [
      "La cellule croît et fonctionne. Chaque chromosome n'a qu'une chromatide (1 molécule d'ADN) ; la chromatine est étalée dans le noyau.",
      "L'ADN est répliqué (semi-conservatif) : chaque chromosome passe de 1 à 2 chromatides sœurs, jointes au centromère. Le nombre de chromosomes ne change pas.",
      "La réplication est finie, la cellule contrôle son ADN : 6 chromosomes à 2 chromatides = 12 chromatides, 4C.",
      "Les chromosomes se condensent et deviennent visibles ; l'enveloppe nucléaire se désagrège ; le fuseau se forme entre les deux centrosomes.",
      "Les chromosomes, accrochés aux fibres du fuseau par leur centromère, s'alignent dans le plan équatorial.",
      "Les chromatides sœurs se séparent et sont tirées vers les pôles ; chacune est désormais un chromosome : 12 chromosomes, 6 vers chaque pôle.",
      "Deux noyaux se reforment, les chromosomes se décondensent ; la cytocinèse sépare deux cellules filles à 6 chromosomes (2C), identiques à la mère."
    ];
    var LF = [1, 1, 0.82, 0.82, 0.64, 0.64], MAT = "#c0321d", PAT = "#1f4b9e";
    var BASE = [[-.28,-.22],[.22,-.3],[-.34,.12],[.3,.08],[-.05,.3],[.08,-.05]], ANG = [0.4, -0.7, 1.1, 0.2, -0.3, 0.9];
    function ease(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function lerp(a, b, t){ return a + (b - a) * t; }
    /* chromosome à une ou deux chromatides : (x,y) centre, ang, longueur, couleur, condensation, duplication (0→1) */
    function chromo(x, y, ang, L, col, cd, dup, seed){
      var ctx = c.ctx, ca = Math.cos(ang), sa = Math.sin(ang), n = 14, g = lerp(2.2, 3.4, cd), A = (1 - cd) * 4.5 + 0.4;
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = col;
      var nch = dup > 0.02 ? 2 : 1;
      for (var s = 0; s < nch; s++){
        var sg = nch === 1 ? 0 : (s ? 1 : -1), lenS = (s === 1 && dup < 1) ? dup : 1;
        ctx.lineWidth = lerp(1.7, 5.2, cd); ctx.globalAlpha = s ? 0.82 : 1; ctx.beginPath();
        for (var q = 0; q <= n; q++){
          var t = q / n * 2 - 1; if (Math.abs(t) > lenS + 0.001 && s === 1) break;
          var tt = s === 1 && dup < 1 ? -1 + (q / n) * 2 * lenS : t;
          var off = sg * g * (cd > 0.3 ? Math.abs(tt) * 0.9 + 0.1 : 0.5) + Math.sin(tt * 4.2 + seed) * A;
          var lx = tt * L / 2, px = x + lx * ca - off * sa, py = y + lx * sa + off * ca;
          q ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
      if (cd > 0.5 && nch === 2){ ctx.save(); ctx.globalAlpha = (cd - 0.5) * 2; S.draw.dot(c, x, y, 3.2, "#13233a"); ctx.restore(); }
    }
    function vchrom(xc, yc, sg, L, col, cd, seed){      /* chromatide unique, centromère en tête vers le pôle sg */
      var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lerp(2, 5, cd); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(xc - sg * L * 0.42, yc - L * 0.5 * (cd > 0.3 ? 1 : 0.7)); ctx.lineTo(xc, yc); ctx.lineTo(xc - sg * L * 0.42, yc + L * 0.5 * (cd > 0.3 ? 1 : 0.7)); ctx.stroke(); ctx.restore();
      S.draw.dot(c, xc, yc, 2.8, "#13233a");
    }
    var tl = {};   /* frise cliquable */
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, u = ph.value, p = Math.min(6, Math.floor(u)), f = u - p;
      var hc = H * 0.68, cx = W / 2, cy = hc * 0.5 + 6, R = Math.min(W * 0.33, hc * 0.37);
      /* fond : milieu de culture subtil */
      var bg = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, Math.max(W, hc) * 0.7); bg.addColorStop(0, "#fbf7fb"); bg.addColorStop(1, "#f3eef6");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, hc + 6);
      /* forme de la cellule */
      var rx = R, ry = R, pinch = 0;
      if (p === 5){ rx = R * (1 + 0.36 * ease(f)); ry = R * (1 - 0.1 * ease(f)); }
      if (p === 6){ rx = R * 1.36; ry = R * 0.9; pinch = ease(f * 1.15); }
      if (p === 4){ rx = R * 1; }
      ctx.save();
      ctx.beginPath();
      for (var q = 0; q <= 140; q++){
        var th = q / 140 * 6.2832, xx = Math.cos(th) * rx, yy = Math.sin(th) * ry * (1 - pinch * 0.93 * Math.exp(-Math.pow(xx / (rx * 0.3), 2)));
        q ? ctx.lineTo(cx + xx, cy + yy) : ctx.moveTo(cx + xx, cy + yy);
      }
      ctx.closePath(); var cg = ctx.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R * 1.5); cg.addColorStop(0, "#fff4f4"); cg.addColorStop(1, "#f9d9dc");
      ctx.fillStyle = cg; ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fill(); ctx.shadowColor = "transparent"; ctx.lineWidth = 3; ctx.strokeStyle = "#9f1239"; ctx.stroke(); ctx.restore();
      /* noyau */
      var nuA = p <= 2 ? 1 : p === 3 ? 1 - ease(f * 1.4) : 0;
      if (nuA > 0.02){ ctx.save(); ctx.globalAlpha = nuA; var ng = ctx.createRadialGradient(cx, cy, 2, cx, cy, R * 0.62); ng.addColorStop(0, "#e9f0ff"); ng.addColorStop(1, "#c9d9f7"); ctx.beginPath(); ctx.arc(cx, cy, R * 0.6, 0, 6.2832); ctx.fillStyle = ng; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P.acc; ctx.stroke(); ctx.restore(); }
      if (p === 6){ [-1, 1].forEach(function(sg){ var nx = cx + sg * rx * 0.5; ctx.save(); ctx.globalAlpha = ease(f * 1.4); ctx.beginPath(); ctx.arc(nx, cy, R * 0.4, 0, 6.2832); ctx.fillStyle = "#dbe6fb"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P.acc; ctx.stroke(); ctx.restore(); }); }
      /* pôles / centrosomes */
      var polX = p <= 2 ? 0.22 : p === 3 ? lerp(0.22, 0.88, ease(f)) : 0.88, spA = p <= 2 ? (p === 2 ? f * 0.5 : 0) : 1;
      var pole = (p === 5 ? rx * 0.86 : p === 6 ? 0 : R * polX), showSp = p >= 3 && p <= 5;
      if (p <= 3 || showSp){
        [-1, 1].forEach(function(sg){ if (p === 6) return; var px = cx + sg * pole; ctx.save(); ctx.globalAlpha = p === 3 ? 0.4 + 0.6 * ease(f) : 1; S.draw.glow(c, px, cy, 14, P.amber, 0.45); S.draw.dot(c, px, cy, 4.8, P.amber); ctx.restore(); });
      }
      /* chromosomes */
      var plateSp = R * 0.31;
      for (var i = 0; i < 6; i++){
        var col = i % 2 ? PAT : MAT, L1 = LF[i] * R * 0.36, bx = cx + BASE[i][0] * R * 0.95, by = cy + BASE[i][1] * R * 0.95, py = cy + (i - 2.5) * plateSp;
        if (p <= 2){
          var dup = p === 0 ? 0 : p === 1 ? f : 1;
          chromo(bx, by, ANG[i], L1, col, 0, dup, i * 1.7);
        } else if (p === 3){
          var m = ease(f), x = lerp(bx, cx + BASE[i][0] * R * 0.7, m * 0.6), y = lerp(by, lerp(by, py, 0.5), m * 0.6);
          chromo(x, y, lerp(ANG[i], Math.PI / 2, m * 0.5), L1 * lerp(1, 0.82, m), col, m, 1, i * 1.7);
          if (f > 0.35){ S.draw.line(c, cx - pole, cy, x, y, "rgba(95,107,122," + (0.35 * ease((f - 0.35) * 1.5)) + ")", 1); S.draw.line(c, cx + pole, cy, x, y, "rgba(95,107,122," + (0.35 * ease((f - 0.35) * 1.5)) + ")", 1); }
        } else if (p === 4){
          var m2 = ease(f * 1.3), jit = Math.sin(i * 2.3 + u * 6) * (1 - m2) * 4;
          var x4 = lerp(cx + BASE[i][0] * R * 0.7, cx + jit + (i % 2 ? 1 : -1) * R * 0.05, m2), y4 = lerp(lerp(by, py, 0.5), py, m2);
          S.draw.line(c, cx - pole, cy, x4, y4, "rgba(95,107,122,.38)", 1); S.draw.line(c, cx + pole, cy, x4, y4, "rgba(95,107,122,.38)", 1);
          chromo(x4, y4, lerp(lerp(ANG[i], Math.PI / 2, 0.5), Math.PI / 2, m2), L1 * 0.82, col, 1, 1, i * 1.7);
        } else if (p === 5){
          var e5 = ease(f); [-1, 1].forEach(function(sg){
            var xc = cx + sg * lerp(2, rx * 0.66, e5), yy5 = py * 1 + (cy - py) * (e5 * 0.45) * 0 + (py - cy) * (1 - e5 * 0.3) - (py - cy);
            var ypos = cy + (py - cy) * lerp(1, 0.86, e5);
            S.draw.line(c, cx + sg * pole, cy, xc, ypos, "rgba(95,107,122,.4)", 1);
            if (f < 0.04) chromo(xc, ypos, Math.PI / 2, L1 * 0.82, col, 1, 1, i * 1.7); else vchrom(xc, ypos, sg, L1 * 0.82 * lerp(1, 0.9, e5), col, 1, i);
          });
        } else {
          var e6 = ease(f * 1.2); [-1, 1].forEach(function(sg){
            var xn = cx + sg * rx * 0.5, xp = cx + sg * rx * 0.66, ypos2 = cy + (py - cy) * lerp(0.86, 0.5, e6);
            chromo(lerp(xp, xn + BASE[i][0] * R * 0.55, e6), lerp(ypos2, cy + BASE[i][1] * R * 0.6, e6), lerp(Math.PI / 2, ANG[i], e6), L1 * lerp(0.82, 1.2, e6), col, 1 - e6, 0, i * 1.7);
          });
        }
      }
      /* plan équatorial */
      if (p === 4 && f > 0.4){ ctx.save(); ctx.globalAlpha = Math.min(0.7, (f - 0.4)); S.draw.line(c, cx, cy - R * 0.95, cx, cy + R * 0.95, P.amber, 1.5, [4, 4]); ctx.restore(); S.draw.label(c, "plan équatorial", cx, cy - R - 8, {color:P.amber, size:11}); }
      if (p === 1) S.draw.label(c, "réplication de l'ADN", cx, hc - 28, {color:P.red});
      if (p === 5 && f > 0.15) S.draw.label(c, "6 chromosomes vers chaque pôle", cx, hc - 28, {color:P.acc});
      if (p === 6 && f > 0.5) S.draw.label(c, "2 cellules filles : 6 chromosomes, 2C", cx, hc - 28, {color:P.green});
      S.draw.label(c, NAMES[p], 10, 16, {color:P.mat, align:"left", size:13});
      /* légende */
      S.draw.line(c, 12, hc - 10, 28, hc - 10, MAT, 3.5); S.draw.text(c, "maternel", 33, hc - 10, {size:11, color:"#5f6b7a", align:"left"}); S.draw.line(c, W - 78, hc - 10, W - 62, hc - 10, PAT, 3.5); S.draw.text(c, "paternel", W - 57, hc - 10, {size:11, color:"#5f6b7a", align:"left"});
      /* frise du cycle + courbe d'ADN */
      var fx0 = 34, fx1 = W - 14, fy0 = hc + 22, fy1 = H - 26, bw = (fx1 - fx0) / 7;
      tl = {x0:fx0, x1:fx1, y0:fy0 - 14, y1:H};
      var bands = ["#dbe7fb", "#fde9c4", "#cfe9de", "#e6dcfa", "#e6dcfa", "#e6dcfa", "#e6dcfa"];
      for (i = 0; i < 7; i++){
        ctx.fillStyle = bands[i]; ctx.globalAlpha = i === p ? 1 : 0.75; ctx.fillRect(fx0 + i * bw, fy0, bw - 1, fy1 - fy0); ctx.globalAlpha = 1;
        S.draw.text(c, SHORT[i], fx0 + (i + 0.5) * bw, fy1 + 11, {size:11, color:i === p ? P.ink : "#5f6b7a", weight:i === p ? 800 : 700});
      }
      S.draw.text(c, "interphase", fx0 + 1.5 * bw, fy0 - 7, {size:10, color:"#5f6b7a"}); S.draw.text(c, "mitose", fx0 + 5 * bw, fy0 - 7, {size:10, color:"#5f6b7a"});
      function Y(v){ return fy1 - (v / 5.4) * (fy1 - fy0); }
      S.draw.text(c, "4C", fx0 - 9, Y(4), {size:10, color:"#5f6b7a"}); S.draw.text(c, "2C", fx0 - 9, Y(2), {size:10, color:"#5f6b7a"});
      ctx.save(); ctx.strokeStyle = P.green; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath();
      var pts = [[0, 2], [1, 2], [2, 4], [6, 4], [6.55, 4], [6.99, 2]];
      pts.forEach(function(q, j){ var xq = fx0 + q[0] * bw, yq = Y(q[1]); j ? ctx.lineTo(xq, yq) : ctx.moveTo(xq, yq); }); ctx.stroke(); ctx.restore();
      S.draw.text(c, "ADN par noyau", fx1 - 2, fy1 - 8, {size:10, color:P.green, align:"right"});
      var ux = fx0 + u * bw; S.draw.line(c, ux, fy0 - 3, ux, fy1 + 2, P.red, 2); S.draw.dot(c, ux, fy0 - 3, 5.5, P.red);
      /* compteurs */
      var chr = p < 5 ? 6 : 12, chm = p === 0 ? 6 : p === 1 ? 6 + Math.round(6 * f) : 12, dna = p === 0 ? "2C" : p === 1 ? S.fmt(2 + 2 * f, 1) + "C" : p < 6 ? "4C" : (f < 0.55 ? "4C" : "2C par cellule fille");
      if (p === 6 && f >= 0.55) chr = "6 + 6";
      ro.set(0, NAMES[p]); ro.set(1, chr); ro.set(2, chm === 12 && p >= 5 ? "12 (1 par chromosome)" : chm); ro.set(3, dna);
      var ok = GOALS[gi][1](u);
      ntD.set("<b>Défi " + (gi + 1) + "/" + GOALS.length + ".</b> " + GOALS[gi][0] + (ok ? " <b>Réussi !</b>" : ""), ok ? "ok" : "warn");
      nt.set("<b>" + NAMES[p] + ".</b> " + TXT[p], p === 5 ? "warn" : "");
    });
    c.pointer(function(type, e){
      if (!tl.x0 || e.y < tl.y0 || type === "move") return;
      if (type === "down" || type === "drag"){ lp.pause(); ph.set(Math.max(0, Math.min(6.99, (e.x - tl.x0) / (tl.x1 - tl.x0) * 7))); k.redraw(); }
    });
    c.cv.style.touchAction = "pan-y";
  }
});

SFA.sim({
  id:"b4-c10-adn", ch:"c10", tag:"Cycle animé · comptage",
  titre:"Le cycle et la quantité d'ADN : courbe, histogramme, comptage",
  resume:"Une cellule fait le tour de son cycle : ses chromosomes se dupliquent en phase S puis se séparent en mitose ; la courbe d'ADN suit. Puis compte les mitoses sur une lame pour retrouver la durée de M.",
  but:"Règle la durée de chaque phase. Glisse sur la roue ou sur la courbe (ou lance l'animation) pour suivre la cellule et sa quantité d'ADN. Sur la lame, touche les cellules en mitose, puis « Corriger » : ton comptage donne l'indice mitotique et la durée de M.",
  aRetenir:"La quantité d'ADN par noyau passe de 2C à 4C pendant la phase S (réplication : chaque chromosome forme deux chromatides), reste à 4C en G2 et en mitose, puis retombe à 2C quand les chromatides se séparent dans les deux cellules filles. Dans une population non synchronisée, la proportion de cellules dans une phase est proportionnelle à sa durée : indice mitotique = durée de M ÷ durée du cycle.",
  piege:"Ce n'est pas la mitose qui double l'ADN : c'est la phase S. La mitose est la phase la plus courte, d'où peu de cellules en mitose sur une lame. Modèle simplifié : 2n = 4 chromosomes ; on suppose les cellules réparties uniformément dans le cycle.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.0}); B4.adapt(c, 1.12, 0.78, 480);
    var c2 = k.canvas(0, {ratio:0.8}); B4.adapt(c2, 1.16, 0.62, 480);
    var g1 = k.slider("Durée de G1", 4, 16, 1, 10, "h", function(){ newSlide(); });
    var s = k.slider("Durée de S", 4, 12, 1, 8, "h", function(){ newSlide(); });
    var g2 = k.slider("Durée de G2", 2, 8, 1, 4, "h", function(){ newSlide(); });
    var m = k.slider("Durée de M (mitose)", 0.5, 3, 0.5, 2, "h", function(){ newSlide(); });
    var ro = k.readouts(["Durée du cycle", "Phase · ADN par noyau", "Indice mitotique réel", "Ton estimation de M"]);
    var nt = k.note("", ""), nd = k.note("", "");
    var st = {t:3, play:true, drag:null, geo:{}, cells:[], marked:{}, checked:false, score:0, tot:0, seed:1};
    var COL = [["#2f5fb3", "#7fa7e6"], ["#c0392b", "#ec8f84"]];
    function D(){ return [g1.value, s.value, g2.value, m.value]; }
    function T(){ var d = D(); return d[0] + d[1] + d[2] + d[3]; }
    function phase(t){ var d = D(), a = 0; for (var i = 0; i < 4; i++){ if (t < a + d[i] || i === 3) return {i:i, u:Math.max(0, Math.min(1, (t - a) / d[i]))}; a += d[i]; } }
    function dna(t){ var p = phase(t); return p.i === 0 ? 2 : p.i === 1 ? 2 + 2 * p.u : (p.i === 3 && p.u >= 0.999) ? 2 : 4; }
    function newSlide(){ st.seed++; var r = B4.rng(st.seed * 97 + 13), tt = T(); st.cells = []; st.marked = {}; st.checked = false;
      for (var i = 0; i < 100; i++) st.cells.push({t:r() * tt, a:r() * 6.28, jx:r() - 0.5, jy:r() - 0.5}); }
    newSlide();
    k.button("▶ / ❚❚ Animation", function(){ st.play = !st.play; }, true);
    k.button("Nouvelle lame", function(){ newSlide(); });
    k.button("Corriger mon comptage", function(){ if (st.checked) return; st.checked = true; st.tot++; var e = est(); if (e.miss === 0 && e.wrong === 0) st.score++; });
    function est(){ var tm = 0, mk = 0, ok = 0, wrong = 0; st.cells.forEach(function(cl, i){ var isM = phase(cl.t).i === 3; if (isM) tm++; if (st.marked[i]){ mk++; if (isM) ok++; else wrong++; } }); return {tm:tm, mk:mk, ok:ok, wrong:wrong, miss:tm - ok}; }
    var lp = k.loop(function(dt){ if (st.play && !st.drag) st.t = (st.t + dt * T() / 14) % T(); k.redraw(); }); lp.play();
    /* ---------- chromosomes ---------- */
    function chromo(x, y, len, ang, col, dup, cond, sep){
      var ctx = c.ctx; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = "round";
      var w = 2 + 4.5 * cond, gap = dup ? 3 + 2 * cond + (sep || 0) : 0;
      for (var q = 0; q < (dup ? 2 : 1); q++){
        var off = dup ? (q ? gap / 2 : -gap / 2) : 0;
        ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
        for (var z = 0; z <= 16; z++){ var u = z / 16 - 0.5, wig = (1 - cond) * Math.sin(z * 1.7 + q) * len * 0.12; var xx = off + wig + (dup && !sep ? Math.sign(off) * (1 - Math.abs(u) * 2) * -1.2 * cond : 0), yy = u * len * (0.55 + 0.45 * cond); z ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
      if (dup && !sep && cond > 0.3){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(0, -len * 0.08, 2.2, 0, 6.2832); ctx.fill(); }
      ctx.restore();
    }
    function cellView(cx, cy, R, t){
      var ctx = c.ctx, p = phase(t), i = p.i, u = p.u;
      var CH = [[0, 1.0, 0], [0, 1.0, 1], [1, 0.62, 0], [1, 0.62, 1]];   /* [paire, longueur, homologue] */
      if (i < 3){
        B4.ell(c, cx, cy, R, R * 0.9, "#fdf0ea", "#c97b63", 2.5);
        B4.ell(c, cx, cy, R * 0.55, R * 0.5, "#e7eefb", "#5a7bc0", 2);
        CH.forEach(function(ch, j){ var a = j * 1.57 + 0.5, x = cx + Math.cos(a) * R * 0.26, y = cy + Math.sin(a) * R * 0.22, dup = i >= 2 || (i === 1 && u > (j + 0.5) / 4);
          chromo(x, y, R * 0.58 * ch[1], a + 0.6, COL[ch[0]][ch[2]], dup, 0.12, 0); });
        if (i === 1){ S.draw.label(c, "réplication de l'ADN", cx, cy - R - 10, {color:"#8a6d1a", size:10}); }
      } else {
        var pinch = u > 0.75 ? (u - 0.75) / 0.25 : 0, el = u > 0.3 ? 1 + 0.25 * Math.min(1, (u - 0.3) / 0.45) : 1;
        ctx.save(); ctx.beginPath(); var rx = R * el, ry = R * 0.9 * (1 - 0.0 * pinch);
        for (var z = 0; z <= 60; z++){ var a2 = z / 60 * 6.2832, xx = Math.cos(a2) * rx, yy = Math.sin(a2) * ry * (1 - 0.78 * pinch * Math.pow(Math.cos(a2 * 0), 2) * Math.exp(-Math.pow(xx / (R * 0.35), 2))); z ? ctx.lineTo(cx + xx, cy + yy) : ctx.moveTo(cx + xx, cy + yy); }
        ctx.closePath(); ctx.fillStyle = "#fdf0ea"; ctx.fill(); ctx.strokeStyle = "#c97b63"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
        if (u < 0.3){ var fade = 1 - u / 0.3; ctx.save(); ctx.globalAlpha = fade; B4.ell(c, cx, cy, R * 0.55, R * 0.5, "rgba(231,238,251,.8)", "#5a7bc0", 2); ctx.restore(); }
        var cond = Math.min(1, u / 0.25);
        if (u >= 0.3){ ctx.save(); ctx.strokeStyle = "rgba(90,123,192,.35)"; ctx.lineWidth = 1; for (z = -3; z <= 3; z++){ ctx.beginPath(); ctx.moveTo(cx - rx * 0.9, cy); ctx.quadraticCurveTo(cx, cy + z * R * 0.18, cx + rx * 0.9, cy); ctx.stroke(); } ctx.restore(); }
        CH.forEach(function(ch, j){
          var len = R * 0.5 * ch[1], col = COL[ch[0]][ch[2]], yj = cy + (j - 1.5) * R * 0.42;
          if (u < 0.3){ var a = j * 1.57 + 0.5; chromo(cx + Math.cos(a) * R * 0.22 * (1 - cond * 0.3), cy + Math.sin(a) * R * 0.18, len, a + 0.6, col, true, cond, 0); }
          else if (u < 0.55){ chromo(cx, yj, len * 0.62, 0, col, true, 1, 0); }
          else { var sp = Math.min(1, (u - 0.55) / 0.2), dx = sp * rx * 0.62;
            chromo(cx - dx, yj, len * 0.62, 0.35 * sp, col, false, 1 - Math.max(0, (u - 0.85) / 0.15) * 0.8, 0); chromo(cx + dx, yj, len * 0.62, -0.35 * sp, col, false, 1 - Math.max(0, (u - 0.85) / 0.15) * 0.8, 0);
            if (u > 0.8){ ctx.save(); ctx.globalAlpha = (u - 0.8) / 0.2; B4.ell(c, cx - rx * 0.62, cy, R * 0.32, R * 0.55, null, "#5a7bc0", 2); B4.ell(c, cx + rx * 0.62, cy, R * 0.32, R * 0.55, null, "#5a7bc0", 2); ctx.restore(); } }
        });
        var sub = u < 0.3 ? "prophase" : u < 0.55 ? "métaphase" : u < 0.75 ? "anaphase" : "télophase et division";
        S.draw.label(c, sub, cx, cy - R - 10, {color:P.red, size:10});
      }
    }
    var PH = ["G1", "S", "G2", "M"], PC = ["#cbd5e1", "#f6d77a", "#9fdcb4", "#f3a3a3"];
    c.pointer(function(type, p){
      var g = st.geo;
      if (type === "down"){ st.drag = null;
        if (g.w && Math.abs(Math.hypot(p.x - g.w.x, p.y - g.w.y) - g.w.r) < 26) st.drag = "wheel";
        else if (g.ax && p.y > g.ax.T - 8 && p.y < g.ax.B + 12) st.drag = "curve"; }
      if ((type === "down" || type === "drag") && st.drag){ var tt = T();
        if (st.drag === "wheel"){ var a = Math.atan2(p.y - g.w.y, p.x - g.w.x) + Math.PI / 2; if (a < 0) a += 6.2832; st.t = a / 6.2832 * tt * 0.9999; }
        else st.t = Math.max(0, Math.min(tt * 0.9999, g.ax.ix(p.x))); }
      if (type === "up") st.drag = null;
      k.redraw();
    });
    c.cv.style.touchAction = "pan-y";
    c2.pointer(function(type, p){
      if (type !== "down" || st.checked || !st.geo.cs) return;
      var best = -1, bd = 1e9; st.geo.cs.forEach(function(q, i){ var d = Math.hypot(p.x - q[0], p.y - q[1]); if (d < bd){ bd = d; best = i; } });
      if (best >= 0 && bd < st.geo.cr * 1.3){ st.marked[best] = !st.marked[best]; k.redraw(); }
    });
    c2.cv.style.touchAction = "pan-y";
    function mini(x, y, r, t, ang){
      var ctx = c2.ctx, p = phase(t), i = p.i, u = p.u;
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      if (i < 3){ B4.ell(c2, 0, 0, r, r * 0.85, "#f7e4dc", "#c99a87", 1); var nr = r * (i === 0 ? 0.42 : i === 1 ? 0.48 : 0.54); B4.ell(c2, 0, 0, nr, nr * 0.9, "#9f86c8", null); var rr = B4.rng(Math.round(t * 100)); for (var q = 0; q < 5; q++) S.draw.dot(c2, (rr() - 0.5) * nr, (rr() - 0.5) * nr, 0.9, "#5b3f8a"); }
      else {
        var el = u > 0.3 ? 1.25 : 1; B4.ell(c2, 0, 0, r * el, r * 0.82, "#f7e4dc", "#c99a87", 1);
        ctx.strokeStyle = "#4a2d7a"; ctx.lineCap = "round"; ctx.lineWidth = 2;
        if (u < 0.3){ for (q = 0; q < 5; q++){ ctx.beginPath(); ctx.moveTo(-r * 0.35 + q * r * 0.15, -r * 0.3); ctx.quadraticCurveTo(-r * 0.2 + q * r * 0.1, 0, -r * 0.3 + q * r * 0.16, r * 0.3); ctx.stroke(); } }
        else if (u < 0.55){ ctx.lineWidth = 2.6; for (q = 0; q < 4; q++){ ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 0.45 + q * r * 0.3); ctx.lineTo(r * 0.12, -r * 0.45 + q * r * 0.3); ctx.stroke(); } }
        else if (u < 0.8){ var dx = r * (0.25 + 0.5 * (u - 0.55) / 0.25); ctx.lineWidth = 2.2; for (q = 0; q < 4; q++){ var yy = -r * 0.4 + q * r * 0.26; ctx.beginPath(); ctx.moveTo(-dx, yy); ctx.lineTo(-dx - r * 0.18, yy); ctx.moveTo(dx, yy); ctx.lineTo(dx + r * 0.18, yy); ctx.stroke(); } }
        else { B4.ell(c2, -r * 0.62, 0, r * 0.3, r * 0.42, "#9f86c8", null); B4.ell(c2, r * 0.62, 0, r * 0.3, r * 0.42, "#9f86c8", null); ctx.strokeStyle = "#c99a87"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -r * 0.82); ctx.lineTo(0, r * 0.82); ctx.stroke(); }
      }
      ctx.restore();
    }
    k.draw(function(){
      var d = D(), tt = T(), p = phase(st.t), wide = c.W >= 480, fs = wide ? 10.5 : 9.5;
      /* ---------- canevas 1 : roue, cellule, courbe ---------- */
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, top = H * 0.55, R = Math.min(W * 0.2, top * 0.4), wx = R + 22, wy = top / 2 + 4;
      st.geo.w = {x:wx, y:wy, r:R};
      var a0 = -Math.PI / 2, acc = 0;
      for (var i = 0; i < 4; i++){ var a1 = a0 + acc / tt * 6.2832, a2 = a0 + (acc + d[i]) / tt * 6.2832; ctx.beginPath(); ctx.arc(wx, wy, R, a1, a2); ctx.strokeStyle = PC[i]; ctx.lineWidth = 22; ctx.stroke();
        var am = (a1 + a2) / 2; S.draw.text(c, PH[i], wx + Math.cos(am) * R, wy + Math.sin(am) * R, {size:11, color:"#13233a", weight:800}); acc += d[i]; }
      var am2 = a0 + st.t / tt * 6.2832; S.draw.dot(c, wx + Math.cos(am2) * R, wy + Math.sin(am2) * R, 9, st.drag === "wheel" ? P.red : P.ink);
      S.draw.text(c, S.fmt(tt, 1) + " h", wx, wy - 6, {size:13, color:P.ink, weight:800}); S.draw.text(c, "t = " + S.fmt(st.t, 1) + " h", wx, wy + 10, {size:10, color:"#5f6b7a"});
      S.draw.text(c, "glisse sur la roue", wx, wy + R + 22, {size:9, color:"#5f6b7a"});
      var ccx = wx + R + 28 + (W - (wx + R + 28)) / 2, Rc = Math.min((W - wx - R - 40) / 2.8, top * 0.34);
      cellView(ccx, wy + 6, Rc, st.t);
      var dn = dna(st.t);
      S.draw.label(c, PH[p.i] + " · ADN = " + S.fmt(dn, 1) + " C", ccx, top - 8, {color:P.acc, size:fs});
      /* courbe d'ADN */
      var ax = S.draw.axes(c, {x0:0, x1:tt, y0:0, y1:5, xl:"temps (h)", yl:"ADN par noyau (C)", stepY:1, t:top + 20, l:40, b:30});
      st.geo.ax = ax; acc = 0;
      for (i = 0; i < 4; i++){ ctx.fillStyle = S.draw.tint(PC[i], 0.45); ctx.fillRect(ax.X(acc), ax.T, ax.X(acc + d[i]) - ax.X(acc), ax.B - ax.T); S.draw.text(c, PH[i], ax.X(acc + d[i] / 2), ax.B - 9, {size:9.5, color:"#2c3a4e"}); acc += d[i]; }
      S.draw.fn(c, ax, function(x){ return x >= tt - 1e-6 ? 2 : dna(x); }, P.acc, 3);
      S.draw.line(c, ax.X(st.t), ax.T, ax.X(st.t), ax.B, P.ink, 1.3, [3, 3]); S.draw.dot(c, ax.X(st.t), ax.Y(dn), 7.5, st.drag === "curve" ? P.red : P.violet);
      /* ---------- canevas 2 : lame ---------- */
      c2.clear(); var x2 = c2.ctx, W2 = c2.W, H2 = c2.H, cols = 10, rows = 10, sideW = wide ? W2 * 0.3 : 0, lw = W2 - sideW - 12, lh = wide ? H2 - 34 : H2 * 0.64, cwid = lw / cols, chh = lh / rows, cr = Math.min(cwid, chh) * 0.36;
      S.draw.rrect(c2, 4, 22, lw + 4, lh + 4, 8); x2.fillStyle = "#fbf5f2"; x2.fill();
      S.draw.text(c2, "Lame (100 cellules) : touche celles qui sont en mitose", 6, 10, {size:fs, color:P.ink, align:"left"});
      st.geo.cs = []; st.geo.cr = cr;
      st.cells.forEach(function(cl, j){ var x = 6 + (j % cols + 0.5 + cl.jx * 0.25) * cwid, y = 24 + (Math.floor(j / cols) + 0.5 + cl.jy * 0.25) * chh; mini(x, y, cr, cl.t, cl.a); st.geo.cs.push([x, y]);
        var isM = phase(cl.t).i === 3;
        if (st.marked[j]){ x2.beginPath(); x2.arc(x, y, cr * 1.25, 0, 6.2832); x2.strokeStyle = st.checked ? (isM ? P.green : P.red) : P.acc; x2.lineWidth = 2.2; x2.stroke(); }
        else if (st.checked && isM){ x2.beginPath(); x2.arc(x, y, cr * 1.25, 0, 6.2832); x2.strokeStyle = P.amber; x2.lineWidth = 2; x2.setLineDash([3, 2]); x2.stroke(); x2.setLineDash([]); } });
      /* répartition attendue vs comptée */
      var e = est(), bx0 = wide ? lw + 20 : 8, by0 = wide ? 30 : 30 + lh + 8, bW = wide ? W2 - bx0 - 8 : W2 - 16, bH = wide ? H2 - 44 : H2 - by0 - 6;
      var fr = d.map(function(x){ return x / tt; }), cnt = [0, 0, 0, 0]; st.cells.forEach(function(cl){ cnt[phase(cl.t).i]++; });
      S.draw.text(c2, "% de cellules par phase", bx0, by0 - 4, {size:fs - 0.5, color:"#5f6b7a", align:"left"});
      var bwid = bW / 4;
      for (i = 0; i < 4; i++){ var hh = (bH - 34) * fr[i], xb = bx0 + i * bwid + 4; x2.fillStyle = PC[i]; x2.fillRect(xb, by0 + (bH - 22) - hh, bwid - 8, hh);
        S.draw.text(c2, PH[i], xb + (bwid - 8) / 2, by0 + bH - 12, {size:fs - 1, color:"#2c3a4e"}); S.draw.text(c2, S.fmt(fr[i] * 100, 0) + " %", xb + (bwid - 8) / 2, by0 + bH + 0, {size:fs - 1, color:"#5f6b7a", weight:600});
        if (st.checked){ var hc = (bH - 34) * cnt[i] / 100; S.draw.line(c2, xb - 2, by0 + (bH - 22) - hc, xb + bwid - 6, by0 + (bH - 22) - hc, P.ink, 2); } }
      /* lectures */
      var estM = e.mk / 100 * tt;
      ro.set(0, S.fmt(tt, 1) + " h"); ro.set(1, PH[p.i] + " · " + S.fmt(dn, 1) + " C"); ro.set(2, S.fmt(fr[3] * 100, 1) + " % (" + e.tm + " sur la lame)"); ro.set(3, e.mk ? S.fmt(estM, 2) + " h (réel " + S.fmt(d[3], 1) + " h)" : "—");
      var msg = p.i === 0 ? "G1 : la cellule grandit ; chaque chromosome n'a qu'une chromatide (2C)." : p.i === 1 ? "Phase S : l'ADN se réplique, chaque chromosome forme deux chromatides : de 2C à 4C." : p.i === 2 ? "G2 : chromosomes à deux chromatides (4C), la cellule se prépare à la mitose." : "Mitose : les chromosomes se condensent, s'alignent, puis les chromatides sœurs se séparent ; chaque cellule fille repart avec 2C.";
      nt.set(msg + " La mitose dure " + S.fmt(d[3], 1) + " h sur " + S.fmt(tt, 1) + " h : on s'attend à ≈ " + S.fmt(fr[3] * 100, 0) + " cellules sur 100 en mitose.", "");
      if (st.checked) { var good = e.miss === 0 && e.wrong === 0;
        nd.set("<b>Correction.</b> Tu as marqué " + e.mk + " cellules : " + e.ok + " en mitose (cercle vert), " + e.wrong + " erreur(s) (rouge), " + e.miss + " oubliée(s) (pointillés). Indice mitotique compté = " + e.mk + " %, durée de M ≈ " + e.mk + " ÷ 100 × " + S.fmt(tt, 1) + " h = " + S.fmt(estM, 2) + " h. " + (good ? "<b>Comptage parfait !</b>" : "Sur une seule lame, le hasard fait aussi varier le résultat.") + " Score : " + st.score + " / " + st.tot + ".", good ? "ok" : "warn"); }
      else nd.set("<b>Défi.</b> Touche toutes les cellules en mitose (chromosomes visibles, alignés ou séparés, ou deux noyaux en train de se séparer) puis « Corriger mon comptage ». Marquées : " + e.mk + ".", "warn");
    });
  }
});

SFA.sim({
  id:"b4-c10-cancer", ch:"c10", tag:"Tissu vivant · modèle",
  titre:"Perdre le contrôle du cycle : naissance d'une tumeur",
  resume:"Un tissu en équilibre accueille quelques cellules altérées : regarde-les se multiplier (ou disparaître) selon les divisions et la mort cellulaire.",
  but:"Règle la durée du cycle, la part de cellules qui se divisent et l'apoptose, ou choisis un scénario. Le tissu vit en direct (le hasard joue) ; clique sur une cellule saine pour la remplacer par une cellule altérée.",
  aRetenir:"Dans un tissu normal, divisions et mort cellulaire (apoptose) s'équilibrent. Un oncogène activé pousse davantage de cellules à se diviser ; un gène suppresseur de tumeur muté (comme p53) supprime les freins : les cellules anormales ne s'arrêtent plus ni ne meurent. Quand les divisions dépassent la mort, la population croît exponentiellement, d'abord sans symptôme.",
  piege:"Une cellule cancéreuse ne se divise pas forcément plus vite : souvent c'est la proportion de cellules qui continuent à se diviser, ou qui échappent à la mort, qui change. Modèle simplifié : croissance exponentielle sans limite ni évolution. Une tumeur demande des années pour devenir détectable.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.12});
    var T = k.slider("Durée du cycle", 12, 96, 6, 48, "h");
    var g = k.slider("Cellules qui se divisent", 0, 100, 1, 10, "%");
    var d = k.slider("Mort cellulaire (apoptose)", 0, 30, 0.5, 3.5, "% par jour");
    var ro = k.readouts(["Croissance nette des cellules altérées", "Doublement tous les", "Temps pour 10⁹ cellules", "Cellules altérées dans le tissu"]);
    var nt = k.note("", "");
    var COLS = 18, ROWS = 10, slots = [], nb = [], ghosts = [], hist = [], tm = 0, rnd = B4.rng(7), sd = 7, running = true, geo = {};
    function reset(){
      sd += 11; rnd = B4.rng(sd); slots = []; ghosts = []; hist = []; tm = 0;
      for (var i = 0; i < COLS * ROWS; i++) slots.push(rnd() < 0.72 ? {t:0, b:-9} : null);
      for (var q = 0; q < COLS * ROWS; q++){ var r = Math.floor(q / COLS), cc = q % COLS, a = [];
        [[-1, 0], [1, 0], [r % 2 ? 0 : -1, -1], [r % 2 ? 1 : 0, -1], [r % 2 ? 0 : -1, 1], [r % 2 ? 1 : 0, 1]].forEach(function(o){ var x = cc + o[0], y = r + o[1]; if (x >= 0 && x < COLS && y >= 0 && y < ROWS) a.push(y * COLS + x); }); nb[q] = a; }
      var mid = Math.floor(ROWS / 2) * COLS + Math.floor(COLS / 2);
      [mid, mid + 1, mid - 1].forEach(function(s){ slots[s] = {t:1, b:0}; });
    }
    reset();
    function rates(){ return {b:g.value / 100 * Math.LN2 * 24 / T.value, dd:d.value / 100}; }
    function step(dt){
      var R = rates(), bn = 0.1 * Math.LN2 * 24 / 48, dn = 0.0347, order = [], i;
      for (i = 0; i < slots.length; i++) if (slots[i]) order.push(i);
      order.forEach(function(i){
        var s = slots[i]; if (!s) return; var pb = (s.t ? R.b : bn) * dt, pd = (s.t ? R.dd : dn) * dt;
        if (rnd() < pd){ ghosts.push({i:i, t:s.t, a:1}); slots[i] = null; return; }
        if (rnd() < pb){
          var free = nb[i].filter(function(j){ return !slots[j]; }), tgt = -1;
          if (free.length) tgt = free[Math.floor(rnd() * free.length)];
          else if (s.t){ var nn = nb[i].filter(function(j){ return slots[j] && !slots[j].t; }); if (nn.length){ tgt = nn[Math.floor(rnd() * nn.length)]; ghosts.push({i:tgt, t:0, a:1}); } }
          if (tgt >= 0) slots[tgt] = {t:s.t, b:tm};
        }
      });
      tm += dt;
    }
    function counts(){ var a = 0, n = 0; slots.forEach(function(s){ if (s){ if (s.t) a++; else n++; } }); return [a, n]; }
    var lp = k.loop(function(dt){
      var days = dt * 9, n = Math.ceil(days / 0.25); for (var q = 0; q < n; q++) step(days / n);
      ghosts.forEach(function(gh){ gh.a -= dt * 2.2; }); ghosts = ghosts.filter(function(gh){ return gh.a > 0; });
      var ct = counts(); if (!hist.length || tm - hist[hist.length - 1][0] >= 2) hist.push([tm, ct[0], ct[1]]);
      if (tm > 700 || ct[0] === 0 || ct[1] === 0) lp.pause();
      k.redraw();
    });
    lp.play();
    function sc(a, b, c2){ T.set(a); g.set(b); d.set(c2); reset(); lp.play(); }
    k.button("Tissu normal", function(){ sc(48, 10, 3.5); }, true);
    k.button("Oncogène activé", function(){ sc(48, 30, 3.5); });
    k.button("Suppresseur de tumeur muté", function(){ sc(48, 10, 1); });
    k.button("Les deux altérations", function(){ sc(48, 30, 1); });
    k.button("▶ / ❚❚", function(){ if (lp.running) lp.pause(); else lp.play(); });
    k.button("↺ Nouveau tissu", function(){ reset(); lp.play(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, th = H * 0.60, sp = Math.min((W - 16) / (COLS + 0.5), (th - 20) / (ROWS * 0.87 + 0.4)), r0 = sp * 0.43;
      var ox = (W - (COLS + 0.5) * sp) / 2 + sp * 0.5, oy = 12 + sp * 0.5;
      geo = {sp:sp, ox:ox, oy:oy};
      ctx.save(); S.draw.rrect(c, 4, 4, W - 8, th, 14); ctx.fillStyle = "#fbf3f1"; ctx.fill(); ctx.strokeStyle = "#e8d3cf"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      function pos(i){ var r = Math.floor(i / COLS), cc = i % COLS; return [ox + cc * sp + (r % 2 ? sp / 2 : 0), oy + r * sp * 0.87]; }
      slots.forEach(function(s, i){
        if (!s) return; var q = pos(i), young = Math.max(0, 1 - (tm - s.b) / 3);
        if (s.t){ S.draw.glow(c, q[0], q[1], r0 * 2.1, P.red, 0.25 + 0.25 * young); }
        ctx.beginPath(); ctx.arc(q[0], q[1], r0 * (1 + 0.25 * young), 0, 6.2832); ctx.fillStyle = s.t ? "#f4a79d" : "#c7d8f4"; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = s.t ? P.red : P.acc; ctx.stroke();
        ctx.beginPath(); ctx.arc(q[0] + (s.t ? 1 : 0), q[1], r0 * (s.t ? 0.5 : 0.36), 0, 6.2832); ctx.fillStyle = s.t ? "#7f1d12" : "#1f4b9e"; ctx.fill();
      });
      ghosts.forEach(function(gh){ var q = pos(gh.i); ctx.save(); ctx.globalAlpha = gh.a * 0.6; ctx.beginPath(); ctx.arc(q[0], q[1], r0 * (1.4 - 0.4 * gh.a), 0, 6.2832); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.restore(); });
      var ct = counts(), tot = COLS * ROWS;
      S.draw.label(c, "● saine", 12, th + 4 - 14, {color:P.acc, align:"left", size:11}); S.draw.label(c, "● altérée", 66, th + 4 - 14, {color:P.red, align:"left", size:11});
      S.draw.label(c, "jour " + S.fmt(tm, 0), W - 12, th + 4 - 14, {color:P.ink, align:"right", size:11});
      /* graphe */
      var gy0 = th + 20, gh = H - gy0 - 22, gx0 = 38, gx1 = W - 12, tmax = Math.max(120, Math.ceil(tm / 60) * 60 + 60);
      function X(t){ return gx0 + t / tmax * (gx1 - gx0); } function Y(v){ return gy0 + gh - v / tot * gh; }
      ctx.strokeStyle = "#e3e7ed"; ctx.lineWidth = 1; [0, 0.5, 1].forEach(function(f){ ctx.beginPath(); ctx.moveTo(gx0, Y(f * tot)); ctx.lineTo(gx1, Y(f * tot)); ctx.stroke(); S.draw.text(c, Math.round(f * 100) + " %", gx0 - 5, Y(f * tot), {size:10, color:"#5f6b7a", align:"right"}); });
      S.draw.text(c, "jours", gx1, gy0 + gh + 12, {size:10, color:"#5f6b7a", align:"right"}); S.draw.text(c, "part du tissu", gx0 + 2, gy0 - 8, {size:10, color:"#5f6b7a", align:"left"});
      [[1, P.red], [2, P.acc]].forEach(function(sr){ ctx.beginPath(); hist.forEach(function(h, j){ var x = X(h[0]), y = Y(h[sr[0]]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.strokeStyle = sr[1]; ctx.lineWidth = 2.4; ctx.stroke(); });
      var Rr = rates(), rn = Rr.b - Rr.dd, tt = rn > 0.0005 ? 9 * Math.LN10 / rn : Infinity;
      ro.set(0, (rn >= 0 ? "+" : "") + S.fmt(rn * 100, 1) + " % / jour"); ro.set(1, rn > 0.0005 ? S.fmt(Math.LN2 / rn, 0) + " jours" : "jamais");
      ro.set(2, isFinite(tt) ? S.fmt(tt / 365, 1) + " an (" + S.fmt(tt, 0) + " j)" : "jamais"); ro.set(3, ct[0] + " / " + tot);
      nt.set(rn > 0.0005 ? "Naissances (" + S.fmt(Rr.b * 100, 1) + " %/jour) > morts (" + S.fmt(Rr.dd * 100, 1) + " %/jour) : la population altérée double tous les " + S.fmt(Math.LN2 / rn, 0) + " jours et chasse peu à peu les cellules saines. Sans freins, une seule cellule atteindrait 10⁹ cellules en ≈ " + S.fmt(tt / 365, 1) + " an, sans symptôme." : rn >= -0.0005 ? "Naissances ≈ morts : le tissu reste en équilibre ; les cellules altérées ne gagnent pas du terrain (le hasard les fait pourtant parfois disparaître ou dériver)." : "Les morts dépassent les naissances : les cellules altérées s'éteignent.", rn > 0.0005 ? "warn" : "ok");
    });
    c.pointer(function(type, e){
      if (type !== "down" || !geo.sp) return; var best = -1, bd = 1e9;
      slots.forEach(function(s, i){ var r = Math.floor(i / COLS), cc = i % COLS, x = geo.ox + cc * geo.sp + (r % 2 ? geo.sp / 2 : 0), y = geo.oy + r * geo.sp * 0.87, dd2 = Math.pow(x - e.x, 2) + Math.pow(y - e.y, 2); if (dd2 < bd){ bd = dd2; best = i; } });
      if (best >= 0 && bd < Math.pow(geo.sp * 0.6, 2)){ slots[best] = {t:1, b:tm}; k.redraw(); if (!lp.running) lp.play(); }
    });
  }
});

SFA.sim({
  id:"b4-c10-chimio", ch:"c10", tag:"Médecine · défi",
  titre:"Chimiothérapie : cibler les cellules qui se divisent",
  resume:"Un médicament antimitotique frappe les cellules en division : tumeur, mais aussi moelle osseuse, intestin, cheveux. Trouve le bon réglage.",
  but:"Le patient reçoit ses cures par perfusion (le calendrier défile en accéléré). Dans chaque loupe, les cellules qui se divisent (chromosomes visibles) sont touchées par le médicament (points violets) ; celles qui ne se divisent pas, comme les neurones, sont peu touchées. Les cheveux tombent quand les follicules pileux sont atteints, puis repoussent. Règle la dose, l'intervalle et le nombre de cures ; glisse sur le calendrier pour lire l'état des tissus à un jour donné. Défi : tumeur sous 5 % de sa taille de départ sans que la moelle osseuse descende sous 40 %.",
  aRetenir:"Un médicament antimitotique atteint surtout les cellules qui se divisent : cellules cancéreuses, mais aussi cellules saines à renouvellement rapide (moelle osseuse, muqueuse intestinale, follicules pileux), d'où fatigue et infections (moins de globules blancs), nausées, perte de cheveux. Les cellules qui ne se divisent pas (neurones) sont peu touchées. On espace les cures pour laisser les tissus sains se régénérer entre deux cures.",
  piege:"Modèle illustratif en échelles relatives : les valeurs numériques ne sont pas celles d'un traitement réel. Aucune conclusion médicale à en tirer. Les effets indésirables sont temporaires : moelle, intestin et cheveux se renouvellent après le traitement.",
  build:function(k, S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.7, 612 / Math.max(300, window.innerWidth - 56)) : 1.22});
    var day = 0, auto = true, hold = 0, T = 0, scrub = false, gx = null, res = null;
    function restart(){ res = null; day = 0; auto = true; hold = 0; }
    var dose = k.slider("Dose du médicament", 10, 100, 5, 70, "%", restart);
    var dt = k.slider("Intervalle entre deux cures", 7, 28, 7, 21, "jours", restart);
    var n = k.slider("Nombre de cures", 1, 8, 1, 4, "", restart);
    k.button("▶ Rejouer", function(){ restart(); });
    var ro = k.readouts(["Tumeur à la fin", "Moelle osseuse (minimum)", "Intestin (minimum)", "Follicules pileux (minimum)"]);
    var ntD = k.note("", ""); var nt = k.note("", "");
    var TIS = [
      {n:"Tumeur", s:"tumeur", g:0.8, col:"#b8352a", tumor:true},
      {n:"Moelle osseuse", s:"moelle osseuse", g:0.5, h:0.15, col:"#7b4bc4"},
      {n:"Intestin", s:"intestin", g:0.4, h:0.12, col:"#c98a12"},
      {n:"Follicules pileux", s:"cheveux", g:0.5, h:0.06, col:"#2b8a83"},
      {n:"Neurones", s:"neurones", g:0, h:0.1, col:"#5f6b7a"}
    ];
    function TMf(){ return Math.max(140, Math.ceil(((n.value - 1) * dt.value + 70) / 10) * 10); }
    /* modèle (pas de 0,25 jour) : à chaque cure a ← a·(1 − g·E), E = dose/(dose + 10) ; tumeur : ×e^(0,03 t) ; tissus sains : da/dt = h·(1 − a) */
    function sim(ti, TM){
      var E = dose.value / (dose.value + 10), a = 1, pts = [], tm = 1, next = 0, cnt = 0, h = 0.25;
      for (var t = 0; t <= TM + 1e-9; t += h){
        if (cnt < n.value && t >= next - 1e-9){ a *= 1 - ti.g * E; cnt++; next += dt.value; }
        if (ti.tumor) a *= Math.exp(0.03 * h); else a += ti.h * (1 - a) * h;
        pts.push(a); tm = Math.min(tm, a);
      }
      return {pts:pts, min:tm, end:a};
    }
    function at(r, t){ return r.pts[Math.max(0, Math.min(r.pts.length - 1, Math.round(t / 0.25)))]; }
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    function sinceCure(t){ var best = 1e9; for (var q = 0; q < n.value; q++){ var d0 = q * dt.value; if (t >= d0) best = Math.min(best, t - d0); } return best; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return; var inG = p.x > gx.L - 8 && p.x < gx.R + 8 && p.y > gx.T - 10 && p.y < gx.B + 16;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; }
      if ((t === "down" || t === "drag") && scrub){ day = Math.max(0, Math.min(gx.TM, (p.x - gx.L) / (gx.R - gx.L) * gx.TM)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#eef3f4"); g.addColorStop(1, "#dbe5e7"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      ctx.fillStyle = "rgba(120,170,170,.18)"; ctx.fillRect(0, fy * 0.62, W, 5);
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#c3cdd0"); gf.addColorStop(1, "#dfe5e7"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, fy - 5, W, 5);
    }
    function chair(ctx, hip, h, fy){
      var col = "#5e7f8f";
      D.shadow(ctx, hip[0] + 0.1 * h, fy + 2, 0.42 * h, 0.04 * h, 0.35);
      F.seg(ctx, [hip[0] - 0.05 * h, hip[1] + 0.06 * h], [hip[0] - 0.28 * h, hip[1] - 0.42 * h], 0.11 * h, 0.1 * h, col, false);
      F.seg(ctx, [hip[0] - 0.1 * h, hip[1] + 0.07 * h], [hip[0] + 0.3 * h, hip[1] + 0.05 * h], 0.1 * h, 0.09 * h, col, false);
      F.seg(ctx, [hip[0] + 0.32 * h, hip[1] + 0.08 * h], [hip[0] + 0.5 * h, hip[1] + 0.2 * h], 0.07 * h, 0.06 * h, col, false);
      ctx.fillStyle = "#3d4a52"; ctx.fillRect(hip[0] - 0.02 * h, hip[1] + 0.1 * h, 0.04 * h, fy - hip[1] - 0.1 * h); ctx.fillRect(hip[0] - 0.12 * h, fy - 0.02 * h, 0.3 * h, 0.02 * h);
    }
    function pole(ctx, x, top, fy, h, active, bag){
      D.shadow(ctx, x, fy + 2, 0.12 * h, 0.02 * h, 0.3);
      F.seg(ctx, [x, fy], [x, top], 0.022 * h, 0.022 * h, "#aab3bc", false);
      F.seg(ctx, [x - 0.1 * h, fy], [x + 0.1 * h, fy], 0.02 * h, 0.02 * h, "#7f8992", false);
      F.seg(ctx, [x, top + 0.01 * h], [x + 0.07 * h, top + 0.01 * h], 0.012 * h, 0.012 * h, "#aab3bc", false);
      var bx = x + 0.07 * h, by = top + 0.03 * h, bw = 0.09 * h, bh = 0.15 * h;
      var lv = by + bh * (1 - 0.85 * bag);
      ctx.save(); D.rr(ctx, bx - bw / 2, by, bw, bh, 6); ctx.clip(); ctx.fillStyle = "rgba(150,110,210,.75)"; ctx.fillRect(bx - bw / 2, lv, bw, by + bh - lv); ctx.restore();
      var gb = ctx.createLinearGradient(bx - bw / 2, 0, bx + bw / 2, 0); gb.addColorStop(0, "rgba(255,255,255,.65)"); gb.addColorStop(0.3, "rgba(255,255,255,.12)"); gb.addColorStop(1, "rgba(255,255,255,.4)");
      D.rr(ctx, bx - bw / 2, by, bw, bh, 6); ctx.fillStyle = gb; ctx.fill(); ctx.strokeStyle = "rgba(110,120,135,.8)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(220,230,240,.9)"; D.rr(ctx, bx - 0.012 * h, by + bh, 0.024 * h, 0.05 * h, 3); ctx.fill(); ctx.strokeStyle = "rgba(110,120,135,.7)"; ctx.stroke();
      if (active){ var u = (T * 2.2) % 1; D.ball(ctx, bx, by + bh + 0.01 * h + u * 0.035 * h, 2.2, "#8a5ad0"); }
      return [bx, by + bh + 0.05 * h];
    }
    function loupe(ctx, x, y, r, ti, lev, drug, idx){
      D.shadow(ctx, x + 3, y + r + 5, r * 0.8, r * 0.12, 0.25);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var bgc = ["#f3d6d2", "#f4dede", "#f6e4cc", "#f1e2d4", "#e9edf3"][idx], g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, D.sh(bgc, 0.4)); g.addColorStop(1, D.sh(bgc, -0.12)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      var cr = r * (idx === 0 ? 0.16 : 0.15), nMax = idx === 4 ? 3 : idx === 0 ? 22 : 18, shown = Math.round(nMax * Math.min(1.25, lev)), j;
      if (idx === 4){
        for (j = 0; j < 3; j++){ var nx = x + (j - 1) * r * 0.55, ny = y + (j % 2 ? 0.25 : -0.2) * r; ctx.strokeStyle = "#8a96a8"; ctx.lineWidth = 1.6;
          for (var d = 0; d < 6; d++){ var an = d * 1.05 + j; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx + Math.cos(an) * r * 0.25, ny + Math.sin(an) * r * 0.3, nx + Math.cos(an + 0.3) * r * 0.5, ny + Math.sin(an + 0.3) * r * 0.5); ctx.stroke(); }
          D.ball(ctx, nx, ny, r * 0.12, "#9aa8bc"); }
      } else if (idx === 3){
        /* follicule pileux : bulbe et tige du cheveu */
        var hw = r * 0.16 * Math.max(0.15, lev); ctx.fillStyle = "#6b4a2e"; ctx.fillRect(x - hw / 2, y - r, hw, r * 1.1);
        for (j = 0; j < shown; j++){ var a2 = (j / nMax) * 6.2832, rr2 = r * (0.22 + 0.12 * (j % 3)); var px = x + Math.cos(a2) * rr2, py = y + r * 0.35 + Math.sin(a2) * rr2 * 0.6; cellDraw(ctx, px, py, cr * 0.8, ti, j, drug); }
      } else {
        for (j = 0; j < shown; j++){ var hx = hash(j + idx * 50), hy = hash(j + idx * 50 + 21), cols = idx === 2 ? 1 : 0;
          var px2, py2; if (idx === 2){ var u = j / nMax; px2 = x - r * 0.75 + u * r * 1.5; py2 = y + Math.sin(u * 6.2832 * 1.5) * r * 0.4; } else { var ang = hx * 6.2832, rad = Math.sqrt(hy) * r * 0.82; px2 = x + Math.cos(ang) * rad; py2 = y + Math.sin(ang) * rad; }
          cellDraw(ctx, px2, py2, cr, ti, j + idx * 50, drug); }
      }
      /* médicament */
      if (drug > 0){ var nd = Math.round(6 * drug); for (j = 0; j < nd; j++){ var u2 = (T * 0.5 + hash(j + 7)) % 1; D.ball(ctx, x - r + hash(j + 3) * 2 * r, y - r + u2 * 2 * r, 2.2, "#8a6cc0", 0.75); } }
      ctx.restore();
      ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
    }
    function cellDraw(ctx, x, y, r, ti, j, drug){
      var cyc = hash(j + 911) < ti.g, mit = cyc && ((T * 0.35 + hash(j + 31)) % 1) < 0.35, hit = cyc && drug > 0.15 && hash(j + 501) < 0.7;
      var base = ti.tumor ? "#c97a86" : "#e7b6a8";
      if (hit){ ctx.save(); ctx.globalAlpha = 0.5; D.ball(ctx, x, y, r * 0.8, "#9a9aa4"); ctx.restore(); return; }
      D.ball(ctx, x, y, r, base);
      if (mit){ ctx.strokeStyle = "#5a2a6a"; ctx.lineWidth = Math.max(1, r * 0.18); for (var q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.moveTo(x + q * r * 0.35, y - r * 0.4); ctx.lineTo(x + q * r * 0.35, y + r * 0.4); ctx.stroke(); } }
      else { ctx.fillStyle = ti.tumor ? "#5a2440" : "#6a3a4a"; ctx.beginPath(); ctx.arc(x, y, r * (ti.tumor ? 0.5 : 0.38), 0, 6.2832); ctx.fill(); }
    }
    var hairs = [];
    function verdict(){ var e = res[0].end, mn = res[0].min, mo = res[1].min, nc = n.value;
      if (e < 0.05 && mo >= 0.4) return ["Objectif atteint : tumeur sous 5 %, moelle préservée", "#1d6a4f"];
      if (e < 0.05) return ["Tumeur très réduite, mais la moelle est trop atteinte", "#a3281a"];
      if (e > mn * 1.5) return [nc + (nc > 1 ? " cures ne suffisent pas" : " cure ne suffit pas") + " : la tumeur repousse", "#a3281a"];
      return [nc + (nc > 1 ? " cures" : " cure") + " : la tumeur régresse mais reste au-dessus de 5 %", "#9a5208"]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, TM = TMf(), i;
      if (!res) res = TIS.map(function(ti){ return sim(ti, TM); });
      day = Math.min(day, TM);
      var lev = TIS.map(function(ti, j){ return at(res[j], day); }), sc = sinceCure(day), drug = sc < 3 ? Math.max(0, 1 - sc / 3) : 0;
      c.clear();
      var gH = mob ? 222 : 248, gy = H - gH - 8, banH = mob ? 64 : 62;
      var lpH = mob ? 104 : 0, sceneB = gy - 10 - lpH, sceneW = mob ? W : W * 0.6;
      room(ctx, W, H, sceneB);
      /* ---------- gros plan du patient : fauteuil, perfusion derrière ---------- */
      var ph = mob ? Math.min(310, (sceneB - banH - 10) * 1.42) : Math.min(430, (sceneB - banH - 10) * 1.3), hip = [mob ? W * 0.44 : sceneW * 0.52, banH + 10 + 0.44 * ph];
      ctx.save(); ctx.beginPath(); ctx.rect(0, banH, sceneW, sceneB - banH); ctx.clip();
      var J = F.pose({x: hip[0], y: hip[1], h: ph, torso: -0.5, head: 0.25, legN: [1.25, 0.95], legF: [1.2, 0.9], armN: [0.55, 1.0], armF: [0.4, 1.05], footN: 0, footF: 0});
      var poleX = Math.max(30, hip[0] - 0.42 * ph), drip = pole(ctx, poleX, banH + 14, sceneB + 40, ph, drug > 0.2, drug > 0 ? 0.4 + 0.6 * (1 - drug) : 0.1);
      chair(ctx, hip, ph, sceneB + 200);
      var hairK = Math.max(0, Math.min(1, (lev[3] - 0.55) / 0.35)), prev = at(res[3], Math.max(0, day - 1.5)), losing = lev[3] < prev - 0.002;
      F.draw(ctx, J, {shirt: "#8fb3c2", pants: "#4f6470", hair: "#5a3a26", hairK: hairK, skin: "#e6b896", shoe: "#5b6470"});
      /* mèches tombées sur les épaules et mèches qui tombent */
      var lost = Math.round((1 - hairK) * 14), sh0 = J.sho;
      for (i = 0; i < lost; i++){ var hx = sh0[0] - 0.05 * ph + hash(i + 40) * 0.13 * ph, hy = sh0[1] + 0.02 * ph + hash(i + 80) * 0.06 * ph, ha = hash(i + 120) * 3;
        ctx.strokeStyle = "rgba(90,58,38,.85)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + Math.cos(ha) * 6, hy + Math.sin(ha) * 4 - 3, hx + Math.cos(ha + 0.6) * 11, hy + Math.sin(ha + 0.6) * 6); ctx.stroke(); }
      if (losing && hairK < 1 && hairK > 0 && Math.random() < 0.25) hairs.push({x: J.head[0] + (Math.random() - 0.5) * J.L.hr * 1.4, y: J.head[1] - J.L.hr * 0.5, t: 0});
      hairs.forEach(function(hh){ var yy = hh.y + hh.t * 0.18 * ph, xx = hh.x + Math.sin(hh.t * 5) * 4; ctx.strokeStyle = "rgba(90,58,38," + (0.9 * (1 - hh.t)) + ")"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 5, yy + 3, xx + 9, yy - 1); ctx.stroke(); });
      var b1 = [drip[0], drip[1] + 0.1 * ph], b2 = [J.wN[0] - 0.05 * ph, J.wN[1] - 0.22 * ph], p3 = [J.wN[0] - 0.01 * ph, J.wN[1]];
      ctx.strokeStyle = "rgba(160,170,185,.9)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(drip[0], drip[1]); ctx.bezierCurveTo(b1[0], b1[1], b2[0], b2[1], p3[0], p3[1]); ctx.stroke();
      if (drug > 0.2){ for (i = 0; i < 3; i++){ var u = (T * 0.7 + i / 3) % 1, m = 1 - u; D.ball(ctx, m * m * m * drip[0] + 3 * m * m * u * b1[0] + 3 * m * u * u * b2[0] + u * u * u * p3[0], m * m * m * drip[1] + 3 * m * m * u * b1[1] + 3 * m * u * u * b2[1] + u * u * u * p3[1], 2.4, "#8a6cc0"); } }
      ctx.fillStyle = "#f4f6f8"; ctx.fillRect(J.wN[0] - 0.03 * ph, J.wN[1] - 0.012 * ph, 0.05 * ph, 0.024 * ph);
      ctx.restore();
      if (!mob){ ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(sceneW, banH, 1, sceneB - banH); }
      /* ---------- cinq loupes ---------- */
      var Lp = [], r0;
      if (mob){ var cwl = (W - 12) / 5; r0 = Math.min(27, cwl / 2 - 6); for (i = 0; i < 5; i++) Lp.push([6 + cwl * (i + 0.5), sceneB + 10 + 18 + r0]); }
      else { var gx0 = sceneW + 6, gw2 = W - gx0 - 6, top0 = banH + 8, rowH = (sceneB - top0) / 3; r0 = Math.min(gw2 / 4 - 8, rowH / 2 - 22);
        [[0.25, 0], [0.75, 0], [0.25, 1], [0.75, 1], [0.5, 2]].forEach(function(q){ Lp.push([gx0 + gw2 * q[0], top0 + rowH * (q[1] + 0.5) + 4]); }); }
      TIS.forEach(function(ti, j){ var L = Lp[j], v = lev[j];
        loupe(ctx, L[0], L[1], r0, ti, v, ti.g > 0 ? drug : 0, j);
        var nm = j === 1 ? "moelle" : ti.s, ty = L[1] - r0 - 11, tw = D.tw(ctx, nm, 12, 800);
        if (!mob){ ctx.fillStyle = ti.col; ctx.beginPath(); ctx.arc(L[0] - tw / 2 - 7, ty, 3.5, 0, 6.2832); ctx.fill(); }
        D.T(ctx, nm, L[0] + (mob ? 0 : 3), ty, {s: 12, w: 800, c: "#2b3644", halo: "rgba(255,255,255,.8)"});
        D.T(ctx, S.fmt(v * 100, 0) + " %", L[0], L[1] + r0 + 11, {s: 13, w: 800, c: j === 1 && v < 0.4 ? "#a3281a" : "#13233a", halo: "rgba(255,255,255,.85)"}); });
      /* ---------- bandeau du haut : jour et verdict ---------- */
      D.card(ctx, 8, 8, W - 16, banH - 6, {r: 12, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, "jour " + S.fmt(day, 0) + " · " + (drug > 0.2 ? "cure en cours" : "entre deux cures") + " · tumeur : " + S.fmt(lev[0] * 100, 0) + " %", 20, 22, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var vd = verdict(), vs = mob ? 16 : 19; while (vs > 13 && D.tw(ctx, vd[0], vs, 800) > W - 40) vs -= 0.5;
      D.T(ctx, vd[0], 20, mob ? 45 : 44, {s: vs, w: 800, c: vd[1], a: "left"});
      /* ---------- calendrier et courbes (échelle linéaire) ---------- */
      var L0 = 46, Rr = W - 16, Tt = gy + (mob ? 44 : 44), Bb = gy + gH - 22; gx = {L: L0, R: Rr, T: Tt, B: Bb, TM: TM};
      D.card(ctx, 8, gy, W - 16, gH, {r: 10, fill: "rgba(255,255,255,.96)", stroke: false});
      var tmax = 1; res[0].pts.forEach(function(v){ tmax = Math.max(tmax, v); }); var ymax = Math.min(1.5, Math.ceil(tmax * 1.05 * 4) / 4);
      function X(t){ return L0 + t / TM * (Rr - L0); } function Y(v){ return Bb - Math.min(v, ymax * 1.08) / ymax * (Bb - Tt); }
      var SH = [0, 1, 3];
      var lx = 18, ly = gy + 14; SH.forEach(function(j){ var ti = TIS[j], w = D.tw(ctx, ti.n, 12, 800) + 24; ctx.fillStyle = ti.col; ctx.fillRect(lx, ly - 1.5, 14, j === 0 ? 4 : 2.5); D.T(ctx, ti.n, lx + 18, ly, {s: 12, w: 800, c: "#2b3644", a: "left"}); lx += w + 8; });
      if (!mob) D.T(ctx, "glisse pour choisir le jour", Rr, gy + 14, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      ctx.strokeStyle = "#e6eaef"; ctx.lineWidth = 1; for (var gv = 0.25; gv <= ymax + 1e-9; gv += 0.25){ ctx.beginPath(); ctx.moveTo(L0, Y(gv)); ctx.lineTo(Rr, Y(gv)); ctx.stroke(); }
      [0, 0.5, 1, 1.5].forEach(function(v){ if (v <= ymax + 1e-9) D.T(ctx, S.fmt(v * 100, 0) + " %", L0 - 4, Y(v), {s: 12, w: 700, c: "#5f6b7a", a: "right"}); });
      ctx.fillStyle = "rgba(123,75,196,.06)"; ctx.fillRect(L0, Y(0.4), Rr - L0, Bb - Y(0.4));
      ctx.save(); ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; ctx.strokeStyle = "rgba(123,75,196,.7)"; ctx.beginPath(); ctx.moveTo(L0, Y(0.4)); ctx.lineTo(Rr, Y(0.4)); ctx.stroke(); ctx.strokeStyle = "rgba(184,53,42,.75)"; ctx.beginPath(); ctx.moveTo(L0, Y(0.05)); ctx.lineTo(Rr, Y(0.05)); ctx.stroke(); ctx.restore();
      var stp = TM > 200 ? 40 : 20; for (var q = 0; q * stp <= TM; q++){ if (X(q * stp) > Rr - 40) continue; D.T(ctx, String(q * stp), X(q * stp), Bb + 11, {s: 12, w: 700, c: "#5f6b7a"}); }
      D.T(ctx, "jours", Rr, Bb + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      for (q = 0; q < n.value; q++){ var xt = X(q * dt.value); ctx.fillStyle = "#7b4bc4"; ctx.beginPath(); ctx.moveTo(xt, Tt - 3); ctx.lineTo(xt - 5, Tt - 11); ctx.lineTo(xt + 5, Tt - 11); ctx.closePath(); ctx.fill(); }
      ctx.save(); ctx.beginPath(); ctx.rect(L0, Tt - 2, Rr - L0, Bb - Tt + 4); ctx.clip();
      [3, 1, 0].forEach(function(j){ var r = res[j], ti = TIS[j]; ctx.globalAlpha = j === 0 ? 1 : 0.85; ctx.strokeStyle = ti.col; ctx.lineWidth = j === 0 ? 3.6 : 2; ctx.lineJoin = "round"; ctx.beginPath(); for (var s2 = 0; s2 < r.pts.length; s2 += 4){ var xx = X(s2 * 0.25), yy = Y(r.pts[s2]); if (s2) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); });
      ctx.globalAlpha = 1; ctx.restore();
      var cx = X(day); ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, Tt - 2); ctx.lineTo(cx, Bb); ctx.stroke();
      SH.forEach(function(j){ if (lev[j] <= ymax) D.ball(ctx, cx, Y(lev[j]), j === 0 ? 5.5 : 4, TIS[j].col); });
      /* étiquettes au-dessus des lignes et au bout des courbes (sur fond blanc, par-dessus le curseur) */
      F.lab(ctx, "seuil moelle 40 %", L0 + 4, Y(0.4) - 12, {a: "left", dot: "#7b4bc4"}); F.lab(ctx, "objectif tumeur 5 %", L0 + 4, Y(0.05) - 12, {a: "left", dot: "#b8352a"});
      var ends = SH.map(function(j){ return {j: j, y: Math.max(Tt + (tmax > ymax ? 36 : 2), Y(res[j].end) - 12)}; }).sort(function(a, b){ return a.y - b.y; });
      for (i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 22) ends[i].y = ends[i - 1].y + 22;
      if (tmax > ymax){ var ix = -1; for (var k4 = 0; k4 < res[0].pts.length; k4++) if (res[0].pts[k4] > ymax){ ix = k4; break; } if (ix >= 0){ var xa = X(ix * 0.25); ctx.fillStyle = TIS[0].col; ctx.beginPath(); ctx.moveTo(xa, Tt - 8); ctx.lineTo(xa - 6, Tt + 2); ctx.lineTo(xa + 6, Tt + 2); ctx.closePath(); ctx.fill(); F.lab(ctx, "> 150 %", Math.min(Rr - 60, xa + 10), Tt + 14, {a: "left", dot: TIS[0].col}); } }
      ends.forEach(function(e){ F.lab(ctx, (e.j === 1 ? "moelle" : TIS[e.j].s) + " " + S.fmt(res[e.j].end * 100, 0) + " %", Rr - 2, Math.max(Tt + 2, e.y), {a: "right", dot: TIS[e.j].col}); });
      ro.set(0, S.fmt(res[0].end * 100, 0) + " % du départ"); ro.set(1, S.fmt(res[1].min * 100, 0) + " %"); ro.set(2, S.fmt(res[2].min * 100, 0) + " %"); ro.set(3, S.fmt(res[3].min * 100, 0) + " %");
      var win = res[0].end < 0.05 && res[1].min >= 0.4;
      ntD.set("<b>Défi.</b> Tumeur à moins de 5 % de sa taille de départ, moelle jamais sous 40 %. " + (win ? "<b>Objectif atteint.</b>" : res[0].end < 0.05 ? "Tumeur très réduite, mais la moelle est trop atteinte : espace les cures ou baisse la dose." : "Tumeur encore à " + S.fmt(res[0].end * 100, 0) + " % à la fin."), win ? "ok" : "warn");
      var msg = "La tumeur (dans ce modèle, 80 % de ses cellules sont en division) subit l'effet le plus fort ; les neurones, qui ne se divisent pas, sont peu touchés. ";
      if (res[1].min < 0.45) msg += "Moelle osseuse très atteinte (minimum " + S.fmt(res[1].min * 100, 0) + " %) : moins de globules blancs, risque d'infection. ";
      if (res[3].min < 0.5) msg += "Follicules pileux à " + S.fmt(res[3].min * 100, 0) + " % au plus bas : perte de cheveux, qui repoussent ensuite. ";
      if (res[0].end < 0.05) msg += "Tumeur très réduite."; else if (res[0].end > 1) msg += "La tumeur est repartie au-delà de sa taille de départ : traitement insuffisant."; else msg += "La tumeur régresse mais subsiste.";
      nt.set(msg, res[1].min < 0.45 ? "warn" : "");
    }
    k.draw(render);
    var Lp2 = k.loop(function(dts){ T += dts; hairs.forEach(function(hh){ hh.t += dts * 0.9; }); hairs = hairs.filter(function(hh){ return hh.t < 1; });
      if (auto){ var TM = TMf(); if (day >= TM){ hold += dts; if (hold > 2.5){ day = 0; hold = 0; } } else { var sc = sinceCure(day), rate = sc < 2.5 ? 2.5 : TM / 14; day = Math.min(TM, day + dts * rate); } }
      render(); });
    Lp2.play();
  }
});
