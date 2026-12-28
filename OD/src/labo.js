/* erlenmeyer : (x, yb) milieu du fond, h hauteur, rb demi-largeur du fond, rn demi-largeur du col ; f = niveau (0 à 1 du corps) ; renvoie la surface */
function erlen(ctx, x, yb, h, rb, rn, f, col, plume, bar){ var dk = D.dk(ctx), yt = yb - h, yc = yt + h * 0.26, ys = yb - 3 - (yb - yc - 6) * f, rr = 9;
  function lg(y){ return y <= yc ? rn : D.lerp(rn, rb, (y - yc) / (yb - yc)); }
  function path(){ ctx.beginPath(); ctx.moveTo(x - rn - 3, yt - 1); ctx.lineTo(x - rn, yt + 3); ctx.lineTo(x - rn, yc - 5); ctx.quadraticCurveTo(x - rn, yc, x - rn - 3, yc + 6); ctx.lineTo(x - rb + 2, yb - rr); ctx.quadraticCurveTo(x - rb - 2, yb, x - rb + rr, yb); ctx.lineTo(x + rb - rr, yb); ctx.quadraticCurveTo(x + rb + 2, yb, x + rb - 2, yb - rr); ctx.lineTo(x + rn + 3, yc + 6); ctx.quadraticCurveTo(x + rn, yc, x + rn, yc - 5); ctx.lineTo(x + rn, yt + 3); ctx.lineTo(x + rn + 3, yt - 1); }
  D.raw(ctx, function(){ ctx.save(); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(240,246,252,.75)"; ctx.fill(); ctx.clip(); var w = lg(ys);
    ctx.fillStyle = "rgba(" + col.join(",") + "," + (dk ? 0.78 : 0.92) + ")"; ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    if (plume && plume.a > 0.01){ var g = D.rad(ctx, x, ys + 5, 1, w * 0.62, [[0, D.rgba(plume.c, 0.75 * plume.a)], [0.5, D.rgba(plume.c, 0.3 * plume.a)], [1, D.rgba(plume.c, 0)]]); ctx.fillStyle = g; ctx.fillRect(x - w, ys, 2 * w, yb - ys); }
    ctx.fillStyle = D.lin(ctx, x - rb, 0, x + rb, 0, [[0, "rgba(10,40,80,.16)"], [0.18, "rgba(255,255,255,.12)"], [0.75, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.14)"]]); ctx.fillRect(x - rb - 4, ys, 2 * rb + 8, yb - ys + 2);
    ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x - w - 2, ys - 0.6, 2 * w + 4, 1.6);
    /* barreau aimanté qui tourne au fond */
    var bw = 5 + 13 * Math.abs(Math.cos(bar)); ctx.fillStyle = "#f7f9fb"; D.rr(ctx, x - bw, yb - 10, 2 * bw, 6, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    path(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - rn - 6, yc + 18); ctx.lineTo(x - rb + 13, yb - 18); ctx.stroke(); });
  return ys; }
