/* Chimie 4e · chapitre 7 · Réactif limitant, excès, rendement */
SFA.sim({
  id:"c4-c07-burger", ch:"c07", tag:"Exploration",
  titre:"Le burger chimique",
  resume:"Sur le plan de travail, des piles de demi-pains, de steaks et de tranches de fromage : les burgers se montent un à un jusqu'à ce qu'un ingrédient manque. Lequel est le limitant, que reste-t-il ?",
  but:"Règle les quantités d'ingrédients (curseurs, ou boutons − et + sous chaque pile ; un clic sur une pile en ajoute ; les demi-pains et les tranches vont par 2). Les burgers se montent un à un suivant la recette 2 demi-pains + 1 steak + 2 tranches de fromage → 1 burger. Sous chaque pile, divise la quantité par le nombre demandé par la recette : le plus petit résultat donne le nombre de burgers et désigne l'ingrédient limitant. Ce qui reste sur le plan de travail est en excès.",
  aRetenir:"La recette joue le rôle de l'équation : 2 P + 1 S + 2 F → 1 B. Pour chaque réactif, on divise la quantité disponible par son coefficient : le plus petit quotient donne la quantité de produit formé, et le réactif correspondant est le réactif limitant. Les autres réactifs sont en excès : il en reste à la fin. Quand tous les quotients sont égaux, rien ne reste : les réactifs sont dans les proportions de la recette (proportions stœchiométriques).",
  piege:"Le réactif limitant n'est pas forcément celui dont on a le moins : avec 12 demi-pains et 7 steaks, ce sont les demi-pains qui limitent (12 ÷ 2 = 6 burgers), pas les steaks (7 ÷ 1 = 7). Et on ne compare jamais les quantités brutes : on les divise d'abord par les coefficients. Limite de l'analogie : un burger se compte en entiers, mais en chimie l'avancement maximal peut être non entier (par exemple 6,5 mol) ; le réactif limitant est alors entièrement consommé, sans reste.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(480); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 580 : 520; });
    var NAME = ["demi-pains", "steaks", "fromage"], NEED = [2, 1, 2], PER = [10, 10, 15], NP = [3, 2, 2], MAX = [30, 20, 30];
    var st = {prog:0, hold:0, auto:true, t:0, pre:0, hits:[], pulse:[0, 0, 0]};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var sl = [
      k.slider("Demi-pains", 0, 30, 2, 12, "", user),
      k.slider("Steaks", 0, 20, 1, 7, "", user),
      k.slider("Tranches de fromage", 0, 30, 2, 20, "", user)];
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.hold = 0; if (v){ st.prog = 0; } });
    var ro = k.readouts(["Burgers possibles", "Limitant", "Reste"]);
    var nt = k.note("", "ok");
    /* réglages successifs de la démonstration : limitant différent à chaque fois */
    var PRE = [[12, 7, 20], [10, 8, 6], [16, 5, 30], [8, 4, 8], [14, 9, 14]];
    function art(n){ return n === "fromage" ? "le fromage" : "les " + n; }
    /* demi-pains et tranches vont par 2 (pas de 2) : chaque quotient est entier et le limitant est épuisé */
    function have(){ return sl.map(function(s, i){ return NEED[i] * Math.round(s.value / NEED[i]); }); }
    function quot(h){ return [h[0] / 2, h[1], h[2] / 2]; }
    function nB(h){ return Math.min(Math.floor(h[0] / 2), h[1], Math.floor(h[2] / 2)); }
    /* couches d'un burger, du bas vers le haut : pain du dessous, fromage, steak, fromage, pain du dessus */
    var LAY = [0, 2, 1, 2, 0];
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, pad = 12, tot = 7, pw = (W - 2 * pad) / tot, z = [], x = pad, h = have();
      for (var r = 0; r < 3; r++){ z.push({x:x, w:NP[r] * pw}); x += NP[r] * pw; }
      var iw = Math.min(66, pw - (mob ? 10 : 12)), slH = mob ? 74 : 64;
      /* hauteur des piles : les ingrédients sont répartis également sur les assiettes, le décor suit la plus haute pile */
      var res = 2 * thick(0, iw); for (r = 0; r < 3; r++) res = Math.max(res, Math.ceil(h[r] / NP[r]) * thick(r, iw));
      st.res = st.res ? st.res + (res - st.res) * .15 : res; if (Math.abs(st.res - res) < .5) st.res = res;
      var yS = Math.round(8 + slH + 40 + st.res);
      var tg = mob ? 86 : 58, tray = {x:10, y:yS + tg, w:W - 20, h:(mob ? H - 84 : H - 26) - (yS + tg)};
      /* burgers : 2 rangées de 3 (plus s'il le faut), aussi grands que le plateau le permet */
      var nb = Math.max(6, nB(h)), rows = nb <= 8 ? 2 : 3, per = Math.ceil(nb / rows), rowH = (tray.h - 40) / rows;
      var bwt = Math.max(20, Math.min(mob ? 92 : 118, (tray.w - 20) / per - 20, rowH - 12));
      st.bw = st.bw ? st.bw + (bwt - st.bw) * .12 : bwt; if (Math.abs(st.bw - bwt) < .5) st.bw = bwt;
      return {W:W, H:H, mob:mob, z:z, pw:pw, iw:iw, yS:yS, tray:tray, per:per, rowH:rowH, bw:st.bw,
        slate:{x:10, y:8, w:W - 20, h:slH}};
    }
    function thick(r, w){ return r === 0 ? w * .3 : r === 1 ? w * .26 : w * .11; }
    /* position (centre bas) du k-ième ingrédient r : réparti à tour de rôle sur les assiettes */
    function pilePos(L, r, kI){ var pj = kI % NP[r], hg = Math.floor(kI / NP[r]), rr = C4.rnd(r * 97 + kI * 13 + 5); return {x:L.z[r].x + (pj + .5) * L.pw + (rr() - .5) * 3, y:L.yS - hg * thick(r, L.iw) - (r === 1 ? 3 : 0)}; }
    function slotPos(L, b){ var row = Math.floor(b / L.per), col = b % L.per, cw = (L.tray.w - 20) / L.per; return {x:L.tray.x + 10 + (col + .5) * cw, y:L.tray.y + 8 + (row + 1) * L.rowH - L.bw * .14 - 4}; }
    function layerY(L, i){ var w = L.bw, hs = [w * .24, w * .07, w * .22, w * .07, w * .42], y = 0; for (var j = 0; j < i; j++) y += hs[j] * (j === 1 || j === 3 ? .7 : .92); return y; }
    /* ---------- ingrédients en volume ---------- */
    function seeds(ctx, x, y, w, h, n){ var rr = C4.rnd(Math.round(w * 7) + n); ctx.fillStyle = "rgba(240,222,180,.75)"; for (var i = 0; i < n; i++){ var a = rr() * Math.PI, d = rr() * .8, sx = x + Math.cos(a) * w * .42 * d, sy = y - h * .25 - Math.sin(a) * h * .55 * (1 - d * .4); ctx.beginPath(); ctx.ellipse(sx, sy, Math.max(.8, w * .028), Math.max(.5, w * .016), rr() * 3, 0, 6.2832); ctx.fill(); } }
    function bunTop(ctx, x, y, w, h){
      var g = ctx.createRadialGradient(x - w * .15, y - h * .8, w * .05, x, y - h * .3, w * .62); g.addColorStop(0, "#e2b073"); g.addColorStop(.55, "#c48a45"); g.addColorStop(1, "#8f5a2a");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w / 2, y - h * 1.25, x + w / 2, y - h * 1.25, x + w / 2, y); ctx.quadraticCurveTo(x, y + h * .12, x - w / 2, y); ctx.fill();
      ctx.strokeStyle = "rgba(90,45,12,.35)"; ctx.lineWidth = 1; ctx.stroke();
      if (w > 18) seeds(ctx, x, y, w, h, w > 34 ? 9 : 5);
    }
    function bunBottom(ctx, x, y, w, h){
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#e0a458"); g.addColorStop(1, "#9a5b22");
      ctx.fillStyle = g; C4.rr(ctx, x - w / 2, y - h, w, h, Math.min(h * .45, w * .2)); ctx.fill();
      ctx.fillStyle = "#f3ddb0"; ctx.beginPath(); ctx.ellipse(x, y - h + 1, w * .46, Math.max(1, h * .2), 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(90,45,12,.3)"; ctx.lineWidth = 1; C4.rr(ctx, x - w / 2, y - h, w, h, Math.min(h * .45, w * .2)); ctx.stroke();
    }
    function steak(ctx, x, y, w, h){
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#7b4527"); g.addColorStop(.5, "#5a2f17"); g.addColorStop(1, "#38190a");
      ctx.fillStyle = g; C4.rr(ctx, x - w * .52, y - h, w * 1.04, h, h * .5); ctx.fill();
      ctx.strokeStyle = "rgba(30,12,4,.55)"; ctx.lineWidth = Math.max(1, h * .12); ctx.beginPath();
      for (var i = -2; i <= 2; i++){ ctx.moveTo(x + i * w * .17 - w * .05, y - h * .85); ctx.lineTo(x + i * w * .17 + w * .05, y - h * .25); } ctx.stroke();
    }
    function cheese(ctx, x, y, w, h, melt){
      /* tranche jaune mat ; un liseré plus sombre sépare les tranches pour qu'on puisse les compter */
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#f0c23a"); g.addColorStop(1, "#dca21c");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * .5, y - h); ctx.lineTo(x + w * .5, y - h); ctx.lineTo(x + w * .54, y); ctx.lineTo(x - w * .54, y); ctx.closePath(); ctx.fill();
      if (melt){ ctx.fillStyle = "#e5ad25"; ctx.beginPath(); ctx.moveTo(x - w * .5, y); ctx.quadraticCurveTo(x - w * .46, y + w * .1, x - w * .4, y); ctx.moveTo(x + w * .3, y); ctx.quadraticCurveTo(x + w * .38, y + w * .12, x + w * .46, y); ctx.fill(); }
      ctx.strokeStyle = "rgba(140,88,0,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - w * .54, y - .5); ctx.lineTo(x + w * .54, y - .5); ctx.stroke();
      ctx.strokeStyle = "rgba(140,88,0,.35)"; ctx.beginPath(); ctx.moveTo(x - w * .5, y - h); ctx.lineTo(x - w * .54, y); ctx.moveTo(x + w * .5, y - h); ctx.lineTo(x + w * .54, y); ctx.stroke();
    }
    function item(ctx, r, x, y, w, kI, layer){
      var h = thick(r, w);
      if (r === 0){ if (layer === 4 || layer == null) bunTop(ctx, x, y, w, w * .34); else bunBottom(ctx, x, y, w, w * .24); }
      else if (r === 1) steak(ctx, x, y, w, layer == null ? h : w * .22);
      else cheese(ctx, x, y, w, layer == null ? h : w * .07, layer != null);
    }
    function paper(ctx, x, y, w, k){ ctx.save(); ctx.translate(x, y - w * .05); ctx.rotate((k % 3 - 1) * .06); ctx.fillStyle = "#f4efe3"; ctx.fillRect(-w * .62, -w * .16, w * 1.24, w * .34); ctx.strokeStyle = "rgba(150,130,100,.35)"; ctx.lineWidth = 1; ctx.strokeRect(-w * .62, -w * .16, w * 1.24, w * .34); ctx.restore(); }
    function plate(ctx, x, y, r){ V3.shadow(ctx, x, y + 2, r * 1.05, 4, .22); var g = ctx.createRadialGradient(x - r * .2, y - 2, 1, x, y, r); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d9dee4"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * .16 + 2, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,100,115,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.strokeStyle = "rgba(90,100,115,.18)"; ctx.beginPath(); ctx.ellipse(x, y, r * .62, r * .1 + 1, 0, 0, 6.2832); ctx.stroke(); }
    function burgerAt(ctx, L, b, upTo){ var p = slotPos(L, b), w = L.bw; paper(ctx, p.x, p.y, w, b); V3.shadow(ctx, p.x, p.y + 1, w * .5, 3, .25); for (var i = 0; i < upTo; i++) item(ctx, LAY[i], p.x, p.y - layerY(L, i), w, 0, i); }
    /* ---------- interaction : un clic sur une pile en ajoute, boutons − et + dessinés ---------- */
    c.pointer(function(type, p){
      if (type === "move"){ var on = st.hits.some(function(h){ return p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h; }); c.cv.style.cursor = on ? "pointer" : "default"; return; }
      if (type !== "down") return;
      st.hits.forEach(function(h){ if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h){ user(); var s = sl[h.r]; s.set(Math.max(0, Math.min(MAX[h.r], s.value + h.d * NEED[h.r]))); st.pulse[h.r] = 1; } });
      k.redraw();
    });
    var lp = k.loop(function(dt){
      st.t += dt; var h = have(), B = nB(h);
      st.pulse = st.pulse.map(function(v){ return Math.max(0, v - dt * 2.5); });
      if (st.prog > B) st.prog = B;
      if (st.prog < B){ st.prog = Math.min(B, st.prog + dt / (st.auto ? .85 : .5)); st.hold = 0; }
      else if (st.auto){ st.hold += dt; if (st.hold > 3.6){ st.hold = 0; st.pre = (st.pre + 1) % PRE.length; PRE[st.pre].forEach(function(v, i){ sl[i].set(v); }); st.prog = 0; } }
      k.redraw();
    });
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, h = have(), q = quot(h), B = nB(h), done = Math.floor(st.prog + 1e-9), f = Math.max(0, st.prog - done), fin = st.prog >= B - 1e-9;
      if (B === 0) fin = true;
      /* le compteur avance avec les burgers montés : la réponse n'apparaît qu'à la fin */
      var shownB = fin ? B : done;
      /* ingrédients déjà pris : burgers terminés + couches du burger en cours (vol commencé) */
      var started = done < B ? Math.min(5, Math.floor(f * 5 * 1.0001) + (f > 0 ? 1 : 0)) : 0, taken = [0, 0, 0];
      for (var r = 0; r < 3; r++) taken[r] = done * NEED[r];
      for (var i = 0; i < started; i++) taken[LAY[i]]++;
      c.clear();
      /* ---- cuisine : carrelage, plan de travail en bois ---- */
      var yC = L.yS + 8;
      var gw = ctx.createLinearGradient(0, 0, 0, yC); gw.addColorStop(0, "#f6f3ec"); gw.addColorStop(1, "#e7e1d5"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yC);
      ctx.strokeStyle = "rgba(150,140,120,.22)"; ctx.lineWidth = 1;
      for (var ty = 0, row = 0; ty < yC; ty += 22, row++){ ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke(); for (var tx = (row % 2) * 22; tx < W; tx += 44){ ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, Math.min(yC, ty + 22)); ctx.stroke(); } }
      var gt = ctx.createLinearGradient(0, yC, 0, H); gt.addColorStop(0, "#caa27a"); gt.addColorStop(.6, "#b88d63"); gt.addColorStop(1, "#a27852"); ctx.fillStyle = gt; ctx.fillRect(0, yC, W, H - yC);
      ctx.strokeStyle = "rgba(110,72,40,.18)"; ctx.lineWidth = 1.2; var rg = C4.rnd(41);
      for (var gI = 0; gI < 14; gI++){ var gy = yC + 8 + rg() * (H - yC - 40); ctx.beginPath(); ctx.moveTo(0, gy); ctx.bezierCurveTo(W * .3, gy + (rg() - .5) * 10, W * .6, gy + (rg() - .5) * 10, W, gy + (rg() - .5) * 6); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(0, yC, W, 2);
      var fy = H - (L.mob ? 70 : 22); var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#8a6440"); gf.addColorStop(1, "#5e4128"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(0, fy, W, 1.5);
      if (L.mob){ /* façade du meuble sous le plan de travail : portes et poignées */
        var nd = 3, dw = (W - 16) / nd; for (var d = 0; d < nd; d++){ var dx = 8 + d * dw; var gd = ctx.createLinearGradient(dx, 0, dx + dw, 0); gd.addColorStop(0, "#7a5636"); gd.addColorStop(.5, "#8d6643"); gd.addColorStop(1, "#6e4c2f"); ctx.fillStyle = gd; C4.rr(ctx, dx + 3, fy + 10, dw - 6, H - fy - 12, 4); ctx.fill(); ctx.strokeStyle = "rgba(40,25,12,.45)"; ctx.lineWidth = 1; ctx.stroke();
          var hx = dx + dw / 2, gh = ctx.createLinearGradient(hx - 14, 0, hx + 14, 0); gh.addColorStop(0, "#9aa3ad"); gh.addColorStop(.5, "#eef1f4"); gh.addColorStop(1, "#8a939d"); ctx.fillStyle = gh; C4.rr(ctx, hx - 14, fy + 20, 28, 5, 2.5); ctx.fill(); } }
      /* ---- ardoise de la recette ---- */
      var sb = L.slate; ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#8a6440"; C4.rr(ctx, sb.x, sb.y, sb.w, sb.h, 6); ctx.fill(); ctx.restore();
      var gs = ctx.createLinearGradient(0, sb.y, 0, sb.y + sb.h); gs.addColorStop(0, "#36423d"); gs.addColorStop(1, "#27302c"); ctx.fillStyle = gs; C4.rr(ctx, sb.x + 5, sb.y + 5, sb.w - 10, sb.h - 10, 4); ctx.fill();
      var recipe = "recette : 2 demi-pains + 1 steak + 2 tranches de fromage → 1 burger", lbB = fin ? "burgers possibles : " + B : "burgers montés : " + done;
      if (L.mob){
        S.draw.text(c, "recette : 2 demi-pains + 1 steak + 2 fromages", sb.x + 14, sb.y + 22, {size:13, color:"#c9d3c8", align:"left", weight:700});
        S.draw.text(c, lbB, sb.x + 14, sb.y + 52, {size:20, color:"#f3f0e4", align:"left", weight:800});
      } else {
        /* à droite : « burgers montés » pendant le montage, « burgers possibles » à la fin, le nombre en grand dessous */
        ctx.save(); ctx.font = "700 13px Mulish, system-ui, sans-serif"; var rw = ctx.measureText(recipe).width, lw2 = ctx.measureText("burgers possibles").width; ctx.restore();
        S.draw.text(c, rw < sb.w - lw2 - 64 ? recipe : "recette : 2 demi-pains + 1 steak + 2 fromages", sb.x + 16, sb.y + 22, {size:13, color:"#c9d3c8", align:"left", weight:700});
        S.draw.text(c, "comme une équation : 2 P + S + 2 F → B", sb.x + 16, sb.y + 44, {size:12, color:"#9fb0a6", align:"left", weight:700});
        S.draw.text(c, fin ? "burgers possibles" : "burgers montés", sb.x + sb.w - 18, sb.y + 19, {size:13, color:"#c9d3c8", align:"right", weight:700});
        S.draw.text(c, String(fin ? B : done), sb.x + sb.w - 18, sb.y + 43, {size:26, color:"#f3f0e4", align:"right", weight:800});
      }
      /* étiquette centrée sur x, mais toujours entièrement dans le cadre */
      function tagIn(t, x, y, o){ ctx.save(); ctx.font = o.weight + " " + o.size + "px Mulish, system-ui, sans-serif"; var tw = ctx.measureText(t).width / 2 + 10; ctx.restore(); S.draw.text(c, t, Math.max(tw, Math.min(W - tw, x)), y, o); }
      /* ---- piles d'ingrédients ---- */
      st.hits = [];
      var minQ = Math.min(q[0], q[1], q[2]), limN = []; for (r = 0; r < 3; r++) if (Math.abs(q[r] - minQ) < 1e-9) limN.push(NAME[r]);
      for (r = 0; r < 3; r++){
        var z = L.z[r], rem = h[r] - taken[r], hI = r === 0 ? L.iw * .36 : thick(r, L.iw);
        for (var pj = 0; pj < NP[r]; pj++) plate(ctx, z.x + (pj + .5) * L.pw, L.yS + 1, L.iw * .7);
        for (var kI = 0; kI < rem; kI++){ var pp = pilePos(L, r, kI); item(ctx, r, pp.x, pp.y, L.iw * (1 + .06 * st.pulse[r] * (kI === rem - 1 ? 1 : 0)), kI, null); }
        /* à la fin : « reste n » juste au-dessus de la pile la plus haute, « limitant » au-dessus */
        var isLim = Math.abs(q[r] - minQ) < 1e-9, topY = rem > 0 ? pilePos(L, r, rem - 1 - ((rem - 1) % NP[r])).y - hI - 14 : L.yS - 20;
        if (fin && rem > 0) tagIn("reste " + rem, z.x + z.w / 2, topY, {size:13, color:"#6b4a1c", weight:800, bg:"rgba(255,248,232,.95)"});
        if (fin && isLim) tagIn(rem > 0 ? "limitant" : "limitant : épuisé", z.x + z.w / 2, rem > 0 ? topY - 24 : topY, {size:13, color:"#fff", weight:700, bg:"rgba(150,62,50,.92)"});
        /* étiquette : quantité ÷ coefficient */
        var cy0 = L.yS + 22, isMin = Math.abs(q[r] - minQ) < 1e-9;
        S.draw.text(c, NAME[r] + " : " + h[r], z.x + z.w / 2, cy0, {size:13, color:"#2b1d10", weight:800});
        var qs = h[r] + " ÷ " + NEED[r] + " = " + S.fmt(q[r], 1);
        S.draw.text(c, qs, z.x + z.w / 2, cy0 + 20, {size:13, color:isMin ? "#fff" : "#3d2b17", weight:800, bg:isMin ? "rgba(150,62,50,.92)" : "rgba(255,248,236,.85)"});
        /* boutons − et + */
        ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var qw = ctx.measureText(qs).width; ctx.restore();
        var bpos = L.mob ? [[-1, z.x + z.w / 2 - 30, cy0 + 34], [1, z.x + z.w / 2 + 8, cy0 + 34]] : [[-1, z.x + z.w / 2 - qw / 2 - 34, cy0 + 9], [1, z.x + z.w / 2 + qw / 2 + 12, cy0 + 9]];
        bpos.forEach(function(bt){ var bx = bt[1], by = bt[2]; st.hits.push({r:r, d:bt[0], x:bx - 4, y:by - 4, w:30, h:30});
          ctx.save(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "rgba(92,64,38,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx + 11, by + 11, 10, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.text(c, bt[0] < 0 ? "−" : "+", bx + 11, by + 11.5, {size:15, color:"#5c4026", weight:800}); });
        st.hits.push({r:r, d:1, x:z.x + 20, y:L.yS - Math.max(30, Math.ceil(Math.max(rem, 1) / NP[r]) * thick(r, L.iw)) - 10, w:z.w - 40, h:Math.max(30, Math.ceil(Math.max(rem, 1) / NP[r]) * thick(r, L.iw)) + 14});
      }
      /* ---- plateau de service ---- */
      var T = L.tray; V3.shadow(ctx, T.x + T.w / 2, T.y + T.h + 2, T.w * .52, 8, .3);
      var gtr = ctx.createLinearGradient(0, T.y, 0, T.y + T.h); gtr.addColorStop(0, "#5b5047"); gtr.addColorStop(1, "#3e3630"); ctx.fillStyle = gtr; C4.rr(ctx, T.x, T.y, T.w, T.h, 12); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 2; C4.rr(ctx, T.x + 4, T.y + 4, T.w - 8, T.h - 8, 9); ctx.stroke();
      for (var b = 0; b < Math.min(done, 15); b++) burgerAt(ctx, L, b, 5);
      /* burger en cours : couches posées + couche en vol */
      if (done < B){
        var cur = Math.max(0, Math.min(4.999, f * 5)), li = Math.floor(cur), tt = C4.ease(cur - li), ps = slotPos(L, done);
        V3.shadow(ctx, ps.x, ps.y + 1, L.bw * .55, 4, .3);
        for (i = 0; i < li; i++) item(ctx, LAY[i], ps.x, ps.y - layerY(L, i), L.bw, 0, i);
        var rr0 = LAY[li], src = pilePos(L, rr0, h[rr0] - taken[rr0]), dst = {x:ps.x, y:ps.y - layerY(L, li)};
        var mx = (src.x + dst.x) / 2, my = Math.min(src.y, dst.y) - 50, a = 1 - tt;
        var fx = a * a * src.x + 2 * a * tt * mx + tt * tt * dst.x, fyy = a * a * src.y + 2 * a * tt * my + tt * tt * dst.y;
        item(ctx, rr0, fx, fyy, C4.lerp(L.iw, L.bw, tt), 0, li);
      }
      if (B === 0) S.draw.text(c, "aucun burger possible : il manque " + (h[0] < 2 ? "des demi-pains" : h[1] < 1 ? "un steak" : "du fromage"), T.x + T.w / 2, T.y + T.h / 2, {size:13, color:"#f3f0e4", weight:800});
      /* légende du plateau */
      var leg = "burgers montés : " + (fin ? B : done), legL = leg + (fin && B > 0 ? " (limité par " + limN.map(art).join(" et ") + ")" : "");
      ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; if (ctx.measureText(legL).width < T.w - 30) leg = legL; ctx.restore();
      S.draw.text(c, leg, T.x + 14, T.y + T.h - 14, {size:13, color:"#dfe6ee", weight:800, align:"left"});
      /* ---- lectures ---- */
      var rest = [h[0] - 2 * B, h[1] - B, h[2] - 2 * B], lim2 = []; for (r = 0; r < 3; r++) if (Math.abs(q[r] - minQ) < 1e-9) lim2.push(NAME[r]);
      ro.set(0, fin ? String(B) : "…"); ro.set(1, fin ? lim2.join(" et ") : "…"); if (!fin){ ro.set(2, "…"); nt.set("Les burgers se montent un à un : 2 demi-pains, 1 steak et 2 tranches de fromage par burger. Burgers montés : " + done + ".", ""); return; } ro.set(2, rest[0] + " demi-pain" + (rest[0] > 1 ? "s" : "") + " · " + rest[1] + " steak" + (rest[1] > 1 ? "s" : "") + " · " + rest[2] + " tranche" + (rest[2] > 1 ? "s" : ""));
      var zero = rest[0] === 0 && rest[1] === 0 && rest[2] === 0, exc = [];
      /* seuls les réactifs dont il reste quelque chose sont « en excès » */
      if (rest[0] > 0) exc.push(rest[0] + " demi-pain" + (rest[0] > 1 ? "s" : "")); if (rest[1] > 0) exc.push(rest[1] + " steak" + (rest[1] > 1 ? "s" : "")); if (rest[2] > 0) exc.push(rest[2] + " tranche" + (rest[2] > 1 ? "s" : "") + " de fromage");
      nt.set(B === 0 ? "Impossible de monter un burger : il manque au moins un ingrédient." :
        "Quotients : " + h[0] + " ÷ 2 = " + S.fmt(q[0], 1) + " ; " + h[1] + " ÷ 1 = " + h[1] + " ; " + h[2] + " ÷ 2 = " + S.fmt(q[2], 1) + ". Le plus petit donne <b>" + B + " burger" + (B > 1 ? "s" : "") + "</b> : " + (lim2.length > 1 ? lim2.map(art).join(" et ") + " sont limitants" : art(lim2[0]) + (lim2[0] === "fromage" ? " est limitant" : " sont limitants")) + ". " +
        (zero ? "Il ne reste rien : les ingrédients sont dans les proportions de la recette." : "Reste en excès : " + exc.join(", ") + "."), zero ? "ok" : "");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c07-melange", ch:"c07", tag:"Original",
  titre:"Mélange de réactifs : qui est limitant ?",
  resume:"Deux masses de réactifs, une équation : compare n / coefficient pour trouver le limitant et ce qui reste.",
  but:"Choisis une réaction et deux masses. Regarde les barres « n / coefficient » : la plus petite désigne le réactif limitant.",
  aRetenir:"Pour chaque réactif : n = m / M puis n / coefficient. Le plus petit rapport désigne le limitant ; ξ_max est ce rapport. Excès restant : n − coefficient × ξ_max.",
  piege:"Avec 10 g de magnésium et 8 g de dioxygène (2 Mg + O₂), c'est le magnésium le limitant, alors qu'il y a plus de grammes de Mg que de O₂ !",
  build:function(k, S){
    var c = k.canvas(300);
    var keys = ["mgo","eau","nh3","ch4","fe","al","fes","zn","mghcl","acid"];
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "mgo");
    var a = k.slider("Masse du réactif 1", 0.5, 100, 0.5, 10, "g"), b = k.slider("Masse du réactif 2", 0.5, 100, 0.5, 8, "g");
    var ro = k.readouts(["Limitant", "ξ max", "Produit principal", "Excès qui reste"]);
    var nt = k.note("", "");
    k.draw(function(){
      var e = C4.REAC[rx.value], m = [a.value, b.value], M = e.r.map(function(t){ return C4.M(t[1]); }), n = [m[0] / M[0], m[1] / M[1]], rt = [n[0] / e.r[0][0], n[1] / e.r[1][0]];
      var xm = Math.min(rt[0], rt[1]), li = rt[0] <= rt[1] ? 0 : 1, eq = Math.abs(rt[0] - rt[1]) < 1e-9, ex = 1 - li;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, mx = Math.max(rt[0], rt[1]);
      C4.label(c, C4.eqU(rx.value), W / 2, 14, "#2c3a4e", 13);
      C4.label(c, "n / coefficient (mol)", 8, 40, "#5f6b7a", 12, "left");
      e.r.forEach(function(t, i){
        var y = 56 + i * 40, w = (W - 130) * rt[i] / mx; ctx.fillStyle = i === li ? "#c0321d" : "#8a95a3"; ctx.fillRect(100, y, Math.max(2, w), 24);
        C4.label(c, C4.uni(t[1]) + " (" + S.fmt(m[i], 1) + " g)", 8, y + 12, "#0f1b2d", 12, "left");
        C4.tag(c, S.fmt(n[i], 3) + " / " + t[0] + " = " + S.fmt(rt[i], 3), 104, y + 12, "#fff", 12, "left");
      });
      /* avant / après en grammes */
      var sp = e.r.map(function(t, i){ return {f:t[1], m0:m[i], m1:(n[i] - t[0] * xm) * M[i]}; }).concat(e.p.map(function(t){ return {f:t[1], m0:0, m1:t[0] * xm * C4.M(t[1])}; }));
      var mxm = Math.max.apply(0, sp.map(function(s){ return Math.max(s.m0, s.m1); })) || 1, cw = (W - 20) / sp.length, base = 262, hs = 100 / mxm;
      sp.forEach(function(s, i){ var x0 = 10 + i * cw;
        ctx.fillStyle = "#dfe4ea"; ctx.fillRect(x0 + cw * 0.1, base - s.m0 * hs, cw * 0.36, s.m0 * hs);
        ctx.fillStyle = i < e.r.length ? "#c0321d" : "#24775a"; ctx.fillRect(x0 + cw * 0.5, base - s.m1 * hs, cw * 0.36, s.m1 * hs);
        C4.label(c, S.fmt(s.m1, 1), x0 + cw * 0.68, base - s.m1 * hs - 8, "#0f1b2d", 11); C4.label(c, C4.uni(s.f), x0 + cw / 2, base + 14, "#0f1b2d", 12); });
      C4.label(c, "masses (g) : gris = avant, couleur = après", W / 2, 290, "#5f6b7a", 12);
      var pr = e.p[0], mp = pr[0] * xm * C4.M(pr[1]), left = (n[ex] - e.r[ex][0] * xm) * M[ex];
      ro.set(0, eq ? "aucun (proportions exactes)" : C4.sub(e.r[li][1])); ro.set(1, S.fmt(xm, 3) + " mol"); ro.set(2, C4.sub(pr[1]) + " : " + S.fmt(mp, 2) + " g"); ro.set(3, eq ? "0 g" : C4.sub(e.r[ex][1]) + " : " + S.fmt(left, 2) + " g");
      nt.set(eq ? "Les réactifs sont dans les proportions exactes de l'équation : ils sont consommés ensemble." : "Limitant : " + C4.sub(e.r[li][1]) + ". Comparer les grammes ne suffit pas : " + (li === (m[0] <= m[1] ? 0 : 1) ? "ici, le réactif de plus petite masse est aussi le limitant, mais ce n'est pas une règle." : "ici, le limitant n'est pas celui qu'on a en plus petite masse."), "");
    });
  }
});

SFA.sim({
  id:"c4-c07-rendement", ch:"c07", tag:"Rendement",
  titre:"Rendement d'une synthèse d'aspirine",
  resume:"Chauffage à reflux, cristallisation dans la glace, filtration sur Büchner, pesée : on suit la synthèse et on compare les cristaux obtenus au maximum possible.",
  but:"Règle les quantités d'acide salicylique et d'anhydride acétique : le réactif limitant fixe la masse maximale d'aspirine. Les quatre étapes de la synthèse défilent (clique sur une étape pour t'y arrêter, fais glisser le montage pour le faire tourner). Règle enfin la masse d'aspirine réellement pesée : le rendement compare le tas obtenu au tas théorique.",
  aRetenir:"Rendement = masse (ou quantité) obtenue / masse (ou quantité) théorique × 100. La masse théorique se calcule avec le réactif limitant, comme si la réaction était totale : ici m(théorique) = n(limitant) × M(aspirine) = n × 180 g/mol, car l'équation est 1 : 1 → 1.",
  piege:"Un rendement supérieur à 100 % est impossible : il signale un produit encore humide ou impur, mal séché avant la pesée. Et un rendement de 70 % ne veut pas dire que 30 % de la masse a disparu : les atomes sont ailleurs (cristaux restés dans le filtrat ou sur la verrerie, réaction incomplète, produits secondaires).",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 530; });
    var ms = k.slider("Acide salicylique C₇H₆O₃", 1, 5, 0.1, 2, "g");
    var va = k.slider("Anhydride acétique C₄H₆O₃", 0.5, 8, 0.5, 5, "mL");
    var mo = k.slider("Aspirine réellement obtenue (pesée)", 0, 5, 0.05, 1.85, "g", function(){ st.ph = 3; st.pt = 1.3; });
    var autoT = k.toggle("Enchaîner les étapes", true, function(v){ st.auto = v; });
    var ro = k.readouts(["Limitant", "Masse théorique", "Rendement"]);
    var nt = k.note("", "");
    k.note("Données : M(acide salicylique) = 138 g/mol ; M(anhydride acétique) = 102 g/mol ; M(aspirine) = 180 g/mol ; masse volumique de l'anhydride 1,08 g/mL. Dans le ballon, on ajoute quelques gouttes d'acide sulfurique (catalyseur) et de la pierre ponce (ébullition régulière). Équation : C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + C₂H₄O₂.", "");
    var PH = ["Reflux", "Glace", "Büchner", "Pesée"], PHL = ["chauffage à reflux : la réaction a lieu", "dans la glace : les cristaux apparaissent", "filtration sur Büchner : on garde les cristaux", "séchage puis pesée"];
    var st = {ph:0, pt:0, auto:true, t:0, a:.5, user:0, chips:[]}, DUR = [2.5, 2.5, 2.5, 3.5];
    function stopAuto(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    c.pointer(function(type, p){
      if (type === "move"){ var on = st.chips.some(function(r){ return CH(r, p); }); c.cv.style.cursor = on ? "pointer" : "ew-resize"; return; }
      if (type === "down"){ for (var i = 0; i < st.chips.length; i++) if (CH(st.chips[i], p)){ stopAuto(); st.ph = i; st.pt = 0; k.redraw(); return; } st.lx = p.x; }
      if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * .012; st.lx = p.x; st.user = 3; }
      if (type === "up") st.lx = null;
    });
    function CH(r, p){ return p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h; }
    var lp = k.loop(function(dt){ st.t += dt; st.pt += dt; if (st.auto && st.pt > DUR[st.ph]){ st.ph = (st.ph + 1) % 4; st.pt = 0; } if (st.user > 0) st.user -= dt; else if (st.lx == null) st.a = .5 + .45 * Math.sin(st.t * .35); k.redraw(); });
    /* ---------- verrerie ---------- */
    function glassStroke(ctx){ ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.stroke(); }
    function flask(ctx, x, y, R, lvl, liq, crystals, boil){
      /* ballon : centre (x, y), rayon R ; col vers le haut */
      var nw = R * .32;
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fillStyle = "rgba(226,238,248,.45)"; ctx.fill();
      ctx.clip(); var ly = y + R - 2 * R * lvl; var gl = ctx.createLinearGradient(0, ly, 0, y + R); gl.addColorStop(0, V3.rgba(liq, .55)); gl.addColorStop(1, V3.rgba(liq, .85)); ctx.fillStyle = gl; ctx.fillRect(x - R, ly, 2 * R, 2 * R);
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x - R, ly, 2 * R, 1.5);
      if (boil){ var rp = C4.rnd(11); for (var pi = 0; pi < 4; pi++){ var px = x + (pi - 1.5) * R * .2 + (rp() - .5) * 4, py = y + R * .26 - rp() * 3, pr = R * .055 + rp() * 2; ctx.fillStyle = "#8f8a80"; ctx.beginPath(); ctx.ellipse(px, py, pr * 1.3, pr, rp(), 0, 6.2832); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.arc(px - pr * .4, py - pr * .3, pr * .35, 0, 6.2832); ctx.fill(); } }
      if (boil) for (var i = 0; i < 12; i++){ var ph = (st.t * 1.3 + i / 12) % 1, bx = x + Math.sin(i * 2.4) * R * .6, by = y + R * .85 - ph * (y + R * .85 - ly); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 1.5 + ph * 2.5, 0, 6.2832); ctx.stroke(); }
      if (crystals > 0){ var r = C4.rnd(3), n = Math.round(40 * crystals); for (var j = 0; j < n; j++){ var cx = x + (r() - .5) * R * 1.4, cy = y + R * (.35 + .55 * r()), an = r() * 3.14, L = R * (.08 + .1 * r()); ctx.strokeStyle = "rgba(255,255,255,.98)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - Math.cos(an) * L, cy - Math.sin(an) * L); ctx.lineTo(cx + Math.cos(an) * L, cy + Math.sin(an) * L); ctx.stroke(); ctx.strokeStyle = "rgba(110,125,145,.9)"; ctx.lineWidth = .9; ctx.stroke(); } }
      ctx.restore();
      ctx.save(); ctx.fillStyle = "rgba(226,238,248,.5)"; ctx.fillRect(x - nw / 2, y - R * 1.75, nw, R * .85);
      ctx.beginPath(); var a0 = Math.asin(nw / 2 / R); ctx.moveTo(x - nw / 2, y - R * 1.75); ctx.lineTo(x - nw / 2, y - Math.cos(a0) * R); ctx.arc(x, y, R, -Math.PI / 2 - a0, -Math.PI / 2 + a0, true); ctx.lineTo(x + nw / 2, y - R * 1.75); glassStroke(ctx);
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R * .78, 3.5, 4.3); ctx.stroke(); ctx.restore();
      return y - R * 1.75;
    }
    function rod(ctx, x, yTop, yBot){ var g = ctx.createLinearGradient(x - 4, 0, x + 4, 0); g.addColorStop(0, "#6c7685"); g.addColorStop(.5, "#eef2f6"); g.addColorStop(1, "#5a6473"); ctx.fillStyle = g; ctx.fillRect(x - 3.5, yTop, 7, yBot - yTop); }
    /* pince de laboratoire : noix sur la tige, bras, mâchoires métalliques */
    function clamp(ctx, x0, x1, y, jaw){
      ctx.save(); var dir = x1 > x0 ? 1 : -1;
      var ga = ctx.createLinearGradient(0, y - 3, 0, y + 3); ga.addColorStop(0, "#c9d0da"); ga.addColorStop(1, "#6f7a8a"); ctx.fillStyle = ga; ctx.fillRect(Math.min(x0, x1 - dir * jaw), y - 3, Math.abs(x1 - dir * jaw - x0), 6);
      var gb = ctx.createLinearGradient(x0 - 8, y - 8, x0 + 8, y + 8); gb.addColorStop(0, "#d8dee6"); gb.addColorStop(1, "#5f6a7a"); ctx.fillStyle = gb; C4.rr(ctx, x0 - 8, y - 8, 16, 16, 3); ctx.fill();
      ctx.fillStyle = "#4a5464"; ctx.beginPath(); ctx.arc(x0 - dir * 11, y, 3.5, 0, 6.2832); ctx.fill(); ctx.fillRect(x0 - dir * 14 - 2, y - 1.5, 4, 3);
      ctx.strokeStyle = "#7d8898"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x1 - dir * jaw, y - 5); ctx.quadraticCurveTo(x1, y - 9, x1 + dir * jaw * .9, y - 4); ctx.moveTo(x1 - dir * jaw, y + 5); ctx.quadraticCurveTo(x1, y + 9, x1 + dir * jaw * .9, y + 4); ctx.stroke();
      ctx.restore();
    }
    function hose(ctx, pts, col){ ctx.save(); ctx.strokeStyle = col || "#7fb3d9"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); ctx.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    function ice(ctx, x, y, s, rot){ ctx.save(); ctx.translate(x, y); ctx.rotate(rot); var g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, "rgba(255,255,255,.85)"); g.addColorStop(1, "rgba(170,205,235,.55)"); ctx.fillStyle = g; C4.rr(ctx, -s, -s, 2 * s, 2 * s, s * .45); ctx.fill(); ctx.strokeStyle = "rgba(120,160,200,.7)"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(-s * .5, -s * .6, s * .5, s * .18); ctx.restore(); }
    function heap(ctx, x, yb, w, h, ghost, wet){
      ctx.save();
      if (ghost){ ctx.setLineDash([5, 4]); ctx.strokeStyle = "rgba(31,75,158,.8)"; ctx.lineWidth = 1.6; ctx.fillStyle = "rgba(31,75,158,.08)"; }
      else { var g = ctx.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, wet ? "#eaf3fb" : "#ffffff"); g.addColorStop(1, wet ? "#a9c6e0" : "#cfd6df"); ctx.fillStyle = g; ctx.strokeStyle = "rgba(90,105,125,.6)"; ctx.lineWidth = 1; }
      ctx.beginPath(); ctx.moveTo(x - w / 2, yb); ctx.bezierCurveTo(x - w * .3, yb - h * .9, x - w * .12, yb - h, x, yb - h); ctx.bezierCurveTo(x + w * .12, yb - h, x + w * .3, yb - h * .9, x + w / 2, yb); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!ghost){ var r = C4.rnd(7); ctx.fillStyle = "rgba(160,172,190,.7)"; for (var i = 0; i < Math.min(30, w * h / 60); i++){ var px = x + (r() - .5) * w * .7, py = yb - r() * h * .8 * (1 - Math.abs(px - x) / (w * .5)); ctx.fillRect(px, py, 2, 1.2); } if (wet){ ctx.fillStyle = "rgba(59,143,208,.7)"; for (var j = 0; j < 5; j++){ ctx.beginPath(); ctx.arc(x + (j - 2) * w * .14, yb - h * .3 - (j % 2) * 5, 2.2, 0, 6.2832); ctx.fill(); } } }
      ctx.restore();
    }
    function watchGlass(ctx, x, y, w){ V3.shadow(ctx, x, y + w * .08, w * .5, w * .05, .3); var g = ctx.createLinearGradient(0, y - 6, 0, y + 6); g.addColorStop(0, "rgba(230,240,250,.7)"); g.addColorStop(1, "rgba(150,170,190,.8)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * .09, 0, 0, Math.PI); ctx.ellipse(x, y, w / 2, w * .04, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.2; ctx.stroke(); }
    function gauge(cx, cy, gr, frac, txt, col){
      var ctx = c.ctx; ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = Math.max(8, gr * .2); ctx.strokeStyle = "#e3e8ef"; ctx.beginPath(); ctx.arc(cx, cy, gr, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
      if (frac > 0){ ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, gr, Math.PI * .75, Math.PI * .75 + Math.PI * 1.5 * Math.min(1, frac)); ctx.stroke(); } ctx.restore();
      S.draw.text(c, txt, cx, cy - 2, {size:Math.max(16, gr * .44), color:"#0f1b2d", weight:800});
      S.draw.text(c, "rendement", cx, gr > 45 ? cy + gr * .62 : cy + gr + 8, {size:12, color:"#5f6b7a"});
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460;
      var ns = ms.value / 138, na = va.value * 1.08 / 102, li = ns <= na ? "acide salicylique" : "anhydride acétique", xm = Math.min(ns, na), th = xm * 180, mob2 = mo.value, rd = mob2 / th * 100, wet = rd > 100.5;
      var ph = st.ph, pt = st.pt, sx0 = 0, sx1 = mob ? W : W * .64, top = mob ? 196 : 68, yb = H - (mob ? 30 : 34), sW = sx1 - sx0, cx = (sx0 + sx1) / 2;
      c.clear();
      var gw = ctx.createLinearGradient(0, 0, 0, yb); gw.addColorStop(0, "#f2f6fa"); gw.addColorStop(1, "#dbe4ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yb);
      ctx.fillStyle = "rgba(120,140,165,.09)"; for (var ty = 20; ty < yb; ty += 34) ctx.fillRect(0, ty, W, 1);
      var gB = ctx.createLinearGradient(0, yb, 0, yb + 10); gB.addColorStop(0, "#56627a"); gB.addColorStop(1, "#3b4659"); ctx.fillStyle = gB; ctx.fillRect(0, yb, W, 10);
      var gF = ctx.createLinearGradient(0, yb + 10, 0, H); gF.addColorStop(0, "#2b3545"); gF.addColorStop(1, "#1c2431"); ctx.fillStyle = gF; ctx.fillRect(0, yb + 10, W, H - yb - 10);
      /* étapes */
      var cw = Math.min(118, (W - 20) / 4 - 6); st.chips = [];
      PH.forEach(function(s, i){ var x = W / 2 - 2 * (cw + 6) + 3 + i * (cw + 6), on = i === ph; st.chips.push({x:x, y:8, w:cw, h:30});
        ctx.save(); ctx.fillStyle = on ? "#1e3f8f" : "rgba(255,255,255,.92)"; C4.rr(ctx, x, 8, cw, 30, 15); ctx.fill(); ctx.strokeStyle = on ? "#1e3f8f" : "#c5cfdb"; ctx.lineWidth = 1.2; ctx.stroke();
        if (on && st.auto){ ctx.fillStyle = "rgba(255,255,255,.25)"; C4.rr(ctx, x, 8, cw * Math.min(1, pt / DUR[i]), 30, 15); ctx.fill(); } ctx.restore();
        S.draw.text(c, (i + 1) + " · " + s, x + cw / 2, 23.5, {size:12.5, color:on ? "#fff" : "#2c3a4e"}); });
      S.draw.text(c, PHL[ph], mob ? W / 2 : cx, mob ? 168 : 54, {size:12.5, color:"#1e3f8f", bg:"rgba(255,255,255,.9)"});
      /* ---------- bilan (à droite sur ordinateur, en haut sur téléphone) ---------- */
      var showW = ph === 3 ? C4.ease(Math.min(1, pt / 1.3)) : 0, shownM = mob2 * showW, ref = Math.max(th, mob2, .01), gcol = wet ? "#c0321d" : "#24775a";
      if (mob){
        S.draw.panel(c, 8, 44, W - 16, 106, {fill:"rgba(255,255,255,.95)"});
        var wM = Math.min(70, W * .18), gY = 108, hx1 = W * .17, hx2 = W * .45;
        watchGlass(ctx, hx1, gY, wM * 1.15); watchGlass(ctx, hx2, gY, wM * 1.15);
        var wT = Math.sqrt(th / ref) * wM, wO = Math.sqrt(shownM / ref) * wM; heap(ctx, hx1, gY, wT, wT * .42, true, false); if (shownM > 0) heap(ctx, hx2, gY, wO, wO * .42, false, wet);
        S.draw.text(c, "théorique " + S.fmt(th, 2) + " g", hx1, gY + 22, {size:12, color:"#1f4b9e"}); S.draw.text(c, "obtenu " + (ph === 3 ? S.fmt(shownM, 2) : "?") + " g", hx2, gY + 22, {size:12, color:"#24775a"});
        gauge(W * .8, 86, 32, ph === 3 ? showW * rd / 100 : 0, ph === 3 ? S.fmt(rd * showW, 1) + " %" : "0 %", gcol);
      } else {
        var px0 = sx1 + 6, pw = W - px0 - 8, pcx = px0 + pw / 2;
        S.draw.panel(c, px0, 46, pw, yb - 54, {fill:"rgba(255,255,255,.95)"});
        S.draw.text(c, "bilan de la synthèse", pcx, 62, {size:12, color:"#5f6b7a"});
        gauge(pcx, 132, Math.min(54, pw * .3), ph === 3 ? showW * rd / 100 : 0, ph === 3 ? S.fmt(rd * showW, 1) + " %" : "0 %", gcol);
        var wM2 = Math.min(104, pw * .55), gy1 = 270, gy2 = 390;
        watchGlass(ctx, pcx, gy1, wM2 * 1.15); var wT2 = Math.sqrt(th / ref) * wM2; heap(ctx, pcx, gy1, wT2, wT2 * .42, true, false);
        S.draw.text(c, "théorique : " + S.fmt(th, 2) + " g", pcx, gy1 + 24, {size:13, color:"#1f4b9e"});
        watchGlass(ctx, pcx, gy2, wM2 * 1.15); var wO2 = Math.sqrt(shownM / ref) * wM2; if (shownM > 0) heap(ctx, pcx, gy2, wO2, wO2 * .42, false, wet);
        S.draw.text(c, "obtenu : " + (ph === 3 ? S.fmt(shownM, 2) : "?") + " g", pcx, gy2 + 24, {size:13, color:"#24775a"});
      }
      /* ---------- montage de l'étape ---------- */
      var sceneH = yb - top, R = Math.min(60, (sceneH - 10) / 7.1, sW * .16), ca = Math.cos(st.a), sa = Math.sin(st.a);
      function off(x, z){ return {x:x * ca + z * sa, d:-x * sa + z * ca}; }
      var tapX = sx1 - 20;
      if (ph === 0 || ph === 1){
        if (ph === 1) R = Math.min((sceneH - 30) / 2.9, (sW / 2 - 8) / 1.5, 125);
        var fy = yb - (ph === 0 ? R * 1.9 : R * 1.15), rodO = off(-2.2 * R * (ph === 1 ? .8 : 1), -.4 * R), rx = cx + rodO.x, neckTop, rodTop = ph === 0 ? top + 2 : fy - R * 2.4;
        if (ph === 0 && rodO.d < 0) rod(ctx, rx, rodTop, yb);
        if (ph === 0){ V3.shadow(ctx, cx + rodO.x, yb, 34, 4, .35); ctx.fillStyle = "#3b4656"; ctx.fillRect(cx + rodO.x - 26, yb - 6, 52, 6); }
        if (ph === 0){
          var jw = R * 2.2; V3.shadow(ctx, cx, yb, jw * .6, 5, .35); ctx.fillStyle = "#7b8798"; ctx.fillRect(cx - jw / 2, yb - R * .45, jw, R * .45); ctx.strokeStyle = "#596577"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - jw * .4, yb - R * .4); ctx.lineTo(cx + jw * .4, yb - 4); ctx.moveTo(cx + jw * .4, yb - R * .4); ctx.lineTo(cx - jw * .4, yb - 4); ctx.stroke();
          var my = yb - R * .45, mw = R * 1.18, ymt = fy + R * .38;
          ctx.fillStyle = "#1d232c"; ctx.beginPath(); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, 6.2832); ctx.fill();
          S.draw.glow(c, cx, fy + R * .5, R * 1.25, "#ff7a2a", .3 + .12 * Math.sin(st.t * 4));
          neckTop = flask(ctx, cx, fy, R, .5, "#efe2bd", 0, true);
          var gm = ctx.createLinearGradient(cx - mw, 0, cx + mw, 0); gm.addColorStop(0, "#232a34"); gm.addColorStop(.4, "#5f6a7b"); gm.addColorStop(1, "#1e252e");
          ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(cx - mw, ymt); ctx.quadraticCurveTo(cx - mw, my, cx - mw * .55, my); ctx.lineTo(cx + mw * .55, my); ctx.quadraticCurveTo(cx + mw, my, cx + mw, ymt); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "rgba(255,140,60,.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, Math.PI); ctx.stroke();
          V3.ball(ctx, cx - mw * .7, ymt + R * .32, 5.5, "#9aa5b4");
          S.draw.text(c, "chauffe-ballon", cx + mw * .1, (ymt + my) / 2 + 10, {size:12, color:"#fff"});
          /* réfrigérant à boules : eau froide entrant en bas, sortant en haut */
          var jBot = neckTop - 4, jTop = Math.max(top + 4, jBot - R * 3.4), jr = R * .27, nb = 5, bh = (jBot - jTop - 24) / nb;
          ctx.fillStyle = "rgba(180,215,240,.45)"; ctx.fillRect(cx - jr, jTop + 8, 2 * jr, jBot - jTop - 16);
          ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.strokeRect(cx - jr, jTop + 8, 2 * jr, jBot - jTop - 16);
          for (var b = 0; b < nb; b++){ ctx.beginPath(); ctx.ellipse(cx, jTop + 14 + bh * (b + .5), jr * .62, bh * .45, 0, 0, 6.2832); ctx.fillStyle = "rgba(240,248,255,.6)"; ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.2; ctx.stroke(); }
          ctx.fillStyle = "rgba(226,238,248,.7)"; ctx.fillRect(cx - jr * .3, jTop, jr * .6, 10); ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 1.5; ctx.strokeRect(cx - jr * .3, jTop, jr * .6, 10); ctx.fillRect(cx - jr * .3, jBot - 8, jr * .6, 12);
          var nIn = jBot - 18, nOut = jTop + 20; ctx.fillStyle = "rgba(200,220,236,.9)"; ctx.fillRect(cx + jr, nIn - 3, 10, 6); ctx.fillRect(cx + jr, nOut - 3, 10, 6);
          for (var dI = 0; dI < 3; dI++){ var dp = (st.t * .7 + dI / 3) % 1; ctx.fillStyle = "rgba(59,143,208,.85)"; ctx.beginPath(); ctx.arc(cx + (dI - 1) * 3, jTop + 20 + dp * (fy - jTop - 20 - R * .3), 2.2, 0, 6.2832); ctx.fill(); }
          /* robinet au bord de la paillasse et évier */
          var tapTop = yb - R * 2.4; var gt = ctx.createLinearGradient(tapX - 5, 0, tapX + 5, 0); gt.addColorStop(0, "#6c7685"); gt.addColorStop(.5, "#e6ebf1"); gt.addColorStop(1, "#5a6473"); ctx.fillStyle = gt; ctx.fillRect(tapX - 5, tapTop, 10, yb - tapTop);
          ctx.strokeStyle = "#8b96a6"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(tapX, tapTop + 4); ctx.quadraticCurveTo(tapX, tapTop - 12, tapX - 16, tapTop - 8); ctx.stroke();
          ctx.fillStyle = "#2f6fd0"; C4.rr(ctx, tapX - 10, tapTop + 14, 20, 7, 3); ctx.fill();
          ctx.fillStyle = "#1d2532"; ctx.beginPath(); ctx.ellipse(tapX - 30, yb + 1, 14, 3.5, 0, 0, 6.2832); ctx.fill();
          hose(ctx, [tapX - 16, tapTop - 6, tapX - 40, tapTop + 40, cx + jr + 60, nIn + 10, cx + jr + 10, nIn]);
          hose(ctx, [cx + jr + 10, nOut, cx + jr + 70, nOut - 10, tapX - 30, yb - 60, tapX - 30, yb - 2]);
          clamp(ctx, rx, cx, neckTop + 8, R * .22); clamp(ctx, rx, cx, (jTop + jBot) / 2, jr + 3);
          if (rodO.d >= 0) rod(ctx, rx, rodTop, yb);
          S.draw.text(c, "eau froide", (cx + tapX) / 2 + 6, nIn + 26, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.85)"});
          S.draw.text(c, "dans le ballon : pierre ponce", mob ? W / 2 : cx, mob ? 184 : 74, {size:11, color:"#4a4034", bg:"rgba(255,255,255,.88)"});
          S.draw.text(c, "+ quelques gouttes d'acide (catalyseur)", mob ? W / 2 : cx, mob ? 199 : 89, {size:11, color:"#4a4034", bg:"rgba(255,255,255,.88)"});
        } else {
          /* cristallisoir de glace : statif derrière le bain, glaçons seulement autour du ballon */
          var bw = R * 2.9, bh2 = R * 1.3, bx = cx - bw / 2, byy = yb - bh2, rx1 = cx - R * 1.22, iceS = R * .13;
          neckTop = fy - R * 1.75;
          rod(ctx, rx1, neckTop - 24, yb); ctx.fillStyle = "#3b4656"; ctx.fillRect(rx1 - 24, yb - 6, 48, 6);
          V3.shadow(ctx, cx, yb, bw * .55, 6, .35);
          ctx.fillStyle = "rgba(170,210,240,.35)"; ctx.fillRect(bx, byy + bh2 * .22, bw, bh2 * .78);
          function icePos(k, row){ var span = bw / 2 - R - iceS * 2.2, side = k % 2 ? 1 : -1, j = Math.floor(k / 2); return [cx + side * (R + iceS * 1.3 + (j * .36 + .12) * span), byy + bh2 * (row ? .72 : .38 + .12 * (j % 2))]; }
          for (var q = 0; q < 6; q++){ var ip = icePos(q, 0); ice(ctx, ip[0], ip[1], iceS, q * .9); }
          var cr = Math.min(1, pt / 2.2);
          flask(ctx, cx, fy, R, .42, "#e6d6a6", Math.max(.08, cr), false);
          ctx.fillStyle = "rgba(170,210,240,.25)"; ctx.fillRect(bx, byy + bh2 * .22, cx - R - bx, bh2 * .78); ctx.fillRect(cx + R, byy + bh2 * .22, bx + bw - cx - R, bh2 * .78);
          for (var q2 = 0; q2 < 4; q2++){ var ip2 = icePos(q2, 1); ice(ctx, ip2[0], ip2[1], iceS * .95, q2 * .7 + .4); }
          ctx.strokeStyle = "rgba(70,86,108,.95)"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(bx - 5, byy); ctx.lineTo(bx, byy + 2); ctx.lineTo(bx, yb); ctx.lineTo(bx + bw, yb); ctx.lineTo(bx + bw, byy + 2); ctx.lineTo(bx + bw + 5, byy); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 6, byy + 8); ctx.lineTo(bx + 6, yb - 8); ctx.stroke();
          clamp(ctx, rx1, cx, neckTop + 8, R * .22);
          S.draw.text(c, "eau + glace", Math.max(48, bx + (cx - R - bx) / 2), byy - 12, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.88)"});
        }
      } else if (ph === 2){
        /* filtration sous vide : fiole à vide, cône de caoutchouc, Büchner en porcelaine */
        var Rb = Math.min((sceneH - 34) / 3.69, sW * .32), fw = Rb * 2.9, fh = Rb * 2.4, fTop = yb - fh;
        var nwF = fw * .32, armY = fTop + fh * .2, armX0 = cx + nwF / 2, armX1 = cx + nwF / 2 + Rb * .32, hoseX = Math.min(sx1 - 14, armX1 + Rb * .55);
        V3.shadow(ctx, cx, yb, fw * .55, 6, .4);
        C4.flask2({ctx:ctx}, cx, fTop, nwF, fw, fh, .18 + .1 * Math.min(1, pt / 2.2), "#f2ead2", {ticks:3, shine:false});
        /* reflet le long de la paroi gauche, dans le verre */
        var wx0 = cx - nwF / 2, wy0 = fTop + fh * .38, wx1 = cx - fw / 2 + 6, wy1 = fTop + fh - 8;
        ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(C4.lerp(wx0, wx1, .25) + 9, C4.lerp(wy0, wy1, .25)); ctx.lineTo(C4.lerp(wx0, wx1, .65) + 9, C4.lerp(wy0, wy1, .65)); ctx.stroke(); ctx.restore();
        /* tubulure latérale et tuyau vers la trompe */
        var ga = ctx.createLinearGradient(0, armY - 4, 0, armY + 4); ga.addColorStop(0, "rgba(235,243,250,.9)"); ga.addColorStop(1, "rgba(150,170,190,.9)"); ctx.fillStyle = ga; ctx.fillRect(armX0, armY - 4, armX1 - armX0, 8); ctx.strokeStyle = "rgba(70,86,108,.8)"; ctx.lineWidth = 1.2; ctx.strokeRect(armX0, armY - 4, armX1 - armX0, 8);
        hose(ctx, [armX1 - 2, armY, hoseX, armY, hoseX, armY + 20, hoseX, yb - 2], "#3b4656");
        /* cône de caoutchouc */
        ctx.fillStyle = "#5d4a3a"; ctx.beginPath(); ctx.moveTo(cx - nwF * .62, fTop - 2); ctx.lineTo(cx + nwF * .62, fTop - 2); ctx.lineTo(cx + nwF * .44, fTop + 16); ctx.lineTo(cx - nwF * .44, fTop + 16); ctx.closePath(); ctx.fill();
        /* Büchner : cylindre de porcelaine à paroi fine, plaque perforée visible */
        var bw3 = Rb * 2.1, rimY = fTop - Rb * .95, bodyH = Rb * .45, ry = bw3 * .16, gp = ctx.createLinearGradient(cx - bw3 / 2, 0, cx + bw3 / 2, 0); gp.addColorStop(0, "#c9ced6"); gp.addColorStop(.35, "#ffffff"); gp.addColorStop(1, "#aeb6c1");
        ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(cx - bw3 / 2, rimY); ctx.lineTo(cx - bw3 / 2, rimY + bodyH); ctx.quadraticCurveTo(cx - bw3 / 2, rimY + bodyH + Rb * .2, cx - Rb * .12, rimY + bodyH + Rb * .25); ctx.lineTo(cx - Rb * .08, fTop + 12); ctx.lineTo(cx + Rb * .08, fTop + 12); ctx.lineTo(cx + Rb * .12, rimY + bodyH + Rb * .25); ctx.quadraticCurveTo(cx + bw3 / 2, rimY + bodyH + Rb * .2, cx + bw3 / 2, rimY + bodyH); ctx.lineTo(cx + bw3 / 2, rimY); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(90,105,125,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#f6f7f9"; ctx.beginPath(); ctx.ellipse(cx, rimY, bw3 / 2, ry, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#d9dee5"; ctx.beginPath(); ctx.ellipse(cx, rimY + 2, Math.max(0, bw3 / 2 - 4), Math.max(0, ry - 3), 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "#7d8796"; for (var hx = -4; hx <= 4; hx++) for (var hy = -1; hy <= 1; hy++){ var px2 = cx + hx * bw3 * .095 + (hy % 2 ? bw3 * .047 : 0), py2 = rimY + 2 + hy * ry * .5; if (Math.pow((px2 - cx) / (bw3 / 2 - 8), 2) + Math.pow((py2 - rimY - 2) / (ry - 5), 2) < 1){ ctx.beginPath(); ctx.arc(px2, py2, 1.5, 0, 6.2832); ctx.fill(); } }
        ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.ellipse(cx, rimY + 2, Math.max(0, (bw3 / 2 - 8) * .66), Math.max(0, (ry - 5) * .66), 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(140,150,165,.7)"; ctx.lineWidth = 1; ctx.stroke();
        var cake = Math.min(1, pt / 2.2); heap(ctx, cx, rimY + 4, bw3 * .5, Rb * .3 * (.3 + .7 * cake), false, false);
        var dp2 = (st.t * 2) % 1; ctx.fillStyle = "rgba(230,215,170,.9)"; ctx.beginPath(); ctx.arc(cx, fTop + 18 + dp2 * fh * .45, 2.4, 0, 6.2832); ctx.fill();
        var lx3 = Math.min(sx1 - 46, armX1 + 34), ly3 = armY - 40;
        S.draw.text(c, "vers la", lx3, ly3, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)"}); S.draw.text(c, "trompe à eau", lx3, ly3 + 15, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)"});
        S.draw.arrow(c, lx3 - 6, ly3 + 24, armX1 + 4, armY - 6, "#2c3a4e", 1.5);
        S.draw.text(c, "plaque perforée", cx - bw3 / 2 - 6, rimY - ry - 12, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)", align:"left"});
        S.draw.text(c, "papier filtre", cx + bw3 / 2 + 6, rimY - ry - 12, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)", align:"right"});
        S.draw.text(c, "filtrat", cx, yb - fh * .12, {size:12, color:"#5f4a1c", bg:"rgba(255,255,255,.8)"});
      } else {
        var bw4 = Math.min(sW * .94, 360), bx4 = cx - bw4 / 2, bh4 = Math.min(sceneH * .3, bw4 * .45), by4 = yb - bh4;
        V3.shadow(ctx, cx, yb, bw4 * .55, 8, .4);
        var g4 = ctx.createLinearGradient(0, by4, 0, yb); g4.addColorStop(0, "#f3f5f8"); g4.addColorStop(1, "#b9c2cd"); ctx.fillStyle = g4; C4.rr(ctx, bx4, by4, bw4, bh4, 10); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.5)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = "#0b1f17"; C4.rr(ctx, cx - bw4 * .32, by4 + bh4 * .28, bw4 * .64, bh4 * .46, 5); ctx.fill();
        S.draw.text(c, S.fmt(shownM, 2) + " g", cx, by4 + bh4 * .52, {size:Math.min(26, bh4 * .34), color:"#7cf0a5", mono:true, weight:600});
        var pw2 = bw4 * .86, pY = by4 - 10; ctx.fillStyle = "#9aa5b4"; ctx.fillRect(cx - 4, pY, 8, 10); var gpl = ctx.createLinearGradient(0, pY - 6, 0, pY); gpl.addColorStop(0, "#eef2f6"); gpl.addColorStop(1, "#8b97a7"); ctx.fillStyle = gpl; ctx.beginPath(); ctx.ellipse(cx, pY - 2, pw2 / 2, 6, 0, 0, 6.2832); ctx.fill();
        watchGlass(ctx, cx, pY - 10, pw2 * .8);
        var hw = Math.sqrt(shownM / Math.max(th, mob2, .01)) * pw2 * .7;
        if (shownM > 0) heap(ctx, cx, pY - 10, hw, hw * .42, false, wet);
        S.draw.text(c, wet ? "produit encore humide !" : "cristaux d'aspirine séchés", cx, pY - 10 - Math.max(hw, pw2 * .5) * .42 - 22, {size:12.5, color:wet ? "#c0321d" : "#2c3a4e", bg:"rgba(255,255,255,.85)"});
      }
      ro.set(0, li); ro.set(1, S.fmt(th, 2) + " g"); ro.set(2, S.fmt(rd, 1) + " %");
      var msg = "n(acide salicylique) = " + ms.value.toFixed(1).replace(".", ",") + " g / 138 g/mol = " + S.fmt(ns * 1000, 1) + " mmol ; n(anhydride) = " + va.value.toFixed(1).replace(".", ",") + " mL × 1,08 g/mL / 102 g/mol = " + S.fmt(na * 1000, 1) + " mmol. Limitant : <b>" + li + "</b>. m(théorique) = " + S.fmt(xm * 1000, 1) + " mmol × 180 g/mol = <b>" + S.fmt(th, 2) + " g</b>. Rendement = " + S.fmt(mob2, 2) + " / " + S.fmt(th, 2) + " = <b>" + S.fmt(rd, 1) + " %</b>. ";
      nt.set(msg + (wet ? "Rendement > 100 % : impossible. Le produit pesé est encore humide ou impur : il faut le sécher." : rd > 85 ? "Très bon rendement pour une synthèse au laboratoire." : "Les pertes viennent des transferts, des cristaux restés dans le filtrat, d'une réaction incomplète."), wet ? "warn" : "");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c07-cloche", ch:"c07", tag:"Animation",
  titre:"La flamme sous la cloche",
  resume:"Un brûleur à méthane dans un bocal fermé : la flamme s'éteint quand un réactif est épuisé.",
  but:"Choisis le volume du bocal et la quantité de méthane. Lance la combustion et observe lequel des deux réactifs disparaît en premier.",
  aRetenir:"Quand la réaction cesse, c'est qu'un réactif est épuisé : le limitant. Ici, soit le méthane, soit le dioxygène de l'air du bocal (21 % du volume).",
  piege:"Modèle idéalisé : dans un vrai bocal, la flamme s'éteint dès que la teneur en O₂ tombe vers 15 %, bien avant l'épuisement total. Ce n'est pas un réactif « épuisé » à 100 %, mais l'ordre de grandeur du raisonnement reste valable.",
  build:function(k, S){
    var c = k.canvas(280);
    var V = k.slider("Volume d'air du bocal", 0.5, 5, 0.5, 1, "L");
    var F = k.slider("Méthane introduit (volume gazeux à 20 °C)", 20, 400, 10, 150, "mL");
    var ro = k.readouts(["n(O₂) initial", "n(CH₄) initial", "Limitant", "CO₂ formé"]);
    var nt = k.note("", "");
    var st = {p:1}, lp = k.loop(function(dt){ st.p = Math.min(1, st.p + dt / 4); if (st.p >= 1) lp.pause(); k.redraw(); });
    [V.el, F.el].forEach(function(e){ e.addEventListener("input", function(){ st.p = 1; }); });
    k.button("▶ Allumer", function(){ st.p = 0; lp.play(); }, true); k.button("↺ Remettre", function(){ lp.pause(); st.p = 0; });
    k.draw(function(){
      var nO = 0.21 * V.value / 24, nC = F.value / 1000 / 24, xm = Math.min(nC, nO / 2), li = nC < nO / 2 ? "CH₄" : nC > nO / 2 ? "O₂" : "aucun", x = xm * st.p;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, cx = W * 0.25;
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3; ctx.fillStyle = "rgba(200,225,240,.3)"; C4.rr(ctx, cx - 62, 30, 124, 190, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(cx - 5, 190, 10, 30);
      var alive = st.p < 1 && st.p > 0, fl = alive ? 38 : (st.p === 0 ? 20 : 0), jit = alive ? Math.sin(Date.now() / 90) * 3 : 0;
      if (fl > 0){ ctx.fillStyle = "#f4a640"; ctx.beginPath(); ctx.moveTo(cx - 8, 190); ctx.quadraticCurveTo(cx + jit, 190 - fl * 1.6, cx + 8, 190); ctx.fill(); }
      C4.label(c, st.p === 0 ? "prête" : alive ? "flamme" : "flamme éteinte", cx, 240, alive ? "#c26a0c" : "#5f6b7a", 13);
      var bx = W * 0.5, bw = (W - bx - 20) / 3, base = 235, hs = 160 / Math.max(nO, nC * 2, 1e-9) / 1.1;
      var vals = [[nO - 2 * x, "O₂", "#1f4b9e", nO], [nC - x, "CH₄", "#c0321d", nC], [x, "CO₂", "#24775a", 0]];
      vals.forEach(function(v, i){ var xx = bx + i * bw; ctx.fillStyle = "#e6eaf0"; ctx.fillRect(xx + 4, base - v[3] * hs, bw - 14, v[3] * hs); ctx.fillStyle = v[2]; ctx.fillRect(xx + 4, base - Math.max(0, v[0]) * hs, bw - 14, Math.max(0, v[0]) * hs); C4.label(c, v[1], xx + bw / 2 - 3, base + 14, "#0f1b2d", 12); C4.label(c, S.fmt(Math.max(0, v[0]) * 1000, 1), xx + bw / 2 - 3, base - Math.max(0, v[0]) * hs - 9, "#0f1b2d", 11); });
      C4.label(c, "mmol", bx - 2, 50, "#5f6b7a", 12, "left");
      ro.set(0, S.fmt(nO * 1000, 2) + " mmol"); ro.set(1, S.fmt(nC * 1000, 2) + " mmol"); ro.set(2, li); ro.set(3, S.fmt(xm * 1000, 2) + " mmol (" + S.fmt(xm * 24000, 0) + " mL)");
      nt.set(li === "O₂" ? "Il y a plus de méthane que le dioxygène n'en peut brûler : O₂ est limitant, il reste " + S.fmt((nC - xm) * 24000, 0) + " mL de CH₄." : li === "CH₄" ? "Le méthane est limitant : la flamme s'éteint faute de combustible, il reste " + S.fmt((nO - 2 * xm) * 1000, 2) + " mmol de O₂." : "Proportions exactes.", "");
    });
  }
});
