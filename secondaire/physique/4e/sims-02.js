/* Physique 4e · chapitre 2 · Accélération et mouvement rectiligne uniformément accéléré */
/* ---- Trois graphiques synchronisés (refaite le 12/12/2026 en « schéma 2D ») : un mobile sur un rail gradué, a(t), v(t) et x(t) tracés en direct ---- */
(function(){
/* --- aides de dessin, style « schéma 2D » / « labo épuré » (décision d'Enzo du 12/12/2026) --- */
var D = SFA.draw, P = D.palette, G = 9.8, PI2 = Math.PI * 2;
var INK = "#13233a", MUTED = "#5b6576", LINE = "#2b3646", SOFT = "#c9d1dc";
/* nombres : décimales fixes, virgule, signe −, espace insécable pour les milliers */
function F(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0, q = s.split("."), ip = q[0]; if (ip.length > 3) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + ip + (q[1] ? "," + q[1] : ""); }
function rnd(x, d){ var p = Math.pow(10, d || 0); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; }
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t){ return a + (b - a) * t; }
function ease(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function rgb(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; }
function shade(col, f){ return "rgb(" + rgb(col).map(function(v){ return Math.round(clamp(f < 0 ? v * (1 + f) : v + (255 - v) * f, 0, 255)); }).join(",") + ")"; }
function alpha(col, a){ var r = rgb(col); return "rgba(" + r[0] + "," + r[1] + "," + r[2] + "," + a + ")"; }
function lg(g, x0, y0, x1, y1, st){ var gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ gr.addColorStop(s[0], s[1]); }); return gr; }
function rr(g, x, y, w, h, r){ g.beginPath(); if (!(w > 0 && h > 0)) return; r = clamp(r || 0, 0, Math.min(w, h) / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function poly(g, pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); }
function seg(g, a, b, w, col, dash){ g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
function disc(g, x, y, r, fill){ if (!(r > 0)) return; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = fill; g.fill(); }
function TX(c, s, x, y, o){ D.text(c, s, x, y, o || {}); }
function textW(c, s, size, weight){ var g = c.ctx; g.save(); g.font = (weight || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var w = g.measureText(s).width; g.restore(); return w; }
/* étiquette de force : texte coloré sur fond blanc */
function tag(c, s, x, y, col, size, align){ TX(c, s, x, y, {size:size || 13, color:col, weight:800, align:align || "center", bg:"rgba(255,255,255,.94)"}); }
/* flèche de force nette (liseré blanc facultatif quand elle passe sur un objet) */
function farrow(c, x1, y1, x2, y2, col, w, halo){ if (!(Math.hypot(x2 - x1, y2 - y1) >= 2)) return; w = w || 4; if (halo) D.arrow(c, x1, y1, x2, y2, "rgba(255,255,255,.95)", w + 3); D.arrow(c, x1, y1, x2, y2, col, w); }
/* fond : style 3 (blanc, quadrillage très léger) ou style 1 (dégradé clair, quadrillage) */
/* palette de nuit du mode studio (S.studioDark) : dk(c) dit si elle est active ; NC = couleurs de décor posées telles quelles */
function dk(c){ return !!(c.dark && c.dark()); }
var NC = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)"};
function paper(c, labo, step){
  var g = c.ctx, W = c.W, H = c.H, s = step || 28;
  if (dk(c)){ c.clear(); c.raw(function(){ g.save(); g.strokeStyle = NC.grid; g.lineWidth = 1; g.beginPath(); for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); } for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); g.restore(); }); return; }
  if (labo){ g.fillStyle = lg(g, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e2e7ee"]]); } else g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = labo ? "rgba(20,40,70,.05)" : "rgba(20,40,70,.04)"; g.lineWidth = 1; g.beginPath();
  for (var x = 0.5; x < W; x += s){ g.moveTo(x, 0); g.lineTo(x, H); }
  for (var y = 0.5; y < H; y += s){ g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
}
/* cartouche blanc arrondi, ombre douce */
function card(c, x, y, w, h){ if (dk(c)){ var g = c.ctx; c.raw(function(){ g.save(); g.fillStyle = NC.card; rr(g, x, y, w, h, 12); g.fill(); g.strokeStyle = NC.edge; g.lineWidth = 1; rr(g, x + 0.5, y + 0.5, w - 1, h - 1, 12); g.stroke(); g.restore(); }); return; } D.panel(c, x, y, w, h, {fill:"#ffffff", stroke:"rgba(200,208,220,.9)", radius:12}); }
/* support hachuré (plafond : down = false, hachures au-dessus ; sol : down = true, hachures en dessous) */
function hatch(c, x0, x1, y, down, off){
  var g = c.ctx, d = down ? 1 : -1, o = ((off || 0) % 14 + 14) % 14;
  g.save(); g.strokeStyle = LINE; g.lineWidth = 2.6; g.lineCap = "butt"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.save(); g.beginPath(); g.rect(x0, y - 12, x1 - x0, 24); g.clip();
  g.lineWidth = 1.4; g.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ g.moveTo(x, y); g.lineTo(x - 10, y + d * 10); } g.stroke(); g.restore(); g.restore();
}
/* poignée qu'on peut saisir : anneau fin qui pulse */
function grip(c, x, y, col, t){ var g = c.ctx, r = 10 + Math.sin((t || 0) * 4) * 1.6; g.save(); g.beginPath(); g.arc(x, y, r, 0, PI2); g.fillStyle = "rgba(255,255,255,.55)"; g.fill(); g.lineWidth = 2; g.strokeStyle = col; g.setLineDash([4, 3]); g.stroke(); g.restore(); }
/* canevas : rapport hauteur/largeur rd sur grand écran, rm sur téléphone (hauteur ≤ 600 px) */
function mkc(k, rd, rm){ var c = k.canvas(0, {ratio:rd}); Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 500 ? Math.min(rm, 600 / Math.max(260, w)) : rd; }, configurable:true}); c.resize(); return c; }
/* graphe simple : repère dans le rectangle (x, y, w, h) ; renvoie {X, Y, L, R, T, B} */
function niceStep(span, n){ var raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function plot(c, o){
  var g = c.ctx, L = o.x + (o.padL || 44), R = o.x + o.w - (o.padR || 12), T = o.y + (o.padT || 24), B = o.y + o.h - (o.padB || 22);
  var X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }, Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
  var sx = o.sx || niceStep(o.x1 - o.x0, 5), sy = o.sy || niceStep(o.y1 - o.y0, (B - T) > 110 ? 4 : 3), v;
  g.save(); g.lineWidth = 1;
  for (v = Math.ceil(o.x0 / sx - 1e-9) * sx; v <= o.x1 + 1e-9; v += sx){ g.strokeStyle = "rgba(120,135,155,.16)"; g.beginPath(); g.moveTo(Math.round(X(v)) + 0.5, T); g.lineTo(Math.round(X(v)) + 0.5, B); g.stroke();
    if (o.xlab !== false) TX(c, F(v, sx < 1 ? 1 : 0), X(v), B + 11, {size:12, color:MUTED, weight:700}); }
  for (v = Math.ceil(o.y0 / sy - 1e-9) * sy; v <= o.y1 + 1e-9; v += sy){ var z = Math.abs(v) < sy * 1e-6; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, Math.round(Y(v)) + 0.5); g.lineTo(R, Math.round(Y(v)) + 0.5); g.stroke();
    TX(c, F(z ? 0 : v, sy < 1 ? 1 : 0), L - 6, Y(v), {size:12, color:MUTED, weight:700, align:"right"}); }
  g.strokeStyle = "#5b6576"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(L + 0.5, T - 4); g.lineTo(L + 0.5, B); if (o.y0 >= 0) g.lineTo(R + 4, B + 0.5); g.stroke();
  g.restore();
  if (o.ylab) TX(c, o.ylab, L + 6, o.y + 11, {size:12.5, color:o.ycol || INK, weight:900, align:"left"});
  if (o.xname) TX(c, o.xname, R, o.y + 11, {size:12, color:MUTED, weight:800, align:"right"});
  return {X:X, Y:Y, L:L, R:R, T:T, B:B};
}

function carFlat(c, x, yb, L, wph, rev){
  var g = c.ctx, h = L * 0.24, r = L * 0.1;
  g.save(); g.fillStyle = "rgba(15,27,45,.10)"; g.beginPath(); g.ellipse(x, yb + 1, L * 0.5, 3, 0, 0, PI2); g.fill(); g.restore();
  poly(g, [[x - L * 0.2, yb - r - h * 0.9], [x - L * 0.08, yb - r - h * 1.75], [x + L * 0.17, yb - r - h * 1.75], [x + L * 0.3, yb - r - h * 0.9]]); g.fillStyle = "#c9dcf0"; g.fill(); g.strokeStyle = "#2a4f94"; g.lineWidth = 2; g.stroke();
  seg(g, [x + L * 0.05, yb - r - h * 1.75], [x + L * 0.05, yb - r - h * 0.9], 2.4, "#2a4f94");
  rr(g, x - L / 2, yb - r - h, L, h, h * 0.35); g.fillStyle = lg(g, 0, yb - r - h, 0, yb - r, [[0, "#3f6fc0"], [1, "#2a539d"]]); g.fill();
  g.fillStyle = "#ffe9a8"; g.fillRect(x + L / 2 - 5, yb - r - h * 0.75, 4, h * 0.25);
  g.fillStyle = rev ? "#ffffff" : "#d0473a"; g.fillRect(x - L / 2 + 1, yb - r - h * 0.75, 4, h * 0.25);
  [x - L * 0.3, x + L * 0.3].forEach(function(wx){ disc(g, wx, yb - r, r, "#232a35"); disc(g, wx, yb - r, r * 0.45, "#c9d1dc"); g.strokeStyle = "#232a35"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(wx + Math.cos(wph) * r * 0.45, yb - r + Math.sin(wph) * r * 0.45); g.lineTo(wx - Math.cos(wph) * r * 0.45, yb - r - Math.sin(wph) * r * 0.45); g.stroke(); });
  return yb - r - h * 1.75;
}
SFA.sim({
  id:"p4-c02-trois-graphes", ch:"c02", tag:"Graphes",
  titre:"Trois graphiques synchronisés : a, v et x",
  resume:"Un mobile roule sur un rail gradué : a(t), v(t) et x(t) se tracent en même temps. L'aire sous a(t) donne Δv, l'aire sous v(t) le déplacement.",
  but:"Un mobile roule en ligne droite (mouvement rectiligne uniformément accéléré) ; les trois graphiques a(t), v(t) et x(t) se tracent pendant le trajet. Règle la vitesse de départ et l'accélération, puis lance l'animation ou fais glisser l'instant t (curseur, ou glisse sur un graphique). L'aire colorée sous a(t) donne Δv ; l'aire sous v(t) donne le déplacement.",
  aRetenir:"Mouvement rectiligne uniformément accéléré : v = v₀ + a·t et x = v₀·t + ½·a·t². Pente de v(t) = accélération. Aire sous v(t) = déplacement. Aire sous a(t) = variation de vitesse.",
  piege:"a = 0 ne veut pas dire « à l'arrêt » (c'est un mouvement rectiligne uniforme). Et a < 0 ne veut pas toujours dire « ça ralentit » : si v est aussi négative, le mobile accélère vers l'arrière (il recule de plus en plus vite).",
  build:function(k, S){
    var c = mkc(k, 1.32, 1.64), st = {t:0, auto:true, sc:0, hold:0, play:true, drag:false, tt:0, geo:null};
    S.studioDark(c, {"#232a35":"#56657c", "#c9d1dc":"#1c2636", "s:#232a35":"#a3b1c6"});   /* palette de nuit en mode studio : roues en métal sombre */
    function user(){ st.auto = false; }
    var v0 = k.slider("Vitesse de départ v₀", -20, 30, 1, 0, "m/s", user);
    var a = k.slider("Accélération a", -6, 6, 0.5, 3, "m/s²", user);
    var ts = k.slider("Instant t", 0, 10, 0.1, 0, "s", function(val){ user(); st.play = false; st.t = val; });
    var ro = k.readouts(["a", "v(t)", "x(t) (position)", "Δv = a·t"]);
    var nt = k.note("", "");
    var SC = [[0, 3], [20, -4], [-10, 2], [10, 0]];
    k.button("▶ Lancer", function(){ user(); if (st.t >= 10) st.t = 0; st.play = true; }, true);
    k.button("❚❚ Pause", function(){ user(); st.play = false; });
    k.button("↺ t = 0", function(){ user(); st.play = false; st.t = 0; ts.set(0); });
    k.button("Démonstration", function(){ st.auto = true; st.sc = 0; v0.set(SC[0][0]); a.set(SC[0][1]); st.t = 0; st.play = true; st.hold = 0; });
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(ty, p){
      var q = st.geo; if (!q) return;
      var inG = p.x > q.L - 12 && p.x < q.R + 12 && p.y > q.gTop && p.y < q.H;
      if (ty === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (ty === "down" && inG){ st.drag = true; user(); st.play = false; }
      if ((ty === "down" || ty === "drag") && st.drag){ st.t = clamp(Math.round((p.x - q.L) / (q.R - q.L) * 100) / 10, 0, 10); ts.set(st.t); k.redraw(); }
      if (ty === "up") st.drag = false;
    });
    var lp = k.loop(function(dt){
      st.tt += dt;
      if (st.play){ st.t = Math.min(10, st.t + dt); ts.set(st.t); if (st.t >= 10){ st.play = false; st.hold = 0; } }
      else if (st.auto && st.t >= 10){ st.hold += dt; if (st.hold > 1.6){ st.sc = (st.sc + 1) % SC.length; v0.set(SC[st.sc][0]); a.set(SC[st.sc][1]); st.t = 0; st.play = true; } }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      if (S.studio) c.clear();   /* palette de nuit : le fond clair n'est pas peint, on efface la scène précédente */
      var W = c.W, H = c.H, g = c.ctx, mob = W < 500, A = a.value, V0 = v0.value, T = st.t;
      /* nombres affichés : calculés à l'instant arrondi au dixième, celui qu'on lit (t = 6,2 s → v = 3,0 × 6,2 = 18,6 m/s) */
      var Tq = Math.round(T * 10) / 10;
      var vf = function(t){ return V0 + A * t; }, xf = function(t){ return V0 * t + 0.5 * A * t * t; };
      var vq = vf(Tq), xq = xf(Tq), dvq = A * Tq;
      var ve = vf(10), vlo = Math.min(0, V0, ve), vhi = Math.max(0, V0, ve); if (vhi - vlo < 10){ vhi += 5; vlo -= 5; }
      var xs = [0, xf(10)]; if (A !== 0){ var tv = -V0 / A; if (tv > 0 && tv < 10) xs.push(xf(tv)); }
      var xlo = Math.min.apply(null, xs), xhi = Math.max.apply(null, xs); if (xhi - xlo < 20){ xhi += 10; xlo -= 10; } var mg = (xhi - xlo) * 0.06; xlo -= mg; xhi += mg;
      paper(c, false);
      /* chiffres-clés */
      var ch = 48; card(c, 10, 10, W - 20, ch);
      TX(c, "t = " + F(Tq, 1) + " s", 22, 10 + ch / 2, {size:mob ? 14 : 15, color:P.red, weight:900, align:"left"});
      TX(c, "v = " + F(vq, 1) + " m/s", W / 2 + (mob ? 4 : 0), 10 + ch / 2, {size:mob ? 18 : 22, color:P.green, weight:900});
      TX(c, "x = " + F(xq, 1) + " m", W - 22, 10 + ch / 2, {size:mob ? 14 : 15, color:P.acc, weight:900, align:"right"});
      /* rail gradué, caméra qui suit le mobile */
      var sTop = 10 + ch + 8, yb = sTop + (mob ? 104 : 116), vT = vf(T), xT = xf(T), carL = Math.min(W * 0.24, 120), rp = carL / 4.4, carX = W * 0.5;
      hatch(c, 0, W, yb, true, xT * rp);
      var stp = Math.abs(vT) > 18 ? 20 : 10;
      for (var mk = Math.ceil((xT - carX / rp - 10) / 5) * 5; mk <= xT + (W - carX) / rp + 10; mk += 5){ var bx2 = carX + (mk - xT) * rp; seg(g, [bx2, yb], [bx2, yb - (mk % stp === 0 ? 9 : 4)], 1.5, mk === 0 ? P.red : "rgba(43,54,70,.6)");
        if (mk % stp === 0) TX(c, F(mk, 0) + " m", bx2, yb + 22, {size:12, color:mk === 0 ? P.red : MUTED, weight:800, bg:"rgba(255,255,255,.9)"}); }
      var roof = carFlat(c, carX, yb, carL, xT / (carL * 0.1 / rp), vT < -0.01);
      var kv = W * 0.36 / 30, ka = W * 0.3 / 6, fs = mob ? 12.5 : 13.5;
      function vec(val, k0, y, col, s){ if (Math.abs(val) < 0.05){ disc(g, carX, y, 4, col); tag(c, s, carX + 10, y, col, fs, "left"); return; } farrow(c, carX, y, carX + val * k0, y, col, 4.6); var w = textW(c, s, fs, 800), lx = carX + val * k0 + (val > 0 ? 10 : -10); lx = val > 0 ? Math.min(lx, W - w - 6) : Math.max(lx, w + 6); tag(c, s, lx, y, col, fs, val > 0 ? "left" : "right"); }
      vec(vT, kv, roof - 12, P.green, "v"); vec(A, ka, roof - 38, P.amber, "a = " + F(A, 1) + " m/s²");
      var msg = A === 0 ? "a = 0 : vitesse constante" : Math.abs(vq) < 0.05 ? "v = 0 : le mobile s'arrête un instant" : vq * A > 0 ? "v et a de même sens : |v| augmente" : "v et a de sens opposés : |v| diminue";
      var msgY = yb + 44; TX(c, msg, W / 2, msgY, {size:mob ? 14 : 15, color:A === 0 ? INK : vq * A > 0 ? P.green : P.red, weight:900});
      /* trois graphiques */
      var tlH = 30, L = mob ? 44 : 50, R = W - 18, gTop = msgY + 16, ph = (H - gTop - tlH) / 3;
      st.geo = {L:L, R:R, gTop:gTop, H:H};
      var TX_ = function(t){ return L + t / 10 * (R - L); };
      function panel(i, lo, hi, fn, col, lab, area){
        var top = gTop + i * ph + 4, bot = gTop + (i + 1) * ph - (i === 2 ? 18 : 4), Yp = function(y){ return bot - (y - lo) / (hi - lo) * (bot - top); };
        g.fillStyle = "#ffffff"; rr(g, L, top, R - L, bot - top, 4); g.fill(); g.strokeStyle = "#e1e6ed"; g.lineWidth = 1; g.stroke();
        var sy = niceStep(hi - lo, (bot - top) > 100 ? 4 : 3);
        for (var yv = Math.ceil(lo / sy) * sy; yv <= hi + 1e-9; yv += sy){ var yy = Yp(yv), z = Math.abs(yv) < 1e-9; g.strokeStyle = z ? "#5b6576" : "rgba(120,135,155,.16)"; g.lineWidth = z ? 1.3 : 1; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke();
          TX(c, F(z ? 0 : yv, sy < 1 ? 1 : 0), L - 5, yy, {size:12, color:MUTED, weight:700, align:"right"}); }
        for (var tt = 1; tt < 10; tt++){ g.strokeStyle = "rgba(120,135,155,.1)"; g.beginPath(); g.moveTo(TX_(tt), top); g.lineTo(TX_(tt), bot); g.stroke(); }
        if (area){ g.save(); g.beginPath(); g.rect(L, top, R - L, bot - top); g.clip(); var n = 80;
          [[1, alpha(col, 0.22)], [-1, "rgba(192,50,29,.18)"]].forEach(function(sg){ g.beginPath(); g.moveTo(TX_(0), Yp(0)); for (var j = 0; j <= n; j++){ var t2 = T * j / n, y2 = fn(t2); g.lineTo(TX_(t2), Yp(sg[0] > 0 ? Math.max(0, y2) : Math.min(0, y2))); } g.lineTo(TX_(T), Yp(0)); g.closePath(); g.fillStyle = sg[1]; g.fill(); }); g.restore(); }
        g.save(); g.beginPath(); g.rect(L, top - 3, R - L, bot - top + 6); g.clip(); g.lineJoin = "round";
        g.setLineDash([5, 4]); g.strokeStyle = alpha(col, 0.3); g.lineWidth = 2; g.beginPath(); for (var j2 = 0; j2 <= 120; j2++){ var t3 = 10 * j2 / 120; if (j2) g.lineTo(TX_(t3), Yp(fn(t3))); else g.moveTo(TX_(t3), Yp(fn(t3))); } g.stroke();
        g.setLineDash([]); g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); for (j2 = 0; j2 <= 120; j2++){ var t4 = T * j2 / 120; if (j2) g.lineTo(TX_(t4), Yp(fn(t4))); else g.moveTo(TX_(t4), Yp(fn(t4))); } g.stroke(); g.restore();
        D.dot(c, TX_(T), Yp(fn(T)), 5.5, col);
        TX(c, lab, L + 8, top + 11, {size:12.5, color:shade(col, -0.2), weight:900, align:"left", bg:"rgba(255,255,255,.78)"});
        return {Y:Yp, top:top, bot:bot};
      }
      var p1 = panel(0, -7, 7, function(){ return A; }, P.amber, "a (m/s²)", true);
      var p2 = panel(1, vlo - 3, vhi + 3, vf, P.green, "v (m/s)", true);
      var p3 = panel(2, xlo, xhi, xf, P.acc, "x (m)", false);
      TX(c, "aire = Δv = " + F(dvq, 1) + " m/s", R - 6, p1.top + 11, {size:12, color:shade(P.amber, -0.25), weight:800, align:"right", bg:"rgba(255,255,255,.95)"});
      TX(c, "aire = déplacement = " + F(xq, 1) + " m", R - 6, p2.top + 11, {size:12, color:shade(P.green, -0.25), weight:800, align:"right", bg:"rgba(255,255,255,.95)"});
      for (var t5 = 0; t5 <= 10; t5 += 2) TX(c, F(t5, 0), TX_(t5), p3.bot + 10, {size:12, color:MUTED, weight:700});
      TX(c, "t (s)", R - 4, p3.bot - 10, {size:12, color:MUTED, weight:800, align:"right", bg:"rgba(255,255,255,.9)"});
      D.line(c, TX_(T), gTop + 4, TX_(T), p3.bot, "rgba(192,50,29,.5)", 1.4, [4, 3]);
      /* frise du temps (on peut la faire glisser) */
      var ty0 = H - 10; rr(g, L, ty0 - 4, R - L, 8, 4); g.fillStyle = "#e1e6ed"; g.fill(); rr(g, L, ty0 - 4, Math.max(8, (R - L) * T / 10), 8, 4); g.fillStyle = alpha(P.red, 0.7); g.fill();
      disc(g, TX_(T), ty0, 7, "#fff"); g.strokeStyle = P.red; g.lineWidth = 2.4; g.beginPath(); g.arc(TX_(T), ty0, 7, 0, PI2); g.stroke();
      TX(c, "t", L - 14, ty0, {size:12, color:P.red, weight:900});
      ro.set(0, F(A, 1) + " m/s²"); ro.set(1, F(vq, 1) + " m/s (" + F(vq * 3.6, 0) + " km/h)"); ro.set(2, F(xq, 1) + " m"); ro.set(3, F(dvq, 1) + " m/s");
      var turn = A !== 0 ? -V0 / A : -1, calc = " À t = " + F(Tq, 1) + " s : v = v₀ + a·t = " + F(V0, 0) + " + (" + F(A, 1) + ") × " + F(Tq, 1) + " = " + F(vq, 1) + " m/s ; x = v₀·t + ½·a·t² = " + F(xq, 1) + " m.";
      if (A === 0) nt.set("a = 0 : la vitesse reste constante (mouvement rectiligne uniforme). v(t) est horizontale, x(t) est une droite." + calc, "warn");
      else if (turn > 0 && turn < 10) nt.set("La vitesse change de signe à t = " + F(turn, 1) + " s : le mobile s'arrête, puis repart en sens inverse. L'aire sous v(t) est alors comptée négative (en rouge)." + calc, "warn");
      else nt.set((V0 * A > 0 || V0 === 0 ? "v et a ont le même signe : |v| augmente." : "v et a de signes opposés : le mobile ralentit.") + calc, "");
    });
  }
});
})();

SFA.sim({
  id:"p4-c02-profil", ch:"c02", tag:"Défi",
  titre:"Dessine la vitesse, le mobile suit",
  resume:"Tire les points du graphique v(t) : l'aire sous la courbe est la distance. Atteins la distance cible.",
  but:"Glisse les 5 points du graphique (au doigt ou à la souris). Le mobile suit ce profil de vitesse. Défi : parcourir exactement la distance cible en 8 s.",
  aRetenir:"Pente d'un segment de v(t) = accélération de ce segment. Aire sous v(t) = distance parcourue. Deux profils différents peuvent donner la même distance.",
  piege:"Un segment horizontal n'est pas un arrêt : c'est une vitesse constante non nulle (a = 0). L'arrêt, c'est v = 0.",
  build:function(k,S){
    var road = k.canvas(100), g = k.canvas(300), st = {t:0, v:[0, 10, 20, 20, 10], drag:-1};
    var tgt = k.select("Distance cible", [[60,"60 m"],[100,"100 m"],[150,"150 m"],[0,"Libre (pas de cible)"]], 100);
    var ro = k.readouts(["Distance totale (aire)", "Vitesse moyenne", "a max (en valeur)", "Écart à la cible"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t = Math.min(8, st.t + dt); if (st.t >= 8) lp.pause(); k.redraw(); });
    k.button("▶ Lancer le mobile", function(){ st.t = 0; lp.play(); }, true);
    k.button("↺ Profil par défaut", function(){ st.v = [0, 10, 20, 20, 10]; st.t = 8; });
    var YMAX = 30;
    function xAt(T){   /* position exacte : intégrale d'une fonction affine par morceaux */
      var x = 0, i, s, a, seg;
      for (i = 0; i < 4; i++){ seg = 2; s = Math.min(seg, Math.max(0, T - 2 * i)); if (s <= 0) break; a = (st.v[i + 1] - st.v[i]) / 2; x += st.v[i] * s + 0.5 * a * s * s; }
      return x;
    }
    var ax;
    function ptPix(i){ return {x:ax.X(2 * i), y:ax.Y(st.v[i])}; }
    g.pointer(function(type, p){
      if (!ax) return;
      if (type === "down"){ var best = -1, bd = 30; for (var i = 0; i < 5; i++){ var q = ptPix(i), dd = Math.hypot(q.x - p.x, q.y - p.y); if (dd < bd){ bd = dd; best = i; } } st.drag = best; }
      if ((type === "down" || type === "drag") && st.drag >= 0){ st.v[st.drag] = Math.max(0, Math.min(YMAX, Math.round(ax.iy(p.y)))); st.t = 8; k.redraw(); }
      if (type === "up") st.drag = -1;
    });
    k.draw(function(){
      var P = SFA.draw.palette, T = st.t, tot = xAt(8), x = xAt(T), i;
      var vAt = function(t){ var j = Math.min(3, Math.floor(t / 2)); return st.v[j] + (st.v[j + 1] - st.v[j]) * (t - 2 * j) / 2; };
      var xmax = 240, pad = 24, RX = function(m){ return pad + Math.min(m, xmax) / xmax * (road.W - 2 * pad); };
      road.clear(); road.ctx.fillStyle = "#e3e7ed"; road.ctx.fillRect(0, 66, road.W, 12);
      for (i = 0; i <= 240; i += 40){ S.draw.line(road, RX(i), 66, RX(i), 82, "#8a95a3", 1); P4.label(road, i + "", RX(i), 92, "#5f6b7a"); }
      var T0 = +tgt.value; if (T0 > 0){ S.draw.line(road, RX(T0), 20, RX(T0), 66, P.green, 3, [4, 3]); P4.label(road, "cible " + T0 + " m", RX(T0), 12, P.green); }
      P4.car(road, RX(x), 66, 38, P.acc, 1);
      g.clear(); ax = S.draw.axes(g, {x0:0, x1:8, y0:0, y1:YMAX + 2, xl:"t (s)", yl:"v (m/s)", stepX:1, stepY:5});
      var ctx = g.ctx; ctx.save(); ctx.fillStyle = "rgba(30,63,143,.16)"; ctx.beginPath(); ctx.moveTo(ax.X(0), ax.Y(0));
      for (i = 0; i < 5; i++) ctx.lineTo(ax.X(2 * i), ax.Y(st.v[i])); ctx.lineTo(ax.X(8), ax.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = P.acc; ctx.lineWidth = 3; ctx.beginPath(); for (i = 0; i < 5; i++){ if (i) ctx.lineTo(ax.X(2 * i), ax.Y(st.v[i])); else ctx.moveTo(ax.X(0), ax.Y(st.v[0])); } ctx.stroke(); ctx.restore();
      for (i = 0; i < 5; i++){ S.draw.dot(g, ax.X(2 * i), ax.Y(st.v[i]), 9, "#fff"); S.draw.dot(g, ax.X(2 * i), ax.Y(st.v[i]), 6, P.acc); }
      for (i = 0; i < 4; i++){ var aa = (st.v[i + 1] - st.v[i]) / 2; P4.label(g, "a = " + S.fmt(aa, 1), ax.X(2 * i + 1), ax.Y(YMAX + 0.5) , aa > 0 ? P.green : aa < 0 ? P.red : P.grey); }
      S.draw.line(g, ax.X(T), ax.B, ax.X(T), ax.Y(vAt(T)), "#8a95a3", 1, [3, 3]); S.draw.dot(g, ax.X(T), ax.Y(vAt(T)), 5, P.red);
      var amax = 0; for (i = 0; i < 4; i++) amax = Math.max(amax, Math.abs(st.v[i + 1] - st.v[i]) / 2);
      ro.set(0, S.fmt(tot, 1) + " m"); ro.set(1, S.fmt(tot / 8, 2) + " m/s"); ro.set(2, S.fmt(amax, 1) + " m/s²");
      if (T0 > 0){ var e = tot - T0; ro.set(3, (e > 0 ? "+" : "") + S.fmt(e, 1) + " m");
        nt.set(Math.abs(e) < 0.5 ? "Bravo : tu as parcouru " + S.fmt(tot, 1) + " m, la cible est atteinte !" : e > 0 ? "Trop loin de " + S.fmt(e, 1) + " m : baisse un point (aire plus petite)." : "Il manque " + S.fmt(-e, 1) + " m : monte un point (aire plus grande).", Math.abs(e) < 0.5 ? "" : "warn"); }
      else { ro.set(3, "—"); nt.set("Mode libre : tire les points et observe la distance.", ""); }
    });
  }
});

SFA.sim({
  id:"p4-c02-freinage", ch:"c02", tag:"Sécurité routière",
  titre:"Distance de freinage et d'arrêt",
  resume:"Réaction + freinage : pourquoi doubler la vitesse multiplie le freinage par 4.",
  but:"Choisis la vitesse, l'état de la route et le temps de réaction. Un obstacle est placé devant toi (glisse-le pour le déplacer) : évite-le, ou vois à quelle vitesse tu le heurtes. Lance la simulation pour freiner !",
  aRetenir:"Distance d'arrêt = distance de réaction (v·t<sub>r</sub>) + distance de freinage (v²/2a). La distance de freinage est proportionnelle à v² : vitesse ×2, freinage ×4.",
  piege:"On croit que « 10 km/h de plus » est sans conséquence. Mais la distance de freinage grandit avec le carré de la vitesse. Les valeurs de a sont des ordres de grandeur (modèle simplifié, freinage constant).",
  build:function(k,S){
    var P = S.draw.palette, g = PX.canvas(k, 0.46, 0.62), road = PX.canvas(k, 0.52, 0.7), st = {t:-1, hint:true}, geo = {};
    var kmh = k.slider("Vitesse initiale", 30, 130, 5, 50, "km/h", function(){ st.t = -1; });
    var surf = k.seg("Route", [[7,"Sèche"],[4,"Mouillée"],[2,"Neige"],[1,"Verglas"]], 7, function(){ st.t = -1; });
    var tr = k.slider("Temps de réaction", 0.2, 2, 0.1, 1, "s", function(){ st.t = -1; });
    var ob = k.slider("Obstacle à", 10, 300, 5, 60, "m", function(){ st.hint = false; st.t = -1; });
    var ro = k.readouts(["Distance de réaction", "Distance de freinage", "Distance d'arrêt", "Résultat"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t += dt; k.redraw(); });
    k.button("▶ Freiner !", function(){ st.t = 0; st.hint = false; lp.play(); }, true);
    k.button("↺ Départ", function(){ lp.pause(); st.t = -1; });
    PX.drag(k, road, function(){ return [{x:geo.ox, y:geo.oy, r:22, set:function(px){ st.hint = false; st.t = -1; ob.set(Math.max(10, Math.min(300, Math.round((px - geo.x0) / geo.sx / 5) * 5))); }}]; });
    k.draw(function(){
      var v = kmh.value / 3.6, a = +surf.value, t = tr.value, O = ob.value, ph = PX.phone(road);
      var dr = v * t, db = v * v / (2 * a), dtot = dr + db, tb = v / a, T = t + tb;
      var xmax = Math.max(dtot, O) * 1.12, x0 = 44, sx = (road.W - x0 - 30) / xmax, RX = function(m){ return x0 + m * sx; };
      geo.x0 = x0; geo.sx = sx;
      /* animation : position de la voiture */
      var tt = Math.max(0, st.t), xc = tt <= t ? v * tt : (tt - t <= tb ? dr + v * (tt - t) - 0.5 * a * (tt - t) * (tt - t) : dtot), hit = xc >= O && dtot > O, xcar = Math.min(xc, O);
      var vNow = tt <= t ? v : Math.max(0, v - a * (tt - t));
      if (st.t > T + 1.5) lp.pause();
      var rh = 54, ry = road.H - rh - 52;
      road.clear(); var cx = road.ctx;
      PX.road(road, ry, rh, -xcar * sx);
      cx.fillStyle = "rgba(224,86,47,.9)"; PX.rr(cx, RX(0), ry + rh + 8, Math.max(2, RX(dr) - RX(0)), 20, 5); cx.fill(); cx.fillStyle = "rgba(47,92,174,.95)"; PX.rr(cx, RX(dr), ry + rh + 8, Math.max(2, RX(dtot) - RX(dr)), 20, 5); cx.fill();
      if (RX(dr) - RX(0) > 56) S.draw.text(road, "réaction", (RX(0) + RX(dr)) / 2, ry + rh + 18, {size:11, color:"#fff"});
      if (RX(dtot) - RX(dr) > 56) S.draw.text(road, "freinage", (RX(dr) + RX(dtot)) / 2, ry + rh + 18, {size:11, color:"#fff"});
      /* obstacle : mur rouge et blanc */
      var ox = RX(O); geo.ox = ox; geo.oy = ry + rh / 2;
      for (var i = 0; i < 6; i++){ cx.fillStyle = i % 2 ? "#fff" : "#c0321d"; cx.fillRect(ox - 6, ry - 16 + i * ((rh + 16) / 6), 12, (rh + 16) / 6); }
      cx.strokeStyle = "#13233a"; cx.lineWidth = 1.2; cx.strokeRect(ox - 6, ry - 16, 12, rh + 16);
      S.draw.label(road, "obstacle à " + O + " m", Math.min(road.W - 60, ox), ry - 28, {color:P.red, size:PX.fs(road, 11.5)});
      var cw = ph ? 62 : 80; P4.car(road, RX(xcar) + 6, ry + rh * 0.82, cw, P.acc, 1);
      if (hit && st.t > 0){ S.draw.glow(road, ox, ry + rh * 0.5, 50, P.red, 0.8); S.draw.label(road, "CHOC !", ox - 40, ry + 6, {color:"#fff", fill:P.red, size:13}); }
      if (st.t > 0 && vNow > 0 && !hit) S.draw.label(road, S.fmt(vNow * 3.6, 0) + " km/h", RX(xcar) + 6, ry - 6, {color:P.ink, size:11.5});
      if (st.hint) PX.grip(road, ox, ry + rh / 2, P.red, "tire", 7);
      S.draw.label(road, "arrêt à " + S.fmt(dtot, 0) + " m", Math.min(road.W - 60, Math.max(60, RX(dtot))), ry + rh + 44, {color:"#13233a", size:PX.fs(road, 11.5)});
      g.clear(); var ax = S.draw.axes(g, {x0:0, x1:T * 1.05, y0:0, y1:v * 1.12, xl:"t (s)", yl:"v (m/s)"});
      var vf = function(s){ return s <= t ? v : Math.max(0, v - a * (s - t)); };
      P4.area(g, ax, function(s){ return s <= t ? v : 0; }, 0, t, "rgba(224,86,47,.30)");
      P4.area(g, ax, vf, t, T, "rgba(47,92,174,.22)");
      S.draw.fn(g, ax, vf, P.acc, 3);
      P4.label(g, "réaction", ax.X(t / 2), ax.Y(v / 2), P.amber); P4.label(g, "freinage", ax.X(t + tb / 2), ax.Y(v / 3), P.acc);
      if (st.t >= 0) S.draw.dot(g, ax.X(Math.min(tt, T)), ax.Y(vf(tt)), 6, P.red);
      ro.set(0, S.fmt(dr, 1) + " m"); ro.set(1, S.fmt(db, 1) + " m"); ro.set(2, S.fmt(dtot, 1) + " m");
      if (dtot <= O){ ro.set(3, "Arrêt à " + S.fmt(O - dtot, 1) + " m de l'obstacle"); nt.set("Tu t'arrêtes avant l'obstacle (il reste " + S.fmt(O - dtot, 1) + " m).", ""); }
      else {
        var vi2 = O <= dr ? v * v : v * v - 2 * a * (O - dr), vi = Math.sqrt(Math.max(0, vi2));
        ro.set(3, "Choc à " + S.fmt(vi * 3.6, 0) + " km/h"); nt.set(O <= dr ? "Tu n'as même pas commencé à freiner quand tu atteins l'obstacle : choc à pleine vitesse." : "Collision : à l'obstacle, il reste " + S.fmt(vi * 3.6, 0) + " km/h (v² = v₀² − 2·a·d<sub>freinage</sub>).", "warn");
      }
    });
  }
});

SFA.sim({
  id:"p4-c02-dragsters", ch:"c02", tag:"Comparaison",
  titre:"Course de dragsters : qui gagne dépend de la distance",
  resume:"Une voiture démarre fort, l'autre va plus vite à fond : l'ordre d'arrivée change avec la longueur de la course.",
  but:"Chaque voiture accélère uniformément jusqu'à sa vitesse maximale, puis garde cette vitesse. Change la longueur de la course (glisse le drapeau d'arrivée) et regarde le vainqueur.",
  aRetenir:"Une forte accélération gagne les courses courtes ; une grande vitesse maximale gagne les courses longues. Le graphique x(t) montre les courbes qui se croisent.",
  piege:"Avoir la plus grande accélération ne garantit pas de gagner, et la plus grande vitesse maximale non plus. Il faut comparer les durées pour une distance donnée.",
  build:function(k,S){
    var P = S.draw.palette, road = PX.canvas(k, 0.4, 0.58), g = PX.canvas(k, 0.5, 0.66), st = {t:0, hint:true}, geo = {};
    var aA = k.slider("Voiture A : accélération", 2, 10, 0.5, 8, "m/s²");
    var vA = k.slider("Voiture A : vitesse max.", 20, 60, 5, 30, "m/s");
    var aB = k.slider("Voiture B : accélération", 2, 10, 0.5, 4, "m/s²");
    var vB = k.slider("Voiture B : vitesse max.", 20, 60, 5, 50, "m/s");
    var L = k.slider("Longueur de la course", 50, 1000, 10, 100, "m", function(){ st.hint = false; });
    var ro = k.readouts(["Temps de A", "Temps de B", "Vainqueur"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ st.t += dt * 2; k.redraw(); });
    k.button("▶ Départ", function(){ st.t = 0; st.hint = false; lp.play(); }, true);
    k.button("↺ Remise à zéro", function(){ lp.pause(); st.t = 0; });
    function pos(a, vm, t){ var ta = vm / a; return t <= ta ? 0.5 * a * t * t : vm * vm / (2 * a) + vm * (t - ta); }
    function dur(a, vm, D){ var da = vm * vm / (2 * a); return D <= da ? Math.sqrt(2 * D / a) : vm / a + (D - da) / vm; }
    PX.drag(k, road, function(){ return [{x:geo.fx, y:geo.fy, r:14, set:function(px){ st.hint = false; L.set(Math.max(50, Math.min(1000, Math.round((px - geo.x0) / geo.sx / 10) * 10))); }}]; });
    k.draw(function(){
      var D = L.value, tA = dur(aA.value, vA.value, D), tB = dur(aB.value, vB.value, D), tm = Math.max(tA, tB) * 1.1, T = Math.min(st.t, Math.max(tA, tB) + 1), ph = PX.phone(road);
      if (st.t > Math.max(tA, tB) + 3) lp.pause();
      var xa = Math.min(D, pos(aA.value, vA.value, T)), xb = Math.min(D, pos(aB.value, vB.value, T)), pad = 30, x0 = 44, xr = road.W - 36;
      var RX = function(m){ return x0 + m / 1000 * (xr - x0) * (1000 / Math.max(D, 1)) * (D / 1000) ; };
      var sx = (xr - x0) / D; RX = function(m){ return x0 + m * sx; };
      geo.x0 = x0; geo.sx = sx;
      var rh = 80, ry = road.H - rh - 12;
      road.clear(); var cx = road.ctx;
      PX.road(road, ry, rh, 0, {nodash:true});
      cx.fillStyle = "rgba(255,255,255,.7)"; cx.fillRect(0, ry + rh / 2 - 1, road.W, 2);
      /* départ et arrivée à damier */
      cx.fillStyle = "#fff"; cx.fillRect(x0 - 2, ry, 4, rh);
      var fx = xr; geo.fx = fx; geo.fy = ry - 14;
      for (var r = 0; r < 8; r++){ for (var cc = 0; cc < 2; cc++){ cx.fillStyle = (r + cc) % 2 ? "#13233a" : "#fff"; cx.fillRect(fx - 6 + cc * 6, ry + r * (rh / 8), 6, rh / 8); } }
      cx.fillStyle = "#13233a"; cx.fillRect(fx - 1, ry - 22, 3, 22); cx.fillStyle = P.green; cx.fillRect(fx + 2, ry - 22, 22, 9);
      S.draw.label(road, "arrivée " + D + " m", fx - 6, ry - 34, {color:P.green, size:11.5, align:"right"});
      var cw = ph ? 62 : 82, ya = ry + rh * 0.34, yb = ry + rh * 0.8, vAnow = T < vA.value / aA.value ? aA.value * T : vA.value, vBnow = T < vB.value / aB.value ? aB.value * T : vB.value;
      var carx = function(xm){ return Math.min(RX(xm), xr - 6) - cw * 0.35 + 0; };
      [[xa, ya, P.red, "A", vAnow, xa >= D], [xb, yb, P.acc, "B", vBnow, xb >= D]].forEach(function(q){
        var cxp = Math.max(x0 + cw * 0.5, RX(q[0]) - cw * 0.1);
        if (q[4] > 1 && q[0] < D){ cx.strokeStyle = "rgba(255,255,255," + Math.min(0.7, q[4] / 50) + ")"; cx.lineWidth = 2; for (var s = 0; s < 3; s++){ cx.beginPath(); cx.moveTo(cxp - cw * 0.5 - 4, q[1] - 6 - s * 7); cx.lineTo(cxp - cw * 0.5 - 8 - q[4], q[1] - 6 - s * 7); cx.stroke(); } }
        P4.car(road, cxp, q[1], cw, q[2], 1);
        S.draw.label(road, q[3], cxp, q[1] - cw * 0.46 - 6, {color:"#fff", fill:q[2], size:11.5});
      });
      PX.grip(road, fx - 2, ry - 8, P.green, st.hint ? "tire" : null, 6);
      g.clear(); var ax = S.draw.axes(g, {x0:0, x1:tm, y0:0, y1:D * 1.08, xl:"t (s)", yl:"x (m)"});
      S.draw.fn(g, ax, function(t){ return pos(aA.value, vA.value, t); }, P.red, 3); S.draw.fn(g, ax, function(t){ return pos(aB.value, vB.value, t); }, P.acc, 3);
      S.draw.line(g, ax.X(0), ax.Y(D), ax.X(tm), ax.Y(D), P.green, 1.5, [5, 4]);
      S.draw.dot(g, ax.X(tA), ax.Y(D), 5.5, P.red); S.draw.dot(g, ax.X(tB), ax.Y(D), 5.5, P.acc);
      S.draw.line(g, ax.X(T), ax.B, ax.X(T), ax.T, "#b8c0cc", 1, [3, 3]);
      ro.set(0, S.fmt(tA, 2) + " s"); ro.set(1, S.fmt(tB, 2) + " s");
      var diff = Math.abs(tA - tB); ro.set(2, diff < 0.005 ? "égalité" : (tA < tB ? "A de " : "B de ") + S.fmt(diff, 2) + " s");
      nt.set(diff < 0.005 ? "Égalité parfaite." : (tA < tB ? "A" : "B") + " gagne. Change la longueur : le classement peut s'inverser. (Modèle simplifié : accélération constante puis vitesse constante.)", "");
    });
  }
});
