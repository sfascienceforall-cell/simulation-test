var X = window.UCE, D = X.D, LN10 = Math.LN10;
/* bain thermostaté sur plaque : cuve (tx, ty, tw, th), plaque dessous (ph) avec afficheur ; inside() dessine ce qui trempe, avant l'eau ; tr en kelvins */
function bain(ctx, tx, ty, tw, th, ph, tr, T, inside){
  var dk = D.dk(ctx), pyy = ty + th + 2, heat = X.u(tr, 273, 373), yw = ty + 14, i, sm = tw < 120;
  D.shadow(ctx, tx + tw / 2, pyy + ph + 4, tw * 0.55, 6, 0.22); D.box(ctx, tx - 2, pyy, tw + 4, ph, "#e6eaf0", 8);
  D.raw(ctx, function(){ ctx.fillStyle = D.rgba(heat > 0.35 ? "#e2552f" : "#6aa6dc", D.clamp(0.25 + 1.1 * Math.abs(heat - 0.35), 0, 0.95)); D.rr(ctx, tx + 9, pyy + 1.5, tw - 18, 3.5, 1.75); ctx.fill();
    ctx.fillStyle = D.lin(ctx, 0, yw, 0, ty + th, dk ? [[0, "rgba(70,130,200,.30)"], [1, "rgba(50,100,170,.42)"]] : [[0, "rgba(196,223,245,.75)"], [1, "rgba(170,206,237,.85)"]]); D.rr(ctx, tx + 2, yw, tw - 4, ty + th - yw, 6); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(tx + 3, yw, tw - 6, 1.6); });
  inside(yw);
  D.raw(ctx, function(){
    if (tr < 281){ ctx.globalAlpha = X.u(281 - tr, 0, 5); [[0.12, 0.05], [0.88, -0.06]].forEach(function(q, j){ var z = sm ? 12 : 15; ctx.save(); ctx.translate(tx + q[0] * tw, yw + 5 + Math.sin(T * 1.1 + j) * 1.2); ctx.rotate(q[1] * 3 + Math.sin(T * 0.7 + j) * 0.05); ctx.fillStyle = D.lin(ctx, -z / 2, -z / 2, z / 2, z / 2, [[0, "#ffffff"], [1, "#b9d8f0"]]); D.rr(ctx, -z / 2, -z / 2, z, z, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,130,180,.6)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); ctx.globalAlpha = 1; }
    if (tr > 325){ var v = X.u(tr, 320, 350), col = dk ? "rgba(210,225,245," : "rgba(105,125,152,"; ctx.lineCap = "round"; [0.12, 0.88].forEach(function(q, j){ var f = (T * 0.4 + j * 0.5) % 1, x = tx + q * tw, y = ty + 8 - f * 12, w = 3 * Math.sin(T * 1.6 + j); ctx.strokeStyle = col + (0.6 * v * Math.sin(Math.PI * f)).toFixed(3) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 5 + w, y - 6, x - 5 - w, y - 12, x + w, y - 19); ctx.stroke(); }); }
    ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th - 7); ctx.quadraticCurveTo(tx, ty + th, tx + 7, ty + th); ctx.lineTo(tx + tw - 7, ty + th); ctx.quadraticCurveTo(tx + tw, ty + th, tx + tw, ty + th - 7); ctx.lineTo(tx + tw, ty); ctx.stroke(); });
  var lw = sm ? 52 : 74; D.lcd(ctx, tx + 7, pyy + 8, lw, ph - 14, Math.round(tr) + " K", sm ? 13.5 : 16); D.T(ctx, Math.round(tr - 273.15) + " °C", tx + lw + 13, pyy + ph / 2 + 2, {s:sm ? 12.5 : 15, w:800, a:"left"});
}
/* erlenmeyer : base (x, yb), largeur w, hauteur h, solution de couleur col jusqu'à la fraction lv de la hauteur ; dans(yl) dessine dans la solution */
function erlen(ctx, x, yb, w, h, col, lv, T, dans){
  var dk = D.dk(ctx), nw = w * 0.17, nh = h * 0.34, yl = yb - h * lv;
  function path(){ ctx.beginPath(); ctx.moveTo(x - nw, yb - h); ctx.lineTo(x - nw, yb - h + nh); ctx.lineTo(x - w / 2 + 3, yb - 9); ctx.quadraticCurveTo(x - w / 2 - 1, yb, x - w / 2 + 9, yb); ctx.lineTo(x + w / 2 - 9, yb); ctx.quadraticCurveTo(x + w / 2 + 1, yb, x + w / 2 - 3, yb - 9); ctx.lineTo(x + nw, yb - h + nh); ctx.lineTo(x + nw, yb - h); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x - w, yl, 2 * w, h); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "rgba(255,255,255," + (dk ? 0.08 : 0.35) + ")"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(10,30,70,.16)"]]); ctx.fillRect(x - w, yl, 2 * w, h); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.3 : 0.8) + ")"; ctx.fillRect(x - w, yl - 0.5, 2 * w, 1.6); if (dans) dans(yl);
    /* barreau aimanté qui tourne */
    var bl = w * 0.15 * Math.abs(Math.cos(T * 7)) + 3; ctx.fillStyle = "#f4f7fb"; D.rr(ctx, x - bl, yb - 8, 2 * bl, 5.5, 2.7); ctx.fill(); ctx.strokeStyle = "rgba(60,80,110,.55)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - nw - 3, yb - h); ctx.lineTo(x + nw + 3, yb - h); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.25 : 0.75) + ")"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - nw * 0.62, yb - h + 7); ctx.lineTo(x - nw * 0.62, yb - h + nh - 2); ctx.lineTo(x - w * 0.33, yb - h * 0.24); ctx.stroke(); });
}
