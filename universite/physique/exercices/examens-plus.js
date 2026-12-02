/* Exercices et QCM « type examen » de physique BA1, écrits par SFA (décembre 2026).
   Rangés à la fin de chaque chapitre (les liens existants ne bougent pas). Généré par un outil : ne pas éditer à la main.
   QCM : choix « A. … » dans l'énoncé, solution qui commence par la bonne lettre. Exercices : réponses chiffrées dans num. */
window.PHYS_QCM_PLUS = (window.PHYS_QCM_PLUS || []).concat([
 {ch:"Moment de force", ex:[
  {t:"Porte poussée : ce que mesure le moment (examen)",
   s:1,
   st:"Vue de dessus : une porte tourne autour de l’axe vertical de ses gonds. Tu la pousses avec une force F̄ appliquée près de la poignée. Le moment de F̄, calculé par rapport à l’axe des gonds, renseigne directement sur :<br><b>A.</b> le travail fourni par F̄ pendant l’ouverture, puisqu’il s’exprime aussi en N·m<br><b>B.</b> l’aptitude de F̄ à faire pivoter la porte autour de l’axe des gonds<br><b>C.</b> la vitesse angulaire que la porte va garder pendant son ouverture<br><b>D.</b> l’accélération en ligne droite du centre de masse de la porte",
   sol:"<b>B.</b> Le moment M = r·F·sin θ (r : distance entre l’axe et le point d’application, θ : angle entre r̄ et F̄) dit à quel point une force est capable de mettre un solide en <b>rotation</b> autour d’un axe : même force, appliquée plus loin des gonds ou plus perpendiculairement à la porte ⇒ moment plus grand ⇒ porte plus facile à faire pivoter. Le piège <b>A</b> se laisse tromper par l’unité : un moment (N·m) et un travail (J = N·m) ont la même dimension, mais un moment n’est pas une énergie. <b>C</b> confond cause et effet : de même qu’une force fixe une accélération et non une vitesse, le moment fixe l’accélération ANGULAIRE (ΣM = I·α), pas la vitesse angulaire. <b>D</b> confond le moment avec la résultante des forces : c’est ΣF̄ = m·ā qui gouverne la translation du centre de masse.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var hx=W*.2,hy=H*.74,L=Math.min(W*.56,H*.9),a=.38+.1*Math.sin(t*1.3);
ctx.fillStyle='#e4e7eb';ctx.fillRect(W*.03,hy,hx-W*.03,12);ctx.fillRect(hx+L+6,hy,W*.97-hx-L-6,12);
LN(W*.03,hy,hx-4,hy,INK,2);LN(hx+L+6,hy,W*.97,hy,INK,2);
ctx.strokeStyle=AX;ctx.setLineDash([4,5]);ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(hx,hy,L,-Math.PI/2,0);ctx.stroke();ctx.setLineDash([]);
var ux=Math.cos(a),uy=-Math.sin(a),nx=-Math.sin(a),ny=-Math.cos(a);
ctx.save();ctx.translate(hx,hy);ctx.rotate(-a);var gr=ctx.createLinearGradient(0,-6,0,6);gr.addColorStop(0,'#f6e7d2');gr.addColorStop(1,'#d9b88f');
ctx.fillStyle=gr;ctx.strokeStyle=ORANGE;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(0,-6,L,12,3);ctx.fill();ctx.stroke();ctx.restore();
DOT(hx,hy,7,INK);DOT(hx,hy,3,'#fff');TB('axe des gonds',hx+4,hy+28,INK,fs,'left');
var hp={x:hx+ux*L*.86,y:hy+uy*L*.86};
LN(hx,hy,hp.x,hp.y,VIOLET,1.8,[6,4]);TB('r̄',hx+ux*L*.45+nx*16,hy+uy*L*.45+ny*16,VIOLET,fs+2);
var fl=W<520?40:56;A(hp.x-nx*(fl+8),hp.y-ny*(fl+8),nx*fl,ny*fl,RED,'',2.8);DOT(hp.x,hp.y,4.5,ORA2);
TB('F̄',hp.x-nx*(fl+14)+10,hp.y-ny*(fl+14)+4,DRED,fs+2,'left');
TB('vue de dessus',W*.04,H*.1,GREY,fs,'left');TB('porte',hx+ux*L*.7-nx*16,hy+uy*L*.7-ny*16+4,ORANGE,fs);
if(q>0){ctx.globalAlpha=q;ctx.strokeStyle=DGREEN;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(hx,hy,46,-.05,-a-.75,true);ctx.stroke();
var ea=-a-.75,ex=hx+46*Math.cos(ea),ey=hy+46*Math.sin(ea);A(ex+8*Math.sin(ea),ey-8*Math.cos(ea),-8*Math.sin(ea),8*Math.cos(ea),DGREEN,'',2.4);
tag('moment : effet de ROTATION autour de l’axe',W*.5,H*.1+fs*1.8,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Centre de masse d’une potence d’enseigne (examen)",
   s:3,
   st:"Une enseigne de magasin est accrochée à une potence en forme de Γ : un poteau vertical homogène de 2,4 m et 18 kg et, fixé à son sommet, un bras horizontal homogène de 1,2 m et 4 kg dirigé vers la droite. L’origine est au pied du poteau (axe x vers la droite, axe y vers le haut) ; on néglige l’enseigne. Les coordonnées (x ; y) du centre de masse de la potence valent environ :<br><b>A.</b> (30 cm ; 180 cm)<br><b>B.</b> (10,9 cm ; 142 cm)<br><b>C.</b> (20 cm ; 160 cm)<br><b>D.</b> (10,9 cm ; 98 cm)",
   sol:"<b>B.</b> Chaque barre homogène a son centre de masse en son milieu : poteau (0 ; 1,2 m), bras (0,6 m ; 2,4 m). On pondère par les MASSES : x_G = (18 × 0 + 4 × 0,6)/22 = 2,4/22 ≈ 0,109 m ; y_G = (18 × 1,2 + 4 × 2,4)/22 = 31,2/22 ≈ 1,42 m, soit <b>(10,9 cm ; 142 cm)</b>. Contrôle : G est tout près du poteau, qui porte presque toute la masse ✓. Le piège <b>A</b> fait la moyenne des deux milieux sans pondérer ; <b>C</b> pondère par les longueurs, ce qui ne vaut que si les deux barres ont la même masse par mètre (ici 7,5 kg/m contre 3,3 kg/m) ; <b>D</b> place le bras au pied du poteau (y = 0) au lieu de son sommet.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var k=Math.min(H*.3,W*.28),ox=W*.3,oy=H*.88;
floor(W*.06,W*.94,oy);
ctx.strokeStyle=AX;ctx.lineWidth=1.3;LN(ox,oy,ox,oy-2.4*k-22,AX,1.3);LN(ox,oy,ox+1.6*k,oy,AX,1.3);
TB('y',ox-10,oy-2.4*k-14,GREY,fs,'right');TB('x',ox+1.6*k,oy+fs+6,GREY,fs);
var gr=ctx.createLinearGradient(ox-6,0,ox+6,0);gr.addColorStop(0,'#5d6670');gr.addColorStop(.5,'#aab3bd');gr.addColorStop(1,'#5d6670');
ctx.fillStyle=gr;ctx.fillRect(ox-6,oy-2.4*k,12,2.4*k);ctx.fillStyle='#7d8691';ctx.fillRect(ox-4,oy-2.4*k-4,1.2*k+4,8);
var sw=Math.sin(t*1.4)*.05,ax=ox+1.05*k,ay=oy-2.4*k+4,sx=ax+Math.sin(sw)*k*.32,sy=ay+Math.cos(sw)*k*.32;
LN(ax-k*.18,ay,sx-k*.18,sy,GREY,1.2);LN(ax+k*.12,ay,sx+k*.12,sy,GREY,1.2);
ctx.globalAlpha=.55;ctx.fillStyle='#f4ede0';ctx.strokeStyle=ORANGE;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(sx-k*.3,sy,k*.5,k*.3,5);ctx.fill();ctx.stroke();ctx.globalAlpha=1;
TB('enseigne',sx-k*.05,sy+k*.15+4,ORANGE,fs-1);
TB('2,4 m · 18 kg',ox+12,oy-.6*k,INK,fs,'left');TB('1,2 m · 4 kg',ox+.6*k,oy-2.4*k-12,INK,fs);
TB('O',ox-8,oy+fs+4,GREY,fs,'right');
if(q>0){ctx.globalAlpha=q;DOT(ox,oy-1.2*k,4,BLUE);DOT(ox+.6*k,oy-2.4*k,4,BLUE);
 var gx=ox+.109*k,gy=oy-1.418*k;LN(gx,gy,ox+1.3*k,gy,DRED,1.2,[4,4]);DOT(gx,gy,6,RED);
 tag('G (10,9 cm ; 142 cm)',ox+1.3*k+4,gy,DRED,fs);ctx.globalAlpha=1;}}},
  {t:"Tête penchée : la force sur la première vertèbre (examen)",
   s:3,
   st:"Tu lis un message, tête penchée en avant. On modélise ta tête (4,6 kg) comme un levier qui pivote sur la première vertèbre du cou : son centre de masse est 3,6 cm DEVANT l’articulation (distance horizontale), et les muscles de la nuque la retiennent en tirant verticalement vers le bas, 5,2 cm DERRIÈRE l’articulation. Toutes les forces sont verticales et la tête est immobile. Quelle force la vertèbre exerce-t-elle sur la tête ? (g = 9,81 m/s²)<br><b>A.</b> 45,1 N, vers le haut<br><b>B.</b> 13,9 N, vers le haut<br><b>C.</b> 76,4 N, vers le haut<br><b>D.</b> 31,2 N, vers le haut",
   sol:"<b>C.</b> Moments par rapport à l’articulation (la force de la vertèbre y passe et disparaît) : F_muscles × 0,052 = m·g × 0,036 ⇒ F_muscles = 45,13 × 0,036/0,052 ≈ 31,2 N, vers le bas. Équilibre des forces verticales : la vertèbre pousse vers le haut avec R = m·g + F_muscles = 45,1 + 31,2 ≈ <b>76,4 N</b>, environ 1,7 fois le poids de la tête. Le piège <b>D</b> donne la force des muscles, pas celle de la vertèbre ; <b>A</b> oublie les muscles et ne garde que le poids ; <b>B</b> fait tirer les muscles vers le haut (R = m·g − F), alors qu’ils tirent l’arrière du crâne vers le bas.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var k=Math.min(W*.055,H*.068),px=W*.47,py=H*.62,gx=px+3.6*k,mx=px-5.2*k,cxh=px+.4*k,cyh=py-3.9*k,rx=6*k,ry=3.9*k;
ctx.fillStyle='#e9eef3';ctx.strokeStyle='#9aa4ae';ctx.lineWidth=1.4;for(var i=0;i<4;i++){ctx.beginPath();ctx.roundRect(px-k*.9-i*k*.2,py+k*.9+i*k*.95,k*1.8,k*.75,4);ctx.fill();ctx.stroke();}
var my=cyh+ry*Math.sqrt(Math.max(0,1-Math.pow((mx-cxh)/rx,2)));
ctx.strokeStyle='rgba(226,75,74,.45)';ctx.lineWidth=k*.55;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(mx+k*.3,my);ctx.quadraticCurveTo(mx+k*.3,py+2*k,px-k*1.4,py+4*k);ctx.stroke();ctx.lineCap='butt';
var gr=ctx.createRadialGradient(cxh-rx*.3,cyh-ry*.4,k*.5,cxh,cyh,rx);gr.addColorStop(0,'#fde8d6');gr.addColorStop(1,'#e2a982');
ctx.fillStyle=gr;ctx.strokeStyle='#b07a55';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cxh,cyh,rx,ry,0,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle='#e8b48e';ctx.beginPath();ctx.moveTo(cxh+rx*.95,cyh+ry*.05);ctx.lineTo(cxh+rx*1.1,cyh+ry*.42);ctx.lineTo(cxh+rx*.88,cyh+ry*.52);ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#6b4a32';ctx.beginPath();ctx.ellipse(cxh-rx*.15,cyh-ry*.3,rx*.85,ry*.72,0,Math.PI*1.02,Math.PI*1.98);ctx.fill();
DOT(cxh+rx*.66,cyh+ry*.02,3,INK);LN(cxh+rx*.56,cyh-ry*.14,cxh+rx*.76,cyh-ry*.1,'#6b4a32',2);
ctx.save();ctx.translate(cxh+rx*1.28,py+k*.4);ctx.rotate(-.55+.04*Math.sin(t*2));ctx.fillStyle='#2f3a46';ctx.beginPath();ctx.roundRect(-k*.42,-k*1.15,k*.84,k*2.3,4);ctx.fill();ctx.fillStyle='#7fb3e6';ctx.fillRect(-k*.32,-k*1.0,k*.64,k*1.8);ctx.restore();
LN(mx-k*.4,py,gx+k*.6,py,INK,1.2,[3,3]);
pivotTri(px,py);DOT(px,py,4,'#fff');
var gy=cyh+ry*.25;DOT(gx,gy,4.5,BLUE_D);A(gx,gy,0,py+2.5*k-gy,BLUE,'',2.6);TB('m·g',gx+8,py+2.4*k,BLUE_D,fs+1,'left');TB('G',gx+8,gy-4,BLUE_D,fs,'left');
A(mx-k*.2,my,0,py+2.2*k-my,RED,'',2.6);TB('F muscles',mx-k*.2,py+2.2*k+fs+6,DRED,fs);
var dy=py+.55*k;LN(mx-k*.2,dy,px,dy,GREY,1);LN(px,dy,gx,dy,GREY,1);TB('5,2 cm',(mx+px)/2,dy-4,GREY,fs-1);TB('3,6 cm',(px+gx)/2+k*.3,dy-4,GREY,fs-1);
if(q>0){ctx.globalAlpha=q;A(px,py+3.5*k,0,-3.3*k,VIOLET,'',3);tag('R ≈ 76,4 N',px-2.4*k,py+3.3*k,VIOLET,fs);ctx.globalAlpha=1;}}},
  {t:"Mobile d’oiseaux à deux étages (examen)",
   s:2,
   st:"Dans un hall d’entrée, un mobile en équilibre est formé de deux tiges horizontales de masse négligeable et de fils fins. La tige du haut est suspendue au plafond en un point O : à 12 cm à gauche de O pend un oiseau A de 60 g ; à 18 cm à droite de O pend, par son point O′, la tige du bas. Sur la tige du bas pendent un oiseau B, à 12 cm à gauche de O′, et un oiseau C, du côté droit, à 4 cm de O′. Quelle est la masse de l’oiseau C ?<br><b>A.</b> 10 g<br><b>B.</b> 67,5 g<br><b>C.</b> 30 g<br><b>D.</b> 20 g",
   sol:"<b>C.</b> On commence par la tige du HAUT : la tige du bas, avec ses deux oiseaux, pèse (m_B + m_C)·g et pend à 18 cm de O. Moments en O : 60 × 12 = (m_B + m_C) × 18 ⇒ m_B + m_C = 40 g. Tige du bas, moments en O′ : m_B × 12 = m_C × 4 ⇒ m_C = 3 m_B. Donc m_B = 10 g et <b>m_C = 30 g</b> : l’oiseau le plus lourd pend au bras le plus COURT. Le piège <b>A</b> écrit l’équilibre de la tige d’en bas à l’envers (m_B × 4 = m_C × 12) ; <b>B</b> échange les bras de levier de la tige d’en haut (90 g pour B et C ensemble, dont les trois quarts pour C) ; <b>D</b> partage les 40 g en deux parts égales, sans tenir compte des bras.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var k=Math.min(W*.019,H*.035),ox=W*.5-5*k,cy=H*.06,y1=H*.2,y2=H*.44,ya=H*.42,yb=H*.66,o2=ox+18*k,sw=Math.sin(t*1.1)*3;
LN(W*.05,cy,W*.95,cy,INK,2.5);for(var x=W*.06;x<W*.95;x+=12){LN(x,cy,x+7,cy-7,'#bbb',1);}
function bird(x,y,c,lab){var s=Math.min(W,H)*.045;ctx.fillStyle=c;ctx.strokeStyle=INK;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(x,y+s*.6,s*1.1,s*.6,0,0,7);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.arc(x+s*.95,y+s*.1,s*.42,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=ORANGE;ctx.beginPath();ctx.moveTo(x+s*1.35,y);ctx.lineTo(x+s*1.8,y+s*.15);ctx.lineTo(x+s*1.35,y+s*.28);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(x-s*.3,y+s*.5);ctx.lineTo(x-s*.9,y+s*(-.4+.5*Math.sin(t*3+x)));ctx.lineTo(x+s*.4,y+s*.45);ctx.fill();DOT(x+s*1.05,y,1.8,INK);
 TB(lab,x,y+s*1.75+fs*.5,INK,fs);}
LN(ox,cy,ox,y1,INK,1.3);LN(ox-12*k,y1,o2,y1,INK,3);DOT(ox,y1,3.5,INK);TB('O',ox+4,y1-6,GREY,fs-1,'left');
LN(ox-12*k,y1,ox-12*k+sw,ya,INK,1.2);bird(ox-12*k+sw,ya,'#9fd3c0','A : 60 g');
LN(o2,y1,o2,y2,INK,1.3);LN(o2-12*k,y2,o2+4*k,y2,INK,3);DOT(o2,y2,3.5,INK);TB('O′',o2-4,y2-6,GREY,fs-1,'right');
LN(o2-12*k,y2,o2-12*k-sw,yb,INK,1.2);LN(o2+4*k,y2,o2+4*k+sw,yb,INK,1.2);
bird(o2-12*k-sw,yb,'#f4c6a0',q>.5?'B : 10 g':'B');bird(o2+4*k+sw,yb,'#c9c3f2',q>.5?'C : 30 g':'C : ?');
TB('12 cm',ox-6*k,y1-8,GREY,fs-1);TB('18 cm',ox+10*k,y1-8,GREY,fs-1);TB('12 cm',o2-7*k,y2-8,GREY,fs-1);TB('4 cm',o2+2.4*k,y2-8,GREY,fs-1);}},
  {t:"Pèse-colis à levier coudé : l’angle d’équilibre (examen)",
   s:3,
   st:"Un pèse-colis ancien est formé d’un levier coudé à angle droit, de masse négligeable, qui pivote librement autour d’un axe horizontal placé au coude. Ses deux branches mesurent 30 cm et 20 cm. Au bout de la branche de 30 cm est fixé un contrepoids de 0,60 kg ; au bout de la branche de 20 cm pend un plateau qui porte un colis : plateau et colis ont ensemble une masse de 1,2 kg. À l’équilibre, quel angle la branche du contrepoids fait-elle avec la verticale ?<br><b>A.</b> 33,7°<br><b>B.</b> 63,4°<br><b>C.</b> 36,9°<br><b>D.</b> 53,1°",
   sol:"<b>D.</b> Appelle α l’angle entre la branche du contrepoids (30 cm) et la verticale ; le levier étant coudé à angle droit, la branche du plateau (20 cm) fait 90° − α avec la verticale, de l’autre côté de l’axe. Le bras de levier d’un poids est la distance HORIZONTALE entre l’axe et le point où il s’applique : 0,30·sin α pour le contrepoids, 0,20·sin(90° − α) = 0,20·cos α pour le plateau (il pend sous le bout de sa branche). Moments par rapport à l’axe : 0,60·g × 0,30·sin α = 1,2·g × 0,20·cos α ⇒ tan α = (1,2 × 0,20)/(0,60 × 0,30) = 0,24/0,18 ≈ 1,333 ⇒ α ≈ <b>53,1°</b>. Contrôle : le produit masse × longueur est plus grand du côté du plateau (0,24 contre 0,18 kg·m), qui descend donc davantage : la branche du contrepoids est la plus proche de l’horizontale ✓. Le piège <b>A</b> ne compare que les longueurs (tan α = 20/30), en oubliant les masses ; <b>B</b> ne compare que les masses (tan α = 2), en oubliant les longueurs ; <b>C</b> inverse le rapport (tan α = 0,75).",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var cx=W*.5,cy=H*.22,k=Math.min(H*.017,W*.014),a0=25*Math.PI/180,a1=53.13*Math.PI/180,e=q*q*(3-2*q),al=a0+(a1-a0)*e,gy=H*.95;
ctx.fillStyle='#7d6a58';ctx.beginPath();ctx.roundRect(cx-W*.13,gy-H*.045,W*.26,H*.045,4);ctx.fill();
var gc=ctx.createLinearGradient(cx-6,0,cx+6,0);gc.addColorStop(0,'#5d6670');gc.addColorStop(.5,'#b9c1c9');gc.addColorStop(1,'#5d6670');ctx.fillStyle=gc;ctx.fillRect(cx-6,cy,12,gy-H*.045-cy);
var Rs=30*k*.74;ctx.strokeStyle='#b6a27a';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,Rs,Math.PI/2-80*Math.PI/180,Math.PI/2-10*Math.PI/180);ctx.stroke();
for(var d=10;d<=80;d+=5){var an=Math.PI/2-d*Math.PI/180,r1=Rs-(d%10?4:8);LN(cx+r1*Math.cos(an),cy+r1*Math.sin(an),cx+Rs*Math.cos(an),cy+Rs*Math.sin(an),'#8a7a5a',1);}
var e1={x:cx+30*k*Math.sin(al),y:cy+30*k*Math.cos(al)},e2={x:cx-20*k*Math.cos(al),y:cy+20*k*Math.sin(al)};
ctx.lineCap='round';LN(cx,cy,e1.x,e1.y,'#c08a3e',8);LN(cx,cy,e2.x,e2.y,'#c08a3e',8);LN(cx,cy,e1.x,e1.y,'#e8c07d',3);LN(cx,cy,e2.x,e2.y,'#e8c07d',3);ctx.lineCap='butt';
DOT(cx,cy,6,INK);DOT(cx,cy,2.5,'#fff');
var rc=Math.min(W,H)*.04,g1=ctx.createRadialGradient(e1.x-rc*.3,e1.y-rc*.3,1,e1.x,e1.y,rc);g1.addColorStop(0,'#e9edf1');g1.addColorStop(1,'#5d6670');ctx.fillStyle=g1;ctx.beginPath();ctx.arc(e1.x,e1.y,rc,0,7);ctx.fill();
TB('0,60 kg',e1.x,e1.y+rc+fs+4,INK,fs);
var py=e2.y+H*.17,pw=Math.min(W*.09,H*.12),sw=Math.sin(t*1.2)*1.5;LN(e2.x,e2.y,e2.x-pw*.8+sw,py,GREY,1.1);LN(e2.x,e2.y,e2.x+pw*.8+sw,py,GREY,1.1);
ctx.fillStyle='#9aa4ae';ctx.beginPath();ctx.ellipse(e2.x+sw,py,pw,pw*.18,0,0,7);ctx.fill();
ctx.fillStyle='#d9b27a';ctx.strokeStyle='#8c6a3a';ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(e2.x+sw-pw*.5,py-pw*.75,pw,pw*.7,2);ctx.fill();ctx.stroke();LN(e2.x+sw-pw*.5,py-pw*.42,e2.x+sw+pw*.5,py-pw*.42,'#8c6a3a',1);
TB('plateau + colis',e2.x,py+pw*.18+fs+4,INK,fs);TB('1,2 kg',e2.x,py+pw*.18+2*fs+8,INK,fs);
TB('30 cm',(cx+e1.x)/2+8,(cy+e1.y)/2-8,INK,fs,'left');TB('20 cm',(cx+e2.x)/2-8,(cy+e2.y)/2-4,INK,fs,'right');
var ra=Math.max(26,12*k);arcA({x:cx,y:cy},ra,Math.PI/2,Math.PI/2-al,'',VIOLET);var am=Math.PI/2-al/2;TB(q>.5?'α ≈ 53,1°':'α ?',cx+(ra+12)*Math.cos(am),cy+(ra+12)*Math.sin(am)+4,VIOLET,fs+1,'left');
if(q<.05)TB('(angle du dessin quelconque)',W*.97,H*.07,GREY,fs-1,'right');
TB('pèse-colis à levier coudé',W*.03,H*.07,GREY,fs-1,'left');
if(q>.5){ctx.globalAlpha=(q-.5)*2;LN(cx,e1.y,e1.x,e1.y,DGREEN,1.4,[4,3]);LN(cx,e2.y,e2.x,e2.y,DGREEN,1.4,[4,3]);tag('0,30·sin α',(cx+e1.x)/2,e1.y+fs+4,DGREEN,fs-1);tag('0,20·cos α',(cx+e2.x)/2,e2.y-9,DGREEN,fs-1);ctx.globalAlpha=1;}}},
  {t:"Deltoïde : bras tendu avec un haltère (examen)",
   s:4,
   st:"Une personne tient son bras tendu à l’horizontale, sur le côté, avec un haltère dans la main. On modélise le bras comme une barre qui pivote autour de l’articulation de l’épaule O. Le poids du bras, <b>35 N</b>, s’applique à <b>28 cm</b> de O ; l’haltère est tenu à <b>58 cm</b> de O. Le deltoïde s’attache sur le bras à <b>14 cm</b> de O et tire vers l’épaule en faisant un angle de <b>16°</b> au-dessus du bras ; ce muscle peut développer au plus <b>1500 N</b>. Axes : x le long du bras vers la main, y vers le haut.<br><b>(a)</b> Quelle masse d’haltère, au maximum, cette personne peut-elle tenir ainsi ?<br>Dans cette situation limite :<br><b>(b)</b> que vaut la composante verticale R_y de la force exercée par l’épaule sur le bras (avec son signe) ?<br><b>(c)</b> que vaut la norme de cette force ?<br><b>(d)</b> Avec un haltère de <b>4,0 kg</b> seulement, quelle force le deltoïde doit-il exercer ?",
   sol:"<b>(a)</b> Moments par rapport à O : la force de l’épaule y a un bras de levier nul, et seule la composante verticale du deltoïde compte (sa composante horizontale passe par O). T·sin 16° × 0,14 = 35 × 0,28 + P_h × 0,58 ⇒ 413,5 × 0,14 = 9,8 + 0,58·P_h ⇒ P_h = 82,9 N ⇒ m = 82,9/9,81 = <b>8,45 kg</b>.<br><b>(b)</b> Équilibre des forces selon y : R_y + T·sin 16° − 35 − 82,9 = 0 ⇒ R_y = 117,9 − 413,5 = <b>−296 N</b> : l’épaule pousse le bras vers le BAS.<br>Selon x : R_x − T·cos 16° = 0 ⇒ R_x = 1500 × cos 16° = 1442 N, vers la main : l’épaule repousse le bras que le muscle tire vers elle.<br><b>(c)</b> R = √(1442² + 296²) = <b>1,47·10³ N</b> : presque 18 fois le poids de l’haltère !<br><b>(d)</b> Moments par rapport à O : T·sin 16° × 0,14 = 35 × 0,28 + 4,0 × 9,81 × 0,58 = 9,8 + 22,8 = 32,6 N·m ⇒ T = 32,6/(0,14 × 0,276) = <b>844 N</b>, plus de 20 fois le poids de l’haltère : le muscle s’attache tout près de l’articulation et tire presque le long du bras.",
   num:[{"q": "(a) Masse maximale de l’haltère", "v": 8.45, "u": "kg", "p": {"33.76": "trigo", "10.17": "formule", "82.9": "unites"}}, {"q": "(b) Composante R_y", "v": -296.0, "u": "N", "p": {"295.6": "signe", "117.9": "concept"}}, {"q": "(c) Norme R", "v": 1470.0, "u": "N", "p": {"1737": "formule"}}, {"q": "(d) Force du deltoïde avec 4,0 kg", "v": 844.0, "u": "N", "p": {"241.9": "trigo", "589.8": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,skin='#f2d3b5';
 var ox=W*.24,oy=H*.36,La=Math.min(W*.6,W-ox-W*.1),kc=La/58,gy=H*.95;
 var sw=Math.max(16,W*.05);
 ctx.fillStyle='#bcd6ee';ctx.beginPath();ctx.roundRect(ox-2.6*sw,oy-sw*.4,2.6*sw,H*.36,10);ctx.fill();
 ctx.strokeStyle='#5d7f99';ctx.lineWidth=1.5;ctx.stroke();
 ctx.strokeStyle='#4a4f55';ctx.lineWidth=Math.max(7,sw*.45);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(ox-1.9*sw,oy+H*.34);ctx.lineTo(ox-2*sw,gy);ctx.moveTo(ox-.7*sw,oy+H*.34);ctx.lineTo(ox-.6*sw,gy);ctx.stroke();
 ctx.strokeStyle=skin;ctx.lineWidth=Math.max(6,sw*.4);ctx.beginPath();ctx.moveTo(ox-2.6*sw,oy+sw*.2);ctx.lineTo(ox-2.9*sw,oy+H*.3);ctx.stroke();
 var hr=Math.max(11,sw*.75),hy=oy-sw*.4-hr-4;ctx.fillStyle=skin;ctx.fillRect(ox-1.3*sw-4,hy+hr-2,8,8);DOT(ox-1.3*sw,hy,hr,skin);DOT(ox-1.3*sw,hy,hr,'#a07a5a',false);
 var ab=Math.max(8,sw*.5);ctx.strokeStyle=skin;ctx.lineWidth=ab;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+La,oy);ctx.stroke();
 ctx.strokeStyle='#c98f66';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ox,oy-ab/2);ctx.lineTo(ox+La,oy-ab/2);ctx.moveTo(ox,oy+ab/2);ctx.lineTo(ox+La,oy+ab/2);ctx.stroke();
 var hxp=ox+58*kc;ctx.fillStyle='#555';ctx.fillRect(hxp-3,oy-H*.09,6,H*.18);ctx.fillRect(hxp-W*.018,oy-H*.11,W*.036,H*.05);ctx.fillRect(hxp-W*.018,oy+H*.06,W*.036,H*.05);
 var ix=ox+14*kc,th=16*Math.PI/180,ml=Math.min(14*kc/Math.cos(th)*.98,H*.3);
 ctx.strokeStyle='rgba(200,70,60,.28)';ctx.lineWidth=Math.max(5,ab*.6);ctx.beginPath();ctx.moveTo(ix,oy-ab*.3);ctx.lineTo(ix-ml*Math.cos(th),oy-ab*.3-ml*Math.sin(th));ctx.stroke();
 DOT(ox,oy,5,INK);TB('O',ox-4,oy+ab/2+fs+4,INK,fs+1,'right');
 var LT=Math.min(H*.25,W*.17);A(ix,oy,-LT*Math.cos(th),-LT*Math.sin(th),DRED,'',2.6);TB('T (deltoïde)',ix-LT*Math.cos(th)*.5-10,oy-LT*Math.sin(th)*.5-12,DRED,fs+1,'left');
 arcA({x:ix,y:oy},LT*.55,Math.PI,Math.PI+th,'',DRED);TB('16°',ix-LT*.62,oy-LT*.06-4,DRED,fs,'right');
 var bx=ox+28*kc;A(bx,oy,0,H*.13,ORANGE,'',2.2);TB('35 N',bx+5,oy+H*.13,ORANGE,fs,'left');
 A(hxp,oy+H*.11,0,H*.13,BLUE_D,'',2.4);TB('haltère m ?',hxp-6,oy+H*.26,BLUE_D,fs,'right');
 var yd=oy+H*.42;LN(ox,yd,ox+La,yd,GREY,1);[0,14,28,58].forEach(function(c){LN(ox+c*kc,yd-4,ox+c*kc,yd+4,GREY,1.2);if(c)TB(c+(c==58?' cm':''),ox+c*kc,yd+fs+5,GREY,fs,'center');});
 var ax=ox+La*.82,ay=H*.12;A(ax,ay,W*.06,0,AX,'',1.6);A(ax,ay,0,-H*.07,AX,'',1.6);TB('x',ax+W*.065,ay+fs+3,GREY,fs);TB('y',ax-8,ay-H*.06,GREY,fs);
 TB('deltoïde : T ≤ 1500 N',W*.03,H*.06,DRED,fs+1,'left');
 if(p>0){ctx.globalAlpha=p;var al=11.6*Math.PI/180,LR=Math.min(H*.25,W*.17);A(ox-LR*Math.cos(al),oy-LR*Math.sin(al),LR*Math.cos(al)-6,LR*Math.sin(al)-1,DGREEN,'',2.8);
  tag('R ≈ 1,47 kN · avec 4,0 kg : T ≈ 844 N',ox+La*.45,oy-H*.2,DGREEN,fs);tag('m ≈ 8,45 kg',hxp-W*.02,oy+H*.33,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Balle sous un ventilateur de plafond : moments par rapport à deux points (examen)",
   s:3,
   st:"Un enfant accroche une petite balle de <b>60 g</b> au bout d’une ficelle de <b>45 cm</b>, nouée en un point O au bout d’une pale de ventilateur de plafond, à <b>55 cm</b> de l’axe de rotation (vertical). Le ventilateur tourne lentement, à vitesse constante ; en régime établi, la balle décrit un cercle horizontal et la ficelle fait un angle de <b>25°</b> avec la verticale. La masse de la ficelle et le frottement de l’air sont négligés. Le point C est sur l’axe du ventilateur, à la même hauteur que O.<br><b>(a)</b> Quelle est la tension de la ficelle ?<br><b>(b)</b> Quelle est la norme du moment du poids de la balle par rapport à O ?<br><b>(c)</b> Quelle est la norme du moment de la tension par rapport à O ?<br><b>(d)</b> Quelle est la norme du moment de la tension par rapport à C ?",
   sol:"<b>(a)</b> La balle n’accélère pas verticalement : T·cos 25° = m·g ⇒ T = 0,060 × 9,81/cos 25° = <b>0,649 N</b>.<br><b>(b)</b> Le poids est vertical, appliqué à la balle, qui se trouve à L·sin 25° = 0,190 m de la verticale passant par O : M_O(P) = m·g·L·sin 25° = 0,589 × 0,190 = <b>0,112 N·m</b>.<br><b>(c)</b> La tension est portée par la ficelle, et la ficelle passe par O : bras de levier nul ⇒ M_O(T) = <b>0 N·m</b>. (La balle n’est pas en équilibre : la résultante des forces, horizontale et dirigée vers l’axe, la fait tourner en cercle. Le moment total par rapport à O, égal ici à celui du poids, n’est donc pas nul.)<br><b>(d)</b> Le point C est 55 cm à côté de O, sur la même horizontale. Décompose T : sa composante horizontale (T·sin 25°) est portée par la droite CO, donc son moment par rapport à C est nul ; sa composante verticale vaut T·cos 25° = m·g et son bras de levier vaut CO = 0,55 m ⇒ M_C(T) = m·g × 0,55 = <b>0,324 N·m</b>. Vérification : la distance de C à la droite de la ficelle vaut d·cos 25° = 0,498 m, et 0,649 × 0,498 = 0,324 N·m.",
   num:[{"q": "(a) Tension T", "v": 0.649, "u": "N", "p": {"0.5886": "concept", "1.393": "trigo", "0.5335": "trigo"}}, {"q": "(b) Moment du poids par rapport à O", "v": 0.112, "u": "N·m", "p": {"0.2401": "trigo", "0.2923": "concept"}}, {"q": "(c) Moment de T par rapport à O", "v": 0, "u": "N·m", "tol": 0.005, "p": {"0.2923": "concept"}}, {"q": "(d) Moment de T par rapport à C", "v": 0.324, "u": "N·m", "p": {"0.4807": "concept", "0.3572": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,th=25*Math.PI/180,s=Math.sin(th),c=Math.cos(th);
 var yc=H*.06,k=Math.min(W*.6/0.74,H*.6/0.62),Cx=W*.3,yO=yc+0.21*k+H*.05;
 var C={x:Cx,y:yO},O={x:Cx+0.55*k,y:yO},S={x:O.x+0.45*k*s,y:yO+0.45*k*c};
 LN(W*.02,yc,W*.98,yc,INK,2.5);ctx.strokeStyle='#bbb';ctx.lineWidth=1;for(var h=W*.02+4;h<W*.98;h+=13){ctx.beginPath();ctx.moveTo(h,yc);ctx.lineTo(h+8,yc-9);ctx.stroke();}
 LN(Cx,yc,Cx,yO-H*.05,'#7f8790',4);
 var gm=ctx.createLinearGradient(Cx-W*.05,0,Cx+W*.05,0);gm.addColorStop(0,'#9aa0a6');gm.addColorStop(.5,'#e8ebee');gm.addColorStop(1,'#7f8790');
 ctx.fillStyle=gm;ctx.beginPath();ctx.ellipse(Cx,yO-H*.02,Math.max(W*.045,18),H*.04,0,0,6.283);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.2;ctx.stroke();
 var bl=Math.min(0.55*k,Cx-W*.03);ctx.fillStyle='#b98a5a';ctx.beginPath();ctx.roundRect(Cx-bl,yO-4,bl,8,3);ctx.fill();ctx.beginPath();ctx.roundRect(Cx,yO-4,O.x-Cx+6,8,3);ctx.fill();
 ctx.strokeStyle='#7a5530';ctx.lineWidth=1;ctx.strokeRect(Cx,yO-4,O.x-Cx+6,8);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(Cx,yO+H*.07,Math.max(W*.05,20),.3,2.6);ctx.stroke();A(Cx-Math.max(W*.05,20)*.86,yO+H*.07+Math.max(W*.05,20)*.52,-5,-4,GREY,'',1.3);
 ctx.globalAlpha=.6;ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(Cx,S.y,S.x-Cx,H*.04,0,-.9,.9);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
 LN(O.x,O.y,S.x,S.y,'#6b6f75',1.8);LN(O.x,O.y,O.x,O.y+H*.22,GREY,1,[4,4]);
 arcA(O,H*.13,Math.PI/2-th,Math.PI/2,'',VIOLET);TB('25°',O.x+H*.035,O.y+H*.18,VIOLET,fs,'left');
 var br=Math.max(7,k*.035),gb=ctx.createRadialGradient(S.x-br*.35,S.y-br*.35,br*.1,S.x,S.y,br);gb.addColorStop(0,'#ffd36b');gb.addColorStop(1,'#d07a16');
 ctx.fillStyle=gb;ctx.beginPath();ctx.arc(S.x,S.y,br,0,6.283);ctx.fill();
 DOT(O.x,O.y,4.5,INK);TB('O',O.x+4,O.y-9,INK,fs+2,'left');DOT(C.x,C.y,4.5,INK);TB('C',C.x-7,C.y+fs+8,INK,fs+2,'right');
 tag('d = 55 cm',(C.x+O.x)/2,O.y-H*.07,INK,fs);tag('L = 45 cm',(O.x+S.x)/2+(W<520?W*.09:W*.07),(O.y+S.y)/2,INK,fs);
 var LT=H*.15;A(S.x-br*s,S.y-br*c,-LT*s,-LT*c,DRED,'',2.4);TB('T',S.x-LT*s*.5+9,S.y-LT*c*.5+4,DRED,fs+2,'left');
 A(S.x,S.y+br,0,H*.11,BLUE_D,'',2.4);TB('P = mg',S.x+(W<520?-8:8),S.y+br+H*.1,BLUE_D,fs,W<520?'right':'left');
 TB('balle : 60 g',W*.03,H*.97,INK,fs+1,'left');
 if(p>0){ctx.globalAlpha=p;var dO=0.55*k*s,F={x:O.x-dO*s,y:O.y-dO*c};
  LN(S.x,S.y,F.x-8*s,F.y-8*c,DRED,1.2,[5,4]);LN(C.x,C.y,F.x,F.y,DGREEN,2);DOT(F.x,F.y,3,DGREEN);tag('d = 55 cm',(C.x+O.x)/2,O.y-H*.07,INK,fs);
  ctx.font='600 '+fs+'px system-ui';var t1='bras de levier de T / C : d·cos 25° ≈ 49,8 cm',t2='M_O(T) = 0 · M_C(T) ≈ 0,324 N·m';
  tag(t1,W*.03+ctx.measureText(t1).width/2+5,H*.75,DGREEN,fs);tag(t2,W*.03+ctx.measureText(t2).width/2+5,H*.85,DRED,fs);ctx.globalAlpha=1;}
}},
  {t:"Règle-balance et liquide inconnu (examen)",
   s:3,
   st:"Pour mesurer la masse volumique d’un liquide, tu fabriques une balance avec une règle homogène de <b>1,20 m</b> et de <b>800 g</b>, suspendue par un fil vertical attaché en un point O situé à <b>40 cm</b> de son extrémité droite. À l’extrémité droite, un fil tient un cylindre d’aluminium (ρ = 2700 kg/m³, volume <b>400 cm³</b>), complètement plongé dans le liquide sans toucher le fond. À l’extrémité gauche, tu accroches une masse de <b>90 g</b> : la règle est alors en équilibre, horizontale. Les fils sont verticaux et de masse négligeable.<br><b>(a)</b> Calcule la tension du fil qui tient le cylindre.<br><b>(b)</b> Quelle poussée d’Archimède le cylindre reçoit-il ?<br><b>(c)</b> Quelle est la masse volumique du liquide ?<br><b>(d)</b> Tu remplaces le liquide par de l’eau. Quelle masse faut-il accrocher à l’extrémité gauche, à la place des 90 g, pour que la règle reste horizontale ?",
   sol:"<b>(a)</b> Moments par rapport à O (la tension du fil de suspension y a un bras de levier nul). Le centre de la règle est à 60 cm du bout gauche, donc à 20 cm À GAUCHE de O ; la masse de 90 g est à 80 cm à gauche de O ; le fil du cylindre est à 40 cm à droite. T × 0,40 = 0,80 × 9,81 × 0,20 + 0,090 × 9,81 × 0,80 = 1,570 + 0,706 ⇒ T = <b>5,69 N</b>.<br><b>(b)</b> Cylindre en équilibre : T + F_A = m·g, avec m = 2700 × 400·10⁻⁶ = 1,08 kg ⇒ F_A = 10,59 − 5,69 = <b>4,91 N</b>.<br><b>(c)</b> F_A = ρ_liq·V·g ⇒ ρ_liq = 4,91/(400·10⁻⁶ × 9,81) = <b>1,25·10³ kg/m³</b> (proche de la glycérine).<br><b>(d)</b> Dans l’eau, F_A = 1000 × 400·10⁻⁶ × 9,81 = 3,92 N, donc T = 10,59 − 3,92 = 6,67 N. Moments par rapport à O : 6,67 × 0,40 = 0,80 × 9,81 × 0,20 + m·9,81 × 0,80 ⇒ m = (2,668 − 1,570)/7,848 = 0,140 kg = <b>140 g</b>. Moins le liquide est dense, plus le cylindre tire sur la règle : il faut un contrepoids plus lourd. À chaque contrepoids correspond une masse volumique : la règle devient un densimètre.",
   num:[{"q": "(a) Tension T du fil du cylindre", "v": 5.69, "u": "N", "p": {"1.766": "concept", "0.58": "unites"}}, {"q": "(b) Poussée d’Archimède", "v": 4.91, "u": "N", "p": {"5.69": "concept"}}, {"q": "(c) Masse volumique du liquide", "v": 1250.0, "u": "kg/m³", "p": {"1450": "concept", "0.00125": "unites"}}, {"q": "(d) Contrepoids dans l’eau", "v": 140.0, "u": "g", "p": {"340": "concept", "540": "signe"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var gy=H*.92,yR=H*.32,k=Math.min(W*.74/1.2,H*1.0),xL=W*.1,xRt=xL+1.2*k,xO=xRt-.4*k;
 var ang=(1-p)*.025*Math.sin(t*.045);
 function rot(x,y){var dx=x-xO,dy=y-yR;return {x:xO+dx*Math.cos(ang)-dy*Math.sin(ang),y:yR+dx*Math.sin(ang)+dy*Math.cos(ang)};}
 floor(W*.02,W*.98,gy);
 var yc=H*.05;LN(xO-W*.06,yc,xO+W*.06,yc,INK,3);ctx.strokeStyle='#bbb';ctx.lineWidth=1;for(var h=xO-W*.06+3;h<xO+W*.06;h+=9){ctx.beginPath();ctx.moveTo(h,yc);ctx.lineTo(h+7,yc-7);ctx.stroke();}
 LN(xO,yc,xO,yR-4,INK,1.4);
 var Lp=rot(xL,yR),Rp=rot(xRt,yR);
 ctx.save();ctx.translate(xO,yR);ctx.rotate(ang);ctx.fillStyle='#f3e2b8';ctx.fillRect(xL-xO,-5,1.2*k,10);ctx.strokeStyle='#a07a3a';ctx.lineWidth=1.2;ctx.strokeRect(xL-xO,-5,1.2*k,10);
 for(var i=0;i<=24;i++){var xx=xL-xO+i*k*.05;ctx.beginPath();ctx.moveTo(xx,-5);ctx.lineTo(xx,i%2?-1:2);ctx.stroke();}ctx.restore();
 DOT(xO,yR,4,INK);TB('O',xO+7,yR-9,INK,fs+1,'left');
 var bw=Math.max(W*.15,60),bt=H*.56,by=gy;
 ctx.fillStyle='rgba(127,119,221,.22)';ctx.fillRect(Rp.x-bw/2,bt+H*.05,bw,by-bt-H*.05);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(Rp.x-bw/2,bt);ctx.lineTo(Rp.x-bw/2,by);ctx.lineTo(Rp.x+bw/2,by);ctx.lineTo(Rp.x+bw/2,bt);ctx.stroke();
 LN(Rp.x-bw/2,bt+H*.05,Rp.x+bw/2,bt+H*.05,VIOLET,2);
 var cw=bw*.36,ct=bt+H*.11+(Rp.y-yR),chh=H*.17;LN(Rp.x,Rp.y,Rp.x,ct,INK,1.4);
 var gr=ctx.createLinearGradient(Rp.x-cw/2,0,Rp.x+cw/2,0);gr.addColorStop(0,'#c9ced4');gr.addColorStop(.5,'#f4f6f8');gr.addColorStop(1,'#9aa0a6');ctx.fillStyle=gr;ctx.fillRect(Rp.x-cw/2,ct,cw,chh);ctx.strokeStyle='#5f6368';ctx.strokeRect(Rp.x-cw/2,ct,cw,chh);
 TB('Al',Rp.x,ct+chh/2+4,INK,fs);
 var my=Lp.y+H*.22;LN(Lp.x,Lp.y,Lp.x,my,INK,1.4);ctx.fillStyle='#5f6368';ctx.beginPath();ctx.roundRect(Lp.x-9,my,18,22,3);ctx.fill();TB('90 g',Lp.x+14,my+15,INK,fs,'left');
 var yd=yR-H*.09;LN(xL,yd,xRt,yd,GREY,1);[xL,xO,xRt].forEach(function(x){LN(x,yd-4,x,yd+4,GREY,1.2);});
 tag('80 cm',(xL+xO)/2,yd,INK,fs);tag('40 cm',(xO+xRt)/2,yd,INK,fs);
 TB('règle : 1,20 m, 800 g',W*.03,H*.07,INK,fs,'left');
 TB('cylindre d’aluminium : 400 cm³',W*.03,H*.8,GREY,fs,'left');TB('liquide : ρ = ?',W*.03,H*.8+fs+7,VIOLET,fs+1,'left');
 if(p>0){ctx.globalAlpha=p;A(xRt,yR+7,0,H*.1,DRED,'',2);A(xL,yR+7,0,H*.05,DRED,'',2);A((xL+xRt)/2,yR+7,0,H*.09,ORANGE,'',2);A(xO,yR-6,0,-H*.12,DGREEN,'',2.4);
  tag('T ≈ 5,69 N',xRt-W*.1,yR+H*.12,DRED,fs);tag('ρ ≈ 1250 kg/m³',Rp.x,by-H*.045,VIOLET,fs);tag('dans l’eau : 140 g',xL+W*.12,yR+H*.3,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Tour de potier qui démarre (examen)",
   s:2,
   st:"Le plateau d’un tour de potier est un disque plein de <b>9,0 kg</b> et de <b>22 cm</b> de rayon. Parti du repos, il atteint <b>120 tr/min</b> en <b>2,5 s</b>. Quel moment de force moyen le moteur exerce-t-il sur le plateau (frottements négligés) ?<br><b>A.</b> 1,09 N·m<br><b>B.</b> 2,19 N·m<br><b>C.</b> 6,88 N·m<br><b>D.</b> 10,5 N·m",
   sol:"<b>A.</b> Disque plein : I = ½·M·R² = ½ × 9,0 × 0,22² = 0,218 kg·m². En rad/s : ω = 120 × 2π/60 = 12,6 rad/s. Accélération angulaire moyenne : α = ω/Δt = 5,03 rad/s², d’où M = I·α = <b>1,09 N·m</b>. C’est l’analogue en rotation de F = Δp/Δt : M = ΔL/Δt, avec L = I·ω. Les pièges : <b>B</b> prend I = M·R², le moment d’inertie d’un anneau et non d’un disque plein ; <b>C</b> divise l’énergie cinétique ½·I·ω² par la durée : cela donne une puissance moyenne (en W), pas un moment ; <b>D</b> garde 120 tr/min sans convertir en rad/s.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.42,cy=H*.5,rx=Math.min(W*.3,H*.62),ry=rx*.3,tt=(tGlob/60)%4,al=5.027,th=tt<2.5?.5*al*tt*tt:.5*al*6.25+12.57*(tt-2.5);
ctx.fillStyle='#d9dee3';ctx.beginPath();ctx.moveTo(cx-rx*.3,cy+ry+8);ctx.lineTo(cx+rx*.3,cy+ry+8);ctx.lineTo(cx+rx*.55,H*.95);ctx.lineTo(cx-rx*.55,H*.95);ctx.closePath();ctx.fill();
ctx.fillStyle='#8e9aa6';ctx.beginPath();ctx.ellipse(cx,cy+9,rx,ry,0,0,7);ctx.fill();
var gr=ctx.createLinearGradient(cx-rx,cy,cx+rx,cy);gr.addColorStop(0,'#c3ccd5');gr.addColorStop(.5,'#eef2f5');gr.addColorStop(1,'#b8c2cc');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.stroke();
for(var i=0;i<6;i++){var q=th+i*PI/3;LN(cx+rx*.3*Math.cos(q),cy+ry*.3*Math.sin(q),cx+rx*.95*Math.cos(q),cy+ry*.95*Math.sin(q),'#9aa6b2',1.3);}
ctx.fillStyle='#6f7a86';ctx.beginPath();ctx.ellipse(cx,cy,rx*.07,ry*.07,0,0,7);ctx.fill();
LN(cx,cy,cx+rx,cy,DRED,1.4,[4,3]);TB('R = 22 cm',cx+rx*.62,cy+ry*.55+4,DRED,fs);
ctx.strokeStyle=BLUE;ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(cx,cy,rx+12,ry+8,0,.35,2.5);ctx.stroke();var ea=2.5,ex=cx+(rx+12)*Math.cos(ea),ey=cy+(ry+8)*Math.sin(ea);A(ex+6,ey-3,-8,-2,BLUE,'',2.2);
TB('9,0 kg · 0 → 120 tr/min en 2,5 s',W*.97,18,INK,fs,'right');
if(p>0){ctx.globalAlpha=p;tag('I = 0,218 kg·m²',cx-rx*.55,cy-ry*2.2,INK,fs);tag('α = 5,03 rad/s²',cx+rx*.62,cy-ry*2.2,INK,fs);tag('M = I·α = 1,09 N·m',cx,H*.9,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Perles qui glissent sur une tige tournante (examen)",
   s:3,
   st:"Une tige mince (masse M, longueur L) tourne librement dans un plan horizontal, autour d’un axe vertical qui passe par son milieu, à la vitesse angulaire ω. Deux petites perles de masse m chacune, d’abord bloquées contre l’axe, sont libérées : elles glissent sans frottement jusqu’aux deux bouts de la tige, où des butées les arrêtent. Que vaut la nouvelle vitesse angulaire ?<br><b>A.</b> ω·M/(M + 24m)<br><b>B.</b> ω·(M + 6m)/M<br><b>C.</b> ω·2M/(2M + 3m)<br><b>D.</b> ω·M/(M + 6m)",
   sol:"<b>D.</b> Aucun moment extérieur selon l’axe : le moment cinétique se conserve. Avant : I₁ = ML²/12 (les perles collées à l’axe ne comptent pas). Après : I₂ = ML²/12 + 2·m·(L/2)² = ML²/12 + mL²/2. Donc ω′ = ω·I₁/I₂ = ω·(M/12)/(M/12 + m/2) = <b>ω·M/(M + 6m)</b> : la rotation ralentit. Les pièges : <b>A</b> place les perles à la distance L de l’axe au lieu de L/2 ; <b>B</b> inverse le rapport : écarter des masses de l’axe ralentit la rotation, cela ne l’accélère pas ; <b>C</b> prend ML²/3, le moment d’inertie d’une tige par rapport à son EXTRÉMITÉ et non à son milieu.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,t=tGlob/60;
[[0,'avant',1],[1,'après',.4]].forEach(function(c){var cx=W*(c[0]?.74:.26),cy=H*.54,L=Math.min(W*.2,H*.36),mov=(c[0]===0||p>0),q=(mov?t*1.6*c[2]:0)+.5;
 TB(c[1],cx,H*.1,c[0]?VIOLET:BLUE_D,fs+1);ctx.strokeStyle='#e3e6ea';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,L+10,0,7);ctx.stroke();
 var ux=Math.cos(q),uy=Math.sin(q);LN(cx-L*ux,cy-L*uy,cx+L*ux,cy+L*uy,'#8a6a43',5);
 [-1,1].forEach(function(s){LN(cx+s*L*ux-uy*7,cy+s*L*uy+ux*7,cx+s*L*ux+uy*7,cy+s*L*uy-ux*7,INK,2.5);});
 DOT(cx,cy,7,'#fff');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,7,0,7);ctx.stroke();DOT(cx,cy,2.5,INK);
 var rr=c[0]?L-9:15;[-1,1].forEach(function(s){BALL(cx+s*rr*ux,cy+s*rr*uy,7);});
 ctx.strokeStyle=c[0]?VIOLET:BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,L+18,-PI*.75,-PI*.35);ctx.stroke();var ea=-PI*.35;A(cx+(L+18)*Math.cos(ea)-4,cy+(L+18)*Math.sin(ea)-4,5,5,c[0]?VIOLET:BLUE,'',2);
 TB(c[0]?(p>.5?'ω′ = ω·M/(M + 6m)':'ω′ = ?'):'ω',cx,cy+L+fs+22,c[0]?VIOLET:BLUE_D,fs);
 if(c[0]&&p>.5){LN(cx,cy,cx+L*ux,cy+L*uy,GREY,1,[3,3]);tag('L/2',cx+L*.55*ux,cy+L*.55*uy-12,GREY,fs-1);}
});
TB('tige M, L · perles m',W*.5,H*.97,GREY,fs-1);}},
  {t:"Latte qui oscille autour d’un clou (examen)",
   s:3,
   st:"Une latte en bois homogène de <b>60 cm</b> est percée à <b>15 cm</b> d’un de ses bouts ; on l’accroche par ce trou à un clou. Écartée un peu de la verticale, elle oscille. Pour un pendule pesant, aux petits angles, d²θ/dt² = −(m·g·d/I<sub>O</sub>)·θ, où d est la distance entre le clou O et le centre de masse G, et I<sub>O</sub> le moment d’inertie par rapport au clou. Pour une tige, I<sub>G</sub> vaut mL²/12 autour de son centre. La période des petites oscillations vaut :<br><b>A.</b> 0,90 s<br><b>B.</b> 0,78 s<br><b>C.</b> 1,19 s<br><b>D.</b> 1,55 s",
   sol:"<b>C.</b> Le centre de masse G est au milieu, à 30 cm du bout : d = 30 − 15 = 15 cm = L/4. Théorème de Steiner : I<sub>O</sub> = mL²/12 + m·(L/4)² = 7mL²/48. Alors ω² = m·g·d/I<sub>O</sub> = 12g/(7L) = 12 × 9,81/(7 × 0,60) = 28,0 s⁻², ω = 5,29 rad/s et T = 2π/ω = <b>1,19 s</b>. C’est la période d’un pendule simple de 7L/12 = 35 cm. Les pièges : <b>A</b> oublie le théorème de Steiner et utilise I<sub>G</sub> au lieu de I<sub>O</sub> ; <b>B</b> traite la latte comme une masse ponctuelle placée en G : pendule simple de longueur d ; <b>D</b> applique la formule du pendule simple avec toute la longueur de la latte.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,Lp=H*.84,O={x:W*.34,y:H*.05+Lp/4},w=Math.max(16,Lp*.075),t=tGlob/60,th=.2*Math.sin(2*PI*t/1.187);
ctx.fillStyle='#f4f1ea';ctx.fillRect(O.x-w*2.6,0,w*5.2,H);
ctx.save();ctx.translate(O.x,O.y);ctx.rotate(-th);var gr=ctx.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,'#e9c98f');gr.addColorStop(1,'#d3a965');ctx.fillStyle=gr;ctx.strokeStyle='#8a6a43';ctx.lineWidth=1.5;
ctx.beginPath();ctx.roundRect(-w/2,-Lp/4,w,Lp,3);ctx.fill();ctx.stroke();for(var i=1;i<24;i++){var y=-Lp/4+i*Lp/24;LN(-w/2,y,-w/2+(i%4?w*.25:w*.5),y,'#8a6a43',1);}
DOT(0,Lp/4,4,DRED);ctx.restore();DOT(O.x,O.y,4.5,INK);DOT(O.x,O.y,2,'#fff');
TB('O (clou)',O.x+w*.9,O.y+4,INK,fs,'left');TB('G',O.x+w*.9,O.y+Lp/4+4,DRED,fs,'left');
LN(O.x+w*2.1,O.y,O.x+w*2.1,O.y+Lp/4,VIOLET,1.2);TB('d = 15 cm',O.x+w*2.3,O.y+Lp/8+4,VIOLET,fs,'left');
LN(O.x-w*1.6,O.y-Lp/4,O.x-w*1.6,O.y+Lp*.75,GREY,1.2);TB('60 cm',O.x-w*1.8,O.y+Lp/4,GREY,fs,'right');
if(p>0){var O2={x:Math.min(W*.8,O.x+W*.36),y:O.y},l=Lp*7/12;ctx.globalAlpha=p;LN(O2.x-24,O2.y,O2.x+24,O2.y,INK,3);var B={x:O2.x+l*Math.sin(th),y:O2.y+l*Math.cos(th)};
 LN(O2.x,O2.y,B.x,B.y,INK,1.6);DOT(B.x,B.y,8,'#fff');ctx.strokeStyle=BLUE;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(B.x,B.y,8,0,7);ctx.stroke();
 TB('pendule simple',O2.x,O2.y-10,BLUE_D,fs);TB('de 35 cm',O2.x,O2.y+l+30,BLUE_D,fs);tag('T = 1,19 s',O2.x,H*.95-6,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Toupie géante, réplique × 3 (examen)",
   s:2,
   st:"Pour une vitrine, on fabrique une réplique géante d’une toupie en bois : toutes ses dimensions sont multipliées par <b>3</b>, dans le même bois. Par quel facteur son moment d’inertie autour de son axe est-il multiplié ?<br><b>A.</b> 9<br><b>B.</b> 27<br><b>C.</b> 81<br><b>D.</b> 243",
   sol:"<b>D.</b> Tout moment d’inertie s’écrit I = k·m·R², où k ne dépend que de la FORME, identique pour la réplique. Même bois : la masse suit le volume, multipliée par 3³ = 27. Et R² est multiplié par 3² = 9. I est donc multiplié par 27 × 9 = 3⁵ = <b>243</b>. Les pièges : <b>A</b> ne tient compte que de R² et garde la même masse ; <b>B</b> ne tient compte que de la masse (le volume) et oublie R² ; <b>C</b> fait varier la masse comme une surface (3²), comme pour une plaque mince, au lieu d’un volume.",
   d:function(p){var fs=W<520?11:13,gy=H*.9,t=tGlob*.12;
function top(x,s,col){ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.ellipse(x,gy+2,s*.7,s*.12,0,0,7);ctx.fill();
 var gr=ctx.createLinearGradient(x-s,0,x+s,0);gr.addColorStop(0,col);gr.addColorStop(.45,'#fff3e0');gr.addColorStop(1,col);ctx.fillStyle=gr;
 ctx.beginPath();ctx.moveTo(x-s,gy-s*1.05);ctx.quadraticCurveTo(x-s*.85,gy-s*.35,x,gy);ctx.quadraticCurveTo(x+s*.85,gy-s*.35,x+s,gy-s*1.05);ctx.closePath();ctx.fill();
 ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,gy-s*1.05,s,s*.26,0,0,7);ctx.fill();
 for(var i=0;i<3;i++){var q=t+i*2.094;LN(x,gy-s*1.05,x+s*.95*Math.cos(q),gy-s*1.05+s*.25*Math.sin(q),'rgba(255,255,255,.75)',Math.max(1.5,s*.05));}
 ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.roundRect(x-s*.08,gy-s*1.6,s*.16,s*.56,3);ctx.fill();}
var s1=Math.min(H*.085,W*.06),s2=3*s1,x1=W*.18,x2=Math.min(W*.62,W-s2-10);top(x1,s1,'#d85a30');top(x2,s2,'#d85a30');
TB('modèle',x1,gy-s1*1.6-10,INK,fs);TB('réplique × 3',x2,gy-s2*1.6-10,INK,fs);A(x1+s1+12,gy-s1,x2-s2-x1-s1-30,0,GREY,'',2);
if(p>0){ctx.globalAlpha=p;tag('m × 27   R² × 9',x2,gy-s2*.55,INK,fs);tag('I × 243',(x1+x2)/2,H*.16,DGREEN,fs+2);ctx.globalAlpha=1;}
}},
  {t:"Seau qui descend dans le puits (examen)",
   s:3,
   st:"Au-dessus d’un puits, la corde d’un seau de <b>6,0 kg</b> est enroulée sur un treuil : un cylindre plein de <b>10 kg</b> et de <b>12 cm</b> de rayon, qui tourne sans frottement autour de son axe fixe. On lâche le seau, qui descend en déroulant la corde (masse négligeable, pas de glissement). Que vaut la tension de la corde pendant la descente ?<br><b>A.</b> 0 N<br><b>B.</b> 26,8 N<br><b>C.</b> 36,8 N<br><b>D.</b> 58,9 N",
   sol:"<b>B.</b> Seau : m·g − T = m·a. Treuil : T·R = I·α = (½·M·R²)·(a/R), donc T = ½·M·a. En additionnant : m·g = (m + M/2)·a ⇒ a = 6,0 × 9,81/(6,0 + 5,0) = 5,35 m/s². Puis T = ½·M·a = 5,0 × 5,35 = <b>26,8 N</b>. Le rayon du treuil n’intervient pas. Contrôle : T est plus petite que le poids (58,9 N), sinon le seau ne descendrait pas en accélérant. Les pièges : <b>A</b> oublie l’inertie du treuil : le seau tomberait en chute libre et la corde resterait molle ; <b>C</b> prend I = M·R² (cylindre creux) au lieu de ½·M·R² ; <b>D</b> écrit T = m·g comme si le seau était à l’équilibre.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.4,cy=H*.17,r=Math.min(H*.075,W*.07),fw=Math.min(W*.17,r*3),gy=H*.5,a=5.351,kk=H*.1,tt=(tGlob/60)%2.4,dy=Math.min(.5*a*tt*tt*kk,H*.36);
ctx.fillStyle='#ece6dc';ctx.fillRect(cx-fw-20,gy,2*fw+40,H-gy);ctx.fillStyle='#b9a98f';ctx.fillRect(cx-fw-20,gy,18,H-gy);ctx.fillRect(cx+fw+2,gy,18,H-gy);
for(var y=gy+6;y<H;y+=14){LN(cx-fw-20,y,cx-fw-2,y,'#9c8b70',1);LN(cx+fw+2,y,cx+fw+20,y,'#9c8b70',1);}
LN(cx-fw,cy,cx-fw,gy,'#8a6a43',5);LN(cx+fw,cy,cx+fw,gy,'#8a6a43',5);LN(cx-fw,cy,cx+fw,cy,'#8a6a43',2);
var by=cy+r+H*.14+dy;LN(cx+r,cy,cx+r,by-14,'#7a5a3a',1.8);
var gr=ctx.createRadialGradient(cx-r*.3,cy-r*.3,2,cx,cy,r);gr.addColorStop(0,'#e8c995');gr.addColorStop(1,'#b8925c');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle='#7a5a3a';ctx.lineWidth=2;ctx.stroke();
var q=dy/r;for(var i=0;i<4;i++){var aa=q+i*PI/2;LN(cx,cy,cx+r*.9*Math.cos(aa),cy+r*.9*Math.sin(aa),'#7a5a3a',1.4);}DOT(cx,cy,3,INK);
ctx.fillStyle='#8f9aa5';ctx.beginPath();ctx.moveTo(cx+r-14,by-12);ctx.lineTo(cx+r+14,by-12);ctx.lineTo(cx+r+11,by+12);ctx.lineTo(cx+r-11,by+12);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.stroke();
TB('treuil 10 kg',cx-r-8,cy-r-6,INK,fs,'right');TB('seau 6,0 kg',cx+fw+12,by+4,INK,fs,'left');
if(p>0){A(cx+r,by-14,0,-28*p,GREEN,'');if(p>.6)TB('T',cx+r-6,by-24,DGREEN,fs,'right');A(cx+r,by+12,0,62*p,RED,p>.6?'mg':'');A(cx+r+30,by-10,0,22*p,BLUE,p>.6?'a':'',2);
 if(p>.6){ctx.globalAlpha=Math.min(1,(p-.6)*2.5);TB('a = 5,35 m/s²',W*.97,18,INK,fs,'right');TB('T = 26,8 N',W*.97,18+fs+5,DGREEN,fs,'right');ctx.globalAlpha=1;}}
}},
  {t:"Volant d’inertie qui stocke 50 kJ (examen)",
   s:2,
   st:"Pour stocker de l’énergie, un atelier utilise un volant d’inertie : un disque plein en acier de <b>40 kg</b> et de <b>30 cm</b> de rayon, qui tourne autour de son axe. À quelle vitesse de rotation doit-il tourner pour stocker <b>50 kJ</b> d’énergie cinétique ?<br><b>A.</b> 37,5 tr/min<br><b>B.</b> 236 tr/min<br><b>C.</b> 1,59·10³ tr/min<br><b>D.</b> 2,25·10³ tr/min",
   sol:"<b>D.</b> I = ½·M·R² = ½ × 40 × 0,30² = 1,8 kg·m². E = ½·I·ω² ⇒ ω = √(2E/I) = √(2 × 50 000/1,8) = 236 rad/s. En tours par minute : 236 × 60/(2π) ≈ <b>2,25·10³ tr/min</b>. Les pièges : <b>A</b> divise par 2π (tours par SECONDE) et oublie de multiplier par 60 ; <b>B</b> oublie de convertir : 236 est la vitesse angulaire en rad/s ; <b>C</b> prend I = M·R², ou oublie le ½ de l’énergie cinétique (les deux erreurs donnent la même valeur).",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.4,cy=H*.52,rx=Math.min(W*.3,H*.6),ry=rx*.34,th=tGlob*.22;
ctx.fillStyle='#d9dee3';ctx.fillRect(cx-rx*1.15,cy+ry+18,rx*2.3,10);LN(cx-rx*1.05,cy,cx-rx*1.05,cy+ry+18,'#8a8f96',5);LN(cx+rx*1.05,cy,cx+rx*1.05,cy+ry+18,'#8a8f96',5);
LN(cx-rx*1.05,cy,cx+rx*1.05,cy,'#5f666e',4);
ctx.fillStyle='#6f7a85';ctx.beginPath();ctx.ellipse(cx,cy+14,rx,ry,0,0,7);ctx.fill();ctx.fillRect(cx-rx,cy,2*rx,14);
var gr=ctx.createRadialGradient(cx-rx*.3,cy-ry*.4,4,cx,cy,rx);gr.addColorStop(0,'#f4f6f8');gr.addColorStop(1,'#9aa6b2');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.stroke();
for(var i=0;i<8;i++){var q=th+i*PI/4;LN(cx+rx*.2*Math.cos(q),cy+ry*.2*Math.sin(q),cx+rx*.92*Math.cos(q),cy+ry*.92*Math.sin(q),'rgba(60,70,80,.35)',1.4);}
DOT(cx,cy,5,INK);LN(cx,cy,cx-rx,cy,DRED,1.3,[4,3]);TB('R = 30 cm',cx-rx*.5,cy-6,DRED,fs);
TB('disque plein 40 kg',W*.97,18,INK,fs,'right');TB('énergie à stocker : 50 kJ',W*.97,18+fs+5,DGREEN,fs,'right');
var bx=W*.82,bh=H*.42,by=H*.88;ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.strokeRect(bx,by-bh,22,bh);ctx.fillStyle=GREEN;var f=p>0?p:.15+.1*Math.sin(tGlob*.05);ctx.fillRect(bx+2,by-bh*f+2,18,bh*f-4);TB('E',bx+11,by+fs+4,DGREEN,fs);
if(p>.4){ctx.globalAlpha=Math.min(1,(p-.4)*1.7);tag('ω = 236 rad/s ≈ 2 250 tr/min',cx,H*.12,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Bobine qui se déroule en tombant (examen)",
   s:3,
   st:"On tient le bout du fil d’une bobine et on la lâche : elle tombe en se déroulant, le fil restant vertical. La bobine est assimilée à un cylindre plein de rayon <b>R = 2,5 cm</b> ; le fil est enroulé sur son moyeu central, de rayon <b>r = 0,50 cm</b>, dont on néglige l’effet sur le moment d’inertie. Quelle est l’accélération de la bobine ?<br><b>A.</b> 0,377 m/s²<br><b>B.</b> 0,727 m/s²<br><b>C.</b> 6,54 m/s²<br><b>D.</b> 9,81 m/s²",
   sol:"<b>B.</b> Chute du centre de masse : m·g − T = m·a. Rotation autour du centre : le fil tire au rayon r, donc T·r = I·α, avec I = ½·m·R² et, puisque le fil se déroule sans glisser, α = a/r. D’où T = ½·m·(R/r)²·a = 12,5·m·a, puis m·g = m·a·(1 + 12,5) ⇒ a = 9,81/13,5 = <b>0,727 m/s²</b>. La bobine tombe lentement : presque toute l’énergie part dans la rotation. Les pièges : <b>A</b> prend I = m·R² au lieu de ½·m·R² ; <b>C</b> fait dérouler le fil sur le rayon extérieur R au lieu du moyeu r (on trouve alors 2g/3) ; <b>D</b> oublie la rotation : la bobine serait en chute libre.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.36,Rh=Math.min(H*.13,W*.085),wd=Rh*1.6,rr=Rh/5,hy=H*.11,a=0.7267,y00=hy+Rh*1.4,kk=(H*.86-y00-Rh)/(.5*a*2.6*2.6),tt=(tGlob/60)%2.6,cy=y00+.5*a*tt*tt*kk;
ctx.fillStyle='#e8b896';ctx.fillRect(cx-9,0,18,hy-8);ctx.fillStyle='#f1c7a3';ctx.strokeStyle='#b9825f';ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(cx-15,hy-14,30,20,8);ctx.fill();ctx.stroke();for(var i=-1;i<=1;i++)LN(cx+i*7,hy-1,cx+i*7,hy+6,'#b9825f',1);
LN(cx,hy+6,cx,cy,'#444',1.6);
function bob(x,y,s,al){ctx.globalAlpha=al;var H2=Rh*s,w2=wd*s,gl=ctx.createLinearGradient(0,y-H2,0,y+H2);gl.addColorStop(0,'#8fb8de');gl.addColorStop(.45,'#eef5fc');gl.addColorStop(1,'#5f8db8');ctx.fillStyle=gl;ctx.strokeStyle='#2f5f8f';ctx.lineWidth=1.4;
 ctx.beginPath();ctx.roundRect(x-w2*.5,y-H2,w2*.4,2*H2,4);ctx.fill();ctx.stroke();ctx.beginPath();ctx.roundRect(x+w2*.1,y-H2,w2*.4,2*H2,4);ctx.fill();ctx.stroke();
 ctx.fillStyle='#d9c3a0';ctx.fillRect(x-w2*.1,y-H2*.32,w2*.2,H2*.64);if(s>.8)for(var j=-2;j<=2;j++)LN(x-w2*.1,y+j*H2*.12,x+w2*.1,y+j*H2*.12,'#a07a4a',1);ctx.globalAlpha=1;}
bob(cx,cy,1,1);LN(cx,hy+6,cx,cy,'#444',1.6);
LN(cx-wd*.62,cy,cx-wd*.62,cy-Rh,DRED,1.2);LN(cx-wd*.68,cy-Rh,cx-wd*.56,cy-Rh,DRED,1.2);LN(cx-wd*.68,cy,cx-wd*.56,cy,DRED,1.2);TB('R = 2,5 cm',cx-wd*.7,cy-Rh*.4,DRED,fs,'right');
LN(cx+wd*.1,cy,cx+wd*.62,cy,'#8a5a2a',1,[2,2]);TB('r = 0,50 cm',cx+wd*.66,cy-2,'#8a5a2a',fs,'left');TB('(moyeu)',cx+wd*.66,cy+fs+1,'#8a5a2a',fs-1,'left');
var sx=W*.83;TB('chronophoto',sx,hy-2,GREY,fs-1);LN(sx-wd*.3,y00,sx-wd*.3,H*.9,'#d0d4d9',1);
[0,1,1.5,2,2.5].forEach(function(tn){var yn=y00+.5*a*tn*tn*kk;bob(sx,yn,.2,.7);TB((tn?String(tn).replace('.',','):'0')+' s',sx+wd*.2,yn+4,GREY,fs-1,'left');});
if(p>0){A(cx+5,cy-Rh-4,0,-Rh*.7*p,GREEN,p>.6?'T':'');A(cx,cy+Rh+2,0,Rh*.9*p,RED,'');if(p>.6)TB('mg',cx+7,cy+Rh+2+Rh*.6,RED,fs,'left');
 if(p>.6){ctx.globalAlpha=Math.min(1,(p-.6)*2.5);tag('a = g/13,5 ≈ 0,727 m/s²',cx,Math.min(H-14,cy+Rh*2.3+12),DGREEN,fs);ctx.globalAlpha=1;}}
TB('vue de profil',W*.03,H*.97,GREY,fs-1,'left');
}},
  {t:"Enfant qui saute sur un manège (examen)",
   s:2,
   st:"Un petit manège de parc, assimilé à un disque plein de <b>120 kg</b> et de <b>1,5 m</b> de rayon, tourne librement à <b>0,90 rad/s</b>. Un enfant de <b>30 kg</b> court vers lui le long d’un rayon et saute sur son bord ; au moment du saut, sa vitesse est dirigée vers le centre du manège. Que devient la vitesse angulaire du manège ?<br><b>A.</b> 0,72 rad/s<br><b>B.</b> 0,60 rad/s<br><b>C.</b> 1,35 rad/s<br><b>D.</b> 0,90 rad/s",
   sol:"<b>B.</b> L’enfant court vers le centre : sa vitesse passe par l’axe, son moment cinétique par rapport à l’axe est nul. Le moment cinétique du système se conserve : ½·M·R²·ω = (½·M·R² + m·R²)·ω′. R se simplifie : ω′ = ω·(M/2)/(M/2 + m) = 0,90 × 60/90 = <b>0,60 rad/s</b>. Les pièges : <b>A</b> prend M·R² pour le moment d’inertie du disque plein ; <b>C</b> inverse le rapport des moments d’inertie ; <b>D</b> croit que l’enfant, qui ne tourne pas en arrivant, ne change rien ; son moment d’inertie s’ajoute pourtant.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.4,cy=H*.53,R=Math.min(H*.38,W*.27),t=tGlob/60,w=p>0?.6:.9,q=t*w,ca=-.5;
ctx.fillStyle='#eef6ea';ctx.fillRect(0,0,W,H);
var gr=ctx.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);gr.addColorStop(0,'#fbf3e3');gr.addColorStop(1,'#e0cba3');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
for(var i=0;i<4;i++){var aa=q+i*PI/2;LN(cx,cy,cx+R*Math.cos(aa),cy+R*Math.sin(aa),'#b89c6a',4);}
DOT(cx,cy,7,INK);ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R+12,PI*.55,PI*.95);ctx.stroke();A(cx+(R+12)*Math.cos(PI*.95)+3,cy+(R+12)*Math.sin(PI*.95)+5,-4,-6,BLUE,'',2);
TB(p>.5?'ω′ = 0,60 rad/s':'ω = 0,90 rad/s',cx-R*.75,cy+R+fs+16,BLUE_D,fs);
if(p===0){var run=((t*.6)%1),dd=R+70-60*run,kx=cx+dd*Math.cos(ca),ky=cy+dd*Math.sin(ca);DOT(kx,ky,9,VIOLET);DOT(kx,ky,4,'#fff');A(kx+18*Math.cos(ca),ky+18*Math.sin(ca),-26*Math.cos(ca),-26*Math.sin(ca),VIOLET,'',2.2);
 TB('enfant 30 kg',Math.min(W*.97,kx+14),ky-14,VIOLET,fs,kx+80>W?'right':'left');}
else{var ka=q+ca,kx=cx+(R-10)*Math.cos(ka),ky=cy+(R-10)*Math.sin(ka);DOT(kx,ky,9,VIOLET);DOT(kx,ky,4,'#fff');}
TB('disque plein 120 kg',W*.97,18,INK,fs,'right');
}},
  {t:"Roue de hamster (examen)",
   s:2,
   st:"Une roue d’exercice pour hamster est assimilée à un cylindre creux à paroi mince (rayon r, masse m), qui tourne sans frottement autour de son axe. Partant du repos, le hamster la met en mouvement en exerçant sur la paroi une force tangentielle constante, de norme F, pendant une durée t. Quelle vitesse angulaire la roue atteint-elle ?<br><b>A.</b> F·t/m<br><b>B.</b> 2F·t/(m·r)<br><b>C.</b> F·t/(m·r)<br><b>D.</b> F·t/(m·r²)",
   sol:"<b>C.</b> La force est tangente à la roue : son moment par rapport à l’axe vaut M = F·r. Cylindre creux à paroi mince : I = m·r². Donc α = M/I = F·r/(m·r²) = F/(m·r), et, depuis le repos, ω = α·t = <b>F·t/(m·r)</b>. Contrôle des unités : N·s/(kg·m) = s⁻¹ ✓. Les pièges : <b>A</b> oublie de diviser par r : F·t/m est la vitesse du BORD de la roue (en m/s), pas une vitesse angulaire ; <b>B</b> prend ½·m·r², le moment d’inertie d’un cylindre plein ; <b>D</b> oublie le bras de levier et prend M = F au lieu de F·r.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.42,cy=H*.46,r=Math.min(H*.34,W*.27),q=tGlob*.03,gy=H*.95;
floor(W*.05,W*.95,gy);LN(cx,cy,cx-r*.55,gy,'#8a8f96',4);LN(cx,cy,cx+r*.55,gy,'#8a8f96',4);
for(var i=0;i<6;i++){var aa=q+i*PI/3;LN(cx,cy,cx+r*Math.cos(aa),cy+r*Math.sin(aa),'#c3d4e8',1.5);}
ctx.strokeStyle=BLUE_D;ctx.lineWidth=6;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();
for(var i=0;i<28;i++){var aa=q+i*PI/14;LN(cx+(r-9)*Math.cos(aa),cy+(r-9)*Math.sin(aa),cx+(r-2)*Math.cos(aa),cy+(r-2)*Math.sin(aa),'#7fa6d6',2);}
DOT(cx,cy,5,INK);var hx=cx,hy=cy+r-19;ctx.fillStyle='#c79a63';ctx.beginPath();ctx.ellipse(hx,hy,22,13,0,0,7);ctx.fill();DOT(hx+19,hy-4,8,'#c79a63');DOT(hx+23,hy-6,2,INK);DOT(hx+14,hy-11,3.5,'#e7b98a');
LN(hx-14,hy+10,hx-18,hy+16,'#a87a45',2.5);LN(hx+10,hy+10,hx+14,hy+16,'#a87a45',2.5);
LN(cx,cy,cx+r*Math.cos(-2.4),cy+r*Math.sin(-2.4),INK,1.2,[4,3]);TB('r',cx+r*.5*Math.cos(-2.4)-8,cy+r*.5*Math.sin(-2.4),INK,fs);
A(cx-8,cy+r+3,-r*.45,0,RED,'F');TB('cylindre creux, masse m',W*.97,18,INK,fs,'right');
if(p>0){ctx.globalAlpha=p;tag('M = F·r   I = m·r²',cx,cy+r*.28,INK,fs);tag('ω = F·t/(m·r)',cx,cy+r*.52,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Satellite : jusqu’où déployer les antennes ? (examen)",
   s:3,
   st:"Un satellite tourne sur lui-même à <b>3,0 tr/min</b>. Son corps est un cylindre plein de <b>400 kg</b> et de <b>0,60 m</b> de rayon, qui tourne autour de son axe. Deux antennes repliées portent chacune à leur bout une masse de <b>15 kg</b> (masse des tiges négligée), à <b>0,50 m</b> de l’axe. Pour ralentir sa rotation à <b>0,60 tr/min</b>, le satellite déploie ses antennes. À quelle distance de l’axe doivent alors se trouver les deux masses ?<br><b>A.</b> 1,12 m<br><b>B.</b> 3,29 m<br><b>C.</b> 4,52 m<br><b>D.</b> 12,1 m",
   sol:"<b>B.</b> Pas de moment extérieur : I₁·ω₁ = I₂·ω₂. Corps : ½ × 400 × 0,60² = 72 kg·m². Avant : I₁ = 72 + 2 × 15 × 0,50² = 79,5 kg·m². La rotation doit être divisée par 5, donc I₂ = 5 × 79,5 = 397,5 kg·m². Les masses doivent fournir 397,5 − 72 = 325,5 kg·m² : 2 × 15 × d² = 325,5 ⇒ d² = 10,85 m² ⇒ <b>d ≈ 3,29 m</b>. On peut garder les tr/min : seul le rapport ω₁/ω₂ compte. De vrais satellites freinent ainsi leur rotation. Les pièges : <b>A</b> oublie le corps du satellite (d = 0,50 × √5) ; <b>C</b> prend M·R² pour le cylindre plein ; <b>D</b> multiplie les masses par la distance d au lieu de d².",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,t=tGlob/60,k=Math.min(W*.42/3.6,H*.15);
[[0,.5,3.0,'repliées : d = 0,50 m · 3,0 tr/min'],[1,3.29,.6,p>.5?'déployées : d ≈ 3,29 m · 0,60 tr/min':'déployées : d = ? · 0,60 tr/min']].forEach(function(c){
 var cx=W*.5,cy=H*(c[0]?.72:.3),bw=.6*k,bh=Math.max(26,k*1.1),q=t*c[2]*PI/30*8+.9,x=c[1]*k*Math.cos(q),z=Math.sin(q);
 LN(cx,cy-bh*.9,cx,cy+bh*.9,GREY,1,[4,4]);
 var back=z<0;function boom(){LN(cx-x,cy,cx+x,cy,'#8a8f96',2.2);DOT(cx+x,cy,6+1.5*z,BLUE_D);DOT(cx-x,cy,6-1.5*z,BLUE_D);}
 if(back)boom();var gr=ctx.createLinearGradient(cx-bw,0,cx+bw,0);gr.addColorStop(0,'#9aa6b2');gr.addColorStop(.5,'#eef2f5');gr.addColorStop(1,'#8e9aa6');ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(cx-bw,cy-bh/2,2*bw,bh,4);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.2;ctx.stroke();
 if(!back)boom();ctx.strokeStyle=c[0]?VIOLET:BLUE;ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(cx,cy-bh*.9,bw*1.6,bw*.45,0,.2,PI*1.75);ctx.stroke();
 TB(c[3],W*.03,cy-bh*.9-bw*.45-10,c[0]?VIOLET:BLUE_D,fs,'left');});
TB('corps : 400 kg, rayon 0,60 m · 2 × 15 kg',W*.03,H*.97,GREY,fs-1,'left');
}},
  {t:"Tourniquet d’arrosage qui démarre (examen)",
   s:2,
   st:"Un tourniquet d’arrosage, d’abord au repos, peut tourner sans frottement dans un plan horizontal autour d’un axe vertical. Ses deux bras, de longueur L et de masse négligeable, portent chacun à leur bout une buse de masse m. Dès qu’on ouvre l’eau, chaque jet exerce sur sa buse une force horizontale de norme F, perpendiculaire au bras ; les deux forces font tourner le tourniquet dans le même sens. Que vaut son accélération angulaire au démarrage ?<br><b>A.</b> F/(2m·L)<br><b>B.</b> F/(m·L²)<br><b>C.</b> F/(m·L)<br><b>D.</b> 2F/(m·L)",
   sol:"<b>C.</b> Chaque force est perpendiculaire à son bras : son moment par rapport à l’axe vaut F·L. Les deux forces sont opposées, mais appliquées de part et d’autre de l’axe : elles forment un couple et leurs moments s’ajoutent (ils sont tous deux verticaux, selon l’axe, et de même sens). Moment total : 2F·L. Moment d’inertie de deux masses ponctuelles à la distance L : I = 2m·L². Donc α = 2F·L/(2m·L²) = <b>F/(m·L)</b>. Contrôle des unités : N/(kg·m) = s⁻² ✓. Les pièges : <b>A</b> ne compte le moment que d’un seul jet (F·L) mais met les deux buses dans I ; <b>B</b> oublie le bras de levier et prend 2F comme moment : le résultat s’exprime alors en m⁻¹·s⁻², pas en s⁻² ; <b>D</b> ne met qu’une buse dans le moment d’inertie (m·L²) alors que les deux jets agissent.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.42,cy=H*.52,L=Math.min(W*.28,H*.36),q=-tGlob*.02,t=tGlob;
ctx.fillStyle='#e7f3e4';ctx.beginPath();ctx.arc(cx,cy,L*1.4,0,7);ctx.fill();
var ex=Math.cos(q),ey=Math.sin(q);
[1,-1].forEach(function(s){var nx=cx+s*L*ex,ny=cy+s*L*ey,fx=s*ey,fy=-s*ex;
 for(var j=1;j<7;j++){var u=((t*.04+j/7)%1),dd=10+u*L*.5;DOT(nx-fx*dd+(j%2?3:-3)*ex,ny-fy*dd+(j%2?3:-3)*ey,2.6*(1-u)+.6,'rgba(55,138,221,'+(0.75*(1-u))+')');}
 A(nx,ny,fx*L*.42,fy*L*.42,RED,'F');});
LN(cx-L*ex,cy-L*ey,cx+L*ex,cy+L*ey,'#7f8790',5);DOT(cx+L*ex,cy+L*ey,7,BLUE_D);DOT(cx-L*ex,cy-L*ey,7,BLUE_D);
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();DOT(cx,cy,2.5,INK);
TB('L',cx+L*.5*ex+10*ey,cy+L*.5*ey-10*ex,INK,fs);TB('vue de dessus',W*.97,18,GREY,fs,'right');
if(p>0){ctx.globalAlpha=p;zsym(cx,cy,14,DGREEN,true);tag('M = 2F·L · I = 2m·L² · α = F/(m·L)',cx,Math.min(H-14,cy+L*1.4+4),DGREEN,fs);ctx.globalAlpha=1;}
}}
 ]},
 {ch:"Mécanique des fluides", ex:[
  {t:"Statuette de bronze agrandie, au bout du câble (examen)",
   s:3,
   st:"Un plongeur archéologue a déjà remonté une petite statuette pleine en bronze (ρ = 8 800 kg/m³) de 0,30 L. Il en découvre une seconde, du même bronze et de même forme, mais agrandie 1,5 fois dans toutes les directions. Il l’accroche au câble du treuil de son bateau : elle pend, immobile et entièrement immergée, 9 m sous la surface d’un lac (eau douce, 1 000 kg/m³). Quelle est la tension du câble ? (g = 9,81 m/s²)<br><b>A.</b> 87,4 N<br><b>B.</b> 51,6 N<br><b>C.</b> 77,5 N<br><b>D.</b> 23,0 N",
   sol:"<b>C.</b> Équilibre de la statuette : T + Π = P ⇒ T = (ρ_bronze − ρ_eau)·V·g. Agrandir TOUTES les dimensions par 1,5 multiplie le volume par 1,5³ = 3,375 : V = 0,30 × 3,375 = 1,0125 L = 1,0125·10⁻³ m³. T = 7 800 × 1,0125·10⁻³ × 9,81 ≈ <b>77,5 N</b>. La profondeur (9 m) ne sert à rien : plus bas, la pression est plus grande tout autour de la statuette, mais la DIFFÉRENCE de pression entre son bas et son haut, donc la poussée, ne change pas. Le piège <b>A</b> oublie la poussée d’Archimède (8 800 au lieu de 7 800) ; <b>B</b> multiplie le volume par 1,5² = 2,25, comme une surface ; <b>D</b> garde le volume de la petite statuette (c’est la tension qu’il fallait pour ELLE).",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var sy=H*.26,by=H*.94;
ctx.fillStyle='rgba(55,138,221,.16)';ctx.fillRect(0,sy,W,by-sy);ctx.fillStyle='#eadfc8';ctx.fillRect(0,by,W,H-by);LN(0,by,W,by,'#c8b28a',2);
var bx=W*.3,bw=Math.min(W*.22,140),d0=sy-14;
ctx.fillStyle='#9a7650';ctx.strokeStyle='#6d5034';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx-bw,d0);ctx.lineTo(bx+bw,d0);ctx.lineTo(bx+bw*.78,sy+8);ctx.lineTo(bx-bw*.78,sy+8);ctx.closePath();ctx.fill();ctx.stroke();
ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();for(var x=0;x<=W;x+=6){var y=sy+3*Math.sin(x*.045+t*2);x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
var s0=Math.min(W,H)*.05;
function st(x,y,k){var s=s0*k,gr=ctx.createLinearGradient(x-s,0,x+s,0);gr.addColorStop(0,'#8c5f24');gr.addColorStop(.45,'#d79c4f');gr.addColorStop(1,'#7a5220');
 ctx.fillStyle=gr;ctx.strokeStyle='#5e3f17';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y+s*.45,s*.45,0,7);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(x-s*.5,y+s*.95);ctx.lineTo(x+s*.5,y+s*.95);ctx.lineTo(x+s*.85,y+s*2.55);ctx.lineTo(x-s*.85,y+s*2.55);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.rect(x-s*.95,y+s*2.55,s*1.9,s*.38);ctx.fill();ctx.stroke();return s;}
st(bx-bw*.45,d0-s0*2.93,1);
var mx=bx+bw*.55,mt=d0-H*.17,ax=W*.68;LN(mx,d0,mx,mt,'#5d6670',4);LN(mx,mt,ax,mt,'#5d6670',4);DOT(ax,mt,5,'#5d6670');DOT(ax,mt,2,'#fff');
var sw=Math.sin(t*1.1)*2,yb=sy+(by-sy)*.4;LN(ax,mt,ax+sw,yb,INK,1.4);var s2=st(ax+sw,yb,1.5);
TB('petite : 0,30 L (à bord)',bx,sy+8+fs+8,BLUE_D,fs);TB('copie × 1,5 · à 9 m',ax,yb+s2*3.3+fs,BLUE_D,fs);
if(q>0){ctx.globalAlpha=q;var cx=ax+sw+s2*1.6,cy=yb+s2*1.5;A(cx,cy,0,-s2*1.5,GREEN,'',2.4);TB('T',cx+8,cy-s2*1.2,DGREEN,fs+1,'left');
 A(cx+18,cy,0,-s2*.45,BLUE,'',2.4);TB('Π',cx+26,cy-s2*.25,BLUE_D,fs+1,'left');A(cx+36,cy-s2*.6,0,s2*1.95,RED,'',2.4);TB('P',cx+44,cy+s2*1.3,DRED,fs+1,'left');
 tag('T = (ρ_bronze − ρ_eau)·V·g ≈ 77,5 N',W*.5,by-H*.06,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Montée capillaire dans un tube trois fois plus large (examen)",
   s:2,
   st:"Pour illustrer la montée de la sève, une biologiste plonge verticalement dans de l’eau un tube de verre très fin, de rayon r : l’eau y monte d’une hauteur h, et la colonne soulevée a une masse m. Elle recommence avec un tube du même verre, de rayon 3r. Par rapport au premier tube, la hauteur et la masse de la colonne d’eau soulevée deviennent :<br><b>A.</b> hauteur h/3 et masse m/3<br><b>B.</b> hauteur h/9 et masse m<br><b>C.</b> hauteur 3h et masse 27m<br><b>D.</b> hauteur h/3 et masse 3m",
   sol:"<b>D.</b> Loi de Jurin : h = 2γ·cos θ/(ρ·g·r) ⇒ h ∝ 1/r : rayon ×3 ⇒ hauteur ÷3. La masse soulevée vaut m = ρ·πr²·h : la section est multipliée par 3² = 9 et la hauteur divisée par 3, donc la masse est multipliée par 9/3 = <b>3</b>. Lecture physique : le poids de la colonne est porté par la tension superficielle tout le long du bord, 2πr·γ·cos θ, proportionnelle au PÉRIMÈTRE, donc à r. Le piège <b>A</b> applique le facteur 1/3 à la masse en oubliant que la section a été multipliée par 9 ; <b>B</b> croit que h ∝ 1/r² (confusion avec la section) ; <b>C</b> pense qu’un tube plus large « aspire » plus haut, alors que c’est l’inverse.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var wy=H*.66,by=H*.92,l=W*.1,r=W*.9,top=H*.08,x1=W*.33,x2=W*.67,w1=3.5,w2=10.5,hh=(wy-top-H*.08);
ctx.fillStyle='rgba(55,138,221,.18)';ctx.fillRect(l,wy,r-l,by-wy);LN(l,H*.5,l,by,INK,2.2);LN(l,by,r,by,INK,2.2);LN(r,H*.5,r,by,INK,2.2);
ctx.strokeStyle=BLUE;ctx.lineWidth=1.6;ctx.beginPath();for(var x=l+2;x<=r-2;x+=5){var y=wy+1.5*Math.sin(x*.08+t*2.5);x>l+2?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
function tube(x,w,h,lab){var tt=wy-h;ctx.fillStyle='rgba(55,138,221,.45)';ctx.fillRect(x-w,tt,2*w,by-H*.05-tt);
 ctx.fillStyle='rgba(225,236,247,.55)';ctx.fillRect(x-w-2,top,2*w+4,tt-top);
 LN(x-w-1,top,x-w-1,by-H*.05,INK,1.6);LN(x+w+1,top,x+w+1,by-H*.05,INK,1.6);
 if(h>2){ctx.strokeStyle=BLUE_D;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-w,tt-w*.6);ctx.quadraticCurveTo(x,tt+w*.6,x+w,tt-w*.6);ctx.stroke();}
 TB(lab,x,top-6,INK,fs);}
tube(x1,w1,hh*q,'rayon r');tube(x2,w2,hh/3*q,'rayon 3r');
if(q<.05){TB('h ?',x1+16,wy-hh*.5,GREY,fs+1,'left');TB('?',x2+w2+12,wy-hh*.2,GREY,fs+1,'left');}
if(q>0){ctx.globalAlpha=q;LN(x1-w1-14,wy,x1-w1-14,wy-hh,DGREEN,1.4);TB('h',x1-w1-22,wy-hh/2,DGREEN,fs+1,'right');
 LN(x2+w2+14,wy,x2+w2+14,wy-hh/3,DGREEN,1.4);TB('h/3',x2+w2+20,wy-hh/6+4,DGREEN,fs+1,'left');
 tag('masse ∝ r²·h ∝ r : × 3',W*.5,by-H*.1,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Conduite qui descend en se rétrécissant : bilan de Bernoulli (examen)",
   s:2,
   st:"De l’eau, assimilée à un fluide parfait (incompressible, sans viscosité), s’écoule en régime permanent dans une conduite qui descend d’un réservoir vers une vallée en devenant de plus en plus étroite. On compare un point H, en haut de la conduite (partie large), et un point B, en bas (partie étroite), situé Δz plus bas. Quelle affirmation est correcte ?<br><b>A.</b> La somme p + ½ρv² est plus grande en B qu’en H, de ρ·g·Δz exactement.<br><b>B.</b> L’eau étant incompressible, elle a la même vitesse en H et en B.<br><b>C.</b> La pression est forcément plus faible en B, puisque l’eau y va plus vite.<br><b>D.</b> On a p_B = p_H + ρ·g·Δz, comme dans de l’eau au repos.",
   sol:"<b>A.</b> Pour un fluide parfait en régime permanent, Bernoulli s’écrit p + ½ρv² + ρgz = constante le long de la conduite. Entre H et B, z diminue de Δz : le terme ρgz perd ρ·g·Δz, que la somme p + ½ρv² gagne exactement. Le piège <b>B</b> confond incompressible et vitesse constante : c’est le DÉBIT Q = S·v qui est le même partout ; là où la section S diminue, v augmente. <b>C</b> oublie le terme ρgz : en descendant, l’eau gagne ρ·g·Δz, qui peut largement compenser la hausse de ½ρv² ; la pression en B peut être plus grande qu’en H. <b>D</b> applique l’hydrostatique à un fluide en mouvement : elle oublie que ½ρv² augmente entre H et B, ce qui laisse p_B plus petite que p_H + ρ·g·Δz.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var rx0=W*.04,rx1=W*.22,ry0=H*.08,ry1=H*.46,ws=H*.15;
ctx.fillStyle='rgba(55,138,221,.2)';ctx.fillRect(rx0,ws,rx1-rx0,ry1-ws);LN(rx0,ry0,rx0,ry1,INK,2.2);LN(rx0,ry1,rx1,ry1,INK,2.2);LN(rx1,ry0,rx1,ry1-H*.11,INK,2.2);LN(rx0,ws,rx1,ws,BLUE,1.8);
var X0=rx1,Y0=ry1-H*.06,X1=W*.95,Y1=H*.84,h0=H*.055,h1=H*.02,dx=X1-X0,dy=Y1-Y0,ln=Math.hypot(dx,dy),nx=-dy/ln,ny=dx/ln;
function P(u,s){var hw=h0+(h1-h0)*u;return {x:X0+dx*u+nx*hw*s,y:Y0+dy*u+ny*hw*s};}
ctx.fillStyle='rgba(55,138,221,.28)';ctx.beginPath();for(var i=0;i<=40;i++){var a=P(i/40,-1);i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y);}for(var i=40;i>=0;i--){var a=P(i/40,1);ctx.lineTo(a.x,a.y);}ctx.closePath();ctx.fill();
[-1,1].forEach(function(s){ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();for(var i=0;i<=40;i++){var a=P(i/40,s);i?ctx.lineTo(a.x,a.y):ctx.moveTo(a.x,a.y);}ctx.stroke();});
var S=this._fl||(this._fl=[0,.12,.24,.36,.48,.6,.72,.84,.96]);
for(var i=0;i<S.length;i++){var hw=h0+(h1-h0)*S[i];S[i]+=.0016*(h0*h0)/(hw*hw);if(S[i]>1)S[i]-=1;var c=P(S[i],0);DOT(c.x,c.y,3.6,hw<(h0+h1)/2?RED:BLUE_D);}
var a=P(.1,1);TB('large : lent',a.x-6,a.y+fs+6,BLUE_D,fs,'right');var b=P(.86,1);TB('étroit : rapide',b.x-4,b.y+fs+8,DRED,fs,'right');
LN(W*.03,Y1+H*.1,W*.97,Y1+H*.1,AX,1.2,[5,4]);TB('vallée',W*.97,Y1+H*.1-6,GREY,fs,'right');
var ph=P(.2,0),pb=P(.82,0),mx=W*.95;LN(ph.x,ph.y,mx+4,ph.y,AX,1,[4,4]);LN(pb.x,pb.y,mx+4,pb.y,AX,1,[4,4]);LN(mx,ph.y,mx,pb.y,VIOLET,1.6);TB('Δz',mx-5,(ph.y+pb.y)/2+4,VIOLET,fs+1,'right');
DOT(ph.x,ph.y,5.5,'#fff');DOT(ph.x,ph.y,5.5,INK,false);DOT(pb.x,pb.y,5.5,'#fff');DOT(pb.x,pb.y,5.5,INK,false);
var th=P(.2,-1),tb=P(.82,-1);TB('H',th.x-4,th.y-8,INK,fs+2);TB('B',tb.x-4,tb.y-8,INK,fs+2);
if(q>0){ctx.globalAlpha=q;tag('Bernoulli : p + ½ρv² + ρgz = constante',W*.6,H*.07,DGREEN,fs);tag('de H à B : p + ½ρv² gagne ρ·g·Δz',W*.6,H*.07+fs*2,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Deux capteurs de pression sur le câble d’une sonde (examen)",
   s:1,
   st:"Une sonde océanographique porte deux capteurs de pression fixés sur le même câble vertical, le second 1,45 m sous le premier. Le capteur du haut est à 12,0 m sous la surface de la mer (ρ = 1 030 kg/m³) ; tout est immobile. De combien la pression mesurée par le capteur du bas dépasse-t-elle celle du capteur du haut ? (g = 9,81 m/s² ; p_atm = 101,3 kPa)<br><b>A.</b> 14,7 kPa<br><b>B.</b> 121 kPa<br><b>C.</b> 136 kPa<br><b>D.</b> 237 kPa",
   sol:"<b>A.</b> Dans un liquide au repos, entre deux points séparés d’une hauteur Δh : Δp = ρ·g·Δh = 1 030 × 9,81 × 1,45 ≈ 14 650 Pa ≈ <b>14,7 kPa</b>. La profondeur des capteurs ne compte pas : l’eau étant incompressible, ρ est la même à 12 m qu’en surface, et l’écart ne dépend que de Δh. Le piège <b>B</b> utilise la profondeur du capteur du haut (12,0 m) au lieu de l’écart vertical ; <b>C</b> donne la pression relative (au-dessus de la pression atmosphérique) au capteur du bas, ρg × 13,45 m, et non la DIFFÉRENCE demandée ; <b>D</b> donne sa pression absolue (101,3 + 135,9 kPa).",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var sy=H*.16,x=W*.56,y1=H*.47,y2=H*.76,yl=H*.88,sw=Math.sin(t*.8)*3;
var gr=ctx.createLinearGradient(0,sy,0,H);gr.addColorStop(0,'rgba(55,138,221,.14)');gr.addColorStop(1,'rgba(24,95,165,.36)');ctx.fillStyle=gr;ctx.fillRect(0,sy,W,H-sy);
ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();for(var i=0;i<=W;i+=6){var y=sy+3*Math.sin(i*.05+t*2);i?ctx.lineTo(i,y):ctx.moveTo(i,y);}ctx.stroke();
var bo=sy+2*Math.sin(t*2),bw=Math.max(16,W*.045),bh=H*.032;ctx.fillStyle='#e8553a';ctx.strokeStyle='#9c2f1c';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,bo,bw,bh,0,0,7);ctx.fill();ctx.stroke();
LN(x,bo-bh,x,bo-bh-H*.06,'#5d6670',2);DOT(x,bo-bh-H*.065,3.5,'#f2c94c');TB('bouée',x+bw+6,bo-bh-2,GREY,fs-1,'left');
function cx(y){return x+sw*(y-bo)/(yl-bo);}
LN(x,bo+bh,cx(yl),yl,INK,1.4);
function cap(yc,lab){var cw=Math.max(8,W*.017),ch=H*.065,xc=cx(yc),g2=ctx.createLinearGradient(xc-cw,0,xc+cw,0);g2.addColorStop(0,'#c46a1c');g2.addColorStop(.45,'#f6b26b');g2.addColorStop(1,'#a8551a');
 ctx.fillStyle=g2;ctx.strokeStyle='#7a3d10';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(xc-cw,yc-ch/2,2*cw,ch,4);ctx.fill();ctx.stroke();DOT(xc,yc,2.4,'#fff');TB(lab,xc+cw+6,yc-6,INK,fs,'left');}
cap(y1,'capteur du haut');cap(y2,'capteur du bas');
ctx.fillStyle='#5d6670';ctx.beginPath();ctx.roundRect(cx(yl)-W*.03,yl,W*.06,H*.05,4);ctx.fill();TB('lest',cx(yl)+W*.04,yl+H*.035,GREY,fs-1,'left');
var lx=W*.16;LN(lx,sy,lx,sy+(y1-sy)*.42,DGREEN,1.4);LN(lx,sy+(y1-sy)*.56,lx,y1,DGREEN,1.4);TB('≈',lx,sy+(y1-sy)*.49+5,DGREEN,fs+3);TB('12,0 m',lx+7,sy+(y1-sy)*.28,DGREEN,fs,'left');
LN(lx-6,y1,x-W*.04,y1,AX,1,[4,4]);
LN(x+W*.04,y1,W*.88,y1,AX,1,[4,4]);LN(x+W*.04,y2,W*.88,y2,AX,1,[4,4]);LN(W*.86,y1,W*.86,y2,VIOLET,1.6);TB('1,45 m',W*.86-6,(y1+y2)/2+4,VIOLET,fs,'right');
if(q>0){ctx.globalAlpha=q;tag('Δp = ρ·g·Δh ≈ 14,7 kPa',W*.36,sy+(y1-sy)*.62,DRED,fs);ctx.globalAlpha=1;}}},
  {t:"Galet suspendu dans un bocal posé sur une balance (examen)",
   s:3,
   st:"Un bocal d’eau posé sur une balance de cuisine fait afficher 850 g. Tu suspends à un dynamomètre un galet de granit de 594 g et de 220 cm³, puis tu le fais descendre jusqu’à ce qu’il soit ENTIÈREMENT sous l’eau, sans toucher ni le fond ni les parois. Une fois tout immobile, la balance et le dynamomètre indiquent : (g = 9,81 m/s² ; ρ_eau = 1,00 g/cm³)<br><b>A.</b> balance 850 g ; dynamomètre 3,67 N<br><b>B.</b> balance 1 070 g ; dynamomètre 5,83 N<br><b>C.</b> balance 1 224 g ; dynamomètre 2,16 N<br><b>D.</b> balance 1 070 g ; dynamomètre 3,67 N",
   sol:"<b>D.</b> Le galet déplace 220 cm³ d’eau, soit 220 g : la poussée d’Archimède vaut Π = 0,220 × 9,81 ≈ 2,16 N, vers le haut. Dynamomètre : T = P − Π = 0,594 × 9,81 − 2,16 ≈ <b>3,67 N</b>. Balance : par action-réaction, si l’eau pousse le galet vers le haut avec 2,16 N, le galet pousse l’eau vers le bas avec 2,16 N, et cette force se transmet au fond du bocal : la balance affiche l’équivalent de 850 + 220 = <b>1 070 g</b>. Contrôle : balance et dynamomètre portent ensemble tout le poids, 1,070 × 9,81 + 3,67 ≈ 14,17 N = 1,444 kg × 9,81 ✓. Le piège <b>A</b> croit qu’un objet tenu par un fil n’agit pas sur la balance ; <b>C</b> échange les rôles : c’est le dynamomètre qui porte le poids apparent (594 − 220 = 374 g, soit 3,67 N), la balance ne reçoit que la réaction de la poussée (220 g) ; <b>B</b> oublie la poussée dans la lecture du dynamomètre (le poids entier, 5,83 N) tout en la comptant sur la balance.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var bl=W*.12,br=W*.5,bt=H*.83,jl=W*.15,jr=W*.47,jt=H*.4,wl=H*.47;
ctx.fillStyle='#dfe3e8';ctx.strokeStyle='#8a939c';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(bl,bt,br-bl,H*.1,6);ctx.fill();ctx.stroke();
ctx.fillStyle='#24313d';ctx.beginPath();ctx.roundRect((bl+br)/2-W*.09,bt+H*.025,W*.18,H*.055,4);ctx.fill();
TB(q>.5?'1 070 g':'? g',(bl+br)/2,bt+H*.065,'#8ff0b5',fs+1);
ctx.fillStyle='rgba(55,138,221,.22)';ctx.fillRect(jl+2,wl,jr-jl-4,bt-wl-2);ctx.strokeStyle='rgba(61,61,58,.85)';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(jl,jt);ctx.lineTo(jl,bt);ctx.lineTo(jr,bt);ctx.lineTo(jr,jt);ctx.stroke();
ctx.strokeStyle=BLUE;ctx.lineWidth=1.6;ctx.beginPath();for(var x=jl+2;x<=jr-2;x+=5){var y=wl+1.4*Math.sin(x*.09+t*2.4);x>jl+2?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
var px=W*.82;LN(px,H*.95,px,H*.06,INK,4);LN(W*.68,H*.95,W*.94,H*.95,INK,4);LN(px,H*.06,W*.31,H*.06,INK,4);
var dx=W*.31,dy=H*.08,dh=H*.18;ctx.fillStyle='#f3f5f7';ctx.strokeStyle='#6d7680';ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(dx-11,dy,22,dh,5);ctx.fill();ctx.stroke();
ctx.strokeStyle=GREY;ctx.lineWidth=1;for(var i=0;i<5;i++)LN(dx-9,dy+8+i*dh/6,dx-4,dy+8+i*dh/6,GREY,1);
TB(q>.5?'3,67 N':'? N',dx+16,dy+dh*.55,q>.5?DGREEN:GREY,fs+1,'left');TB('dynamomètre',dx+16,dy+dh*.55+fs+4,GREY,fs-1,'left');
var sy=H*.64+1.5*Math.sin(t*1.6);LN(dx,dy+dh,dx,sy-H*.045,INK,1.3);
ctx.save();ctx.translate(dx,sy);var gr=ctx.createRadialGradient(-6,-6,2,0,0,W*.06);gr.addColorStop(0,'#c9c4bd');gr.addColorStop(1,'#6f6a63');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(0,0,W*.055,H*.05,.2,0,7);ctx.fill();ctx.restore();
TB('594 g · 220 cm³',(jl+jr)/2,bt-H*.03,INK,fs-1);
if(q>0){ctx.globalAlpha=q;A(dx-W*.07,sy+8,0,-H*.09,BLUE,'',2.4);TB('Π',dx-W*.07-6,sy-H*.06,BLUE_D,fs+1,'right');A(dx+W*.075,sy-H*.07,0,H*.12,RED,'',2.2);TB('Π (réaction)',dx+W*.075+4,sy+H*.08,DRED,fs-1,'left');ctx.globalAlpha=1;}}},
  {t:"Asperseur en haut d’un coteau : la pression de la pompe (examen)",
   s:2,
   st:"Sur un coteau de vignes, une pompe placée en bas alimente un asperseur situé 17,5 m plus haut, par un tuyau de diamètre constant où l’eau circule à 1,1 m/s. L’asperseur ne fonctionne bien qu’avec une pression relative (au-dessus de la pression atmosphérique) d’au moins 1,2 bar à son entrée. En négligeant les pertes de charge, quelle pression relative minimale la pompe doit-elle fournir à sa sortie ? (ρ = 1 000 kg/m³, g = 9,81 m/s², p_atm = 1,013 bar)<br><b>A.</b> 1,72 bar<br><b>B.</b> 3,93 bar<br><b>C.</b> 2,92 bar<br><b>D.</b> 1,20 bar",
   sol:"<b>C.</b> Diamètre constant ⇒ (continuité) même vitesse en bas et en haut : les termes ½ρv² s’annulent dans Bernoulli, et la vitesse de 1,1 m/s ne sert à rien. Il reste p_pompe = p_asperseur + ρ·g·h = 120 000 + 1 000 × 9,81 × 17,5 = 120 000 + 171 675 ≈ 291 700 Pa = <b>2,92 bar</b>. Le piège <b>A</b> ne donne que ρgh, ce qui amène tout juste l’eau à l’asperseur, avec une pression relative nulle ; <b>B</b> ajoute la pression atmosphérique (1,013 bar) : c’est la pression ABSOLUE, pas la relative demandée ; <b>D</b> croit qu’à section constante la pression est la même partout, en oubliant la hauteur.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;
var gy=H*.8,xs0=W*.2,xs1=W*.7,yt=H*.3,px=W*.1,py=gy-H*.04,sx=W*.77,sh=yt-H*.09,off=H*.04;
ctx.fillStyle='#eef4f8';ctx.fillRect(0,0,W,H);
ctx.fillStyle='#b7c98a';ctx.strokeStyle='#7f9455';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(xs0,gy);ctx.lineTo(xs1,yt);ctx.lineTo(W,yt);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();ctx.stroke();
for(var i=1;i<8;i++){var u=i/8,x=xs0+(xs1-xs0)*u,y=gy+(yt-gy)*u;LN(x,y,x,y-H*.05,'#6b4a32',2);ctx.fillStyle='#4f8a3c';ctx.beginPath();ctx.ellipse(x,y-H*.055,Math.max(5,W*.016),H*.02,0,0,7);ctx.fill();DOT(x+4,y-H*.038,2.2,'#6a3d7a');}
ctx.fillStyle='#4a6a8a';ctx.beginPath();ctx.roundRect(px-W*.055,py-H*.04,W*.11,H*.08,5);ctx.fill();TB('pompe',px,py+4,'#fff',fs-1);
ctx.strokeStyle=BLUE;ctx.lineWidth=4;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(px+W*.055,py);ctx.lineTo(xs0,gy-off);ctx.lineTo(xs1,yt-off);ctx.lineTo(sx,yt-off);ctx.lineTo(sx,sh);ctx.stroke();
for(var i=0;i<7;i++){var f=(t*.22+i/7)%1,x,y;if(f<.85){var u=f/.85;x=xs0+(xs1-xs0)*u;y=gy-off+(yt-gy)*u;}else{x=xs1+(sx-xs1)*(f-.85)/.15;y=yt-off;}DOT(x,y,2,'#fff');}
ctx.fillStyle='#5d6670';ctx.beginPath();ctx.roundRect(sx-6,sh-9,12,10,2);ctx.fill();var dir=Math.cos(t*2.4)>0?1:-1;
for(var j=0;j<10;j++){var u=(t*.9+j/10)%1,xx=sx+dir*u*W*.15,yy=sh-9-u*H*.1+u*u*H*.16;DOT(xx,yy,1.9,'rgba(55,138,221,.85)');}
TB('asperseur : il lui faut ≥ 1,2 bar',sx-W*.02,H*.08,DGREEN,fs);TB('v = 1,1 m/s',W*.47,(gy+yt)/2+H*.09,BLUE_D,fs-1,'left');
var hx=W*.95;LN(px+W*.06,py,hx,py,AX,1,[3,3]);LN(sx+8,sh,hx,sh,AX,1,[3,3]);LN(hx,py,hx,sh,VIOLET,1.4);TB('17,5 m',hx-5,(py+sh)/2,VIOLET,fs,'right');
tag(q>.5?'pompe : 2,92 bar':'pompe : ? bar',px+W*.08,py-H*.13,q>.5?DGREEN:GREY,fs);}},
  {t:"Lâché sous l’eau : remontera-t-il ? (examen)",
   s:1,
   st:"Tu maintiens un objet plein ENTIÈREMENT sous l’eau d’une piscine, puis tu le lâches sans vitesse. Quelle condition garantit qu’il remonte et finit par flotter à la surface ?<br><b>A.</b> Sa masse est inférieure à celle de toute l’eau de la piscine.<br><b>B.</b> Une fois lâché, la poussée qu’il subit compense exactement son poids.<br><b>C.</b> Sa masse volumique moyenne est inférieure à celle de l’eau.<br><b>D.</b> Il est lâché près de la surface : plus profond, la pression de l’eau l’empêcherait de remonter.",
   sol:"<b>C.</b> Entièrement immergé, l’objet de volume V subit une poussée Π = ρ_eau·V·g vers le haut et son poids P = ρ_objet·V·g vers le bas. Il monte si Π &gt; P, c’est-à-dire si <b>ρ_objet &lt; ρ_eau</b>. En arrivant à la surface, il émerge en partie jusqu’à ce que la poussée, qui ne porte plus que sur la partie immergée, égale son poids : c’est la flottaison. Le piège <b>A</b> compare à toute l’eau de la piscine, alors que seule compte l’eau DÉPLACÉE ; <b>B</b> décrit un objet en équilibre au sein du liquide : avec P = Π dès le départ, il resterait en suspension là où on le lâche ; <b>D</b> croit que la profondeur change la poussée : la pression augmente bien avec la profondeur, mais la DIFFÉRENCE de pression entre le dessous et le dessus de l’objet, donc la poussée, reste la même.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var sy=H*.2,by=H*.92,x=W*.5,rr=Math.min(W,H)*.075,k=(typeof solT==='function')?solT(this):-1;
ctx.fillStyle='rgba(55,138,221,.2)';ctx.fillRect(W*.08,sy,W*.84,by-sy);ctx.fillStyle='#cfe3f3';ctx.fillRect(W*.08,by,W*.84,H*.03);
LN(W*.08,H*.1,W*.08,by+H*.03,INK,2.4);LN(W*.92,H*.1,W*.92,by+H*.03,INK,2.4);
ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();for(var i=W*.08;i<=W*.92;i+=6){var y=sy+2.5*Math.sin(i*.05+t*2);i>W*.08?ctx.lineTo(i,y):ctx.moveTo(i,y);}ctx.stroke();
var y0=H*.72,yf=sy+rr*.2,y=y0;if(k>0){var f=Math.min(1,k/2.2);y=y0+(yf-y0)*(1-Math.pow(1-f,2));if(f>=1)y=yf+2*Math.sin(k*2.5);}
if(k<0){ctx.strokeStyle='#e0a982';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(W*.22,H*.08);ctx.quadraticCurveTo(W*.3,H*.45,x-rr*.9,y0-rr*.3);ctx.stroke();ctx.lineCap='butt';}
var gr=ctx.createRadialGradient(x-rr*.35,y-rr*.35,rr*.15,x,y,rr);gr.addColorStop(0,'#ffe7b8');gr.addColorStop(1,'#d18f3b');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,rr,0,7);ctx.fill();ctx.strokeStyle='#a86d26';ctx.lineWidth=1.5;ctx.stroke();
if(k<0)TB('lâché sans vitesse',x+rr+8,y0+4,GREY,fs,'left');
if(k>=0){var up=k<2.2?H*.16:H*.09;A(x+rr+10,y,0,-up,BLUE,'',2.6);TB('Π',x+rr+16,y-up*.7,BLUE_D,fs+1,'left');A(x-rr-10,y,0,H*.09,RED,'',2.6);TB('P',x-rr-16,y+H*.08,DRED,fs+1,'right');
 tag(k<2.2?'immergé : Π > P si ρ_objet < ρ_eau':'à la surface : Π = P (flottaison)',W*.5,H*.07,DGREEN,fs);}}},
  {t:"Tempête : pourquoi le toit plat se soulève (examen)",
   s:1,
   st:"Pendant une tempête, un vent violent souffle horizontalement au-dessus du toit plat d’un garage aux fenêtres fermées ; à l’intérieur, l’air est immobile. Le toit, mal fixé, se soulève. Quelle explication est correcte ?<br><b>A.</b> Le vent frotte sur le toit et l’entraîne vers le haut.<br><b>B.</b> Au-dessus du toit, l’air rapide est à une pression plus basse que l’air immobile de l’intérieur.<br><b>C.</b> L’air chaud de l’intérieur, plus léger, monte et soulève le toit.<br><b>D.</b> Le vent rapide appuie plus fort sur le dessus du toit, ce qui comprime l’air intérieur, qui repousse alors le toit vers le haut.",
   sol:"<b>B.</b> Attention : Bernoulli ne relie que des points d’une MÊME ligne de courant ; on ne l’écrit donc pas « entre » l’air du dehors et l’air du dedans. On l’écrit le long d’une ligne de courant du vent, à hauteur presque constante : loin devant le garage, l’air arrive à la vitesse v₀ sous la pression atmosphérique p_atm ; pour passer par-dessus le garage, les lignes de courant se resserrent et l’air accélère (v &gt; v₀), donc sa pression baisse : p_dessus = p_atm − ½ρ(v² − v₀²) &lt; p_atm. Dans le garage fermé, l’air est immobile : il reste à la pression atmosphérique p_atm (simple hydrostatique ; sur la hauteur d’un garage, ρ_air·g·h ne vaut que quelques dizaines de Pa). Le toit a donc p_atm en dessous et moins que p_atm au-dessus : cette différence, multipliée par sa grande surface, donne une force vers le HAUT. Ordre de grandeur : en tempête (v₀ = 30 m/s, ρ_air = 1,2 kg/m³), la dépression au-dessus du toit est de l’ordre de ½ρ_air·v₀² = ½ × 1,2 × 30² ≈ 540 Pa, soit environ 540 N par m² de toit. C’est aussi ce qui fait gonfler vers le haut la bâche d’une remorque sur l’autoroute. Le piège <b>A</b> confond avec le frottement (traînée) : un vent horizontal frotte horizontalement, il ne soulève rien ; <b>C</b> invoque la convection : dans un garage fermé, l’air chaud n’exerce sur le toit que sa pression, la même qu’avant la tempête, ce qui n’explique pas pourquoi le toit part justement quand le vent souffle ; <b>D</b> inverse le lien entre vitesse et pression : l’air rapide est en DÉPRESSION, et un toit poussé plus fort par-dessus serait plaqué, pas soulevé.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var gy=H*.9,l=W*.22,r=W*.78,ry=H*.52-(q*6);
ctx.fillStyle='#e8eef3';ctx.fillRect(0,0,W,gy);ctx.fillStyle='#b9c7a4';ctx.fillRect(0,gy,W,H-gy);
ctx.fillStyle='#f1e6d6';ctx.strokeStyle='#9c8c74';ctx.lineWidth=1.8;ctx.fillRect(l,H*.52,r-l,gy-H*.52);ctx.strokeRect(l,H*.52,r-l,gy-H*.52);
ctx.fillStyle='#c9d2db';ctx.fillRect(l+W*.06,H*.62,W*.24,gy-H*.62);LN(l+W*.06,H*.62,l+W*.3,H*.62,'#8a939c',1.5);
ctx.fillStyle='#bcd6ee';ctx.fillRect(r-W*.16,H*.62,W*.1,H*.1);
var gr=ctx.createLinearGradient(0,ry-8,0,ry+4);gr.addColorStop(0,'#8d7a66');gr.addColorStop(1,'#5f5040');ctx.fillStyle=gr;ctx.fillRect(l-W*.03,ry-9,r-l+W*.06,10);
if(W<520){TB('air immobile',W*.65,H*.79,GREY,fs);TB('p = p_atm',W*.65,H*.79+fs+3,GREY,fs);}else TB('air immobile : p_atm',r-W*.11,H*.8,GREY,fs);
ctx.lineWidth=1.8;for(var i=0;i<4;i++){var yy=H*.1+i*H*.085;ctx.strokeStyle='rgba(24,95,165,'+(.85-i*.15)+')';ctx.setLineDash([16,10]);ctx.lineDashOffset=-t*90*(1.6-i*.2);
 ctx.beginPath();ctx.moveTo(0,yy+18);ctx.bezierCurveTo(l-W*.05,yy+18,l,yy+i*2-2,(l+r)/2,yy+i*2-2);ctx.bezierCurveTo(r,yy+i*2-2,r+W*.05,yy+18,W,yy+18);ctx.stroke();}
ctx.setLineDash([]);ctx.lineDashOffset=0;TB('vent rapide',W*.06,H*.08,BLUE_D,fs+1,'left');
if(q>0){ctx.globalAlpha=q;for(var j=0;j<4;j++){var x=l+W*.08+j*(r-l-W*.16)/3;A(x,H*.6,0,-H*.07,DGREEN,'',2.4);A(x+W*.025,ry-H*.07,0,H*.035,RED,'',2);}
 tag('dessus : p plus basse ⇒ force nette vers le haut',W*.5,H*.46-H*.11,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Boule de pin retenue au fond d’un aquarium (examen)",
   s:2,
   st:"Une boule de pin pleine est attachée par une ficelle au fond d’un aquarium rempli d’eau ; elle est entièrement immergée et immobile, la ficelle est verticale. Un capteur de force placé sur la ficelle indique une tension égale à 1,5 fois le poids de la boule. Quelle est la densité du pin (sa masse volumique rapportée à celle de l’eau) ?<br><b>A.</b> 0,67<br><b>B.</b> 2,5<br><b>C.</b> 0,60<br><b>D.</b> 0,40",
   sol:"<b>D.</b> Forces sur la boule (volume V, masse volumique ρ) : la poussée Π = ρ_eau·V·g vers le haut, le poids P = ρ·V·g et la tension T = 1,5 P, toutes deux vers le bas. Équilibre : Π = P + T = 2,5 P ⇒ ρ_eau·V·g = 2,5 ρ·V·g ⇒ ρ/ρ_eau = 1/2,5 = <b>0,40</b>. Contrôle : il faut bien une densité inférieure à 1 pour que la ficelle soit tendue ✓. Le piège <b>A</b> écrit T = Π, en oubliant le poids dans le bilan (1/1,5) ; <b>B</b> donne le rapport inverse ρ_eau/ρ ; <b>C</b> donne la fraction du volume qui ÉMERGERAIT si on coupait la ficelle (1 − 0,40).",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var l=W*.18,r=W*.82,top=H*.1,by=H*.88,wy=H*.18,rr=Math.min(W,H)*.1,bx=W*.5+2*Math.sin(t*1.2),byy=H*.42+1.5*Math.sin(t*1.7);
ctx.fillStyle='rgba(55,138,221,.2)';ctx.fillRect(l,wy,r-l,by-wy);ctx.fillStyle='#d8c9a8';ctx.fillRect(l,by-H*.05,r-l,H*.05);
for(var i=0;i<26;i++){DOT(l+8+((i*37)%((r-l)-16)),by-H*.04+((i*13)%10),2.4,'#b9a57f');}
ctx.strokeStyle='rgba(61,61,58,.8)';ctx.lineWidth=2.4;ctx.strokeRect(l,top,r-l,by-top);
ctx.strokeStyle=BLUE;ctx.lineWidth=1.6;ctx.beginPath();for(var x=l+2;x<=r-2;x+=5){var y=wy+1.5*Math.sin(x*.07+t*2);x>l+2?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
ctx.fillStyle='#5d6670';ctx.fillRect(W*.5-12,by-H*.07,24,H*.03);LN(W*.5,by-H*.07,bx,byy+rr,INK,1.4);
var sy=(by-H*.07+byy+rr)/2;ctx.fillStyle='#fff';ctx.strokeStyle=VIOLET;ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(W*.5-9,sy-7,18,14,3);ctx.fill();ctx.stroke();TB('T = 1,5 P',W*.5+16,sy+4,VIOLET,fs,'left');
var gr=ctx.createRadialGradient(bx-rr*.35,byy-rr*.35,rr*.1,bx,byy,rr);gr.addColorStop(0,'#f7e2bd');gr.addColorStop(1,'#c4975a');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(bx,byy,rr,0,7);ctx.fill();ctx.strokeStyle='#9a7140';ctx.lineWidth=1.5;ctx.stroke();
ctx.strokeStyle='rgba(154,113,64,.45)';ctx.lineWidth=1;for(var j=1;j<4;j++){ctx.beginPath();ctx.ellipse(bx,byy,rr*j/4.2,rr*.95,0,0,7);ctx.stroke();}
TB('pin',bx,byy-rr-6,ORANGE,fs);
if(q>0){ctx.globalAlpha=q;var u=H*.07;A(bx-rr-12,byy,0,-2.5*u,BLUE,'',2.6);TB('Π = 2,5 P',bx-rr-18,byy-2*u,BLUE_D,fs,'right');A(bx+rr+12,byy,0,u,RED,'',2.6);TB('P',bx+rr+18,byy+u,DRED,fs+1,'left');A(bx-8,byy+rr+4,0,1.5*u,GREEN,'',2.6);TB('T = 1,5 P',bx-14,byy+rr+1.3*u,DGREEN,fs,'right');
 tag('ρ/ρ_eau = 1/2,5 = 0,40',W*.5,H*.06,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Flotteur d’un filet de pêche : la tension de la corde (examen)",
   s:2,
   st:"En mer (ρ = 1 025 kg/m³), un flotteur cylindrique de 8,0 L et de 1,2 kg soutient le bord d’un filet de pêche : la corde qui le relie au filet le tire verticalement vers le bas. Le flotteur est immobile, avec 70 % de son volume sous l’eau. Quelle est la tension de la corde ? (g = 9,81 m/s²)<br><b>A.</b> 68,1 N<br><b>B.</b> 44,5 N<br><b>C.</b> 12,4 N<br><b>D.</b> 56,3 N",
   sol:"<b>B.</b> Le volume immergé vaut 0,70 × 8,0 L = 5,6 L = 5,6·10⁻³ m³ : la poussée vaut Π = 1 025 × 5,6·10⁻³ × 9,81 ≈ 56,3 N. Le poids vaut P = 1,2 × 9,81 ≈ 11,8 N. Le flotteur est tiré vers le bas par son poids ET par la corde : Π = P + T ⇒ T = 56,3 − 11,8 ≈ <b>44,5 N</b>. Le piège <b>A</b> ajoute le poids au lieu de le retrancher, comme si la corde devait aussi porter le flotteur ; <b>C</b> calcule la poussée avec la partie émergée (30 %) au lieu de la partie immergée ; <b>D</b> oublie le poids du flotteur : la corde ne reprend pas toute la poussée.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var sy=H*.3,cw=Math.min(W*.16,H*.2),ch=cw*1.3,cx=W*.4,ct=sy-ch*.3+1.2*Math.sin(t*1.6),ey=cw*.16,fy=H*.66,nl=W*.08,nr=W*.88,nb=H*.98;
ctx.fillStyle='#eef4f8';ctx.fillRect(0,0,W,sy);var gr=ctx.createLinearGradient(0,sy,0,H);gr.addColorStop(0,'rgba(55,138,221,.18)');gr.addColorStop(1,'rgba(24,95,165,.36)');ctx.fillStyle=gr;ctx.fillRect(0,sy,W,H-sy);
ctx.strokeStyle='rgba(61,61,58,.45)';ctx.lineWidth=1;for(var i=0;i<=12;i++){var xx=nl+(nr-nl)*i/12;ctx.beginPath();ctx.moveTo(xx,fy);ctx.lineTo(xx+2*Math.sin(t*1.3+i),nb);ctx.stroke();}
for(var j=1;j<=4;j++){var yy=fy+(nb-fy)*j/4.2,f=(yy-fy)/(nb-fy);ctx.beginPath();ctx.moveTo(nl,yy);for(var i=1;i<=12;i++)ctx.lineTo(nl+(nr-nl)*i/12+2*Math.sin(t*1.3+i)*f,yy);ctx.stroke();}
LN(nl,fy,nr,fy,'#8a6d3b',2.6);TB('filet',nr-4,fy-6,GREY,fs-1,'right');
LN(cx,ct+ch,cx,fy,INK,1.6);
var g2=ctx.createLinearGradient(cx-cw/2,0,cx+cw/2,0);g2.addColorStop(0,'#d8572f');g2.addColorStop(.4,'#f6a15f');g2.addColorStop(1,'#b8431f');ctx.fillStyle=g2;ctx.strokeStyle='#8c3418';ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(cx-cw/2,ct);ctx.lineTo(cx-cw/2,ct+ch);ctx.ellipse(cx,ct+ch,cw/2,ey,0,Math.PI,0,true);ctx.lineTo(cx+cw/2,ct);ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#f6b27f';ctx.beginPath();ctx.ellipse(cx,ct,cw/2,ey,0,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle='rgba(55,138,221,.25)';ctx.beginPath();ctx.moveTo(cx-cw/2,sy);ctx.lineTo(cx-cw/2,ct+ch);ctx.ellipse(cx,ct+ch,cw/2,ey,0,Math.PI,0,true);ctx.lineTo(cx+cw/2,sy);ctx.closePath();ctx.fill();
ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();for(var x=0;x<=W;x+=6){var y=sy+2.5*Math.sin(x*.05+t*2);x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
LN(cx+cw/2+10,sy,cx+cw/2+10,ct+ch,VIOLET,1.4);TB('70 %',cx+cw/2+15,sy+ch*.4,VIOLET,fs,'left');TB('8,0 L · 1,2 kg',cx+cw/2+6,ct-ey-6,INK,fs,'left');
if(q>0){ctx.globalAlpha=q;var u=H*.05;A(cx-cw*.22,ct+ch*.85,0,-2.4*u,BLUE,'',2.6);tag('Π',cx-cw/2-12,ct+ch*.85-1.5*u,BLUE_D,fs+1);
 A(cx+cw*.22,ct+ch*.3,0,.5*u,RED,'',2.6);tag('P',cx+cw*.22+11,ct+ch*.3+.6*u,DRED,fs+1);A(cx-6,ct+ch+ey+4,0,1.9*u,GREEN,'',2.6);TB('T',cx-12,ct+ch+ey+1.6*u,DGREEN,fs+1,'right');
 tag('T = Π − P ≈ 44,5 N',W*.5,H*.08,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"La trompe à eau du labo de chimie (examen)",
   s:2,
   st:"Au laboratoire, une trompe à eau sert à faire le vide dans un flacon. Elle est vissée sous le robinet : l’eau la traverse de haut en bas et passe par un étranglement ; à hauteur de cet étranglement, un petit tube latéral la relie à un flacon fermé posé à côté de l’évier. Quand l’eau coule fort, qu’observe-t-on dans le flacon, et pourquoi ?<br><b>A.</b> Le flacon se remplit d’eau : l’eau rapide est poussée dans le tube latéral par son élan.<br><b>B.</b> Rien ne change : la pression de l’eau ne dépend que de la hauteur, pas de sa vitesse.<br><b>C.</b> L’air du flacon est comprimé : l’eau, serrée dans l’étranglement, y est à plus haute pression.<br><b>D.</b> L’air du flacon est aspiré : dans l’étranglement, l’eau va plus vite et sa pression descend sous celle de l’air du flacon.",
   sol:"<b>D.</b> Continuité : S·v = constante, donc l’eau accélère dans l’étranglement (S petit ⇒ v grand). Bernoulli : p + ½ρv² + ρgz = constante ; entre l’entrée de la trompe et l’étranglement, quelques centimètres plus bas, le terme ρgz change très peu, alors que ½ρv² augmente fortement : la pression chute. Si le débit est assez fort, elle descend sous la pression de l’air du flacon, et cet air est aspiré puis entraîné par l’eau (effet Venturi). Le piège <b>A</b> imagine que l’eau rapide « pousse » dans le tube latéral : c’est l’inverse, la zone rapide est en dépression ; <b>B</b> applique l’hydrostatique (p = p₀ + ρgh) à un fluide en mouvement, où le terme ½ρv² compte ; <b>C</b> croit que l’eau se comprime dans l’étranglement : un liquide est quasi incompressible, et sa pression y est plus BASSE.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12,k=(typeof solT==='function')?solT(this):-1;
var x=W*.32,y0=H*.13,y1=H*.68,ya=H*.36,yb=H*.46,yc=(ya+yb)/2,w0=Math.max(9,W*.028),w1=Math.max(3.5,W*.01),ax=W*.66,fy=H*.56,gy=H*.93,tr=H*.07;
function hw(y){if(y<ya-tr||y>yb+tr)return w0;if(y>=ya&&y<=yb)return w1;var u=y<ya?(ya-y)/tr:(y-yb)/tr;return w1+(w0-w1)*u;}
ctx.fillStyle='#f1f3f5';ctx.fillRect(0,0,W*.05,gy);LN(W*.05,0,W*.05,gy,'#a7b0b9',2);
var gt=ctx.createLinearGradient(0,H*.05,0,y0);gt.addColorStop(0,'#d5dbe1');gt.addColorStop(1,'#7d8691');ctx.fillStyle=gt;ctx.beginPath();ctx.roundRect(W*.05,H*.05,x+w0+4-W*.05,y0-H*.05,5);ctx.fill();
ctx.fillStyle='#4a6a8a';ctx.beginPath();ctx.roundRect(W*.13,H*.01,W*.05,H*.04,3);ctx.fill();TB('robinet',W*.19,H*.045,GREY,fs-1,'left');
floor(W*.05,W*.98,gy);
ctx.fillStyle='rgba(55,138,221,.4)';ctx.fillRect(x-w0*.55,y1,w0*1.1,gy-H*.03-y1);
ctx.fillStyle='rgba(223,227,232,.75)';ctx.strokeStyle='#8a939c';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-W*.13,gy-H*.11);ctx.lineTo(x-W*.11,gy);ctx.lineTo(x+W*.11,gy);ctx.lineTo(x+W*.13,gy-H*.11);ctx.fill();ctx.stroke();
for(var i=0;i<4;i++){var f=(t*2+i/4)%1;DOT(x+(i-1.5)*W*.03*f,gy-H*.03-H*.03*Math.sin(f*Math.PI),2,'rgba(55,138,221,.8)');}
ctx.fillStyle='rgba(55,138,221,.32)';ctx.beginPath();for(var y=y0;y<=y1;y+=3)ctx.lineTo(x-hw(y),y);for(var y=y1;y>=y0;y-=3)ctx.lineTo(x+hw(y),y);ctx.closePath();ctx.fill();
[-1,1].forEach(function(s){ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();var on=false;for(var y=y0;y<=y1;y+=2){if(s>0&&Math.abs(y-yc)<5){if(on)ctx.stroke();ctx.beginPath();on=false;continue;}var xx=x+s*hw(y);on?ctx.lineTo(xx,y):ctx.moveTo(xx,y);on=true;}ctx.stroke();});
var S=this._fl||(this._fl=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9]);for(var i=0;i<S.length;i++){var yy=y0+S[i]*(y1-y0),w=hw(yy);S[i]+=.0022*(w0/w);if(S[i]>1)S[i]-=1;DOT(x+((i%3)-1)*w*.45,yy,2.6,w<w0*.7?RED:BLUE_D);}
ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x+w1-1,yc);ctx.lineTo(ax,yc);ctx.lineTo(ax,fy);ctx.stroke();ctx.strokeStyle='#eef3f8';ctx.lineWidth=5;ctx.stroke();
ctx.fillStyle='rgba(230,236,242,.85)';ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(ax-W*.022,fy+H*.03);ctx.lineTo(ax-W*.022,fy+H*.1);ctx.lineTo(ax-W*.11,gy);ctx.lineTo(ax+W*.11,gy);ctx.lineTo(ax+W*.022,fy+H*.1);ctx.lineTo(ax+W*.022,fy+H*.03);ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#7d6a58';ctx.fillRect(ax-W*.028,fy,W*.056,H*.035);
TB('flacon fermé',ax+W*.12,gy-H*.04,GREY,fs,'left');TB('étranglement',x-w0-6,yc+4,GREY,fs-1,'right');TB('trompe à eau',x-w0-6,y0+H*.1,GREY,fs-1,'right');
if(k>=0){for(var i=0;i<5;i++){var f=(k*.45+i/5)%1,bx,by;if(f<.35){bx=ax;by=fy+H*.22-(fy+H*.22-yc)*f/.35;}else if(f<.65){bx=ax-(ax-x)*(f-.35)/.3;by=yc;}else{bx=x;by=yc+(y1-yc)*(f-.65)/.35;}
 var r=2.6+(i%2);ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.arc(bx,by,r,0,7);ctx.fill();ctx.strokeStyle=BLUE_D;ctx.lineWidth=1;ctx.stroke();}
 tag('v grand ⇒ p basse : l’air est aspiré',W*.66,H*.24,DGREEN,fs);}}},
  {t:"Mercure, eau, éthanol : ce que révèle la tension superficielle (examen)",
   s:1,
   st:"À 20 °C, on mesure les tensions superficielles suivantes : mercure 0,486 N/m, eau 0,0728 N/m, éthanol 0,0223 N/m. Quelle conclusion est correcte ?<br><b>A.</b> Les forces de cohésion entre particules sont les plus fortes dans le mercure et les plus faibles dans l’éthanol.<br><b>B.</b> Les forces de cohésion sont les plus fortes dans l’éthanol, puisque sa surface se laisse étirer le plus facilement.<br><b>C.</b> La tension superficielle reflète la masse volumique : ces valeurs indiquent seulement que le mercure est le plus dense.<br><b>D.</b> Le mercure est le liquide qui adhère le plus fortement aux parois : γ mesure l’attraction entre le liquide et son récipient.",
   sol:"<b>A.</b> La tension superficielle γ est l’énergie à fournir pour créer 1 m² de surface supplémentaire (ou la force par mètre de bord : J/m² = N/m). Créer de la surface, c’est amener des particules de l’intérieur vers la surface, où elles perdent une partie de leurs voisines : plus elles s’attirent (cohésion forte), plus cela coûte d’énergie, plus γ est grande. Classement : mercure (liaison métallique) &gt; eau (nombreuses liaisons hydrogène) &gt; éthanol. Le piège <b>B</b> inverse le lien : une surface facile à étirer trahit une cohésion FAIBLE ; <b>C</b> confond γ et masse volumique, deux grandeurs différentes ; <b>D</b> confond cohésion (attraction des particules du liquide entre elles) et adhésion (attraction liquide–paroi) : γ ne dépend pas du récipient, et le mercure, justement, ne mouille pas le verre.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var bx=W*.05,bw=W*.42,sy=H*.34,by=H*.9,rr=Math.min(W*.022,H*.035);
ctx.fillStyle='rgba(55,138,221,.16)';ctx.fillRect(bx,sy,bw,by-sy);LN(bx,sy,bx+bw,sy,BLUE,1.6);
for(var i=0;i<6;i++)for(var j=0;j<4;j++){DOT(bx+bw*(i+.5)/6+1.5*Math.sin(t*3+i*7+j),sy+rr*1.2+j*(by-sy)/4.2+1.5*Math.cos(t*2.6+i+j*5),rr,'#9cc3e8');}
var m1={x:bx+bw*2.5/6,y:sy+rr*1.2+2*(by-sy)/4.2},m2={x:bx+bw*4.5/6,y:sy+rr*1.2};
DOT(m1.x,m1.y,rr,BLUE);DOT(m2.x,m2.y,rr,RED);
[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){A(m1.x+d[0]*rr,m1.y+d[1]*rr,d[0]*rr*1.8,d[1]*rr*1.8,BLUE_D,'',1.8);});
[[1,0],[-1,0],[0,1]].forEach(function(d){A(m2.x+d[0]*rr,m2.y+d[1]*rr,d[0]*rr*1.8,d[1]*rr*1.8,DRED,'',1.8);});
TB('surface : tirée vers l’intérieur',bx+bw/2,sy-10,DRED,fs-1);
var gx=W*.56,gw=W*.36,v=[['mercure',.486,'#9aa4ae'],['eau',.0728,BLUE],['éthanol',.0223,ORANGE]];
TB('γ (N/m) à 20 °C',gx,H*.14,INK,fs,'left');
v.forEach(function(e,i){var y=H*.26+i*H*.2,w=gw*e[1]/.5;ctx.fillStyle=e[2];ctx.globalAlpha=.75;ctx.fillRect(gx,y,Math.max(w,3),H*.08);ctx.globalAlpha=1;
 TB(e[0]+' : '+String(e[1]).replace('.',','),gx,y-5,INK,fs,'left');});
if(q>0){ctx.globalAlpha=q;tag('cohésion la plus forte',gx+gw*.55,H*.36,DGREEN,fs-1);tag('la plus faible',gx+gw*.5,H*.76,DRED,fs-1);ctx.globalAlpha=1;}}},
  {t:"Mesurer γ avec un capillaire : l’incertitude relative (examen)",
   s:2,
   st:"Pour déterminer la tension superficielle γ d’une solution, tu mesures la hauteur h de sa montée dans un tube capillaire de rayon r et tu utilises la loi de Jurin, γ = ρ·g·r·h/(2 cos θ). L’incertitude relative vaut 4 % sur r et 3 % sur h ; ρ, g et θ sont supposés connus exactement. En estimant l’incertitude par la méthode du cas le plus défavorable (on majore : on ne compte sur aucune compensation entre les deux erreurs), l’incertitude relative sur γ vaut :<br><b>A.</b> 1 %<br><b>B.</b> 7 %<br><b>C.</b> 11 %<br><b>D.</b> 25 %",
   sol:"<b>B.</b> Pour un produit ou un quotient, les incertitudes relatives s’ADDITIONNENT, chacune multipliée par la valeur absolue de son exposant : γ ∝ r¹·h¹ ⇒ Δγ/γ = Δr/r + Δh/h = 4 % + 3 % = <b>7 %</b>. Le piège <b>A</b> soustrait (4 − 3) en pensant que les erreurs se compensent : on ignore dans quel sens chaque mesure se trompe, on se place donc dans le cas le plus défavorable ; <b>C</b> croit que r intervient au carré (confusion avec la section πr²) ; <b>D</b> additionne les CARRÉS des pourcentages (16 + 9) sans prendre la racine. (La somme quadratique √(4² + 3²) = 5 %, utilisée pour des erreurs indépendantes et aléatoires, est une autre règle : ce n’est pas celle que demande l’énoncé.)",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var wy=H*.7,by=H*.92,l=W*.2,r=W*.8,x=W*.42,w=6,top=H*.08,hh=(wy-H*.2)*(1-.03*Math.sin(t*1.5));
ctx.fillStyle='rgba(55,138,221,.18)';ctx.fillRect(l,wy,r-l,by-wy);LN(l,H*.55,l,by,INK,2.2);LN(l,by,r,by,INK,2.2);LN(r,H*.55,r,by,INK,2.2);LN(l,wy,r,wy,BLUE,1.6);
ctx.fillStyle='rgba(55,138,221,.5)';ctx.fillRect(x-w,wy-hh,2*w,by-H*.04-wy+hh);ctx.fillStyle='rgba(225,236,247,.5)';ctx.fillRect(x-w-2,top,2*w+4,wy-hh-top);
LN(x-w-1,top,x-w-1,by-H*.04,INK,1.6);LN(x+w+1,top,x+w+1,by-H*.04,INK,1.6);
ctx.strokeStyle=BLUE_D;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-w,wy-hh-4);ctx.quadraticCurveTo(x,wy-hh+4,x+w,wy-hh-4);ctx.stroke();
LN(x+w+16,wy,x+w+16,wy-hh,DGREEN,1.4);LN(x+w+11,wy,x+w+21,wy,DGREEN,1.4);LN(x+w+11,wy-hh,x+w+21,wy-hh,DGREEN,1.4);TB('h (± 3 %)',x+w+26,wy-hh/2,DGREEN,fs,'left');
LN(x,top+12,x+w,top+12,VIOLET,1.6);TB('r (± 4 %)',x-w-8,top+16,VIOLET,fs,'right');
if(q>0){ctx.globalAlpha=q;tag('Δγ/γ = Δr/r + Δh/h = 7 %',W<520?W*.7:W*.55,top+H*.14,DRED,fs);ctx.globalAlpha=1;}}},
  {t:"Robinet d’une cuve d’huile d’olive : Torricelli (examen)",
   s:2,
   st:"Deux grandes cuves ouvertes identiques sont remplies, l’une d’eau, l’autre d’huile d’olive (ρ = 910 kg/m³), sur 2,2 m de profondeur. Chacune a un petit robinet latéral placé 0,40 m au-dessus du fond (section du robinet très petite devant celle de la cuve). On ouvre les deux robinets et on traite les deux liquides comme des fluides parfaits. À quelle vitesse l’huile sort-elle de son robinet ? (g = 9,81 m/s²)<br><b>A.</b> 6,57 m/s<br><b>B.</b> 6,23 m/s<br><b>C.</b> 2,80 m/s<br><b>D.</b> 5,94 m/s",
   sol:"<b>D.</b> Bernoulli entre la surface libre (pression p_atm, vitesse ≈ 0 car la cuve est très large) et la sortie du robinet (pression p_atm, vitesse v) : ρgh = ½ρv², où h est la hauteur de liquide AU-DESSUS du robinet : h = 2,2 − 0,40 = 1,8 m. v = √(2gh) = √(2 × 9,81 × 1,8) ≈ <b>5,94 m/s</b>. La masse volumique se simplifie : l’eau et l’huile sortent à la même vitesse (tant qu’on néglige la viscosité, en réalité importante pour l’huile). Le piège <b>A</b> prend toute la profondeur (2,2 m) au lieu de la hauteur au-dessus du robinet ; <b>B</b> fait intervenir le rapport des masses volumiques, comme si un liquide plus léger sortait plus vite ; <b>C</b> prend la hauteur du robinet au-dessus du fond (0,40 m), qui ne joue aucun rôle.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var sy=H*.16,gy=H*.8,ty=gy-(gy-sy)*.4/2.2,cw=W*.2;
floor(W*.02,W*.98,gy);
[[W*.06,'eau','rgba(55,138,221,.28)',BLUE_D],[W*.52,'huile d’olive','rgba(186,150,20,.3)',ORANGE]].forEach(function(c){var x=c[0],X=x+cw+W*.03;
 ctx.fillStyle=c[2];ctx.fillRect(x,sy,cw,gy-sy);ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x,H*.09);ctx.lineTo(x,gy);ctx.lineTo(x+cw,gy);ctx.lineTo(x+cw,H*.09);ctx.stroke();
 LN(x,sy,x+cw,sy,c[3],1.6);
 ctx.fillStyle='#7d8691';ctx.fillRect(x+cw,ty-5,W*.03,10);
 if(q>0){ctx.globalAlpha=q;ctx.strokeStyle=c[3];ctx.lineWidth=3;ctx.beginPath();for(var u=0;u<=1.001;u+=.05){var xx=X+u*W*.15,yy=ty+(gy-ty)*u*u;u?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();
  for(var i=0;i<3;i++){var u=(t*1.2+i/3)%1;DOT(X+u*W*.15,ty+(gy-ty)*u*u,2.6,c[3]);}ctx.globalAlpha=1;}
 else{var u=(t*.7)%1;DOT(X,ty+6+u*(gy-ty-6),2.4,c[3]);}
 var mx=x+cw*.28;LN(mx,sy,mx,gy,VIOLET,1.2,[4,3]);TB('2,2 m',mx+4,(sy+ty)/2,VIOLET,fs-1,'left');
 var nx=x+cw*.86;LN(x+cw*.5,ty,x+cw,ty,AX,1,[3,3]);LN(nx,ty,nx,gy,DRED,1.4);TB('0,40 m',nx-4,(ty+gy)/2+4,DRED,fs-1,'right');tag(c[1],x+cw*.56,sy+fs+8,c[3],fs-1);});
if(q>0){ctx.globalAlpha=q;tag('h = 1,8 m ⇒ v = √(2gh) ≈ 5,94 m/s pour les deux',W*.5,H*.045,DGREEN,fs);ctx.globalAlpha=1;}else TB('v ?',W*.9,ty-10,GREY,fs+1);}},
  {t:"Graissage en hauteur : quel débit d’huile arrive ? (examen)",
   s:3,
   st:"Dans un atelier, une petite pompe maintient une surpression de 40,0 kPa (par rapport à l’atmosphère) à l’entrée d’un tube de cuivre de rayon intérieur 3,0 mm et de longueur 3,2 m. Ce tube amène de l’huile de graissage (ρ = 870 kg/m³, viscosité η = 0,090 Pa·s) jusqu’à une rampe de graissage située 2,0 m plus haut, où l’huile s’écoule à la pression atmosphérique. Le rayon du tube est constant et l’écoulement est laminaire. Quel débit d’huile arrive à la rampe ? (g = 9,81 m/s²)<br><b>A.</b> 4,42 mL/s<br><b>B.</b> 2,53 mL/s<br><b>C.</b> 40,5 mL/s<br><b>D.</b> 6,30 mL/s",
   sol:"<b>B.</b> Le rayon est constant, donc la vitesse aussi : aucun terme ½ρv² ne change. La surpression de la pompe sert à deux choses. (1) Soulever l’huile de 2,0 m : ρ·g·h = 870 × 9,81 × 2,0 ≈ 17,1 kPa. (2) Le reste, 40,0 − 17,1 ≈ 22,9 kPa, est perdu par viscosité dans le tube (loi de Poiseuille) : Δp = 8ηLQ/(πR⁴) ⇒ Q = Δp·πR⁴/(8ηL) = 22 930 × π × (3,0·10⁻³)⁴/(8 × 0,090 × 3,2) ≈ 2,53·10⁻⁶ m³/s = <b>2,53 mL/s</b>. (Contrôle : v = Q/(πR²) ≈ 0,090 m/s, nombre de Reynolds ≈ 5 : l’écoulement est bien laminaire.) Le piège <b>A</b> oublie la montée de 2,0 m (toute la surpression part dans la viscosité) ; <b>C</b> met le diamètre (6,0 mm) à la place du rayon dans R⁴, ce qui multiplie le débit par 16 ; <b>D</b> ajoute ρgh à la surpression au lieu de le retrancher, comme si la montée aidait l’huile.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var gy=H*.83,px=W*.72,pt=H*.67,ry=H*.2,rl=W*.12,rr=W*.42,gr0=Math.min(W*.055,H*.08);
floor(W*.02,W*.98,gy);
ctx.fillStyle='#e3e7eb';ctx.strokeStyle='#8a939c';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(W*.08,H*.36,W*.38,gy-H*.36,6);ctx.fill();ctx.stroke();TB('machine',W*.27,gy-H*.04,GREY,fs-1);
function gear(x,y,r,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.beginPath();for(var i=0;i<24;i++){var r2=i%2?r*.84:r,an=i*Math.PI/12;ctx.lineTo(r2*Math.cos(an),r2*Math.sin(an));}ctx.closePath();ctx.fill();ctx.fillStyle='#e3e7eb';ctx.beginPath();ctx.arc(0,0,r*.28,0,7);ctx.fill();ctx.restore();}
var g1x=W*.19,g1y=H*.55;gear(g1x,g1y,gr0,t*.7,'#7d8691');gear(g1x+gr0*1.84,g1y,gr0,-t*.7+Math.PI/12,'#9aa4ae');
LN(rl,ry,rr,ry,'#8a6d3b',7);LN(rl,ry,rr,ry,'#c9a45a',3);TB('rampe de graissage',(rl+rr)/2,ry-10,GREY,fs-1);
for(var i=0;i<4;i++){var x=rl+(rr-rl)*(i+.5)/4,f=(t*.8+i*.27)%1;DOT(x,ry+5+f*(H*.36-ry-8),2.4,'rgba(186,150,20,.9)');}
ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(px,pt);ctx.lineTo(px,ry);ctx.lineTo(rr,ry);ctx.stroke();ctx.strokeStyle='#d9b25f';ctx.lineWidth=4;ctx.stroke();
var Lp=(pt-ry)+(px-rr);for(var i=0;i<8;i++){var s=((t*.15+i/8)%1)*Lp,x,y;if(s<pt-ry){x=px;y=pt-s;}else{x=px-(s-(pt-ry));y=ry;}DOT(x,y,1.8,'#7a5a14');}
ctx.fillStyle='#4a6a8a';ctx.beginPath();ctx.roundRect(px-W*.06,pt,W*.12,gy-pt-2,5);ctx.fill();TB('pompe',px,(pt+gy)/2+4,'#fff',fs-1);
var mx=px+W*.055,my=pt-13;ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(mx,my,9,0,7);ctx.fill();ctx.stroke();LN(mx,my,mx+6,my-5,DRED,1.6);TB('+40,0 kPa',mx+13,my+4,DRED,fs,'left');
TB('R = 3,0 mm',px+9,H*.42,INK,fs-1,'left');TB('L = 3,2 m',px+9,H*.42+fs+4,INK,fs-1,'left');
var hx=W*.57;LN(hx-W*.03,pt,px-W*.06,pt,AX,1,[3,3]);LN(hx,ry,hx,pt,VIOLET,1.4);TB('2,0 m',hx-5,(ry+pt)/2,VIOLET,fs,'right');
tag(q>.5?'Q ≈ 2,53 mL/s':'Q ?',(rl+rr)/2,H*.08,q>.5?DGREEN:GREY,fs);}},
  {t:"Deux seringues reliées par un tube qui passe sous la table (examen)",
   s:2,
   st:"Deux seringues verticales sont fixées au bord d’une table et reliées par un long tube souple rempli d’eau, qui descend jusqu’au sol avant de remonter. Le piston de la petite seringue (diamètre intérieur 1,2 cm) porte une charge de 120 g ; celui de la grande seringue a un diamètre intérieur de 3,0 cm. Pistons de masse négligeable, sans frottement. Quelle charge faut-il poser sur le grand piston pour que les deux pistons restent immobiles À LA MÊME HAUTEUR ?<br><b>A.</b> 300 g<br><b>B.</b> 120 g<br><b>C.</b> 750 g<br><b>D.</b> 19,2 g",
   sol:"<b>C.</b> Les deux pistons sont à la même hauteur dans un même liquide au repos : les pressions sous les deux pistons sont égales. Le trajet du tube, même s’il descend jusqu’au sol, ne change rien : seule compte la différence de HAUTEUR entre les deux points. Donc m₁g/S₁ = m₂g/S₂ ⇒ m₂ = m₁·S₂/S₁ = 120 × (3,0/1,2)² = 120 × 6,25 = <b>750 g</b>. Le piège <b>A</b> utilise le rapport des diamètres (2,5) au lieu de celui des sections (2,5² = 6,25) ; <b>B</b> croit que « même hauteur » impose des charges égales ; <b>D</b> inverse le rapport des sections.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var ty=H*.5,fy=H*.93,x1=W*.3,x2=W*.66,w1=Math.min(W*.025,14),w2=w1*2.5,pt=H*.3,bt=H*.08;
LN(W*.04,fy,W*.96,fy,INK,2);ctx.fillStyle='#b98b5e';ctx.fillRect(W*.08,ty,W*.84,H*.04);ctx.fillStyle='#8f6844';ctx.fillRect(W*.1,ty+H*.04,W*.03,fy-ty-H*.04);ctx.fillRect(W*.87,ty+H*.04,W*.03,fy-ty-H*.04);
ctx.strokeStyle='rgba(24,95,165,.55)';ctx.lineWidth=7;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x1,ty-2);ctx.lineTo(x1,fy-H*.05);ctx.lineTo(x2,fy-H*.05);ctx.lineTo(x2,ty-2);ctx.stroke();
ctx.strokeStyle='rgba(55,138,221,.35)';ctx.lineWidth=4;ctx.stroke();
function syr(x,w,lab,ml){ctx.fillStyle='rgba(55,138,221,.3)';ctx.fillRect(x-w,pt,2*w,ty-pt);ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.strokeRect(x-w,bt+H*.04,2*w,ty-bt-H*.04);
 ctx.fillStyle='#5d6670';ctx.fillRect(x-w+1,pt-6,2*w-2,6);LN(x,pt-6,x,pt-H*.1,'#5d6670',3);
 var gr=ctx.createLinearGradient(x-w,0,x+w,0);gr.addColorStop(0,'#6d7680');gr.addColorStop(.5,'#c3cad1');gr.addColorStop(1,'#6d7680');ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(x-w*1.1,pt-H*.1-H*.07,2.2*w,H*.07,4);ctx.fill();
 TB(ml,x,pt-H*.1-H*.085,INK,fs);TB(lab,x+w+6,ty-H*.04,GREY,fs-1,'left');}
syr(x1,w1,'Ø 1,2 cm','120 g');syr(x2,w2,'Ø 3,0 cm',q>.5?'750 g':'? g');
LN(W*.12,pt,W*.92,pt,DGREEN,1.2,[6,4]);TB('même hauteur',W*.92,pt-5,DGREEN,fs-1,'right');
for(var i=0;i<5;i++){var f=(t*.12+i/5)%1;}
if(q>0){ctx.globalAlpha=q;tag('p₁ = p₂ ⇒ m₂ = m₁·(3,0/1,2)²',W*.5,fy-H*.13,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Microbille freinée par la traînée de Stokes (examen)",
   s:3,
   st:"En microfluidique, une microbille (masse m, rayon r) est lancée horizontalement à la vitesse v₀ dans une solution de viscosité η dont la masse volumique est égale à la sienne (son poids et la poussée se compensent). La seule force horizontale est la traînée de Stokes, F = −6πηr·v. Au bout de combien de temps sa vitesse est-elle divisée par deux ?<br><b>A.</b> t = (6πηr·ln 2)/m<br><b>B.</b> t = m/(12πηr)<br><b>C.</b> Jamais : la vitesse décroît sans cesse mais ne peut pas être divisée par deux en un temps fini.<br><b>D.</b> t = (m·ln 2)/(6πηr)",
   sol:"<b>D.</b> Deuxième loi de Newton : m·dv/dt = −6πηr·v. La dérivée de v est proportionnelle à v : la solution est une exponentielle décroissante, v(t) = v₀·e^(−t/τ), où la constante de temps τ = m/(6πηr) est bien un temps : kg/(Pa·s·m) = kg/(kg·m⁻¹·s⁻²·s·m) = s ✓. v = v₀/2 ⇔ e^(−t/τ) = 1/2 ⇔ t = τ·ln 2 = <b>(m·ln 2)/(6πηr)</b>. Le piège <b>A</b> inverse τ : son expression a la dimension d’une fréquence (s⁻¹), pas d’un temps ; <b>B</b> suppose une décélération CONSTANTE, égale à sa valeur de départ 6πηr·v₀/m, alors qu’elle diminue avec la vitesse ; <b>C</b> confond « la vitesse ne s’annule jamais en un temps fini » (vrai pour l’exponentielle) avec « elle ne diminue jamais de moitié » (faux).",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var cy=H*.2,ch=H*.08,x0=W*.08,x1=W*.92,s=(t%4),tau=.9,f=Math.exp(-s/tau),bx=x0+20+(x1-x0-50)*(1-f)*.95;
ctx.fillStyle='rgba(55,138,221,.15)';ctx.fillRect(x0,cy-ch,x1-x0,2*ch);LN(x0,cy-ch,x1,cy-ch,INK,2);LN(x0,cy+ch,x1,cy+ch,INK,2);
var gr=ctx.createRadialGradient(bx-3,cy-3,1,bx,cy,9);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#7f77dd');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(bx,cy,8,0,7);ctx.fill();
A(bx+11,cy,Math.max(3,60*f),0,RED,'',2.2);A(bx-11,cy,-Math.max(3,26*f),0,BLUE,'',2);TB('v',bx+16+60*f,cy-6,DRED,fs,'left');TB('F',bx-16-26*f,cy-6,BLUE_D,fs,'right');
var gx=W*.12,gy=H*.9,gw=W*.78,gh=H*.42;LN(gx,gy,gx+gw,gy,AX,1.5);LN(gx,gy,gx,gy-gh-10,AX,1.5);TB('t',gx+gw,gy+fs+4,GREY,fs);TB('v',gx-8,gy-gh-6,GREY,fs,'right');TB('v₀',gx-6,gy-gh+4,GREY,fs-1,'right');
ctx.strokeStyle=VIOLET;ctx.lineWidth=2.4;ctx.beginPath();for(var u=0;u<=1.001;u+=.01){var xx=gx+u*gw,yy=gy-gh*Math.exp(-u*4/tau);u?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();
DOT(gx+gw*s/4,gy-gh*f,4.5,RED);
if(q>0){ctx.globalAlpha=q;var th=tau*Math.LN2/4;LN(gx,gy-gh/2,gx+gw*th,gy-gh/2,DGREEN,1.3,[5,4]);LN(gx+gw*th,gy-gh/2,gx+gw*th,gy,DGREEN,1.3,[5,4]);
 TB('v₀/2',gx-6,gy-gh/2+4,DGREEN,fs-1,'right');tag('t½ = τ·ln 2',gx+gw*th+W*.12,gy-gh/2-fs,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Palier huilé : la puissance perdue quand on change ω et le jeu (examen)",
   s:3,
   st:"Dans un palier lisse, un arbre de rayon r et de longueur L tourne à la vitesse angulaire ω dans une bague fixe ; un mince film d’huile, de viscosité η et d’épaisseur e (e ≪ r), les sépare, et la vitesse de l’huile varie linéairement de 0 (contre la bague) à ωr (contre l’arbre). Un technicien double la vitesse de rotation ET double l’épaisseur du film. La puissance dissipée par viscosité dans le film est alors multipliée par :<br><b>A.</b> 1<br><b>B.</b> 2<br><b>C.</b> 4<br><b>D.</b> 8",
   sol:"<b>B.</b> Loi de Newton de la viscosité : la contrainte dans le film vaut τ = η·(ωr)/e. Elle s’exerce sur toute la surface latérale de l’arbre, 2πrL : force F = 2πrL·η·ωr/e, moment M = F·r = 2πηL·r³·ω/e, puissance P = M·ω = <b>2πηL·r³·ω²/e</b>. Donc P ∝ ω²/e : doubler ω multiplie par 4, doubler e divise par 2, au total ×<b>2</b>. Le piège <b>A</b> raisonne sur la force (∝ ω/e) au lieu de la puissance, qui contient un facteur ω de plus ; <b>C</b> oublie l’effet de l’épaisseur : un film plus épais réduit le gradient de vitesse, donc le frottement ; <b>D</b> croit qu’un film plus épais freine davantage.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var cy=H*.48,R=Math.min(H*.1,W*.065),e=Math.max(5,R*.2),xl=W*.08,xr=W*.58,bl=W*.22,br=W*.46,bh=R+e+H*.08,fl=cy+bh+H*.1;
floor(W*.02,W*.62,fl);ctx.fillStyle='#c9ced4';ctx.fillRect(bl-W*.03,cy+bh,br-bl+W*.06,fl-cy-bh);
ctx.fillStyle='#d7dbe0';ctx.fillRect(bl,cy-bh,br-bl,2*bh);ctx.save();ctx.beginPath();ctx.rect(bl,cy-bh,br-bl,2*bh);ctx.clip();for(var i=-2*bh;i<br-bl+2*bh;i+=8)LN(bl+i,cy-bh,bl+i+2*bh,cy+bh,'#b3bac2',1);ctx.restore();
ctx.strokeStyle='#8a939c';ctx.lineWidth=1.5;ctx.strokeRect(bl,cy-bh,br-bl,2*bh);
ctx.fillStyle='rgba(214,170,40,.9)';ctx.fillRect(bl,cy-R-e,br-bl,e);ctx.fillRect(bl,cy+R,br-bl,e);
var ga=ctx.createLinearGradient(0,cy-R,0,cy+R);ga.addColorStop(0,'#7d8691');ga.addColorStop(.35,'#eef1f4');ga.addColorStop(1,'#5d6670');ctx.fillStyle=ga;ctx.fillRect(xl,cy-R,bl-xl,R*2);ctx.fillRect(br,cy-R,xr-br,R*2);
ctx.fillStyle='rgba(93,102,112,.35)';ctx.fillRect(bl,cy-R,br-bl,R*2);
for(var i=0;i<6;i++){var ph=t*1.6+i*Math.PI/3,sn=Math.sin(ph);if(sn<=0)continue;var yy=cy-R*Math.cos(ph);ctx.globalAlpha=sn;LN(xl+W*.035,yy,xl+W*.09,yy,'#3d4650',1.6);LN(br+W*.02,yy,br+W*.075,yy,'#3d4650',1.6);ctx.globalAlpha=1;}
ctx.fillStyle='#c3cad1';ctx.strokeStyle='#5d6670';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(xl,cy,R*.28,R,0,0,7);ctx.fill();ctx.stroke();
var a=t*1.6;LN(xl,cy,xl+R*.28*Math.sin(a),cy-R*Math.cos(a),'#3d4650',2);
ctx.fillStyle='#c3cad1';ctx.beginPath();ctx.ellipse(xr,cy,R*.28,R,0,0,7);ctx.fill();ctx.stroke();LN(xr,cy,xr,cy-R,VIOLET,1.6);TB('r',xr-5,cy-R*.4,VIOLET,fs+1,'right');
var rx=R*.28+8,ry=R+8,a0=-2.3,a1=-.85;ctx.strokeStyle=RED;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(xl,cy,rx,ry,0,a0,a1);ctx.stroke();
var ex=xl+rx*Math.cos(a1),ey=cy+ry*Math.sin(a1),tx=-rx*Math.sin(a1),ty=ry*Math.cos(a1),tl=Math.hypot(tx,ty);A(ex-tx/tl*7,ey-ty/tl*7,tx/tl*7,ty/tl*7,RED,'',2);
TB('ω',xl,cy-ry-8,DRED,fs+2);
var ly=cy-bh-9;LN(bl,ly,br,ly,VIOLET,1.2);LN(bl,ly-5,bl,ly+5,VIOLET,1.2);LN(br,ly-5,br,ly+5,VIOLET,1.2);TB('L',(bl+br)/2,ly-5,VIOLET,fs+1);
tag('bague fixe',(bl+br)/2,cy-R-e-(bh-R-e)/2,GREY,fs-1);TB('huile (e)',br+6,cy-R-e-5,ORANGE,fs-1,'left');TB('arbre',(xl+bl)/2,cy+R+fs+8,INK,fs-1);
var zx=W*.66,zw=W*.31,zt=H*.3,zb=H*.62;LN(zx,zt,zx+zw,zt,INK,3);TB('bague fixe : v = 0',zx+zw/2,zt-8,GREY,fs-1);ctx.fillStyle='rgba(186,150,20,.3)';ctx.fillRect(zx,zt,zw,zb-zt);
ctx.fillStyle='#b8bfc7';ctx.fillRect(zx,zb,zw,10);TB('arbre : v = ωr',zx+zw/2,zb+10+fs+4,GREY,fs-1);
for(var i=1;i<=4;i++){var y=zt+(zb-zt)*i/5,l=(zw*.7)*i/5;A(zx+zw*.12,y,Math.max(3,l),0,BLUE_D,'',1.8);}
TB('e',zx-8,(zt+zb)/2,INK,fs,'right');TB('zoom sur le film',zx+zw/2,zb+10+2*fs+10,GREY,fs-1);
if(q>0){ctx.globalAlpha=q;tag('P = 2πηL·r³·ω²/e : ×4 puis ÷2 = ×2',W*.5,H*.07,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Capillaire et tube large sur un tuyau qui s’élargit (examen)",
   s:3,
   st:"Un tuyau horizontal transparent est parcouru de gauche à droite par de l’eau, traitée comme un fluide parfait. Il est d’abord étroit, avec une vitesse de 1,4 m/s, puis son diamètre double. Deux tubes de verre verticaux, ouverts en haut, sont branchés sur le dessus du tuyau : un capillaire de rayon 0,30 mm sur la partie étroite, et un tube large (remontée capillaire négligeable) sur la partie large. L’eau mouille parfaitement le verre (θ = 0 ; γ = 0,073 N/m). Que peux-tu dire des niveaux d’eau dans les deux tubes ? (g = 9,81 m/s²)<br><b>A.</b> Le tube large dépasse le capillaire d’environ 9,4 cm.<br><b>B.</b> Le tube large dépasse le capillaire d’environ 4,4 cm.<br><b>C.</b> Le capillaire dépasse le tube large d’environ 5,0 cm.<br><b>D.</b> Le capillaire dépasse le tube large d’environ 14,3 cm.",
   sol:"<b>B.</b> Niveau dans un tube (compté depuis l’axe du tuyau) = p/(ρg), où p est la pression de l’eau dans le tuyau sous le tube, + remontée capillaire. (Brancher le tube sur le dessus ou sur le côté du tuyau ne change rien : à travers une section, la pression varie de façon hydrostatique.) (1) Continuité : diamètre doublé ⇒ section ×4 ⇒ v = 1,4/4 = 0,35 m/s dans la partie large. Bernoulli à hauteur égale : p_large − p_étroit = ½ρ(1,4² − 0,35²), soit en hauteur d’eau (1,96 − 0,1225)/(2 × 9,81) ≈ 0,094 m : sans capillarité, le tube de la partie étroite monterait 9,4 cm moins haut. (2) Jurin, avec un angle de contact nul (cos θ = 1) : h = 2γ·cos θ/(ρ·g·r) = 2 × 0,073/(1 000 × 9,81 × 0,30·10⁻³) ≈ 0,050 m : le capillaire regagne 5,0 cm. Bilan : le tube large dépasse le capillaire de 9,4 − 5,0 ≈ <b>4,4 cm</b>. Le piège <b>A</b> oublie la capillarité ; <b>C</b> oublie l’effet de la vitesse (il croit la pression la même partout dans un tuyau horizontal) ; <b>D</b> inverse le lien entre vitesse et pression : là où l’eau va vite, la pression est plus BASSE.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var cy=H*.84,xa=W*.44,xb=W*.54,h0=H*.04,h1=H*.08,x0=W*.03,x1=W*.97,top=H*.12,ref=H*.34,c=H*.04;
function hw(x){return x<xa?h0:(x>xb?h1:h0+(h1-h0)*(x-xa)/(xb-xa));}
ctx.fillStyle='rgba(55,138,221,.28)';ctx.beginPath();for(var x=x0;x<=x1;x+=3)ctx.lineTo(x,cy-hw(x));for(var x=x1;x>=x0;x-=3)ctx.lineTo(x,cy+hw(x));ctx.closePath();ctx.fill();
var T=[[W*.25,2.2,'capillaire',4.40],[W*.74,7,'tube large',0]];
ctx.strokeStyle=INK;ctx.lineWidth=2.2;[-1,1].forEach(function(s){ctx.beginPath();var on=false;for(var x=x0;x<=x1;x+=3){var cut=false;if(s<0)T.forEach(function(e){if(Math.abs(x-e[0])<=e[1]+1)cut=true;});var y=cy+s*hw(x);if(cut){if(on)ctx.stroke();ctx.beginPath();on=false;continue;}on?ctx.lineTo(x,y):ctx.moveTo(x,y);on=true;}ctx.stroke();});
var S=this._fl||(this._fl=[0,.08,.16,.24,.32,.4,.48,.56,.64,.72,.8,.88,.96]);for(var i=0;i<S.length;i++){var xx=x0+S[i]*(x1-x0),w=hw(xx);S[i]+=.0009*(h1*h1)/(w*w);if(S[i]>1)S[i]-=1;DOT(xx,cy+((i%3)-1)*w*.45,2.8,w<h1*.7?RED:BLUE_D);}
T.forEach(function(e){var x=e[0],w=e[1],b=cy-hw(x),lv=b-(b-(ref+e[3]*c))*q;
 ctx.fillStyle='rgba(55,138,221,.5)';ctx.fillRect(x-w,lv,2*w,b-lv+1);ctx.fillStyle='rgba(225,236,247,.5)';ctx.fillRect(x-w-2,top,2*w+4,lv-top);
 LN(x-w-1,top,x-w-1,b,INK,1.5);LN(x+w+1,top,x+w+1,b,INK,1.5);TB(e[2],x,top-6,INK,fs+1);
 if(q<.05)TB('?',x+w+5,b-H*.1,GREY,fs,'left');});
TB('r = 0,30 mm',W*.25+8,top+fs+6,GREY,fs-1,'left');
TB('étroit : 1,4 m/s',W*.24,cy+h0+fs+6,DRED,fs-1);TB('diamètre double',W*.76,cy+h1+fs+3,BLUE_D,fs-1);
if(q>0){ctx.globalAlpha=q;var la=ref+4.40*c;LN(W*.25+6,la,W*.9,la,AX,1,[4,4]);LN(W*.74+10,ref,W*.9,ref,AX,1,[4,4]);LN(W*.9,ref,W*.9,la,DGREEN,1.8);TB('4,4 cm',W*.9-5,(ref+la)/2+4,DGREEN,fs,'right');ctx.globalAlpha=1;}}},
  {t:"Course de billes dans un cylindre de sirop (examen)",
   s:4,
   st:"On lâche en même temps, à la même hauteur, quatre billes pleines dans un haut cylindre rempli de sirop de maïs (ρ = 1 380 kg/m³, η = 2,5 Pa·s) : une bille d’acier (7 800 kg/m³, diamètre 2,2 mm), une d’aluminium (2 700 kg/m³, 4,0 mm), une de PVC (1 400 kg/m³, 7,5 mm) et une de cuivre (8 900 kg/m³, 1,2 mm). Elles atteignent presque aussitôt leur vitesse limite, et la traînée de Stokes F = 6πηr·v s’applique. Dans quel ordre touchent-elles le fond ?<br><b>A.</b> cuivre, acier, aluminium, PVC<br><b>B.</b> aluminium, acier, cuivre, PVC<br><b>C.</b> acier, aluminium, cuivre, PVC<br><b>D.</b> PVC, aluminium, acier, cuivre",
   sol:"<b>C.</b> À la vitesse limite, poids = poussée + traînée : (ρ_bille − ρ_sirop)·(4/3)πr³·g = 6πηr·v ⇒ v_lim = 2r²·(ρ_bille − ρ_sirop)·g/(9η). Il faut donc comparer r²·(ρ_bille − ρ_sirop), et non la masse ou la masse volumique seule. v_lim : acier (r = 1,1 mm) ≈ 6,77 mm/s ; aluminium (r = 2,0 mm) ≈ 4,60 mm/s ; cuivre (r = 0,6 mm) ≈ 2,36 mm/s ; PVC (r = 3,75 mm) ≈ 0,25 mm/s : ordre <b>acier, aluminium, cuivre, PVC</b>. La vitesse limite est bien atteinte presque aussitôt : la constante de temps du freinage, τ = m/(6πηr) = 2ρ_bille·r²/(9η), vaut au plus 1,75 ms (PVC), et chaque bille ne parcourt que quelques micromètres avant d’être à sa vitesse limite ; le nombre de Reynolds (ρ_sirop·v·2r/η ≈ 0,01 au plus) confirme que la loi de Stokes s’applique. Le piège <b>A</b> range les billes par masse volumique : le cuivre est le plus dense, mais sa bille est si petite que la traînée l’emporte (le rapport poids apparent/traînée varie comme r²) ; <b>B</b> range par poids apparent (poids − poussée), en oubliant que la traînée augmente aussi avec le rayon ; <b>D</b> range par masse : la bille de PVC est la plus lourde (309 mg), mais le PVC est à peine plus dense que le sirop.",
   d:function(p){var q=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,t=(typeof tGlob!=='undefined'?tGlob:0)/60,fs=W<520?10:12;var l=W*.2,r=W*.8,top=H*.06,by=H*.88,y0=H*.22,k=(typeof solT==='function')?solT(this):-1,s=Math.min(W*.015,H*.025);
ctx.fillStyle='rgba(186,150,20,.16)';ctx.fillRect(l,H*.1,r-l,by-H*.1);ctx.strokeStyle='rgba(61,61,58,.85)';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(l,top);ctx.lineTo(l,by);ctx.lineTo(r,by);ctx.lineTo(r,top);ctx.stroke();
LN(l,H*.1,r,H*.1,ORANGE,1.4);for(var i=1;i<8;i++)LN(r-10,H*.1+i*(by-H*.1)/8,r,H*.1+i*(by-H*.1)/8,GREY,1);
var B=[['acier',2.2,'#8a9099',6.77,'6,77'],['alu',4.0,'#d3d8de',4.60,'4,60'],['PVC',7.5,'#f1f4f8',0.245,'0,25'],['cuivre',1.2,'#c06b3a',2.36,'2,36']];
B.forEach(function(b,i){var x=l+(r-l)*(i+.5)/4,rad=Math.max(2.5,b[1]/2*s),y=y0;
 if(k>=0){var c=k%6.5,d=Math.min(c,4.8)*b[3]/6.77*(by-y0-12)/4.2;y=Math.min(y0+d,by-rad-2);}
 var gr=ctx.createRadialGradient(x-rad*.35,y-rad*.35,rad*.1,x,y,rad);gr.addColorStop(0,'#fff');gr.addColorStop(1,b[2]);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,rad,0,7);ctx.fill();ctx.strokeStyle='#5d6670';ctx.lineWidth=1;ctx.stroke();
 TB(b[0],x,top+fs*.4,INK,fs+1);if(k>=0)TB(b[4],x,H*.135,GREY,fs-1);});
if(k>=0){TB('mm/s',r+4,H*.135,GREY,fs-1,'left');tag('v_lim ∝ r²(ρ_bille − ρ_sirop)',W*.5,by+fs+4,DGREEN,fs);}}},
  {t:"Glycérine dans une conduite d’usine (examen)",
   s:3,
   st:"Dans une usine de cosmétiques, une pompe fait circuler de la glycérine (ρ = 1260 kg/m³, viscosité η = 1,40 Pa·s) dans une conduite horizontale de <b>30 m</b> de long et de <b>4,0 cm</b> de diamètre intérieur. Le débit volumique vaut <b>54 L/min</b> et l’écoulement est stationnaire.<br><b>(a)</b> Calcule la vitesse moyenne de la glycérine dans la conduite.<br><b>(b)</b> Calcule le nombre de Reynolds. L’écoulement est-il laminaire (Re &lt; 2000) ?<br><b>(c)</b> Quelle différence de pression la pompe doit-elle maintenir entre les deux bouts de la conduite ?<br><b>(d)</b> Quelle puissance la pompe transmet-elle à la glycérine ?<br><b>(e)</b> On remplace la conduite par une autre de même longueur, mais de <b>6,0 cm</b> de diamètre. Quelle puissance faut-il alors pour garder le même débit ?",
   sol:"<b>(a)</b> Q = 54 L/min = 54·10⁻³/60 = 9,0·10⁻⁴ m³/s ; S = πr² = π × (0,020)² = 1,257·10⁻³ m² ; v = Q/S = <b>0,716 m/s</b>.<br><b>(b)</b> Re = ρ·v·D/η = 1260 × 0,716 × 0,040/1,40 = <b>25,8</b> ≪ 2000 : écoulement laminaire, la loi de Poiseuille s’applique. Attention : D est le diamètre (avec le rayon, on trouverait 12,9).<br><b>(c)</b> Poiseuille : Δp = 8ηLQ/(πr⁴) = 8 × 1,40 × 30 × 9,0·10⁻⁴/(π × 0,020⁴) = <b>6,02·10⁵ Pa ≈ 602 kPa</b> (environ 6 bar).<br><b>(d)</b> P = Δp·Q = 6,02·10⁵ × 9,0·10⁻⁴ = <b>541 W</b>.<br><b>(e)</b> À débit fixé, Δp ∝ 1/r⁴, donc P = Δp·Q ∝ 1/r⁴ : P′ = 541 × (2,0/3,0)⁴ = 541 × 0,198 = <b>107 W</b>. Un diamètre 1,5 fois plus grand divise la puissance par 5 : c’est le r⁴ de Poiseuille.",
   num:[{"q": "(a) Vitesse moyenne v", "v": 0.716, "u": "m/s", "p": {"0.179": "formule", "42.97": "unites"}}, {"q": "(b) Nombre de Reynolds", "v": 25.8, "u": "", "p": {"12.89": "formule"}}, {"q": "(c) Différence de pression Δp", "v": 602.0, "u": "kPa", "p": {"37.6": "formule", "75.2": "formule", "6.016e+05": "unites"}}, {"q": "(d) Puissance P", "v": 541.0, "u": "W", "p": {"33.84": "formule"}}, {"q": "(e) Puissance avec D = 6,0 cm", "v": 107.0, "u": "W", "p": {"240.6": "formule", "2741": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,amb='rgba(186,150,20,.28)';
 var gy=H*.88,yc=H*.55,hw=Math.max(9,H*.06),x0=W*.25,x1=W*.86;
 floor(W*.02,W*.98,gy);
 var tx=W*.03,tw=W*.13,tt=H*.3;
 ctx.fillStyle=amb;ctx.fillRect(tx,tt+H*.1,tw,gy-tt-H*.1);
 ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.strokeRect(tx,tt,tw,gy-tt);
 TB('cuve',tx+tw/2,tt-6,GREY,fs);
 var px=W*.205,pr=Math.min(hw*1.5,W*.045);
 ctx.fillStyle=amb;ctx.fillRect(tx+tw,yc-hw*.6,px-tx-tw,hw*1.2);
 LN(tx+tw,yc-hw*.6,px-pr*.8,yc-hw*.6,INK,2);LN(tx+tw,yc+hw*.6,px-pr*.8,yc+hw*.6,INK,2);
 ctx.fillStyle=amb;ctx.fillRect(x0,yc-hw,x1-x0,2*hw);
 LN(px+pr*.7,yc-hw,x1,yc-hw,INK,2.4);LN(px+pr*.7,yc+hw,x1,yc+hw,INK,2.4);
 DOT(px,yc,pr,'#e9eef4');DOT(px,yc,pr,INK,false);
 for(var b=0;b<3;b++){var a=t*.08+b*2.094;LN(px,yc,px+pr*.75*Math.cos(a),yc+pr*.75*Math.sin(a),BLUE_D,3);}
 DOT(px,yc,3,INK);LN(px,yc+pr,px,gy,INK,2);TB('pompe',px,yc+pr+14,GREY,fs);
 ctx.save();ctx.beginPath();ctx.rect(x0,yc-hw,x1-x0,2*hw);ctx.clip();
 for(var i=0;i<26;i++){var f=((i*.618)%1)*2-1,yy=yc+f*hw*.85,sp=1-f*f,ph=(i*.37+t*.004*sp)%1;DOT(x0+ph*(x1-x0),yy,2.6,'#8a6d0b');}
 ctx.restore();
 var xm=x0+(x1-x0)*.55,vm=Math.min(W*.08,70);LN(xm,yc-hw,xm,yc+hw,GREY,1.2);
 ctx.strokeStyle=RED;ctx.lineWidth=1.8;ctx.beginPath();
 for(var k=-10;k<=10;k++){var f2=k/10,xx=xm+vm*(1-f2*f2),y2=yc+f2*hw;k>-10?ctx.lineTo(xx,y2):ctx.moveTo(xx,y2);}ctx.stroke();
 [-.6,0,.6].forEach(function(f){var l=vm*(1-f*f);if(l>6)A(xm,yc+f*hw,l-2,0,RED,'',1.6);});
 var rx=x1,rw=W*.11,rt=H*.34;
 ctx.fillStyle=amb;ctx.fillRect(rx,H*.62,rw,gy-H*.62);ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.strokeRect(rx,rt,rw,gy-rt);
 TB('réservoir',rx+rw/2,rt-6,GREY,fs);
 var yd=yc-hw-H*.07;LN(x0,yd,x1,yd,GREY,1.2);LN(x0,yd-5,x0,yd+5,GREY,1.2);LN(x1,yd-5,x1,yd+5,GREY,1.2);
 tag('L = 30 m',(x0+x1)/2,yd,INK,fs);
 tag('D = 4,0 cm',x0+(x1-x0)*.22,yc+hw+H*.07,INK,fs);
 tag('profil de vitesse',xm+vm*.5,yc+hw+H*.07,RED,fs-1);
 TB('glycérine : ρ = 1260 kg/m³, η = 1,40 Pa·s',W*.03,H*.1,ORANGE,fs+1,'left');
 TB('Q = 54 L/min',W*.03,H*.1+fs+7,BLUE_D,fs+1,'left');
 if(p>0){ctx.globalAlpha=p;tag('Re ≈ 26 · Δp ≈ 602 kPa · P ≈ 541 W',W*.5,H*.955,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Colonne remplie par une pompe péristaltique (examen)",
   s:3,
   st:"Au laboratoire, une pompe péristaltique remplit une colonne de verre ouverte en haut (section intérieure <b>40 cm²</b>) par un raccord placé à sa base. Elle y envoie une solution de glycérol (ρ = 1150 kg/m³, η = 6,0·10⁻³ Pa·s) par un tube souple de <b>1,20 m</b> de long et de <b>2,0 mm</b> de diamètre intérieur, au débit constant de <b>24 mL/min</b>. La sortie S de la pompe et le raccord de la colonne sont à la même hauteur, sur la paillasse. On ne tient compte de la viscosité que dans le tube souple (la colonne est très large).<br><b>(a)</b> Vérifie, avec le nombre de Reynolds, que l’écoulement dans le tube souple est laminaire.<br><b>(b)</b> Calcule la résistance hydraulique du tube souple.<br><b>(c)</b> La pompe ne peut pas créer en S une surpression (par rapport à la pression atmosphérique) de plus de <b>12,0 kPa</b>. Jusqu’à quelle hauteur au-dessus de S la solution peut-elle monter dans la colonne ?<br><b>(d)</b> Au démarrage, la colonne contient déjà <b>10 cm</b> de solution. Au bout de combien de minutes la pompe atteint-elle sa limite ?",
   sol:"<b>(a)</b> Q = 24 mL/min = 24·10⁻⁶/60 = 4,0·10⁻⁷ m³/s. Dans le tube (r = 1,0 mm) : v = Q/(πr²) = 4,0·10⁻⁷/(π·10⁻⁶) = 0,127 m/s. Re = ρ·v·d/η = 1150 × 0,127 × 2,0·10⁻³/6,0·10⁻³ = <b>48,8</b> &lt; 2000 : laminaire.<br><b>(b)</b> Poiseuille : R_h = 8ηℓ/(πr⁴) = 8 × 6,0·10⁻³ × 1,20/(π × (1,0·10⁻³)⁴) = <b>1,83·10¹⁰ Pa·s/m³</b>.<br><b>(c)</b> Entre S et la surface libre de la colonne (p_atm, hauteur h au-dessus de S), la pression baisse de R_h·Q dans le tube souple, puis de ρgh dans la colonne : p_S − p_atm = R_h·Q + ρgh. (L’énergie cinétique du liquide dans le tube, ½ρv² = 9 Pa, est négligeable et se perd de toute façon dans la colonne très large.) R_h·Q = 1,83·10¹⁰ × 4,0·10⁻⁷ = 7334 Pa, donc ρgh = 12 000 − 7334 = 4666 Pa ⇒ h_max = 4666/(1150 × 9,81) = <b>0,414 m = 41,4 cm</b>. La viscosité dans le tube fin « coûte » 7,3 kPa sur les 12 kPa : sans elle, la pompe monterait la solution à plus d’un mètre.<br><b>(d)</b> Tout le débit du tube entre dans la colonne : le niveau monte à Q/S = 4,0·10⁻⁷/(40·10⁻⁴) = 1,0·10⁻⁴ m/s = 6,0 mm/min. De 10 cm à 41,4 cm : t = 0,314/1,0·10⁻⁴ = 3136 s ≈ <b>52,3 min</b>.",
   num:[{"q": "(a) Nombre de Reynolds", "v": 48.8, "u": "", "p": {"24.4": "formule"}}, {"q": "(b) Résistance hydraulique R_h", "v": 18300000000.0, "u": "Pa·s/m³", "p": {"1.146e+09": "formule", "2.292e+09": "formule"}}, {"q": "(c) Hauteur maximale h_max", "v": 41.4, "u": "cm", "p": {"106.4": "concept", "47.56": "formule"}}, {"q": "(d) Durée avant la limite", "v": 52.3, "u": "min", "p": {"68.94": "concept", "160.6": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,liq='rgba(55,138,221,.24)';
 var gy=H*.92;floor(W*.02,W*.98,gy);
 var yS=gy-H*.06,hc=H*.72/50;function Y(h){return yS-h*hc;}
 var cx0=W*.1,cw=Math.max(W*.1,34),ct=Y(50);
 var lv=p>0?10+31.4*p:10+((t*.0025)%1)*22;
 ctx.fillStyle=liq;ctx.fillRect(cx0,Y(lv),cw,gy-Y(lv));LN(cx0,Y(lv),cx0+cw,Y(lv),BLUE,2);
 ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(cx0,ct);ctx.lineTo(cx0,gy);ctx.lineTo(cx0+cw,gy);ctx.lineTo(cx0+cw,ct);ctx.stroke();
 for(var i=0;i<=5;i++)LN(cx0,Y(i*10),cx0+(i%5?6:10),Y(i*10),GREY,1);
 TB('colonne : 40 cm²',cx0+cw/2,ct-7,GREY,fs);
 var pr=Math.max(13,Math.min(H*.08,W*.05)),px=W*.56,py=gy-pr*1.35,Sx=px-pr*1.35;
 ctx.fillStyle='#eef1f5';ctx.beginPath();ctx.roundRect(px-pr*1.35,py-pr*1.3,pr*2.7,pr*2.65,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.stroke();
 ctx.strokeStyle=BLUE;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(Sx,yS);ctx.lineTo(px-pr*.82,yS);ctx.lineTo(px-pr*.82,py);ctx.arc(px,py,pr*.82,Math.PI,0,false);ctx.lineTo(px+pr*1.35,py);ctx.stroke();
 for(var k=0;k<3;k++){var a=-t*.05+k*2.094;DOT(px+pr*.62*Math.cos(a),py+pr*.62*Math.sin(a),pr*.17,'#7f8790');}
 DOT(px,py,3,INK);TB('pompe',px,py-pr*1.3-6,GREY,fs);
 var xm=(cx0+cw+Sx)/2,rl=Math.min(H*.07,(Sx-cx0-cw)*.18);
 ctx.strokeStyle=BLUE;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(Sx,yS);ctx.lineTo(xm,yS);ctx.arc(xm,yS-rl,rl,Math.PI/2,Math.PI/2+6.283,false);ctx.lineTo(cx0+cw,yS);ctx.stroke();
 for(var j=0;j<4;j++){var f=((t*.006+j/4)%1);DOT(Sx-f*(Sx-xm-rl),yS,2.2,BLUE_D);}
 var gx=Sx-W*.04,gr=Math.max(9,H*.035),gyy=yS-H*.14;LN(gx,yS,gx,gyy+gr,INK,1.6);
 DOT(gx,gyy,gr,'#fff');DOT(gx,gyy,gr,INK,false);var na=-2.4+1.6*(lv-10)/31.4;LN(gx,gyy,gx+gr*.75*Math.cos(na),gyy+gr*.75*Math.sin(na),DRED,1.6);
 TB('max 12,0 kPa',gx,gyy-gr-5,DRED,fs);
 DOT(Sx,yS,4,RED);TB('S',Sx+6,yS-7,DRED,fs+1,'left');
 var bx=W*.76,bw=Math.max(W*.1,34),bt=gy-H*.34;
 ctx.fillStyle=liq;ctx.fillRect(bx,bt+H*.07,bw,gy-bt-H*.07);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,bt,bw,gy-bt,6);ctx.stroke();
 ctx.strokeStyle=BLUE;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx+bw*.5,gy-H*.04);ctx.lineTo(bx+bw*.5,bt-H*.04);ctx.bezierCurveTo(bx+bw*.5,bt-H*.14,px+pr*1.35+W*.06,py,px+pr*1.35,py);ctx.stroke();
 if(W>=520)TB('glycérol',bx+bw/2,gy-8,BLUE_D,fs);
 var xh=cx0+cw+W*.035,mid=(yS+Y(lv))/2;LN(cx0+cw,yS,xh+4,yS,GREY,1,[4,4]);
 A(xh,mid,0,Y(lv)-mid+2,DGREEN,'',1.6);A(xh,mid,0,yS-mid-2,DGREEN,'',1.6);TB('h',xh+5,mid+4,DGREEN,fs+1,'left');
 TB('24 mL/min (débit imposé)',W*.97,H*.08,BLUE_D,fs+1,'right');
 TB('glycérol : ρ = 1150 kg/m³, η = 6,0 mPa·s',W*.97,H*.08+fs+7,GREY,fs,'right');
 TB('tube souple : ℓ = 1,20 m, d = 2,0 mm',W*.97,H*.08+2*fs+14,GREY,fs,'right');
 if(p>0){ctx.globalAlpha=p;var yM=Y(41.4);LN(cx0-4,yM,cx0+cw+W*.06,yM,DRED,1.4,[5,4]);
  ctx.font='600 '+fs+'px system-ui';var t1='h_max ≈ 41,4 cm',w1=ctx.measureText(t1).width;
  tag(t1,cx0+cw+W*.07+w1/2,yM,DRED,fs);tag('atteint en ≈ 52 min',cx0+cw+W*.07+w1/2,yM+fs*1.8,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Tension superficielle : goutte et ménisque (examen)",
   s:3,
   st:"Pour mesurer la tension superficielle γ d’une eau savonneuse (ρ = 1010 kg/m³), tu tiens verticalement un tube de verre fin, ouvert aux deux bouts, de rayon intérieur <b>r = 0,20 mm</b> et de rayon extérieur <b>R = 0,90 mm</b>. Le liquide y reste suspendu : en haut, il se termine par un ménisque en demi-sphère concave de rayon r ; en bas, une goutte en demi-sphère de rayon R pend sous le tube. Entre le ménisque et l’extrémité inférieure du tube, tu mesures <b>h = 3,6 cm</b>. On note 1 le point du liquide situé juste sous le ménisque, et 2 le point le plus bas de la goutte (dans le liquide).<br><b>(a)</b> Calcule l’écart de pression hydrostatique p₂ − p₁.<br><b>(b)</b> Avec la loi de Laplace appliquée aux deux surfaces courbes, déduis-en γ (en mN/m).<br><b>(c)</b> Quelle est la pression au point 1, comptée par rapport à la pression atmosphérique (avec son signe) ?",
   sol:"<b>(a)</b> Le liquide est au repos et le point 2 est h + R plus bas que le point 1 (la goutte descend de R sous le tube) : p₂ − p₁ = ρg(h + R) = 1010 × 9,81 × (0,036 + 0,0009) = <b>366 Pa</b>.<br><b>(b)</b> Laplace : à la traversée d’une surface sphérique, la pression saute de 2γ/rayon et elle est plus grande du côté concave.<br>• Au ménisque, le liquide est du côté convexe : p₁ = p_atm − 2γ/r.<br>• Dans la goutte, le liquide est du côté concave : p₂ = p_atm + 2γ/R.<br>Donc p₂ − p₁ = 2γ(1/r + 1/R) = ρg(h + R) ⇒ γ = 366/[2 × (5000 + 1111)] = <b>2,99·10⁻² N/m ≈ 29,9 mN/m</b> (valeur typique d’une eau savonneuse).<br><b>(c)</b> p₁ − p_atm = −2γ/r = −2 × 0,0299/(2,0·10⁻⁴) = <b>−299 Pa</b> : sous le ménisque, le liquide est en dépression. (Dans la goutte, au contraire : +2γ/R = +66 Pa.)",
   num:[{"q": "(a) p₂ − p₁", "v": 366.0, "u": "Pa", "p": {"356.7": "formule"}}, {"q": "(b) Tension superficielle γ", "v": 29.9, "u": "mN/m", "p": {"59.83": "formule", "36.56": "concept", "47.01": "signe", "29.18": "formule"}}, {"q": "(c) p₁ − p_atm", "v": -299.0, "u": "Pa", "p": {"299.1": "signe", "-66.47": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,liq='rgba(55,138,221,.32)',glass='rgba(150,190,215,.45)';
 var sx=W*.05,tx=W*.17,ow=Math.max(4,W*.009),iw=ow*.35,ytop=H*.07,ym=H*.3,yb=H*.8;
 LN(sx,H*.95,sx,H*.04,INK,4);LN(sx-W*.03,H*.95,sx+W*.04,H*.95,INK,4);LN(sx,H*.17,tx-ow-3,H*.17,INK,3);
 ctx.fillStyle='#7f8790';ctx.fillRect(tx-ow-7,H*.15,2*ow+14,H*.045);
 ctx.fillStyle=glass;ctx.fillRect(tx-ow,ytop,2*ow,yb-ytop);ctx.strokeStyle='#5d7f99';ctx.lineWidth=1.2;ctx.strokeRect(tx-ow,ytop,2*ow,yb-ytop);
 LN(tx,ym,tx,yb,BLUE,Math.max(2,iw*2));DOT(tx,yb,ow+1,'rgba(55,138,221,.7)');
 var hx=tx+ow+W*.03;LN(tx+ow,ym,hx+5,ym,GREY,1,[3,3]);LN(tx+ow,yb,hx+5,yb,GREY,1,[3,3]);
 A(hx,(ym+yb)/2,0,ym-(ym+yb)/2+2,DGREEN,'',1.6);A(hx,(ym+yb)/2,0,yb-(ym+yb)/2-2,DGREEN,'',1.6);
 TB('h = 3,6 cm',hx+5,(ym+yb)/2+4,DGREEN,fs,'left');
 var Rz=Math.min(W*.17,H*.2),zx=W*.5,z1=H*.28,z2=H*.72;
 DOT(tx,ym,6,GREY,false);DOT(tx,yb+2,7,GREY,false);
 LN(tx+6,ym-3,zx-Rz*.95,z1-Rz*.3,GREY,1,[4,4]);LN(tx+7,yb,zx-Rz*.95,z2+Rz*.3,GREY,1,[4,4]);
 function loupe(cy,draw){ctx.save();ctx.beginPath();ctx.arc(zx,cy,Rz,0,6.283);ctx.fillStyle='#fff';ctx.fill();ctx.clip();draw(cy);ctx.restore();
  ctx.strokeStyle=GREY;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(zx,cy,Rz,0,6.283);ctx.stroke();}
 loupe(z1,function(cy){var ri=Rz*.26,ro=ri*4.5,yy=cy-Rz*.12;
  ctx.fillStyle=glass;ctx.fillRect(zx-ro,cy-Rz,ro-ri,2*Rz);ctx.fillRect(zx+ri,cy-Rz,ro-ri,2*Rz);
  ctx.fillStyle=liq;ctx.beginPath();ctx.moveTo(zx-ri,yy);ctx.arc(zx,yy,ri,Math.PI,0,true);ctx.lineTo(zx+ri,cy+Rz);ctx.lineTo(zx-ri,cy+Rz);ctx.closePath();ctx.fill();
  ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.arc(zx,yy,ri,Math.PI,0,true);ctx.stroke();
  LN(zx-ri,cy-Rz,zx-ri,cy+Rz,'#5d7f99',1.2);LN(zx+ri,cy-Rz,zx+ri,cy+Rz,'#5d7f99',1.2);
  DOT(zx,yy+ri+7,3.5,RED);TB('1',zx+7,yy+ri+11,DRED,fs+1,'left');});
 loupe(z2,function(cy){var ro=Rz*.5,ri=ro/4.5,yy=cy-Rz*.22;
  ctx.fillStyle=glass;ctx.fillRect(zx-ro,cy-Rz,ro-ri,yy-cy+Rz);ctx.fillRect(zx+ri,cy-Rz,ro-ri,yy-cy+Rz);
  ctx.fillStyle=liq;ctx.fillRect(zx-ri,cy-Rz,2*ri,yy-cy+Rz);ctx.beginPath();ctx.moveTo(zx+ro,yy);ctx.arc(zx,yy,ro,0,Math.PI,false);ctx.closePath();ctx.fill();
  ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.arc(zx,yy,ro,0,Math.PI,false);ctx.stroke();
  ctx.strokeStyle='#5d7f99';ctx.lineWidth=1.2;ctx.strokeRect(zx-ro,cy-Rz-2,ro-ri,yy-cy+Rz+2);ctx.strokeRect(zx+ri,cy-Rz-2,ro-ri,yy-cy+Rz+2);
  DOT(zx,yy+ro-7,3.5,RED);TB('2',zx+7,yy+ro-9,DRED,fs+1,'left');});
 var lx=zx+Rz+W*.025;
 TB('ménisque',lx,z1-fs*.4,INK,fs,'left');TB('r = 0,20 mm',lx,z1+fs+2,INK,fs,'left');
 TB('goutte',lx,z2-fs*.4,INK,fs,'left');TB('R = 0,90 mm',lx,z2+fs+2,INK,fs,'left');
 TB('eau savonneuse : ρ = 1010 kg/m³',W*.97,H*.07,BLUE_D,fs,'right');
 TB('(loupes : grossissements différents)',W*.97,H*.97,GREY,fs-1,'right');
 if(p<1)TB('γ = ?',lx,(z1+z2)/2+4,BLUE_D,fs+2,'left');
 if(p>0){ctx.globalAlpha=p;
  TB('p₁ − p_atm = −299 Pa',lx,z1+2*fs+10,DRED,fs,'left');TB('p₂ − p_atm = +66 Pa',lx,z2+2*fs+10,DRED,fs,'left');
  ctx.font='600 '+fs+'px system-ui';var tg='γ ≈ 29,9 mN/m';tag(tg,lx+ctx.measureText(tg).width/2+5,(z1+z2)/2,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Séparateur à hydrocarbures et tube de niveau (examen)",
   s:3,
   st:"Dans un garage, un séparateur à hydrocarbures est une cuve ouverte à l’air (par un évent) où l’eau s’accumule au fond, tandis que le gazole (d = 0,84), qui ne se mélange pas à l’eau, flotte au-dessus. Aujourd’hui, la cuve contient <b>60 cm</b> d’eau surmontés de <b>25 cm</b> de gazole. Pour surveiller le niveau, un tube transparent vertical, ouvert en haut, est raccordé au bas de la cuve : il ne contient que de l’eau (d = 1,00).<br><b>(a)</b> Quelle surpression (par rapport à l’atmosphère) le gazole exerce-t-il sur l’eau, à leur surface de séparation ?<br><b>(b)</b> Jusqu’à quelle hauteur, mesurée depuis le fond, l’eau monte-t-elle dans le tube transparent ?<br><b>(c)</b> De combien de centimètres le tube sous-estime-t-il le niveau du liquide dans la cuve ?<br><b>(d)</b> Un autre jour, l’eau du tube monte à <b>92,0 cm</b> du fond, tandis qu’une jauge plongée dans la cuve indique que le gazole affleure à <b>98,0 cm</b>. Quelle est l’épaisseur de la couche de gazole ?",
   sol:"<b>(a)</b> p_int − p_atm = ρ_gazole·g·h_g = 840 × 9,81 × 0,25 = <b>2,06·10³ Pa</b>.<br><b>(b)</b> L’eau de la cuve et celle du tube forment un seul liquide, continu et au repos : au fond, la pression est la même des deux côtés. Dans la cuve : p_fond = p_atm + ρ_g·g·(0,25) + ρ_e·g·(0,60) ; dans le tube : p_fond = p_atm + ρ_e·g·z. Donc z = 0,60 + 0,84 × 0,25 = <b>0,810 m = 81,0 cm</b>.<br><b>(c)</b> Le liquide de la cuve affleure à 60 + 25 = 85 cm : le tube indique <b>4,0 cm</b> de moins, soit h_g·(1 − d_g) = 25 × 0,16. Les 25 cm de gazole « pèsent » comme 21 cm d’eau seulement.<br><b>(d)</b> Le même raisonnement donne : écart = h_g·(1 − d_g). Ici 98,0 − 92,0 = 6,0 cm ⇒ h_g = 6,0/0,16 = <b>37,5 cm</b> (et donc 98,0 − 37,5 = 60,5 cm d’eau). L’écart entre la jauge et le tube suffit pour connaître l’épaisseur de gazole à pomper.",
   num:[{"q": "(a) Surpression à l’interface gazole-eau", "v": 2060.0, "u": "Pa", "p": {"2452": "concept", "2.06e+05": "unites"}}, {"q": "(b) Hauteur de l’eau dans le tube", "v": 81.0, "u": "cm", "p": {"85": "concept", "89.76": "formule", "60": "concept"}}, {"q": "(c) Sous-estimation du niveau", "v": 4.0, "u": "cm", "p": {"21": "formule"}}, {"q": "(d) Épaisseur de gazole", "v": 37.5, "u": "cm", "p": {"7.143": "formule", "6": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var gy=H*.92;floor(W*.02,W*.98,gy);
 var k=(gy-H*.12)/100;function Y(z){return gy-z*k;}
 var x0=W*.16,x1=W*.52,wa='rgba(55,138,221,.28)',ga='rgba(214,170,40,.45)',wv=1.2*Math.sin(t*.05);
 ctx.fillStyle=wa;ctx.fillRect(x0,Y(60),x1-x0,gy-Y(60));
 ctx.fillStyle=ga;ctx.fillRect(x0,Y(85)+wv,x1-x0,Y(60)-Y(85)-wv);
 LN(x0,Y(60),x1,Y(60),BLUE,1.6);LN(x0,Y(85)+wv,x1,Y(85)+wv,ORANGE,2);
 for(var i=0;i<5;i++){var f=((t*.004+i*.21)%1);DOT(x0+(x1-x0)*(.2+.15*i),Y(60)+f*(Y(85)-Y(60)),2,'rgba(150,110,20,.6)');}
 ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x0,Y(100));ctx.lineTo(x0,gy);ctx.lineTo(x1,gy);ctx.lineTo(x1,Y(100));ctx.stroke();
 LN(x0-4,Y(100),x1+4,Y(100),INK,3);var ev=x0+(x1-x0)*.8;LN(ev,Y(100),ev,Y(100)-H*.05,INK,3);LN(ev-7,Y(100)-H*.05,ev+3,Y(100)-H*.05,INK,3);
 TB('évent',ev-10,Y(100)-H*.025,GREY,fs-1,'right');
 TB('gazole (d = 0,84)',x0+(x1-x0)*.62,(Y(60)+Y(85))/2+4,'#8a6d0b',fs);TB('eau',x0+(x1-x0)*.62,(gy+Y(60))/2+4,BLUE_D,fs+1);
 var cx=x0+W*.035;A(cx,(gy+Y(60))/2,0,Y(60)-(gy+Y(60))/2+2,DGREEN,'',1.5);A(cx,(gy+Y(60))/2,0,gy-(gy+Y(60))/2-2,DGREEN,'',1.5);tag('60 cm',cx,(gy+Y(60))/2,DGREEN,fs);
 A(cx,(Y(60)+Y(85))/2,0,Y(85)-(Y(60)+Y(85))/2+2,ORANGE,'',1.5);A(cx,(Y(60)+Y(85))/2,0,Y(60)-(Y(60)+Y(85))/2-2,ORANGE,'',1.5);tag('25 cm',cx,(Y(60)+Y(85))/2,ORANGE,fs);
 var xt=W*.68,tw=Math.max(9,W*.014),yc=Y(4);
 ctx.fillStyle=wa;ctx.fillRect(x1,yc-4,xt-x1,8);LN(x1,yc-4,xt-tw/2,yc-4,INK,1.6);LN(x1,yc+4,xt+tw/2,yc+4,INK,1.6);
 var zt=4+(81-4)*p;ctx.fillStyle='rgba(55,138,221,.5)';ctx.fillRect(xt-tw/2,Y(zt),tw,yc+4-Y(zt));if(p>0)LN(xt-tw/2,Y(zt),xt+tw/2,Y(zt),BLUE,2);
 ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(xt-tw/2,Y(100));ctx.lineTo(xt-tw/2,yc-4);ctx.moveTo(xt+tw/2,Y(100));ctx.lineTo(xt+tw/2,yc+4);ctx.stroke();
 if(p<1)TB('?',xt,Y(55),BLUE_D,fs+3);
 var rx=xt+tw/2+4;LN(rx,Y(0),rx,Y(100),GREY,1);
 for(var z=0;z<=100;z+=10){LN(rx,Y(z),rx+(z%20?5:9),Y(z),GREY,1);if(z%20==0)TB(z==100?'100 cm':String(z),rx+12,Y(z)+4,GREY,fs-1,'left');}
 TB('tube de niveau',xt,Y(100)-14,INK,fs,'center');
 if(p>0){ctx.globalAlpha=p;var xe=xt+W*.12;LN(x1,Y(85),xe,Y(85),ORANGE,1.2,[5,4]);LN(xt+tw/2,Y(81),xe,Y(81),BLUE,1.2,[5,4]);
  tag('4,0 cm',xt+W*.2,(Y(85)+Y(81))/2,DRED,fs);tag('81,0 cm',xt-W*.075,Y(81),BLUE_D,fs);
  tag('p ≈ 2,06 kPa',x0+(x1-x0)*.62,Y(60)-1,DGREEN,fs-1);ctx.globalAlpha=1;}
}},
  {t:"Pulvérisateur de jardin sous pression (examen)",
   s:4,
   st:"Un pulvérisateur de jardin est une cuve cylindrique fermée, posée sur le sol, de <b>50 cm</b> de hauteur intérieure et de <b>20 cm</b> de diamètre intérieur. Elle contient <b>30 cm</b> d’eau ; au-dessus, l’air a été pompé jusqu’à une pression absolue de <b>2,4·10⁵ Pa</b>. Un tube plongeur descend du couvercle jusqu’au fond de la cuve ; il se prolonge par un tuyau souple jusqu’à la buse, que le jardinier tient <b>1,30 m</b> au-dessus du fond de la cuve. On néglige la viscosité et la vitesse de descente de la surface de l’eau ; l’air enfermé garde une température constante. p_atm = 1,013·10⁵ Pa ; ρ_eau = 1000 kg/m³.<br><b>(a)</b> À quelle vitesse l’eau sort-elle de la buse au début ?<br><b>(b)</b> Sans pomper à nouveau, à quel niveau d’eau dans la cuve le jet s’arrête-t-il ?<br><b>(c)</b> Quel volume d’eau (en litres) a alors été pulvérisé ?<br><b>(d)</b> Le jardinier veut vider toute la cuve (30 cm d’eau au départ) sans repomper, la buse toujours à 1,30 m. Quelle pression absolue minimale doit-il donner à l’air au départ ?",
   sol:"<b>(a)</b> Bernoulli entre la surface de l’eau (pression p de l’air, vitesse ≈ 0, hauteur h) et la buse (p_atm, vitesse v, hauteur 1,30 m) : p + ρgh = p_atm + ρg·(1,30) + ½ρv² ⇒ v = √[2(p − p_atm)/ρ − 2g(1,30 − h)]. Au début : v₀ = √[2 × 1,387·10⁵/1000 − 2 × 9,81 × 1,00] = √(277,4 − 19,6) = <b>16,1 m/s</b>. La buse est plus haute que l’eau : le terme de hauteur se SOUSTRAIT.<br><b>(b)</b> Quand l’eau descend, la couche d’air s’allonge et sa pression baisse (température constante : p·V = constante ; à section fixe, p × hauteur d’air = 2,4·10⁵ × 0,20). Le jet s’arrête quand la surpression de l’air compense juste la hauteur à monter : p(h) − p_atm = ρg(1,30 − h), avec p(h) = 2,4·10⁵ × 0,20/(0,50 − h). Pose u = 0,50 − h (hauteur de la couche d’air) : 48 000/u = 1,013·10⁵ + 9810 × (0,80 + u) ⇒ 9810·u² + 109 148·u − 48 000 = 0 ⇒ u = 0,424 m (l’autre racine est négative : une seule solution physique). Le jet s’arrête quand il reste <b>h ≈ 7,6 cm</b> d’eau (l’air est alors à 1,13·10⁵ Pa).<br><b>(c)</b> Section de la cuve : π × 0,10² = 3,14·10⁻² m². Volume sorti : 3,14·10⁻² × (0,30 − 0,076) = 7,0·10⁻³ m³ = <b>7,0 L</b>, sur les 9,4 L de départ.<br><b>(d)</b> Cuve vide, l’air occupe les 50 cm et doit encore pousser l’eau jusqu’à la buse : p_fin ≥ p_atm + ρg·(1,30) = 1,013·10⁵ + 12 753 = 1,141·10⁵ Pa. Au départ, il n’occupait que 20 cm : p_départ = 1,141·10⁵ × 0,50/0,20 = <b>2,85·10⁵ Pa</b> (absolue).",
   num:[{"q": "(a) Vitesse au début v₀", "v": 16.1, "u": "m/s", "p": {"16.66": "formule", "17.23": "signe", "21.46": "concept"}}, {"q": "(b) Niveau d’arrêt du jet", "v": 7.64, "u": "cm", "p": {"2.616": "formule"}}, {"q": "(c) Volume pulvérisé", "v": 7.03, "u": "L", "p": {"9.425": "concept", "28.1": "formule"}}, {"q": "(d) Pression initiale minimale", "v": 285.0, "u": "kPa", "p": {"114.1": "concept", "45.62": "formule"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var gy=H*.9,k=Math.min(H*.0048,W*.0042);
 floor(W*.01,W*.99,gy);
 var ox=W*.68,tw=Math.max(W*.12,52),tt=gy-50*k,wl=gy-30*k;
 ctx.fillStyle='rgba(55,138,221,.28)';ctx.fillRect(ox,wl,tw,gy-wl);
 ctx.fillStyle='rgba(220,226,232,.6)';ctx.fillRect(ox,tt,tw,wl-tt);
 ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(ox,tt,tw,gy-tt,6);ctx.stroke();
 LN(ox,wl,ox+tw,wl,BLUE,2);LN(ox-3,tt,ox+tw+3,tt,INK,4);
 var hx=ox+tw*.28;LN(hx,tt,hx,tt-H*.08,INK,3);LN(hx-tw*.16,tt-H*.08,hx+tw*.16,tt-H*.08,INK,4);
 var dx=ox+tw*.72;LN(dx,tt-H*.03,dx,gy-3*k,'#555',2.6);DOT(dx,gy-3*k,2.5,'#555');
 TB('air',ox+tw*.45,(tt+wl)/2+4,GREY,fs);tag('30 cm',ox+tw*.42,(wl+gy)/2,BLUE_D,fs);
 if(W>=520)TB('tube plongeur',ox+tw+8,(tt+gy)/2,GREY,fs-1,'left');
 var nx=W*.2,ny=gy-130*k,px0=W*.38,hip=gy-90*k,sh=gy-145*k,hd=gy-163*k,lx=px0-W*.04,ly=gy-112*k;
 ctx.strokeStyle='#2f6b3a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(dx,tt-H*.03);ctx.bezierCurveTo(dx,tt-H*.12,W*.52,gy-4,px0+W*.04,gy-40*k);ctx.lineTo(lx,ly);ctx.stroke();
 ctx.strokeStyle='#3d3d3a';ctx.lineWidth=4;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(px0+10,gy);ctx.lineTo(px0,hip);ctx.lineTo(px0-12,gy);ctx.stroke();
 ctx.strokeStyle=GREEN;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(px0,hip);ctx.lineTo(px0,sh);ctx.stroke();
 DOT(px0,hd,Math.max(7,14*k),'#f2d3b5');DOT(px0,hd,Math.max(7,14*k),INK,false);
 ctx.strokeStyle='#f2d3b5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(px0,sh+6);ctx.lineTo(lx,ly);ctx.stroke();DOT(lx,ly,3.5,'#e9b994');
 LN(lx,ly,nx,ny,'#555',3);DOT(nx,ny,3.5,INK);
 for(var i=0;i<16;i++){var ph=((i*.137+t*.012)%1),sp=(i%4-1.5)*.05;var x=nx-ph*W*.17,y=ny-ph*(.25+sp)*H*.5+ph*ph*H*.55;if(y<gy-2&&x>2)DOT(x,y,1.8+(i%3)*.5,BLUE);}
 for(var j=0;j<3;j++){var bx=W*(.04+.05*j);ctx.fillStyle=j%2?DGREEN:GREEN;ctx.beginPath();ctx.arc(bx,gy-2,H*.05,Math.PI,0);ctx.fill();}
 var dv=W*.27;LN(nx+6,ny,dv+6,ny,GREY,1,[4,4]);A(dv,gy-2,0,ny-gy+4,DGREEN,'',1.6);A(dv,ny+2,0,gy-ny-4,DGREEN,'',1.6);tag('1,30 m',dv,(gy+ny)/2,DGREEN,fs);
 TB('cuve : Ø int. 20 cm, hauteur 50 cm',W*.97,H*.07,INK,fs,'right');TB('air enfermé : 2,4·10⁵ Pa (absolue)',W*.97,H*.07+fs+6,INK,fs,'right');TB('p_atm = 1,013·10⁵ Pa',W*.97,H*.07+2*fs+12,GREY,fs,'right');
 if(p>0){ctx.globalAlpha=p;var ys=gy-7.6*k;LN(ox,ys,ox+tw,ys,DRED,1.4,[4,3]);
  tag('v₀ ≈ 16,1 m/s',Math.max(nx,W*.12),ny-H*.1,DRED,fs+1);ctx.font='600 '+fs+'px system-ui';var t1='arrêt à 7,6 cm · 7,0 L sortis',t2='vider tout : 2,85·10⁵ Pa au départ',w1=ctx.measureText(t1).width,w2=ctx.measureText(t2).width;
  tag(t1,Math.min(ox+tw/2-W*.06,W*.97-w1/2-5),tt-H*.15,DRED,fs);tag(t2,Math.min(ox+tw/2-W*.1,W*.97-w2/2-5),tt-H*.15-fs*1.9,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Osmose : concentration d’une solution de CaCl₂ (examen)",
   s:2,
   st:"On veut préparer une solution aqueuse de chlorure de calcium CaCl₂ (totalement dissocié en ions) dont la pression osmotique, par rapport à l’eau pure, vaut <b>300 kPa</b> à <b>20 °C</b>. Quelle concentration de CaCl₂ faut-il ? (R = 8,314 J/(mol·K))<br><b>A.</b> 0,123 mol/L<br><b>B.</b> 0,0410 mol/L<br><b>C.</b> 0,369 mol/L<br><b>D.</b> 0,0615 mol/L",
   sol:"<b>B.</b> Loi de van ’t Hoff : π = i·c·R·T, avec i = 3 (CaCl₂ → Ca²⁺ + 2 Cl⁻) et T = 293,15 K. c = π/(iRT) = 3,00·10⁵/(3 × 8,314 × 293,15) = 41,0 mol/m³ = <b>0,0410 mol/L</b>. Pièges : <b>A</b> oublie la dissociation (i = 1) ; <b>C</b> multiplie par i au lieu de diviser (c = i·π/RT) : or plus le sel libère de particules, MOINS il en faut ; <b>D</b> compte 2 particules au lieu de 3, comme si les deux ions chlorure restaient liés.",
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var aw=Math.max(28,Math.min(W*.1,56)),yB=H*.82-aw*.8,xl=W*.3,xr=W*.6,yt=H*.2,hL=H*.44,hR=H*.32;
 var wa='rgba(55,138,221,.22)';
 ctx.fillStyle=wa;ctx.fillRect(xl-aw/2,hL,aw,yB-hL);ctx.fillRect(xr-aw/2,hR,aw,yB-hR);ctx.fillRect(xl-aw/2,yB,xr-xl+aw,aw*.8);
 ctx.strokeStyle=INK;ctx.lineWidth=2.4;
 ctx.beginPath();ctx.moveTo(xl-aw/2,yt);ctx.lineTo(xl-aw/2,yB+aw*.8);ctx.lineTo(xr+aw/2,yB+aw*.8);ctx.lineTo(xr+aw/2,yt);ctx.stroke();
 ctx.beginPath();ctx.moveTo(xl+aw/2,yt);ctx.lineTo(xl+aw/2,yB);ctx.lineTo(xr-aw/2,yB);ctx.lineTo(xr-aw/2,yt);ctx.stroke();
 LN(xl-aw/2,hL,xl+aw/2,hL,BLUE,2);LN(xr-aw/2,hR,xr+aw/2,hR,BLUE,2);
 var mx=(xl+xr)/2;LN(mx,yB,mx,yB+aw*.8,VIOLET,3,[5,4]);
 for(var i=0;i<18;i++){var x=xr-aw/2+6+((i*37)%100)/100*(aw-12),y=hR+8+((i*53)%100)/100*(yB+aw*.6-hR-8);if(x>mx||y<yB){if(i%3==0)DOT(x,y,3.2,ORANGE);else DOT(x,y,2.2,GREEN);}}
 for(var j=0;j<3;j++){var ph=((t*.01+j/3)%1);var y2=yB+aw*(.2+.2*j);A(mx-aw*.45+ph*aw*.9-6,y2,10,0,BLUE_D,'',1.6);}
 var dx=xr+aw/2+W*.05;LN(xl+aw/2,hL,dx+4,hL,GREY,1,[4,4]);LN(xr+aw/2,hR,dx+4,hR,GREY,1,[4,4]);
 A(dx,(hL+hR)/2,0,hR-(hL+hR)/2+2,DGREEN,'',1.6);A(dx,(hL+hR)/2,0,hL-(hL+hR)/2-2,DGREEN,'',1.6);TB('Δh',dx+6,(hL+hR)/2+4,DGREEN,fs+1,'left');
 TB('eau pure',xl,yt-6,BLUE_D,fs+1);TB('CaCl₂',xr,yt-6,DRED,fs+1);
 TB('membrane',mx,yB-6,VIOLET,fs);
 TB('● Ca²⁺',xr+aw/2+W*.04,H*.62,ORANGE,fs,'left');TB('● Cl⁻',xr+aw/2+W*.04,H*.62+fs+6,GREEN,fs,'left');
 TB('π = 300 kPa à 20 °C : c = ?',W*.03,H*.07,INK,fs+1,'left');
 if(p>0){ctx.globalAlpha=p;tag('c = π/(iRT), i = 3 → 0,0410 mol/L',W*.5,H*.93,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Mélasse pompée dans une conduite en pente (examen)",
   s:3,
   st:"Dans une sucrerie, une pompe placée au pied d’une conduite envoie de la mélasse (ρ = 1400 kg/m³, η = 6,0 Pa·s) vers une cuve de stockage. La conduite est rectiligne, de <b>10 cm</b> de diamètre intérieur, et monte avec une pente de <b>4,0°</b> par rapport à l’horizontale. En service normal, le débit vaut <b>2,0 L/s</b>. La mélasse sort dans la cuve à la pression atmosphérique, avec la même vitesse qu’à l’entrée de la conduite.<br><b>(a)</b> Calcule le nombre de Reynolds au débit normal : peut-on utiliser la loi de Poiseuille ?<br><b>(b)</b> Au débit normal, quelle perte de pression due à la viscosité y a-t-il par mètre de conduite ?<br><b>(c)</b> Quelle pression faut-il, par mètre de conduite, pour faire monter la mélasse ?<br><b>(d)</b> La conduite mesure <b>50 m</b> et la pompe peut créer au maximum une surpression de <b>4,0 bar</b> à l’entrée de la conduite. Quel débit maximal (en L/s) peut-elle obtenir ?<br><b>(e)</b> À ce débit maximal, quel pourcentage de la puissance que la pompe transmet à la mélasse sert à l’élever ?",
   sol:"<b>(a)</b> Q = 2,0·10⁻³ m³/s ; v = Q/(πr²) = 2,0·10⁻³/(π × 0,050²) = 0,255 m/s ; Re = ρ·v·D/η = 1400 × 0,255 × 0,10/6,0 = <b>5,9</b> : écoulement très laminaire, Poiseuille s’applique.<br><b>(b)</b> Δp/L = 8ηQ/(πr⁴) = 8 × 6,0 × 2,0·10⁻³/(π × 0,050⁴) = <b>4,89·10³ Pa/m</b>.<br><b>(c)</b> Sur 1 m de conduite, on monte de sin 4,0° = 0,0698 m : ρ·g·sin α = 1400 × 9,81 × 0,0698 = <b>958 Pa/m</b> (ce terme ne dépend pas du débit).<br><b>(d)</b> Bernoulli avec perte de charge (mêmes vitesses aux deux bouts) : Δp_pompe = L·(8ηQ/(πr⁴) + ρg·sin α). Avec 4,0·10⁵ Pa sur 50 m : 8000 Pa/m = 8ηQ/(πr⁴) + 958 ⇒ 8ηQ/(πr⁴) = 7042 Pa/m ⇒ Q_max = 7042 × π × 0,050⁴/(8 × 6,0) = 2,88·10⁻³ m³/s = <b>2,88 L/s</b>. (Re monte à 8,6 : toujours laminaire.)<br><b>(e)</b> Puissance de la pompe : Δp·Q = 4,0·10⁵ × 2,88·10⁻³ = 1,15 kW. La part qui élève la mélasse vaut 958/8000 = <b>12 %</b> ; les 88 % restants sont dissipés par la viscosité (en chaleur).",
   num:[{"q": "(a) Nombre de Reynolds", "v": 5.94, "u": "", "p": {"2.971": "formule"}}, {"q": "(b) Perte visqueuse par mètre", "v": 4890.0, "u": "Pa/m", "p": {"305.6": "formule"}}, {"q": "(c) Pression de montée par mètre", "v": 958.0, "u": "Pa/m", "p": {"1.37e+04": "trigo"}}, {"q": "(d) Débit maximal", "v": 2.88, "u": "L/s", "p": {"3.272": "concept", "46.09": "formule"}}, {"q": "(e) Part pour élever la mélasse", "v": 12.0, "u": "%", "p": {"88.02": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,mel='rgba(110,60,20,.55)';
 var x0=W*.14,y0=H*.84,x1=W*.8,y1=H*.36,ang=Math.atan2(y0-y1,x1-x0),c=Math.cos(ang),s=Math.sin(ang),hw=Math.max(5,H*.025);
 ctx.fillStyle='#e9efe2';ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,y0+hw+6);ctx.lineTo(x0,y0+hw+6);ctx.lineTo(x1,y1+hw+6);ctx.lineTo(W,y1+hw+6);ctx.lineTo(W,H);ctx.closePath();ctx.fill();
 LN(0,y0+hw+6,x0,y0+hw+6,'#8aa070',2);LN(x0,y0+hw+6,x1,y1+hw+6,'#8aa070',2);LN(x1,y1+hw+6,W,y1+hw+6,'#8aa070',2);
 function P(u,o){return {x:x0+u*(x1-x0)+o*s,y:y0+u*(y1-y0)+o*c};}
 var a=P(0,-hw),b=P(1,-hw),a2=P(0,hw),b2=P(1,hw);
 ctx.fillStyle=mel;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(b2.x,b2.y);ctx.lineTo(a2.x,a2.y);ctx.closePath();ctx.fill();
 LN(a.x,a.y,b.x,b.y,INK,2.2);LN(a2.x,a2.y,b2.x,b2.y,INK,2.2);
 for(var i=0;i<14;i++){var u=((i/14)+t*.0015)%1,q=P(u,((i*.53)%1-.5)*hw*1.2);DOT(q.x,q.y,2.2,'#f3d9a8');}
 var pr=Math.max(12,H*.06);DOT(x0-pr*.6,y0,pr,'#e9eef4');DOT(x0-pr*.6,y0,pr,INK,false);
 for(var j=0;j<3;j++){var aa=t*.07+j*2.094;LN(x0-pr*.6,y0,x0-pr*.6+pr*.7*Math.cos(aa),y0+pr*.7*Math.sin(aa),BLUE_D,2.5);}
 TB('pompe',x0-pr*.6,y0-pr-6,GREY,fs);
 var sx=x1,sw=Math.max(40,W*.13),st=y1-H*.26,sb=y1+hw+6;
 ctx.fillStyle='#eef1f5';ctx.fillRect(sx,st,sw,sb-st);ctx.fillStyle=mel;ctx.fillRect(sx,st+(sb-st)*.45,sw,(sb-st)*.55);
 ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.strokeRect(sx,st,sw,sb-st);
 ctx.beginPath();ctx.moveTo(sx-4,st);ctx.lineTo(sx+sw/2,st-H*.07);ctx.lineTo(sx+sw+4,st);ctx.stroke();
 TB('cuve',sx+sw/2,st+(sb-st)*.3,GREY,fs);
 LN(x0,y0+hw+6,x0+W*.2,y0+hw+6,GREY,1,[4,4]);arcA({x:x0,y:y0+hw+6},W*.14,-ang,0,'',GREY);TB('α = 4,0°',x0+W*.15,y0+hw-H*.01,INK,fs,'left');
 TB('(pente exagérée sur le dessin)',W*.97,H*.97,GREY,fs-1,'right');
 var m=P(.45,-hw-H*.07);tag('D = 10 cm · Q = 2,0 L/s',m.x,m.y,INK,fs);
 TB('mélasse : ρ = 1400 kg/m³, η = 6,0 Pa·s',W*.03,H*.08,'#6e3c14',fs+1,'left');
 TB('pompe : surpression max 4,0 bar · conduite de 50 m',W*.03,H*.08+fs+7,BLUE_D,fs,'left');
 if(p>0){ctx.globalAlpha=p;var m2=P(.6,hw+H*.08);tag('Q_max ≈ 2,88 L/s · 12 % pour monter',m2.x,m2.y,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Dialyseur à fibres creuses (examen)",
   s:3,
   st:"Dans un rein artificiel (dialyseur), le sang du patient arrive avec un débit de <b>300 mL/min</b> et se partage également entre <b>15 000</b> fibres creuses parallèles, de diamètre intérieur <b>200 µm</b> et de longueur <b>24 cm</b>. Le liquide de dialyse circule à l’extérieur des fibres, en sens inverse. On traite le sang comme un fluide de viscosité η = 3,5·10⁻³ Pa·s, en écoulement laminaire.<br><b>(a)</b> Calcule la chute de pression du sang entre l’entrée et la sortie des fibres.<br><b>(b)</b> Des caillots bouchent un quart des fibres. Si le débit total reste le même, que devient cette chute de pression ?<br>On revient au dialyseur neuf (toutes les fibres ouvertes).<br><b>(c)</b> À quelle vitesse moyenne le sang avance-t-il dans une fibre (en cm/s) ?<br><b>(d)</b> Combien de temps le sang reste-t-il dans une fibre ?<br><b>(e)</b> Quel volume de sang (en mL) se trouve en permanence dans l’ensemble des fibres ?",
   sol:"<b>(a)</b> Q = 300 mL/min = 5,0·10⁻⁶ m³/s. Les fibres sont en parallèle : la chute de pression est celle d’UNE fibre, traversée par q = Q/N = 5,0·10⁻⁶/15 000 = 3,33·10⁻¹⁰ m³/s. Poiseuille (r = 1,0·10⁻⁴ m) : Δp = 8ηℓq/(πr⁴) = 8 × 3,5·10⁻³ × 0,24 × 3,33·10⁻¹⁰/(π × (1,0·10⁻⁴)⁴) = <b>7,13·10³ Pa</b> (≈ 53 mmHg). Viscosité constante : le sang n’est pas tout à fait newtonien, mais dans une fibre il est fortement cisaillé (≈ 4v/r ≈ 400 s⁻¹) et sa viscosité varie alors peu ; c’est une bonne approximation.<br><b>(b)</b> Il reste 11 250 fibres : chacune reçoit q′ = Q/11 250 = (4/3)·q, et Δp ∝ q ⇒ Δp′ = 7,13 × 4/3 = <b>9,51 kPa</b>. (Avec les résistances : N fibres en parallèle valent R₁/N ; avec 3N/4 fibres, la résistance est multipliée par 4/3.)<br><b>(c)</b> Section totale des fibres : N·πr² = 15 000 × π × (1,0·10⁻⁴)² = 4,71·10⁻⁴ m². v = Q/(N·πr²) = <b>1,06 cm/s</b> : en se partageant entre les fibres, le sang ralentit fortement.<br><b>(d)</b> t = ℓ/v = 0,24/0,0106 = <b>22,6 s</b> : c’est le temps disponible pour les échanges avec le liquide de dialyse.<br><b>(e)</b> V = N·πr²·ℓ = 4,71·10⁻⁴ × 0,24 = 1,13·10⁻⁴ m³ = <b>113 mL</b> (on retrouve Q·t = 5,0·10⁻⁶ × 22,6 s).",
   num:[{"q": "(a) Chute de pression Δp", "v": 7.13, "u": "kPa", "p": {"1.07e+05": "formule", "0.4456": "formule"}}, {"q": "(b) Δp avec ¼ des fibres bouchées", "v": 9.51, "u": "kPa", "p": {"5.348": "concept", "8.913": "concept"}}, {"q": "(c) Vitesse dans une fibre", "v": 1.06, "u": "cm/s", "p": {"1.592e+04": "formule", "0.2653": "formule"}}, {"q": "(d) Temps de passage", "v": 22.6, "u": "s"}, {"q": "(e) Volume de sang dans les fibres", "v": 113.0, "u": "mL", "p": {"0.00754": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var cx=W*.34,hw=Math.max(W*.07,26),yt=H*.2,yb=H*.8,cap=H*.07;
 var gr=ctx.createLinearGradient(cx-hw,0,cx+hw,0);gr.addColorStop(0,'#dfe8f1');gr.addColorStop(.5,'#f8fbfd');gr.addColorStop(1,'#cfdbe6');
 ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(cx-hw,yt,2*hw,yb-yt,6);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.stroke();
 ctx.fillStyle='rgba(55,138,221,.12)';ctx.fillRect(cx-hw+3,yt+3,2*hw-6,yb-yt-6);
 ctx.fillStyle='#fbe9e9';ctx.beginPath();ctx.moveTo(cx-hw,yt);ctx.lineTo(cx-hw*.25,yt-cap);ctx.lineTo(cx+hw*.25,yt-cap);ctx.lineTo(cx+hw,yt);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(cx-hw,yb);ctx.lineTo(cx-hw*.25,yb+cap);ctx.lineTo(cx+hw*.25,yb+cap);ctx.lineTo(cx+hw,yb);ctx.closePath();ctx.fill();ctx.stroke();
 var nf=7;for(var i=0;i<nf;i++){var x=cx-hw*.75+i*(1.5*hw/(nf-1)),bou=(p>0&&(i==1||i==5));
  LN(x,yt,x,yb,bou?'#9aa0a6':'#d98c8b',2,bou?[4,3]:null);
  if(!bou)for(var j=0;j<3;j++){var ph=((j/3+t*.0012+i*.07)%1);DOT(x,yt+ph*(yb-yt),2,DRED);}}
 LN(cx-4,yt-cap,cx-4,H*.03,INK,2);LN(cx+4,yt-cap,cx+4,H*.03,INK,2);LN(cx-4,yb+cap,cx-4,H*.97,INK,2);LN(cx+4,yb+cap,cx+4,H*.97,INK,2);
 for(var k=0;k<3;k++){var f=((k/3+t*.02)%1);DOT(cx,H*.03+f*(yt-cap-H*.03),2.4,DRED);DOT(cx,yb+cap+f*(H*.97-yb-cap),2.4,DRED);}
 A(cx-hw*.55,H*.04,0,H*.08,DRED,'',2);TB('sang',cx-hw*.55-6,H*.08,DRED,fs,'right');
 var pt=yt+H*.06,pb=yb-H*.06,pe=cx+hw+W*.08;
 LN(cx+hw,pt-4,pe,pt-4,INK,2);LN(cx+hw,pt+4,pe,pt+4,INK,2);LN(cx+hw,pb-4,pe,pb-4,INK,2);LN(cx+hw,pb+4,pe,pb+4,INK,2);
 A(cx+hw+4,pt-12,W*.06,0,BLUE_D,'',1.8);A(pe-4,pb+13,-W*.06,0,BLUE_D,'',1.8);
 for(var q=0;q<3;q++){var f2=((q/3+t*.006)%1);A(cx+hw*.92,yb-H*.05-f2*(yb-yt-H*.1),0,-9,BLUE_D,'',1.3);}
 TB('dialysat',pe+4,pt-8,BLUE_D,fs,'left');TB('dialysat',pe+4,pb+fs+6,BLUE_D,fs,'left');
 var lx=cx-hw-W*.035;LN(cx-hw,yt,lx-4,yt,GREY,1,[3,3]);LN(cx-hw,yb,lx-4,yb,GREY,1,[3,3]);
 A(lx,(yt+yb)/2,0,yt-(yt+yb)/2+2,GREY,'',1.5);A(lx,(yt+yb)/2,0,yb-(yt+yb)/2-2,GREY,'',1.5);TB('ℓ = 24 cm',lx-5,(yt+yb)/2+4,INK,fs,'right');
 var dx=Math.max(pe+W*.02,W*.58),dy=H*.36;
 TB('300 mL/min',dx,dy,DRED,fs+1,'left');TB('15 000 fibres',dx,dy+fs+7,INK,fs,'left');TB('Ø int. 200 µm',dx,dy+2*fs+13,INK,fs,'left');TB('η = 3,5 mPa·s',dx,dy+3*fs+19,GREY,fs,'left');
 if(p>0){ctx.globalAlpha=p;var ry=dy+4*fs+34;
  TB('Δp ≈ 7,1 kPa',dx,ry,DGREEN,fs,'left');TB('¼ bouchées : 9,5 kPa',dx,ry+fs+7,DGREEN,fs,'left');TB('v ≈ 1,06 cm/s · t ≈ 23 s',dx,ry+2*fs+14,DGREEN,fs,'left');TB('V ≈ 113 mL',dx,ry+3*fs+21,DGREEN,fs,'left');ctx.globalAlpha=1;}
}},
  {t:"Bonbonne de Mariotte et fermenteur (examen)",
   s:3,
   st:"Un brasseur ajoute du sirop de sucre dilué (ρ = 1100 kg/m³, peu visqueux) dans une cuve de fermentation fermée, où le CO₂ maintient une surpression de <b>2,0 kPa</b> au-dessus du liquide. Le sirop vient d’une bonbonne rigide, posée plus haut et bouchée hermétiquement. Le bouchon est traversé par un tube d’entrée d’air, ouvert à l’air libre en haut, dont l’extrémité inférieure E plonge dans le sirop. Au bas de la bonbonne, un robinet est prolongé par un tuyau large, terminé par un court embout de section intérieure <b>3,0 mm²</b> qui débouche dans le gaz de la cuve, au point S. On néglige la viscosité, ainsi que la vitesse du sirop dans la bonbonne et dans le tuyau large.<br><b>(a)</b> Quelle hauteur minimale de E au-dessus de S faut-il pour que le sirop puisse couler ?<br><b>(b)</b> En réalité, S est <b>70 cm</b> plus bas que E. À quelle vitesse le sirop sort-il en S ?<br><b>(c)</b> Combien de temps faut-il pour verser <b>1,5 L</b> de sirop (la surface du sirop reste au-dessus de E) ?<br><b>(d)</b> Le brasseur retire le tube d’air et débouche la bonbonne : la surface du sirop, à l’air libre, est alors <b>25 cm</b> au-dessus de l’ancienne position de E. Quelle est la vitesse de sortie en S juste après ? Pourquoi le montage avec le tube d’air est-il plus pratique ?",
   sol:"Clé du montage (vase de Mariotte) : tant que de l’air entre par le tube, la pression en E reste égale à p_atm, quel que soit le niveau du sirop. Le débit est donc constant.<br><b>(a)</b> Bernoulli de E (p_atm, v ≈ 0) à S (p_atm + 2,0 kPa, vitesse v_S), S étant H plus bas : ½ρv_S² = ρgH − 2000 Pa. Il faut ρgH &gt; 2000 Pa ⇒ H_min = 2000/(1100 × 9,81) = <b>18,5 cm</b>.<br><b>(b)</b> v_S = √[2(gH − Δp/ρ)] = √[2 × (9,81 × 0,70 − 2000/1100)] = √(2 × 5,05) = <b>3,18 m/s</b>.<br><b>(c)</b> Q = s·v_S = 3,0·10⁻⁶ × 3,18 = 9,53·10⁻⁶ m³/s ; t = 1,5·10⁻³/9,53·10⁻⁶ = <b>157 s</b> (2 min 37 s).<br><b>(d)</b> Sans tube d’air, c’est la surface libre (à p_atm) qui sert de départ, 0,70 + 0,25 = 0,95 m au-dessus de S : v_S = √[2 × (9,81 × 0,95 − 1,82)] = √15,0 = <b>3,87 m/s</b>. Plus rapide au début… mais la surface descend pendant la vidange, donc la vitesse et le débit diminuent sans cesse. Avec le tube d’air, la vitesse reste 3,18 m/s tant que la surface est au-dessus de E : le dosage est régulier.<br>Remarque : négliger la viscosité est raisonnable ici, car le sirop est dilué et la partie étroite se limite à un court embout. Un sirop épais dans un tuyau fin sur toute sa longueur coulerait beaucoup moins vite.",
   num:[{"q": "(a) Hauteur minimale", "v": 18.5, "u": "cm", "p": {"20.39": "concept"}}, {"q": "(b) Vitesse en S", "v": 3.18, "u": "m/s", "p": {"3.706": "concept", "4.168": "signe", "2.247": "formule"}}, {"q": "(c) Durée pour 1,5 L", "v": 157, "u": "s", "p": {"2.622": "unites", "134.9": "concept"}}, {"q": "(d) Vitesse sans tube d’air", "v": 3.87, "u": "m/s", "p": {"4.317": "concept", "3.178": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,sir='rgba(190,120,30,.40)';
 var gy=H*.92;floor(W*.01,W*.99,gy);
 var tb=H*.52;LN(W*.03,tb,W*.34,tb,INK,4);LN(W*.06,tb,W*.06,gy,INK,3);LN(W*.31,tb,W*.31,gy,INK,3);
 var bx=W*.08,bw=W*.2,bt=H*.14,ys=H*.22,yP=H*.36;
 ctx.fillStyle='#f4f6f8';ctx.beginPath();ctx.roundRect(bx,bt,bw,tb-bt,10);ctx.fill();
 ctx.fillStyle=sir;ctx.fillRect(bx+2,ys,bw-4,tb-ys-2);LN(bx+2,ys,bx+bw-2,ys,ORANGE,2);
 ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.roundRect(bx,bt,bw,tb-bt,10);ctx.stroke();
 ctx.fillStyle='#5b4a3a';ctx.fillRect(bx+bw*.3,bt-H*.03,bw*.4,H*.035);
 var vx=bx+bw*.45;LN(vx,H*.05,vx,yP,'#7f8790',3);TB('air',vx,H*.05-3,GREY,fs-1);
 for(var i=0;i<3;i++){var ph=((t*.012+i/3)%1);DOT(vx+3*Math.sin(ph*9),yP-ph*(yP-ys),2.6,'#fff');DOT(vx+3*Math.sin(ph*9),yP-ph*(yP-ys),2.6,GREY,false);}
 DOT(vx,yP,4,RED);TB('E',vx-8,yP+4,DRED,fs+1,'right');
 var tx=bx+bw,ty=tb-H*.04;LN(tx,ty,tx+W*.03,ty,INK,4);
 var fx=W*.58,fw=W*.3,ft=H*.44,yS=H*.6;
 var yE=yS-H*.05;ctx.strokeStyle=ORANGE;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(tx+W*.03,ty);ctx.bezierCurveTo(W*.46,ty,W*.5,ft-H*.12,fx+fw*.3,ft-H*.04);ctx.lineTo(fx+fw*.3,yE);ctx.stroke();
 ctx.fillStyle='#f4f6f8';ctx.beginPath();ctx.roundRect(fx,ft,fw,gy-ft,12);ctx.fill();
 ctx.fillStyle='rgba(214,170,40,.35)';ctx.fillRect(fx+2,H*.7,fw-4,gy-H*.7-2);
 ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.roundRect(fx,ft,fw,gy-ft,12);ctx.stroke();
 for(var b=0;b<5;b++){var ph2=((t*.008+b/5)%1);DOT(fx+fw*(.55+.08*Math.sin(b*2)),H*.7+(gy-H*.7)*(1-ph2)-4,1.8,'#fff');}
 if(W<520){TB('CO₂',fx+fw*.68,ft+H*.07,INK,fs);TB('+2,0 kPa',fx+fw*.68,ft+H*.07+fs+3,INK,fs);}else TB('CO₂ : +2,0 kPa',fx+fw*.65,ft+H*.08,INK,fs);
 LN(fx+fw*.3,ft-2,fx+fw*.3,yE,ORANGE,7);ctx.fillStyle=ORANGE;ctx.beginPath();ctx.moveTo(fx+fw*.3-3.5,yE);ctx.lineTo(fx+fw*.3+3.5,yE);ctx.lineTo(fx+fw*.3+1.2,yS);ctx.lineTo(fx+fw*.3-1.2,yS);ctx.closePath();ctx.fill();DOT(fx+fw*.3,yS,4,RED);TB('S',fx+fw*.3+8,yS+4,DRED,fs+1,'left');
 var dph=((t*.03)%1);DOT(fx+fw*.3,yS+dph*(H*.7-yS),2.4,ORANGE);
 var dx=W*.94;LN(vx+6,yP,dx+4,yP,GREY,1,[4,4]);LN(fx+fw*.3+6,yS,dx+4,yS,GREY,1,[4,4]);
 A(dx,(yP+yS)/2,0,yP-(yP+yS)/2+2,DGREEN,'',1.6);A(dx,(yP+yS)/2,0,yS-(yP+yS)/2-2,DGREEN,'',1.6);tag('70 cm',dx-W*.03,(yP+yS)/2,DGREEN,fs);
 tag('embout en S : 3,0 mm²',W*.47,ft-H*.13,ORANGE,fs);
 TB('sirop dilué : ρ = 1100 kg/m³',W*.36,H*.07,'#8a5a14',fs+1,'left');
 if(p>0){ctx.globalAlpha=p;tag('débouchée : 3,87 m/s',bx+bw/2,bt+H*.03,DRED,fs-1);tag('v_S ≈ 3,18 m/s · H_min ≈ 18,5 cm',fx+fw*.5,gy-H*.05,DGREEN,fs-1);ctx.globalAlpha=1;}
}},
  {t:"Circulation extracorporelle (examen)",
   s:4,
   st:"Pendant une opération à cœur ouvert, une machine de circulation extracorporelle remplace le cœur. Sa pompe envoie le sang à travers l’oxygénateur (résistance R_ox = 2,0·10⁸ Pa·s/m³), puis la canule artérielle (R_c = 0,8·10⁸ Pa·s/m³). Le sang irrigue ensuite deux territoires en parallèle, le haut du corps (R_H = 4,5·10⁸ Pa·s/m³) et le bas du corps (R_B = 3,0·10⁸ Pa·s/m³), puis revient à la pompe. Au départ, le débit vaut <b>4,2 L/min</b>. On traite le sang comme un fluide newtonien en écoulement laminaire.<br><b>(a)</b> Calcule la résistance hydraulique totale du circuit.<br><b>(b)</b> Quel débit (en L/min) irrigue le haut du corps ?<br><b>(c)</b> Quelle différence de pression la pompe crée-t-elle (en kPa) ?<br><b>(d)</b> Pour opérer l’aorte, le chirurgien clampe (ferme complètement) la circulation du bas du corps. La pompe garde la même différence de pression. Quel débit total circule alors ?<br><b>(e)</b> Par quel facteur le clampage multiplie-t-il le débit du haut du corps ?",
   sol:"<b>(a)</b> Les deux territoires sont en parallèle : R_HB = R_H·R_B/(R_H + R_B) = (4,5 × 3,0/7,5)·10⁸ = 1,8·10⁸ Pa·s/m³. Le reste est en série : R_tot = 2,0 + 0,8 + 1,8 = <b>4,6·10⁸ Pa·s/m³</b>.<br><b>(b)</b> Les deux branches subissent la même différence de pression, donc le débit se partage à l’inverse des résistances : Q_H = Q·R_B/(R_H + R_B) = 4,2 × 3,0/7,5 = <b>1,68 L/min</b> (le bas du corps, moins résistant, reçoit les 2,52 L/min restants).<br><b>(c)</b> Q = 4,2·10⁻³/60 = 7,0·10⁻⁵ m³/s ; Δp = R_tot·Q = 4,6·10⁸ × 7,0·10⁻⁵ = 3,22·10⁴ Pa = <b>32,2 kPa</b> (≈ 242 mmHg). L’oxygénateur à lui seul en « consomme » 2,0/4,6 = 43 %.<br><b>(d)</b> Le bas du corps ne laisse plus rien passer : il reste R_ox + R_c + R_H en série = 7,3·10⁸ Pa·s/m³. Q′ = Δp/R′ = 3,22·10⁴/7,3·10⁸ = 4,41·10⁻⁵ m³/s = <b>2,65 L/min</b>. La résistance du circuit a augmenté : le débit total baisse.<br><b>(e)</b> Tout ce débit passe maintenant par le haut du corps : Q_H′/Q_H = 2,65/1,68 = <b>1,58</b>. Le haut du corps reçoit 58 % de sang en plus, sous une pression plus forte : c’est pourquoi on surveille la pression pendant un clampage.",
   num:[{"q": "(a) Résistance totale", "v": 460000000.0, "u": "Pa·s/m³", "p": {"1.03e+09": "formule", "4.337e+07": "formule"}}, {"q": "(b) Débit vers le haut du corps", "v": 1.68, "u": "L/min", "p": {"2.52": "concept", "2.1": "concept"}}, {"q": "(c) Différence de pression de la pompe", "v": 32.2, "u": "kPa", "p": {"1932": "unites", "72.1": "formule"}}, {"q": "(d) Débit total après clampage", "v": 2.65, "u": "L/min", "p": {"4.2": "concept", "4.293": "concept"}}, {"q": "(e) Facteur sur le débit du haut du corps", "v": 1.58, "u": "", "p": {"0.6348": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var gy=H*.9,yt=H*.58,ya=H*.16,yv=H*.25;
 floor(W*.01,W*.99,gy);
 ctx.fillStyle='#dde3e9';ctx.beginPath();ctx.roundRect(W*.03,H*.29,W*.19,gy-H*.29,6);ctx.fill();ctx.strokeStyle='#7f8790';ctx.lineWidth=1.5;ctx.stroke();
 var ox=W*.125,ow=Math.min(W*.12,70),oh=H*.12,oy=H*.32;ctx.fillStyle='#eef4fb';ctx.fillRect(ox-ow/2,oy,ow,oh);ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.strokeRect(ox-ow/2,oy,ow,oh);
 for(var i=1;i<5;i++)LN(ox-ow/2+i*ow/5,oy+3,ox-ow/2+i*ow/5,oy+oh-3,'#b5d4f4',1.4);
 TB('oxygénateur',ox,oy+oh+fs+3,INK,fs);TB('R_ox = 2,0',ox,oy+oh+2*fs+8,GREY,fs);
 var pr=Math.max(12,Math.min(H*.065,W*.055)),pyy=H*.74;DOT(ox,pyy,pr,'#fff');DOT(ox,pyy,pr,INK,false);
 for(var k=0;k<2;k++){var a=t*.06+k*Math.PI;DOT(ox+pr*.6*Math.cos(a),pyy+pr*.6*Math.sin(a),pr*.22,'#7f8790');}
 TB('pompe',ox,pyy-pr-5,INK,fs);
 var x1=W*.3,x2=W*.97;ctx.fillStyle='#c9ced4';ctx.fillRect(x1,yt,x2-x1,H*.025);LN(W*.36,yt+H*.025,W*.36,gy,'#7f8790',3);LN(W*.95,yt+H*.025,W*.95,gy,'#7f8790',3);
 var skin='#f2d3b5',drap='#cfe3d6';
 ctx.fillStyle=drap;ctx.beginPath();ctx.roundRect(W*.31,yt-H*.07,W*.22,H*.07,8);ctx.fill();
 ctx.beginPath();ctx.roundRect(W*.5,yt-H*.13,W*.34,H*.13,12);ctx.fill();ctx.strokeStyle='#8fb49c';ctx.lineWidth=1.2;ctx.stroke();
 var hr=Math.min(H*.06,W*.04);DOT(W*.84+hr*1.1,yt-hr*1.05,hr,skin);DOT(W*.84+hr*1.1,yt-hr*1.05,hr,'#a07a5a',false);
 var hx=W*.7,hy=yt-H*.075,bt=1+.08*Math.sin(t*.12);
 ctx.fillStyle='#c94b4b';ctx.beginPath();ctx.ellipse(hx,hy,W*.022*bt,H*.03*bt,0,0,6.283);ctx.fill();
 var ab=hy-H*.03,yl=yt-H*.035;
 ctx.strokeStyle=DRED;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox,ya);ctx.lineTo(hx,ya);ctx.lineTo(hx,ab);ctx.stroke();
 LN(hx,H*.33,hx,ab,'#6e1f1f',5);
 ctx.strokeStyle=BLUE_D;ctx.lineWidth=2.6;var vx=W*.64,vr=W*.235;ctx.beginPath();ctx.moveTo(vx,hy-H*.02);ctx.lineTo(vx,yv);ctx.lineTo(vr,yv);ctx.lineTo(vr,pyy);ctx.lineTo(ox+pr,pyy);ctx.stroke();
 A(hx+W*.03,hy,W*.09,0,RED,'',2.2);A(hx-W*.03,yl,-(hx-W*.06-W*.34),0,RED,'',2.2);
 TB('canule : R_c = 0,8',hx+8,H*.38,INK,fs,'left');
 TB('haut du corps',W*.8,H*.68,INK,fs);TB('R_H = 4,5',W*.8,H*.68+fs+5,GREY,fs);
 TB('bas du corps',W*.48,H*.68,INK,fs);TB('R_B = 3,0',W*.48,H*.68+fs+5,GREY,fs);
 for(var m=0;m<5;m++){var f=((m/5+t*.004)%1);DOT(hx+f*(ox-hx),ya,2.4,RED);DOT(vr+f*(vx-vr),yv,2.4,BLUE);}
 TB('Q = 4,2 L/min au départ',W*.03,H*.07,DRED,fs+1,'left');TB('(résistances en 10⁸ Pa·s/m³)',W*.97,H*.98,GREY,fs-1,'right');
 if(p>0){ctx.globalAlpha=p;var cxl=W*.45;LN(cxl-8,yl-10,cxl+8,yl+10,INK,3);LN(cxl+8,yl-10,cxl-8,yl+10,INK,3);
  tag('clamp (d)',cxl,yl-H*.1,INK,fs);tag('R_tot = 4,6·10⁸ · Δp ≈ 32,2 kPa',W*.62,H*.835,DGREEN,fs);
  tag('Q_H : 1,68 → 2,65 L/min',W*.72,H*.07,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Globules rouges : quelle solution les fait gonfler ? (examen)",
   s:2,
   st:"L’intérieur d’un globule rouge a une osmolarité d’environ <b>0,30 osmol/L</b>. On plonge des globules rouges dans quatre solutions. Les sels sont totalement dissociés, et ni les ions ni le saccharose ne traversent la membrane pendant l’expérience. Dans quelle solution les globules rouges vont-ils gonfler ?<br><b>A.</b> NaCl à 0,20 mol/L<br><b>B.</b> saccharose à 0,45 mol/L<br><b>C.</b> KCl à 0,12 mol/L<br><b>D.</b> CaCl₂ à 0,10 mol/L",
   sol:"<b>C.</b> L’eau traverse la membrane vers le milieu le plus riche en particules dissoutes (osmolarité = i × c). Les globules gonflent si la solution extérieure est HYPOTONIQUE, c’est-à-dire d’osmolarité inférieure à 0,30 osmol/L. KCl → K⁺ + Cl⁻ : 2 × 0,12 = <b>0,24 osmol/L</b> &lt; 0,30 : l’eau entre, les globules gonflent (sans éclater à ce niveau : il faut un milieu bien plus dilué, vers la moitié de 0,30 osmol/L, pour que l’hémolyse commence). Pièges : <b>A</b> donne 2 × 0,20 = 0,40 osmol/L, hypertonique (les globules se ratatinent) : le choisir, c’est oublier la dissociation. <b>B</b> (0,45 osmol/L) est hypertonique : le choisir, c’est inverser le sens de l’eau. <b>D</b> : CaCl₂ libère 3 ions, 3 × 0,10 = 0,30 osmol/L, isotonique (rien ne change) : le choisir, c’est compter 2 ions au lieu de 3. Remarque : on a pris du saccharose et non du glucose, car le glucose entre dans le globule rouge par des transporteurs ; à la longue, il ne retient donc pas l’eau à l’extérieur.",
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var labs=[['A','NaCl','0,20 mol/L'],['B','saccharose','0,45 mol/L'],['C','KCl','0,12 mol/L'],['D','CaCl₂','0,10 mol/L']];
 var sc=[.72,.68,1.2,1],ton=['hyper','hyper','hypo','iso'];
 var bw=W*.17,gap=(W-4*bw)/5,yt=H*.2,yb=H*.7;
 for(var i=0;i<4;i++){var x=gap+i*(bw+gap);
  ctx.fillStyle='rgba(55,138,221,.14)';ctx.fillRect(x,yt+H*.06,bw,yb-yt-H*.06);
  ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-3,yt);ctx.lineTo(x,yt+4);ctx.lineTo(x,yb);ctx.lineTo(x+bw,yb);ctx.lineTo(x+bw,yt+4);ctx.lineTo(x+bw+3,yt);ctx.stroke();
  var f=1+(sc[i]-1)*p,r0=Math.min(bw*.17,H*.05);
  for(var j=0;j<3;j++){var cx=x+bw*(.27+.23*j),cy=yt+H*.17+((j*.41)%1)*H*.22+2*Math.sin(t*.03+j+i);
   var rx=r0*f,ry=r0*f*(f>1.1?1:.62);
   if(f<.95){ctx.fillStyle='#d9534f';ctx.beginPath();for(var a=0;a<=20;a++){var an=a/20*6.283,rr=rx*(a%2?.75:1);ctx.lineTo(cx+rr*Math.cos(an),cy+rr*.8*Math.sin(an));}ctx.closePath();ctx.fill();}
   else{ctx.fillStyle='#d9534f';ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,6.283);ctx.fill();
    if(f<1.1){ctx.fillStyle='#ef9a98';ctx.beginPath();ctx.ellipse(cx,cy,rx*.45,ry*.4,0,0,6.283);ctx.fill();}}}
  TB(labs[i][0],x+bw/2,yt-8,BLUE_D,fs+3);
  TB(labs[i][1],x+bw/2,yb+fs+6,INK,fs);TB(labs[i][2],x+bw/2,yb+2*fs+11,INK,fs);
  if(p>0){ctx.globalAlpha=p;tag(ton[i],x+bw/2,yb-H*.05,i==2?DGREEN:GREY,fs);ctx.globalAlpha=1;}}
 TB('intérieur du globule : 0,30 osmol/L',W*.03,H*.07,DRED,fs+1,'left');
}},
  {t:"Circulation pulmonaire et embolie (examen)",
   s:3,
   st:"Le ventricule droit envoie le sang dans les poumons par l’artère pulmonaire ; le sang revient ensuite à l’oreillette gauche. On modélise les cinq lobes pulmonaires par des résistances en parallèle : les trois lobes du poumon droit ont chacun une résistance de <b>7,0·10⁷ Pa·s/m³</b>, les deux lobes du poumon gauche chacun <b>9,0·10⁷ Pa·s/m³</b>. Chez un patient, on mesure une pression moyenne (relative) de <b>16,0 mmHg</b> dans l’artère pulmonaire et de <b>7,0 mmHg</b> dans l’oreillette gauche. On prend 1 mmHg = 133,3 Pa.<br><b>(a)</b> Calcule la résistance hydraulique équivalente de l’ensemble des deux poumons.<br><b>(b)</b> Déduis-en le débit cardiaque, en L/min.<br><b>(c)</b> Quel débit (en L/min) traverse un lobe du poumon gauche ?<br><b>(d)</b> Une embolie bouche complètement les artères des deux lobes gauches. Si le débit cardiaque et la pression dans l’oreillette gauche ne changent pas, que devient la pression dans l’artère pulmonaire ?",
   sol:"<b>(a)</b> 1/R_éq = 3/(7,0·10⁷) + 2/(9,0·10⁷) = 4,29·10⁻⁸ + 2,22·10⁻⁸ = 6,51·10⁻⁸ ⇒ R_éq = <b>1,54·10⁷ Pa·s/m³</b>.<br><b>(b)</b> Le sang va de l’artère (pression haute) vers l’oreillette : Δp = 16,0 − 7,0 = 9,0 mmHg = 9,0 × 133,3 = 1200 Pa. Q = Δp/R_éq = 1200/1,54·10⁷ = 7,81·10⁻⁵ m³/s = <b>4,68 L/min</b> (valeur normale chez l’adulte au repos). Attention : c’est la DIFFÉRENCE de pression qui fait couler le sang, pas les 16 mmHg.<br><b>(c)</b> Chaque lobe subit la même Δp : q = Δp/R = 1200/9,0·10⁷ = 1,33·10⁻⁵ m³/s = <b>0,80 L/min</b>. (Un lobe droit reçoit 1200/7,0·10⁷ = 1,71·10⁻⁵ m³/s = 1,03 L/min ; vérification : 3 × 1,03 + 2 × 0,80 ≈ 4,7 L/min.)<br><b>(d)</b> Seuls les trois lobes droits restent : R′ = 7,0·10⁷/3 = 2,33·10⁷ Pa·s/m³ ; Δp′ = 2,33·10⁷ × 7,81·10⁻⁵ = 1822 Pa = 13,7 mmHg ; p_AP′ = 7,0 + 13,7 = <b>20,7 mmHg</b>. Le ventricule droit doit pousser plus fort : c’est une hypertension pulmonaire aiguë.",
   num:[{"q": "(a) Résistance équivalente", "v": 15400000.0, "u": "Pa·s/m³", "p": {"3.9e+08": "formule", "3.937e+07": "formule", "6.508e-08": "formule"}}, {"q": "(b) Débit cardiaque", "v": 4.68, "u": "L/min", "p": {"8.328": "concept", "0.03514": "unites"}}, {"q": "(c) Débit dans un lobe gauche", "v": 0.8, "u": "L/min", "p": {"0.9369": "concept", "2.342": "concept"}}, {"q": "(d) Pression après l’embolie", "v": 20.7, "u": "mmHg", "p": {"13.67": "concept", "16": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,br=1+.015*Math.sin(t*.03);
 var cx=W*.5,cy=H*.46,lw=Math.min(W*.16,H*.28)*br,lh=Math.min(H*.36,W*.36)*br,gap=Math.max(W*.05,24);
 var xR=cx-gap-lw,xG=cx+gap+lw;
 function path(x,y,o){ctx.beginPath();ctx.moveTo(x+o*.1*lw,y-lh);ctx.bezierCurveTo(x+o*.95*lw,y-.95*lh,x+o*1.15*lw,y+.3*lh,x+o*lw,y+.85*lh);
  ctx.quadraticCurveTo(x+o*.1*lw,y+.55*lh,x-o*.8*lw,y+.78*lh);ctx.bezierCurveTo(x-o*.9*lw,y+.5*lh,x-o*.45*lw,y+.35*lh,x-o*.55*lw,y+.1*lh);
  ctx.bezierCurveTo(x-o*.75*lw,y-.3*lh,x-o*.45*lw,y-.95*lh,x+o*.1*lw,y-lh);ctx.closePath();}
 function lung(x,y,o){path(x,y,o);ctx.fillStyle='#f6d6d6';ctx.fill();ctx.strokeStyle='#b05656';ctx.lineWidth=2;ctx.stroke();}
 lung(xR,cy,-1);lung(xG,cy,1);
 ctx.save();path(xR,cy,-1);ctx.clip();
 LN(xR-lw*.95,cy-lh*.25,xR+lw*.6,cy-lh*.05,'#b05656',1.6);LN(xR-lw*.7,cy+lh*.55,xR+lw*.95,cy+lh*.05,'#b05656',1.6);
 ctx.restore();ctx.save();path(xG,cy,1);ctx.clip();LN(xG-lw*.9,cy+lh*.15,xG+lw*.85,cy-lh*.45,'#b05656',1.6);ctx.restore();
 if(p>0){ctx.globalAlpha=.55*p;ctx.save();path(xG,cy,1);ctx.clip();ctx.fillStyle='#8f959b';ctx.fillRect(xG-lw,cy-lh,2*lw,2*lh);ctx.restore();ctx.globalAlpha=1;}
 var hx=cx,hy=cy+lh*.95;
 ctx.fillStyle='#c94b4b';ctx.beginPath();ctx.ellipse(hx,hy,gap*1.1,lh*.22,0,0,6.283);ctx.fill();TB('cœur',hx,hy+4,'#fff',fs);
 var tr=[[hx,hy-lh*.18],[hx,cy-lh*.1]];LN(tr[0][0],tr[0][1],tr[1][0],tr[1][1],BLUE_D,5);
 var tg=[[xR-lw*.1,cy-lh*.6],[xR-lw*.2,cy+lh*.05],[xR,cy+lh*.55],[xG+lw*.1,cy-lh*.5],[xG+lw*.1,cy+lh*.45]];
 for(var i=0;i<5;i++){var e=tg[i];LN(hx,cy-lh*.1,e[0],e[1],BLUE_D,3);var f=((t*.01+i*.2)%1);DOT(hx+f*(e[0]-hx),cy-lh*.1+f*(e[1]-cy+lh*.1),2.4,'#fff');
  tag(i<3?'7,0':'9,0',e[0]+(i<3?-lw*.35:lw*.35),e[1],INK,fs);}
 TB('poumon droit',xR-lw*.3,cy+lh*.9+fs+4,'#8a3a3a',fs);TB('3 lobes',xR-lw*.3,cy+lh*.9+2*fs+8,'#8a3a3a',fs);TB('poumon gauche',xG+lw*.3,cy+lh*.9+fs+4,'#8a3a3a',fs);TB('2 lobes',xG+lw*.3,cy+lh*.9+2*fs+8,'#8a3a3a',fs);
 TB('p_AP = 16,0 mmHg · p_OG = 7,0 mmHg',W*.03,H*.97,INK,fs,'left');TB('(× 10⁷ Pa·s/m³)',W*.97,H*.97,GREY,fs-1,'right');
 if(p>0){ctx.globalAlpha=p;tag('Q ≈ 4,7 L/min · après l’embolie : p_AP ≈ 20,7 mmHg',W*.5,H*.06,DGREEN,fs);tag('embolie (d)',xG+lw*.2,cy+lh*.12,DRED,fs);ctx.globalAlpha=1;}
}},
  {t:"Bouée lestée par un bloc de béton (examen)",
   s:3,
   st:"Une bouée de balisage en mousse a un volume de <b>0,120 m³</b> et une masse volumique de <b>300 kg/m³</b>. Elle flotte en mer (ρ_mer = 1025 kg/m³). Pour la stabiliser, on la leste avec un bloc de béton de <b>60 kg</b> (ρ_béton = 2400 kg/m³).<br><b>(a)</b> Sans lest, quel pourcentage du volume de la bouée est immergé ?<br><b>(b)</b> Le béton est posé SUR la bouée (hors de l’eau) : quel pourcentage du volume de la bouée est alors immergé ?<br><b>(c)</b> Le même bloc est accroché SOUS la bouée par une chaîne (béton entièrement immergé, chaîne de masse et de volume négligeables) : quel pourcentage du volume de la bouée est immergé ?<br><b>(d)</b> Dans ce dernier cas, quelle est la tension de la chaîne ?",
   sol:"<b>(a)</b> Flottaison : ρ_mer·V_imm·g = ρ_bouée·V·g ⇒ V_imm/V = 300/1025 = <b>29,3 %</b>.<br><b>(b)</b> Masse de la bouée : 300 × 0,120 = 36,0 kg. La poussée doit porter 36,0 + 60 = 96,0 kg : V_imm = 96,0/1025 = 0,0937 m³, soit <b>78,0 %</b> du volume.<br><b>(c)</b> Le béton immergé reçoit lui aussi une poussée : son volume vaut 60/2400 = 0,025 m³, il déplace 1025 × 0,025 = 25,6 kg d’eau de mer. Pour le système {bouée + béton} : 1025·V_imm + 25,6 = 96,0 ⇒ V_imm = 70,4/1025 = 0,0687 m³, soit <b>57,2 %</b>. La bouée s’enfonce moins : dans l’eau, le béton « pèse » moins.<br><b>(d)</b> Équilibre du béton seul : T = m·g − ρ_mer·V_béton·g = (60 − 25,6) × 9,81 = <b>337 N</b>, au lieu des 589 N de son poids : c’est cette force, et non le poids du béton, qui tire la bouée vers le bas.",
   num:[{"q": "(a) Volume immergé sans lest", "v": 29.3, "u": "%", "p": {"70.73": "concept"}}, {"q": "(b) Volume immergé, béton dessus", "v": 78.0, "u": "%", "p": {"48.78": "concept", "80": "formule"}}, {"q": "(c) Volume immergé, béton dessous", "v": 57.2, "u": "%", "p": {"78.05": "concept", "98.88": "signe"}}, {"q": "(d) Tension de la chaîne", "v": 337.0, "u": "N", "p": {"588.6": "concept", "34.38": "unites"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0,sea=H*.42;
 ctx.fillStyle='rgba(55,138,221,.18)';ctx.fillRect(0,sea,W,H-sea);
 sinCurve(0,sea,W,3,.035,t*.05,BLUE,2);
 function buoy(cx,dy,f){var bw=Math.min(W*.12,H*.22),bh=H*.3,top=sea-bh*(1-f)+dy;
  ctx.fillStyle='#e8743b';ctx.beginPath();ctx.roundRect(cx-bw/2,top,bw,bh,8);ctx.fill();ctx.strokeStyle='#9c4520';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(cx-bw/2,top+bh*.12,bw,bh*.08);
  LN(cx-bw/2-6,sea+dy*0,cx-bw/2,sea,BLUE,1);return {top:top,bot:top+bh,bw:bw};}
 var dy=2*Math.sin(t*.04),x1=W*.27,x2=W*.72;
 var b1=buoy(x1,dy,.78);ctx.fillStyle='#9aa0a6';ctx.fillRect(x1-b1.bw*.35,b1.top-H*.08,b1.bw*.7,H*.08);ctx.strokeStyle='#5f6368';ctx.lineWidth=1.5;ctx.strokeRect(x1-b1.bw*.35,b1.top-H*.08,b1.bw*.7,H*.08);
 var b2=buoy(x2,dy,.572);var cy2=b2.bot+H*.16;LN(x2,b2.bot,x2,cy2,'#5f6368',2,[3,3]);
 var cw=b1.bw*.55,chh=H*.1;ctx.fillStyle='#9aa0a6';ctx.fillRect(x2-cw/2,cy2,cw,chh);ctx.strokeStyle='#5f6368';ctx.strokeRect(x2-cw/2,cy2,cw,chh);
 
 TB('(b) 60 kg de béton dessus',x1,H*.07,INK,fs+1);TB('(c) 60 kg accrochés dessous',x2,H*.07,INK,fs+1);
 TB('bouée : 0,120 m³, 300 kg/m³',W*.03,H*.97,INK,fs,'left');TB('mer 1025 · béton 2400 kg/m³',W*.97,H*.97,GREY,fs,'right');
 if(p>0){ctx.globalAlpha=p;tag('≈ 78,0 % immergé',x1,H*.15,DGREEN,fs);tag('≈ 57,2 % immergé',x2,H*.15,DGREEN,fs);tag('T ≈ 337 N',x2-W*.1,(b2.bot+cy2)/2,DRED,fs);ctx.globalAlpha=1;}
}},
  {t:"Vitesse de sédimentation des globules rouges (examen)",
   s:3,
   st:"La vitesse de sédimentation (VS) se mesure en laissant reposer du sang dans un tube vertical : les globules rouges descendent lentement dans le plasma. On assimile un globule rouge isolé à une sphère de rayon <b>2,8 µm</b> et de masse volumique <b>1100 kg/m³</b> ; le plasma a une masse volumique de <b>1025 kg/m³</b> et une viscosité de <b>1,30·10⁻³ Pa·s</b>. Le frottement suit la loi de Stokes, F = 6πηrv.<br><b>(a)</b> Calcule la vitesse limite d’un globule isolé, en mm/h.<br><b>(b)</b> Pour séparer plus vite les globules du plasma, on centrifuge le tube : tout se passe comme si g était remplacé par une accélération de <b>1,5·10⁴ m/s²</b>. Quelle est alors la vitesse limite (en mm/s), et combien de temps faut-il à un globule pour descendre de <b>3,0 cm</b> ?<br><b>(c)</b> En cas d’inflammation, les globules s’empilent en « rouleaux » et la VS monte à <b>27 mm/h</b> (sans centrifugeuse). Quel rayon aurait une sphère de même masse volumique qui descend à cette vitesse ?",
   sol:"<b>(a)</b> Trois forces : le poids (vers le bas), la poussée d’Archimède et la force de Stokes (toutes deux vers le haut). À la vitesse limite, leur somme est nulle : (4/3)πr³·(ρ_g − ρ_p)·g = 6πηr·v_lim ⇒ v_lim = 2r²(ρ_g − ρ_p)g/(9η) = 2 × (2,8·10⁻⁶)² × 75 × 9,81/(9 × 1,30·10⁻³) = 9,86·10⁻⁷ m/s = <b>3,55 mm/h</b>. (Une sphère de 2,8 µm de rayon a le volume d’un vrai globule, environ 90 fL ; le vrai globule, un disque biconcave, est un peu plus freiné : le modèle donne le bon ordre de grandeur.)<br><b>(b)</b> v_lim est proportionnelle à l’accélération : v_c = 9,86·10⁻⁷ × (1,5·10⁴/9,81) = 1,51·10⁻³ m/s = <b>1,51 mm/s</b>. Durée : t = 0,030/1,51·10⁻³ = <b>19,9 s</b>, au lieu de 8,5 h au repos. Même à cette vitesse, Re = ρ_p·v·2r/η ≈ 7·10⁻³ ≪ 1 : la loi de Stokes reste valable.<br><b>(c)</b> v_lim ∝ r² ⇒ r′ = r·√(27/3,55) = 2,8 × 2,76 = <b>7,7 µm</b>. Les rouleaux, plus gros, descendent bien plus vite : c’est pourquoi la VS augmente en cas d’inflammation.",
   num:[{"q": "(a) Vitesse limite", "v": 3.55, "u": "mm/h", "p": {"52.06": "concept", "14.2": "formule", "9.86e-07": "unites"}}, {"q": "(b) Vitesse dans la centrifugeuse", "v": 1.51, "u": "mm/s", "p": {"22.11": "concept"}}, {"q": "(b) Durée pour 3,0 cm", "v": 19.9, "u": "s", "p": {"0.3316": "unites"}}, {"q": "(c) Rayon équivalent du rouleau", "v": 7.72, "u": "µm", "p": {"21.3": "formule", "1.015": "concept"}}],
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var tx=W*.16,tw=Math.max(14,W*.035),tt=H*.1,tb=H*.88;
 LN(tx-W*.08,H*.93,tx+W*.08,H*.93,INK,4);LN(tx-W*.06,H*.93,tx-W*.06,H*.2,INK,2.5);LN(tx-W*.06,H*.3,tx-tw/2,H*.3,INK,2.5);
 var top=tt+H*.05,lim=top+(tb-top)*(.06+.22*((t*.0015)%1));
 ctx.fillStyle='rgba(240,214,140,.55)';ctx.fillRect(tx-tw/2,top,tw,lim-top);ctx.fillStyle='#b8322f';ctx.fillRect(tx-tw/2,lim,tw,tb-lim);
 ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx-tw/2,tt);ctx.lineTo(tx-tw/2,tb);ctx.lineTo(tx+tw/2,tb);ctx.lineTo(tx+tw/2,tt);ctx.stroke();
 for(var i=0;i<=10;i++){var y=top+i*(tb-top)/10;LN(tx+tw/2,y,tx+tw/2+(i%5?4:8),y,GREY,1);}
 TB('plasma',tx+tw/2+12,(top+lim)/2+4,ORANGE,fs,'left');TB('globules',tx+tw/2+12,(lim+tb)/2,DRED,fs,'left');
 var zr=Math.min(W*.2,H*.34),zx=W*.6,zy=H*.5;
 LN(tx+tw/2,lim+6,zx-zr*.7,zy-zr*.7,GREY,1,[4,4]);LN(tx+tw/2,lim+14,zx-zr*.7,zy+zr*.7,GREY,1,[4,4]);
 ctx.fillStyle='rgba(240,214,140,.35)';ctx.beginPath();ctx.arc(zx,zy,zr,0,6.283);ctx.fill();ctx.strokeStyle=GREY;ctx.lineWidth=2;ctx.stroke();
 var rc=zr*.24,cy=zy+2*Math.sin(t*.03);var gr=ctx.createRadialGradient(zx-rc*.35,cy-rc*.35,rc*.1,zx,cy,rc);gr.addColorStop(0,'#f08a87');gr.addColorStop(1,'#b8322f');
 ctx.fillStyle=gr;ctx.beginPath();ctx.arc(zx,cy,rc,0,6.283);ctx.fill();
 A(zx,cy+rc,0,zr*.55,DRED,'',2.4);TB('P',zx+8,cy+rc+zr*.5,DRED,fs+2,'left');
 A(zx-rc*.5,cy-rc,0,-zr*.36,BLUE_D,'',2.4);TB('F_A',zx-rc*.5-6,cy-rc-zr*.3,BLUE_D,fs+1,'right');
 A(zx+rc*.5,cy-rc,0,-zr*.19,DGREEN,'',2.4);TB('F_v = 6πηrv',zx+rc*.5+6,cy-rc-zr*.12,DGREEN,fs,'left');
 TB('(flèches non à l’échelle)',zx,zy+zr+fs+4,GREY,fs-1);
 A(zx+zr*.75,zy-zr*.15,0,zr*.35,GREY,'',1.6);TB('v',zx+zr*.75+6,zy+zr*.1,GREY,fs+1,'left');
 TB('r = 2,8 µm · 1100 kg/m³',W*.97,H*.07,INK,fs,'right');TB('plasma : 1025 kg/m³, η = 1,30 mPa·s',W*.97,H*.07+fs+6,GREY,fs,'right');
 if(p>0){ctx.globalAlpha=p;tag('v_lim ≈ 3,55 mm/h · centrifugé : 1,51 mm/s',zx,zy-zr-fs*.2>H*.16?zy-zr-fs:H*.17,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Diffusion : patch transdermique (examen)",
   s:2,
   st:"Un patch transdermique libère un médicament par diffusion à travers une membrane : d’un côté, un réservoir de concentration C ; de l’autre, la peau, où la concentration reste pratiquement nulle. Le fabricant remplace la membrane par une membrane du même matériau, <b>trois fois plus épaisse</b>, et augmente l’aire du patch de <b>20 %</b>. Par quel facteur doit-il multiplier C pour que la quantité de médicament délivrée par seconde reste la même ?<br><b>A.</b> 3,6<br><b>B.</b> 0,4<br><b>C.</b> 3<br><b>D.</b> 2,5",
   sol:"<b>D.</b> Loi de Fick : la quantité qui traverse la membrane par seconde vaut Φ = D·A·ΔC/e (D : coefficient de diffusion, A : aire, e : épaisseur). Avec e′ = 3e et A′ = 1,2·A : Φ′ = D × 1,2A × C′/(3e) = Φ ⇔ C′ = C × 3/1,2 = <b>2,5 C</b>. Pièges : <b>A</b> multiplie les deux facteurs (3 × 1,2), comme si une plus grande aire freinait la diffusion ; <b>B</b> inverse le rapport, alors qu’une membrane plus épaisse freine la diffusion et réclame PLUS de concentration ; <b>C</b> oublie l’effet de l’aire.",
   d:function(p){
 var fs=W<520?10:12,t=tGlob||0;
 var ys=H*.56;ctx.fillStyle='#f7dcc8';ctx.fillRect(0,ys,W,H*.14);ctx.fillStyle='#f0c4b0';ctx.fillRect(0,ys+H*.14,W,H-ys-H*.14);
 LN(0,ys,W,ys,'#c98f66',1.5);TB('peau',W*.97,H*.95,'#a0603a',fs,'right');
 function patch(cx,w,e,lab,cl){var rh=H*.2,top=ys-e-rh;
  ctx.fillStyle='rgba(55,138,221,.25)';ctx.fillRect(cx-w/2,top,w,rh);
  for(var i=0;i<Math.round(w/7);i++){DOT(cx-w/2+4+((i*37)%100)/100*(w-8),top+4+((i*61)%100)/100*(rh-8),1.8,BLUE_D);}
  ctx.fillStyle='#d5d9de';ctx.fillRect(cx-w/2,ys-e,w,e);ctx.strokeStyle='#7f8790';ctx.lineWidth=1;ctx.strokeRect(cx-w/2,ys-e,w,e);
  ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(cx-w/2,top,w,rh+e);
  for(var j=0;j<4;j++){var f=((t*.01+j/4)%1);DOT(cx-w*.3+j*w*.2,ys-e+f*(H*.22+e),2,BLUE_D);}
  TB(cl,cx,top+rh*.55,BLUE_D,fs+1);TB(lab,cx,top-8,INK,fs);return top;}
 var w1=Math.min(W*.2,H*.4),e1=Math.max(4,H*.018);
 patch(W*.25,w1,e1,'avant : aire A, épaisseur e','C');
 patch(W*.66,w1*1.2,3*e1,'après : 1,2 A et 3 e','C′ = ?');
 TB('Fick : diffusion du réservoir vers la peau (concentration ≈ 0)',W*.03,H*.07,INK,fs,'left');
 if(p>0){ctx.globalAlpha=p;tag('C′ = 2,5 C',W*.66,ys+H*.3,DGREEN,fs+2);ctx.globalAlpha=1;}
}}
 ]},
 {ch:"Somme des forces (dynamique)", ex:[
  {t:"Bille à deux fils sur un axe moteur (examen)",
   s:3,
   st:"Sur un banc de démonstration, un axe vertical est entraîné par un moteur. Une bille de <b>0,80 kg</b> lui est reliée par deux fils inextensibles et sans masse : le fil du haut, long de <b>1,30 m</b>, est noué à l’axe au point P ; le fil du bas, long de <b>0,50 m</b>, est noué au point Q, <b>1,20 m</b> sous P, et reste <b>horizontal</b>. L’axe fait <b>40 tours par minute</b> et la bille tourne avec lui sur un cercle horizontal (g = 9,81 m/s²).<br><b>(a)</b> Calcule la tension du fil du haut.<br><b>(b)</b> Calcule la tension du fil du bas.<br><b>(c)</b> Le fil du bas casse si sa tension dépasse <b>6,0 N</b>. Jusqu’à combien de tours par minute peut-on faire tourner l’axe ?",
   sol:"La bille tourne à la hauteur de Q sur un cercle de rayon R = 0,50 m (le fil du bas est horizontal). Le fil du haut fait avec l’axe un angle α tel que cos α = 1,20/1,30 = 12/13 et sin α = 0,50/1,30 = 5/13 (triangle 5-12-13). Vitesse angulaire : ω = 40 × 2π/60 = 4,19 rad/s.<br><b>(a)</b> Pas d’accélération verticale, et seul le fil du haut tire vers le haut : T₁ cos α = m g ⇒ T₁ = 0,80 × 9,81 × 13/12 = <b>8,50 N</b>.<br><b>(b)</b> Horizontalement, les deux fils tirent vers l’axe et fournissent ensemble la force centripète : T₁ sin α + T₂ = m ω² R. m ω² R = 0,80 × 4,19² × 0,50 = 7,02 N et T₁ sin α = 8,50 × 5/13 = 3,27 N ⇒ T₂ = <b>3,75 N</b>.<br><b>(c)</b> Tant que le fil du bas reste horizontal, la verticale donne toujours T₁ = 8,50 N, donc T₁ sin α = m g tan α = 3,27 N quelle que soit la vitesse. Toute la force centripète supplémentaire est fournie par le fil du bas : T₂ = m ω² R − m g tan α. Rupture pour T₂ = 6,0 N : ω² = (6,0 + 3,27)/(0,80 × 0,50) = 23,2 rad²/s² ⇒ ω = 4,81 rad/s, soit 4,81 × 60/(2π) = <b>46,0 tr/min</b>. Contrôle : à 40 tr/min, T₂ = 3,75 N &lt; 6,0 N ✓.",
   num:[{"q": "(a) Tension du fil du haut", "v": 8.502, "u": "N", "tol": 0.02, "p": {"7.848": "concept", "7.244": "trigo", "20.4": "trigo"}}, {"q": "(b) Tension du fil du bas", "v": 3.748, "u": "N", "tol": 0.02, "p": {"7.018": "concept", "10.29": "signe", "14.98": "concept"}}, {"q": "(c) Vitesse de rotation maximale", "v": 45.97, "u": "tr/min", "tol": 0.02, "p": {"4.814": "unites", "36.98": "concept", "24.95": "signe"}}],
   d:function(p){
 var u=Math.min(H*0.6/1.2,W*0.3/0.5),ax=W*0.36,Py=H*0.12,Qy=Py+1.2*u,Rp=0.5*u,ry=Rp*0.28;
 var ph=p>0?0:tG*0.035,bx=ax+Rp*Math.cos(ph),by=Qy+ry*Math.sin(ph);
 var my=Math.min(H-24,Qy+ry+44);
 ctx.setLineDash([5,4]);ctx.strokeStyle=GREY;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(ax,Qy,Rp,ry,0,0,7);ctx.stroke();ctx.setLineDash([]);
 if(Math.sin(ph)<0){LN(ax,Py,bx,by,'#7f8790',2.2);LN(ax,Qy,bx,by,'#7f8790',2.2);BALL(bx,by,10);}
 LN(ax,Py-12,ax,my-12,INK,4);
 ctx.fillStyle='#dfe4ea';ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(ax-32,my-12,64,24,5);ctx.fill();ctx.stroke();
 TB('moteur',ax,my+4,INK,11);tag('40 tr/min',ax+80,my,ORANGE,12);
 if(Math.sin(ph)>=0){LN(ax,Py,bx,by,'#7f8790',2.2);LN(ax,Qy,bx,by,'#7f8790',2.2);BALL(bx,by,11);}
 DOT(ax,Py,4,INK);DOT(ax,Qy,4,INK);TB('P',ax-9,Py+4,INK,13,'right');TB('Q',ax-9,Qy+4,INK,13,'right');
 LN(ax-34,Py,ax-34,Qy,GREY,1,[3,3]);LN(ax-39,Py,ax-29,Py,GREY,1);LN(ax-39,Qy,ax-29,Qy,GREY,1);TB('1,20 m',ax-40,(Py+Qy)/2+4,GREY,11,'right');
 TB('1,30 m',ax+Rp*0.5+8,(Py+Qy)/2,GREY,11,'left');TB('0,50 m',ax+Rp/2,Qy+ry+16,GREY,11);
 TB('0,80 kg',ax+Rp+16,Qy-10,ORA2,11,'left');
 if(p>0){ctx.globalAlpha=p;var dx=ax-bx,dy=Py-by,l=Math.hypot(dx,dy),k=5;
  A(bx,by,dx/l*8.5*k,dy/l*8.5*k,RED,'T₁',2.4);A(bx-11,by,-3.75*k,0,VIOLET,'',2.4);A(bx,by,0,7.85*k,GREEN,'mg',2.4);TB('T₂',bx-11-1.9*k,by-9,VIOLET,12);
  var tx=Math.min(W-70,Math.max(ax+Rp+90,W*0.78));tag('T₁ = 8,50 N',tx,H*0.2,DRED,12);tag('T₂ = 3,75 N',tx,H*0.2+24,VIO_D,12);tag('au plus 46 tr/min',tx-10,H*0.2+48,DGREEN,11);ctx.globalAlpha=1;}
}},
  {t:"Mobile sur rail à coussin d’air (examen)",
   s:2,
   st:"Sur un rail horizontal à coussin d’air (frottements négligeables), un mobile de <b>450 g</b> est relié par un fil léger, qui passe sur une petite poulie idéale au bout du rail, à une masse marquée de <b>150 g</b> qui pend. On lâche le tout sans vitesse. Pendant le mouvement, la tension du fil vaut environ :<br><b>A.</b> 1,47 N<br><b>B.</b> 0,37 N<br><b>C.</b> 1,10 N<br><b>D.</b> 1,84 N",
   sol:"<b>C.</b> Les deux corps ont la même accélération a. Masse pendante : m g − T = m a ; mobile : T = M a. En additionnant : a = m g/(M + m) = 0,150 × 9,81/0,600 = 2,45 m/s², puis T = M a = 0,450 × 2,45 = <b>1,10 N</b>. La tension est plus petite que le poids de la masse pendante : sinon celle-ci ne descendrait pas en accélérant. Le piège <b>A</b> prend T = m g = 1,47 N, vrai seulement à l’équilibre ; <b>B</b> écrit T = m a pour la masse pendante en oubliant son poids (0,37 N) ; <b>D</b> écrit T = m (g + a), comme si la masse montait (1,84 N).",
   d:function(p){
 ctx.save();ctx.translate(W,0);ctx.scale(-1,1);
 function TBm(t,x,y,c,s,al){ctx.save();ctx.scale(-1,1);TB(t,-x,y,c,s,al==='left'?'right':al==='right'?'left':al);ctx.restore();}
 function tagm(t,x,y,c,s){ctx.save();ctx.scale(-1,1);tag(t,-x,y,c,s);ctx.restore();}
 var cgx=W*0.06+(W*0.6)*0.55;ctx.fillStyle='#5c6670';ctx.fillRect(cgx-14,H*0.38-34,5,30);ctx.fillRect(cgx+9,H*0.38-34,5,30);ctx.fillRect(cgx-14,H*0.38-38,28,5);DOT(cgx+11,H*0.38-24,2.5,(tG%40)<20?RED:'#f3b0b0');TBm('cellule',cgx,H*0.38-44,GREY,10);

 var ry=H*0.38,x1=W*0.06,x2=W*0.66,pr=12,pcx=x2+16,pcy=ry-12+pr,fy=H*0.93;
 ctx.fillStyle='#e9edf2';ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x1,ry,x2-x1,14,3);ctx.fill();ctx.stroke();
 for(var x=x1+10;x<x2-6;x+=13)DOT(x,ry+7,1.5,GREY);
 LN(x1+14,ry+14,x1+14,fy,INK,2);LN(x2-14,ry+14,x2-14,fy,INK,2);floor(0,W,fy);
 TBm('rail à coussin d’air',(x1+x2)/2,ry+32,GREY,11);
 var tt=p>0?0.3:(tG%260)/260,trav=Math.min(x2-x1-150,fy-ry-130)*tt*tt,gx=x1+46+trav;
 ctx.fillStyle='#eef4fb';ctx.strokeStyle=BLUE;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(gx-36,ry);ctx.lineTo(gx-26,ry-24);ctx.lineTo(gx+26,ry-24);ctx.lineTo(gx+36,ry);ctx.closePath();ctx.fill();ctx.stroke();
 TBm('450 g',gx,ry-8,BLUE_D,11);
 LN(x2-6,ry+4,pcx,pcy,INK,2.5);
 LN(gx+26,ry-12,pcx,ry-12,'#7f8790',2);
 var hy=ry+40+trav;LN(pcx+pr,pcy,pcx+pr,hy,'#7f8790',2);
 DOT(pcx,pcy,pr,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(pcx,pcy,pr,0,7);ctx.stroke();DOT(pcx,pcy,2.5,INK);
 blockR(pcx+pr,hy+15,13,15,GREEN);TBm('150 g',pcx+pr+20,hy+20,DGREEN,11,'left');
 if(p>0){ctx.globalAlpha=p;A(gx-14,ry-34,30,0,RED,'',2.2);TBm('T',gx+20,ry-38,RED,12,'left');
  A(pcx+pr-22,hy+6,0,-30,RED,'',2.2);TBm('T',pcx+pr-28,hy-12,RED,12,'right');
  tagm('a = 2,45 m/s²',W*0.3,H*0.14,DGREEN,12);tagm('T = 1,10 N < mg = 1,47 N',W*0.3,H*0.14+24,DRED,12);ctx.globalAlpha=1;}

 ctx.restore();
}},
  {t:"Contrepoids de théâtre sur une poulie (examen)",
   s:3,
   st:"Au théâtre, une poulie idéale est boulonnée sous une poutre du cintre. Une corde légère passe dans sa gorge : d’un côté pend un panneau de décor de <b>12 kg</b> ; de l’autre, un sac de lest de <b>18 kg</b> est posé sur le plancher de la scène, corde tendue. Tout est immobile (g = 9,81 m/s²).<br><b>(a)</b> Quelle force le plancher exerce-t-il sur le sac ?<br><b>(b)</b> Le technicien veut fixer un projecteur sous le panneau. À partir de quelle masse de projecteur le sac quitte-t-il le plancher ?<br><b>(c)</b> Il fixe un projecteur de <b>15 kg</b> et lâche le panneau. Quelle est l’accélération du panneau ?<br><b>(d)</b> Au départ, le bas du projecteur est à <b>1,20 m</b> au-dessus de la scène. À quelle vitesse la touche-t-il ?",
   sol:"<b>(a)</b> Panneau immobile : la corde le retient avec T = m g = 12 × 9,81 = 117,7 N ; la poulie idéale transmet cette tension au sac. Sac immobile : T + N = M g ⇒ N = (18 − 12) × 9,81 = <b>58,9 N</b>. Le plancher ne porte que la part du poids du sac que la corde ne soulève pas (pas 176,6 N).<br><b>(b)</b> Le sac décolle quand N devient nul, c’est-à-dire quand le côté du panneau pèse autant que le sac : 12 kg + m_p = 18 kg ⇒ m_p = <b>6,0 kg</b> (il faut un peu plus). Ce n’est pas 18 kg : le panneau est déjà là.<br><b>(c)</b> Côté panneau : 12 + 15 = 27 kg, plus lourd que le sac : le panneau descend et le sac monte. Les deux corps (45 kg en tout) ont la même accélération, mise en mouvement par la différence des poids : a = (27 − 18) × 9,81/(27 + 18) = <b>1,96 m/s²</b>. Contrôle par la tension : sac T′ = 18 × (9,81 + 1,96) = 211,9 N ; panneau 27 × (9,81 − 1,96) = 211,9 N ✓.<br><b>(d)</b> MRUA depuis le repos sur 1,20 m : v = √(2 a h) = √(2 × 1,96 × 1,20) = <b>2,17 m/s</b>, bien moins que les 4,85 m/s d’une chute libre de 1,20 m : le sac freine la descente.",
   num:[{"q": "(a) Force du plancher sur le sac", "v": 58.86, "u": "N", "tol": 0.02, "p": {"176.6": "concept", "117.7": "concept"}}, {"q": "(b) Masse minimale du projecteur", "v": 6.0, "u": "kg", "tol": 0.02, "p": {"18": "concept"}}, {"q": "(c) Accélération du panneau", "v": 1.962, "u": "m/s²", "tol": 0.02, "p": {"3.27": "concept", "4.905": "concept"}}, {"q": "(d) Vitesse du projecteur à l’arrivée", "v": 2.17, "u": "m/s", "tol": 0.02, "p": {"4.852": "concept", "1.534": "formule", "4.709": "calcul"}}],
   d:function(p){
 var gy=H*0.9,by=H*0.09,cx=W*0.5,r=Math.min(W*0.07,28),cy=by+14+r,cw=Math.max(18,W*0.06);
 ctx.fillStyle='#8e2b2b';ctx.fillRect(0,0,cw,gy);ctx.fillRect(W-cw,0,cw,gy);ctx.fillStyle='#b04444';for(var i=0;i<3;i++){ctx.fillRect(i*cw/3+2,0,cw/9,gy);ctx.fillRect(W-cw+i*cw/3+2,0,cw/9,gy);}
 var b1=cw+10,b2=W-cw-10;ctx.fillStyle='#5f6b77';ctx.fillRect(b1,by-10,b2-b1,8);LN(b1,by+8,b2,by+8,'#5f6b77',2.5);
 ctx.strokeStyle='#7d8894';ctx.lineWidth=1.4;ctx.beginPath();for(var x=b1;x<b2-14;x+=16){ctx.moveTo(x,by+8);ctx.lineTo(x+8,by-2);ctx.lineTo(x+16,by+8);}ctx.stroke();TB('cintre',b1+4,by-14,GREY,10,'left');
 LN(cx-7,by+8,cx-2,cy,INK,3);LN(cx+7,by+8,cx+2,cy,INK,3);
 ctx.fillStyle='#b98a56';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,'#7a5a36',2.5);for(var x2=20;x2<W;x2+=44)LN(x2,gy+3,x2,H,'#a57a48',1);
 var lx=cx-r,rx=cx+r,pw=Math.min(78,W*0.17),ph=Math.min(54,H*0.14),py=H*0.34,sh=Math.min(46,H*0.13),sw=Math.min(54,W*0.13);
 LN(lx,cy,lx,py,'#7f8790',2.2);LN(rx,cy,rx,gy-sh,'#7f8790',2.2);
 DOT(cx,cy,r,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.strokeStyle='#7f8790';ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);ctx.stroke();DOT(cx,cy,3,INK);
 ctx.fillStyle='#dfeaf6';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.rect(lx-pw/2,py,pw,ph);ctx.fill();ctx.stroke();
 ctx.fillStyle='#f6e7b0';ctx.beginPath();ctx.arc(lx-pw*0.22,py+ph*0.42,ph*0.2,0,7);ctx.fill();ctx.fillStyle='#9cc3e6';ctx.beginPath();ctx.moveTo(lx-pw*0.45,py+ph*0.95);ctx.lineTo(lx-pw*0.05,py+ph*0.5);ctx.lineTo(lx+pw*0.3,py+ph*0.95);ctx.closePath();ctx.fill();
 TB('décor',lx+pw*0.2,py+ph*0.36,BLUE_D,11);TB('12 kg',lx+pw*0.2,py+ph*0.7,BLUE_D,11);
 var qy=py+ph+10,qh=Math.min(26,H*0.07);LN(lx,py+ph,lx,qy,GREY,1.5,[4,3]);ctx.setLineDash([4,3]);ctx.lineDashOffset=-(tG*0.3)%14;ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(lx-18,qy,36,qh,5);ctx.stroke();ctx.setLineDash([]);ctx.lineDashOffset=0;
 TB('projecteur ?',lx-40,qy+qh*0.65,GREY,11,'right');
 LN(lx-30,qy+qh,lx-30,gy,INK,1,[3,3]);LN(lx-36,qy+qh,lx-18,qy+qh,INK,1);LN(lx-36,gy,lx-24,gy,INK,1);TB('1,20 m',lx-36,(qy+qh+gy)/2+4,INK,11,'right');
 ctx.fillStyle='#e2cf9f';ctx.strokeStyle='#8a6d4b';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(rx-sw/2,gy-sh,sw,sh,[14,14,5,5]);ctx.fill();ctx.stroke();
 TB('lest',rx,gy-sh*0.56,'#6b5233',11);TB('18 kg',rx,gy-sh*0.2,'#6b5233',11);
 if(p>0){ctx.globalAlpha=p;A(rx+sw/2+10,gy,0,-34,GREEN,'',2.4);TB('N = 58,9 N',rx+sw/2+16,gy-28,DGREEN,11,'left');
  tag('(b) projecteur > 6,0 kg',Math.min(W-cw-70,rx+80),H*0.42,DRED,W<520?10:12);tag('(c) a = 1,96 m/s² · (d) v = 2,17 m/s',W/2,gy+(H-gy)/2,INK,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Train de chariots à bagages (examen)",
   s:2,
   st:"Dans un aéroport, un petit tracteur tire trois chariots alignés, reliés par des attelages horizontaux. À partir du tracteur : chariot 1 (<b>250 kg</b>), chariot 2 (<b>350 kg</b>), chariot 3 (<b>400 kg</b>). Le tracteur exerce sur le chariot 1 une force horizontale de <b>1 500 N</b> ; les frottements sont négligeables. La force transmise par l’attelage entre le chariot 1 et le chariot 2 vaut :<br><b>A.</b> 375 N<br><b>B.</b> 1 500 N<br><b>C.</b> 600 N<br><b>D.</b> 1 125 N",
   sol:"<b>D.</b> Les trois chariots ont la même accélération : a = F/(m₁ + m₂ + m₃) = 1 500/1 000 = 1,5 m/s². L’attelage 1-2 est seul à tirer l’ensemble {chariot 2 + chariot 3} : T₁₂ = (350 + 400) × 1,5 = <b>1 125 N</b>. Contrôle sur le chariot 1 : 1 500 − 1 125 = 375 N = 250 × 1,5 ✓. Le piège <b>A</b> utilise la masse du chariot 1, qui est devant l’attelage et non derrière ; <b>B</b> croit que la force du tracteur passe intacte d’un attelage à l’autre ; <b>C</b> ne compte que le dernier chariot : c’est la tension de l’attelage 2-3.",
   d:function(p){
 var gy=H*0.66,cw=Math.min(112,W*0.17),ch=Math.min(58,H*0.14),gap=Math.min(44,W*0.06),tw=cw*1.1,tot=3*cw+3*gap+tw,x=(W-tot)/2;
 ctx.fillStyle='#eceff2';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 var M=['400 kg','350 kg','250 kg'],N=['chariot 3','chariot 2','chariot 1'],xs=[];
 for(var i=0;i<3;i++){var cx=x+i*(cw+gap);xs.push(cx);
  ctx.fillStyle='#fdf2e3';ctx.strokeStyle=ORANGE;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(cx,gy-12-ch,cw,ch,5);ctx.fill();ctx.stroke();
  ctx.fillStyle='#e8d2ac';ctx.fillRect(cx+6,gy-12-ch-10,cw*0.4,10);ctx.fillRect(cx+cw*0.5,gy-12-ch-14,cw*0.4,14);
  DOT(cx+cw*0.22,gy-7,7,'#555');DOT(cx+cw*0.78,gy-7,7,'#555');TB(M[i],cx+cw/2,gy-12-ch/2+4,'#7a4a0c',11);TB(N[i],cx+cw/2,gy+18,GREY,11);
  if(i<2)LN(cx+cw,gy-18,cx+cw+gap,gy-18,i===1?ORANGE:INK,i===1?3:2);}
 var tx=x+3*(cw+gap);LN(tx-gap,gy-18,tx,gy-18,INK,2);
 ctx.fillStyle='#e6f1fb';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(tx,gy-12-ch*0.8,tw,ch*0.8,5);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.roundRect(tx+tw*0.45,gy-12-ch*1.45,tw*0.45,ch*0.65,4);ctx.fill();ctx.stroke();DOT(tx+tw*0.68,gy-12-ch*1.15,5,'#f1c9a5');
 DOT(tx+tw*0.25,gy-8,8,'#555');DOT(tx+tw*0.78,gy-8,8,'#555');TB('tracteur',tx+tw/2,gy+18,GREY,11);
 A(tx-gap+2,gy-34,gap+4,0,RED,'',2.4);TB('F = 1 500 N',tx-gap/2,gy-12-ch*1.45,RED,12);
 var cX=xs[1]+cw+gap/2;TB('?',cX,gy-30,ORANGE,16);A(W*0.42,gy-12-ch*1.45-26,W*0.16,0,GREEN,'',2.2);TB('a (même pour tous)',W*0.42+W*0.08,gy-12-ch*1.45-34,DGREEN,12);
 if(p>0){ctx.globalAlpha=p;tag('T₁₂ = (350 + 400) × 1,5 = 1 125 N',W/2,gy+44,DRED,12);ctx.globalAlpha=1;}
}},
  {t:"Caisse tirée à vitesse constante (examen)",
   s:1,
   st:"Une déménageuse tire une caisse sur un sol horizontal rugueux, avec une corde inclinée vers le haut. La caisse avance en ligne droite à <b>vitesse constante</b>. Que peux-tu affirmer ?<br><b>A.</b> La somme vectorielle de toutes les forces qui agissent sur la caisse est nulle.<br><b>B.</b> La force de la corde est égale, en norme, à la force de frottement.<br><b>C.</b> La réaction normale du sol est égale, en norme, au poids de la caisse.<br><b>D.</b> La composante horizontale de la force de la corde dépasse le frottement, sinon la caisse s’arrêterait.",
   sol:"<b>A.</b> Vitesse constante en ligne droite ⇒ accélération nulle ⇒ (deuxième loi de Newton) somme vectorielle des forces nulle : poids, réaction normale, frottement et traction de la corde se compensent. Le piège <b>B</b> oublie que la corde est oblique : seule sa composante horizontale F cos θ compense le frottement, donc F est plus grande que le frottement ; <b>C</b> oublie que la corde tire aussi un peu vers le haut : N = m g − F sin θ, plus petit que le poids ; <b>D</b> est l’idée « il faut une force nette pour entretenir le mouvement » : une résultante non nulle ferait au contraire accélérer la caisse.",
   d:function(p){
 var gy=H*0.74;ctx.fillStyle='#efe6d8';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,'#7a5a36',2.5);
 var hw=Math.min(38,W*0.09),hh=Math.min(58,H*0.17),cx=W*0.34,sh=Math.sin(tG*0.05)*2;
 ctx.fillStyle='#e8d2ac';ctx.strokeStyle='#8a6d4b';ctx.lineWidth=2;ctx.beginPath();ctx.rect(cx-hw,gy-hh,2*hw,hh);ctx.fill();ctx.stroke();
 LN(cx-hw,gy-hh,cx+hw,gy,'#b8956a',1.5);LN(cx-hw,gy,cx+hw,gy-hh,'#b8956a',1.5);
 var ph=Math.min(H*0.42,130),ax0=cx+hw,ay0=gy-hh*0.6,hy=gy-0.62*ph+3,hx=ax0+(ay0-hy)/Math.tan(30*D2R);
 LN(ax0,ay0,hx,hy,'#7f8790',2.4);pers(hx+0.3*ph,gy,ph,VIOLET,-1);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ax0,ay0,30,-30*D2R,0);ctx.stroke();LN(ax0,ay0,ax0+40,ay0,GREY,1,[3,3]);TB('θ',ax0+36,ay0-6,GREY,12,'left');
 A(cx-hw,gy-hh-18+sh*0,58,0,BLUE,'',2.4);TB('v = constante',cx-hw+4,gy-hh-28,BLUE_D,12,'left');
 if(p>0){ctx.globalAlpha=p;var X=cx,Y=gy-hh/2;A(X,Y,0,58,GREEN,'mg',2.4);A(X-10,gy-2,0,-44,BLUE,'',2.4);TB('N',X-20,gy-40,BLUE_D,12,'right');
  A(cx-hw,gy-4,-34,0,ORANGE,'f',2.4);A(ax0,ay0,40*Math.cos(30*D2R),-40*Math.sin(30*D2R),RED,'',2.4);TB('F',ax0+24,ay0-28,RED,12);
  tag('ΣF̄ = 0 : F cos θ = f et N = mg − F sin θ',W/2,H*0.08,DGREEN,W<520?11:12);ctx.globalAlpha=1;}
}},
  {t:"Caisse hissée sur la rampe d’un camion (examen)",
   s:3,
   st:"Pour charger un camion, on hisse une caisse de <b>60 kg</b> le long d’une rampe de <b>3,0 m</b> inclinée à <b>18°</b> par rapport à l’horizontale. La corde tire vers le haut de la rampe en faisant un angle de <b>25°</b> au-dessus de la surface de la rampe. Entre la caisse et la rampe, le coefficient de frottement cinétique vaut <b>μc = 0,35</b>. La caisse monte à la vitesse constante de <b>0,80 m/s</b> (g = 9,81 m/s²).<br><b>(a)</b> Calcule la force exercée par la corde.<br><b>(b)</b> Quelle énergie le frottement dissipe-t-il pendant que la caisse monte toute la rampe ?<br><b>(c)</b> À mi-rampe, la corde casse. Quelle distance la caisse parcourt-elle encore en montant (en cm) avant de s’arrêter ?",
   sol:"Axes : x le long de la rampe, vers le haut ; y perpendiculaire à la rampe. Vitesse constante ⇒ somme des forces nulle. Forces : poids (m g sin 18° vers le bas de la rampe, m g cos 18° vers la rampe), traction F (F cos 25° selon x, F sin 25° selon +y), normale N, frottement μc N vers le bas de la rampe.<br>Selon y : N = m g cos 18° − F sin 25°. Selon x : F cos 25° − m g sin 18° − μc N = 0.<br><b>(a)</b> En remplaçant N : F (cos 25° + μc sin 25°) = m g (sin 18° + μc cos 18°) ⇒ F = 588,6 × 0,642/1,054 = <b>358 N</b>.<br><b>(b)</b> N = 588,6 × cos 18° − 358,4 × sin 25° = 559,8 − 151,5 = 408,3 N : la corde soulage la caisse. Frottement : f = μc N = 142,9 N, sur 3,0 m : E = f d = <b>429 J</b> (et non 588 J : avec N = m g cos 18°, on oublie que la corde soulève un peu la caisse).<br><b>(c)</b> Sans la corde, la normale redevient m g cos 18° et, pendant la montée, le poids et le frottement freinent tous deux : a = g (sin 18° + μc cos 18°) = 9,81 × 0,642 = 6,30 m/s². Distance : d = v²/(2a) = 0,80²/(2 × 6,30) = 0,0508 m = <b>5,1 cm</b> (10,6 cm si on oublie le frottement). Ensuite, la caisse reste sur place si μs ≥ tan 18° = 0,32 : c’est le cas, puisque μs ≥ μc = 0,35.",
   num:[{"q": "(a) Force de la corde", "v": 358.4, "u": "N", "tol": 0.02, "p": {"416.9": "concept"}}, {"q": "(b) Énergie dissipée par le frottement", "v": 428.7, "u": "J", "tol": 0.02, "p": {"587.8": "concept", "746.8": "signe"}}, {"q": "(c) Distance après la rupture", "v": 5.08, "u": "cm", "tol": 0.02, "p": {"10.56": "concept", "5.911": "concept"}}],
   d:function(p){
 var gy=H*0.9,al=18*D2R,be=25*D2R,x0=W*0.05,span=Math.min(W*0.56,H*0.32/Math.tan(al)),hb=span*Math.tan(al),x1=x0+span,y1=gy-hb,tw=W-x1-W*0.03;
 ctx.fillStyle='#eceff2';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 ctx.fillStyle='#cfd6de';ctx.fillRect(x1,y1,tw,10);ctx.fillStyle='#9aa4ae';ctx.fillRect(x1+tw*0.1,y1+10,tw*0.85,Math.max(6,hb*0.25));
 var wr=Math.min(17,hb*0.38);DOT(x1+tw*0.3,gy-wr,wr,'#444');DOT(x1+tw*0.78,gy-wr,wr,'#444');DOT(x1+tw*0.3,gy-wr,wr*0.4,'#aaa');DOT(x1+tw*0.78,gy-wr,wr*0.4,'#aaa');
 ctx.fillStyle='#dfe7ef';ctx.strokeStyle='#7b8794';ctx.lineWidth=1.5;ctx.beginPath();ctx.rect(x1+tw*0.72,y1-hb*1.1,tw*0.26,hb*1.1);ctx.fill();ctx.stroke();
 ctx.fillStyle='#bcd6ec';ctx.fillRect(x1+tw*0.78,y1-hb*0.95,tw*0.16,hb*0.4);
 ctx.fillStyle='#d9c7a8';ctx.beginPath();ctx.moveTo(x0,gy);ctx.lineTo(x1,y1);ctx.lineTo(x1,y1+5);ctx.lineTo(x0+8,gy);ctx.closePath();ctx.fill();LN(x0,gy,x1,y1,'#8a6d4b',3);
 var f=0.55,s=Math.min(42,span*0.17),Cx=x0+f*span,Cy=gy-f*hb,ca=Math.cos(al),sa=Math.sin(al);
 ctx.save();ctx.translate(Cx,Cy);ctx.rotate(-al);ctx.fillStyle='#e8d2ac';ctx.strokeStyle='#8a6d4b';ctx.lineWidth=2;ctx.beginPath();ctx.rect(-s/2,-s,s,s);ctx.fill();ctx.stroke();LN(-s/2,-s,s/2,0,'#b8956a',1.2);LN(-s/2,0,s/2,-s,'#b8956a',1.2);ctx.restore();
 var Ax=Cx+(s/2)*ca-(s/2)*sa,Ay=Cy-(s/2)*sa-(s/2)*ca,dx=Math.cos(al+be),dy=-Math.sin(al+be);
 var Ex=x1+16,Lr=(Ex-Ax)/dx,Ey=Ay+Lr*dy;if(Ey<H*0.1){Ey=H*0.1;Lr=(Ay-Ey)/(-dy);Ex=Ax+Lr*dx;}
 LN(Ex+5,y1,Ex+5,Ey-2,'#5c6670',4);DOT(Ex+2,Ey,7,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(Ex+2,Ey,7,0,7);ctx.stroke();
 LN(Ax,Ay,Ex-3,Ey+3,'#7f8790',2.4);LN(Ex+9,Ey,Ex+9,y1-16,'#7f8790',2);
 ctx.fillStyle='#8a939c';ctx.beginPath();ctx.roundRect(Ex+2,y1-22,24,14,4);ctx.fill();LN(Ex+26,y1-15,Ex+36,y1-26,INK,2.5);if(W>=520)TB('treuil',Ex-4,y1-10,GREY,11,'right');
 var ph=Math.min(110,H*0.3);pers(Ex+36+0.3*ph,y1,ph,VIOLET,-1);
 LN(Ax,Ay,Ax+56*ca,Ay-56*sa,GREY,1,[3,3]);ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(Ax,Ay,40,-(al+be),-al);ctx.stroke();TB('25°',Ax+48,Ay-22,GREY,11,'left');
 ctx.beginPath();ctx.arc(x0,gy,46,-al,0);ctx.stroke();if(W<520)TB('18°',x0+44,gy-2,GREY,10,'left');else TB('18°',x0+52,gy-5,GREY,11,'left');
 TB('60 kg',Cx-s*0.9,Cy-s*0.8,'#6b5233',11,'right');TB('μc = 0,35',x0+4,gy-hb*0.12-30,GREY,11,'left');TB('v = 0,80 m/s',Ax+10,Ay+26,BLUE_D,11,'left');TB('rampe : 3,0 m',x0+4,gy+18,'#6b5233',11,'left');
 if(p>0){ctx.globalAlpha=p;var Gx=Cx-(s/2)*sa,Gy=Cy-(s/2)*ca,k=Math.min(0.12,H*0.00032,(H-26-Gy)/589);
  A(Gx,Gy,0,589*k,GREEN,'mg',2.2);A(Gx,Gy,-sa*408*k,-ca*408*k,BLUE,'N',2.2);A(Cx-(s/2)*ca,Cy+(s/2)*sa,-ca*143*k,sa*143*k,ORANGE,'f',2.2);A(Ax,Ay,dx*358*k,dy*358*k,RED,'',2.4);
  tag('F = 358 N · 429 J dissipés · 5,1 cm après rupture',Math.max(150,W*0.36),H*0.06,DRED,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Wagonnet et contrepoids sur une rampe (examen)",
   s:3,
   st:"Dans une mine, un wagonnet de <b>40 kg</b> est posé sur des rails inclinés à <b>25°</b> (roulement sans frottement). Un câble parallèle aux rails le relie, par une poulie idéale placée en haut de la rampe, à un contrepoids de <b>15 kg</b> qui pend verticalement. On lâche le système sans vitesse. Pendant le mouvement, la tension du câble vaut environ :<br><b>A.</b> 147 N<br><b>B.</b> 152 N<br><b>C.</b> 166 N<br><b>D.</b> 142 N",
   sol:"<b>B.</b> Compare d’abord ce qui tire de chaque côté. Le long des rails, le poids du wagonnet donne M g sin 25° = 40 × 9,81 × 0,423 = 165,8 N vers le bas de la rampe ; le contrepoids pèse m g = 147,2 N. 165,8 N &gt; 147,2 N : le wagonnet <b>descend</b> et le contrepoids <b>monte</b>, avec a = (165,8 − 147,2)/(40 + 15) = 0,34 m/s². Contrepoids, axe vers le haut : T − m g = m a ⇒ T = 15 × (9,81 + 0,34) = <b>152 N</b>. Contrôle côté wagonnet : 165,8 − 152,2 = 13,6 N = 40 × 0,34 ✓. Le piège <b>A</b> prend T = m g, vrai seulement si rien ne bouge ; <b>C</b> prend la composante du poids du wagonnet (166 N) : le câble ne la transmet pas entière, sinon le wagonnet ne pourrait pas accélérer ; <b>D</b> écrit T = m (g − a) comme si le contrepoids descendait (142 N).",
   d:function(p){
 var al=25*D2R,ca=Math.cos(al),sa=Math.sin(al),gy=H*0.9,x0=W*0.92,L=Math.min(W*0.6/ca,H*0.64/sa),xt=x0-L*ca,yt=gy-L*sa;
 ctx.fillStyle='#ece7df';ctx.fillRect(0,0,W,gy);
 for(var i=0;i<16;i++){var rx=(Math.abs(Math.sin(i*9.13)*997)%1)*W,ry=(Math.abs(Math.sin(i*4.7)*331)%1)*gy*0.85;ctx.fillStyle=i%2?'#ddd5c8':'#e3dccf';ctx.beginPath();ctx.ellipse(rx,ry,14+(i%3)*9,8+(i%2)*5,0.3,0,7);ctx.fill();}
 var lx=W*0.68,sw=Math.sin(tG*0.03)*0.18,ly=H*0.16;LN(lx,0,lx+Math.sin(sw)*ly,Math.cos(sw)*ly,INK,1.2);
 var gl=ctx.createRadialGradient(lx+Math.sin(sw)*ly,Math.cos(sw)*ly+6,2,lx+Math.sin(sw)*ly,Math.cos(sw)*ly+6,40);gl.addColorStop(0,'rgba(255,214,102,0.85)');gl.addColorStop(1,'rgba(255,214,102,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(lx+Math.sin(sw)*ly,Math.cos(sw)*ly+6,40,0,7);ctx.fill();DOT(lx+Math.sin(sw)*ly,Math.cos(sw)*ly+6,5,'#f2b84b');
 ctx.fillStyle='#b9a98f';ctx.beginPath();ctx.moveTo(x0,gy);ctx.lineTo(xt,yt);ctx.lineTo(xt,gy);ctx.closePath();ctx.fill();LN(xt,yt,xt,gy,'#8a7a62',1.5);
 ctx.fillStyle='#9c8b70';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 for(var s=0.03;s<0.98;s+=0.05){var X=x0-s*L*ca,Y=gy-s*L*sa;LN(X,Y,X+5*sa,Y-5*ca,'#6b5233',3);}
 LN(x0,gy,xt,yt,'#555',2.5);
 var pr=11,pcx=xt-4,pcy=yt-9;LN(xt,yt,pcx,pcy,INK,2);
 var f=p>0?0.4:0.42-0.05*((tG%240)/240)*((tG%240)/240),Sx=x0-f*L*ca,Sy=gy-f*L*sa,w=Math.min(64,L*0.2),h=w*0.55;
 ctx.save();ctx.translate(Sx,Sy);ctx.rotate(al);ctx.fillStyle='#f3e5d0';ctx.strokeStyle=ORANGE;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-w/2,-8-h);ctx.lineTo(w/2,-8-h);ctx.lineTo(w*0.4,-8);ctx.lineTo(-w*0.4,-8);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#6b6b66';ctx.beginPath();ctx.arc(-w*0.15,-8-h,h*0.32,Math.PI,0);ctx.arc(w*0.17,-8-h,h*0.28,Math.PI,0);ctx.fill();
 DOT(-w*0.25,-5,5,'#555');DOT(w*0.25,-5,5,'#555');ctx.fillStyle='#7a4a0c';ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText('40 kg',0,-8-h*0.35);ctx.restore();
 var Cx=Sx-(w/2)*ca+(8+h/2)*sa,Cy=Sy-(w/2)*sa-(8+h/2)*ca;LN(Cx,Cy,pcx+pr*sa,pcy-pr*ca,'#7f8790',2);
 var hy=gy-L*sa*0.45+(f-0.4)*L*sa*1.2;LN(pcx-pr,pcy,pcx-pr,hy,'#7f8790',2);blockR(pcx-pr,hy+16,14,16,GREEN);TB('15 kg',pcx-pr-34,hy+20,DGREEN,11,'right');
 DOT(pcx,pcy,pr,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(pcx,pcy,pr,0,7);ctx.stroke();DOT(pcx,pcy,2.5,INK);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x0,gy,46,Math.PI,Math.PI+al);ctx.stroke();TB('25°',x0-52,gy-6,INK,11,'right');
 TB('rails sans frottement',x0-L*ca*0.62,gy-L*sa*0.2,'#5e5240',11);
 if(p>0){ctx.globalAlpha=p;A(Sx+w*0.7*ca,Sy+w*0.7*sa-20,40*ca,40*sa,GREEN,'',2.6);A(pcx-pr-26,hy+34,0,-30,GREEN,'',2.2);
  tag('Mg sin 25° = 166 N > mg = 147 N : le wagonnet descend',W*0.55,H*0.07,DRED,W<520?10:12);tag('T = m (g + a) = 152 N',W*0.55,H*0.07+26,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Deux seaux sur une poulie de chantier (examen)",
   s:2,
   st:"Sur un chantier, une corde légère passe dans une poulie idéale accrochée à un échafaudage. À un bout pend un seau de <b>4,0 kg</b>, à l’autre un seau de <b>6,0 kg</b>, tous deux à la même hauteur. On lâche les seaux sans vitesse. Au bout de combien de temps leurs hauteurs diffèrent-elles de <b>1,0 m</b> ?<br><b>A.</b> 0,32 s<br><b>B.</b> 0,45 s<br><b>C.</b> 0,71 s<br><b>D.</b> 1,01 s",
   sol:"<b>C.</b> Le seau lourd descend et le seau léger monte, avec la même accélération : a = (6,0 − 4,0) × 9,81/(6,0 + 4,0) = 1,96 m/s² (la différence des poids met en mouvement les 10 kg). Quand le seau lourd est descendu de d, le léger est monté de d : leurs hauteurs diffèrent de 2d. Il faut donc d = 0,50 m, et d = ½ a t² ⇒ t = √(2 × 0,50/1,96) = <b>0,71 s</b>. Le piège <b>A</b> prend a = g, comme si les seaux tombaient librement (0,32 s) ; <b>B</b> divise la différence des poids par la masse du seul seau léger (a = 4,9 m/s², 0,45 s) : les deux seaux sont pourtant entraînés ; <b>D</b> fait parcourir 1,0 m à chaque seau, ce qui donne un décalage de 2,0 m (1,01 s).",
   d:function(p){
 var gy=H*0.95,bx1=W*0.24,bx2=W*0.76,by=H*0.08,cx=W*0.5,r=Math.min(W*0.08,30),cy=by+30;
 LN(bx1,gy,bx1,by,'#8a939c',5);LN(bx2,gy,bx2,by,'#8a939c',5);LN(bx1-8,by,bx2+8,by,'#8a939c',6);LN(bx1,by+30,bx1+40,by,'#8a939c',2);LN(bx2,by+30,bx2-40,by,'#8a939c',2);LN(0,gy,W,gy,INK,2);
 LN(cx,by,cx,cy-r,INK,2.5);
 var tt=p>0?0.7:(tG%220)/220,d=tt*tt*H*0.14,y0=H*0.5,yl=y0-d,yr=y0+d,bw=Math.min(40,W*0.1);LN(bx1+4,y0+12+bw,cx+r+bw,y0+12+bw,GREY,1,[3,3]);TB('départ',bx1-6,y0+16+bw,GREY,10,'right');
 LN(cx-r,cy,cx-r,yl,'#7f8790',2);LN(cx+r,cy,cx+r,yr,'#7f8790',2);
 DOT(cx,cy,r,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.strokeStyle='#7f8790';ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);ctx.stroke();DOT(cx,cy,3,INK);
 function seau(x,y,lab,c){ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y+12,bw*0.45,Math.PI,0);ctx.stroke();ctx.fillStyle=c;ctx.strokeStyle='#5c6670';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-bw/2,y+12);ctx.lineTo(x+bw/2,y+12);ctx.lineTo(x+bw*0.38,y+12+bw);ctx.lineTo(x-bw*0.38,y+12+bw);ctx.closePath();ctx.fill();ctx.stroke();TB(lab,x,y+16+bw*0.6,INK,W<520?10:11);}
 seau(cx-r,yl,'4,0 kg','#eef4fb');seau(cx+r,yr,'6,0 kg','#f6efe4');
 if(p>0){ctx.globalAlpha=p;var X=cx+r+bw*0.8;LN(X-6,yl+12+bw,X+6,yl+12+bw,DRED,1.4);LN(X,yl+12+bw,X,yr+12+bw,DRED,1.4,[3,3]);LN(X-6,yr+12+bw,X+6,yr+12+bw,DRED,1.4);TB('1,0 m',X+8,(yl+yr)/2+12+bw,DRED,11,'left');
  tag('a = 1,96 m/s² ; 0,50 m chacun ⇒ t = 0,71 s',cx,gy-16,DRED,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Hisser un seau grâce à un bac sur rampe (examen)",
   s:4,
   st:"Sur un chantier, un seau de mortier B de <b>18 kg</b> pend le long d’un mur, au bout d’une corde légère. La corde passe sur une poulie idéale fixée en haut d’une rampe en bois inclinée à <b>32°</b>, puis redescend parallèlement à la rampe jusqu’à un bac lesté A de <b>12 kg</b> posé sur celle-ci (μc = 0,25 entre le bac et la rampe). Un ouvrier tire le bac A vers le BAS de la rampe, parallèlement à elle, avec une force F constante : le seau B monte avec une accélération de <b>0,80 m/s²</b> (g = 9,81 m/s²).<br><b>(a)</b> Calcule la tension de la corde.<br><b>(b)</b> Calcule la force F.<br><b>(c)</b> Le seau part du repos. Quelle est sa vitesse quand il est monté de <b>1,5 m</b> ?",
   sol:"Le bac et le seau ont la même accélération en norme, a = 0,80 m/s² (B vers le haut, A vers le bas de la rampe).<br><b>(a)</b> Seau B, axe vers le haut : T − m_B g = m_B a ⇒ T = 18 × (9,81 + 0,80) = <b>191 N</b>.<br><b>(b)</b> Bac A, axe le long de la rampe orienté vers le BAS (sens du mouvement). Forces le long de la rampe : F (vers le bas), composante du poids m_A g sin 32° = 62,4 N (vers le bas), tension T (vers le haut, vers la poulie), frottement μc m_A g cos 32° = 0,25 × 12 × 9,81 × 0,848 = 25,0 N, vers le HAUT puisqu’il s’oppose au glissement. Deuxième loi : F + 62,4 − 191,0 − 25,0 = 12 × 0,80 = 9,6 ⇒ F = <b>163 N</b>.<br><b>(c)</b> MRUA depuis le repos : v² = 2 a d = 2 × 0,80 × 1,5 = 2,4 m²/s² ⇒ v = <b>1,55 m/s</b>.",
   num:[{"q": "(a) Tension de la corde", "v": 191.0, "u": "N", "tol": 0.02, "p": {"176.6": "concept", "162.2": "signe"}}, {"q": "(b) Force F de l’ouvrier", "v": 163.2, "u": "N", "tol": 0.02, "p": {"138.2": "concept", "113.2": "signe", "153.6": "concept", "225.5": "concept"}}, {"q": "(c) Vitesse du seau après 1,5 m", "v": 1.549, "u": "m/s", "tol": 0.02, "p": {"2.4": "calcul", "5.425": "concept"}}],
   d:function(p){
 var al=32*D2R,gy=H*0.9,x0=W*0.1,ht=Math.min(W*0.5*Math.tan(al),H*0.62),xt=x0+ht/Math.tan(al),yt=gy-ht,ca=Math.cos(al),sa=Math.sin(al),Lr=ht/sa;
 ctx.fillStyle='#e3dfd8';ctx.beginPath();ctx.moveTo(x0,gy);ctx.lineTo(xt,yt);ctx.lineTo(xt,gy);ctx.closePath();ctx.fill();LN(x0,gy,xt,yt,'#8a6d4b',3);LN(xt,yt,xt,gy,INK,2);LN(0,gy,W,gy,INK,2);
 ctx.strokeStyle='#cfc8bd';ctx.lineWidth=1;for(var yy=yt+14;yy<gy;yy+=14){ctx.beginPath();ctx.moveTo(xt-2,yy);ctx.lineTo(xt-14,yy);ctx.stroke();}
 TB('mur',xt+6,gy-8,GREY,11,'left');
 var pr=10,pcx=xt+3,pcy=yt-8;DOT(pcx,pcy,pr,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(pcx,pcy,pr,0,7);ctx.stroke();DOT(pcx,pcy,2.5,INK);
 var tt=p>0?0.4:(tG%240)/240,f=0.62-0.25*tt*tt,Sx=x0+f*Lr*ca,Sy=gy-f*Lr*sa,s=Math.min(36,Lr*0.14);
 ctx.save();ctx.translate(Sx,Sy);ctx.rotate(-al);ctx.fillStyle='#dfe4ea';ctx.strokeStyle='#5c6670';ctx.lineWidth=2;ctx.beginPath();ctx.rect(-s/2,-s*0.8,s,s*0.8);ctx.fill();ctx.stroke();ctx.fillStyle=INK;ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.fillText('A',0,-s*0.25);ctx.restore();
 var Rx=Sx+(s/2)*ca-(s*0.4)*sa,Ry=Sy-(s/2)*sa-(s*0.4)*ca;LN(Rx,Ry,pcx-pr*sa,pcy-pr*ca,'#7f8790',2);
 var by=yt+20+(0.62-f)*Lr*0.9,bw=Math.min(34,W*0.08);LN(pcx+pr,pcy,pcx+pr,by,'#7f8790',2);
 ctx.fillStyle='#e9e4dc';ctx.strokeStyle='#5c6670';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pcx+pr-bw/2,by+8);ctx.lineTo(pcx+pr+bw/2,by+8);ctx.lineTo(pcx+pr+bw*0.38,by+8+bw);ctx.lineTo(pcx+pr-bw*0.38,by+8+bw);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(pcx+pr,by+8,bw*0.45,Math.PI,0);ctx.stroke();
 TB('B · 18 kg',pcx+pr+bw*0.6,by+8+bw*0.6,INK,11,'left');TB('A · 12 kg',Sx+12,Sy+30,INK,11,'left');
 var Lx=Sx-(s/2)*ca-(s*0.4)*sa,Ly=Sy+(s/2)*sa-(s*0.4)*ca;A(Lx,Ly,-46*ca,46*sa,RED,'',2.6);TB('F',Lx-46*ca-10,Ly+46*sa-4,RED,13,'right');
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x0,gy,40,-al,0);ctx.stroke();TB('32°',x0+46,gy-6,GREY,11,'left');TB('μc = 0,25',x0+(xt-x0)*0.42,gy-ht*0.12,GREY,11,'left');
 if(p>0){ctx.globalAlpha=p;A(pcx+pr+bw*0.7,by+4,0,-30,GREEN,'',2.4);TB('a = 0,80 m/s²',pcx+pr+bw*0.7+6,by-12,DGREEN,11,'left');
  tag('T = 191 N · F = 163 N · v(1,5 m) = 1,55 m/s',W*0.5,H*0.07,DRED,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Régulateur à boules d’une machine à vapeur (examen)",
   s:4,
   st:"Au musée, un régulateur à boules d’une machine à vapeur tourne autour de son axe vertical. Chacune de ses deux boules d’acier a une masse de <b>1,8 kg</b> et pend au bout d’un bras rigide de <b>25 cm</b>, de masse négligeable, articulé sans frottement en un point situé à <b>4,0 cm</b> de l’axe. On néglige l’air et la tringlerie du manchon : chaque bras exerce sur sa boule une force dirigée le long du bras (g = 9,81 m/s²).<br><b>(a)</b> À quelle vitesse de rotation (en tours par minute) les bras font-ils un angle de <b>35°</b> avec la verticale ?<br><b>(b)</b> Quelle force chaque bras exerce-t-il alors sur sa boule ?<br><b>(c)</b> La machine accélère et les bras s’ouvrent jusqu’à <b>45°</b>. De combien chaque boule est-elle montée ?<br><b>(d)</b> À combien de tours par minute tourne alors le régulateur ?",
   sol:"Chaque boule décrit un cercle horizontal de rayon R = d + L sin θ : les 4,0 cm entre l’axe et l’articulation s’ajoutent à la partie horizontale du bras. Forces sur une boule : son poids et la force F du bras, dirigée le long du bras. Verticale : F cos θ = m g. Horizontale, vers l’axe : F sin θ = m ω² R. En divisant : ω² = g tan θ/R.<br><b>(a)</b> R = 0,040 + 0,25 × sin 35° = 0,183 m ; ω² = 9,81 × 0,700/0,183 = 37,5 rad²/s² ⇒ ω = 6,12 rad/s, soit 6,12 × 60/(2π) = <b>58,4 tr/min</b> (66,1 tr/min si on oublie le décalage de 4,0 cm).<br><b>(b)</b> F = m g/cos 35° = 1,8 × 9,81/0,819 = <b>21,6 N</b>, plus que le poids (17,7 N) : le bras porte la boule et la tire vers l’axe.<br><b>(c)</b> La boule est à L cos θ sous l’articulation : elle monte de L (cos 35° − cos 45°) = 0,25 × (0,819 − 0,707) = 0,0280 m = <b>2,80 cm</b> (c’est une différence de hauteurs, donc de cosinus).<br><b>(d)</b> R = 0,040 + 0,25 × sin 45° = 0,217 m ; ω² = 9,81 × 1,000/0,217 = 45,3 rad²/s² ⇒ ω = 6,73 rad/s = <b>64,2 tr/min</b>. Les boules montent quand la machine accélère : c’est ce mouvement qui, par le manchon, règle l’arrivée de vapeur.",
   num:[{"q": "(a) Vitesse de rotation à 35°", "v": 58.44, "u": "tr/min", "tol": 0.02, "p": {"6.12": "unites", "66.09": "concept", "50.06": "concept"}}, {"q": "(b) Force du bras sur la boule", "v": 21.56, "u": "N", "tol": 0.02, "p": {"17.66": "concept", "14.46": "trigo", "30.79": "trigo"}}, {"q": "(c) Montée de chaque boule", "v": 2.801, "u": "cm", "tol": 0.02, "p": {"3.338": "trigo"}}, {"q": "(d) Vitesse de rotation à 45°", "v": 64.24, "u": "tr/min", "tol": 0.02, "p": {"6.727": "unites", "71.14": "concept"}}],
   d:function(p){
 var gy=H*0.93,u=Math.min(H*0.6/0.33,W*0.78/0.46),cx=W*0.5,top=H*0.2,d=0.04*u,L=0.25*u,th=35*D2R,e=0.2,ph=p>0?0:tG*0.05;
 ctx.fillStyle='#efe9df';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 var bw=Math.min(W*0.5,260),bh=H*0.1;ctx.fillStyle='#3f4a55';ctx.beginPath();ctx.roundRect(cx-bw/2,gy-bh,bw,bh,6);ctx.fill();TB('machine à vapeur',cx-bw/2+8,gy-bh*0.4,'#dfe7ef',W<520?10:11,'left');
 var px=cx+bw*0.3,py=gy-bh-12,pr=Math.min(16,H*0.04);DOT(px,py,pr,'#c7a46a');ctx.save();ctx.translate(px,py);ctx.rotate(tG*0.05);LN(-pr,0,pr,0,'#8a6d4b',2);LN(0,-pr,0,pr,'#8a6d4b',2);ctx.restore();
 LN(cx,gy-bh,cx,top-16,'#8a939c',6);LN(cx-d-6,top,cx+d+6,top,'#5c6670',5);DOT(cx,top-18,7,'#c7a46a');
 var sy=top+L*Math.cos(th)*0.72;ctx.fillStyle='#c7a46a';ctx.fillRect(cx-9,sy-6,18,12);
 function arm(phi,front){var c=Math.cos(phi),s=Math.sin(phi);if((s>=0)!==front)return;var R=d+L*Math.sin(th),hx=cx+d*c,hy=top+e*d*s,bx=cx+R*c,by=top+L*Math.cos(th)+e*R*s,br=Math.min(15,u*0.04)*(1+0.12*s);
  LN(hx,hy,bx,by,'#5c6670',3.2);LN((hx+bx)/2,(hy+by)/2,cx+4*c,sy,'#8a939c',1.6);var g=ctx.createRadialGradient(bx-br*0.35,by-br*0.35,1,bx,by,br);g.addColorStop(0,'#f4f6f8');g.addColorStop(1,'#6f7b87');ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();}
 arm(ph,false);arm(ph+Math.PI,false);
 LN(cx,gy-bh,cx,sy-6,'#8a939c',6);
 arm(ph,true);arm(ph+Math.PI,true);
 if(p<=0){ctx.strokeStyle=ORANGE;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,top-34,22,6,0,0.3,2.9);ctx.stroke();A(cx-20,top-32,-2,-3,ORANGE,'',2);}
 var R0=d+L*Math.sin(th),gx=cx-R0,gyb=top+L*Math.cos(th);LN(cx-d,top,gx,gyb,GREY,1,[3,3]);LN(cx-d,top,cx-d,top+L*0.55,GREY,1,[3,3]);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx-d,top,L*0.32,Math.PI/2,Math.PI/2+th);ctx.stroke();TB('35°',cx-d-L*0.47*Math.sin(th/2),top+L*0.47*Math.cos(th/2)+4,INK,11);
 TB('bras 25 cm',(cx-d+gx)/2-8,(top+gyb)/2-4,GREY,11,'right');TB('4,0 cm',cx+d+8,top-6,INK,10,'left');TB('1,8 kg',gx,gyb+24,INK,11);
 if(p>0){ctx.globalAlpha=p;var bx=cx+R0,by=gyb,k=Math.min(2.7,u*0.008);A(bx,by,-Math.sin(th)*21.6*k,-Math.cos(th)*21.6*k,RED,'F',2.4);A(bx,by,0,17.7*k,GREEN,'mg',2.4);
  tag('(a) 58,4 tr/min · (b) F = 21,6 N',W*0.5,H*0.06,DRED,W<520?10:12);tag('(c) +2,80 cm · (d) 64,2 tr/min',W*0.5,H*0.06+24,DGREEN,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Palet lancé vers le haut d’une rampe (examen)",
   s:2,
   st:"On lance un palet vers le haut d’une rampe rugueuse inclinée d’un angle α (coefficient de frottement cinétique μc). Pendant la montée, la somme vectorielle des forces appliquées au palet :<br><b>A.</b> est dirigée vers le haut de la rampe, dans le sens du mouvement<br><b>B.</b> est nulle tant que le palet monte<br><b>C.</b> est dirigée vers le bas de la rampe et vaut m g (sin α − μc cos α)<br><b>D.</b> est dirigée vers le bas de la rampe et vaut m g (sin α + μc cos α)",
   sol:"<b>D.</b> Une fois lancé, le palet ne reçoit plus de poussée. Forces : poids, réaction normale N = m g cos α et frottement cinétique μc N, opposé au glissement, donc vers le BAS de la rampe pendant la montée. Le long de la rampe, la composante du poids m g sin α et le frottement pointent tous deux vers le bas : résultante m g (sin α + μc cos α), vers le bas, d’où un ralentissement constant. Le piège <b>A</b> croit qu’un mouvement demande une force dans son sens ; <b>B</b> confond « il bouge » et « il est en équilibre » : sa vitesse diminue, donc la résultante n’est pas nulle ; <b>C</b> oriente le frottement vers le haut, ce qui n’est vrai que quand le palet REDESCEND.",
   d:function(p){
 var al=24*D2R,gy=H*0.86,x0=W*0.08,L=Math.min(W*0.8/Math.cos(al),H*0.7/Math.sin(al)),ca=Math.cos(al),sa=Math.sin(al);
 ctx.fillStyle='#ece6dc';ctx.beginPath();ctx.moveTo(x0,gy);ctx.lineTo(x0+L*ca,gy-L*sa);ctx.lineTo(x0+L*ca,gy);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#b9a98f';ctx.lineWidth=1;for(var k=10;k<L;k+=12){var X=x0+k*ca,Y=gy-k*sa;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+3,Y+3);ctx.stroke();}
 LN(x0,gy,x0+L*ca,gy-L*sa,INK,2.5);LN(0,gy,W,gy,INK,2);
 var v0=1,T=1.2,t=p>0?0.45:((tG/60)%(T+0.8)),tt=Math.min(t,T),s=0.12+0.62*(2*tt/T-tt*tt/(T*T)),Sx=x0+s*L*ca,Sy=gy-s*L*sa,w=Math.min(64,L*0.12);
 ctx.save();ctx.translate(Sx,Sy);ctx.rotate(-al);ctx.fillStyle='#3d3d3a';ctx.beginPath();ctx.roundRect(-w/2,-18,w,18,6);ctx.fill();ctx.fillStyle='#6b6b66';ctx.fillRect(-w/2+3,-15,w-6,4);ctx.restore();
 var Gx=Sx-7*sa,Gy=Sy-7*ca,vv=(1-tt/T);if(vv>0.02&&p===0)A(Gx+w*0.6*ca,Gy-w*0.6*sa-10,vv*50*ca,-vv*50*sa,BLUE,'v',2.4);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x0,gy,42,-al,0);ctx.stroke();TB('α',x0+48,gy-6,GREY,12,'left');
 TB('palet lancé vers le haut, il ralentit',W*0.5,H*0.08,INK,W<520?11:13);TB('μc',x0+L*ca*0.5+14,gy-L*sa*0.5+20,GREY,12,'left');
 if(p>0){ctx.globalAlpha=p;A(Gx+w*0.7*ca,Gy-w*0.7*sa-10,38*ca,-38*sa,BLUE,'v',2.2);var nx=-sa,ny=-ca;A(Gx+nx*14,Gy+ny*14,-58*ca,58*sa,ORANGE,'',2.6);TB('mg sin α',Gx+nx*30-58*ca,Gy+ny*30+58*sa,ORANGE,12,'right');A(Sx-w*0.5*ca,Sy+w*0.5*sa+2,-36*ca,36*sa,VIOLET,'',2.6);TB('frottement μc mg cos α',Sx-w*0.5*ca-36*ca+6,Sy+w*0.5*sa+36*sa+22,VIO_D,12,'left');tag('résultante : mg (sin α + μc cos α), vers le bas',W*0.5,H*0.16,DRED,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Deux wagonnets enchaînés sur une pente (examen)",
   s:3,
   st:"Deux wagonnets de mine, de <b>650 kg</b> (en haut) et <b>400 kg</b> (en bas), sont reliés par une chaîne parallèle à la voie. Ils descendent librement une voie rectiligne inclinée à <b>6°</b> ; frottements et résistance de l’air sont négligeables. Que peux-tu affirmer ?<br><b>A.</b> Le wagonnet du haut, plus lourd, descend plus vite : il rattrape celui du bas et le pousse.<br><b>B.</b> Les deux accélèrent à g sin 6° ≈ 1,03 m/s² et la chaîne n’est pas tendue.<br><b>C.</b> Ils accélèrent ensemble à 1,03 m/s², et la chaîne transmet environ 256 N.<br><b>D.</b> Ils descendent à vitesse constante, car la chaîne équilibre leurs poids.",
   sol:"<b>B.</b> Seul, chaque wagonnet aurait l’accélération m g sin 6°/m = g sin 6° = 9,81 × 0,1045 = 1,03 m/s², <b>la même</b> quelle que soit sa masse (sans frottement). Ils avancent donc exactement ensemble, sans tirer ni pousser l’un sur l’autre : la chaîne reste molle. Vérification avec une tension T inconnue : wagonnet du bas 400 a = 400 g sin 6° + T ; wagonnet du haut 650 a = 650 g sin 6° − T ; en additionnant, a = g sin 6°, puis T = 0. Le piège <b>A</b> croit qu’un corps plus lourd « tombe plus vite » ; <b>C</b> prend la différence des composantes des poids, (650 − 400) × 9,81 × sin 6° = 256 N, pour la tension, comme dans une machine d’Atwood où les deux masses tirent en sens opposés : ici, elles tirent dans le même sens ; <b>D</b> oublie que rien ne retient les wagonnets : la chaîne est une force intérieure au système.",
   d:function(p){
 var al=9*D2R,ca=Math.cos(al),sa=Math.sin(al),x0=W*0.96,y0=H*0.3,L=W*0.92/ca,xe=x0-L*ca,ye=y0+L*sa;
 ctx.fillStyle='#e7e1d6';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(xe,ye);ctx.lineTo(xe,H);ctx.lineTo(x0,H);ctx.closePath();ctx.fill();
 LN(x0,y0,xe,ye,'#6b5233',3);LN(x0,y0+5,xe,ye+5,'#6b5233',1.5);
 for(var s=0.02;s<1;s+=0.035){var X=x0-s*L*ca,Y=y0+s*L*sa;LN(X,Y+1,X,Y+8,'#8a6d4b',2);}
 var t=p>0?0.5:(tG%260)/260,s0=0.08+0.4*t*t;
 function wagon(s,w,h,lab,c){var X=x0-s*L*ca,Y=y0+s*L*sa;ctx.save();ctx.translate(X,Y);ctx.rotate(-al);ctx.fillStyle=c+'22';ctx.strokeStyle=c;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-w/2,-9-h);ctx.lineTo(w/2,-9-h);ctx.lineTo(w*0.4,-9);ctx.lineTo(-w*0.4,-9);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#6b6b66';ctx.beginPath();ctx.arc(-w*0.18,-9-h,h*0.3,Math.PI,0);ctx.arc(w*0.15,-9-h,h*0.35,Math.PI,0);ctx.fill();
  DOT(-w*0.25,-5,5,'#444');DOT(w*0.25,-5,5,'#444');ctx.fillStyle=c;ctx.font='600 11px system-ui';ctx.textAlign='center';ctx.fillText(lab,0,-9-h*0.4);ctx.restore();return {x:X,y:Y};}
 var w2=Math.min(60,W*0.13),w1=w2*1.25,gap=((w1+w2)/2+Math.max(34,W*0.06))/L,P1=wagon(s0,w1,w2*0.55,'650 kg',ORANGE),P2=wagon(s0+gap,w2,w2*0.5,'400 kg',BLUE);
 var ax=P1.x-(w1*0.42)*ca-18*sa,ay=P1.y+(w1*0.42)*sa-18*ca,bx=P2.x+(w2*0.42)*ca-18*sa,by=P2.y-(w2*0.42)*sa-18*ca;
 ctx.strokeStyle='#555';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo((ax+bx)/2,(ay+by)/2+(p>0?14*p:0),bx,by);ctx.stroke();
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(xe,ye,60,-al,0);ctx.stroke();TB('6° (pente exagérée sur le dessin)',xe+8,ye+26,GREY,11,'left');
 TB('chaîne',(ax+bx)/2,(ay+by)/2-10,'#555',11);
 if(p>0){ctx.globalAlpha=p;tag('a = g sin 6° = 1,03 m/s² pour les deux · T = 0',W*0.5,H*0.1,DGREEN,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Un bidon qu’on remplit fait démarrer un bloc (examen)",
   s:4,
   st:"Un bloc de <b>4,0 kg</b> est posé sur une table horizontale (μs = 0,35 ; μc = 0,18). Deux fils légers, passant chacun sur une poulie idéale fixée à un bord de la table, le relient à gauche à une masse de <b>0,80 kg</b> qui pend, et à droite à un bidon de masse négligeable qui pend aussi. On remplit lentement le bidon d’eau (g = 9,81 m/s²).<br><b>(a)</b> Quelle masse totale le bidon doit-il atteindre pour que le bloc se mette à glisser ?<br><b>(b)</b> Dès que le bloc démarre, on arrête de verser. Quelle est l’accélération du système ?<br><b>(c)</b> Quelle est alors la tension du fil de gauche ?<br><b>(d)</b> Combien de temps faut-il au bidon, parti du repos, pour descendre de <b>40 cm</b> ?",
   sol:"<b>(a)</b> Tant que rien ne bouge, le bidon (m₂) tire à droite avec m₂ g, la masse de gauche à gauche avec 0,80 × 9,81 = 7,85 N, et le frottement statique compense la différence, jusqu’à μs M g = 0,35 × 4,0 × 9,81 = 13,7 N. Le bloc démarre quand (m₂ − 0,80) g = μs M g ⇒ m₂ = 0,80 + 0,35 × 4,0 = <b>2,2 kg</b> (et pas 1,4 kg : la masse de gauche tire aussi, en sens contraire).<br><b>(b)</b> Dès que le bloc glisse, c’est le frottement cinétique qui agit : f = μc M g = 0,18 × 4,0 × 9,81 = 7,06 N, vers la gauche. Système (7,0 kg), axe vers la droite : (2,2 − 0,80) × 9,81 − 7,06 = 7,0 a ⇒ a = 6,67/7,0 = <b>0,953 m/s²</b>. Comme μc &lt; μs, le bloc accélère dès le départ.<br><b>(c)</b> La masse de gauche monte en accélérant : T₁ − m₁ g = m₁ a ⇒ T₁ = 0,80 × (9,81 + 0,953) = <b>8,61 N</b>. Contrôle sur le bloc : T₂ = 2,2 × (9,81 − 0,953) = 19,5 N et T₂ − T₁ − f = 3,81 N = 4,0 × 0,953 ✓.<br><b>(d)</b> MRUA depuis le repos : d = ½ a t² ⇒ t = √(2 × 0,40/0,953) = <b>0,92 s</b>.",
   num:[{"q": "(a) Masse du bidon au démarrage", "v": 2.2, "u": "kg", "tol": 0.02, "p": {"1.4": "concept", "1.52": "concept"}}, {"q": "(b) Accélération", "v": 0.953, "u": "m/s²", "tol": 0.02, "p": {"1.962": "concept", "1.076": "concept"}}, {"q": "(c) Tension du fil de gauche", "v": 8.61, "u": "N", "tol": 0.02, "p": {"7.848": "concept", "7.086": "signe"}}, {"q": "(d) Durée pour 40 cm", "v": 0.9162, "u": "s", "tol": 0.02, "p": {"0.2856": "concept", "0.6479": "formule"}}],
   d:function(p){
 var ty=H*0.36,tx1=W*0.2,tx2=W*0.8,fy=H*0.97,pr=11;
 ctx.fillStyle='#c9a77c';ctx.fillRect(tx1,ty,tx2-tx1,10);LN(tx1+12,ty+10,tx1+12,fy,'#8a6d4b',4);LN(tx2-12,ty+10,tx2-12,fy,'#8a6d4b',4);LN(0,fy,W,fy,INK,2);
 var tt=p>0?0.3:0,d=tt*tt*Math.min(W*0.12,H*0.16),bw=Math.min(46,W*0.11),bh=Math.min(34,H*0.1),bx=W*0.47+d;
 ctx.fillStyle='#eef4fb';ctx.strokeStyle=BLUE;ctx.lineWidth=2.3;ctx.beginPath();ctx.roundRect(bx-bw,ty-2*bh,2*bw,2*bh,5);ctx.fill();ctx.stroke();TB('4,0 kg',bx,ty-bh+4,BLUE_D,11);
 var pyy=ty-bh+pr;
 LN(bx-bw,ty-bh,tx1-4,ty-bh,'#7f8790',2);LN(bx+bw,ty-bh,tx2+4,ty-bh,'#7f8790',2);
 [tx1-4,tx2+4].forEach(function(x){LN(x,pyy,x+(x<W/2?10:-10),ty+4,INK,2);DOT(x,pyy,pr,'#eef1f4');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,pyy,pr,0,7);ctx.stroke();DOT(x,pyy,2.5,INK);});
 var yl=H*0.62-d,yr=H*0.7+d;LN(tx1-4-pr,pyy,tx1-4-pr,yl,'#7f8790',2);LN(tx2+4+pr,pyy,tx2+4+pr,yr,'#7f8790',2);
 blockR(tx1-4-pr,yl+13,12,13,VIOLET);TB('0,80 kg',tx1-4-pr,yl+42,VIO_D,11);var bx2=tx2+4+pr,cw2=Math.min(30,W*0.07),chh=Math.min(42,H*0.12),fl=p>0?0.62:0.15+0.55*((tG%300)/300);ctx.fillStyle='rgba(55,138,221,0.55)';ctx.fillRect(bx2-cw2/2+2,yr+6+chh*(1-fl),cw2-4,chh*fl-2);ctx.strokeStyle=DGREEN;ctx.lineWidth=2.2;ctx.beginPath();ctx.roundRect(bx2-cw2/2,yr+6,cw2,chh,5);ctx.stroke();LN(bx2-6,yr,bx2+6,yr,DGREEN,2);LN(bx2-6,yr,bx2-6,yr+6,DGREEN,2);LN(bx2+6,yr,bx2+6,yr+6,DGREEN,2);TB('bidon',bx2,yr+chh+22,DGREEN,11);if(p<=0){var jx=Math.min(W-26,bx2+cw2*0.9),jy=yr-36;ctx.save();ctx.translate(jx,jy);ctx.rotate(-0.6);ctx.fillStyle='#dfeaf6';ctx.strokeStyle=BLUE_D;ctx.lineWidth=1.8;ctx.beginPath();ctx.roundRect(-10,-14,20,26,4);ctx.fill();ctx.stroke();ctx.restore();for(var k=0;k<3;k++){var fy2=((tG*1.6+k*9)%28);DOT(bx2+4,yr-26+fy2,2.2,BLUE);}}
 TB('μc = 0,18 · μs = 0,35',W*0.5,ty+26,GREY,11);
 if(p>0){ctx.globalAlpha=p;A(bx-bw*0.5,ty-2*bh-14,46,0,GREEN,'',2.4);TB('a = 0,953 m/s²',bx-bw*0.5+52,ty-2*bh-8,DGREEN,12,'left');
  tag('(a) démarrage à m₂ = 2,2 kg',W*0.5,H*0.07,DRED,W<520?10:12);tag('(c) T₁ = 8,61 N · (d) t = 0,92 s',W*0.5,H*0.86,VIO_D,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Traîneau sur une pente verglacée (examen)",
   s:1,
   st:"Un traîneau de <b>30 kg</b> glisse sur une pente verglacée inclinée à <b>20°</b> ; les frottements sont négligeables. La somme vectorielle des forces appliquées au traîneau :<br><b>A.</b> est nulle, car la pente soutient le traîneau<br><b>B.</b> vaut 294 N, verticale, vers le bas<br><b>C.</b> vaut 101 N, parallèle à la pente, vers le bas<br><b>D.</b> vaut 277 N, perpendiculaire à la pente",
   sol:"<b>C.</b> Deux forces seulement : le poids (294 N, vertical) et la réaction de la pente, perpendiculaire à la pente puisqu’il n’y a pas de frottement. Perpendiculairement à la pente, rien ne bouge : N = m g cos 20° = 277 N compense la composante perpendiculaire du poids. Il reste la composante parallèle : m g sin 20° = 30 × 9,81 × 0,342 = <b>101 N</b>, vers le bas de la pente, d’où a = g sin 20° = 3,36 m/s², constante. Le piège <b>A</b> confond « posé sur la pente » et « en équilibre » ; <b>B</b> oublie la réaction de la pente ; <b>D</b> donne la composante du poids que la réaction compense : elle ne fait pas partie de la résultante.",
   d:function(p){
 var al=20*D2R,x0=W*0.05,y0=H*0.18,L=Math.min(W*0.9/Math.cos(al),(H*0.76)/Math.sin(al)),ca=Math.cos(al),sa=Math.sin(al),xe=x0+L*ca,ye=y0+L*sa;
 ctx.fillStyle='#eaf3fb';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(xe,ye);ctx.lineTo(xe,H);ctx.lineTo(x0,H);ctx.closePath();ctx.fill();
 LN(x0,y0,xe,ye,'#7fb0dc',3);ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=2;for(var k=30;k<L;k+=70){ctx.beginPath();ctx.moveTo(x0+k*ca,y0+k*sa+6);ctx.lineTo(x0+(k+26)*ca,y0+(k+26)*sa+6);ctx.stroke();}
 var t=p>0?0.4:(tG%240)/240,s=0.18+0.45*t*t,Sx=x0+s*L*ca,Sy=y0+s*L*sa,w=Math.min(110,W*0.22),z=w/70;
 ctx.save();ctx.translate(Sx,Sy);ctx.rotate(al);ctx.scale(z,z);w=70;ctx.strokeStyle='#8a4b2a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-w/2,-3);ctx.lineTo(w/2,-3);ctx.quadraticCurveTo(w/2+12,-3,w/2+10,-16);ctx.stroke();
 ctx.fillStyle='#c46a3b';ctx.fillRect(-w/2+4,-16,w-4,7);LN(-w*0.3,-3,-w*0.3,-10,'#8a4b2a',2);LN(w*0.3,-3,w*0.3,-10,'#8a4b2a',2);
 DOT(0,-34,7,'#f1c9a5');ctx.fillStyle=RED;ctx.beginPath();ctx.roundRect(-8,-27,16,12,4);ctx.fill();ctx.restore();w=70*z;
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(xe,ye,54,Math.PI,Math.PI+al);ctx.stroke();LN(xe-70,ye,xe,ye,GREY,1,[3,3]);TB('20°',xe-62,ye-8,GREY,11,'right');
 if(W<520)TB('traîneau 30 kg · pente verglacée',x0+8,H-12,INK,11,'left');else TB('traîneau 30 kg · pente verglacée',x0+8,y0-16,INK,12,'left');
 if(p>0){ctx.globalAlpha=p;var k=W<520?0.3:Math.min(0.42,H*0.0009),Nx=276.6*k*sa,Ny=-276.6*k*ca,Rx=100.7*k*ca,Ry=100.7*k*sa,Ox=W<520?W-95:W*0.76,Oy=-Ny+44;ctx.fillStyle='rgba(255,255,255,0.95)';ctx.strokeStyle='#dfe3e8';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(Ox-88,Oy+Ny-34,Math.min(W-4-(Ox-88),200),-Ny+294.3*k+66,10);ctx.fill();ctx.stroke();TB('bilan des forces',Ox-80,Oy+Ny-16,INK,12,'left');A(Ox,Oy,0,294.3*k,GREY,'',2.2);TB('mg = 294 N',Ox-6,Oy+294.3*k,GREY,11,'right');A(Ox,Oy,Nx,Ny,BLUE,'',2.2);TB('N = 277 N',Ox+Nx+6,Oy+Ny+12,BLUE_D,11,'left');LN(Ox,Oy+294.3*k,Ox+Rx,Oy+Ry,BLUE,1.2,[4,3]);A(Ox,Oy,Rx,Ry,GREEN,'',3.2);if(W<520){TB('somme',Ox+Rx+6,Oy+Ry-6,DGREEN,12,'left');TB('= 101 N',Ox+Rx+6,Oy+Ry+10,DGREEN,12,'left');}else TB('somme = 101 N',Ox+Rx+6,Oy+Ry+4,DGREEN,12,'left');ctx.globalAlpha=1;}
}},
  {t:"Ballon captif autour d’un mât (examen)",
   s:4,
   st:"Au jeu du ballon captif, un ballon de <b>0,40 kg</b> est attaché au sommet d’un mât vertical par une corde de longueur <b>L = 1,60 m</b>. Bien lancé, il tourne un moment sur un cercle horizontal, la corde faisant un angle <b>θ = 55°</b> avec le mât. On néglige l’air et la masse de la corde (g = 9,81 m/s²).<br><b>(a)</b> Montre que la période de rotation vaut P = 2π √(L cos θ/g), puis calcule-la.<br><b>(b)</b> La longueur est mesurée à ± 0,02 m près et l’angle à ± 2° près. Calcule l’incertitude absolue ΔP sur la période par la méthode des dérivées partielles (on additionne les contributions de L et de θ).<br><b>(c)</b> Quelle mesure faut-il améliorer en priorité pour réduire ΔP ?",
   sol:"<b>(a)</b> Rayon du cercle : R = L sin θ. Verticale : T cos θ = m g. Horizontale, vers l’axe : T sin θ = m ω² R = m ω² L sin θ ⇒ T = m ω² L. En reportant : m ω² L cos θ = m g ⇒ ω = √(g/(L cos θ)), et P = 2π/ω = 2π √(L cos θ/g) = 2π √(1,60 × 0,574/9,81) = <b>1,92 s</b>. La masse du ballon n’intervient pas.<br><b>(b)</b> P ne dépend que de L et de θ. Dérivées partielles : ∂P/∂L = P/(2L) et ∂P/∂θ = −(P/2) tan θ. ΔP = (P/2)(ΔL/L) + (P/2) tan θ · Δθ, avec Δθ en <b>radians</b> : 2° = 0,0349 rad. ΔP = 0,961 × 0,0125 + 0,961 × 1,428 × 0,0349 = 0,0120 + 0,0479 = <b>0,060 s</b>, soit P = 1,92 ± 0,06 s. (Une somme quadratique, √(0,012² + 0,048²) = 0,049 s, n’est pas la méthode demandée ici.)<br><b>(c)</b> Le terme de l’angle (0,048 s) pèse environ quatre fois plus que celui de la longueur (0,012 s) : il faut d’abord mesurer <b>θ</b> plus précisément.",
   num:[{"q": "(a) Période de rotation", "v": 1.922, "u": "s", "tol": 0.02, "p": {"2.297": "trigo", "2.537": "concept"}}, {"q": "(b) Incertitude ΔP", "v": 0.05991, "u": "s", "tol": 0.02, "p": {"2.757": "unites", "0.1198": "formule", "0.0355": "trigo", "0.04938": "formule"}}],
   d:function(p){
 var gy=H*0.92,u=Math.min(H*0.74/2.6,W*0.46/1.6),px=W*0.32,top=gy-2.5*u,L=1.6*u,th=55*D2R,R=L*Math.sin(th),dr=L*Math.cos(th),ph=p>0?0:tG*0.055;
 ctx.fillStyle='#dfe6ec';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);LN(px-R*1.15,gy+(H-gy)*0.5,px+R*1.15,gy+(H-gy)*0.5,'#f2c94c',3);
 pers(Math.max(22,px-R-28),gy,Math.min(H*0.3,96),VIOLET,1);
 var bx=px+R*Math.cos(ph),by=top+dr,br=10*(1+0.15*Math.sin(ph)),back=Math.sin(ph)<0;
 LN(px,top,px+R,top+dr,GREY,1,[3,3]);ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(px,top,30,Math.PI/2-th,Math.PI/2);ctx.stroke();TB('θ = 55°',px+8,top+46,INK,11,'left');
 TB('L = 1,60 m',px+R*0.55+8,top+dr*0.4,GREY,11,'left');TB('0,40 kg',px+R,top+dr+26,'#a07a12',11);
 function ball(){LN(px,top,bx,by,'#7f8790',1.8);var g=ctx.createRadialGradient(bx-3,by-3,1,bx,by,br);g.addColorStop(0,'#fff6cf');g.addColorStop(1,'#e2b52b');ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();}
 if(back)ball();LN(px,gy,px,top-4,'#7b8794',6);DOT(px,top-4,4,INK);if(!back)ball();
 var ir=Math.min(W*0.1,H*0.16),ix=W-ir-22,iy=H*0.3;ctx.fillStyle='#f6f8fa';ctx.strokeStyle='#dfe3e8';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(ix-ir-14,iy-ir-26,2*ir+28,2*ir+40,8);ctx.fill();ctx.stroke();
 TB('vu d’en haut',ix,iy-ir-10,GREY,10);ctx.strokeStyle=AX;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.stroke();DOT(ix,iy,4,INK);
 DOT(ix+ir*Math.cos(ph),iy+ir*Math.sin(ph),5,'#e2b52b');A(ix+ir*Math.cos(ph),iy+ir*Math.sin(ph),-Math.sin(ph)*16,Math.cos(ph)*16,ORANGE,'',1.8);
 if(p>0){ctx.globalAlpha=p;LN(ix,iy,ix+ir,iy,DGREEN,1.4);TB('L sin θ',ix+ir/2,iy-5,DGREEN,10);
  tag('P = 2π√(L cos θ / g) = 1,92 s',W*0.5,H*0.06,DGREEN,12);tag('ΔP ≈ 0,06 s (surtout à cause de θ)',W*0.5,H*0.06+24,DRED,11);ctx.globalAlpha=1;}
}},
  {t:"Gomme sur un classeur qu’on incline (examen)",
   s:2,
   st:"Une gomme de <b>25 g</b> est posée sur la couverture d’un classeur. On soulève lentement un côté du classeur : la gomme se met à glisser quand la couverture fait <b>22°</b> avec l’horizontale. Une fois lancée d’une pichenette, elle descend à vitesse constante quand la couverture est inclinée à <b>16°</b>. Les coefficients de frottement statique μs et cinétique μc valent :<br><b>A.</b> μs ≈ 0,29 et μc ≈ 0,40<br><b>B.</b> μs ≈ 0,40 et μc ≈ 0,29<br><b>C.</b> μs ≈ 0,37 et μc ≈ 0,28<br><b>D.</b> μs ≈ 0,40 et μc = 0",
   sol:"<b>B.</b> Au seuil du glissement, le frottement statique est maximal : m g sin 22° = μs m g cos 22° ⇒ μs = tan 22° = <b>0,40</b>. À vitesse constante, la résultante est nulle : m g sin 16° = μc m g cos 16° ⇒ μc = tan 16° = <b>0,29</b>. La masse (25 g) se simplifie : elle ne sert à rien. Le piège <b>A</b> inverse statique et cinétique, alors que μs est toujours au moins égal à μc ; <b>C</b> prend le sinus au lieu de la tangente ; <b>D</b> croit qu’à vitesse constante il n’y a plus de frottement : sans frottement, la gomme accélérerait à g sin 16° au lieu de descendre à vitesse constante.",
   d:function(p){
 var ty=H*0.84,hx=W*0.12,L=Math.min(W*0.62,H*0.62/Math.sin(22*D2R)),a1=22*D2R,a2=16*D2R;
 ctx.fillStyle='#e3cfae';ctx.fillRect(0,ty,W,H-ty);LN(0,ty,W,ty,'#8a6d4b',2.5);
 ctx.strokeStyle='#b0b8c2';ctx.setLineDash([5,4]);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(hx,ty);ctx.lineTo(hx+L*Math.cos(a2),ty-L*Math.sin(a2));ctx.stroke();ctx.setLineDash([]);if(W>=520)TB('16° : descend à v constante',hx+L*Math.cos(a2)+6,ty-L*Math.sin(a2)+4,GREY,11,'left');else TB('pointillé : 16°, elle descend à v constante',W/2,ty+24,'#6b5233',11);
 ctx.save();ctx.translate(hx,ty);ctx.rotate(-a1);ctx.fillStyle='#4a7bd0';ctx.beginPath();ctx.roundRect(0,-8,L,8,2);ctx.fill();ctx.fillStyle='#7aa2e3';ctx.fillRect(4,-7,L-8,2);
 var t=p>0?0:(tG%200)/200,s=L*0.5-(t>0.5?(t-0.5)*(t-0.5)*L*0.6:0);ctx.fillStyle='#f4a7b9';ctx.strokeStyle='#c76b82';ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(s-26,-28,52,20,4);ctx.fill();ctx.stroke();ctx.fillStyle='#7aa2e3';ctx.fillRect(s+8,-28,18,20);ctx.restore();
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(hx,ty,54,-a1,0);ctx.stroke();TB('22°',hx+60,ty-8,INK,12,'left');
 TB('gomme 25 g : elle part à 22°',W*0.5,H*0.08,INK,W<520?11:13);
 if(p>0){ctx.globalAlpha=p;tag('μs = tan 22° = 0,40',W*0.7,H*0.2,DGREEN,12);tag('μc = tan 16° = 0,29',W*0.7,H*0.2+26,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Câble de monte-charge : charge maximale (examen)",
   s:2,
   st:"Sur un chantier, un monte-charge suspend sa plate-forme à un câble d’acier de <b>25 m</b> de long et de <b>6,0 mm de diamètre</b> (module de Young E = <b>210 GPa</b>). Pour la sécurité, l’allongement du câble ne doit pas dépasser <b>1,0 cm</b>. Quelle masse maximale (plate-forme comprise) le câble peut-il porter à l’arrêt ?<br><b>A.</b> 242 kg<br><b>B.</b> 968 kg<br><b>C.</b> 2,38·10³ kg<br><b>D.</b> 2,42·10⁴ kg",
   sol:"<b>A.</b> À l’arrêt, la tension du câble équilibre le poids : F = m·g. Pour un câble, F/S = E·ΔL/L (loi de Hooke), avec une section S = π·r² = π × (3,0·10⁻³)² = 2,83·10⁻⁵ m². Force maximale : F = E·S·ΔL/L = 2,1·10¹¹ × 2,83·10⁻⁵ × 0,010/25 = 2,38·10³ N, donc m = F/g = <b>242 kg</b>. Les pièges : <b>B</b> prend le diamètre (6,0 mm) pour le rayon : la section est 4 fois trop grande ; <b>C</b> s’arrête à la force, en newtons, et l’écrit en kilogrammes ; <b>D</b> convertit 28,3 mm² comme des cm² (28,3·10⁻⁴ m² au lieu de 28,3·10⁻⁶ m²).",
   d:function(p){var fs=W<520?11:13,cx=W*.4,top=H*.07,gy=H*.93,len=H*.6,dl=p*H*.05,by=top+28+len+dl;
LN(W*.08,top,W*.72,top,'#c98b2e',8);LN(W*.12,top,W*.12,gy,'#c98b2e',6);floor(W*.04,W*.96,gy);
DOT(cx,top+10,12,'#9aa6b2');DOT(cx,top+10,4,INK);LN(cx,top+22,cx,by,'#555',2.2);
ctx.fillStyle='#8f9aa5';ctx.fillRect(cx-W*.1,by,W*.2,8);LN(cx,by,cx-W*.08,by-22,'#777',1);LN(cx,by,cx+W*.08,by-22,'#777',1);
for(var i=0;i<3;i++)for(var j=0;j<4;j++){ctx.fillStyle=(i+j)%2?'#c4683b':'#b5592f';ctx.fillRect(cx-W*.09+j*W*.045,by-16-i*10,W*.043,9);}
LN(cx+W*.14,top+22,cx+W*.14,top+28+len,GREY,1.2);TB('L = 25 m',cx+W*.14+6,top+28+len/2,GREY,fs,'left');
var ix=W*.84,iy=H*.3,ir=Math.min(W*.06,H*.1);ctx.fillStyle='#d9dee3';ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.stroke();
LN(ix-ir,iy,ix+ir,iy,DRED,1.4);TB('Ø 6,0 mm',ix,iy+ir+fs+4,DRED,fs);TB('acier, E = 210 GPa',ix,iy-ir-8,INK,fs);
if(p>0){LN(cx-W*.14,top+28+len,cx-W*.14,by,VIOLET,2);if(p>.6){TB('ΔL = 1,0 cm (exagéré)',cx,by+26,VIOLET,fs);ctx.globalAlpha=Math.min(1,(p-.6)*2.5);tag('m max ≈ 242 kg',ix,H*.62,DGREEN,fs+1);LN(ix,iy,ix+ir,iy,DGREEN,2);TB('r = 3,0 mm',ix,iy-4,DGREEN,fs-1);ctx.globalAlpha=1;}}
}}
 ]},
 {ch:"MRU / MRUA", ex:[
  {t:"Jet d’arrosage : redresser la buse (examen)",
   s:2,
   st:"Malik arrose la pelouse (sol horizontal) en tenant la buse du tuyau au ras du sol. Buse inclinée à <b>25°</b> au-dessus de l’horizontale, le jet retombe à <b>4,2 m</b> de lui. Il redresse la buse à <b>65°</b>, sans changer la vitesse à laquelle l’eau sort. L’air ne freine pas l’eau. Le jet retombe maintenant à environ :<br><b>A.</b> 10,9 m<br><b>B.</b> 4,2 m<br><b>C.</b> 5,5 m<br><b>D.</b> 2,0 m",
   sol:"<b>B.</b> Pour un jet qui retombe à sa hauteur de départ, la portée vaut D = v₀² sin(2θ)/g. Or sin(2 × 65°) = sin 130° = sin 50° = sin(2 × 25°) : deux angles complémentaires (25° + 65° = 90°) donnent la même portée, <b>4,2 m</b>. Le jet à 65° monte plus haut et reste plus longtemps en l’air, mais il avance moins vite horizontalement : les deux effets se compensent exactement. Le piège <b>A</b> suppose la portée proportionnelle à l’angle (4,2 × 65/25 = 10,9 m) ; <b>C</b> (4,2/sin 50° = 5,5 m) est la portée maximale, atteinte seulement à 45° ; <b>D</b> ne garde que la composante horizontale de la vitesse (portée proportionnelle à cos θ : 2,0 m).",
   d:function(p){
 var gy=H*0.84,x0=Math.max(W*0.12,48),Dm=4.2,u=Math.min((W-x0-30)*0.8/Dm,H*0.62/2.25),t25=Math.tan(25*D2R),t65=Math.tan(65*D2R);
 function yj(x,t){return x*t*(1-x/Dm);}
 ctx.fillStyle='#e7f5ee';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,DGREEN,2.5);
 for(var i=4;i<W;i+=10)LN(i,gy,i+3,gy-6,GREEN,1);
 pers(x0-24,gy,Math.min(76,H*0.24),BLUE_D,1);
 ctx.save();ctx.translate(x0,gy-5);ctx.rotate(-25*D2R);ctx.fillStyle='#4a4f55';ctx.fillRect(-16,-3,18,6);ctx.restore();
 ctx.strokeStyle='rgba(55,138,221,0.3)';ctx.lineWidth=3;ctx.beginPath();
 for(var k=0;k<=40;k++){var xx=Dm*k/40,X=x0+xx*u,Y=gy-5-yj(xx,t25)*u;k?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();
 for(var j=0;j<16;j++){var s=((j/16)+tG*0.005)%1,x2=s*Dm;DOT(x0+x2*u,gy-5-yj(x2,t25)*u,2.6,BLUE);}
 ctx.strokeStyle=GREY;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x0,gy-5,34,-25*D2R,0);ctx.stroke();TB('25°',x0+40,gy-10,GREY,11,'left');
 var xe=x0+Dm*u;LN(x0,gy+14,xe,gy+14,INK,1);LN(x0,gy+9,x0,gy+19,INK,1);LN(xe,gy+9,xe,gy+19,INK,1);TB('4,2 m',(x0+xe)/2,gy+29,INK,12);
 TB('Buse redressée à 65° : où retombe le jet ?',W/2,H*0.08,INK,W<520?12:14);
 if(p>0){ctx.globalAlpha=p;ctx.setLineDash([6,4]);ctx.strokeStyle=GREEN;ctx.lineWidth=2.4;ctx.beginPath();
  for(var q=0;q<=60;q++){var xq=Dm*q/60,Xq=x0+xq*u,Yq=gy-5-yj(xq,t65)*u;q?ctx.lineTo(Xq,Yq):ctx.moveTo(Xq,Yq);}ctx.stroke();ctx.setLineDash([]);
  tag('65° : même point, 4,2 m',Math.min(W-90,x0+Dm*u*0.5+90),gy-5-yj(Dm*0.5,t65)*u+30,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Jongleur : le graphe de la vitesse (examen)",
   s:2,
   st:"Un jongleur lance une balle tout droit vers le haut et la rattrape à la même hauteur ; l’air est négligé. On oriente l’axe vertical <b>vers le bas</b>. Parmi les graphes dessinés, lequel donne la composante verticale v(t) de la vitesse entre le lancer et la réception ?<br><b>A.</b> le graphe A (droite croissante, de −v₀ à +v₀)<br><b>B.</b> le graphe B (droite décroissante, de +v₀ à −v₀)<br><b>C.</b> le graphe C (palier à −v₀, saut brusque au sommet, puis palier à +v₀)<br><b>D.</b> le graphe D (droite décroissante, de +v₀ à 0)",
   sol:"<b>A.</b> Axe vers le bas : au lancer, la balle monte, donc v = −v₀ (négative). La seule force est le poids, vers le bas : a = +g, constante et positive. La vitesse vaut donc v(t) = −v₀ + g t : sur le graphe, c’est un segment qui monte avec une pente +g, passe par zéro au sommet (t = v₀/g), devient positif pendant la descente et atteint +v₀ quand la balle retombe dans la main (même hauteur, sans frottement). Le piège <b>B</b> est le bon graphe pour un axe orienté vers le HAUT : changer l’orientation change tous les signes ; <b>C</b> fait comme si la vitesse gardait sa valeur pendant la montée et basculait d’un coup au sommet : le poids agit pourtant à chaque instant, il freine la balle puis l’accélère ; <b>D</b> s’arrête au sommet, comme si la balle y restait.",
   d:function(p){
 var wide=W>=620,cols=wide?4:2,rows=wide?1:2,top=H*0.13,gw=(W-16)/cols,gh=(H-top-8)/rows;
 TB('Axe vertical orienté vers le BAS',W/2,H*0.06,INK,W<520?12:14);
 var G=[[[0,-1],[1,1]],[[0,1],[1,-1]],[[0,-1],[0.5,-1],[0.5,1],[1,1]],[[0,1],[1,0]]];
 function mini(x0,y0,w,h,lab,pts,ok){ctx.fillStyle=ok?'#e9f7f1':'#fbfcfd';ctx.strokeStyle=ok?GREEN:'#dfe3e8';ctx.lineWidth=ok?2.4:1.2;ctx.beginPath();ctx.roundRect(x0,y0,w,h,9);ctx.fill();ctx.stroke();
  var ox=x0+18,oy=y0+h/2+8,ww=w-36,hh=Math.min(h/2-28,ww*0.6);
  LN(ox,oy,ox+ww+8,oy,AX,1.4);LN(ox,oy+hh+8,ox,oy-hh-8,AX,1.4);T('t',ox+ww+10,oy-4,GREY,11,'left');T('v',ox+6,oy-hh-2,GREY,11,'left');
  LN(ox-4,oy-hh,ox+4,oy-hh,GREY,1);LN(ox-4,oy+hh,ox+4,oy+hh,GREY,1);
  ctx.strokeStyle=BLUE_D;ctx.lineWidth=2.6;ctx.beginPath();pts.forEach(function(q,i){var X=ox+q[0]*ww,Y=oy-q[1]*hh;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.stroke();
  TB(lab,x0+w-12,y0+20,ok?DGREEN:INK,15,'right');}
 for(var i=0;i<4;i++)mini(8+(i%cols)*gw+3,top+Math.floor(i/cols)*gh+3,gw-6,gh-6,'ABCD'[i],G[i],p>0&&i===0);
 if(p>0){ctx.globalAlpha=p;TB('pente +g, de −v₀ à +v₀',W/2,H*0.115,DGREEN,11);ctx.globalAlpha=1;}
}},
  {t:"Balle lancée sur une lune glacée (examen)",
   s:1,
   st:"Sur une lune glacée sans atmosphère, une astronaute lance une balle tout droit vers le haut à <b>4,0 m/s</b>. La balle retombe dans sa main, à la même hauteur, <b>5,0 s</b> après le lancer. L’intensité de la pesanteur sur cette lune vaut :<br><b>A.</b> 0,80 m/s²<br><b>B.</b> 3,2 m/s²<br><b>C.</b> 1,6 m/s²<br><b>D.</b> 0,32 m/s²",
   sol:"<b>C.</b> Sans air, la montée et la descente durent autant : la montée dure 5,0/2 = 2,5 s. Au sommet, v = 0 : 0 = v₀ − g t ⇒ g = 4,0/2,5 = <b>1,6 m/s²</b> (autre chemin : y = v₀ t − ½ g t² = 0 au retour ⇒ g = 2v₀/t). Le piège <b>A</b> attribue les 5,0 s à la seule montée ; <b>B</b> applique g = 2v₀/t avec la durée de la montée au lieu de celle du vol complet ; <b>D</b> divise par t² au lieu de t : les unités (m/s divisé par s² donne m/s³) suffisent à l’écarter.",
   d:function(p){
 ctx.fillStyle='#14213d';ctx.fillRect(0,0,W,H);
 for(var i=1;i<60;i++){var rx=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,ry=Math.abs(Math.sin(i*78.233)*12345.678)%1;DOT(rx*W,ry*H*0.75,i%7===0?1.6:0.9,'#dfe7f5');}
 DOT(W*0.86,H*0.17,Math.min(34,H*0.1),'#e6a86b');ctx.strokeStyle='#c98a4e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(W*0.86-30,H*0.17-4);ctx.lineTo(W*0.86+30,H*0.17+4);ctx.stroke();
 var gy=H*0.86;ctx.fillStyle='#dbe9f5';ctx.beginPath();ctx.moveTo(0,gy);ctx.quadraticCurveTo(W/2,gy-18,W,gy);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
 var ax=W*0.38,hy=gy-Math.min(56,H*0.17),u=(hy-H*0.14)/5.1;
 ctx.fillStyle='#f4f6f8';ctx.strokeStyle='#9aa7b5';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(ax-30,hy+2,22,gy-hy-14,6);ctx.fill();ctx.stroke();
 LN(ax-24,gy-14,ax-26,gy-1,'#f4f6f8',6);LN(ax-14,gy-14,ax-12,gy-1,'#f4f6f8',6);
 DOT(ax-19,hy-8,12,'#f4f6f8');DOT(ax-16,hy-8,7,'#f2b84b');LN(ax-10,hy+8,ax+2,hy-2,'#f4f6f8',5);
 var t=p>0?2.5:((tG/60)%5.6),tt=Math.min(t,5),y=hy-6-(4*tt-0.8*tt*tt)*u;
 ctx.setLineDash([3,4]);LN(ax+4,hy-6,ax+4,hy-6-5*u,'#7d8ba0',1);ctx.setLineDash([]);
 DOT(ax+4,y,6,'#ff8a5c');
 A(ax+22,hy-10,0,-40,'#9fd3ff','',2.2);TB('v₀ = 4,0 m/s',ax+30,hy-30,'#cfe6ff',12,'left');
 TB('retour dans la main après 5,0 s',W*0.5,H*0.08,'#ffffff',W<520?12:13);
 TB('t = '+tt.toFixed(1).replace('.',',')+' s',ax+30,hy-6-5*u+8,'#cfe6ff',12,'left');
 if(p>0){ctx.globalAlpha=p;tag('montée : 2,5 s → g = 4,0/2,5 = 1,6 m/s²',W*0.5,H*0.94,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Le tram et le cycliste (examen)",
   s:3,
   st:"Un cycliste roule en ligne droite à la vitesse constante de <b>6,0 m/s</b>. Il passe devant un tram arrêté à un quai. <b>2,0 s</b> plus tard, le tram démarre dans le même sens avec une accélération constante de <b>0,50 m/s²</b>. Quelle distance le tram a-t-il parcourue au moment où il rattrape le cycliste ?<br><b>A.</b> 194 m<br><b>B.</b> 94 m<br><b>C.</b> 144 m<br><b>D.</b> 167 m",
   sol:"<b>D.</b> Origine au quai, t = 0 au démarrage du tram. À cet instant, le cycliste a déjà 6,0 × 2,0 = 12 m d’avance : x_c = 12 + 6,0 t et x_tram = ½ × 0,50 × t² = 0,25 t². Rattrapage : 0,25 t² − 6,0 t − 12 = 0 ⇒ t = (6,0 + √(36 + 12))/0,50 = 25,9 s (l’autre racine est négative). Distance du tram : 0,25 × 25,9² = <b>167 m</b> (contrôle : 12 + 6,0 × 25,86 = 167 m ✓). Le piège <b>A</b> met dans ½ a t² le temps compté depuis le passage du cycliste (25,9 + 2,0 = 27,9 s ⇒ 194 m), alors que le tram n’a démarré que 2,0 s plus tard ; <b>B</b> oublie le ½ de ½ a t² ; <b>C</b> oublie les 12 m d’avance pris pendant les 2,0 s.",
   d:function(p){
 var gy=H*0.6,x0=Math.max(W*0.08,86),xs=(W-x0-26)/178,t=p>0?25.86:((tG/60)*3)%30-2;
 ctx.fillStyle='#d9dde2';ctx.fillRect(0,gy,W,26);LN(0,gy+8,W,gy+8,'#8d969f',2);LN(0,gy+18,W,gy+18,'#8d969f',2);
 ctx.fillStyle='#c7ccd2';ctx.fillRect(x0-70,gy-6,74,6);TB('quai',x0-34,gy+44,GREY,11);
 var xt=t>0?0.25*t*t:0,xc=6*(t+2),Tx=x0+xt*xs,tl=Math.min(80,W*0.2),th=Math.min(34,H*0.1);
 ctx.fillStyle='#e6f1fb';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(Tx-tl,gy-th,tl,th,[4,12,4,4]);ctx.fill();ctx.stroke();
 for(var i=0;i<3;i++){ctx.fillStyle='#bcd6ec';ctx.fillRect(Tx-tl+6+i*tl*0.3,gy-th+6,tl*0.22,th*0.4);}TB('tram',Tx-tl/2,gy-th-6,BLUE_D,11);
 var Cx=x0+xc*xs,cy=gy-9;ctx.strokeStyle=RED;ctx.lineWidth=2;ctx.beginPath();ctx.arc(Cx-9,cy,7,0,7);ctx.stroke();ctx.beginPath();ctx.arc(Cx+9,cy,7,0,7);ctx.stroke();
 LN(Cx-9,cy,Cx,cy-10,RED,2);LN(Cx,cy-10,Cx+9,cy,RED,2);LN(Cx,cy-10,Cx-2,cy-24,RED,2.5);DOT(Cx-1,cy-29,4.5,'#f1c9a5');
 TB('6,0 m/s',Cx,cy-38,DRED,11);
 TB('t = '+(t<0?'−':'')+Math.abs(t).toFixed(1).replace('.',',')+' s',W*0.5,H*0.12,INK,13);
 TB(t<0?'le cycliste passe devant le tram arrêté':'le tram démarre : a = 0,50 m/s²',W*0.5,H*0.12+20,GREY,11);
 if(p>0){ctx.globalAlpha=p;LN(x0,gy+34,Tx,gy+34,DGREEN,1.5);LN(x0,gy+28,x0,gy+40,DGREEN,1.5);LN(Tx,gy+28,Tx,gy+40,DGREEN,1.5);tag('167 m',(x0+Tx)/2,gy+52,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Du graphe v(t) au graphe x(t) (examen)",
   s:2,
   st:"Une voiture roule en ligne droite à vitesse constante, puis freine uniformément jusqu’à l’arrêt et reste arrêtée. Son graphe v(t) est dessiné dans le cadre orange (v &gt; 0 dans le sens du mouvement). Lequel des graphes x(t) dessinés lui correspond ?<br><b>A.</b> le graphe A (droite croissante, puis droite décroissante, puis palier)<br><b>B.</b> le graphe B (palier, puis descente en ligne droite jusqu’à 0, puis nul)<br><b>C.</b> le graphe C (droite croissante, puis courbe qui s’aplatit, puis palier)<br><b>D.</b> le graphe D (droite croissante, puis courbe de plus en plus raide, puis palier)",
   sol:"<b>C.</b> La vitesse est la pente de x(t). Phase 1 : v constante et positive ⇒ x(t) est une droite croissante. Phase 2 : v diminue linéairement jusqu’à 0 ⇒ la pente de x(t) diminue : arc de parabole qui s’aplatit (concavité vers le bas), sans jamais redescendre puisque v reste positive. Phase 3 : v = 0 ⇒ x ne change plus : palier horizontal, à la position d’arrêt (et pas en x = 0). Le piège <b>A</b> fait reculer la voiture pendant le freinage (x diminue) : freiner, ce n’est pas faire marche arrière ; <b>B</b> recopie la forme de v(t) au lieu de lire la pente ; <b>D</b> rend la pente de plus en plus forte pendant le freinage, comme si la voiture accélérait.",
   d:function(p){
 var wide=W>=620,top=H*0.04;
 function box(x0,y0,w,h,lab,pts,ok,yl,given){ctx.fillStyle=given?'#fff8ec':ok?'#e9f7f1':'#fbfcfd';ctx.strokeStyle=given?ORANGE:ok?GREEN:'#dfe3e8';ctx.lineWidth=ok||given?2.2:1.2;ctx.beginPath();ctx.roundRect(x0,y0,w,h,9);ctx.fill();ctx.stroke();
  var ox=x0+18,oy=y0+h-14,ww=w-34,hh=h-36;LN(ox,oy,ox+ww+8,oy,AX,1.4);LN(ox,oy,ox,oy-hh-8,AX,1.4);T('t',ox+ww+10,oy-4,GREY,11,'left');T(yl,ox+6,oy-hh-2,GREY,11,'left');
  ctx.strokeStyle=given?ORA2:BLUE_D;ctx.lineWidth=2.6;ctx.beginPath();pts.forEach(function(q,i){var X=ox+q[0]*ww,Y=oy-q[1]*hh;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.stroke();
  [0.35,0.7].forEach(function(v){LN(ox+v*ww,oy,ox+v*ww,oy-hh,'#eceff2',1,[2,3]);});TB(lab,x0+w-10,y0+18,given?ORANGE:ok?DGREEN:INK,14,'right');}
 var Av=[];for(var i=0;i<=40;i++){var t=i/40,x;if(t<0.35)x=t;else if(t<0.7){var q=t-0.35;x=0.35+q-q*q/0.7;}else x=0.525;Av.push([t,x/0.525*0.95]);}
 var Bv=[[0,0.85],[0.35,0.85],[0.7,0],[1,0]],Cv=[[0,0],[0.35,0.75],[0.7,0.3],[1,0.3]],Dv=[];for(var j=0;j<=40;j++){var u=j/40,y;if(u<0.35)y=u*0.6;else if(u<0.7){var w=(u-0.35)/0.35;y=0.21+0.74*w*w;}else y=0.95;Dv.push([u,y]);}
 var V=[[0,0.8],[0.35,0.8],[0.7,0],[1,0]],L=[Cv,Bv,Av,Dv];
 if(wide){var gw0=W*0.3;box(8,top,gw0-14,H-top-8,'v(t) donné',V,false,'v',true);var gx=gw0,gw=(W-gw0-8)/2,gh=(H-top-8)/2;for(var k=0;k<4;k++)box(gx+(k%2)*gw+3,top+Math.floor(k/2)*gh+3,gw-6,gh-6,'ABCD'[k],L[k],p>0&&k===2,'x');}
 else{var vh=H*0.3;box(8,top,W-16,vh,'v(t) donné',V,false,'v',true);var gw2=(W-16)/2,gh2=(H-top-vh-10)/2;for(var m=0;m<4;m++)box(8+(m%2)*gw2+3,top+vh+6+Math.floor(m/2)*gh2+3,gw2-6,gh2-6,'ABCD'[m],L[m],p>0&&m===2,'x');}
}},
  {t:"Ballon frappé vers le haut : vitesse à mi-hauteur (examen)",
   s:2,
   st:"Une joueuse de volley frappe le ballon, qui s’élève tout droit, avec une vitesse initiale v₀ ; l’air est négligé. Au moment où le ballon, en montant, atteint la <b>moitié</b> de sa hauteur maximale, sa vitesse vaut :<br><b>A.</b> v₀/√2 ≈ 0,71 v₀<br><b>B.</b> v₀/2<br><b>C.</b> (1 − 1/√2) v₀ ≈ 0,29 v₀<br><b>D.</b> (√3/2) v₀ ≈ 0,87 v₀",
   sol:"<b>A.</b> Hauteur maximale (v = 0) : h_max = v₀²/(2g). À h = h_max/2 = v₀²/(4g) : v² = v₀² − 2 g h = v₀² − v₀²/2 = v₀²/2 ⇒ v = <b>v₀/√2 ≈ 0,71 v₀</b>. En énergie : la moitié de l’énergie cinétique est devenue énergie potentielle, donc c’est v² qui est divisé par deux, pas v. Le piège <b>B</b> suppose la vitesse proportionnelle à la hauteur qui reste à monter ; <b>C</b> soustrait les vitesses au lieu de leurs carrés (v = v₀ − √(2 g h)) ; <b>D</b> oublie le facteur 2 dans v² = v₀² − 2 g h.",
   d:function(p){
 var gy=H*0.94,bx=W*0.36,hy=gy-Math.min(70,H*0.2),top=H*0.16,hm=hy-top;
 var tt=(tG/60*0.5)%2,yy=tt<1?1-(1-tt)*(1-tt):1-(tt-1)*(tt-1);if(p>0)yy=0.5;
 LN(0,gy,W,gy,INK,2);pers(bx-26,gy,Math.min(80,H*0.24),VIOLET,1);
 ctx.setLineDash([3,4]);LN(bx,hy,bx,top,GREY,1);ctx.setLineDash([]);
 LN(bx-12,top,bx+60,top,GREY,1);TB('h_max',bx+64,top+4,GREY,11,'left');LN(bx-12,hy-hm/2,bx+60,hy-hm/2,ORANGE,1.4,[5,3]);TB('h_max / 2 : v = ?',bx+64,hy-hm/2+4,ORANGE,12,'left');
 var y=hy-yy*hm;DOT(bx,y,10,'#fff');ctx.strokeStyle='#e0a300';ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,y,10,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(bx-10,y);ctx.quadraticCurveTo(bx,y-8,bx+10,y);ctx.stroke();
 A(bx-22,hy-4,0,-36,BLUE,'',2.2);TB('v₀',bx-28,hy-26,BLUE_D,12,'right');
 var gx=Math.min(W-52,Math.max(W*0.7,bx+175)),bw=16,bh=hm;LN(gx-6,hy,gx+60,hy,AX,1);var ec=1-yy,ep=yy;
 ctx.fillStyle=BLUE;ctx.fillRect(gx,hy-ec*bh*0.9,bw,ec*bh*0.9);ctx.fillStyle=ORANGE;ctx.fillRect(gx+26,hy-ep*bh*0.9,bw,ep*bh*0.9);TB('Ec',gx+8,hy+16,BLUE_D,11);TB('Ep',gx+34,hy+16,ORANGE,11);
 if(p>0){ctx.globalAlpha=p;tag('Ec divisée par 2 ⇒ v = v₀/√2',W*0.5,H*0.06,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Colis parachuté : le graphe de sa vitesse (examen)",
   s:2,
   st:"Un hélicoptère en vol stationnaire largue un colis de ravitaillement. Pendant les premières secondes, le colis tombe presque librement (on néglige l’air). Puis son parachute s’ouvre d’un coup : la force de l’air sur le parachute, qui grandit avec la vitesse, dépasse alors largement le poids, et le colis finit par descendre à vitesse constante. L’axe vertical est orienté <b>vers le bas</b>. Quel graphe dessiné décrit la composante verticale v(t) de sa vitesse ?<br><b>A.</b> le graphe A (montée en ligne droite, puis descente en ligne droite jusqu’à un palier positif)<br><b>B.</b> le graphe B (montée en ligne droite, puis droite moins pentue qui monte encore)<br><b>C.</b> le graphe C (montée en ligne droite, puis courbe qui redescend vers un palier positif)<br><b>D.</b> le graphe D (montée en ligne droite, puis chute brutale sous zéro, puis retour vers un palier positif)",
   sol:"<b>C.</b> Axe vers le bas : le colis descend tout le temps, donc v reste positive. Avant l’ouverture, seul le poids agit : a = +g, v(t) est une droite qui monte depuis 0. À l’ouverture, la force de l’air dépasse le poids : la résultante est vers le haut et le colis ralentit, tout en continuant de descendre. Comme cette force diminue quand la vitesse diminue, le freinage s’atténue : la courbe s’aplatit et tend vers la vitesse limite, atteinte quand la force de l’air égale le poids. Le piège <b>A</b> dessine un freinage constant : une droite supposerait une force de l’air constante, alors qu’elle baisse avec la vitesse ; <b>B</b> croit que le parachute réduit seulement l’accélération : à l’ouverture, la force de l’air est plus grande que le poids, le colis ralentit vraiment ; <b>D</b> fait remonter le colis : c’est l’illusion des vidéos filmées par un parachutiste qui tombe encore vite, mais un parachute ne fait jamais remonter ce qu’il freine.",
   d:function(p){
 var lw=Math.min(W*0.24,130),gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#bfdcf5');gr.addColorStop(1,'#eef6fd');ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(4,4,lw,H-8,8);ctx.fill();
 var hx=lw*0.5,hy=H*0.1,hs=Math.min(lw*0.17,22);ctx.fillStyle='#5c6b7a';ctx.beginPath();ctx.ellipse(hx,hy,hs,hs*0.5,0,0,7);ctx.fill();LN(hx+hs*0.8,hy-2,hx+hs*2,hy-5,'#5c6b7a',3);LN(hx+hs*2,hy-9,hx+hs*2,hy-1,'#5c6b7a',2);
 var ro=Math.abs(Math.cos(tG*0.5));LN(hx-hs*1.6*ro,hy-hs*0.75,hx+hs*1.6*ro,hy-hs*0.75,INK,2);LN(hx,hy-hs*0.5,hx,hy-hs*0.75,INK,2);
 var tc=((tG/60)*0.55)%3,t1=0.9,y1=H*0.42,y;if(p>0)tc=2.2;
 if(tc<t1)y=hy+18+(y1-hy-18)*(tc/t1)*(tc/t1);else y=y1+(H*0.86-y1)*Math.min(1,(tc-t1)/1.8);
 var cs=Math.min(14,lw*0.11);if(tc>=t1){var op=Math.min(1,(tc-t1)*4),cw=cs*2.6*op;ctx.fillStyle='#e8743b';ctx.beginPath();ctx.ellipse(hx,y-cs*3,cw,cs*1.1*op+1,0,Math.PI,0);ctx.fill();LN(hx-cw,y-cs*3,hx-cs*0.6,y-cs*0.6,'#7f8790',1);LN(hx+cw,y-cs*3,hx+cs*0.6,y-cs*0.6,'#7f8790',1);}
 ctx.fillStyle='#c9a26b';ctx.strokeStyle='#8a6d4b';ctx.lineWidth=1.5;ctx.beginPath();ctx.rect(hx-cs*0.7,y-cs*0.6,cs*1.4,cs*1.2);ctx.fill();ctx.stroke();
 TB('axe ↓ positif',lw*0.5,H*0.97-4,GREY,10);
 var gx0=lw+14,gw=(W-gx0-6)/2,gh=(H*0.96-H*0.16)/2,y00=H*0.16;
 var C4=[[],[],[],[]];for(var i=0;i<=60;i++){var s=i/60,v=[0,0,0,0];if(s<0.35){v=[s/0.35*0.9,s/0.35*0.9,s/0.35*0.9,s/0.35*0.9];}else{var q=s-0.35;v[0]=q<0.25?0.9-0.6*q/0.25:0.3;v[1]=0.9+q*0.25;v[2]=0.3+0.6*Math.exp(-q*9);v[3]=q<0.05?0.9-1.4*q/0.05:-0.5+0.8*(1-Math.exp(-(q-0.05)*10));}for(var j=0;j<4;j++)C4[j].push([s,v[j]]);}
 for(var k=0;k<4;k++){var x0=gx0+(k%2)*gw+3,yy0=y00+Math.floor(k/2)*gh+3,w=gw-6,h=gh-6,ok=p>0&&k===2;
  ctx.fillStyle=ok?'#e9f7f1':'#fbfcfd';ctx.strokeStyle=ok?GREEN:'#dfe3e8';ctx.lineWidth=ok?2.4:1.2;ctx.beginPath();ctx.roundRect(x0,yy0,w,h,9);ctx.fill();ctx.stroke();
  var ox=x0+16,oy=yy0+h*0.62,ww=w-30,hh=h*0.42;LN(ox,oy,ox+ww+6,oy,AX,1.3);LN(ox,yy0+8,ox,yy0+h-6,AX,1.3);T('t',ox+ww+8,oy-4,GREY,10,'left');T('v',ox+5,yy0+16,GREY,10,'left');
  LN(ox+0.35*ww,yy0+8,ox+0.35*ww,yy0+h-6,'#e3e6ea',1,[2,3]);
  ctx.strokeStyle=BLUE_D;ctx.lineWidth=2.4;ctx.beginPath();C4[k].forEach(function(q,j){var X=ox+q[0]*ww,Y=oy-q[1]*hh;j?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.stroke();TB('ABCD'[k],x0+w-10,yy0+18,ok?DGREEN:INK,14,'right');}
 TB(W<520?'Quel graphe v(t) ? (pointillé : ouverture)':'Quel graphe v(t) ? (pointillé : ouverture du parachute)',gx0+gw,H*0.1,INK,W<520?10:12);
}},
  {t:"Machine lance-balles : les équations horaires (examen)",
   s:2,
   st:"Une machine lance-balles éjecte une balle à <b>15 m/s</b> depuis un point situé <b>1,5 m</b> au-dessus du sol horizontal, avec un angle de 36,9° au-dessus de l’horizontale (cos 36,9° = 0,80 ; sin 36,9° = 0,60). Origine O au sol, juste sous le point de sortie ; x horizontal dans le sens du tir, y vertical vers le haut ; t = 0 à la sortie ; g = 9,81 m/s² ; air négligé. En unités SI, le mouvement de la balle est décrit par :<br><b>A.</b> x = 12,0 t ; y = 1,5 + 9,0 t − 4,905 t²<br><b>B.</b> x = 9,0 t ; y = 1,5 + 12,0 t − 4,905 t²<br><b>C.</b> x = 12,0 t ; y = 9,0 t − 4,905 t²<br><b>D.</b> x = 12,0 t ; y = 1,5 + 9,0 t − 9,81 t²",
   sol:"<b>A.</b> Composantes de la vitesse initiale : v₀x = 15 × 0,80 = 12,0 m/s (cosinus pour le côté adjacent à l’angle, l’horizontale) et v₀y = 15 × 0,60 = 9,0 m/s. Horizontalement, aucune force : MRU, x = 12,0 t. Verticalement : MRUA d’accélération −g, depuis y₀ = 1,5 m : y = 1,5 + 9,0 t − ½ × 9,81 t² = 1,5 + 9,0 t − 4,905 t². En éliminant t = x/12,0, la trajectoire est la parabole y = 1,5 + 0,75 x − 0,0341 x² ; la balle touche le sol après 1,99 s, à 23,9 m. Le piège <b>B</b> échange cosinus et sinus ; <b>C</b> oublie que l’origine est au sol, 1,5 m sous le point de départ ; <b>D</b> oublie le ½ de ½ g t².",
   d:function(p){
 var gy=H*0.88,x0=Math.max(W*0.1,90),u=Math.min((W-x0-20)/24.6,(gy-H*0.1)/5.8),h0=1.5*u,sx=x0,sy=gy-h0,k=Math.min(4.2,u*0.9);
 ctx.fillStyle='#eef0e8';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 ctx.fillStyle='#dfe4ea';ctx.strokeStyle='#5c6670';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(sx-34,sy-10,30,24,4);ctx.fill();ctx.stroke();LN(sx-28,sy+14,sx-34,gy,'#5c6670',2.5);LN(sx-10,sy+14,sx-4,gy,'#5c6670',2.5);
 ctx.save();ctx.translate(sx-6,sy);ctx.rotate(-Math.atan2(9,12));ctx.fillStyle='#5c6670';ctx.fillRect(-4,-4,14,8);ctx.restore();
 A(sx,gy,0,-(gy-H*0.08),AX,'',1.4);A(sx,gy,W-sx-14,0,AX,'',1.4);TB('y',sx+8,H*0.08+10,GREY,12,'left');TB('x',W-16,gy+18,GREY,12,'right');TB('O',sx-6,gy+16,GREY,12,'right');
 LN(sx-44,sy,sx-44,gy,GREY,1,[3,3]);TB('1,5 m',sx-48,(sy+gy)/2+4,GREY,11,'right');
 function Y(t){return 1.5+9*t-4.905*t*t;}var tf=1.9886;
 ctx.setLineDash([4,4]);ctx.strokeStyle='#b8c0c8';ctx.lineWidth=1.3;ctx.beginPath();for(var i=0;i<=50;i++){var t=tf*i/50,X=sx+12*t*u,YY=gy-Y(t)*u;i?ctx.lineTo(X,YY):ctx.moveTo(X,YY);}ctx.stroke();ctx.setLineDash([]);
 var tb=((tG/60)*0.6)%(tf+0.4);if(tb>tf)tb=tf;DOT(sx+12*tb*u,gy-Y(tb)*u,6,'#d4e94a');
 A(sx,sy,12*k,-9*k,RED,'',2.4);TB('v₀ = 15 m/s',sx+12*k+8,sy-9*k-4,RED,12,'left');
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(sx,sy,30,-Math.atan2(9,12),0);ctx.stroke();if(p===0)TB('36,9°',sx+36,sy+2,GREY,11,'left');
 if(p>0){ctx.globalAlpha=p;LN(sx,sy,sx+12*k,sy,C_X,2.2);LN(sx+12*k,sy,sx+12*k,sy-9*k,VIOLET,2.2,[3,3]);TB('12,0',sx+6*k,sy+14,C_X,11);TB('9,0',sx+12*k+6,sy-4.5*k,VIOLET,11,'left');
  tag('x = 12,0 t ; y = 1,5 + 9,0 t − 4,905 t²',W*0.55,H*0.06,DGREEN,W<520?10:12);ctx.globalAlpha=1;}
}}
 ]},
 {ch:"Quantité de mouvement et impulsion", ex:[
  {t:"Balle de tennis lâchée sur le court (examen)",
   s:3,
   st:"Une balle de tennis de <b>58 g</b> est lâchée sans vitesse à <b>1,80 m</b> au-dessus du court. Elle rebondit et remonte jusqu’à <b>1,25 m</b>. Elle touche le sol pendant <b>4,0 ms</b> ; l’air est négligé. Pendant ce contact, la force moyenne que le sol exerce sur la balle vaut environ :<br><b>A.</b> 14 N<br><b>B.</b> 86 N<br><b>C.</b> 159 N<br><b>D.</b> 172 N",
   sol:"<b>C.</b> Vitesse juste avant le contact : v₁ = √(2 g h₁) = √(2 × 9,81 × 1,80) = 5,94 m/s, vers le bas. Juste après : v₂ = √(2 g h₂) = 4,95 m/s, vers le haut. Axe vers le haut : Δp = m v₂ − m(−v₁) = 0,058 × (4,95 + 5,94) = 0,632 kg·m/s. Pendant le contact : (F_sol − m g) Δt = Δp ⇒ F_sol = 158 + 0,57 ≈ <b>159 N</b> ; le poids ne compte presque pas car le contact est très bref. Le piège <b>A</b> soustrait les vitesses (14 N) : il oublie que le sens s’inverse ; <b>B</b> ne compte que l’arrêt de la balle, sans le rebond (86 N) ; <b>D</b> suppose un rebond parfait, jusqu’à 1,80 m (172 N).",
   d:function(p){
 var gy=H*0.86,u=H*0.68/1.8,xb=W*0.36,x2=W*0.52,y1=gy-1.8*u,y2=gy-1.25*u;
 ctx.fillStyle='#d6e9f5';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2.5);LN(W*0.08,gy+7,W*0.92,gy+7,'#fff',2.5);
 LN(xb-36,y1,xb-36,gy,GREY,1,[3,3]);LN(xb-42,y1,xb-30,y1,GREY,1);TB('1,80 m',xb-44,(y1+gy)/2,GREY,11,'right');
 LN(x2+36,y2,x2+36,gy,GREY,1,[3,3]);LN(x2+30,y2,x2+42,y2,GREY,1);TB('1,25 m',x2+44,(y2+gy)/2,GREY,11,'left');
 ctx.setLineDash([4,4]);ctx.strokeStyle='#b8c0c8';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(xb,y1);ctx.lineTo(xb,gy-9);
 for(var i=1;i<=24;i++){var s=i/24;ctx.lineTo(xb+(x2-xb)*s,gy-9-1.25*u*(1-(1-s)*(1-s)));}ctx.stroke();ctx.setLineDash([]);
 var t1=0.6058,t2=0.5048,t=((tG/60)*0.45)%(t1+t2+0.5),h,x;
 if(p>0){h=0;x=xb;}else if(t<t1){h=1.8-4.905*t*t;x=xb;}else if(t<t1+t2){var q=t-t1;h=4.9523*q-4.905*q*q;x=xb+(x2-xb)*q/t2;}else{h=1.25;x=x2;}
 var yb=gy-9-h*u;DOT(x,yb,9,'#d4e94a');ctx.strokeStyle='#8fa526';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,yb,9,0,7);ctx.stroke();
 ctx.beginPath();ctx.arc(x-9,yb,7,-0.9,0.9);ctx.stroke();
 TB('58 g',xb+16,y1+4,'#6f8a12',11,'left');TB('contact : 4,0 ms',W*0.5,gy+26,INK,11);
 if(p>0){ctx.globalAlpha=p;A(xb-4,gy-20,0,-90,RED,'',2.8);tag('F ≈ 159 N',xb-50,gy-90,RED,12);A(xb+14,gy-12,0,12,GREEN,'',2);TB('mg = 0,57 N',xb+20,gy-2,DGREEN,11,'left');
  tag('Δp = m (v₁ + v₂) = 0,632 kg·m/s',W*0.5,H*0.08,DRED,12);ctx.globalAlpha=1;}
}},
  {t:"Deux palets sur une table à air (examen)",
   s:3,
   st:"Sur une table à air (frottements négligeables), un palet A de <b>400 g</b> glisse à la vitesse v et percute de plein fouet un palet B de <b>100 g</b> immobile. Le choc est élastique et tout se passe sur une même droite. Quelle part de son énergie cinétique le palet A a-t-il transmise au palet B ?<br><b>A.</b> 100 %<br><b>B.</b> 64 %<br><b>C.</b> 36 %<br><b>D.</b> 40 %",
   sol:"<b>B.</b> Pour un choc élastique de face contre un palet immobile : v_A′ = (m_A − m_B)/(m_A + m_B) · v = (300/500) v = 0,6 v et v_B′ = 2 m_A/(m_A + m_B) · v = (800/500) v = 1,6 v. Part transmise : E_B′/E_A = (m_B v_B′²)/(m_A v²) = 0,100 × 1,6²/0,400 = <b>0,64</b>, soit 64 % (même résultat avec 4 m_A m_B/(m_A + m_B)²). Contrôles : quantité de mouvement 0,4 v = 0,4 × 0,6 v + 0,1 × 1,6 v ✓ ; énergie : A garde 0,6² = 36 % et 36 % + 64 % = 100 % ✓ (choc élastique). Le piège <b>A</b> croit qu’un choc élastique transmet toute l’énergie : vrai seulement pour deux masses égales ; <b>C</b> donne la part que A <b>garde</b> ; <b>D</b> raisonne sur les vitesses sans les élever au carré (1 − 0,6 = 0,4).",
   d:function(p){
 var x1=W*0.05,x2=W*0.95,y1=H*0.06,y2=H*0.94,r=Math.min(22,H*0.07);
 ctx.fillStyle='#eaf4fb';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x1,y1,x2-x1,y2-y1,16);ctx.fill();ctx.stroke();
 for(var x=x1+14;x<x2-6;x+=18)for(var y=y1+14;y<y2-6;y+=18)DOT(x,y,1.1,'#bcd2e6');
 function puck(px,py,c,l){ctx.fillStyle=c===RED?'#fbe3e3':'#e1eefb';ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(px,py,r*0.55,0,7);ctx.stroke();TB(l,px,py+5,c===RED?DRED:BLUE_D,13);}
 var ya=H*0.32,yb=H*0.74;
 TB('avant le choc',x1+14,ya-r-14,INK,12,'left');TB('juste après',x1+14,yb-r-14,INK,12,'left');
 var t=(tG%200)/200,xa=W*0.18+t*W*0.2;
 puck(xa,ya,RED,'A');A(xa+r+4,ya,44,0,RED,'v',2.4);TB('400 g',xa,ya+r+16,DRED,11);puck(W*0.68,ya,BLUE,'B');TB('100 g, immobile',W*0.68,ya+r+16,GREY,11);
 puck(W*0.4,yb,RED,'A');A(W*0.4+r+4,yb,26,0,RED,'',2.2);TB(p>0?'0,6 v':'?',W*0.4+r+12,yb-12,DRED,12,'left');
 var aw=Math.min(60,W*0.1);puck(W*0.64,yb,BLUE,'B');A(W*0.64+r+4,yb,aw,0,BLUE,'',2.4);TB(p>0?'1,6 v':'?',W*0.64+r+aw+10,yb-9,BLUE_D,12,'left');
 if(p>0){ctx.globalAlpha=p;tag('B reçoit 64 % de l’énergie cinétique',W/2,H*0.53,DGREEN,W<520?11:13);ctx.globalAlpha=1;}
}},
  {t:"Réception sur le tapis de saut (examen)",
   s:3,
   st:"Au sommet de son saut, une perchiste de <b>70 kg</b> se trouve <b>4,5 m</b> au-dessus du tapis de réception, avec une vitesse verticale nulle (on ne s’intéresse qu’au mouvement vertical, sans air). Le tapis l’arrête complètement, sans rebond, en <b>0,40 s</b>. Pendant l’arrêt, la force moyenne exercée par le tapis sur la perchiste vaut environ :<br><b>A.</b> 1,6 kN<br><b>B.</b> 2,3 kN<br><b>C.</b> 4,0 kN<br><b>D.</b> 0,96 kN",
   sol:"<b>B.</b> Vitesse en touchant le tapis : v = √(2 g h) = √(2 × 9,81 × 4,5) = 9,40 m/s. Axe vers le haut : Δp = 0 − m(−v) = 70 × 9,40 = 658 kg·m/s. Pendant l’arrêt, deux forces agissent : le tapis (F, vers le haut) et le poids (m g = 687 N, vers le bas). Impulsion de la résultante : (F − m g) Δt = Δp ⇒ F = Δp/Δt + m g = 1644 + 687 = 2331 N ≈ <b>2,3 kN</b>. Avec un arrêt aussi long, le poids n’est pas négligeable. Le piège <b>A</b> confond la force du tapis avec la force résultante (il oublie le poids) ; <b>C</b> compte un rebond (Δp = 2 m v) qui n’a pas lieu ; <b>D</b> soustrait le poids au lieu de l’ajouter.",
   d:function(p){
 var gy=H*0.94,mh=Math.min(40,H*0.12),mx1=W*0.26,mx2=W*0.74,top=gy-mh,u=(top-H*0.12)/4.8,yb=top-4.5*u;
 ctx.fillStyle='#eceff2';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,INK,2);
 LN(mx1-14,gy,mx1-14,yb-14,'#c3c8ce',2);LN(mx2+14,gy,mx2+14,yb-14,'#c3c8ce',2);LN(mx1-14,yb-10,mx1+30,yb-10,ORANGE,2.5);LN(mx2-30,yb-10,mx2+14,yb-10,ORANGE,2.5);TB('barre',mx2-8,yb-16,ORANGE,11);
 var T0=0.958*1.8,t=p>0?99:((tG/60)%(T0+2.2)),comp=0,h;
 if(t<T0){var tr=t/1.8;h=4.5-4.905*tr*tr;}else{h=0;comp=t<T0+0.72?Math.sin((t-T0)/0.72*Math.PI/2):1;}
 if(p>0)comp=1;
 var mt=top+comp*mh*0.45;ctx.fillStyle='#2f6fb3';ctx.beginPath();ctx.roundRect(mx1,mt,mx2-mx1,gy-mt,6);ctx.fill();ctx.fillStyle='#4f8fd3';ctx.fillRect(mx1+4,mt+3,mx2-mx1-8,5);
 var ay=Math.min(mt-14,top-4-h*u-14),axx=W*0.5;
 var z=Math.max(1.4,Math.min(2.2,W/420));DOT(axx-34*z,ay-2*z,8*z,'#f1c9a5');LN(axx-24*z,ay,axx+16*z,ay,VIOLET,6*z);LN(axx+16*z,ay,axx+38*z,ay+5*z,VIOLET,5*z);LN(axx-12*z,ay,axx-4*z,ay+11*z,VIOLET,4*z);
 LN(W*0.16,yb,W*0.16,top,GREY,1,[3,3]);LN(W*0.16-6,yb,W*0.16+6,yb,GREY,1);TB('4,5 m',W*0.16-8,(yb+top)/2,GREY,11,'right');
 TB('70 kg',axx,ay-20,VIO_D,11);TB('tapis : arrêt en 0,40 s, sans rebond',W/2,H*0.06,INK,W<520?11:13);
 if(p>0){ctx.globalAlpha=p;A(axx+52,ay+6,0,-70,RED,'',2.8);TB('F ≈ 2,3 kN',axx+58,ay-50,RED,12,'left');A(axx-52,ay,0,30,GREEN,'',2.4);tag('mg = 687 N',axx-96,ay+24,DGREEN,12);ctx.globalAlpha=1;}
}},
  {t:"Basket-fauteuil : le recul après un lancer (examen)",
   s:3,
   st:"Un joueur de basket-fauteuil de <b>62 kg</b>, assis dans son fauteuil de <b>13 kg</b>, est immobile, freins desserrés. Il lance droit devant lui, horizontalement, un médecine-ball de <b>4,0 kg</b> qui part à <b>9,0 m/s</b> par rapport au sol. Le lancer est bref ; ensuite le fauteuil roule sans frottement et recule sur la petite rampe d’accès inclinée à <b>4°</b> qui se trouve juste derrière lui. Jusqu’où remonte-t-il sur la rampe (distance mesurée le long de la pente) ?<br><b>A.</b> 15 cm<br><b>B.</b> 17 cm<br><b>C.</b> 25 cm<br><b>D.</b> 1,2 cm",
   sol:"<b>B.</b> Avant le lancer, tout est immobile : quantité de mouvement totale nulle. Pendant le lancer, bref, les forces entre le joueur et le ballon sont intérieures : la quantité de mouvement horizontale se conserve. 0 = 4,0 × 9,0 − (62 + 13) v ⇒ v = 36/75 = 0,48 m/s vers l’arrière. Sur la rampe sans frottement, il s’arrête à la hauteur h = v²/(2g) = 0,48²/(2 × 9,81) = 0,0117 m, soit une distance d = h/sin 4° = 0,0117/0,0698 = 0,168 m ≈ <b>17 cm</b>. Le piège <b>A</b> divise par la masse totale avec le ballon (79 kg), alors que le ballon est parti (15 cm) ; <b>C</b> oublie la masse du fauteuil, qui recule avec le joueur (25 cm) ; <b>D</b> donne la hauteur atteinte, pas la distance parcourue sur la rampe (1,2 cm).",
   d:function(p){
 var gy=H*0.86,wl=W*0.34,al=10*D2R;
 ctx.fillStyle='#eef1f5';ctx.fillRect(0,0,W,gy);ctx.fillStyle='#d9b27c';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,'#8a6d4b',2.5);for(var x=24;x<W;x+=48)LN(x,gy+2,x,H,'#c79c63',1);
 var hx=W*0.9,hy=H*0.2;LN(hx+10,hy-26,hx+10,gy,'#8a939c',4);ctx.fillStyle='#fff';ctx.strokeStyle='#8a939c';ctx.lineWidth=2;ctx.fillRect(hx-14,hy-34,30,24);ctx.strokeRect(hx-14,hy-34,30,24);LN(hx-22,hy-10,hx-4,hy-10,'#e8743b',3);
 var rl=Math.min(W*0.28,160),rx0=W*0.04,ry0=gy-rl*Math.tan(al);ctx.fillStyle='#b9c2cc';ctx.beginPath();ctx.moveTo(rx0,gy);ctx.lineTo(rx0,ry0);ctx.lineTo(rx0+rl,gy);ctx.closePath();ctx.fill();LN(rx0,ry0,rx0+rl,gy,'#6b7681',2.5);
 ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(rx0+rl,gy,34,Math.PI,Math.PI+al);ctx.stroke();TB('rampe à 4° (pente exagérée)',rx0,ry0-10,'#4d5761',W<520?10:11,'left');
 var tc=((tG/60)*0.45)%2.4;if(p>0)tc=0.3;var back=tc<0.25?0:Math.min(1,(tc-0.25)/2)*Math.min(46,W*0.08),wx=rx0+rl+60+W*0.06-back,R0=Math.min(H*0.11,34);
 var cy=gy-R0;ctx.strokeStyle='#3f4a55';ctx.lineWidth=3;ctx.beginPath();ctx.arc(wx,cy,R0,0,7);ctx.stroke();ctx.lineWidth=1;for(var k2=0;k2<6;k2++){var a2=k2*Math.PI/3+back/R0;LN(wx,cy,wx+R0*Math.cos(a2),cy+R0*Math.sin(a2),'#8a939c',1);}
 DOT(wx+R0*1.5,gy-6,6,'#3f4a55');LN(wx-R0*0.2,cy-R0*0.3,wx+R0*1.3,cy-R0*0.3,'#3f4a55',4);LN(wx-R0*0.2,cy-R0*0.3,wx-R0*0.4,cy-R0*1.5,'#3f4a55',4);LN(wx+R0*1.3,cy-R0*0.3,wx+R0*1.5,gy-6,'#3f4a55',2);
 var sx=wx+R0*0.1,sy=cy-R0*0.42,hd=R0*0.32;ctx.strokeStyle=VIOLET;ctx.lineWidth=4;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-R0*0.05,sy-R0*1.3);ctx.stroke();ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+R0*1.0,sy);ctx.lineTo(sx+R0*1.1,gy-8);ctx.stroke();
 var thrown=tc>=0.25,ax2=sx+R0*(thrown?1.1:0.8),ay2=sy-R0*(thrown?1.0:0.85);ctx.beginPath();ctx.moveTo(sx-R0*0.03,sy-R0*1.1);ctx.lineTo(ax2,ay2);ctx.stroke();
 ctx.fillStyle=VIOLET+'2a';ctx.beginPath();ctx.arc(sx-R0*0.05,sy-R0*1.3-hd,hd,0,7);ctx.fill();ctx.lineWidth=2.2;ctx.stroke();
 var bR=Math.min(13,R0*0.42),bxx=thrown?ax2+bR+(tc-0.25)*W*0.5:ax2+bR,byy=ay2;if(bxx<W-bR){var g2=ctx.createRadialGradient(bxx-3,byy-3,1,bxx,byy,bR);g2.addColorStop(0,'#c9926a');g2.addColorStop(1,'#6b3f22');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(bxx,byy,bR,0,7);ctx.fill();}
 TB('62 kg + fauteuil 13 kg',wx+R0*0.5,gy+22,INK,11);if((!thrown||p>0)&&bxx<W-bR)TB('4,0 kg',bxx,byy-bR-6,'#6b3f22',11);
 if(p>0){ctx.globalAlpha=p;A(bxx+bR+4,byy,Math.min(60,W*0.12),0,RED,'',2.6);TB('9,0 m/s',bxx+bR+8,byy-12,DRED,11,'left');A(wx-R0-6,cy-R0*0.3,-34,0,BLUE,'',2.6);TB('0,48 m/s',wx-R0-8,cy-R0*0.3-12,BLUE_D,11,'right');
  tag('h = v²/(2g) = 1,2 cm ⇒ d = h / sin 4° = 17 cm',W*0.5,H*0.08,DGREEN,W<520?10:12);ctx.globalAlpha=1;}
}}
 ]},
 {ch:"MCU / MCUA", ex:[
  {t:"Le seau d’eau qui fait le tour (examen)",
   s:2,
   st:"Bras tendu, tu fais tourner un seau contenant <b>2,0 kg</b> d’eau sur un cercle vertical. Le centre de l’eau est à <b>0,90 m</b> de ton épaule, et au point le plus haut il passe à <b>4,5 m/s</b>. À cet instant, le fond du seau (au-dessus de l’eau) pousse l’eau vers le bas avec une force de :<br><b>A.</b> 19,6 N<br><b>B.</b> 64,6 N<br><b>C.</b> 25,4 N<br><b>D.</b> 45,0 N",
   sol:"<b>C.</b> Au sommet, le centre du cercle est sous l’eau. Deux forces agissent sur l’eau, toutes deux vers le bas : son poids m g = 19,6 N et la force N du fond du seau. Ensemble, elles fournissent la force centripète : m g + N = m v²/R. Donc N = m (v²/R − g) = 2,0 × (4,5²/0,90 − 9,81) = 2,0 × (22,5 − 9,81) = <b>25,4 N</b>. Contrôle : la vitesse minimale √(g R) = 2,97 m/s est bien dépassée, l’eau reste dans le seau. Le piège <b>A</b> donne au fond le rôle d’un support qui porte le poids, comme au repos (19,6 N) ; <b>B</b> utilise N − m g = m v²/R, valable au point le plus BAS (64,6 N) ; <b>D</b> oublie le poids : il prend N = m v²/R (45,0 N), alors qu’au sommet le poids fournit déjà une partie de la force centripète.",
   d:function(p){
 var r=Math.min(H*0.27,W*0.28),O={x:W*0.42,y:H*0.47},ang=p>0?-Math.PI/2:tG*0.045,fy=Math.min(H-6,O.y+1.5*r);
 ctx.setLineDash([5,5]);ctx.strokeStyle=AX;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(O.x,O.y,r,0,7);ctx.stroke();ctx.setLineDash([]);
 LN(0,fy,W,fy,INK,2);
 var hr=r*0.15;ctx.strokeStyle=BLUE_D;ctx.lineWidth=3;ctx.fillStyle='#e6f1fb';ctx.beginPath();ctx.arc(O.x-4,O.y-hr*2.1,hr,0,7);ctx.fill();ctx.stroke();
 LN(O.x-4,O.y-hr*1.1,O.x-4,O.y+0.75*r,BLUE_D,4);LN(O.x-4,O.y+0.75*r,O.x-4-0.18*r,fy,BLUE_D,3.5);LN(O.x-4,O.y+0.75*r,O.x-4+0.18*r,fy,BLUE_D,3.5);
 var Bx=O.x+r*Math.cos(ang),By=O.y+r*Math.sin(ang);LN(O.x,O.y,Bx,By,'#e0b48f',5);
 var bw=Math.max(26,r*0.32),bh=bw*0.95;
 ctx.save();ctx.translate(Bx,By);ctx.rotate(ang-Math.PI/2);
 ctx.strokeStyle=INK;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-bw/2,6);ctx.quadraticCurveTo(0,-8,bw/2,6);ctx.stroke();
 ctx.fillStyle='#e9edf2';ctx.strokeStyle='#5c6670';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-bw/2,6);ctx.lineTo(bw/2,6);ctx.lineTo(bw*0.38,6+bh);ctx.lineTo(-bw*0.38,6+bh);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(55,138,221,0.75)';ctx.beginPath();ctx.moveTo(-bw*0.44,6+bh*0.35);ctx.lineTo(bw*0.44,6+bh*0.35);ctx.lineTo(bw*0.38,6+bh-2);ctx.lineTo(-bw*0.38,6+bh-2);ctx.closePath();ctx.fill();
 ctx.restore();
  TB('2,0 kg d’eau · R = 0,90 m · 4,5 m/s au sommet',W*0.5,H*0.06,INK,W<520?11:12);
 if(p>0){ctx.globalAlpha=p;var wx=Bx+bw*0.9,vx=Bx-bw*0.9,wy=By-bh*0.5,k=1.6;A(vx,wy,0,19.6*k,GREEN,'',2.4);TB('mg = 19,6 N',vx-8,wy+26,DGREEN,11,'right');
  A(wx,wy,0,25.4*k,VIOLET,'',2.4);TB('N = 25,4 N',wx+8,wy+34,VIO_D,11,'left');
  tag('N = m (v²/R − g) = 25,4 N',Math.min(W-90,Math.max(100,O.x+r*0.9)),Math.min(H-14,O.y+r*0.55),DRED,12);ctx.globalAlpha=1;}
}},
  {t:"Rotor qui démarre : le vecteur accélération (examen)",
   s:3,
   st:"Le rotor d’une centrifugeuse démarre avec une accélération angulaire α constante. Un tube est fixé à la distance R de l’axe. On repère le tube en coordonnées polaires : r̄ = R ē<sub>r</sub>, où ē<sub>r</sub> est le vecteur unitaire radial (vers l’extérieur) et ē<sub>θ</sub> le vecteur unitaire tangent, dans le sens de rotation ; ω est la vitesse angulaire à l’instant considéré. Pendant le démarrage, l’accélération du tube s’écrit :<br><b>A.</b> ā = −R ω² ē<sub>r</sub>, et sa norme augmente<br><b>B.</b> ā = R α ē<sub>θ</sub>, et sa norme reste constante<br><b>C.</b> ā = +R ω² ē<sub>r</sub> + R α ē<sub>θ</sub>, et sa norme augmente<br><b>D.</b> ā = −R ω² ē<sub>r</sub> + R α ē<sub>θ</sub>, et sa norme augmente",
   sol:"<b>D.</b> v̄ = dr̄/dt = R ω ē<sub>θ</sub>, car dē<sub>r</sub>/dt = ω ē<sub>θ</sub>. En dérivant encore, avec dē<sub>θ</sub>/dt = −ω ē<sub>r</sub> : ā = R (dω/dt) ē<sub>θ</sub> − R ω² ē<sub>r</sub> = −R ω² ē<sub>r</sub> + R α ē<sub>θ</sub>. La composante tangentielle R α est constante ; la composante centripète R ω² grandit avec ω : la norme √((R ω²)² + (R α)²) augmente pendant tout le démarrage. Le piège <b>A</b> oublie la composante tangentielle, qui n’est nulle qu’en mouvement circulaire UNIFORME ; <b>B</b> oublie la composante centripète, présente dès que le tube tourne ; <b>C</b> se trompe de signe : la composante radiale pointe vers l’axe (−ē<sub>r</sub>), pas vers l’extérieur.",
   d:function(p){
 var r=Math.min(H*0.34,W*0.26),O={x:W*0.34,y:H*0.52},t=(tG%420)/60,ang=p>0?-2.4:-(0.18*t*t);
 ctx.fillStyle='#f1f4f7';ctx.strokeStyle=GREY;ctx.lineWidth=2;ctx.beginPath();ctx.arc(O.x,O.y,r+16,0,7);ctx.fill();ctx.stroke();
 for(var i=0;i<6;i++){var a=ang+i*Math.PI/3;ctx.save();ctx.translate(O.x+r*Math.cos(a),O.y+r*Math.sin(a));ctx.rotate(a);ctx.fillStyle=i?'#dfe4ea':'#fdeee4';ctx.strokeStyle=i?GREY:ORA2;ctx.lineWidth=1.8;ctx.beginPath();ctx.roundRect(-14,-6,28,12,6);ctx.fill();ctx.stroke();ctx.restore();}
 DOT(O.x,O.y,6,INK);ctx.strokeStyle=GREY;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(O.x,O.y,26,-0.3,-2.2,true);ctx.stroke();A(O.x+26*Math.cos(-2.2),O.y+26*Math.sin(-2.2),-6,6,GREY,'',1.4);
 var c=Math.cos(ang),s=Math.sin(ang),Mx=O.x+r*c,My=O.y+r*s;LN(O.x,O.y,Mx,My,AX,1,[3,3]);TB('R',(O.x+Mx)/2+8,(O.y+My)/2+4,GREY,12,'left');
 A(Mx,My,34*c,34*s,GREY,'',1.8);A(Mx,My,34*s,-34*c,GREY,'',1.8);function ev(x,y,sb,col){TB('ē',x-3,y,col,13);TB(sb,x+5,y+4,col,10,'left');}ev(Mx+50*c,My+50*s+4,'r',GREY);ev(Mx+50*s,My-50*c+4,'θ',GREY);
 var lx=W-12;TB('α constante',lx,H*0.16,INK,12,'right');TB('ω augmente',lx,H*0.16+18,INK,12,'right');
 if(p>0){ctx.globalAlpha=p;var an=56,at=26;A(Mx,My,-an*c,-an*s,RED,'',2.6);A(Mx,My,at*s,-at*c,ORANGE,'',2.6);A(Mx,My,-an*c+at*s,-an*s-at*c,GREEN,'',2.2);
  TB('−Rω² (croît)',lx,H*0.16+44,DRED,12,'right');TB('+Rα (constante)',lx,H*0.16+62,ORANGE,12,'right');TB('ā totale',lx,H*0.16+80,DGREEN,12,'right');ctx.globalAlpha=1;}
}},
  {t:"Équations horaires : où pointe l’accélération ? (examen)",
   s:2,
   st:"Dans un repère (O ; x ; y), la position d’un mobile est donnée, en unités SI, par x(t) = −2 + 0,5 sin(6t) et y(t) = 1 + 0,5 cos(6t). Que valent la norme et la direction de son accélération ?<br><b>A.</b> Elle est nulle, car la vitesse du mobile garde une norme constante.<br><b>B.</b> 72 m/s², dirigée vers le point (−2 ; 1).<br><b>C.</b> 18 m/s², dirigée vers l’origine O du repère.<br><b>D.</b> 18 m/s², dirigée vers le point (−2 ; 1).",
   sol:"<b>D.</b> (x + 2)² + (y − 1)² = 0,25 [sin²(6t) + cos²(6t)] = 0,25 : le mobile reste sur le cercle de centre C(−2 ; 1) et de rayon 0,5 m. Vitesse : v_x = 3 cos(6t), v_y = −3 sin(6t), de norme 3 m/s, constante (ω = 6 rad/s). En dérivant encore : a_x = −18 sin(6t) = −36 (x + 2) et a_y = −18 cos(6t) = −36 (y − 1). Le vecteur accélération vaut donc −36 fois le vecteur qui va de C au mobile : il pointe vers <b>C(−2 ; 1)</b>, avec une norme R ω² = 0,5 × 36 = <b>18 m/s²</b> (= v²/R = 9/0,5). Le piège <b>A</b> confond « vitesse de norme constante » et « vecteur vitesse constant » : la direction de la vitesse tourne, donc il y a une accélération ; <b>B</b> prend ω = 6 rad/s pour la vitesse (v = 6 m/s ⇒ v²/R = 72 m/s²) ; <b>C</b> prend l’origine du repère pour le centre du cercle : les constantes −2 et 1 déplacent le centre.",
   d:function(p){
 var O={x:W*0.62,y:H*0.66},k=Math.min(W*0.22,H*0.28);
 function P(x,y){return {x:O.x+x*k,y:O.y-y*k};}
 ctx.strokeStyle='#eef0f3';ctx.lineWidth=1;for(var gx=-3;gx<=1;gx+=0.5){var a=P(gx,-0.9),b=P(gx,2);LN(a.x,a.y,b.x,b.y,'#eef0f3',1);}for(var gy=-0.5;gy<=2;gy+=0.5){var c=P(-3.3,gy),d=P(1.2,gy);LN(c.x,c.y,d.x,d.y,'#eef0f3',1);}
 var X1=P(-3.3,0),X2=P(1.3,0),Y1=P(0,-0.9),Y2=P(0,2.1);A(X1.x,X1.y,X2.x-X1.x,0,AX,'',1.5);A(Y1.x,Y1.y,0,Y2.y-Y1.y,AX,'',1.5);TB('x (m)',X2.x-4,X2.y-8,GREY,11,'right');TB('y (m)',Y2.x-8,Y2.y+8,GREY,11,'right');TB('O',O.x-8,O.y+14,GREY,11,'right');
 [-3,-2,-1,1].forEach(function(v){var q=P(v,0);LN(q.x,q.y-3,q.x,q.y+3,GREY,1);T(String(v).replace('-','−'),q.x,q.y+15,GREY,10);});[1,2].forEach(function(v){var q=P(0,v);LN(q.x-3,q.y,q.x+3,q.y,GREY,1);T(String(v),q.x+10,q.y+4,GREY,10);});
 var t0=P(-2,1.5);DOT(t0.x,t0.y,5,ORA2);TB('position à t = 0',t0.x+10,t0.y-10,ORA2,11,'left');
 tag('x = −2 + 0,5 sin(6t)',W*0.27,H*0.12,INK,12);tag('y = 1 + 0,5 cos(6t)',W*0.27,H*0.12+26,INK,12);
 if(p>0){ctx.globalAlpha=p;var C=P(-2,1);ctx.strokeStyle=GREEN;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(C.x,C.y,0.5*k,0,7);ctx.stroke();DOT(C.x,C.y,3.5,DGREEN);LN(C.x,C.y,C.x+0.5*k,C.y,DGREEN,1.2,[3,3]);TB('0,5 m',C.x+0.5*k+6,C.y+4,DGREEN,11,'left');
  var ph=tG*0.03,M=P(-2+0.5*Math.sin(ph),1+0.5*Math.cos(ph));DOT(M.x,M.y,5,RED);var ux=C.x-M.x,uy=C.y-M.y,ul=Math.hypot(ux,uy);A(M.x,M.y,ux*0.75,uy*0.75,RED,'',2.4);TB('ā',M.x+ux*0.4-uy/ul*12,M.y+uy*0.4+ux/ul*12+4,RED,13);
  tag('a = R ω² = 18 m/s², vers C(−2 ; 1)',W*0.5,H*0.94,DGREEN,W<520?10:12);ctx.globalAlpha=1;}
}},
  {t:"Nacelle d’une grande roue (examen)",
   s:2,
   st:"Une grande roue de <b>30 m</b> de rayon tourne à vitesse constante et fait un tour en <b>8,0 min</b>. Une nacelle (assimilée à un point du cercle) passe au point le plus bas, puis, un quart de tour plus tard, à hauteur de l’axe, en montant. Entre ces deux instants, la variation de son vecteur vitesse, Δv̄ = v̄₂ − v̄₁, a pour norme :<br><b>A.</b> 0 : la nacelle garde la même vitesse.<br><b>B.</b> 0,56 m/s<br><b>C.</b> 0,62 m/s<br><b>D.</b> 0,79 m/s",
   sol:"<b>B.</b> v = 2πR/T = 2π × 30/480 = 0,393 m/s, la même aux deux instants. Au point le plus bas, v̄₁ est horizontal ; un quart de tour plus tard, à hauteur de l’axe, v̄₂ est vertical. Deux vecteurs de même norme et perpendiculaires : |Δv̄| = √(v² + v²) = v √2 = <b>0,56 m/s</b>. Accélération moyenne : |Δv̄|/Δt = 0,555/120 s = 4,6·10⁻³ m/s², dirigée vers le centre (à 45°) ; elle est proche de l’accélération centripète ω²R = 5,1·10⁻³ m/s². Le piège <b>A</b> confond la norme de la vitesse, constante, et le vecteur vitesse, qui tourne ; <b>C</b> écrit |Δv̄| = v Δθ = 0,393 × π/2 = 0,62 m/s : cette approximation ne vaut que pour un petit angle ; <b>D</b> additionne les normes (2v = 0,79 m/s), comme si v̄₁ et v̄₂ étaient opposés : c’est le cas après un demi-tour, pas un quart.",
   d:function(p){
 var r=Math.min(H*0.36,W*0.3),O={x:W*0.4,y:H*0.45},gy=Math.min(H-6,O.y+r+40),ang=-tG*0.006;
 LN(0,gy,W,gy,INK,2);LN(O.x,O.y,O.x-r*0.55,gy,'#8a939c',4);LN(O.x,O.y,O.x+r*0.55,gy,'#8a939c',4);
 ctx.strokeStyle='#9fb3c8';ctx.lineWidth=3;ctx.beginPath();ctx.arc(O.x,O.y,r,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.arc(O.x,O.y,r*0.92,0,7);ctx.stroke();
 for(var i=0;i<8;i++){var a=ang+i*Math.PI/4;LN(O.x,O.y,O.x+r*Math.cos(a),O.y+r*Math.sin(a),'#c4d0dc',1.2);}
 DOT(O.x,O.y,6,INK);
 for(var j=0;j<8;j++){var b=ang+j*Math.PI/4,cx=O.x+r*Math.cos(b),cy=O.y+r*Math.sin(b);LN(cx,cy,cx,cy+8,INK,1.5);ctx.fillStyle='#e6f1fb';ctx.strokeStyle=BLUE;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(cx-10,cy+8,20,15,4);ctx.fill();ctx.stroke();}
 var P1={x:O.x,y:O.y+r},P2={x:O.x+r,y:O.y};DOT(P1.x,P1.y,6,ORA2);DOT(P2.x,P2.y,6,ORA2);TB('1',P1.x-14,P1.y+4,ORA2,13);TB('2',P2.x+12,P2.y-8,ORA2,13,'left');
 ctx.strokeStyle=ORANGE;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(O.x,O.y,r+14,Math.PI*0.42,Math.PI*0.08,true);ctx.stroke();
 TB('R = 30 m · 1 tour en 8,0 min',W*0.5,H*0.06,INK,W<520?11:13);
 if(p>0){ctx.globalAlpha=p;var k=Math.min(46,r*0.42);A(P1.x,P1.y,k,0,BLUE,'',2.6);TB('v̄₁',P1.x+k/2,P1.y+18,BLUE_D,12);A(P2.x,P2.y,0,-k,BLUE,'',2.6);TB('v̄₂',P2.x+16,P2.y-k/2,BLUE_D,12,'left');
  var Tx=Math.min(W-k-24,O.x+r+k+40),Ty=O.y+r*0.6;A(Tx,Ty,k,0,BLUE,'',2);A(Tx,Ty,0,-k,BLUE,'',2);A(Tx+k,Ty,-k,-k,RED,'',2.4);TB('Δv̄',Tx+k*0.55+6,Ty-k*0.55,DRED,12,'left');TB('v̄₁',Tx+k,Ty+16,BLUE_D,11);TB('v̄₂',Tx-6,Ty-k,BLUE_D,11,'right');
  if(W<520)tag('|Δv̄| = v √2 = 0,56 m/s',W*0.5,H*0.06+24,DRED,11);else tag('|Δv̄| = v √2 = 0,56 m/s',Tx+k/2,Ty-k-28,DRED,12);ctx.globalAlpha=1;}
}}
 ]},
 {ch:"Conservation de l’énergie", ex:[
  {t:"Skateuse dans une rampe en U (examen)",
   s:3,
   st:"Une skateuse (<b>54 kg</b> avec sa planche) évolue dans une rampe en U dont le profil est un demi-cercle de rayon <b>R = 3,2 m</b> ; son centre O est au niveau des deux rebords. Elle entre par le rebord gauche avec une vitesse de <b>2,4 m/s</b>, dirigée vers le bas le long de la paroi. On néglige les frottements et on la traite comme un point.<br><b>(a)</b> Quelle est sa vitesse au fond de la rampe ?<br><b>(b)</b> Elle remonte de l’autre côté. Quelle est sa vitesse au point P où le rayon OP fait un angle de <b>50°</b> avec la verticale ?<br><b>(c)</b> Quelle force la rampe exerce-t-elle sur elle en P ?<br><b>(d)</b> Elle sort par le rebord droit, à la verticale. De combien monte-t-elle au-dessus de ce rebord ?",
   sol:"<b>Idée :</b> la rampe pousse toujours perpendiculairement au mouvement, donc elle ne travaille pas : l’énergie mécanique se conserve. On prend le fond comme niveau zéro ; les rebords sont à R = 3,2 m.<br><b>(a)</b> ½mv₀² + mgR = ½mv² ⇒ v² = v₀² + 2gR = 2,4² + 2 × 9,81 × 3,2 = 68,5 m²/s² ⇒ <b>v ≈ 8,28 m/s</b>.<br><b>(b)</b> Hauteur de P au-dessus du fond : h = R − R·cos 50° = R(1 − cos 50°) = 1,14 m. v<sub>P</sub>² = v² − 2gh = 68,5 − 22,4 = 46,1 m²/s² ⇒ <b>v<sub>P</sub> ≈ 6,79 m/s</b>.<br><b>(c)</b> On projette sur le rayon, vers O. La réaction N pointe vers O ; la composante du poids selon le rayon vaut mg·cos 50° et pointe vers l’extérieur. N − mg·cos 50° = m·v<sub>P</sub>²/R ⇒ N = 54 × (14,41 + 6,31) ≈ <b>1119 N</b>, environ 2,1 fois son poids.<br><b>(d)</b> Au rebord droit, elle est à la même hauteur qu’au départ : elle a de nouveau 2,4 m/s, cette fois vers le haut. h = v₀²/(2g) = 2,4²/19,62 ≈ <b>0,29 m</b> au-dessus du rebord.<br><b>Pièges :</b> prendre R·cos 50° pour la hauteur de P (c’est la distance verticale entre O et P) ; oublier la composante du poids en (c) ; donner en (d) la hauteur au-dessus du fond (3,49 m).",
   num:[{"q": "(a) Vitesse au fond", "v": 8.28, "u": "m/s", "tol": 0.02, "p": {"7.92": "formule", "10.3": "calcul"}}, {"q": "(b) Vitesse en P", "v": 6.79, "u": "m/s", "tol": 0.02, "p": {"5.31": "trigo", "6.35": "formule"}}, {"q": "(c) Force de la rampe en P", "v": 1120.0, "u": "N", "tol": 0.02, "p": {"438.0": "signe", "778.0": "concept", "1180.0": "trigo"}}, {"q": "(d) Hauteur au-dessus du rebord", "v": 0.294, "u": "m", "tol": 0.02, "p": {"3.49": "concept"}}],
   d:function(p){var fs=W<520?11:13,PI=Math.PI,R=Math.min(W*.26,H*.58),cx=W*.5,cy=H*.26,ph=50*PI/180,ex=Math.min(W*.2,R*.8),base=cy+R+14;
ctx.fillStyle='#e9edf1';ctx.beginPath();ctx.moveTo(cx-R-ex,cy);ctx.lineTo(cx-R,cy);ctx.arc(cx,cy,R,PI,0,true);ctx.lineTo(cx+R+ex,cy);ctx.lineTo(cx+R+ex,base);ctx.lineTo(cx-R-ex,base);ctx.closePath();ctx.fill();
ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-R-ex,cy);ctx.lineTo(cx-R,cy);ctx.arc(cx,cy,R,PI,0,true);ctx.lineTo(cx+R+ex,cy);ctx.stroke();
DOT(cx,cy,3,GREY);TB('O',cx,cy-8,GREY,fs);LN(cx,cy,cx,cy+R,GREY,1.2,[4,4]);
var P={x:cx+R*Math.sin(ph),y:cy+R*Math.cos(ph)};LN(cx,cy,P.x,P.y,GREY,1.2,[4,4]);arcA({x:cx,y:cy},R*.3,PI/2,PI/2-ph,'50°',GREY);
TB('R = 3,2 m',cx-6,cy+R*.7,GREY,fs,'right');
LN(cx+R+ex*.55,P.y,cx+R+ex*.55,cy+R,VIOLET,1.2);LN(P.x,P.y,cx+R+ex*.55+5,P.y,VIOLET,1,[3,3]);TB('h',cx+R+ex*.55+6,(P.y+cy+R)/2+4,VIOLET,fs,'left');
var s=1.5*Math.sin(tGlob*.025),Sx=cx+(R-9)*Math.sin(s),Sy=cy+(R-9)*Math.cos(s);if(Math.abs(s)<PI/2){ctx.globalAlpha=.55;BALL(Sx,Sy,7);ctx.globalAlpha=1;}
BALL(cx-R+9,cy+8,7);A(cx-R+9,cy-34,0,26,BLUE,'',2.4);TB('v₀ = 2,4 m/s',cx-R-6,cy-22,BLUE_D,fs,'right');TB('départ',cx-R-6,cy-6,GREY,fs-1,'right');
DOT(P.x,P.y,4.5,VIOLET);TB('P',P.x+10,P.y+14,VIOLET,fs,'left');
if(p>0){var k=R*.42*p;A(P.x,P.y,(cx-P.x)/R*k,(cy-P.y)/R*k,GREEN,p>.6?'N':'');A(P.x,P.y,0,k*0.474,RED,p>.6?'mg':'');
 A(P.x,P.y,Math.cos(ph)*R*.3*p,-Math.sin(ph)*R*.3*p,BLUE,p>.6?'v':'');
 A(cx+R-9,cy-2,0,-R*.22*p,BLUE,'',2.2);if(p>.6){TB('+29 cm',cx+R+4,cy-R*.14,BLUE_D,fs,'left');
 ctx.globalAlpha=Math.min(1,(p-.6)*2.5);TB('fond : 8,28 m/s',8,18,INK,fs,'left');TB('en P : 6,79 m/s, N ≈ 1119 N',8,18+fs+5,INK,fs,'left');ctx.globalAlpha=1;}}
}},
  {t:"Palet qui percute une boule suspendue (examen)",
   s:3,
   st:"Sur une longue table, on lance un palet de <b>160 g</b> à <b>3,2 m/s</b>. Il glisse sur <b>1,5 m</b> (coefficient de frottement cinétique μ<sub>c</sub> = <b>0,12</b>) puis percute de face une petite boule de <b>240 g</b>, immobile, qui pend au bout d’un fil de <b>60 cm</b> et frôle la table. Le choc est élastique ; on traite le palet et la boule comme des points.<br><b>(a)</b> À quelle vitesse le palet arrive-t-il sur la boule ?<br><b>(b)</b> Quelle vitesse la boule reçoit-elle ?<br><b>(c)</b> Quel angle maximal le fil fait-il ensuite avec la verticale ?<br><b>(d)</b> Le palet, plus léger, repart en arrière. À quelle distance du point de choc s’arrête-t-il ?",
   sol:"<b>(a)</b> Seul le frottement travaille : ½·m·v₁² = ½·m·v₀² − μ·m·g·d, donc v₁² = v₀² − 2μ·g·d = 3,2² − 2 × 0,12 × 9,81 × 1,5 = 6,71 m²/s² ⇒ <b>v₁ ≈ 2,59 m/s</b>. La masse se simplifie.<br><b>(b)</b> Choc élastique et frontal sur une cible au repos : quantité de mouvement ET énergie cinétique conservées. V = 2m·v₁/(m + M) = 2 × 0,160 × 2,59/0,400 ≈ <b>2,07 m/s</b>.<br><b>(c)</b> La boule monte de h = V²/(2g) = 0,219 m. Le fil reste tendu : cos θ = 1 − h/L = 1 − 0,219/0,60 = 0,635 ⇒ <b>θ ≈ 50,6°</b>.<br><b>(d)</b> Palet : v₁′ = (m − M)·v₁/(m + M) = −0,08 × 2,59/0,40 = −0,518 m/s : il recule. Le frottement l’arrête après d′ = v₁′²/(2μ·g) = 0,268/2,354 ≈ <b>0,114 m</b> (11,4 cm). Contrôle : 0,515 J + 0,021 J = 0,537 J, l’énergie cinétique du palet juste avant le choc ✓.<br><b>Pièges :</b> oublier le frottement en (a) (3,2 m/s) ; traiter le choc comme mou (1,04 m/s) ; écrire cos θ = h/L (68,6°) ou mesurer l’angle depuis l’horizontale (39,4°) ; reprendre en (d) la vitesse d’avant le choc (2,85 m).",
   num:[{"q": "(a) Vitesse du palet avant le choc", "v": 2.59, "u": "m/s", "tol": 0.02, "p": {"3.2": "concept", "2.91": "formule"}}, {"q": "(b) Vitesse de la boule après le choc", "v": 2.07, "u": "m/s", "tol": 0.02, "p": {"1.04": "concept", "1.73": "concept"}}, {"q": "(c) Angle maximal du fil", "v": 50.6, "u": "°", "tol": 0.02, "p": {"68.6": "trigo", "39.4": "trigo", "64.5": "concept"}}, {"q": "(d) Distance de recul du palet", "v": 0.114, "u": "m", "tol": 0.03, "p": {"2.85": "concept", "0.228": "formule"}}],
   d:function(p){var fs=W<520?11:13,PI=Math.PI,gy=H*.78,L=Math.min(H*.52,W*.3),r=10,bx=W*.62,Sy=gy-r-L,th=50.56*PI/180,x0=W*.1,pw=15,ph=6,xc=bx-r-pw,sc=(xc-x0)/1.5;
ctx.fillStyle='#efe3cf';ctx.fillRect(W*.03,gy,W*.94,12);LN(W*.03,gy,W*.97,gy,'#8a6a43',3);LN(W*.07,gy+12,W*.07,H,'#8a6a43',5);LN(W*.93,gy+12,W*.93,H,'#8a6a43',5);
var wx=W*.95;LN(wx,Sy-24,wx,gy,'#5f666e',4);LN(wx,Sy,bx-12,Sy,'#5f666e',4);LN(wx,Sy+30,wx-30,Sy,'#5f666e',2);DOT(bx,Sy,3.5,INK);
var ang=p>0?th*Math.min(1,p*1.25):0,B={x:bx+L*Math.sin(ang),y:Sy+L*Math.cos(ang)};
if(p>0){ctx.globalAlpha=.3;LN(bx,Sy,bx,gy-r,INK,1.2,[4,4]);BALL(bx,gy-r,r);ctx.globalAlpha=1;arcA({x:bx,y:Sy},L*.32,PI/2,PI/2-ang,p>.6?'θ':'',VIOLET);}
LN(bx,Sy,B.x,B.y,INK,1.6);BALL(B.x,B.y,r);TB('L = 60 cm',bx-8,Sy+L*.45,GREY,fs,'right');TB('240 g',bx+r+6,gy-r-16,ORA2,fs,'left');
var tt=(tGlob/60)%2.6,s=Math.min(1,tt/1.8),xp=p>0?xc-0.114*sc*p:x0+(xc-x0)*(1-Math.pow(1-s,1.5));
ctx.globalAlpha=.3;blockR(x0,gy-ph,pw,ph,VIOLET);ctx.globalAlpha=1;blockR(xp,gy-ph,pw,ph,VIOLET);
A(x0+pw+3,gy-ph,44,0,BLUE,'',2.2);TB('v₀ = 3,2 m/s',x0-pw,gy-2*ph-12,BLUE_D,fs,'left');TB('160 g',x0-pw,gy-2*ph-12-fs-4,VIOLET,fs,'left');
LN(x0,gy+28,xc,gy+28,GREY,1.2);LN(x0,gy+23,x0,gy+33,GREY,1.2);LN(xc,gy+23,xc,gy+33,GREY,1.2);TB('1,5 m · μc = 0,12',(x0+xc)/2,gy+46>H-3?gy+24:gy+46,GREY,fs);
if(p>0){A(xp-pw-3,gy-ph,-38*p,0,VIOLET,'',2.2);if(p>.6){ctx.globalAlpha=Math.min(1,(p-.6)*2.5);TB('v₁ ≈ 2,59 m/s → boule : V ≈ 2,07 m/s',W*.04,18,INK,fs,'left');
 TB('θ ≈ 50,6° · le palet recule de 11,4 cm',W*.04,18+fs+5,INK,fs,'left');ctx.globalAlpha=1;}}
}},
  {t:"Colis lancé par un ressort sur une rampe (examen)",
   s:3,
   st:"Dans un entrepôt, un poussoir à ressort (raideur <b>600 N/m</b>, comprimé de <b>22 cm</b>) lance un colis de <b>4,0 kg</b> sur un sol horizontal lisse. Le colis aborde ensuite une rampe qui monte à <b>25°</b>, où μ<sub>s</sub> = μ<sub>c</sub> = <b>0,28</b> (même valeur à l’arrêt et en glissement).<br><b>(a)</b> À quelle vitesse le colis quitte-t-il le ressort ?<br><b>(b)</b> Quelle distance parcourt-il en montant le long de la rampe avant de s’arrêter ?<br><b>(c)</b> Quel pourcentage de l’énergie du ressort le frottement a-t-il transformé en chaleur pendant la montée ?<br><b>(d)</b> Le colis reste-t-il immobile en haut ? S’il redescend, à quelle vitesse revient-il au pied de la rampe ?",
   sol:"<b>(a)</b> Sol lisse : ½kx² = ½mv² ⇒ v = x·√(k/m) = 0,22 × √(600/4,0) ≈ <b>2,69 m/s</b> (le ressort cède 14,52 J).<br><b>(b)</b> Sur la rampe, deux forces freinent le colis qui monte : la composante du poids m·g·sin 25° et le frottement μ·N = μ·m·g·cos 25°, tous deux vers le bas de la pente. Théorème de l’énergie cinétique : 0 − ½mv² = −m·g·(sin 25° + μ·cos 25°)·d ⇒ d = v²/(2g(sin 25° + μ·cos 25°)) = 7,26/(19,62 × 0,676) ≈ <b>0,547 m</b>.<br><b>(c)</b> Chaleur produite : μ·m·g·cos 25°·d = 5,45 J, soit 5,45/14,52 ≈ <b>37,5 %</b> de l’énergie du ressort. Le reste (9,07 J) est devenu de l’énergie potentielle. Raccourci : la fraction vaut μ·cos 25°/(sin 25° + μ·cos 25°), sans calculer d.<br><b>(d)</b> tan 25° = 0,466 > 0,28 : le frottement statique ne peut pas retenir le colis, il redescend. À la descente, le frottement change de sens : a = g(sin 25° − μ·cos 25°) = 1,66 m/s², d’où v = √(2·a·d) ≈ <b>1,35 m/s</b> au pied de la rampe.<br><b>Pièges :</b> oublier le ½ de l’énergie du ressort ; mettre sin et cos à la mauvaise place ; garder le frottement dans le même sens à la descente.",
   num:[{"q": "(a) Vitesse en quittant le ressort", "v": 2.69, "u": "m/s", "tol": 0.02, "p": {"3.81": "formule", "33.0": "concept"}}, {"q": "(b) Distance de montée", "v": 0.547, "u": "m", "tol": 0.02, "p": {"0.876": "concept", "0.361": "trigo", "2.19": "signe"}}, {"q": "(c) Part transformée en chaleur", "v": 37.5, "u": "%", "tol": 0.02, "p": {"62.5": "concept", "11.5": "trigo"}}, {"q": "(d) Vitesse au retour en bas", "v": 1.35, "u": "m/s", "tol": 0.02, "p": {"2.69": "concept", "2.13": "concept"}}],
   d:function(p){var fs=W<520?11:13,PI=Math.PI,a=25*PI/180,ca=Math.cos(a),sa=Math.sin(a),wide=W>=520&&W>H*1.25,t=(tGlob/60)%5.4,P1,P2;
if(wide){P1={x:W*.02,y:H*.05,w:W*.4,h:H*.9};P2={x:W*.44,y:H*.05,w:W*.54,h:H*.9};}else{P1={x:W*.03,y:H*.03,w:W*.94,h:H*.34};P2={x:W*.03,y:H*.40,w:W*.94,h:H*.57};}
function pan(P,txt){ctx.fillStyle='#f6f7f9';ctx.strokeStyle='#d8dce1';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(P.x,P.y,P.w,P.h,10);ctx.fill();ctx.stroke();TB(txt,P.x+10,P.y+fs+6,GREY,fs-1,'left');}
function box(x,y,hb,an,al,top){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(an);var g=ctx.createLinearGradient(0,-hb,0,hb);g.addColorStop(0,'#e7bb7c');g.addColorStop(1,'#c18a4c');ctx.fillStyle=g;ctx.strokeStyle='#8f5f2c';ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(-hb,-hb,2*hb,2*hb,2);ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(246,226,186,.95)';if(top){ctx.fillRect(-hb*.16,-hb,hb*.32,2*hb);}else{ctx.fillRect(-hb,-hb*.62,2*hb,hb*.26);}ctx.restore();ctx.globalAlpha=1;}
pan(P1,'Lancement · vue de dessus');pan(P2,'Rampe · vue de côté');
/* ---- 1 : vue de dessus du poussoir ---- */
var cy1=P1.y+P1.h*(wide?.5:.6),s1=Math.min(P1.h*(wide?.11:.19),wide?26:17),hh=s1*1.45,hw=Math.min(P1.w*.13,wide?42:34),hx0=P1.x+10,x0s=hx0+hw,xn=x0s+P1.w*.26,xc=x0s+(xn-x0s)*(1-.22/.6),xr1=P1.x+P1.w*.9,xp,xb;
ctx.strokeStyle='#e7e9ec';ctx.lineWidth=1;for(var gx=P1.x+P1.w*.06;gx<P1.x+P1.w-4;gx+=28){ctx.beginPath();ctx.moveTo(gx,P1.y+fs+12);ctx.lineTo(gx,P1.y+P1.h-4);ctx.stroke();}
ctx.fillStyle='#e2e6ea';ctx.fillRect(xr1,cy1-hh,P1.x+P1.w-6-xr1,2*hh);for(var i=0;i<6;i++){var yy=cy1-hh+(i+.5)*2*hh/6;LN(xr1+3,yy,P1.x+P1.w-9,yy,'#b9c0c8',1.2);}TB('rampe',(xr1+P1.x+P1.w-6)/2,cy1+hh+fs+2,GREY,fs-1);
var gh=ctx.createLinearGradient(0,cy1-hh,0,cy1+hh);gh.addColorStop(0,'#a3adb7');gh.addColorStop(1,'#6f7a86');ctx.fillStyle=gh;ctx.strokeStyle='#4f5963';ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(hx0,cy1-hh,hw,2*hh,4);ctx.fill();ctx.stroke();DOT(hx0+6,cy1-hh+6,2,'#3d454d');DOT(hx0+6,cy1+hh-6,2,'#3d454d');
if(p>0){xp=xn;xb=xn+s1+(xr1-xn-2*s1)*.12;}else if(t<.8){xp=xc;xb=xc+s1+3;}else if(t<1){xp=xc+(xn-xc)*Math.sin((t-.8)/.2*PI/2);xb=xp+s1+3;}else if(t<2){xp=xn;xb=xn+s1+3+(xr1-xn-s1-3)*(t-1);}else{xp=xn;xb=-1;}
spring(x0s,xp-3,cy1,8);ctx.fillStyle='#55606b';ctx.fillRect(xp-3,cy1-hh*.85,6,hh*1.7);
var yb=cy1+hh+8;LN(xn,cy1-hh*.9,xn,yb+4,'#9aa0a6',1,[3,3]);LN(xc,yb,xn,yb,VIOLET,1.4);LN(xc,yb-4,xc,yb+4,VIOLET,1.4);LN(xn,yb-4,xn,yb+4,VIOLET,1.4);
TB('comprimé de 22 cm',(xc+xn)/2,yb+fs+3,VIOLET,fs-1);TB('k = 600 N/m',hx0,cy1-hh-10,INK,fs,'left');
if(xb>0){box(xb,cy1,s1,0,1,true);TB('4,0 kg',xb,cy1-s1-6,ORANGE,fs);
 if(p>0||t>=1){var la=Math.min(P1.w*.15,44);A(xb+s1+4,cy1,la,0,BLUE,'',2.4);TB(p>.6?'v = 2,69 m/s':'v',xb+s1+4,cy1+s1+fs+3,BLUE_D,fs,'left');}}
/* ---- 2 : vue de côté de la rampe et du quai ---- */
var gy2=P2.y+P2.h-12,F={x:P2.x+P2.w*.2,y:gy2},Lr=Math.min((P2.x+P2.w*.8-F.x)/ca,(gy2-(P2.y+P2.h*.32))/sa),u={x:ca,y:-sa},nu={x:-sa,y:-ca},nd={x:sa,y:ca},Tp={x:F.x+Lr*ca,y:gy2-Lr*sa},hb=Math.min(Lr*.07,15),sd=Lr*.547/1.2;
floor(P2.x+8,P2.x+P2.w-8,gy2);
var qg=ctx.createLinearGradient(0,Tp.y,0,gy2);qg.addColorStop(0,'#cfd4da');qg.addColorStop(1,'#aab2bb');ctx.fillStyle=qg;ctx.fillRect(Tp.x,Tp.y,P2.x+P2.w-8-Tp.x,gy2-Tp.y);LN(Tp.x,Tp.y,P2.x+P2.w-8,Tp.y,INK,2.2);
for(var i=0;i<4;i++){ctx.fillStyle=i%2?'#3d3d3a':'#e8c13a';ctx.fillRect(Tp.x+2,Tp.y+3+i*6,8,6);}TB('quai',(Tp.x+P2.x+P2.w-8)/2+4,Tp.y+(gy2-Tp.y)*.6,'#6b737c',fs-1);
[.62,.88].forEach(function(f){var X=F.x+Lr*f*ca+nd.x*6,Y=gy2-Lr*f*sa+nd.y*6;LN(X,Y,X,gy2,'#7d8893',3);});
var rg=ctx.createLinearGradient(0,Tp.y,0,gy2);rg.addColorStop(0,'#b7c0c9');rg.addColorStop(1,'#8d98a4');ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(F.x,F.y);ctx.lineTo(Tp.x,Tp.y);ctx.lineTo(Tp.x+nd.x*7,Tp.y+nd.y*7);ctx.lineTo(F.x+12,gy2);ctx.closePath();ctx.fill();
LN(F.x,F.y,Tp.x,Tp.y,INK,2.4);for(var s=12;s<Lr-6;s+=14){var X=F.x+s*ca,Y=gy2-s*sa;LN(X,Y,X+nd.x*3+u.x*4,Y+nd.y*3+u.y*4,'#5d6670',1);}
ctx.strokeStyle=GREY;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(F.x,F.y,38,-a,0);ctx.stroke();TB('25°',F.x+44,gy2-3,GREY,fs-1,'left');
TB('μ = 0,28',F.x+Lr*.8*ca-4,gy2-Lr*.8*sa-9,DRED,fs,'right');
if(Tp.y-P2.y>fs*3+40)pers(Tp.x+(P2.x+P2.w-8-Tp.x)*.6,Tp.y,Math.min(56,(Tp.y-P2.y)*.55),'#4a6fa5',-1,'',null);
TB('sol lisse',P2.x+10,gy2-6,GREY,fs-1,'left');
function onR(s,al){var S={x:F.x+s*ca,y:gy2-s*sa};box(S.x+nu.x*hb,S.y+nu.y*hb,hb,-a,al,false);return S;}
if(p===0&&xb<0){var xf=P2.x+12+hb;if(t<2.4){var X=xf+(F.x-hb-xf)*(t-2)/.4;box(X,gy2-hb,hb,0,1,false);A(X+hb+4,gy2-hb,Math.min(P2.w*.1,40),0,BLUE,'',2.2);}
 else if(t<3.2){var q=(t-2.4)/.8;onR(sd*(1-(1-q)*(1-q)),1);}else if(t<4.8){var q=(t-3.2)/1.6;onR(sd*(1-q*q),1);}else{var X=F.x-hb-(F.x-hb-xf)*(t-4.8)/.6*.5;box(X,gy2-hb,hb,0,1-(t-4.8)/.6,false);}}
if(p>0){var Q=onR(sd,1),C={x:Q.x+nu.x*hb,y:Q.y+nu.y*hb};
 A(C.x,C.y,0,38*p,RED,'',2.2);if(p>.6)TB('mg',C.x+6,C.y+38*p+2,RED,fs,'left');
 var fo={x:Q.x+nu.x*4-u.x*hb,y:Q.y+nu.y*4-u.y*hb};A(fo.x,fo.y,-u.x*30*p,-u.y*30*p,DRED,'',2.4);if(p>.6)TB('f',fo.x-u.x*22+nu.x*12,fo.y-u.y*22+nu.y*12,DRED,fs);
 var o=2*hb+12,A1={x:F.x+nu.x*o,y:F.y+nu.y*o},B1={x:Q.x+nu.x*o,y:Q.y+nu.y*o};LN(A1.x,A1.y,B1.x,B1.y,VIOLET,1.4);LN(A1.x-nu.x*5,A1.y-nu.y*5,A1.x+nu.x*5,A1.y+nu.y*5,VIOLET,1.4);LN(B1.x-nu.x*5,B1.y-nu.y*5,B1.x+nu.x*5,B1.y+nu.y*5,VIOLET,1.4);
 TB(p>.6?'d = 0,547 m':'d',B1.x-4,B1.y-8,VIOLET,fs,'right');
 if(p>.6){ctx.globalAlpha=Math.min(1,(p-.6)*2.5);TB('v = 2,69 m/s · d = 0,547 m',P2.x+10,P2.y+2*(fs+6)+4,INK,fs,'left');TB('chaleur : 37,5 % · retour : 1,35 m/s',P2.x+10,P2.y+3*(fs+6)+4,INK,fs,'left');ctx.globalAlpha=1;}}
}},
  {t:"Noix de coco ou pot de fleurs ? (examen)",
   s:2,
   st:"Une noix de coco de <b>1,5 kg</b> se détache d’un palmier, à <b>12 m</b> du sol. Au même moment, un pot de fleurs de <b>4,5 kg</b> tombe d’un rebord de fenêtre situé à <b>4,0 m</b> du sol. On néglige l’air. Juste avant l’impact au sol :<br><b>A.</b> le pot a 3 fois plus d’énergie cinétique que la noix de coco<br><b>B.</b> même énergie cinétique, et la noix de coco va √3 fois plus vite<br><b>C.</b> même énergie cinétique, et la noix de coco va 3 fois plus vite<br><b>D.</b> même vitesse, puisque la masse ne joue aucun rôle en chute libre",
   sol:"<b>B.</b> Sans frottement, l’énergie mécanique se conserve : l’énergie cinétique au sol vaut m·g·h. Noix de coco : 1,5 × 9,81 × 12 = 177 J ; pot : 4,5 × 9,81 × 4,0 = 177 J : <b>la même</b>. La vitesse, elle, ne dépend que de la hauteur : v = √(2gh) donne 15,3 m/s et 8,9 m/s, un rapport √(12/4) = <b>√3 ≈ 1,73</b>. Les pièges : <b>A</b> compare les masses et oublie que les hauteurs de chute diffèrent ; <b>C</b> oublie la racine : la vitesse est proportionnelle à √h, pas à h ; <b>D</b> applique « la chute ne dépend pas de la masse » alors que les hauteurs ne sont pas les mêmes.",
   d:function(p){var fs=W<520?11:13,gy=H*.88,top=H*.13,k=(gy-top)/12,x1=W*.24,x2=W*.64,g=9.81,t=(tGlob/60)%2.6;
ctx.fillStyle='#eef6ea';ctx.fillRect(0,gy,W,H-gy);floor(W*.02,W*.98,gy);
ctx.strokeStyle='#8a6a43';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1-18,gy);ctx.quadraticCurveTo(x1-26,gy-6*k,x1,top+2);ctx.stroke();
ctx.strokeStyle=DGREEN;ctx.lineWidth=4;[[-1,.3],[-.7,-.6],[.7,-.6],[1,.3],[.1,-1]].forEach(function(q){ctx.beginPath();ctx.moveTo(x1,top+2);ctx.quadraticCurveTo(x1+q[0]*26,top+2+q[1]*30-12,x1+q[0]*46,top+2+q[1]*16+20);ctx.stroke();});
var hb=4*k,bw=Math.min(W*.22,120);ctx.fillStyle='#f1ece3';ctx.fillRect(x2,gy-hb-34,bw,hb+34);ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.strokeRect(x2,gy-hb-34,bw,hb+34);
ctx.fillStyle='#cfe0ef';ctx.fillRect(x2+bw*.3,gy-hb-30,bw*.4,26);LN(x2-24,gy-hb,x2,gy-hb,INK,3);
var y1=top+8+Math.min(.5*g*t*t*k,12*k-8),y2=gy-hb-8+Math.min(.5*g*t*t*k,hb);
DOT(x1+4,y1,8,'#7a4f2a');ctx.fillStyle='#c4683b';ctx.beginPath();ctx.moveTo(x2-19,y2-8);ctx.lineTo(x2-5,y2-8);ctx.lineTo(x2-8,y2+8);ctx.lineTo(x2-16,y2+8);ctx.closePath();ctx.fill();DOT(x2-12,y2-12,6,GREEN);
LN(x1-46,top+8,x1-46,gy,GREY,1.2);TB('12 m',x1-50,(top+gy)/2,GREY,fs,'right');TB('1,5 kg',x1+52,top+30,'#7a4f2a',fs,'left');
LN(x2+bw+10,gy-hb,x2+bw+10,gy,GREY,1.2);TB('4,0 m',x2+bw+14,gy-hb/2,GREY,fs,'left');TB('4,5 kg',x2-30,gy-hb-20,'#c4683b',fs,'right');
if(p>.3){ctx.globalAlpha=Math.min(1,(p-.3)*1.6);tag('Ec = 177 J · v = 15,3 m/s',(x1+x2)/2-8,gy-12*k*.62,INK,fs);tag('Ec = 177 J · v = 8,9 m/s',x2+bw/2,gy-hb-50,INK,fs);ctx.globalAlpha=1;}
}},
  {t:"Pendule sur Mars (examen)",
   s:2,
   st:"Une astronaute emporte sur Mars (g = <b>3,71 m/s²</b>) un pendule identique à celui de son labo terrestre. Elle l’écarte de <b>40°</b> par rapport à la verticale et le lâche sans vitesse, exactement comme sur Terre. On néglige l’air et les frottements. Par rapport à l’expérience faite sur Terre :<br><b>A.</b> il remonte de l’autre côté jusqu’à 40°, mais passe au point bas moins vite<br><b>B.</b> il remonte au-delà de 40°, car Mars le retient moins<br><b>C.</b> il remonte jusqu’à 40° et passe au point bas à la même vitesse<br><b>D.</b> il remonte moins haut, car il part avec moins d’énergie potentielle",
   sol:"<b>A.</b> L’énergie mécanique se conserve : m·g·h<sub>départ</sub> = m·g·h<sub>arrivée</sub>, et g se simplifie. Le pendule remonte donc à la même hauteur, c’est-à-dire au même angle, <b>40°</b>, sur Mars comme sur Terre. Au point bas, en revanche, v = √(2gh) dépend de g : v<sub>Mars</sub>/v<sub>Terre</sub> = √(3,71/9,81) ≈ 0,61. Il passe <b>moins vite</b>, et chaque oscillation dure 1,63 fois plus longtemps. Les pièges : <b>B</b> oublie que la pesanteur, plus faible, freine aussi moins la remontée : g se simplifie ; <b>C</b> étend « la hauteur ne dépend pas de g » à la vitesse, qui vaut pourtant √(2gh) ; <b>D</b> a raison sur l’énergie potentielle de départ, mais oublie qu’il en faut aussi moins pour remonter.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,am=40*PI/180,t=tGlob/60;
[[0,'Terre','g = 9,81 m/s²','#eaf3fb',BLUE,1.5],[1,'Mars','g = 3,71 m/s²','#fbeee6',ORA2,1.5*1.6261]].forEach(function(c){
 var x0=W*(c[0]?.52:.02),w=W*.46,y0=H*.04,h=H*.92;ctx.fillStyle=c[3];ctx.beginPath();ctx.roundRect(x0,y0,w,h,10);ctx.fill();
 TB(c[1],x0+12,y0+20,dk(c[4]),fs+1,'left');T(c[2],x0+12,y0+20+fs+6,INK,fs-1,'left');
 var O={x:x0+w/2,y:y0+h*.24},L=Math.min(h*.56,w*.62),moving=(c[0]===0||p>0),th=moving?am*Math.cos(2*PI*t/c[5]):-am;
 LN(O.x-30,O.y,O.x+30,O.y,INK,3);LN(O.x,O.y,O.x,O.y+L+14,GREY,1,[4,4]);
 ctx.globalAlpha=.4;LN(O.x,O.y,O.x-L*Math.sin(am),O.y+L*Math.cos(am),c[4],1.2,[3,4]);if(c[0]===0||p>0)LN(O.x,O.y,O.x+L*Math.sin(am),O.y+L*Math.cos(am),c[4],1.2,[3,4]);ctx.globalAlpha=1;
 arcA(O,L*.3,PI/2+am,PI/2,'40°',GREY);
 var B={x:O.x-L*Math.sin(th)*(-1),y:O.y+L*Math.cos(th)};LN(O.x,O.y,B.x,B.y,INK,2);DOT(B.x,B.y,10,'#fff');ctx.strokeStyle=c[4];ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(B.x,B.y,10,0,7);ctx.stroke();
 if(c[0]===1&&p===0)TB('?',O.x+L*Math.sin(am),O.y+L*Math.cos(am)+4,DRED,fs+6);
 if(p>.5){ctx.globalAlpha=Math.min(1,(p-.5)*2);tag(c[0]?'40° · v(bas) × 0,61':'40° · v(bas)',O.x,y0+h-16,dk(c[4]),fs);ctx.globalAlpha=1;}
});}},
  {t:"Petite voiture : accélération sur le côté du looping (examen)",
   s:3,
   st:"Sur un circuit de petites voitures, un lanceur envoie une voiture dans une boucle verticale de rayon <b>15 cm</b> : au bas de la boucle, elle roule à <b>2,8 m/s</b>. On néglige les frottements et on traite la voiture comme un point. Que vaut la norme de son accélération au point Q de la boucle situé <b>à la hauteur du centre</b> ?<br><b>A.</b> 32,6 m/s²<br><b>B.</b> 34,1 m/s²<br><b>C.</b> 42,5 m/s²<br><b>D.</b> 53,2 m/s²",
   sol:"<b>B.</b> En Q, la voiture est montée de R = 0,15 m. Énergie : v² = v₀² − 2g·R = 7,84 − 2,94 = 4,90 m²/s². Accélération centripète, horizontale et dirigée vers le centre : v²/R = 4,90/0,15 = 32,6 m/s². En Q, la piste est verticale : sa réaction est horizontale et seul le poids agit le long de la piste, d’où une accélération tangentielle de g = 9,81 m/s², vers le bas. Ces deux composantes sont perpendiculaires : a = √(32,6² + 9,81²) ≈ <b>34,1 m/s²</b>. (Elle passe bien le sommet : v² y vaut encore 1,95 m²/s² ≥ g·R.) Les pièges : <b>A</b> ne garde que la composante centripète ; <b>C</b> additionne les deux normes au lieu de composer deux vecteurs perpendiculaires ; <b>D</b> garde en Q la vitesse du bas de la boucle (v₀²/R = 52,3 m/s², puis √(52,3² + 9,81²) = 53,2 m/s²) et oublie que la voiture a ralenti en montant.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,gy=H*.84,R=W<520?Math.min(H*.3,W*.27):Math.min(H*.33,W*.16),cx=W*.58,cyc=gy-R,x1=W*.15,x2=W*.97;
floor(W*.02,W*.98,gy+9);ctx.lineCap='butt';ctx.strokeStyle='#f08a3c';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x1,gy);ctx.lineTo(x2,gy);ctx.stroke();ctx.beginPath();ctx.arc(cx,cyc,R,0,7);ctx.stroke();
ctx.strokeStyle='#b65a1c';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cyc,R+3.5,0,7);ctx.stroke();LN(x1,gy+3.5,x2,gy+3.5,'#b65a1c',1.2);
ctx.fillStyle='#dfe6ee';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(W*.03,gy-24,x1-W*.03,24,5);ctx.fill();ctx.stroke();spring(W*.04,x1-12,gy-12,6);TB('lanceur',(W*.03+x1)/2,gy-30,GREY,fs-1);
function auto(x,y,an,al){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(an);ctx.fillStyle='#2f6fb3';ctx.beginPath();ctx.roundRect(-13,-15,26,10,4);ctx.fill();ctx.fillStyle='#bcd7f2';ctx.fillRect(-5,-19,10,5);DOT(-8,-4,3.4,'#333');DOT(8,-4,3.4,'#333');ctx.restore();ctx.globalAlpha=1;}
var tt=(tGlob/60)%3;if(tt<1)auto(x1+(cx-x1)*tt,gy-3,0,.6);else if(tt<2){var f=PI/2-2*PI*(tt-1);auto(cx+(R-3)*Math.cos(f),cyc+(R-3)*Math.sin(f),f-PI/2,.6);}else auto(cx+(x2-20-cx)*(tt-2),gy-3,0,.6);
DOT(cx,cyc,3,GREY);LN(cx,cyc,cx,gy,GREY,1.1,[4,4]);TB(W<520?'R':'R = 15 cm',cx-6,cyc+R*.45,GREY,fs,'right');
A(x1+6,gy-22,Math.min(W*.12,56),0,BLUE,'',2.4);TB(W<520?'v₀ = 2,8 m/s':'v₀ = 2,8 m/s (au bas)',x1+4,gy-32,BLUE_D,fs,'left');
var Q={x:cx+R,y:cyc};DOT(Q.x,Q.y,5,VIOLET);TB('Q',Q.x+10,Q.y-8,VIOLET,fs,'left');TB('frottements négligés',W*.97,18,GREY,fs,'right');
if(p>0){var k=R*.72*p/32.65,ac=32.65*k,at=9.81*k;A(Q.x,Q.y,-ac,0,GREEN,'',2.6);A(Q.x-ac,Q.y,0,at,ORANGE,'',2.2);A(Q.x,Q.y,-ac,at,RED,'',2.8);
 if(p>.7){TB('v²/R',Q.x-ac/2,Q.y-9,DGREEN,fs);TB('g',Q.x-ac-6,Q.y+at*.6+4,ORANGE,fs,'right');TB('a',Q.x-ac*.45,Q.y+at*.45+fs+4,DRED,fs);tag('a = √(32,6² + 9,81²) ≈ 34,1 m/s²',Math.max(W*.3,Math.min(cx,W-130)),Math.max(14,gy-2*R-22),DRED,fs);}}
}},
  {t:"Grenouille sauteuse à ressort (examen)",
   s:2,
   st:"Une grenouille sauteuse en plastique de <b>12 g</b> cache sous son ventre un ressort de raideur <b>140 N/m</b>, comprimé de <b>1,6 cm</b>. Quand on la lâche, le ressort lui cède toute son énergie et elle s’élance à <b>38°</b> au-dessus de l’horizontale. On néglige l’air et le déplacement pendant la détente, et elle retombe au niveau d’où elle est partie. À quelle distance de son point de départ retombe-t-elle ?<br><b>A.</b> 14,8 cm<br><b>B.</b> 18,7 cm<br><b>C.</b> 29,5 cm<br><b>D.</b> 59,1 cm",
   sol:"<b>C.</b> Le ressort cède ½·k·x² = ½ × 140 × 0,016² = 0,0179 J, donc v₀ = √(2 × 0,0179/0,012) = 1,73 m/s. Pour un tir qui retombe à la même hauteur, la portée vaut v₀²·sin(2α)/g = 2,99 × sin 76°/9,81 ≈ <b>0,295 m</b>, soit 29,5 cm (durée du saut : 0,22 s). Les pièges : <b>A</b> s’arrête au sommet de la trajectoire, qui n’est qu’à mi-chemin de la portée ; <b>B</b> écrit sin α au lieu de sin 2α (sin 38° au lieu de sin 76°) ; <b>D</b> oublie le ½ de l’énergie du ressort (k·x² au lieu de ½·k·x²).",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,gy=H*.8,al=38*PI/180,v=1.7282,g=9.81,Pm=0.29541,hm=0.0577,k=Math.min(W*.74/Pm,H*.5/hm),x0=W*.12,y0=gy-9,Tf=2*v*Math.sin(al)/g;
ctx.fillStyle='#ecdcc1';ctx.fillRect(0,gy,W,H-gy);LN(0,gy,W,gy,'#a8875a',3);for(var i=8;i<W;i+=52)LN(i,gy+12,i+28,gy+12,'rgba(168,135,90,.35)',1);
function frog(x,y,an,al){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(an);ctx.fillStyle='#4f9d3a';ctx.beginPath();ctx.ellipse(-9,4,9,5,0,0,7);ctx.fill();
 ctx.fillStyle='#6cc04a';ctx.strokeStyle='#2f6b22';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,14,8,-.2,0,7);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.arc(7,-8,4.2,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(12,-6,4.2,0,7);ctx.fill();ctx.stroke();DOT(7.6,-8.4,1.8,'#111');DOT(12.6,-6.4,1.8,'#111');LN(8,6,12,9,'#2f6b22',2);ctx.restore();ctx.globalAlpha=1;}
function pos(t){return {x:x0+k*v*Math.cos(al)*t,y:y0-k*(v*Math.sin(al)*t-.5*g*t*t)};}
ctx.strokeStyle='#b9bdc4';ctx.setLineDash([5,5]);ctx.lineWidth=1.4;ctx.beginPath();for(var i=0;i<=40;i++){var P=pos(Tf*i/40);i?ctx.lineTo(P.x,P.y):ctx.moveTo(P.x,P.y);}ctx.stroke();ctx.setLineDash([]);
arcA({x:x0,y:y0},34,0,-al,'38°',GREY);frog(x0,y0,0,.3);
var ph=(tGlob/60)%1.8,P0;if(ph<1.2){var tt=Tf*ph/1.2;P0=pos(tt);frog(P0.x,P0.y,-Math.atan2(v*Math.sin(al)-g*tt,v*Math.cos(al))*.6,1);}else{P0=pos(Tf);frog(P0.x,P0.y,0,1);}
TB('12 g · k = 140 N/m · comprimé de 1,6 cm',W*.97,18,INK,fs,'right');
if(p>0){A(x0,y0,44*Math.cos(al)*p,0,GREY,'',2);A(x0,y0,0,-44*Math.sin(al)*p,BLUE,'',2);var xe=x0+k*Pm*p;LN(x0,gy+24,xe,gy+24,VIOLET,1.8);LN(x0,gy+18,x0,gy+30,VIOLET,1.4);LN(xe,gy+18,xe,gy+30,VIOLET,1.4);
 if(p>.6){var xs=x0+k*Pm/2;LN(xs,y0-k*hm,xs,gy,GREY,1,[3,4]);TB('sommet : mi-portée',xs,y0-k*hm-10,GREY,fs-1);tag('portée ≈ 29,5 cm',x0+k*Pm/2,gy+24,VIOLET,fs);}}
}}
 ]},
 {ch:"Vecteurs : somme, scalaire, vectoriel", ex:[
  {t:"Énergie entre deux atomes : unité de a/b (examen)",
   s:2,
   st:"L’énergie d’interaction de deux atomes séparés par une distance x (en m) est souvent modélisée par <b>U(x) = a/x¹² − b/x⁶</b>, où U s’exprime en joules : le premier terme décrit la répulsion à très courte distance, le second l’attraction. Dans le SI, quelle est l’unité du rapport <b>a/b</b> ?<br><b>A.</b> sans unité<br><b>B.</b> m²<br><b>C.</b> m⁶<br><b>D.</b> m⁻⁶",
   sol:"<b>C.</b> Tous les termes d’une somme ont l’unité de U, le joule. a/x¹² est en J, donc [a] = J·m¹² ; de même [b] = J·m⁶. Le rapport : [a/b] = J·m¹²/(J·m⁶) = <b>m⁶</b> (les joules se simplifient, on soustrait les exposants). Conséquence : (a/b)<sup>1/6</sup> est une longueur, de l’ordre de la taille d’un atome ; le minimum de U est d’ailleurs en x = (2a/b)<sup>1/6</sup>. Les pièges : <b>A</b> croit que a et b ont la même unité parce qu’ils sont dans la même somme : ce sont les TERMES a/x¹² et b/x⁶ qui ont la même unité, pas les coefficients ; <b>B</b> divise les exposants (12/6 = 2) au lieu de les soustraire (12 − 6 = 6) ; <b>D</b> divise U par xⁿ au lieu de multiplier : [a] = J·m⁻¹² et [b] = J·m⁻⁶.",
   d:function(p){var fs=W<520?11:13,x0=W*.1,x1=W*.94,top=H*.08,bot=H*.92,y0=H*.42,ky=(bot-y0)/1.25,s0=.86,s1=3;
function X(s){return x0+(s-s0)/(s1-s0)*(x1-x0);}function Y(u){return y0-u*ky;}
LN(x0,bot,x0,top,AX,1.4);LN(x0,y0,x1,y0,AX,1.4);TB('U',x0+8,top+10,GREY,fs,'left');TB('x',x1,y0+16,GREY,fs,'right');
ctx.save();ctx.beginPath();ctx.rect(x0,top,x1-x0,bot-top);ctx.clip();
function cur(f,col,lw,da){ctx.strokeStyle=col;ctx.lineWidth=lw;if(da)ctx.setLineDash(da);ctx.beginPath();for(var i=0;i<=160;i++){var s=s0+(s1-s0)*i/160,y=Y(f(s));i?ctx.lineTo(X(s),y):ctx.moveTo(X(s),y);}ctx.stroke();ctx.setLineDash([]);}
cur(function(s){return 4*Math.pow(s,-12);},ORANGE,1.6,[5,4]);cur(function(s){return -4*Math.pow(s,-6);},BLUE,1.6,[5,4]);cur(function(s){return 4*(Math.pow(s,-12)-Math.pow(s,-6));},INK,2.6);
ctx.restore();
TB('a/x¹² : répulsion',X(1.05)+8,top+14,ORANGE,fs,'left');TB('−b/x⁶ : attraction',X(1.45),Y(-.9)+fs+16,BLUE_D,fs,'left');TB('U(x)',X(2.3),Y(-.12)-8,INK,fs);
var xm=Math.pow(2,1/6),t=tGlob*.04;DOT(X(xm+.12*Math.sin(t)),Y(4*(Math.pow(xm+.12*Math.sin(t),-12)-Math.pow(xm+.12*Math.sin(t),-6)))-6,6,VIOLET);
if(p>0){ctx.globalAlpha=p;LN(X(xm),y0,X(xm),Y(-1),VIOLET,1.2,[3,3]);tag('x = (2a/b)^(1/6) : une longueur',Math.min(X(xm)+70,x1-90),y0-14,VIOLET,fs);tag('[a/b] = m⁶',X(2.4),Y(-.75),DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Plongeon : incertitude sur la vitesse d’entrée (examen)",
   s:1,
   st:"Pour estimer la vitesse d’un plongeur qui entre dans l’eau, on mesure sur une photo la hauteur h du plongeoir au-dessus de la surface, à <b>7 %</b> près (incertitude relative), puis on calcule v = √(2gh) (air négligé ; g est connu bien plus précisément). L’incertitude relative sur v vaut environ :<br><b>A.</b> 7 %<br><b>B.</b> 3,5 %<br><b>C.</b> 14 %<br><b>D.</b> 2,6 %",
   sol:"<b>B.</b> v = (2g)<sup>1/2</sup>·h<sup>1/2</sup> : l’incertitude relative d’une puissance est multipliée par l’exposant, ici ½. Δv/v = ½·Δh/h = ½ × 7 % = <b>3,5 %</b>. La racine carrée « adoucit » l’erreur : une hauteur un peu fausse donne une vitesse moins fausse. Les pièges : <b>A</b> transmet l’incertitude telle quelle, sans tenir compte de la racine ; <b>C</b> multiplie par 2, comme pour un carré, au lieu de diviser par 2 ; <b>D</b> prend la racine de l’incertitude elle-même (√7 ≈ 2,6) : on multiplie l’incertitude relative par l’exposant, on ne lui applique pas la fonction.",
   d:function(p){var fs=W<520?11:13,wy=H*.84,px=W*.2,ph=H*.16,k=(wy-ph),t=(tGlob/60)%2.2,y=ph+Math.min(.5*9.81*t*t/7.5*k,k);
var gr=ctx.createLinearGradient(0,wy,0,H);gr.addColorStop(0,'#bfe0f5');gr.addColorStop(1,'#7fb8e0');ctx.fillStyle=gr;ctx.fillRect(0,wy,W,H-wy);
ctx.strokeStyle='#5aa0d0';ctx.lineWidth=1.5;ctx.beginPath();for(var i=0;i<=W;i+=6){var yy=wy+2*Math.sin(i*.05+tGlob*.05);i?ctx.lineTo(i,yy):ctx.moveTo(i,yy);}ctx.stroke();
ctx.fillStyle='#d9dee3';ctx.fillRect(px-40,ph,30,wy-ph);LN(px-40,ph,px+40,ph,INK,4);
var dx=px+30;DOT(dx,y-16,6,'#e0a57a');LN(dx,y-10,dx,y+12,'#c06a3a',4);LN(dx,y-6,dx-8,y-18,'#c06a3a',2.5);LN(dx,y-6,dx+8,y-18,'#c06a3a',2.5);
LN(px+70,ph,px+70,wy,VIOLET,1.4);LN(px+64,ph,px+76,ph,VIOLET,1.4);LN(px+64,wy,px+76,wy,VIOLET,1.4);TB('h (± 7 %)',px+80,(ph+wy)/2+H*.14,VIOLET,fs,'left');
TB('v = √(2gh)',W*.97,18,INK,fs+1,'right');
if(p>0){var bx=W*.6,bw=Math.min(W*.32,180)/7;ctx.globalAlpha=p;TB('Δh/h',bx-8,H*.22,VIOLET,fs,'right');ctx.fillStyle=VIOLET;ctx.fillRect(bx,H*.22-10,7*bw*p,12);TB('7 %',bx+7*bw*p+6,H*.22,VIOLET,fs,'left');
 TB('Δv/v',bx-8,H*.34,DGREEN,fs,'right');ctx.fillStyle=GREEN;ctx.fillRect(bx,H*.34-10,3.5*bw*p,12);TB('3,5 %',bx+3.5*bw*p+6,H*.34,DGREEN,fs,'left');ctx.globalAlpha=1;}
}},
  {t:"Normale à un panneau solaire (examen)",
   s:3,
   st:"Un grand panneau solaire triangulaire a deux bords qui partent du même coin : <b>ā = (4 ; 0 ; 1) m</b> et <b>b̄ = (0 ; 3 ; 1) m</b>. Pour orienter un capteur, on cherche un vecteur <b>unitaire</b> perpendiculaire au panneau. Lequel convient ?<br><b>A.</b> (−3 ; −4 ; 12)<br><b>B.</b> (−3/13 ; 4/13 ; 12/13)<br><b>C.</b> (−3/13 ; −4/13 ; 12/13)<br><b>D.</b> (0 ; 0 ; 1)",
   sol:"<b>C.</b> Le produit vectoriel est perpendiculaire aux deux bords : ā × b̄ = (a<sub>y</sub>b<sub>z</sub> − a<sub>z</sub>b<sub>y</sub> ; a<sub>z</sub>b<sub>x</sub> − a<sub>x</sub>b<sub>z</sub> ; a<sub>x</sub>b<sub>y</sub> − a<sub>y</sub>b<sub>x</sub>) = (0·1 − 1·3 ; 1·0 − 4·1 ; 4·3 − 0·0) = (−3 ; −4 ; 12). Sa norme vaut √(9 + 16 + 144) = 13 : le vecteur unitaire est <b>(−3/13 ; −4/13 ; 12/13)</b>. Contrôle : ā·n̂ = (−12 + 0 + 12)/13 = 0 et b̄·n̂ = (0 − 12 + 12)/13 = 0 ✓. (Le vecteur opposé conviendrait aussi ; et l’aire du panneau vaut ½ × 13 = 6,5 m².) Les pièges : <b>A</b> est bien perpendiculaire, mais sa norme vaut 13 : il faut encore diviser par la norme ; <b>B</b> se trompe de signe sur la composante y (a<sub>z</sub>b<sub>x</sub> − a<sub>x</sub>b<sub>z</sub>, pas l’inverse) : b̄·(−3 ; 4 ; 12) = 24 ≠ 0 ; <b>D</b> multiplie composante par composante (4·0 ; 0·3 ; 1·1), ce qui n’est ni un produit scalaire ni un produit vectoriel.",
   d:function(p){var fs=W<520?11:13,t=tGlob/60,az=.62+.32*Math.sin(t*.5),el=.38,cx=W*.4,cy=H*.66,sc=Math.min(W*.085,H*.16);
function P(x,y,z){var ca=Math.cos(az),sa=Math.sin(az),X=x*ca-y*sa,Y=x*sa+y*ca;return {x:cx+X*sc,y:cy-(z*Math.cos(el)+Y*Math.sin(el))*sc};}
var O=P(0,0,0);[[5,0,0,'x'],[0,4,0,'y'],[0,0,3,'z']].forEach(function(e){var q=P(e[0],e[1],e[2]);LN(O.x,O.y,q.x,q.y,AX,1.3);T(e[3],q.x+8,q.y+4,GREY,fs);});
var A3=P(4,0,1),B3=P(0,3,1);ctx.fillStyle='rgba(24,95,165,.22)';ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(A3.x,A3.y);ctx.lineTo(B3.x,B3.y);ctx.closePath();ctx.fill();
for(var i=1;i<5;i++){var f=i/5,u=P(4*f,0,f),v=P(0,3*f,f);LN(u.x,u.y,v.x,v.y,'rgba(24,95,165,.35)',1);}
LN(A3.x,A3.y,B3.x,B3.y,BLUE_D,1.4);
A(O.x,O.y,A3.x-O.x,A3.y-O.y,BLUE,'ā',2.6);A(O.x,O.y,B3.x-O.x,B3.y-O.y,GREEN,'b̄',2.6);
var Gc=[4/3,1,2/3],G=P(Gc[0],Gc[1],Gc[2]);DOT(G.x,G.y,3,INK);
if(p>0){var n=[-3/13,-4/13,12/13],L=2.2*p,E=P(Gc[0]+n[0]*L,Gc[1]+n[1]*L,Gc[2]+n[2]*L);A(G.x,G.y,E.x-G.x,E.y-G.y,RED,p>.6?'n̂':'',2.8);
 if(p>.6)tag('n̂ = (−3 ; −4 ; 12)/13',W*.8,H*.14,DRED,fs);}
}},
  {t:"Fusée : unité du produit u·q (examen)",
   s:3,
   st:"Pendant sa montée verticale, la vitesse d’une petite fusée s’écrit <b>v(t) = u·ln(m₀/(m₀ − q·t)) − g·t</b>, où m₀ est sa masse au décollage (en kg), t le temps (en s) et g l’accélération de la pesanteur ; u et q sont deux constantes qui décrivent le moteur. Dans le SI, le produit <b>u·q</b> s’exprime en :<br><b>A.</b> kg·m·s⁻¹<br><b>B.</b> kg·m·s⁻², c’est-à-dire des newtons<br><b>C.</b> kg·m·s⁻³<br><b>D.</b> kg·m²·s⁻³, c’est-à-dire des watts",
   sol:"<b>B.</b> On ne prend le logarithme que d’un nombre pur : le rapport m₀/(m₀ − q·t) n’a pas d’unité, donc m₀ − q·t est une masse, comme m₀, donc q·t est en kg et <b>q en kg/s</b> (le débit de gaz éjectés). Le logarithme est un nombre pur, et u·ln(…) se soustrait à g·t, une vitesse : <b>u en m/s</b> (la vitesse d’éjection des gaz). D’où u·q en (m/s)·(kg/s) = <b>kg·m·s⁻² = N</b> : c’est la poussée du moteur. Les pièges : <b>A</b> prend q pour une masse, alors que c’est le PRODUIT q·t qui doit être une masse ; <b>C</b> donne à u l’unité d’une accélération par analogie avec g, alors que c’est u·ln(…) qui se compare à g·t, une vitesse ; <b>D</b> confond la poussée (une force) avec la puissance du jet.",
   d:function(p){var fs=W<520?11:13,cx=W*.36,w=Math.min(W*.05,H*.06),h=w*4.6,by=H*.6,t=tGlob;
floor(W*.06,W*.94,H*.95);LN(cx-w*2.2,H*.95,cx-w*1.2,by+w*.2,'#8a8f96',3);LN(cx+w*2.2,H*.95,cx+w*1.2,by+w*.2,'#8a8f96',3);
var fl=1+.18*Math.sin(t*.5)+.1*Math.sin(t*1.7);ctx.fillStyle='rgba(216,90,48,.85)';ctx.beginPath();ctx.moveTo(cx-w*.75,by);ctx.quadraticCurveTo(cx,by+w*3.4*fl,cx+w*.75,by);ctx.fill();
ctx.fillStyle='rgba(250,204,80,.95)';ctx.beginPath();ctx.moveTo(cx-w*.4,by);ctx.quadraticCurveTo(cx,by+w*2*fl,cx+w*.4,by);ctx.fill();
ctx.fillStyle=DRED;ctx.beginPath();ctx.moveTo(cx-w,by-w*1.3);ctx.lineTo(cx-w*1.9,by+w*.2);ctx.lineTo(cx-w,by);ctx.fill();ctx.beginPath();ctx.moveTo(cx+w,by-w*1.3);ctx.lineTo(cx+w*1.9,by+w*.2);ctx.lineTo(cx+w,by);ctx.fill();
var gr=ctx.createLinearGradient(cx-w,0,cx+w,0);gr.addColorStop(0,'#c8d0d8');gr.addColorStop(.45,'#ffffff');gr.addColorStop(1,'#aeb8c2');ctx.fillStyle=gr;ctx.strokeStyle=INK;ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(cx-w,by);ctx.lineTo(cx-w,by-h);ctx.quadraticCurveTo(cx,by-h-w*2,cx+w,by-h);ctx.lineTo(cx+w,by);ctx.closePath();ctx.fill();ctx.stroke();
DOT(cx,by-h*.7,w*.42,'#cfe0ef');ctx.strokeStyle=INK;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,by-h*.7,w*.42,0,7);ctx.stroke();
A(cx+w*2.6,by+4,0,w*2.4,ORA2,'',2.4);TB('gaz : vitesse u',cx+w*3.2,by+w*1.4,ORA2,fs,'left');TB('débit q',cx+w*3.2,by+w*1.4+fs+4,ORA2,fs,'left');
TB('v(t) = u·ln(m₀/(m₀ − q·t)) − g·t',W*.97,18,INK,fs,'right');
if(p>0){A(cx,by-h-w*2.3,0,-H*.12*p,GREEN,'',3);if(p>.6){ctx.globalAlpha=Math.min(1,(p-.6)*2.5);tag('poussée u·q (N)',cx+w*3.6,by-h-w*1.4,DGREEN,fs);tag('q en kg/s · u en m/s',W*.72,by-h*.3,INK,fs);ctx.globalAlpha=1;}}
}},
  {t:"Une seule unité de base (examen)",
   s:1,
   st:"Le Système international repose sur sept unités de base, dont toutes les autres se déduisent. Parmi les unités suivantes, laquelle fait partie de ces sept ?<br><b>A.</b> le coulomb<br><b>B.</b> le gramme<br><b>C.</b> le hertz<br><b>D.</b> la mole",
   sol:"<b>D.</b> Les sept unités de base du SI sont le mètre, le kilogramme, la seconde, l’ampère, le kelvin, la <b>mole</b> et la candela. Les pièges : <b>A</b> est une unité dérivée : 1 C = 1 A·s (c’est l’ampère qui est une unité de base) ; <b>B</b> n’est pas l’unité de base : c’est le KILOgramme (1 g = 10⁻³ kg) ; <b>C</b> est une unité dérivée : 1 Hz = 1 s⁻¹.",
   d:function(p){var fs=W<520?11:13,u=[['C','coulomb','= A·s'],['g','gramme','= 10⁻³ kg'],['Hz','hertz','= s⁻¹'],['mol','mole','unité de base']],two=W<560,cols=two?2:4,cw=W*.9/cols,chh=two?H*.36:H*.5;
u.forEach(function(c,i){var x=W*.05+cw*(i%cols)+cw/2,y=(two?H*.3:H*.5)+Math.floor(i/cols)*chh*1.06,ok=i===3,b=.06*Math.sin(tGlob*.04+i);
 ctx.fillStyle=p>0?(ok?'#e6f4ee':'#fbecec'):'#f3f5f8';ctx.strokeStyle=p>0?(ok?GREEN:RED):AX;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-cw*.42,y-chh*.42+b*10,cw*.84,chh*.84,10);ctx.fill();ctx.stroke();
 TB(c[0],x,y-4+b*10,INK,fs+12);T(c[1],x,y+fs+8+b*10,GREY,fs);if(p>0){ctx.globalAlpha=p;TB(c[2],x,y+2*fs+16+b*10,ok?DGREEN:DRED,fs);ctx.globalAlpha=1;}});
TB(p>.5?'Base : m · kg · s · A · K · mol · cd':'Laquelle est une unité de base ?',W*.5,H*.08,p>.5?DGREEN:INK,fs+1);
}},
  {t:"Lancer du marteau : incertitude sur la force centripète (examen)",
   s:2,
   st:"Au lancer du marteau, juste avant le lâcher, la boule décrit un cercle et le câble exerce sur elle la force centripète <b>F = m·v²/r</b>. On connaît la masse m à <b>0,5 %</b> près, la vitesse v à <b>2,5 %</b> près et le rayon r à <b>1 %</b> près (incertitudes relatives). L’incertitude relative sur F vaut environ :<br><b>A.</b> 2,75 %<br><b>B.</b> 4 %<br><b>C.</b> 4,5 %<br><b>D.</b> 6,5 %",
   sol:"<b>D.</b> Pour un produit de puissances, les incertitudes relatives s’ADDITIONNENT, chacune multipliée par la valeur absolue de son exposant : ΔF/F = Δm/m + 2·Δv/v + 1·Δr/r = 0,5 % + 5 % + 1 % = <b>6,5 %</b>. Le rayon est au dénominateur (exposant −1), mais une incertitude ne se soustrait jamais : elle ne peut qu’agrandir celle du résultat. Les pièges : <b>A</b> divise l’incertitude sur v par 2, comme pour une racine carrée, au lieu de la multiplier par 2 (0,5 + 1,25 + 1) ; <b>B</b> oublie le carré de la vitesse (0,5 + 2,5 + 1) ; <b>C</b> soustrait l’incertitude du rayon parce qu’il est au dénominateur (0,5 + 5 − 1).",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,cx=W*.27,cy=H*.54,r=Math.min(W*.2,H*.36),q=tGlob*.025;
ctx.strokeStyle='#dfe3e7';ctx.lineWidth=1.4;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();ctx.setLineDash([]);
ctx.strokeStyle='#c9a46e';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r*.22,0,7);ctx.stroke();ctx.fillStyle='#d9c3a0';ctx.beginPath();ctx.ellipse(cx,cy,13,7,q+PI/2,0,7);ctx.fill();DOT(cx,cy,5.5,'#a87a50');
var N={x:cx+r*Math.cos(q),y:cy+r*Math.sin(q)};LN(cx,cy,N.x,N.y,'#8a8f96',1.6);DOT(N.x,N.y,10,'#4a4f55');DOT(N.x-3,N.y-3,3,'#c7ccd2');
A(N.x,N.y,-Math.sin(q)*r*.45,Math.cos(q)*r*.45,BLUE,'v');A(N.x,N.y,(cx-N.x)*.45,(cy-N.y)*.45,RED,'F');TB('r',cx+(N.x-cx)*.3+12,cy+(N.y-cy)*.3+12,GREY,fs);
TB('F = m·v²/r',cx,H*.08,INK,fs+1);TB('vue de dessus',cx,H*.97,GREY,fs-1);
var bx=W*.62,bw=Math.min(W*.3,190)/8,rows=[['m',.5,GREY],['v²',5,BLUE],['r',1,VIOLET]];
rows.forEach(function(c,i){var y=H*.3+i*H*.13;TB(c[0],bx-8,y,dk(c[2]),fs,'right');ctx.fillStyle=c[2];ctx.globalAlpha=.85;ctx.fillRect(bx,y-10,(p>0?c[1]*p:i===1?2.5:c[1])*bw,12);ctx.globalAlpha=1;
 TB(i===1&&p===0?'2 × 2,5 % ?':String(c[1]).replace('.',',')+' %',bx+(p>0?c[1]*p:i===1?2.5:c[1])*bw+6,y,dk(c[2]),fs,'left');});
if(p>0){var y=H*.3+3*H*.13;LN(bx,y-22,bx+6.5*bw,y-22,INK,1);ctx.fillStyle=GREEN;ctx.fillRect(bx,y-10,6.5*bw*p,12);TB('F',bx-8,y,DGREEN,fs,'right');if(p>.6)TB('6,5 %',bx+6.5*bw*p+6,y,DGREEN,fs,'left');}
}},
  {t:"Vitesse de libération : unité de G (examen)",
   s:2,
   st:"Pour qu’une sonde quitte pour de bon un astre de masse M (en kg) et de rayon R (en m), il faut la lancer au moins à la vitesse <b>v = √(2GM/R)</b>. Sans ouvrir ton formulaire, déduis-en l’unité SI de la constante de gravitation G.<br><b>A.</b> m²·kg⁻¹·s⁻¹<br><b>B.</b> m³·kg⁻¹·s⁻²<br><b>C.</b> kg·m⁻³·s²<br><b>D.</b> m³·kg·s⁻²",
   sol:"<b>B.</b> On élève au carré : v² = 2GM/R, donc G = v²·R/(2M) ; le 2 n’a pas d’unité. [G] = (m²·s⁻²)·m/kg = <b>m³·kg⁻¹·s⁻²</b>, ce qui revient bien à N·m²/kg². Les pièges : <b>A</b> isole G sans élever v au carré (G = v·R/(2M)) ; <b>C</b> inverse le rapport (prend 2M/(v²·R)) ; <b>D</b> multiplie par M au lieu de diviser.",
   d:function(p){var fs=W<520?11:13,R=Math.min(H*.42,W*.28),cx=W*.1,cy=H*.95,t=(tGlob/60)%3;
var gr=ctx.createRadialGradient(cx+R*.25,cy-R*.45,R*.1,cx,cy,R);gr.addColorStop(0,'#cfe3f7');gr.addColorStop(.6,'#5b8fc7');gr.addColorStop(1,'#2c5e93');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
ctx.fillStyle='rgba(29,158,117,.55)';ctx.beginPath();ctx.ellipse(cx+R*.2,cy-R*.55,R*.22,R*.12,-.4,0,7);ctx.fill();
var ang=-.85,ux=Math.cos(ang),uy=Math.sin(ang),s0=R+6,s=s0+t*Math.min(W,H)*.22,sx=cx+s*ux,sy=cy+s*uy;
ctx.strokeStyle='#c7ccd2';ctx.setLineDash([4,5]);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx+s0*ux,cy+s0*uy);ctx.lineTo(cx+(s0+W)*ux,cy+(s0+W)*uy);ctx.stroke();ctx.setLineDash([]);
ctx.save();ctx.translate(sx,sy);ctx.rotate(ang+Math.PI/2);ctx.fillStyle='#eef2f6';ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(6,6);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
A(sx+12*ux,sy+12*uy,30*ux,30*uy,BLUE,'v');
TB('astre : masse M, rayon R',W*.97,18,INK,fs,'right');TB('v = √(2GM/R)',W*.97,18+fs+6,BLUE_D,fs+1,'right');
if(p>0){ctx.globalAlpha=p;tag('G = v²·R/(2M)',W*.72,H*.68,INK,fs);tag('[G] = m³·kg⁻¹·s⁻²',W*.72,H*.68+fs*2+6,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Goutte qui vibre dans la station spatiale (examen)",
   s:3,
   st:"En apesanteur, une goutte d’eau qu’on pichenette se met à vibrer : elle s’allonge, puis s’aplatit. La période T de ces vibrations ne dépend que de trois grandeurs : la masse volumique ρ du liquide (kg/m³), le rayon R de la goutte (m) et la tension superficielle σ (N/m), selon T = C·ρ<sup>α</sup>·R<sup>β</sup>·σ<sup>γ</sup>, où C est un nombre sans dimension. Par analyse dimensionnelle, T est proportionnelle à :<br><b>A.</b> √(σ/(ρ·R³))<br><b>B.</b> ρ·R³/σ<br><b>C.</b> √(ρ·R³/σ)<br><b>D.</b> √(ρ·R/σ)",
   sol:"<b>C.</b> Dimensions : [ρ] = M·L⁻³, [R] = L, [σ] = N/m = M·T⁻². Il faut T¹ = M<sup>α+γ</sup>·L<sup>−3α+β</sup>·T<sup>−2γ</sup>. Temps : −2γ = 1 ⇒ γ = −½. Masse : α + γ = 0 ⇒ α = ½. Longueur : −3α + β = 0 ⇒ β = 3/2. Donc <b>T ∝ √(ρ·R³/σ)</b>. Conséquence : une goutte de rayon double vibre 2<sup>3/2</sup> ≈ 2,8 fois plus lentement. Les pièges : <b>A</b> se trompe de signe sur tous les exposants : √(σ/(ρ·R³)) s’exprime en s⁻¹, c’est une pulsation, pas une période ; <b>B</b> oublie la racine : ρ·R³/σ s’exprime en s² ; <b>D</b> prend β = ½ et oublie le facteur 3 qui vient de la masse volumique (kg/m³) : √(ρ·R/σ) s’exprime en s/m, ce n’est pas un temps.",
   d:function(p){var fs=W<520?11:13,PI=Math.PI,t=tGlob/60,r1=Math.min(H*.13,W*.09),r2=2*r1,y=H*.55,x1=W*.2,x2=Math.min(W*.62,W-r2*1.3-8);
ctx.fillStyle='#f4f7fb';ctx.fillRect(0,0,W,H);for(var i=0;i<26;i++){DOT((i*97)%W,(i*53)%H,1,'#c9d3de');}
function drop(x,r,Tp,mov,lab){var e=mov?.13*Math.cos(2*PI*t/Tp):0,rx=r*(1+e),ry=r*(1-e);
 var gr=ctx.createRadialGradient(x-rx*.35,y-ry*.4,r*.1,x,y,r*1.1);gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,'#9fd0f0');gr.addColorStop(1,'#3d8fc9');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(24,95,165,.5)';ctx.lineWidth=1.2;ctx.stroke();LN(x,y,x+r,y,INK,1,[3,3]);TB(lab,x+r/2,y-6,INK,fs);}
drop(x1,r1,.8,true,'R');TB('période T ?',x1,y+r2*1.2+fs,BLUE_D,fs);
if(p>0){ctx.globalAlpha=p;drop(x2,r2,.8*2.828,true,'2R');TB('rayon double : période × 2,83',x2,y+r2*1.2+fs,DGREEN,fs);ctx.globalAlpha=1;}if(p>.5)tag('T ∝ √(ρ·R³/σ)',W*.5,H*.12,DGREEN,fs+1);
TB('en apesanteur',W*.97,18,GREY,fs,'right');
}},
  {t:"Vitesse d’un tsunami au large (examen)",
   s:2,
   st:"Au large, un tsunami est une onde de très grande longueur d’onde dont la vitesse ne dépend que de g et de la profondeur h de l’océan. L’analyse dimensionnelle donne la forme de la loi, et la constante sans dimension vaut ici 1. Pour une profondeur <b>h = 4,0 km</b>, la vitesse du tsunami vaut environ :<br><b>A.</b> 0,050 m/s<br><b>B.</b> 20 m/s<br><b>C.</b> 198 m/s<br><b>D.</b> 3,9·10⁴ m/s",
   sol:"<b>C.</b> On cherche v = g<sup>α</sup>·h<sup>β</sup> : (m·s⁻²)<sup>α</sup>·m<sup>β</sup> = m·s⁻¹. Secondes : −2α = −1 ⇒ α = ½ ; mètres : α + β = 1 ⇒ β = ½. Donc v = √(g·h) = √(9,81 × 4 000) ≈ <b>198 m/s</b>, environ 713 km/h : la vitesse d’un avion de ligne ! Les pièges : <b>A</b> calcule √(g/h), qui s’exprime en s⁻¹ (une fréquence, pas une vitesse) ; <b>B</b> calcule √(h/g), qui s’exprime en secondes ; <b>D</b> oublie la racine : g·h s’exprime en m²/s².",
   d:function(p){var fs=W<520?11:13,sy=H*.3,fy=H*.86,cx0=W*.72,t=tGlob/60,xw=((t*.12)%1.2-.1)*W*.75;
ctx.fillStyle='#eaf3fb';ctx.fillRect(0,0,W,sy);
ctx.fillStyle='#d8b98a';ctx.beginPath();ctx.moveTo(0,fy);ctx.lineTo(cx0,fy);ctx.bezierCurveTo(cx0+W*.08,fy,W*.84,sy+H*.12,W*.9,sy-4);ctx.lineTo(W,sy-14);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
var gr=ctx.createLinearGradient(0,sy,0,fy);gr.addColorStop(0,'#9fcbea');gr.addColorStop(1,'#2f6ea3');ctx.fillStyle=gr;
ctx.beginPath();ctx.moveTo(0,sy);for(var x=0;x<=W*.9;x+=4){var yy=sy-14*Math.exp(-Math.pow((x-xw)/(W*.1),2));ctx.lineTo(x,yy);}ctx.lineTo(W*.9,sy);ctx.bezierCurveTo(W*.84,sy+H*.12,cx0+W*.08,fy,cx0,fy);ctx.lineTo(0,fy);ctx.closePath();ctx.fill();
ctx.strokeStyle='#1f5d91';ctx.lineWidth=1.6;ctx.beginPath();for(var x=0;x<=W*.9;x+=4){var yy=sy-14*Math.exp(-Math.pow((x-xw)/(W*.1),2));x?ctx.lineTo(x,yy):ctx.moveTo(x,yy);}ctx.stroke();
LN(W*.12,sy,W*.12,fy,'#fff',1.6);LN(W*.1,sy,W*.14,sy,'#fff',1.6);LN(W*.1,fy,W*.14,fy,'#fff',1.6);TB('h = 4,0 km',W*.14+6,(sy+fy)/2,'#fff',fs+1,'left');
TB('large',W*.04,sy-44,GREY,fs,'left');TB('côte',W*.95,sy-44,GREY,fs,'right');
if(p>0){A(xw+W*.06,sy-26,W*.12*p,0,DRED,'',2.4);if(p>.6)tag('v = √(g·h) ≈ 198 m/s ≈ 713 km/h',W*.45,sy+H*.2,DRED,fs);}
}},
  {t:"Aimant freiné dans un tube de cuivre (examen)",
   s:2,
   st:"On lâche un petit aimant de masse m dans un tube de cuivre vertical. Les courants induits dans le tube le freinent : ils exercent sur lui une force opposée à sa vitesse, de norme <b>b·v</b>. L’équation du mouvement s’écrit m·dv/dt = m·g − b·v, et sa solution est v(t) = (m·g/b)·(1 − e<sup>−b·t/m</sup>). Quelle affirmation est correcte ?<br><b>A.</b> b s’exprime en kg·s⁻² et m/b en s²<br><b>B.</b> b s’exprime en kg·m²·s⁻³ et m/b en s³·m⁻²<br><b>C.</b> b s’exprime en kg·s⁻¹ et m/b en s⁻¹<br><b>D.</b> b s’exprime en kg·s⁻¹ et m/b en s",
   sol:"<b>D.</b> b·v est une force : [b] = N/(m/s) = kg·m·s⁻²·s·m⁻¹ = <b>kg·s⁻¹</b>. Alors [m/b] = kg/(kg·s⁻¹) = <b>s</b> : c’est un temps, la constante de temps τ = m/b. C’est cohérent avec l’exponentielle, dont l’argument b·t/m doit être sans dimension. Et mg/b s’exprime en m/s : c’est la vitesse limite. Les pièges : <b>A</b> traite b comme la raideur d’un ressort (force/longueur) au lieu de force/vitesse ; <b>B</b> multiplie la force par la vitesse au lieu de diviser ; <b>C</b> a la bonne unité pour b, mais se trompe en divisant : kg/(kg·s⁻¹) = s, pas s⁻¹.",
   d:function(p){var fs=W<520?11:13,jx=W*.08,jw=Math.min(W*.2,110),jt=H*.1,jb=H*.92,tau=.55,t=(tGlob/60)%3.2,vl=1,
 y=jt+30+(jb-jt-85)*Math.min(1,(vl*(t-tau*(1-Math.exp(-t/tau))))/2.6),v=vl*(1-Math.exp(-t/tau)),bx=jx+jw/2;
ctx.fillStyle='#fbf5ef';ctx.fillRect(jx,jt,jw,jb-jt);var cu=ctx.createLinearGradient(jx,0,jx+12,0);cu.addColorStop(0,'#9a4f22');cu.addColorStop(.5,'#e3a06a');cu.addColorStop(1,'#b8662f');ctx.fillStyle=cu;ctx.fillRect(jx,jt,12,jb-jt);ctx.fillRect(jx+jw-12,jt,12,jb-jt);
TB('tube de cuivre',bx,jt-8,'#9a4f22',fs);
ctx.strokeStyle='rgba(216,90,48,.55)';ctx.lineWidth=1.4;ctx.setLineDash([3,3]);[-22,22].forEach(function(o){ctx.beginPath();ctx.ellipse(bx,y+o,jw*.5,5,0,0,7);ctx.stroke();});ctx.setLineDash([]);
ctx.fillStyle='#d8453b';ctx.fillRect(bx-9,y-12,18,12);ctx.fillStyle='#3b6fd8';ctx.fillRect(bx-9,y,18,12);ctx.strokeStyle=INK;ctx.lineWidth=1.2;ctx.strokeRect(bx-9,y-12,18,24);T('N',bx,y-3,'#fff',9);T('S',bx,y+9,'#fff',9);
A(bx+16,y,0,32,RED,'mg',2.2);A(bx-16,y,0,-32*v,GREEN,v>.4?'b·v':'',2.2);
var gx=Math.max(jx+jw+40,W*.5),gw=W*.94-gx,gb=H*.82,gh=H*.55;LN(gx,gb,gx+gw,gb,AX,1.4);LN(gx,gb,gx,gb-gh-8,AX,1.4);TB('v',gx-6,gb-gh,GREY,fs,'right');TB('t',gx+gw,gb+16,GREY,fs,'right');
LN(gx,gb-gh*.8,gx+gw,gb-gh*.8,GREY,1,[4,4]);TB('mg/b',gx+gw,gb-gh*.8-6,GREY,fs,'right');
ctx.strokeStyle=BLUE;ctx.lineWidth=2.4;ctx.beginPath();for(var i=0;i<=60;i++){var tt=3.2*i/60,X=gx+gw*tt/3.2,Y=gb-gh*.8*(1-Math.exp(-tt/tau));i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();
DOT(gx+gw*t/3.2,gb-gh*.8*v,4,BLUE_D);
if(p>0){ctx.globalAlpha=p;var xt=gx+gw*tau/3.2;LN(gx,gb,xt,gb-gh*.8,ORANGE,1.4,[3,3]);LN(xt,gb,xt,gb-gh*.8,ORANGE,1,[2,3]);TB('τ = m/b',xt,gb+16,ORANGE,fs);tag('[b] = kg/s · [m/b] = s',gx+gw*.55,gb-gh*.35,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Angle entre deux cordes d’escalade (examen)",
   s:2,
   st:"Deux cordes partent d’un même piton planté dans une paroi. Leurs directions sont données par les vecteurs <b>ā = (1 ; −1 ; 0)</b> et <b>b̄ = (−1 ; 0 ; 1)</b>. Quel angle les deux cordes font-elles entre elles ?<br><b>A.</b> 60°<br><b>B.</b> 90°<br><b>C.</b> 120°<br><b>D.</b> 135°",
   sol:"<b>C.</b> cos θ = ā·b̄/(‖ā‖·‖b̄‖). Ici ā·b̄ = 1·(−1) + (−1)·0 + 0·1 = −1, et ‖ā‖ = ‖b̄‖ = √2. Donc cos θ = −1/2 et θ = <b>120°</b> (2π/3). Un produit scalaire négatif annonce toujours un angle obtus. Les pièges : <b>A</b> oublie le signe moins : cos θ = +1/2 donnerait 60° ; <b>B</b> croit les cordes perpendiculaires, alors que le produit scalaire vaut −1 et pas 0 ; <b>D</b> ne divise que par UNE des deux normes (cos θ = −1/√2).",
   d:function(p){var fs=W<520?11:13,t=tGlob/60,az=.75+.35*Math.sin(t*.45),el=.32,cx=W*.42,cy=H*.6,sc=Math.min(W*.18,H*.26);
function P(x,y,z){var ca=Math.cos(az),sa=Math.sin(az),X=x*ca-y*sa,Y=x*sa+y*ca;return {x:cx+X*sc,y:cy-(z*Math.cos(el)+Y*Math.sin(el))*sc};}
ctx.fillStyle='rgba(160,140,110,.18)';var c1=P(-.3,-1.8,-1.4),c2=P(-.3,1.6,-1.4),c3=P(-.3,1.6,1.6),c4=P(-.3,-1.8,1.6);ctx.beginPath();ctx.moveTo(c1.x,c1.y);ctx.lineTo(c2.x,c2.y);ctx.lineTo(c3.x,c3.y);ctx.lineTo(c4.x,c4.y);ctx.closePath();ctx.fill();
var O=P(0,0,0);[[1.6,0,0,'x'],[0,1.6,0,'y'],[0,0,1.6,'z']].forEach(function(e){var q=P(e[0],e[1],e[2]);LN(O.x,O.y,q.x,q.y,AX,1.2);T(e[3],q.x+7,q.y+4,GREY,fs);});
var a=[1,-1,0],b=[-1,0,1],k=1.25/Math.SQRT2,Ea=P(a[0]*k*1.5,a[1]*k*1.5,0),Eb=P(b[0]*k*1.5,0,b[2]*k*1.5);
LN(O.x,O.y,Ea.x,Ea.y,'#d85a30',3.2);LN(O.x,O.y,Eb.x,Eb.y,'#1D9E75',3.2);
var Ta=P(a[0]*k,a[1]*k,0),Tb=P(b[0]*k,0,b[2]*k);A(O.x,O.y,Ta.x-O.x,Ta.y-O.y,ORA2,'ā',2.2);A(O.x,O.y,Tb.x-O.x,Tb.y-O.y,DGREEN,'b̄',2.2);
DOT(O.x,O.y,5,INK);TB('piton',O.x+8,O.y+16,INK,fs,'left');
if(p>0){var ua=[a[0]/Math.SQRT2,a[1]/Math.SQRT2,0],ub=[b[0]/Math.SQRT2,0,b[2]/Math.SQRT2],th=2*Math.PI/3;ctx.strokeStyle=VIOLET;ctx.lineWidth=2;ctx.beginPath();
 for(var i=0;i<=30;i++){var s=th*p*i/30,w=[(ub[0]+.5*ua[0])/(Math.sqrt(3)/2),(ub[1]+.5*ua[1])/(Math.sqrt(3)/2),(ub[2]+.5*ua[2])/(Math.sqrt(3)/2)],c=Math.cos(s),sn=Math.sin(s),Q=P(.42*(c*ua[0]+sn*w[0]),.42*(c*ua[1]+sn*w[1]),.42*(c*ua[2]+sn*w[2]));i?ctx.lineTo(Q.x,Q.y):ctx.moveTo(Q.x,Q.y);}ctx.stroke();
 if(p>.6)tag('120°',O.x-sc*.2,O.y-sc*.62,VIOLET,fs+1);}
}},
  {t:"Vérin sur rail en biais : le travail, un produit scalaire (examen)",
   s:2,
   st:"La tige d’un vérin pneumatique pousse un chariot avec une force F̄ de norme <b>500 N</b>, dirigée le long de la tige. Le chariot ne peut rouler que le long d’un rail : pendant la poussée, il se déplace de <b>4,0 cm</b> dans une direction qui fait un angle de <b>30°</b> avec F̄. Que vaut le travail W = F̄ · d̄ de la force exercée par la tige sur le chariot, et quelle longueur du dessin faut-il multiplier par ‖F̄‖ pour l’obtenir ?<br><b>A.</b> 1 730 J : ‖F̄‖ × la projection de d̄ sur la direction de F̄, soit 500 × 3,46.<br><b>B.</b> 17 J : ‖F̄‖ × la projection de d̄ sur la direction de F̄, soit 500 N × 0,0346 m.<br><b>C.</b> 10 J : ‖F̄‖ × la composante de d̄ perpendiculaire à F̄, soit 500 N × 0,020 m.<br><b>D.</b> 20 J : ‖F̄‖ × ‖d̄‖, car le chariot parcourt toute sa course.",
   sol:"<b>B.</b> W = F̄ · d̄ = ‖F̄‖ · ‖d̄‖ · cos 30° = 500 × 0,040 × 0,866 = 17,3 J ≈ <b>17 J</b>. Géométriquement, c’est ‖F̄‖ multipliée par la projection (algébrique) de d̄ sur la direction de F̄ : 0,040 × cos 30° = 0,0346 m. Le résultat est un nombre, un scalaire : un travail n’a pas de direction. La réaction du rail, perpendiculaire au déplacement, ne travaille pas.<br>A : garde la course en centimètres (500 × 3,46 ≈ 1 730) ; pour obtenir des joules, il faut des newtons et des mètres. C : la composante de d̄ perpendiculaire à F̄ (4,0 × sin 30° = 2,0 cm) ne travaille pas ; ‖F̄‖ · ‖d̄‖ · sin 30° est la norme du produit vectoriel, pas le produit scalaire. D : oublie le cosinus ; seule la composante du déplacement parallèle à la force travaille.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var O={x:W*.16,y:H*.74},LF=Math.min(W*.6,H*.95),Ld=LF*.62,a=Math.PI/6,tip={x:O.x+Ld*Math.cos(a),y:O.y-Ld*Math.sin(a)};
ctx.strokeStyle='#c9cdd3';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(O.x-Ld*.12*Math.cos(a),O.y+Ld*.12*Math.sin(a));ctx.lineTo(O.x+Ld*1.25*Math.cos(a),O.y-Ld*1.25*Math.sin(a));ctx.stroke();
ctx.strokeStyle='#9aa1a9';ctx.lineWidth=1;for(var k=-.08;k<1.2;k+=.08){var X=O.x+Ld*k*Math.cos(a),Y=O.y-Ld*k*Math.sin(a);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+7,Y+4);ctx.stroke();}
TB('rail',O.x+Ld*1.2*Math.cos(a)+14,O.y-Ld*1.2*Math.sin(a),GREY,fs,'left');
var s=.5+.5*Math.sin(t*.05),C={x:O.x+Ld*s*Math.cos(a),y:O.y-Ld*s*Math.sin(a)};
ctx.save();ctx.translate(C.x,C.y);ctx.rotate(-a);ctx.fillStyle='#eef4fb';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-16,-22,32,18,4);ctx.fill();ctx.stroke();ctx.restore();
ctx.strokeStyle=GREY;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(O.x,O.y,LF*.2,-a,0);ctx.stroke();TB('30°',O.x+LF*.3*Math.cos(a/2),O.y-LF*.3*Math.sin(a/2)+4,INK,fs+1);
if(r>0){var F={x:tip.x,y:O.y};ctx.globalAlpha=r;LN(tip.x,tip.y,F.x,F.y,GREY,1.4,[4,4]);LN(O.x,O.y+6,F.x,O.y+6,GREEN,5);
 TB('projection : 4,0 × cos 30° = 3,46 cm',Math.max((O.x+F.x)/2,W*.3),O.y+28,DGREEN,fs);tag('W = 500 × 0,0346 ≈ 17 J',W*.72,H*.16,DGREEN,fs+1);ctx.globalAlpha=1;}
A(O.x,O.y,LF,0,RED,'',3.2);TB('F (tige, 500 N)',O.x+LF-4,O.y-12,DRED,fs+1,'right');
A(O.x,O.y,tip.x-O.x,tip.y-O.y,BLUE,'',3.2);TB('d (4,0 cm)',tip.x+10,tip.y+6,BLUE_D,fs+1,'left');DOT(O.x,O.y,4,INK);}}
 ]},
 {ch:"Les ondes", ex:[
  {t:"Deux enceintes sur une terrasse (examen)",
   s:3,
   st:"Lors d’une fête en plein air, deux enceintes E₁ et E₂, montées sur pieds à hauteur d’oreille, sont à <b>2,4 m</b> l’une de l’autre. Elles sont branchées sur le même amplificateur : elles émettent <b>en phase</b>, à la même fréquence. Une table Q se trouve à <b>3,2 m</b> de E₁, sur la perpendiculaire à E₁E₂ qui passe par E₁. Chaque enceinte se comporte comme une source ponctuelle qui rayonne de la même façon dans toutes les directions ; on néglige les réflexions. La puissance sonore de E₂ vaut <b>0,08 W</b>. Vitesse du son : <b>340 m/s</b> ; I₀ = 10⁻¹² W/m².<br><b>(a)</b> Quelle distance sépare E₂ de la table ?<br><b>(b)</b> Les deux enceintes fonctionnent. Quelle est la plus basse fréquence pour laquelle la table se trouve sur un minimum d’intensité ?<br><b>(c)</b> Quelle est la fréquence suivante, plus haute, qui place encore la table sur un minimum ?<br><b>(d)</b> On débranche E₁ : seule E₂ fonctionne. Quel niveau d’intensité sonore (en dB) mesure-t-on alors à la table ?",
   sol:"<b>(a)</b> Le triangle E₁E₂Q est rectangle en E₁ : d₂ = √(2,4² + 3,2²) = √16 = <b>4,0 m</b>.<br><b>(b)</b> Différence de marche à la table : Δd = 4,0 − 3,2 = 0,8 m. Sources en phase : minimum si Δd = (n + ½)·λ. La fréquence la plus basse correspond à la plus grande λ, donc à Δd = λ/2 : λ = 1,6 m et f = v/λ = 340/1,6 = <b>212,5 Hz</b>.<br><b>(c)</b> Minimum suivant : Δd = 3λ/2, donc λ = 0,533 m et f = 3 × 212,5 = <b>637,5 Hz</b>. Les fréquences qui donnent un minimum à la table sont les multiples IMPAIRS de 212,5 Hz. E₁ et E₂ n’envoient pas la même intensité à la table (puissances et distances différentes) : le minimum n’est donc pas un silence complet ; sa position, elle, ne dépend que de Δd.<br><b>(d)</b> Source ponctuelle qui rayonne partout : la puissance se répartit sur une sphère de rayon d₂. I = P/(4πd₂²) = 0,08/(4π × 16) ≈ 3,98·10⁻⁴ W/m², d’où L = 10·log(I/I₀) = 10·log(3,98·10⁸) ≈ <b>86,0 dB</b>.<br>Pièges : écrire Δd = λ pour un minimum (425 Hz) ; croire que le minimum suivant est à 2 × 212,5 = 425 Hz : à cette fréquence Δd = λ, c’est un maximum ; garder 3,2 m en (d) (87,9 dB) ; diviser par 2πd², comme pour une demi-sphère (89,0 dB).",
   num:[{"q": "(a) Distance E₂–table", "v": 4.0, "u": "m", "tol": 0.02, "p": {"5.6": "calcul"}}, {"q": "(b) Plus basse fréquence (minimum)", "v": 212.5, "u": "Hz", "tol": 0.02, "p": {"425": "concept", "106.25": "formule"}}, {"q": "(c) Fréquence suivante (minimum)", "v": 637.5, "u": "Hz", "tol": 0.02, "p": {"425": "concept", "850": "concept"}}, {"q": "(d) Niveau sonore, E₂ seule", "v": 86.0, "u": "dB", "tol": 0.02, "p": {"87.9": "concept", "89.0": "formule"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 ctx.fillStyle='#eef3e6';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(110,130,90,.13)';ctx.lineWidth=1;
 for(var gx=18;gx<W;gx+=40){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke();}
 for(var gy=18;gy<H;gy+=40){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke();}
 var s=Math.min(W*0.46/2.4,H*0.64/3.2),x1=W*0.30,yb=H*0.80,x2=x1+2.4*s,yq=yb-3.2*s,R=4.6*s;
 for(var i=0;i<6;i++){var r=(t*0.7+i*R/6)%R;ctx.globalAlpha=0.5*(1-r/R);ctx.lineWidth=1.6;
  ctx.strokeStyle=BLUE;ctx.beginPath();ctx.arc(x1,yb,r,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
  ctx.strokeStyle=VIOLET;ctx.beginPath();ctx.arc(x2,yb,r,Math.PI*1.08,Math.PI*1.92);ctx.stroke();}
 ctx.globalAlpha=1;
 LN(x1,yb,x1,yq,GREY,1.6,[6,5]);LN(x2,yb,x1,yq,GREY,1.6,[6,5]);LN(x1,yb,x2,yb,INK,1.3);
 TB('3,2 m',x1-12,(yb+yq)/2+4,INK,fs,'right');
 tag(rv>0.5?'d₂ = 4,0 m':'d₂ = ?',(x1+x2)/2+18,(yb+yq)/2-6,rv>0.5?DGREEN:DRED,fs);
 function spk(x,lab,col){ctx.fillStyle='rgba(0,0,0,.13)';ctx.beginPath();ctx.ellipse(x+3,yb+12,16,6,0,0,PI2);ctx.fill();
  var g=ctx.createLinearGradient(0,yb-4,0,yb+14);g.addColorStop(0,'#555c6b');g.addColorStop(1,'#22262e');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x-15,yb-4,30,18,4);ctx.fill();
  ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,yb-4,10,3.5,0,0,PI2);ctx.fill();TB(lab,x,yb+18+fs,INK,fs);}
 spk(x1,'E₁',BLUE);spk(x2,'E₂ · 0,08 W',VIOLET);tag('2,4 m',(x1+x2)/2,yb+18+fs,INK,fs);
 ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(x1+3,yq+4,15,13,0,0,PI2);ctx.fill();
 var gt=ctx.createRadialGradient(x1-4,yq-4,2,x1,yq,14);gt.addColorStop(0,'#e6c7a1');gt.addColorStop(1,'#a9784a');
 ctx.fillStyle=gt;ctx.beginPath();ctx.arc(x1,yq,13,0,PI2);ctx.fill();
 ctx.fillStyle='#3d6fb0';ctx.beginPath();ctx.ellipse(x1-25,yq,9,12,0,0,PI2);ctx.fill();DOT(x1-25,yq,6,'#f0d2b4');
 TB('table Q',x1+20,yq+5,INK,fs,'left');
 TB('vue de dessus · en phase · v = 340 m/s',W*0.97,H*0.07,GREY,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('Δd = 0,8 m = λ/2 → f = 212,5 Hz',W*0.70,H*0.16,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Corde de harpe et haut-parleur (examen)",
   s:2,
   st:"Une corde de harpe de <b>45 cm</b>, fixée à ses deux extrémités, transporte des ondes transversales à <b>162 m/s</b>. Tout près, un haut-parleur émet un son pur dont tu peux régler la fréquence. Pour laquelle de ces fréquences la corde entre-t-elle en résonance ?<br><b>A.</b> 90 Hz<br><b>B.</b> 270 Hz<br><b>C.</b> 540 Hz<br><b>D.</b> ≈ 378 Hz",
   sol:"<b>C.</b> Corde fixée aux deux bouts : les modes propres ont λₙ = 2L/n, donc fₙ = n·v/(2L) = n × 162/0,90 = n × 180 Hz, soit 180, 360, <b>540 Hz</b>, 720 Hz… Seule 540 Hz (= 3 × 180 Hz, mode 3) est une fréquence propre : la corde résonne. Piège <b>A</b> : 90 Hz vient de λ₁ = 4L, qui vaut pour un tuyau fermé à un bout, pas pour une corde fixée aux deux bouts. Piège <b>B</b> : 270 Hz = 3 × 90 Hz, même erreur (λₙ = 4L/n). Piège <b>D</b> : ≈ 378 Hz = 340/0,90 est un « fondamental » calculé avec la vitesse du son dans l’air ; les fréquences propres de la corde dépendent de la vitesse des ondes SUR la corde (162 m/s), et 378 Hz n’est pas un multiple de 180 Hz.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var x0=W*0.10,x1=W*0.68,y=H*0.50,L=x1-x0,amp=H*0.12;
 function bois(x){var g=ctx.createLinearGradient(x,0,x+14,0);g.addColorStop(0,'#e4c79c');g.addColorStop(1,'#a87a45');
  ctx.fillStyle=g;ctx.strokeStyle='#7a5228';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x,y-H*0.28,14,H*0.56,6);ctx.fill();ctx.stroke();}
 bois(x0-16);bois(x1+2);DOT(x0-2,y,4.5,'#5b3a1a');DOT(x1+2,y,4.5,'#5b3a1a');
 ctx.strokeStyle='rgba(186,117,23,.25)';ctx.lineWidth=1.2;ctx.setLineDash([4,4]);
 for(var sg=-1;sg<=1;sg+=2){ctx.beginPath();for(var i=0;i<=L;i+=3){var yy=y-sg*amp*Math.sin(Math.PI*i/L);i?ctx.lineTo(x0+i,yy):ctx.moveTo(x0+i,yy);}ctx.stroke();}
 ctx.setLineDash([]);
 var c=Math.cos(t*0.12);ctx.strokeStyle=ORANGE;ctx.lineWidth=2.6;ctx.beginPath();
 for(var i=0;i<=L;i+=3){var yy=y-amp*c*Math.sin(Math.PI*i/L);i?ctx.lineTo(x0+i,yy):ctx.moveTo(x0+i,yy);}ctx.stroke();
 var yc=y+H*0.34;LN(x0,yc,x1,yc,INK,1.2);LN(x0,yc-5,x0,yc+5,INK,1.2);LN(x1,yc-5,x1,yc+5,INK,1.2);
 TB('L = 45 cm',(x0+x1)/2,yc-6,INK,fs);TB('v = 162 m/s',(x0+x1)/2,y-H*0.32,GREY,fs);
 var hx=W*0.87,hy=y;var g=ctx.createLinearGradient(hx,0,hx+26,0);g.addColorStop(0,'#2a2e36');g.addColorStop(1,'#5a6170');
 ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(hx,hy-24,26,48,5);ctx.fill();
 ctx.fillStyle='#8c93a1';ctx.beginPath();ctx.ellipse(hx,hy,5,14,0,0,PI2);ctx.fill();
 for(var k=0;k<4;k++){var r=((t*0.6+k*14)%56)+6;ctx.globalAlpha=0.6*(1-r/62);ctx.strokeStyle=BLUE;ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(hx-2,hy,r,Math.PI-0.8,Math.PI+0.8);ctx.stroke();}
 ctx.globalAlpha=1;TB('f = ?',hx+13,hy+44,DRED,fs);
 if(rv>0){ctx.globalAlpha=rv;ctx.strokeStyle=GREEN;ctx.lineWidth=2.2;ctx.setLineDash([7,4]);ctx.beginPath();
  for(var i=0;i<=L;i+=3){var yy=y-amp*0.8*Math.sin(3*Math.PI*i/L)*Math.cos(t*0.25);i?ctx.lineTo(x0+i,yy):ctx.moveTo(x0+i,yy);}ctx.stroke();ctx.setLineDash([]);
  for(var m=1;m<3;m++)DOT(x0+m*L/3,y,4,DGREEN);
  tag('mode 3 : 3 × 180 Hz = 540 Hz',(x0+x1)/2,H*0.08,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Ce que mesure un Doppler vasculaire (examen)",
   s:1,
   st:"Lors d’un examen Doppler de l’artère carotide, la sonde posée sur le cou émet des ultrasons et capte ceux que renvoient les globules rouges en mouvement. Quelle grandeur l’appareil exploite-t-il pour calculer la vitesse du sang ?<br><b>A.</b> La durée entre l’émission d’une impulsion et le retour de son écho<br><b>B.</b> La perte d’intensité des ultrasons après la traversée des tissus<br><b>C.</b> La variation de la célérité des ultrasons dans le sang qui bouge<br><b>D.</b> L’écart entre la fréquence reçue et la fréquence émise",
   sol:"<b>D.</b> Un globule en mouvement renvoie l’onde avec une fréquence décalée : c’est l’effet Doppler. Le décalage Δf est proportionnel à la composante de la vitesse du sang le long du faisceau (Δf ≈ 2f·v·cos θ/c). Piège <b>A</b> : la durée aller-retour d’un écho donne la PROFONDEUR de l’obstacle (c’est le principe de l’image échographique), pas sa vitesse. Piège <b>B</b> : la perte d’intensité (atténuation) renseigne sur les tissus traversés, pas sur un mouvement. Piège <b>C</b> : la célérité des ultrasons dépend du milieu, pas du mouvement de ce qui les renvoie ; c’est la FRÉQUENCE qui change.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var ys=H*0.30,v1=H*0.58,v2=H*0.80,vm=(v1+v2)/2;
 var gs=ctx.createLinearGradient(0,ys,0,H);gs.addColorStop(0,'#fbe6da');gs.addColorStop(1,'#f3d3c2');ctx.fillStyle=gs;ctx.fillRect(0,ys,W,H-ys);
 LN(0,ys,W,ys,'#c98f73',2.2);
 var gv=ctx.createLinearGradient(0,v1,0,v2);gv.addColorStop(0,'#f6c1bb');gv.addColorStop(0.5,'#ef9f97');gv.addColorStop(1,'#f6c1bb');
 ctx.fillStyle=gv;ctx.fillRect(0,v1,W,v2-v1);LN(0,v1,W,v1,'#b5443f',2.2);LN(0,v2,W,v2,'#b5443f',2.2);
 for(var i=0;i<10;i++){var gx=W+20-((t*1.1+i*W/9)%(W+40)),gy=v1+(v2-v1)*(0.25+0.5*((i*37)%10)/10);
  ctx.fillStyle='#c93a36';ctx.beginPath();ctx.ellipse(gx,gy,9,5,0,0,PI2);ctx.fill();ctx.fillStyle='#e06a64';ctx.beginPath();ctx.ellipse(gx,gy,4,2,0,0,PI2);ctx.fill();}
 A(W*0.78,v2+H*0.08,-W*0.14,0,DRED,'',2.4);TB('sang',W*0.80,v2+H*0.08+4,DRED,fs,'left');
 var px=W*0.24,py=ys,th=0.9,hx=px+(vm-py)/Math.tan(th),hy=vm;
 function fronts(ax,ay,bx,by,gap,col,ph){var L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L;ctx.strokeStyle=col;ctx.lineWidth=2;
  for(var d=((ph%gap)+gap)%gap;d<L;d+=gap){var cx=ax+ux*d,cy=ay+uy*d;ctx.beginPath();ctx.moveTo(cx-uy*8,cy+ux*8);ctx.lineTo(cx+uy*8,cy-ux*8);ctx.stroke();}}
 var ox=Math.sin(th)*9,oy=-Math.cos(th)*9;
 fronts(px-ox,py-oy,hx-ox,hy-oy,16,BLUE,t*0.8);fronts(hx+ox,hy+oy,px+ox,py+oy,13,GREEN,t*0.8);
 ctx.save();ctx.translate(px,py);ctx.rotate(th-Math.PI/2);var gp=ctx.createLinearGradient(-14,0,14,0);gp.addColorStop(0,'#9aa3b0');gp.addColorStop(1,'#5b6472');
 ctx.fillStyle=gp;ctx.beginPath();ctx.roundRect(-14,-58,28,58,6);ctx.fill();ctx.fillStyle='#2f3440';ctx.fillRect(-14,-4,28,5);ctx.restore();
 TB('sonde',px-26,py-30,INK,fs,'right');TB('émis',px+W*0.02,py+H*0.17,BLUE_D,fs,'right');TB('renvoyé',hx+12,py+H*0.12,DGREEN,fs,'left');
 TB('peau',W*0.97,ys-6,'#a0644a',fs,'right');TB('artère',W*0.97,v1-6,'#a33',fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('mesuré : f reçue − f émise = Δf  →  v',W*0.58,H*0.12,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Doppler sur un circuit de dialyse (examen)",
   s:3,
   st:"Dans une machine de dialyse, le sang circule dans un tube. Pour surveiller sa vitesse, une sonde à ultrasons est collée contre le tube : elle émet à <b>4,0 MHz</b> et son faisceau fait un angle de <b>60°</b> avec l’axe du tube. Dans le sang, les ultrasons se propagent à <b>1570 m/s</b>. Le sang s’écoule à <b>0,35 m/s</b> et <b>se rapproche</b> de la sonde ; les globules rouges renvoient les ultrasons vers elle.<br><b>(a)</b> Quelle est la composante de la vitesse du sang le long du faisceau ?<br><b>(b)</b> De combien de hertz la fréquence reçue par la sonde diffère-t-elle de la fréquence émise ? Est-elle plus haute ou plus basse ?<br><b>(c)</b> On recolle la sonde pour que son faisceau fasse <b>30°</b> avec l’axe du tube, sans changer le débit. Quel écart de fréquence mesure-t-on alors ?",
   sol:"<b>(a)</b> Seule la composante de la vitesse le long du faisceau compte : u = v·cos 60° = 0,35 × 0,5 = <b>0,175 m/s</b>.<br><b>(b)</b> L’effet Doppler joue DEUX fois. ① Le globule reçoit l’onde comme un observateur qui s’approche : f₁ = f·(c + u)/c. ② Il la renvoie comme une source qui s’approche : f_r = f₁·c/(c − u). Donc f_r = f·(c + u)/(c − u) et Δf = f_r − f = f·2u/(c − u) = 4,0·10⁶ × 0,35/1569,8 ≈ <b>892 Hz</b> (l’approximation Δf ≈ 2f·u/c donne 891,7 Hz : même résultat). Le sang se rapproche : la fréquence reçue est plus <b>haute</b> (≈ 4,0009 MHz).<br><b>(c)</b> u′ = 0,35·cos 30° ≈ 0,303 m/s, donc Δf′ = 4,0·10⁶ × 2 × 0,303/(1570 − 0,303) ≈ <b>1545 Hz</b>. Plus le faisceau est proche de l’axe du tube, plus l’écart est grand : Δf′/Δf = cos 30°/cos 60° ≈ 1,73. À 90°, il n’y aurait plus d’écart du tout.<br>Pièges : prendre sin 60° (0,303 m/s en a) ; un seul effet Doppler (446 Hz en b, 772 Hz en c) ; oublier la projection (1784 Hz) ; croire que la fréquence baisse alors que le sang s’approche.",
   num:[{"q": "(a) Composante de v le long du faisceau", "v": 0.175, "u": "m/s", "tol": 0.02, "p": {"0.3031": "trigo", "0.35": "concept"}}, {"q": "(b) Écart de fréquence Δf", "v": 891.8, "u": "Hz", "tol": 0.02, "p": {"445.9": "concept", "1783.8": "trigo", "1544.8": "trigo"}}, {"q": "(c) Écart de fréquence à 30°", "v": 1544.8, "u": "Hz", "tol": 0.02, "p": {"891.8": "trigo", "772.3": "concept", "1783.8": "trigo"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 ctx.fillStyle='#eef1f5';ctx.fillRect(0,0,W,H);
 var xt=W*0.55,tw=Math.min(W*0.28,H*0.55),ym=H*0.62,y0=-4,y1=H+4,th=Math.PI/3,ux=-Math.sin(th),uy=-Math.cos(th);
 var gv=ctx.createLinearGradient(xt-tw/2,0,xt+tw/2,0);gv.addColorStop(0,'#f2a49c');gv.addColorStop(0.5,'#d9534f');gv.addColorStop(1,'#f2a49c');
 ctx.fillStyle=gv;ctx.fillRect(xt-tw/2,y0,tw,y1-y0);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(xt-tw/2+4,y0,5,y1-y0);
 for(var i=0;i<10;i++){var gy=y1+12-((t*1.2+i*(H+24)/10)%(H+24)),gx=xt+tw*0.36*(((i*37)%10)/5-1);
  ctx.fillStyle='#8f1d1a';ctx.beginPath();ctx.ellipse(gx,gy,4.5,8,0,0,PI2);ctx.fill();}
 LN(xt-tw/2,y0,xt-tw/2,y1,'#7c8796',4);LN(xt+tw/2,y0,xt+tw/2,y1,'#7c8796',4);
 var Lw=(tw/2)/Math.sin(th),wx=xt+ux*Lw,wy=ym+uy*Lw;
 LN(wx,wy,xt,ym,'rgba(55,138,221,.30)',9);ctx.strokeStyle=BLUE;ctx.lineWidth=2;
 for(var d=(t*0.6)%10;d<Lw;d+=10){var cx=wx-ux*d,cy=wy-uy*d;ctx.beginPath();ctx.moveTo(cx-uy*7,cy+ux*7);ctx.lineTo(cx+uy*7,cy-ux*7);ctx.stroke();}
 LN(xt,ym,xt,ym-Math.min(H*0.30,Lw*1.3),'rgba(61,61,58,.75)',1.3,[5,4]);DOT(xt,ym,3.5,INK);
 ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(xt,ym,30,-Math.PI/2,-Math.PI/2-th,true);ctx.stroke();
 tag('60°',xt-24,ym-46,INK,fs);
 ctx.save();ctx.translate(wx,wy);ctx.rotate(Math.atan2(uy,ux)-Math.PI/2);
 var gp=ctx.createLinearGradient(-13,0,13,0);gp.addColorStop(0,'#a3acb8');gp.addColorStop(1,'#5b6472');
 ctx.fillStyle=gp;ctx.beginPath();ctx.roundRect(-13,-4,26,64,6);ctx.fill();ctx.fillStyle='#2f3440';ctx.fillRect(-13,-4,26,5);
 LN(0,60,0,78,'#5b6472',3);ctx.restore();
 TB('sonde 4,0 MHz',wx-58,wy-44,INK,fs,'right');
 var xa=xt+tw/2+18;A(xa,H*0.86,0,-H*0.26,DRED,'',2.6);tag('v = 0,35 m/s',Math.min(xa+44,W-50),H*0.92,DRED,fs);
 TB('tube de dialyse',W*0.03,H*0.07,GREY,fs,'left');
 if(rv>0){ctx.globalAlpha=rv;tag('u = 0,175 m/s · Δf ≈ 892 Hz (plus haute)',W*0.62,H*0.17,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Phase d’une membrane de haut-parleur (examen)",
   s:2,
   st:"Le déplacement de la membrane d’un haut-parleur de basses est décrit par y(t) = <b>−1,5·cos(250t + π/3)</b>, avec y en mm et t en s. On veut l’écrire sous la forme y(t) = A·cos(ωt + φ), avec <b>A &gt; 0</b> et <b>φ dans [0 ; 2π[</b>. Que vaut la constante de phase φ ?<br><b>A.</b> π/3<br><b>B.</b> 4π/3<br><b>C.</b> 5π/6<br><b>D.</b> 2π/3",
   sol:"<b>B.</b> Le signe « − » devant le cosinus n’est pas une amplitude négative : c’est un décalage de π, car −cos α = cos(α + π). Donc y = 1,5·cos(250t + π/3 + π) = 1,5·cos(250t + <b>4π/3</b>), et 4π/3 est bien dans [0 ; 2π[. Contrôle en t = 0 : même position, −1,5·cos(π/3) = 1,5·cos(4π/3) = −0,75 mm, et même sens du mouvement : la vitesse 1,5 × 250·sin(π/3) = −1,5 × 250·sin(4π/3) ≈ +325 mm/s est positive (y augmente). Piège <b>A</b> : π/3 ignore le signe « − » (la membrane partirait de +0,75 mm). Piège <b>C</b> : ajouter π/2 sert à passer d’un cosinus à un sinus, pas à changer de signe. Piège <b>D</b> : −cos α = cos(π − α) est juste, mais cos(π − 250t − π/3) = cos(2π/3 − 250t) contient −ωt ; comme le cosinus est pair, c’est cos(250t − 2π/3) = cos(250t + 4π/3) : la phase n’est pas 2π/3. Avec 2π/3, la position en t = 0 serait aussi −0,75 mm, mais la membrane partirait dans l’autre sens (vitesse ≈ −325 mm/s).",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var sx=W*0.13,sy=H*0.38,y0=-1.5*Math.cos(t*0.05+Math.PI/3),dx=y0*7;
 var g=ctx.createLinearGradient(sx-40,0,sx,0);g.addColorStop(0,'#2a2e36');g.addColorStop(1,'#596171');
 ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(sx-44,sy-H*0.22,30,H*0.44,5);ctx.fill();
 ctx.fillStyle='#c9ced6';ctx.strokeStyle='#5b6472';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx-14,sy-H*0.08);ctx.lineTo(sx+dx+6,sy-H*0.18);ctx.lineTo(sx+dx+6,sy+H*0.18);ctx.lineTo(sx-14,sy+H*0.08);ctx.closePath();ctx.fill();ctx.stroke();
 LN(sx+dx+6,sy-H*0.18,sx+dx+6,sy+H*0.18,ORA2,4);TB('membrane',sx-14,sy+H*0.28,INK,fs);
 var gx0=W*0.36,gx1=W*0.96,gy=H*0.40,ga=H*0.22,Tp=(gx1-gx0)/2.2;
 LN(gx0,gy,gx1,gy,AX,1.3);LN(gx0,gy-ga-14,gx0,gy+ga+10,AX,1.3);TB('t',gx1-4,gy+fs+4,GREY,fs);TB('y (mm)',gx0+6,gy-ga-4,GREY,fs,'left');
 LN(gx0-4,gy-ga,gx0+4,gy-ga,GREY,1.2);LN(gx0-4,gy+ga,gx0+4,gy+ga,GREY,1.2);TB('1,5',gx0-7,gy-ga+4,GREY,fs-1,'right');TB('−1,5',gx0-7,gy+ga+4,GREY,fs-1,'right');
 ctx.strokeStyle=BLUE;ctx.lineWidth=2.4;ctx.beginPath();
 for(var i=0;i<=gx1-gx0;i+=2){var yy=gy+ga*Math.cos(2*Math.PI*i/Tp+Math.PI/3);i?ctx.lineTo(gx0+i,yy):ctx.moveTo(gx0+i,yy);}ctx.stroke();
 var u=(t*0.6)%(gx1-gx0);DOT(gx0+u,gy+ga*Math.cos(2*Math.PI*u/Tp+Math.PI/3),5,ORA2);
 DOT(gx0,gy+ga*0.5,5.5,RED);TB('y(0) = −0,75 mm',gx0+10,gy+ga*0.5+fs+8,DRED,fs,'left');
 TB('y(t) = −1,5·cos(250t + π/3)',W*0.97,H*0.95,INK,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;var cx=W*0.13,cy=H*0.80,r=Math.min(H*0.13,W*0.09);
  ctx.strokeStyle=AX;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(cx,cy,r,0,PI2);ctx.stroke();LN(cx-r-6,cy,cx+r+6,cy,AX,1);
  var ph=4*Math.PI/3;A(cx,cy,r*Math.cos(ph),-r*Math.sin(ph),GREEN,'',2.4);
  ctx.strokeStyle=DGREEN;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(cx,cy,r*0.35,0,-ph,true);ctx.stroke();
  tag('φ = 4π/3',cx+r+8+30,cy-r*0.6,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Cuve à ondes : une pointe en retard (examen)",
   s:4,
   st:"Dans une cuve à ondes, deux pointes S₁ et S₂, distantes de <b>7,5 cm</b>, frappent la surface de l’eau <b>20 fois par seconde</b>, avec la même amplitude de <b>2,0 mm</b>. Un réglage imparfait fait que S₂ frappe toujours <b>1/120 s après</b> S₁. Quand une seule pointe fonctionne, deux crêtes successives sont séparées de <b>1,5 cm</b>. On néglige l’amortissement : chaque onde garde son amplitude de 2,0 mm.<br><b>(a)</b> Quelle est la célérité des ondes (en m/s) ?<br><b>(b)</b> Quel déphasage (en rad) ce retard crée-t-il entre les deux sources ?<br><b>(c)</b> Quelle est l’amplitude au milieu O du segment S₁S₂ ?<br><b>(d)</b> Sur le segment S₁S₂, à quelle distance de O (en mm) se trouve le point d’amplitude maximale le plus proche ? De quel côté ?<br><b>(e)</b> Un petit bouchon R flotte à 4,2 cm de S₁ et à 6,3 cm de S₂. Avec quelle amplitude oscille-t-il ?",
   sol:"<b>(a)</b> f = 20 Hz et λ = 1,5 cm : c = λ·f = 1,5 × 20 = 30 cm/s = <b>0,30 m/s</b>.<br><b>(b)</b> Un retard τ représente la fraction τ/T d’une oscillation, donc un déphasage Δφ₀ = 2πf·τ = 2π × 20/120 = <b>π/3 ≈ 1,05 rad</b>. S₂ est en retard : y₁ = 2,0·cos(40πt) et y₂ = 2,0·cos(40πt − π/3) (y en mm).<br><b>(c)</b> En un point à d₁ de S₁ et d₂ de S₂, les phases des deux ondes sont 40πt − k·d₁ et 40πt − π/3 − k·d₂, avec k = 2π/λ. Écart : Δφ = k(d₂ − d₁) + π/3. En O, d₁ = d₂ : il ne reste que Δφ = π/3, et A_O = 2 × 2,0 × cos(π/6) ≈ <b>3,46 mm</b>. Le milieu n’est PAS un ventre, parce que les sources ne vibrent pas en phase.<br><b>(d)</b> En un point du segment à x de S₁ : d₁ = x et d₂ = 7,5 − x, donc Δφ = k(7,5 − 2x) + π/3. Maximum si Δφ = 0 (à 2π près). Près de O, on pose x = 3,75 + s : −2ks + π/3 = 0, donc s = π/(6k) = λ/12 = 0,125 cm = <b>1,25 mm</b>, du côté de <b>S₂</b>. Le ventre glisse vers la source en retard : l’onde de S₂, partie plus tard, y a moins de chemin à faire.<br><b>(e)</b> Δφ = 2π × (6,3 − 4,2)/1,5 + π/3 = 2,8π + 0,333π ≈ 3,133π (1,133π à 2π près). A_R = 4,0 × |cos(Δφ/2)| = 4,0 × |cos(1,567π)| ≈ 4,0 × 0,208 ≈ <b>0,83 mm</b> : le bouchon bouge à peine.<br>Pièges : calculer f·τ sans le 2π (0,17 rad) ; croire que le milieu est toujours un ventre (4,0 mm en c) ; utiliser cos(π/3) au lieu de cos(π/6) (2,0 mm) ; oublier le 2 de « 7,5 − 2x » (2,5 mm en d) ; oublier le π/3 (1,24 mm en e) ; le soustraire au lieu de l’ajouter (2,97 mm en e).",
   num:[{"q": "(a) Célérité", "v": 0.3, "u": "m/s", "tol": 0.02, "p": {"0.00075": "formule", "1.885": "concept"}}, {"q": "(b) Déphasage entre les sources", "v": 1.0472, "u": "rad", "tol": 0.02, "p": {"0.1667": "formule", "0.05236": "formule", "60": "unites"}}, {"q": "(c) Amplitude en O", "v": 3.464, "u": "mm", "tol": 0.02, "p": {"4": "concept", "2": "trigo"}}, {"q": "(d) Distance O–ventre le plus proche", "v": 1.25, "u": "mm", "tol": 0.02, "p": {"2.5": "calcul", "3.75": "concept"}}, {"q": "(e) Amplitude du bouchon R", "v": 0.8316, "u": "mm", "tol": 0.02, "p": {"1.236": "concept", "2.973": "signe"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var D=7.5,d1=4.2,d2=6.3,xr=(d1*d1-d2*d2+D*D)/(2*D),yr=Math.sqrt(d1*d1-xr*xr);
 var s=Math.min(H*0.78/D,W*0.55/yr),ox=W*0.22,oy=H*0.5-D*s/2,S1={x:ox,y:oy},S2={x:ox,y:oy+D*s},Rp={x:ox+yr*s,y:oy+xr*s},O={x:ox,y:oy+D*s/2};
 var gt=ctx.createLinearGradient(0,0,W,0);gt.addColorStop(0,'#dcecf8');gt.addColorStop(1,'#bcd9f0');
 ctx.fillStyle=gt;ctx.beginPath();ctx.roundRect(W*0.03,H*0.03,W*0.94,H*0.94,12);ctx.fill();ctx.strokeStyle='#7fa6c6';ctx.lineWidth=2;ctx.stroke();
 ctx.save();ctx.beginPath();ctx.roundRect(W*0.03,H*0.03,W*0.94,H*0.94,12);ctx.clip();
 var lam=1.5*s,mv=(t*0.5)%lam;
 for(var n=0;n<18;n++){var r1=mv+n*lam,r2=mv-lam/6+n*lam;
  if(r1>2){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(S1.x,S1.y,r1,-Math.PI/2,Math.PI/2);ctx.stroke();}
  if(r2>2){ctx.strokeStyle='rgba(24,95,165,.30)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(S2.x,S2.y,r2,-Math.PI/2,Math.PI/2);ctx.stroke();}}
 ctx.restore();
 LN(S1.x,S1.y,Rp.x,Rp.y,BLUE_D,1.6,[5,4]);LN(S2.x,S2.y,Rp.x,Rp.y,VIOLET,1.6,[5,4]);LN(S1.x,S1.y,S2.x,S2.y,INK,1.4);
 tag('4,2 cm',(S1.x+Rp.x)/2+8,(S1.y+Rp.y)/2-12,BLUE_D,fs);tag('6,3 cm',(S2.x+Rp.x)/2+10,(S2.y+Rp.y)/2+12,VIO_D,fs);
 ctx.save();ctx.translate(ox-10,(S1.y+O.y)/2);ctx.rotate(-Math.PI/2);TB('S₁S₂ = 7,5 cm',0,0,INK,fs,'center');ctx.restore();
 DOT(S1.x,S1.y,6.5,INK);DOT(S2.x,S2.y,6.5,INK);TB('S₁',ox-12,S1.y+5,INK,fs,'right');TB('S₂',ox-12,S2.y+5,INK,fs,'right');
 TB('S₂ frappe 1/120 s après S₁',ox+12,S2.y+fs+6,INK,fs,'left');
 var gb=ctx.createRadialGradient(Rp.x-2,Rp.y-2,1,Rp.x,Rp.y,7);gb.addColorStop(0,'#ffb3a8');gb.addColorStop(1,RED);ctx.fillStyle=gb;ctx.beginPath();ctx.arc(Rp.x,Rp.y,6.5,0,7);ctx.fill();
 TB('R',Rp.x+11,Rp.y-7,DRED,fs+1,'left');DOT(O.x,O.y,4.5,ORANGE);TB('O',ox-12,O.y+5,ORANGE,fs,'right');
 TB('20 frappes par seconde',W*0.95,H*0.11,INK,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;var vy=O.y+0.125*s;DOT(ox+14,vy,5,GREEN);A(ox+14,O.y-12,0,vy-O.y+8,GREEN,'',1.6);
  tag('ventre : 1,25 mm sous O, vers S₂',ox+14+W*0.16,vy+18,DGREEN,fs);tag('A_R ≈ 0,83 mm',Math.min(Rp.x+64,W*0.86),Rp.y+16,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Fenêtre face à un chantier (examen)",
   s:3,
   st:"Un cabinet de kinésithérapie donne sur un chantier. Juste devant la fenêtre, un sonomètre affiche <b>95 dB</b>. Dans le cabinet, fenêtre fermée, un capteur mesure une pression acoustique efficace de <b>3,0·10⁻³ Pa</b>. On donne <b>Z = 410 Pa·s/m</b> (impédance acoustique de l’air), I = p²/Z avec p efficace, et I₀ = 10⁻¹² W/m². De combien de décibels la fenêtre atténue-t-elle le bruit ?<br><b>A.</b> ≈ 52 dB<br><b>B.</b> ≈ 43 dB<br><b>C.</b> ≈ 26 dB<br><b>D.</b> ≈ 8 dB",
   sol:"<b>A.</b> Intensité dans le cabinet : I = p²/Z = (3,0·10⁻³)²/410 = 9,0·10⁻⁶/410 ≈ 2,2·10⁻⁸ W/m². Niveau : L = 10·log(I/I₀) = 10·log(2,2·10⁴) ≈ 43,4 dB. Atténuation : 95 − 43,4 ≈ <b>52 dB</b>. Piège <b>B</b> : 43 dB est le niveau DANS le cabinet, pas l’atténuation. Piège <b>C</b> : oublier d’élever p au carré (I = p/Z) donne 68,6 dB, d’où 26 dB. Piège <b>D</b> : 20·log(I/I₀) donne 86,8 dB, d’où 8 dB ; le « 20·log » ne s’emploie qu’avec un rapport de PRESSIONS (20·log(3,0·10⁻³/2·10⁻⁵) ≈ 43,5 dB, cohérent avec le calcul par l’intensité).",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var gy=H*0.84,wx=W*0.50;
 var sky=ctx.createLinearGradient(0,0,0,gy);sky.addColorStop(0,'#e3eef8');sky.addColorStop(1,'#f6f2e8');ctx.fillStyle=sky;ctx.fillRect(0,0,wx,gy);
 ctx.fillStyle='#fbf8f3';ctx.fillRect(wx,0,W-wx,gy);floor(0,W,gy);
 ctx.fillStyle='#e8b33a';ctx.strokeStyle='#8a6414';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(W*0.05,gy-H*0.20,W*0.16,H*0.12,4);ctx.fill();ctx.stroke();
 DOT(W*0.08,gy-H*0.06,H*0.05,'#444');DOT(W*0.18,gy-H*0.06,H*0.05,'#444');
 ctx.strokeStyle='#d19a1e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(W*0.17,gy-H*0.19);ctx.lineTo(W*0.25,gy-H*0.42);ctx.lineTo(W*0.31,gy-H*0.24);ctx.stroke();
 for(var k=0;k<5;k++){var r=((t*0.8+k*W*0.05)%(W*0.25))+8;ctx.globalAlpha=0.6*(1-r/(W*0.26));ctx.strokeStyle=ORA2;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(W*0.24,gy-H*0.30,r,-0.7,0.7);ctx.stroke();}
 ctx.globalAlpha=1;
 var gw=ctx.createLinearGradient(wx-10,0,wx+10,0);gw.addColorStop(0,'#c9c3b8');gw.addColorStop(1,'#a69f93');ctx.fillStyle=gw;
 ctx.fillRect(wx-9,0,18,H*0.22);ctx.fillRect(wx-9,H*0.62,18,gy-H*0.62);
 ctx.fillStyle='rgba(160,205,240,.55)';ctx.fillRect(wx-7,H*0.22,14,H*0.40);LN(wx-3,H*0.22,wx-3,H*0.62,'#6fa3cf',1.5);LN(wx+3,H*0.22,wx+3,H*0.62,'#6fa3cf',1.5);
 for(var k=0;k<3;k++){var r=((t*0.5+k*14)%42)+6;ctx.globalAlpha=0.25*(1-r/48);ctx.strokeStyle=ORA2;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(wx+8,H*0.42,r,-0.6,0.6);ctx.stroke();}
 ctx.globalAlpha=1;
 var bw=Math.max(48,W*0.07);ctx.fillStyle='#2f3440';ctx.beginPath();ctx.roundRect(wx-14-bw,H*0.30,bw,H*0.10,4);ctx.fill();TB('95 dB',wx-14-bw/2,H*0.30+H*0.05+fs*0.4,'#7CFC9A',fs);
 LN(W*0.76,gy,W*0.76,H*0.52,INK,2);ctx.fillStyle='#2f3440';ctx.beginPath();ctx.roundRect(W*0.72,H*0.40,W*0.08,H*0.12,4);ctx.fill();DOT(W*0.76,H*0.46,5,'#9fd0ff');
 TB('capteur',W*0.76,H*0.36,INK,fs);
 pers(W*0.90,gy,H*0.34,BLUE,-1,'',null);
 TB('dehors',W*0.04,H*0.08,GREY,fs,'left');TB('cabinet',W*0.97,H*0.08,GREY,fs,'right');
 tag('p_eff = 3,0·10⁻³ Pa',W*0.76,H*0.22,INK,fs);
 if(rv>0){ctx.globalAlpha=rv;tag('dedans ≈ 43 dB → atténuation ≈ 52 dB',W*0.5,H*0.92,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Deux flotteurs déphasés dans un aquarium (examen)",
   s:4,
   st:"Dans un aquarium de démonstration, deux petits flotteurs F₁ et F₂, distants de <b>4,5 cm</b>, sont agités verticalement par deux vibreurs indépendants, à la même fréquence <b>8,0 Hz</b> et avec la même amplitude <b>7,0 mm</b>. Les ondes de surface partent dans toutes les directions à <b>16 cm/s</b>, sans s’amortir. On écrit chaque onde y = A·sin(ωt − k·r + φ), où r est la distance au flotteur. À t = 0 : F₁ est <b>3,5 mm sous</b> sa position d’équilibre et <b>descend</b> ; F₂ est <b>au plus haut</b> de sa course. Les vibreurs tournent depuis longtemps.<br><b>(a)</b> Quelle est la longueur d’onde ?<br><b>(b)</b> Donne φ₁ et φ₂ (en rad, dans [0 ; 2π[).<br><b>(c)</b> À quel instant (en ms) F₁ atteint-il pour la première fois le bas de sa course ?<br><b>(d)</b> Sur la droite F₁F₂, tous les points situés au-delà de F₂ (du côté opposé à F₁) oscillent avec la même amplitude. Laquelle ?<br><b>(e)</b> Et les points situés au-delà de F₁ ?",
   sol:"<b>(a)</b> λ = c/f = 16/8,0 = <b>2,0 cm</b> (k = 2π/λ = π rad/cm et ω = 2πf = 16π rad/s).<br><b>(b)</b> En r = 0 et t = 0 : y = A·sin φ et la vitesse vaut Aω·cos φ. Flotteur 1 : sin φ₁ = −3,5/7,0 = −1/2, ce qui donne deux angles dans [0 ; 2π[ : 7π/6 et 11π/6. F₁ descend, donc cos φ₁ &lt; 0 : <b>φ₁ = 7π/6 ≈ 3,67 rad</b>. Flotteur 2 : sin φ₂ = 1, une seule solution : <b>φ₂ = π/2 ≈ 1,57 rad</b>.<br><b>(c)</b> F₁ est au plus bas quand sa phase 16πt + 7π/6 vaut 3π/2 : 16πt = π/3, donc t = 1/48 s ≈ <b>20,8 ms</b>, un sixième de période (il était déjà à mi-chemin du bas).<br><b>(d)</b> Au-delà de F₂, r₁ = r₂ + 4,5 cm partout : l’écart de phase entre les deux ondes est le même en tout point. Δφ = (−k·r₁ + φ₁) − (−k·r₂ + φ₂) = −4,5π + 2π/3 ≈ −3,833π, soit π/6 à 2π près. Amplitude : 2 × 7,0 × |cos(π/12)| ≈ <b>13,5 mm</b> : presque un ventre sur toute la demi-droite.<br><b>(e)</b> Au-delà de F₁, r₂ = r₁ + 4,5 cm : Δφ = +4,5π + 2π/3 ≈ 5,167π, soit 7π/6 à 2π près. Amplitude : 14,0 × |cos(7π/12)| ≈ <b>3,6 mm</b> : de ce côté, les deux ondes se contrarient.<br>Pièges : prendre φ₁ = 11π/6 sans regarder le sens du mouvement (104 ms en c) ; prendre un quart de période (31,3 ms) ; oublier le décalage des sources (9,9 mm des deux côtés) ; inverser φ₁ − φ₂ (on échange les réponses de d et e) ; additionner les amplitudes (14 mm).",
   num:[{"q": "(a) Longueur d’onde", "v": 2.0, "u": "cm", "tol": 0.02, "p": {"0.5": "formule", "128": "formule"}}, {"q": "(b) φ₁", "v": 3.6652, "u": "rad", "tol": 0.02, "p": {"5.7596": "signe", "0.5236": "signe"}}, {"q": "(b) φ₂", "v": 1.5708, "u": "rad", "tol": 0.02, "p": {}}, {"q": "(c) Premier passage de F₁ au plus bas", "v": 20.83, "u": "ms", "tol": 0.02, "p": {"104.2": "signe", "31.25": "concept"}}, {"q": "(d) Amplitude au-delà de F₂", "v": 13.52, "u": "mm", "tol": 0.02, "p": {"3.62": "signe", "9.9": "concept", "14": "concept"}}, {"q": "(e) Amplitude au-delà de F₁", "v": 3.623, "u": "mm", "tol": 0.02, "p": {"13.52": "signe", "9.9": "concept"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var Dd=4.5,s=W*0.24/Dd,yl=H*0.56,F1={x:W*0.38,y:yl},F2={x:W*0.38+Dd*s,y:yl};
 var gw=ctx.createRadialGradient(W*0.5,H*0.5,10,W*0.5,H*0.5,W*0.7);gw.addColorStop(0,'#d7ebf7');gw.addColorStop(1,'#a9cbe4');
 ctx.fillStyle=gw;ctx.fillRect(0,0,W,H);
 var lam=2.0*s,mv=(t*0.45)%lam;
 for(var n=0;n<22;n++){var r1=mv+lam*(7/12)+n*lam-lam,r2=mv+lam/4+n*lam-lam;
  if(r1>3){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(F1.x,F1.y,r1,0,PI2);ctx.stroke();}
  if(r2>3){ctx.strokeStyle='rgba(15,110,86,.28)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(F2.x,F2.y,r2,0,PI2);ctx.stroke();}}
 LN(0,yl,W,yl,INK,1.2,[3,5]);LN(F1.x,yl,F2.x,yl,INK,1.8);
 LN(F2.x+10,yl,W,yl,rv>0?GREEN:'rgba(15,110,86,.55)',rv>0?4:3);LN(0,yl,F1.x-10,yl,rv>0?ORA2:'rgba(216,90,48,.55)',rv>0?4:3);
 tag('4,5 cm',(F1.x+F2.x)/2,yl+fs+6,INK,fs);
 TB('au-delà de F₂',(F2.x+W)/2,yl-14,DGREEN,fs);TB('au-delà de F₁',F1.x/2,yl-14,ORA2,fs);
 function flot(P,lab){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(P.x+2,P.y+3,9,6,0,0,PI2);ctx.fill();
  var g=ctx.createRadialGradient(P.x-3,P.y-3,1,P.x,P.y,9);g.addColorStop(0,'#ffd9a8');g.addColorStop(1,'#e2701c');ctx.fillStyle=g;ctx.beginPath();ctx.arc(P.x,P.y,8,0,PI2);ctx.fill();
  TB(lab,P.x,P.y-14,INK,fs);}
 flot(F1,'F₁');flot(F2,'F₂');
 TB('à t = 0 : F₁ 3,5 mm sous l’équilibre, descend',W*0.97,H*0.08,INK,fs,'right');TB('F₂ au plus haut (+7,0 mm)',W*0.97,H*0.08+fs+6,INK,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('≈ 13,5 mm',(F2.x+W)/2,yl+fs+26,DGREEN,fs);tag('≈ 3,6 mm',F1.x/2,yl+fs+26,ORA2,fs);
  tag('F₁ au plus bas pour la 1re fois à t ≈ 20,8 ms',W*0.5,H*0.92,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Deux émetteurs d’ultrasons (examen)",
   s:2,
   st:"Deux émetteurs d’ultrasons E₁ et E₂, branchés sur le même générateur, vibrent <b>en phase</b> à <b>34 kHz</b>. Un petit micro est posé à <b>40,0 cm</b> de E₁ et à <b>41,5 cm</b> de E₂. Célérité des ultrasons : 340 m/s ; les deux ondes arrivent au micro avec la même amplitude. Que capte le micro ?<br><b>A.</b> Un signal maximal : la différence de marche vaut un nombre entier de longueurs d’onde<br><b>B.</b> Un signal quasi nul : la différence de marche vaut un nombre impair de demi-longueurs d’onde<br><b>C.</b> Un signal maximal : le micro est presque à égale distance des deux émetteurs<br><b>D.</b> Un signal intermédiaire : la différence de marche n’est pas un multiple de la longueur d’onde",
   sol:"<b>B.</b> λ = v/f = 340/34 000 = 0,010 m = 1,0 cm. Différence de marche : Δd = 41,5 − 40,0 = 1,5 cm = 1,5·λ = 3 × (λ/2), un nombre IMPAIR de demi-longueurs d’onde. Les sources sont en phase, donc les ondes arrivent en opposition de phase : interférence destructive, signal quasi nul. Piège <b>A</b> : avec λ = v/(2f) = 0,5 cm, on trouve Δd = 3λ, d’où « maximal » ; mais λ = v/f. Piège <b>C</b> : en oubliant les kilohertz (34 Hz), λ = 10 m et Δd paraît négligeable ; c’est Δd comparé à λ qui compte. Piège <b>D</b> : un Δd qui n’est pas un multiple de λ peut très bien donner un minimum : c’est le cas des multiples impairs de λ/2.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 ctx.fillStyle='#f4f1ea';ctx.fillRect(0,0,W,H);
 var ex=Math.max(W*0.14,66),E1={x:ex,y:H*0.30},E2={x:ex,y:H*0.70},Mi={x:W*0.70,y:H*0.46};
 for(var k=0;k<7;k++){var r=((t*0.9+k*W*0.09)%(W*0.62))+6;ctx.globalAlpha=0.55*(1-r/(W*0.64));ctx.lineWidth=1.5;
  ctx.strokeStyle=BLUE;ctx.beginPath();ctx.arc(E1.x,E1.y,r,-1.1,1.1);ctx.stroke();ctx.strokeStyle=VIOLET;ctx.beginPath();ctx.arc(E2.x,E2.y,r,-1.1,1.1);ctx.stroke();}
 ctx.globalAlpha=1;
 function em(P,lab){var g=ctx.createLinearGradient(0,P.y-14,0,P.y+14);g.addColorStop(0,'#cfd5dd');g.addColorStop(0.5,'#8d96a3');g.addColorStop(1,'#cfd5dd');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(P.x-26,P.y-14,26,28,5);ctx.fill();ctx.fillStyle='#3d434d';ctx.fillRect(P.x-2,P.y-12,4,24);TB(lab,P.x-13,P.y-20,INK,fs);}
 em(E1,'E₁');em(E2,'E₂');LN(E1.x-26,E1.y,E1.x-46,E1.y+(E2.y-E1.y)/2,GREY,1.4);LN(E2.x-26,E2.y,E2.x-46,E1.y+(E2.y-E1.y)/2,GREY,1.4);
 TB('générateur 34 kHz',E2.x-40,E2.y+fs+20,GREY,fs,'left');
 LN(E1.x+4,E1.y,Mi.x,Mi.y,BLUE_D,1.5,[5,4]);LN(E2.x+4,E2.y,Mi.x,Mi.y,VIO_D,1.5,[5,4]);
 tag('40,0 cm',(E1.x+Mi.x)/2,(E1.y+Mi.y)/2-12,BLUE_D,fs);tag('41,5 cm',(E2.x+Mi.x)/2,(E2.y+Mi.y)/2+14,VIO_D,fs);
 ctx.fillStyle='#2f3440';ctx.beginPath();ctx.roundRect(Mi.x,Mi.y-7,30,14,7);ctx.fill();DOT(Mi.x+2,Mi.y,6,'#7d8591');
 var bx=W*0.80,by=H*0.62,bw=W*0.17,bh=H*0.22;ctx.fillStyle='#1d2a24';ctx.beginPath();ctx.roundRect(bx,by,bw,bh,6);ctx.fill();LN(Mi.x+30,Mi.y,bx+bw/2,by,'#555',1.5);
 var am=rv>0.5?0.04:0.75;ctx.strokeStyle='#7CFC9A';ctx.lineWidth=1.6;ctx.beginPath();
 for(var i=0;i<=bw-8;i+=2){var yy=by+bh/2-am*bh*0.38*Math.sin(i*0.35+t*0.25);i?ctx.lineTo(bx+4+i,yy):ctx.moveTo(bx+4+i,yy);}ctx.stroke();
 if(rv<=0.5)TB('?',bx+bw-10,by+fs+2,'#7CFC9A',fs,'right');TB('micro',Mi.x+15,Mi.y-14,INK,fs);
 if(rv>0){ctx.globalAlpha=rv;tag('λ = 1,0 cm · Δd = 1,5 cm = 3 × λ/2 → signal quasi nul',W*0.5,H*0.08,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Enceinte branchée à l’envers (examen)",
   s:3,
   st:"En installant un home cinéma, quelqu’un a inversé les deux fils d’une enceinte : H₁ et H₂, distantes de <b>1,20 m</b>, émettent un son pur de <b>850 Hz</b> en <b>opposition de phase</b>. Vitesse du son : 340 m/s. On admet qu’aux points étudiés, chaque enceinte seule produit une onde de pression d’amplitude <b>0,30 Pa</b>. L’auditeur L est assis à <b>2,00 m</b> de H₁ et à <b>2,25 m</b> de H₂.<br><b>(a)</b> Quelle est l’amplitude de la pression acoustique au milieu M du segment H₁H₂ ?<br><b>(b)</b> Quelle est cette amplitude à la place de l’auditeur L ?<br><b>(c)</b> On remet les fils dans le bon sens : les enceintes émettent maintenant en phase. Quelle amplitude L reçoit-il alors ?",
   sol:"<b>(a)</b> En M, les deux trajets sont égaux (Δd = 0) : il ne reste que l’opposition des sources, Δφ = π, et les deux ondes s’annulent : <b>0 Pa</b>. Le milieu, qui serait un ventre avec des enceintes bien branchées, devient un nœud : on entend un « trou » de son au centre.<br><b>(b)</b> λ = 340/850 = 0,40 m et Δd = 2,25 − 2,00 = 0,25 m. Le décalage entre les deux ondes en L vient du trajet ET des sources : Δφ = 2π·Δd/λ + π = 2π × 0,625 + π = 2,25π. Amplitude : 2 × 0,30 × |cos(Δφ/2)| = 0,60 × |cos(1,125π)| = 0,60 × 0,924 ≈ <b>0,55 Pa</b>.<br><b>(c)</b> Sources en phase : il ne reste que le décalage dû au trajet, Δφ = 1,25π. Amplitude : 0,60 × |cos(0,625π)| = 0,60 × 0,383 ≈ <b>0,23 Pa</b>. À cette place, le son était donc plus fort AVEC l’erreur de branchement : l’effet dépend de l’endroit où l’on est assis.<br>Pièges : oublier le π des sources (0,23 Pa en b, et un ventre en M) ; le garder après le rebranchement (0,55 Pa en c) ; additionner les amplitudes (0,60 Pa).",
   num:[{"q": "(a) Amplitude en M (fils inversés)", "v": 0, "u": "Pa", "tol": 0.02, "p": {"0.6": "concept"}}, {"q": "(b) Amplitude en L (fils inversés)", "v": 0.554, "u": "Pa", "tol": 0.02, "p": {"0.23": "concept", "0.6": "concept"}}, {"q": "(c) Amplitude en L (rebranchée)", "v": 0.2296, "u": "Pa", "tol": 0.02, "p": {"0.554": "concept", "0.6": "concept"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 ctx.fillStyle='#f3ece2';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(150,110,70,.10)';ctx.lineWidth=1;
 for(var gy=10;gy<H;gy+=22){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke();}
 var Dm=1.2,d1=2.00,d2=2.25,xa=(d1*d1-d2*d2+Dm*Dm)/(2*Dm),ya=Math.sqrt(d1*d1-xa*xa);
 var s=Math.min(H*0.62/Dm,W*0.62/ya),wx=W*0.10,H1={x:wx+14,y:H*0.5-Dm*s/2},H2={x:wx+14,y:H*0.5+Dm*s/2},M={x:wx+14,y:H*0.5},L={x:wx+14+ya*s,y:H*0.5-Dm*s/2+xa*s};
 ctx.fillStyle='#d9d2c6';ctx.fillRect(0,0,wx,H);LN(wx,0,wx,H,'#8a7f70',3);
 ctx.fillStyle='#22262e';ctx.fillRect(wx+2,M.y-H*0.12,7,H*0.24);
 for(var k=0;k<5;k++){var r=((t*0.8+k*26)%130)+8;ctx.globalAlpha=0.45*(1-r/138);ctx.lineWidth=1.5;
  ctx.strokeStyle=BLUE;ctx.beginPath();ctx.arc(H1.x,H1.y,r,-1.2,1.2);ctx.stroke();ctx.strokeStyle=RED;ctx.beginPath();ctx.arc(H2.x,H2.y,r,-1.2,1.2);ctx.stroke();}
 ctx.globalAlpha=1;
 function hp(P,lab,col){var g=ctx.createLinearGradient(P.x-14,0,P.x+4,0);g.addColorStop(0,'#1f232a');g.addColorStop(1,'#4a505c');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(P.x-14,P.y-16,18,32,4);ctx.fill();ctx.fillStyle='#8c93a1';ctx.beginPath();ctx.ellipse(P.x+4,P.y,3,10,0,0,PI2);ctx.fill();
  TB(lab,P.x+12,P.y-18,col,fs,'left');}
 hp(H1,'H₁',INK);hp(H2,'H₂ (fils inversés)',DRED);
 LN(H1.x+4,H1.y,H2.x+4,H2.y,INK,1.2,[2,4]);DOT(M.x+4,M.y,5,ORANGE);TB('M',M.x+14,M.y+5,ORANGE,fs,'left');
 tag('H₁H₂ = 1,20 m',M.x+58,(H1.y+M.y)/2,INK,fs);
 LN(H1.x+4,H1.y,L.x,L.y,BLUE_D,1.4,[5,4]);LN(H2.x+4,H2.y,L.x,L.y,DRED,1.4,[5,4]);
 tag('2,00 m',(H1.x+L.x)/2,(H1.y+L.y)/2-12,BLUE_D,fs);tag('2,25 m',(H2.x+L.x)/2+8,(H2.y+L.y)/2+12,DRED,fs);
 ctx.fillStyle='#7a8fb3';ctx.beginPath();ctx.roundRect(L.x+2,L.y-H*0.13,26,H*0.26,7);ctx.fill();
 ctx.fillStyle='#5d7299';ctx.beginPath();ctx.roundRect(L.x+18,L.y-H*0.13,12,H*0.26,5);ctx.fill();
 ctx.fillStyle=VIOLET;ctx.beginPath();ctx.ellipse(L.x+8,L.y,8,15,0,0,PI2);ctx.fill();DOT(L.x+4,L.y,7,'#f0d2b4');
 TB('L',L.x-6,L.y-16,VIO_D,fs+1,'right');
 TB('vue de dessus · 850 Hz · 340 m/s',W*0.97,H*0.95,GREY,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('M : 0 Pa',M.x+46,M.y-14,DGREEN,fs);
  tag('L : 0,55 Pa · rebranchée : 0,23 Pa',Math.min(L.x,W-W*0.33),Math.min(L.y+H*0.30,H*0.86),DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Battements entre un piano et un diapason (examen)",
   s:2,
   st:"Un accordeur fait sonner un diapason de <b>440 Hz</b> en même temps qu’une corde de piano. Il entend <b>10 battements en 4,0 s</b>. Il tend alors très légèrement la corde, ce qui augmente sa fréquence, et les battements deviennent <b>plus lents</b>. Quelle était la fréquence de la corde avant ce réglage ?<br><b>A.</b> 442,5 Hz<br><b>B.</b> 400 Hz<br><b>C.</b> 439,6 Hz<br><b>D.</b> 437,5 Hz",
   sol:"<b>D.</b> Fréquence des battements : f_b = 10/4,0 = 2,5 Hz = |f_corde − 440|, donc f_corde = 437,5 Hz ou 442,5 Hz. Tendre la corde augmente sa fréquence ; si l’écart diminue (battements plus lents), la corde se rapproche de 440 Hz par en dessous : elle était à <b>437,5 Hz</b>. Piège <b>A</b> : 442,5 Hz est l’autre possibilité, mais une corde déjà trop aiguë qu’on tend s’éloignerait de 440 Hz et battrait plus vite. Piège <b>B</b> : 10 × 4,0 = 40 Hz n’a pas de sens ; il faut un nombre de battements PAR seconde. Piège <b>C</b> : 4,0/10 = 0,4 s est la durée d’un battement, pas sa fréquence.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var fx=W*0.12,fy=H*0.50,w=Math.sin(t*0.6)*2;
 ctx.strokeStyle='#8e98a6';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(fx-12-w,fy-H*0.26);ctx.lineTo(fx-12,fy);ctx.arc(fx,fy,12,Math.PI,0,true);ctx.lineTo(fx+12+w,fy-H*0.26);ctx.stroke();
 LN(fx,fy+12,fx,fy+H*0.24,'#6b7480',6);ctx.lineCap='butt';TB('440 Hz',fx,fy+H*0.34,INK,fs);
 for(var k=0;k<2;k++){ctx.strokeStyle='rgba(55,138,221,.5)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(fx,fy-H*0.14,22+k*9+w,-0.6,0.6);ctx.stroke();}
 var x0=W*0.28,x1=W*0.96,cy=H*0.52,am=H*0.17,Lw=x1-x0,nb=2,car=14;
 LN(x0,cy,x1,cy,AX,1.1);
 ctx.strokeStyle='rgba(127,119,221,.45)';ctx.lineWidth=1.3;ctx.setLineDash([4,4]);
 for(var sg=-1;sg<=1;sg+=2){ctx.beginPath();for(var i=0;i<=Lw;i+=2){var e=Math.abs(Math.cos(Math.PI*nb*(i/Lw)+t*0.02));var yy=cy-sg*am*e;i?ctx.lineTo(x0+i,yy):ctx.moveTo(x0+i,yy);}ctx.stroke();}
 ctx.setLineDash([]);ctx.strokeStyle=BLUE;ctx.lineWidth=1.6;ctx.beginPath();
 for(var i=0;i<=Lw;i+=1){var ph=2*Math.PI*car*nb*(i/Lw)+t*0.3,e=Math.cos(Math.PI*nb*(i/Lw)+t*0.02);var yy=cy-am*e*Math.sin(ph);i?ctx.lineTo(x0+i,yy):ctx.moveTo(x0+i,yy);}ctx.stroke();
 TB('son entendu : diapason + corde',x0,H*0.14,INK,fs,'left');TB('10 battements en 4,0 s',x1,H*0.92,VIOLET,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('f_b = 2,5 Hz · corde à 437,5 Hz',(x0+x1)/2,H*0.25,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Réverbération en échelle logarithmique (examen)",
   s:3,
   st:"Dans un auditorium, on coupe brusquement un son et on enregistre l’intensité sonore I(t) en un siège. Sur le graphe (I en <b>échelle logarithmique</b>), la courbe est une droite qui passe par (0 s ; 10⁻³ W/m²) et (1,8 s ; 10⁻⁹ W/m²). À un certain instant, l’intensité au siège vaut <b>5,0·10⁻⁵ W/m²</b>. Combien de temps faut-il ensuite pour qu’elle tombe à <b>2,0·10⁻⁸ W/m²</b> ?<br><b>A.</b> ≈ 1,0 s<br><b>B.</b> ≈ 1,4 s<br><b>C.</b> ≈ 2,0 s<br><b>D.</b> ≈ 0,10 s",
   sol:"<b>A.</b> Une droite en échelle logarithmique traduit une décroissance exponentielle : l’intensité perd le même nombre de décades chaque seconde. Pente : 6 décades (de 10⁻³ à 10⁻⁹) en 1,8 s, soit 3,33 décades par seconde. Entre 5,0·10⁻⁵ et 2,0·10⁻⁸, le rapport vaut 2500, soit log(2500) ≈ 3,40 décades. Durée : 3,40/3,33 ≈ <b>1,0 s</b>. Autre chemin : 6 décades = 60 dB en 1,8 s (c’est le temps de réverbération de la salle) et la chute vaut 10·log(2500) ≈ 34 dB, d’où 34/60 × 1,8 ≈ 1,0 s. Piège <b>B</b> : partir de 10⁻³ W/m² (le début du graphe) au lieu de la valeur donnée donne 1,4 s. Piège <b>C</b> : 20·log(2500) ≈ 68 dB double la chute (le « 20·log » est réservé aux rapports de pressions). Piège <b>D</b> : comparer 3,4 décades à 60 dB mélange décades et décibels (1 décade = 10 dB).",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var X0=W*0.15,X1=W*0.95,Y0=H*0.08,Y1=H*0.84,dmin=-9.5,dmax=-2,tmax=2.0;
 function X(tt){return X0+(X1-X0)*tt/tmax;}function Y(lg){return Y1-(Y1-Y0)*(lg-dmin)/(dmax-dmin);}
 ctx.fillStyle='#fbfcfe';ctx.fillRect(X0,Y0,X1-X0,Y1-Y0);
 for(var d=-9;d<=-2;d++){LN(X0,Y(d),X1,Y(d),'#d9dee5',1.1);TB('10'+['⁻⁹','⁻⁸','⁻⁷','⁻⁶','⁻⁵','⁻⁴','⁻³','⁻²'][d+9],X0-6,Y(d)+4,GREY,fs,'right');
  for(var m=2;m<10;m++){var lg=d+Math.log10(m);if(lg<dmax)LN(X0,Y(lg),X1,Y(lg),'#eef1f5',1);}}
 for(var k=0;k<=4;k++){var tt=k*0.5;LN(X(tt),Y0,X(tt),Y1,'#e4e8ee',1);TB(['0','0,5','1,0','1,5','2,0'][k],X(tt),Y1+fs+4,GREY,fs);}
 LN(X0,Y1,X1,Y1,INK,1.4);LN(X0,Y0,X0,Y1,INK,1.4);
 TB('I (W/m²)',X0+6,Y0+fs,INK,fs,'left');TB('t (s)',X1,Y1+2*fs+10,INK,fs,'right');
 var sl=-6/1.8;LN(X(0),Y(-3),X(1.8),Y(-9),VIOLET,2.6);LN(X(1.8),Y(-9),X(2.0),Y(-3+sl*2.0),VIOLET,2,[5,4]);
 DOT(X(0),Y(-3),5,VIO_D);DOT(X(1.8),Y(-9),5,VIO_D);
 var u=((t*0.008)%1.8);DOT(X(u),Y(-3+sl*u),6,ORANGE);
 if(rv>0){ctx.globalAlpha=rv;var la=Math.log10(5e-5),lb=Math.log10(2e-8),ta=(la+3)/sl,tb=(lb+3)/sl;
  LN(X0,Y(la),X(ta),Y(la),DGREEN,1.4,[4,4]);LN(X0,Y(lb),X(tb),Y(lb),DGREEN,1.4,[4,4]);LN(X(ta),Y(la),X(ta),Y1,DGREEN,1.4,[4,4]);LN(X(tb),Y(lb),X(tb),Y1,DGREEN,1.4,[4,4]);
  DOT(X(ta),Y(la),5,GREEN);DOT(X(tb),Y(lb),5,GREEN);var yb=Y1-14;A(X(ta),yb,X(tb)-X(ta),0,DGREEN,'',1.8);
  tag('Δt ≈ 1,0 s',(X(ta)+X(tb))/2,yb-14,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Vitesse d’une spire au passage d’une onde (examen)",
   s:2,
   st:"Une onde transversale avance le long d’un ressort tendu. L’élongation de la spire d’abscisse x vaut y(x, t) = <b>3,0·cos(14πt − 0,25πx)</b>, avec y en mm, x en cm et t en s. Quelle est la vitesse maximale qu’atteint une spire dans son mouvement de va-et-vient ?<br><b>A.</b> 56 cm/s<br><b>B.</b> ≈ 132 cm/s<br><b>C.</b> ≈ 13,2 cm/s<br><b>D.</b> 2,1 cm/s",
   sol:"<b>C.</b> Chaque spire oscille sur place : sa vitesse est la dérivée de y par rapport au temps, v_y = −3,0 × 14π·sin(14πt − 0,25πx). Sa valeur maximale vaut A·ω = 3,0 mm × 14π s⁻¹ ≈ 132 mm/s ≈ <b>13,2 cm/s</b>. Piège <b>A</b> : 56 cm/s = ω/k est la vitesse de PROPAGATION de l’onde le long du ressort, pas celle d’une spire, qui ne fait que monter et descendre. Piège <b>B</b> : 132 cm/s vient de A = 3,0 cm ; l’amplitude est en mm (y en mm). Piège <b>D</b> : 2,1 cm/s = A·f utilise la fréquence (7 Hz) au lieu de la pulsation ω = 2πf.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var X0=W*0.08,X1=W*0.95,cy=H*0.48,am=H*0.20,xmax=24,sx=(X1-X0)/xmax,tt=rv>0?t*0.0015:0,w=14*Math.PI,k=0.25*Math.PI;
 function yy(x){return cy-am*Math.cos(w*tt-k*x);}
 LN(X0,cy,X1+6,cy,AX,1.3);LN(X0,cy-am-12,X0,cy+am+8,AX,1.3);TB('y (mm)',X0+6,H*0.07,GREY,fs,'left');
 ctx.strokeStyle='rgba(110,110,125,.40)';ctx.lineWidth=1.3;
 for(var i=0;i<=xmax*sx;i+=6){var yv=yy(i/sx);ctx.beginPath();ctx.moveTo(X0+i,yv-8);ctx.lineTo(X0+i,yv+8);ctx.stroke();}
 ctx.strokeStyle=ORANGE;ctx.lineWidth=2.6;ctx.beginPath();
 for(var i=0;i<=xmax*sx;i+=2){i?ctx.lineTo(X0+i,yy(i/sx)):ctx.moveTo(X0+i,yy(i/sx));}ctx.stroke();
 var ry=cy+am+16;LN(X0,ry,X1,ry,INK,1.2);
 for(var q=0;q<=xmax;q+=4){LN(X0+q*sx,ry-4,X0+q*sx,ry+4,INK,1.2);TB(String(q),X0+q*sx,ry+fs+6,GREY,fs-1);}
 TB('x (cm)',X1,ry+2*fs+12,GREY,fs,'right');
 var xs=10,ys=yy(xs);LN(X0+xs*sx,cy-am,X0+xs*sx,cy+am,'rgba(163,45,45,.35)',1.2,[3,4]);DOT(X0+xs*sx,ys,7,RED);TB('spire',X0+xs*sx+12,ys-10,DRED,fs,'left');
 TB('y(x, t) = 3,0·cos(14πt − 0,25πx)',W*0.97,H*0.07,INK,fs,'right');TB('y en mm · x en cm · t en s',W*0.97,H*0.07+fs+6,GREY,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;var vs=Math.sin(w*tt-k*xs);A(X0+xs*sx-16,ys,0,vs*am*0.8,DGREEN,'',2.4);
  tag('v_max = A·ω = 3,0 mm × 14π s⁻¹ ≈ 13,2 cm/s',W*0.5,H*0.94,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Canal à vagues et incertitudes (examen)",
   s:3,
   st:"Dans un canal d’essai de <b>15 m</b>, deux batteurs à piston, placés aux deux extrémités, fabriquent des vagues qui avancent l’une vers l’autre. Les deux pistons montent et descendent ensemble, avec une période de <b>2,0 s</b>. Chaque batteur absorbe les vagues qui lui arrivent : on néglige les réflexions, ainsi que l’amortissement. Le long du canal, certains points de l’eau restent immobiles (nœuds) : on en compte <b>8</b>, et <b>13,3 m</b> séparent le premier du dernier.<br><b>(a)</b> Que vaut la longueur d’onde des vagues ?<br><b>(b)</b> À quelle vitesse les vagues avancent-elles ?<br><b>(c)</b> La distance de 13,3 m est mesurée à ± 0,2 m près et la période à ± 0,05 s près. Calcule l’incertitude absolue Δv sur la vitesse (garde 2 chiffres). Les incertitudes relatives d’un produit ou d’un quotient s’additionnent.<br><b>(d)</b> On règle les batteurs en opposition (l’un monte quand l’autre descend), sans changer la période. Combien de nœuds y a-t-il maintenant entre les batteurs ?<br><b>(e)</b> À quelle distance du premier batteur se trouve alors le nœud le plus proche ?",
   sol:"<b>(a)</b> Deux nœuds voisins sont séparés de λ/2. Entre le premier et le dernier des 8 nœuds, il y a 7 intervalles : 7 × λ/2 = 13,3 m, donc λ/2 = 1,9 m et λ = <b>3,8 m</b>.<br><b>(b)</b> v = λ/T = 3,8/2,0 = <b>1,9 m/s</b>.<br><b>(c)</b> λ = 2d/7 a la même incertitude relative que d, et v = λ/T : Δv/v = Δd/d + ΔT/T = 0,2/13,3 + 0,05/2,0 ≈ 0,015 + 0,025 = 0,040. Δv ≈ 0,040 × 1,9 ≈ <b>0,076 m/s</b>, soit v = (1,90 ± 0,08) m/s.<br><b>(d)</b> À la distance x du premier batteur, les chemins valent x et 15 − x. Batteurs ensemble : nœud si |15 − 2x| est un multiple impair de λ/2 (1,9 ; 5,7 ; 9,5 ou 13,3 m), d’où les 8 nœuds observés, le milieu du canal étant un ventre. En opposition, il faut ajouter π au décalage dû aux chemins : nœud si |15 − 2x| = n·λ = 0 ; 3,8 ; 7,6 ou 11,4 m (15,2 m dépasse 15 m). On trouve x = 1,8 ; 3,7 ; 5,6 ; 7,5 ; 9,4 ; 11,3 et 13,2 m : <b>7 nœuds</b>, toujours espacés de λ/2 = 1,9 m. Le milieu du canal (7,5 m) est devenu un nœud, et il y a un nœud de MOINS : les nœuds extrêmes (0,85 m et 14,15 m) ont disparu.<br><b>(e)</b> Le nœud le plus proche du premier batteur est à <b>1,8 m</b>.<br>Pièges : compter 8 intervalles au lieu de 7 (λ ≈ 3,3 m) ; prendre l’écart entre deux nœuds pour λ (1,9 m) ; écrire v = λ·T (7,6 m/s) ; ne garder qu’une des deux incertitudes (0,029 ou 0,048 m/s) ; donner l’incertitude relative (0,04) au lieu de Δv ; croire que l’opposition ne change rien (8 nœuds, le premier à 0,85 m) ou qu’elle ajoute toujours un nœud (9).",
   num:[{"q": "(a) Longueur d’onde", "v": 3.8, "u": "m", "tol": 0.02, "p": {"3.325": "calcul", "1.9": "concept"}}, {"q": "(b) Vitesse des vagues", "v": 1.9, "u": "m/s", "tol": 0.02, "p": {"7.6": "formule"}}, {"q": "(c) Incertitude Δv", "v": 0.0761, "u": "m/s", "tol": 0.02, "p": {"0.0286": "formule", "0.0475": "formule", "0.0554": "formule", "0.04": "concept"}}, {"q": "(d) Nombre de nœuds (opposition)", "v": 7, "u": "", "tol": 0.02, "p": {"8": "concept", "9": "concept"}}, {"q": "(e) Distance au premier nœud (opposition)", "v": 1.8, "u": "m", "tol": 0.02, "p": {"0.85": "concept", "0.95": "concept"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var X0=W*0.07,X1=W*0.93,Lc=15,sx=(X1-X0)/Lc,wy=H*0.54,bot=H*0.80,am=H*0.06;
 ctx.fillStyle='#f3f6f9';ctx.fillRect(0,0,W,H);
 var om=t*0.05,k=2*Math.PI/3.8,op=rv>0.5?Math.PI:0,yS=[];
 for(var i=0;i<=X1-X0;i+=2){var x=i/sx,y=Math.sin(om-k*x)+Math.sin(om-k*(Lc-x)-op);yS.push([X0+i,wy-am*y]);}
 var gw=ctx.createLinearGradient(0,wy-am*2,0,bot);gw.addColorStop(0,'#7fb6e3');gw.addColorStop(1,'#2f6fa8');ctx.fillStyle=gw;
 ctx.beginPath();ctx.moveTo(X0,bot);yS.forEach(function(q){ctx.lineTo(q[0],q[1]);});ctx.lineTo(X1,bot);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#e9f4fd';ctx.lineWidth=2;ctx.beginPath();yS.forEach(function(q,j){j?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.stroke();
 LN(X0-6,bot,X1+6,bot,INK,3);LN(X0-6,H*0.30,X0-6,bot,INK,3);LN(X1+6,H*0.30,X1+6,bot,INK,3);
 function bat(x,dir,ph){var yb=wy+am*0.9*Math.cos(om+ph),w=W*0.045,g=ctx.createLinearGradient(x,0,x+dir*w,0);g.addColorStop(0,'#9aa3af');g.addColorStop(1,'#d5dae1');
  LN(x+dir*w*0.45,yb-H*0.10,x+dir*w*0.45,H*0.30,'#58606c',3);ctx.fillStyle=g;ctx.strokeStyle='#58606c';ctx.lineWidth=1.5;ctx.beginPath();
  ctx.moveTo(x,yb-H*0.10);ctx.lineTo(x+dir*w,yb-H*0.10);ctx.lineTo(x+dir*w,yb+H*0.02);ctx.lineTo(x,yb+H*0.10);ctx.closePath();ctx.fill();ctx.stroke();}
 bat(X0,1,0);bat(X1,-1,op);
 LN(X0,H*0.10,X1,H*0.10,INK,1.2);LN(X0,H*0.07,X0,H*0.13,INK,1.2);LN(X1,H*0.07,X1,H*0.13,INK,1.2);tag('15 m',(X0+X1)/2,H*0.10,INK,fs);
 if(rv<=0.5){for(var n=0;n<8;n++)DOT(X0+(0.85+1.9*n)*sx,wy,4,'#f6c344');
  var a=X0+0.85*sx,b=X0+14.15*sx,yd=H*0.22;LN(a,yd,b,yd,INK,1.2);LN(a,yd-5,a,yd+5,INK,1.2);LN(b,yd-5,b,yd+5,INK,1.2);
  LN(a,yd,a,wy,'rgba(61,61,58,.35)',1,[3,3]);LN(b,yd,b,wy,'rgba(61,61,58,.35)',1,[3,3]);tag('8 nœuds · 13,3 m',(a+b)/2,yd,INK,fs);}
 else{for(var n=0;n<7;n++)DOT(X0+(1.8+1.9*n)*sx,wy,4.5,GREEN);}
 TB('batteur 1',X0+8,bot+fs+8,INK,fs,'left');TB('batteur 2',X1-8,bot+fs+8,INK,fs,'right');TB('T = 2,0 s',W*0.5,bot+fs+8,GREY,fs);
 if(rv>0){ctx.globalAlpha=rv;tag('λ = 3,8 m · v = 1,9 m/s',W*0.5,H*0.22,DGREEN,fs);tag('en opposition : 7 nœuds, le 1er à 1,8 m',W*0.5,H*0.94,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Une chorale de quarante voix (examen)",
   s:2,
   st:"Dans une église, une choriste seule produit un niveau de <b>62 dB</b> à l’endroit où tu es assis. La chorale compte <b>40</b> choristes qui chantent chacune avec la même intensité ; ce sont des sources indépendantes, dont les intensités s’additionnent. Quel niveau sonore perçois-tu quand toute la chorale chante ?<br><b>A.</b> ≈ 63,6 dB<br><b>B.</b> 102 dB<br><b>C.</b> ≈ 78 dB<br><b>D.</b> ≈ 94 dB",
   sol:"<b>C.</b> 40 sources identiques et indépendantes : l’intensité est multipliée par 40. L = 62 + 10·log(40) = 62 + 16,0 ≈ <b>78 dB</b>. Piège <b>A</b> : log(40) sans le facteur 10 n’ajoute que 1,6 dB. Piège <b>B</b> : ajouter « 40 » au niveau confond un nombre de sources avec des décibels. Piège <b>D</b> : 20·log(40) supposerait que les AMPLITUDES s’additionnent (sources parfaitement en phase), ce qui n’est pas le cas de voix indépendantes.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f4efe6');g.addColorStop(1,'#e8dfcf');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#cbbd9f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W*0.04,H*0.62);ctx.lineTo(W*0.04,H*0.20);ctx.quadraticCurveTo(W*0.34,-H*0.05,W*0.64,H*0.20);ctx.lineTo(W*0.64,H*0.62);ctx.stroke();
 var cols=10,rows=4,dx=W*0.054,dy=H*0.10,x0=W*0.09,y0=H*0.25;
 for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var x=x0+c*dx+(r%2)*dx*0.25,y=y0+r*dy,b=Math.sin(t*0.08+c*0.7+r)*1.5;
  ctx.fillStyle=['#7F77DD','#378ADD','#1D9E75','#D85A30'][r];ctx.beginPath();ctx.arc(x,y+dy*0.55,dx*0.36,Math.PI,0);ctx.fill();
  DOT(x,y+dy*0.18+b,dx*0.2,'#f1d3b5');}
 for(var k=0;k<4;k++){var rr=((t*0.6+k*20)%80)+10;ctx.globalAlpha=0.4*(1-rr/90);ctx.strokeStyle=VIOLET;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(W*0.62,H*0.42,rr,-0.5,0.5);ctx.stroke();}
 ctx.globalAlpha=1;
 floor(W*0.02,W*0.98,H*0.86);pers(W*0.82,H*0.86,H*0.34,ORANGE,-1,'',null);
 ctx.fillStyle='#2f3440';ctx.beginPath();ctx.roundRect(W*0.86,H*0.40,W*0.11,H*0.13,5);ctx.fill();
 TB(rv>0.5?'78 dB':'? dB',W*0.915,H*0.49,'#7CFC9A',fs+1);
 TB('40 choristes · 62 dB chacune',W*0.34,H*0.75,INK,fs);
 if(rv>0){ctx.globalAlpha=rv;tag('62 + 10·log 40 ≈ 78 dB',W*0.34,H*0.08,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Vibreur au bout d’une corde (examen)",
   s:2,
   st:"Une longue corde horizontale est attachée à un vibreur S qui impose y_S(t) = 4,0·cos(16πt − π/3), avec y en mm et t en s ; le vibreur est mis en marche à t = 0. Les ondes avancent le long de la corde (axe x, origine en S), sans réflexion ni amortissement. Sur une photo, une crête et le creux le plus proche sont séparés de <b>15 cm</b>.<br><b>(a)</b> Quelle est la fréquence de l’onde ?<br><b>(b)</b> Quelle est sa célérité (en m/s) ?<br><b>(c)</b> Écris y(x, t) et donne le nombre d’onde k (en rad/m).<br><b>(d)</b> Un ruban B est noué à 65 cm de S. Combien de temps après S commence-t-il à bouger ?<br><b>(e)</b> Quelle est l’élongation de B à t = 0,35 s ?",
   sol:"<b>(a)</b> ω = 16π rad/s, donc f = ω/(2π) = <b>8,0 Hz</b>.<br><b>(b)</b> Entre une crête et le creux voisin, il y a une DEMI-longueur d’onde : λ = 2 × 15 = 30 cm. c = λ·f = 0,30 × 8,0 = <b>2,4 m/s</b>.<br><b>(c)</b> Un point d’abscisse x refait ce qu’a fait S, avec le retard x/c : y(x, t) = 4,0·cos(16π(t − x/c) − π/3) = 4,0·cos(16πt − kx − π/3), avec k = 2π/λ = 2π/0,30 ≈ <b>20,9 rad/m</b>.<br><b>(d)</b> Retard : x/c = 0,65/2,4 ≈ <b>0,27 s</b>.<br><b>(e)</b> 0,35 s &gt; 0,27 s : l’onde partie de S à t = 0 a déjà atteint B, qui bouge. y_B = 4,0·cos(16π × 0,35 − 20,94 × 0,65 − π/3) = 4,0·cos(5,6π − 4,333π − 0,333π) = 4,0·cos(0,933π) ≈ <b>−3,9 mm</b> (B est presque au plus bas).<br>Pièges : diviser ω par π seulement (16 Hz) ; prendre λ = 15 cm (1,2 m/s) ; écrire + kx (1,24 mm) ; oublier le −π/3 (−2,7 mm) ; calculatrice en degrés.",
   num:[{"q": "(a) Fréquence", "v": 8.0, "u": "Hz", "tol": 0.02, "p": {"16": "formule", "50.27": "concept"}}, {"q": "(b) Célérité", "v": 2.4, "u": "m/s", "tol": 0.02, "p": {"1.2": "concept", "240": "unites"}}, {"q": "(c) Nombre d’onde k", "v": 20.944, "u": "rad/m", "tol": 0.02, "p": {"41.89": "concept", "0.2094": "unites"}}, {"q": "(d) Retard de B", "v": 0.2708, "u": "s", "tol": 0.02, "p": {"0.542": "concept"}}, {"q": "(e) Élongation de B à 0,35 s", "v": -3.913, "u": "mm", "tol": 0.02, "p": {"1.236": "signe", "-2.677": "concept"}}],
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var X0=W*0.12,X1=W*0.97,xmax=1.0,sx=(X1-X0)/xmax,cy=H*0.52,am=H*0.16,tau=t/600,om=16*Math.PI,k=2*Math.PI/0.30;
 function yv(x){return Math.cos(om*tau-k*x-Math.PI/3);}
 var g=ctx.createLinearGradient(0,0,X0,0);g.addColorStop(0,'#59606c');g.addColorStop(1,'#2b2f36');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(W*0.02,cy-H*0.16,X0-W*0.02-4,H*0.32,6);ctx.fill();
 TB('S',(W*0.02+X0)/2,cy-H*0.18,INK,fs+1);
 LN(X0,cy,X1,cy,AX,1,[4,5]);
 ctx.strokeStyle='#7a4b2a';ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();
 for(var i=0;i<=X1-X0;i+=2){var yy=cy-am*yv(i/sx);i?ctx.lineTo(X0+i,yy):ctx.moveTo(X0+i,yy);}ctx.stroke();ctx.lineCap='butt';
 var xb=0.65,yb=cy-am*yv(xb);ctx.fillStyle=RED;ctx.beginPath();ctx.moveTo(X0+xb*sx,yb);ctx.lineTo(X0+xb*sx-6,yb+16);ctx.lineTo(X0+xb*sx+6,yb+16);ctx.closePath();ctx.fill();
 TB('B (65 cm)',X0+xb*sx,cy+am+fs+14,DRED,fs);
 var ph=om*tau-Math.PI/3,n=Math.ceil((ph-k*0.06)/(2*Math.PI)),xc=(ph-2*Math.PI*n)/k;while(xc<0.06)xc+=0.30;while(xc>0.30)xc-=0.30;
 var a=X0+xc*sx,b=X0+(xc+0.15)*sx,yt=cy-am-12;LN(a,yt,b,yt,BLUE_D,1.6);LN(a,yt-5,a,yt+5,BLUE_D,1.6);LN(b,yt-5,b,yt+5,BLUE_D,1.6);
 LN(b,yt,b,cy+am,'rgba(24,95,165,.35)',1,[3,3]);LN(a,yt,a,cy-am,'rgba(24,95,165,.35)',1,[3,3]);tag('15 cm',(a+b)/2,yt-12,BLUE_D,fs);
 TB('y_S = 4,0·cos(16πt − π/3) mm',W*0.97,H*0.07,INK,fs,'right');
 if(rv>0){ctx.globalAlpha=rv;tag('λ = 30 cm · c = 2,4 m/s · y_B(0,35 s) ≈ −3,9 mm',W*0.55,H*0.93,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Ce qu’entend un chien (examen)",
   s:1,
   st:"Un chien entend les sons d’environ <b>67 Hz</b> à <b>45 kHz</b>. Calcule la plus courte longueur d’onde qu’il perçoit dans l’air, où le son va à <b>340 m/s</b>.<br><b>A.</b> ≈ 5,1 m<br><b>B.</b> ≈ 7,6 cm<br><b>C.</b> ≈ 1,2 mm<br><b>D.</b> ≈ 7,6 mm",
   sol:"<b>D.</b> λ = v/f : la plus petite longueur d’onde correspond à la plus GRANDE fréquence. λ_min = 340/45 000 ≈ 7,6·10⁻³ m = <b>7,6 mm</b>. Piège <b>A</b> : 340/67 ≈ 5,1 m est la plus GRANDE longueur d’onde audible : mauvaise borne. Piège <b>B</b> : 45 kHz = 45 000 Hz, pas 4500 Hz (on trouverait 7,6 cm). Piège <b>C</b> : 340/(2π × 45 000) ≈ 1,2 mm divise par la pulsation ω = 2πf au lieu de la fréquence : λ = v/f.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,PI2=Math.PI*2;
 ctx.fillStyle='#f6f3ec';ctx.fillRect(0,0,W,H);floor(W*0.02,W*0.42,H*0.62);
 var dx=W*0.20,dy=H*0.44,u=Math.min(W*0.0011,H*0.0018)*60;
 ctx.fillStyle='#b9824f';ctx.beginPath();ctx.ellipse(dx,dy,u*1.25,u*0.55,0,0,PI2);ctx.fill();
 ctx.strokeStyle='#b9824f';ctx.lineWidth=u*0.22;ctx.lineCap='round';
 [[-0.85,0],[-0.45,0],[0.55,0],[0.95,0]].forEach(function(l){ctx.beginPath();ctx.moveTo(dx+l[0]*u,dy+u*0.3);ctx.lineTo(dx+l[0]*u,H*0.62);ctx.stroke();});
 var wag=Math.sin(t*0.25)*0.35;ctx.beginPath();ctx.moveTo(dx-u*1.15,dy-u*0.2);ctx.lineTo(dx-u*1.15-u*0.6*Math.cos(0.9+wag),dy-u*0.2-u*0.6*Math.sin(0.9+wag));ctx.stroke();ctx.lineCap='butt';
 ctx.fillStyle='#b9824f';ctx.beginPath();ctx.ellipse(dx+u*1.35,dy-u*0.55,u*0.48,u*0.40,0,0,PI2);ctx.fill();
 ctx.beginPath();ctx.ellipse(dx+u*1.78,dy-u*0.45,u*0.30,u*0.20,0,0,PI2);ctx.fill();DOT(dx+u*2.02,dy-u*0.5,u*0.08,'#2b2b2b');DOT(dx+u*1.45,dy-u*0.65,u*0.06,'#2b2b2b');
 ctx.fillStyle='#8a5a30';ctx.beginPath();ctx.moveTo(dx+u*1.15,dy-u*0.85);ctx.lineTo(dx+u*1.35,dy-u*1.35);ctx.lineTo(dx+u*1.45,dy-u*0.85);ctx.closePath();ctx.fill();
 for(var k=0;k<4;k++){var r=((t*0.5+k*10)%40)+6;ctx.globalAlpha=0.6*(1-r/46);ctx.strokeStyle=VIOLET;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(dx+u*1.3,dy-u*1.1,r,Math.PI*1.1,Math.PI*1.6);ctx.stroke();}
 ctx.globalAlpha=1;
 var X0=W*0.48,X1=W*0.96,ay=H*0.40,l0=1,l1=5;function X(f){return X0+(X1-X0)*(Math.log10(f)-l0)/(l1-l0);}
 ctx.fillStyle='rgba(216,90,48,.22)';ctx.fillRect(X(67),ay-16,X(45000)-X(67),32);LN(X0,ay,X1,ay,INK,1.4);
 [10,100,1000,10000,100000].forEach(function(f,i){LN(X(f),ay-5,X(f),ay+5,INK,1.2);TB(['10','100','1 k','10 k','100 k'][i],X(f),ay+fs+10,GREY,fs);});
 TB('f (Hz, échelle log)',X1,ay+2*fs+18,GREY,fs,'right');
 LN(X(67),ay-22,X(67),ay+22,ORA2,2);LN(X(45000),ay-22,X(45000),ay+22,ORA2,2);TB('67 Hz',X(67),ay-28,ORA2,fs);TB('45 kHz',X(45000),ay-28,ORA2,fs);
 TB('ce qu’entend le chien',(X(67)+X(45000))/2,ay-H*0.20,INK,fs);
 if(rv>0){ctx.globalAlpha=rv;tag('λ_min = 340 / 45 000 ≈ 7,6 mm',(X0+X1)/2,H*0.80,DGREEN,fs);ctx.globalAlpha=1;}}}
 ]},
 {ch:"Physique nucléaire et rayonnements", ex:[
  {t:"Sodium 24 : retrouver la demi-vie (examen)",
   s:2,
   st:"Un échantillon de sodium 24, utilisé comme traceur, a une activité de <b>12,0 MBq</b>. <b>40,0 h</b> plus tard, son activité n’est plus que de <b>1,90 MBq</b>. Quelle est la demi-vie du sodium 24 ?<br><b>A.</b> ≈ 15 h<br><b>B.</b> ≈ 6,5 h<br><b>C.</b> ≈ 22 h<br><b>D.</b> ≈ 13 h",
   sol:"<b>A.</b> Décroissance exponentielle : A = A₀·(1/2)^(t/T½). Rapport : A₀/A = 12,0/1,90 ≈ 6,32 = 2^(t/T½). Donc t/T½ = ln(6,32)/ln 2 = 1,843/0,693 ≈ 2,66 demi-vies, et T½ = 40,0/2,66 ≈ <b>15 h</b>. Contrôle : 6,0 MBq après 15 h, 3,0 MBq après 30 h, 1,5 MBq après 45 h ; 1,90 MBq à 40 h est cohérent. Piège <b>B</b> : log(2) en base 10 divisé par ln(6,32) mélange les deux logarithmes (6,5 h). Piège <b>C</b> : 40,0/ln(6,32) ≈ 21,7 h est la durée de vie moyenne τ = 1/λ, pas la demi-vie (T½ = τ·ln 2). Piège <b>D</b> : 12,0 → 6,0 → 3,0 → 1,5 MBq fait 3 demi-vies ; assimiler 1,90 MBq à 1,5 MBq et diviser 40,0 h par 3 donne 13 h, mais 1,90 MBq n’est atteint qu’après 2,66 demi-vies.",
   d:function(p){var fs=W<520?11:13,t=window.tG||0,rv=(typeof cxE!=='undefined'&&ctx===cxE)?p:0;
 var X0=W*0.14,X1=W*0.95,Y0=H*0.10,Y1=H*0.84,tmax=50,amax=13;
 function X(h){return X0+(X1-X0)*h/tmax;}function Y(a){return Y1-(Y1-Y0)*a/amax;}
 for(var h=0;h<=50;h+=10){LN(X(h),Y0,X(h),Y1,'#eceff3',1);TB(String(h),X(h),Y1+fs+4,GREY,fs);}
 for(var a=0;a<=12;a+=3){LN(X0,Y(a),X1,Y(a),'#eceff3',1);TB(String(a),X0-6,Y(a)+4,GREY,fs,'right');}
 LN(X0,Y1,X1,Y1,INK,1.4);LN(X0,Y0,X0,Y1,INK,1.4);TB('A (MBq)',X0+6,Y0-2,INK,fs,'left');TB('t (h)',X1,Y1+2*fs+10,INK,fs,'right');
 var vx=W*0.80,vy=H*0.20,gl=ctx.createLinearGradient(vx-12,0,vx+12,0);gl.addColorStop(0,'#cfe7f7');gl.addColorStop(1,'#8fbfdf');
 ctx.fillStyle=gl;ctx.strokeStyle='#5d8fb3';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(vx-12,vy,24,H*0.16,5);ctx.fill();ctx.stroke();
 ctx.fillStyle='#e8b33a';ctx.fillRect(vx-13,vy-6,26,8);TB('²⁴Na',vx,vy+H*0.10,INK,fs);
 for(var i=0;i<6;i++){var ang=i*1.05+t*0.02,r=18+((t*0.7+i*9)%26);ctx.globalAlpha=0.6*(1-((t*0.7+i*9)%26)/26);DOT(vx+r*Math.cos(ang),vy+H*0.08+r*Math.sin(ang),2.2,ORA2);}
 ctx.globalAlpha=1;
 if(rv>0){ctx.globalAlpha=rv;ctx.strokeStyle=BLUE;ctx.lineWidth=2.4;ctx.beginPath();for(var h=0;h<=tmax;h+=0.5){var yy=Y(12*Math.pow(0.5,h/15));h?ctx.lineTo(X(h),yy):ctx.moveTo(X(h),yy);}ctx.stroke();
  [15,30,45].forEach(function(h,j){var a=12*Math.pow(0.5,h/15);LN(X(h),Y(a),X(h),Y1,DGREEN,1.2,[4,4]);LN(X0,Y(a),X(h),Y(a),DGREEN,1.2,[4,4]);DOT(X(h),Y(a),4,GREEN);});
  tag('T½ ≈ 15 h',X(15)+34,Y(6)-12,DGREEN,fs);ctx.globalAlpha=1;}
 else{ctx.strokeStyle='rgba(55,138,221,.45)';ctx.lineWidth=1.6;ctx.setLineDash([3,6]);ctx.beginPath();ctx.moveTo(X(0),Y(12));ctx.quadraticCurveTo(X(12),Y(1),X(40),Y(1.9));ctx.stroke();ctx.setLineDash([]);TB('?',X(18),Y(6),BLUE_D,fs+3);}
 DOT(X(0),Y(12),6,RED);DOT(X(40),Y(1.9),6,RED);tag('12,0 MBq',X(0)+60,Y(12)+2,DRED,fs);tag('1,90 MBq à 40,0 h',X(40),Y(1.9)-18,DRED,fs);}}
 ]},
 {ch:"Thermodynamique : gaz parfaits et premier principe", ex:[
  {t:"Couveuse : parois plus chaudes, bébé qui rayonne moins (examen)",
   s:3,
   st:"Un nouveau-né prématuré est installé dans une couveuse. Sa peau est à <b>36 °C</b> et les parois intérieures de la couveuse à <b>28 °C</b>. L’infirmière règle l’appareil pour que les parois passent à <b>32 °C</b> ; la peau reste à 36 °C. On assimile la peau et les parois à des corps noirs (émissivité 1) et on ne s’intéresse qu’aux échanges par rayonnement. Comment varie la puissance nette que le bébé perd par rayonnement ?<br><b>A.</b> Elle diminue d’environ 94 %.<br><b>B.</b> Elle diminue d’environ 49 %.<br><b>C.</b> Elle diminue d’environ 41 %.<br><b>D.</b> Elle diminue d’environ 5 %.",
   sol:"<b>B.</b> Puissance nette perdue : P = σA·(T<sub>peau</sub>⁴ − T<sub>parois</sub>⁴), avec les températures en <b>kelvins</b> : 309,15 K pour la peau, 301,15 K puis 305,15 K pour les parois.<br>P′/P = (309,15⁴ − 305,15⁴)/(309,15⁴ − 301,15⁴) = 0,510 : la perte diminue d’environ <b>49 %</b>.<br>Raccourci utile : pour de petits écarts, T₁⁴ − T₂⁴ ≈ 4T³·(T₁ − T₂). La puissance nette est presque proportionnelle à l’écart de température, qui passe de 8 K à 4 K : elle est à peu près divisée par 2.<br>A : applique la puissance 4 au rapport des écarts (1 − 1/2⁴ = 94 %). C : calcule les T⁴ en degrés Celsius (41 %). D : ne regarde que la puissance reçue des parois, (305,15/301,15)⁴ − 1 = 5 %.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function hd(x,y,ux,uy,c,s){s=s||8;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+ux*s,y+uy*s);ctx.lineTo(x-uy*s*.6,y+ux*s*.6);ctx.lineTo(x+uy*s*.6,y-ux*s*.6);ctx.closePath();ctx.fill();}function wv(x1,y1,x2,y2,c,w){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(var i=0;i<=48;i++){var s=i/48*(L-9),a=Math.sin(s*.33-t*.18)*4;var X=x1+ux*s-uy*a,Y=y1+uy*s+ux*a;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();hd(x2-ux*9,y2-uy*9,ux,uy,c,8);}
var x0=W*.07,x1=W*.93,yb=H*.8,yt=H*.12,sc=Math.min(W/520,H/280);
floor(W*.03,W*.97,yb+16);ctx.fillStyle='#dfe5ec';ctx.fillRect(x0-6,yb,x1-x0+12,16);
var g=ctx.createLinearGradient(0,yt,0,yb);g.addColorStop(0,'rgba(216,90,48,.13)');g.addColorStop(1,'rgba(216,90,48,.03)');
ctx.fillStyle=g;ctx.strokeStyle=ORA2;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,yb);ctx.lineTo(x0,yt+26);ctx.quadraticCurveTo(x0,yt,x0+26,yt);
ctx.lineTo(x1-26,yt);ctx.quadraticCurveTo(x1,yt,x1,yt+26);ctx.lineTo(x1,yb);ctx.closePath();ctx.fill();ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0+12,yb-16);ctx.lineTo(x0+12,yt+34);ctx.stroke();
var bx=W*.5,by=yb-16;ctx.fillStyle='#cfe0f3';ctx.beginPath();ctx.roundRect(bx-W*.2,yb-12,W*.4,11,6);ctx.fill();
ctx.fillStyle='#f6d5c3';ctx.strokeStyle='#c98f74';ctx.lineWidth=1.6;
ctx.beginPath();ctx.ellipse(bx+16*sc,by-8*sc,44*sc,14*sc,0,0,7);ctx.fill();ctx.stroke();
ctx.beginPath();ctx.arc(bx-40*sc,by-12*sc,16*sc,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle='#9fc5ef';ctx.beginPath();ctx.arc(bx-40*sc,by-13*sc,16*sc,Math.PI*1.05,Math.PI*1.95);ctx.closePath();ctx.fill();
DOT(bx-45*sc,by-10*sc,1.6,INK);ctx.strokeStyle='#c98f74';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(bx-38*sc,by-6*sc,3*sc,.2,2.6);ctx.stroke();
var hy=by-30*sc;
wv(bx-20*sc,hy,x0+W*.1,yt+H*.2,RED,2.6);wv(bx+40*sc,hy,x1-W*.1,yt+H*.2,RED,2.6);
wv(x0+W*.06,yt+H*.4,bx-58*sc,hy+8*sc,BLUE,1.6);wv(x1-W*.06,yt+H*.4,bx+64*sc,hy+6*sc,BLUE,1.6);
tag('parois : 28 °C, puis 32 °C',W*.5,yt+fs+6,ORA2,fs+1);
tag('peau 36 °C',bx+16*sc,by+8,DRED,fs);
TB('émis par le bébé',x0+10,yb-34,RED,fs,'left');TB('reçu des parois',x0+10,yb-34+fs+5,BLUE_D,fs,'left');
if(r>.3){ctx.globalAlpha=Math.min(1,(r-.3)/.4);tag('P nette : × 0,51 (− 49 %)',W*.5,yt+H*.42,DGREEN,fs+2);ctx.globalAlpha=1;}}},
  {t:"Chauffé, détendu puis refroidi : bilan d’un cycle (examen)",
   s:3,
   st:"Un gaz parfait, enfermé dans un cylindre à piston, part de l’état A (pression p₀, volume V₀). On lui fait subir, de façon réversible : (1) un chauffage à volume constant jusqu’à l’état B ; (2) une détente à température constante, celle de B, jusqu’à retrouver la pression p₀ (état C) ; (3) un refroidissement à pression constante qui le ramène au volume V₀. Sur l’ensemble des trois étapes, quelle affirmation est correcte ?<br><b>A.</b> Le travail net fourni par le gaz est nul, puisqu’il retrouve son volume de départ.<br><b>B.</b> À la fin de l’étape (2), le gaz est revenu à la température de l’état A, puisque sa pression vaut de nouveau p₀.<br><b>C.</b> Le gaz a reçu globalement de la chaleur : Q > 0.<br><b>D.</b> Pendant l’étape (2), le gaz n’échange aucune chaleur, puisque sa température ne change pas.",
   sol:"<b>C.</b> Le gaz revient en A : c’est un cycle. L’énergie interne est une fonction d’état, donc ΔU = 0 sur le cycle.<br>Dans le diagramme p-V : montée verticale A → B, descente vers la droite le long de l’isotherme B → C, retour horizontal C → A à la pression la plus basse. Le cycle tourne dans le sens des aiguilles d’une montre : le gaz fournit plus de travail pendant la détente (à haute pression) qu’il n’en reçoit pendant la compression (à p₀), donc W > 0.<br>Premier principe sur le cycle : ΔU = Q − W = 0 ⇒ Q = W > 0. Le gaz reçoit globalement de la chaleur et la rend sous forme de travail (c’est un petit moteur).<br>A : le travail dépend du chemin suivi, pas seulement des volumes de départ et d’arrivée. B : en C, la pression est p₀ mais le volume est plus grand que V₀ ; pV = nRT donne T<sub>C</sub> = T<sub>B</sub> > T<sub>A</sub>. C’est l’étape (3) qui ramène la température à T<sub>A</sub>. D : à température constante, ΔU = 0, donc Q₂ = W₂ > 0 : pendant la détente isotherme, le gaz reçoit autant de chaleur qu’il fournit de travail. « Isotherme » ne veut pas dire « sans échange de chaleur ».",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var ox=W*.13,oy=H*.86,gw=W*.8,gh=H*.74;function X(v){return ox+gw*(v-.3)/3.25;}function Y(q){return oy-gh*q/3.5;}
LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('p',ox-12,oy-gh+8,GREY,fs+1);TB('V',ox+gw-4,oy+18,GREY,fs+1);
LN(X(1),oy,X(1),Y(1),'#e3e6ea',1,[3,3]);T('V₀',X(1),oy+15,GREY,fs);T('p₀',ox-14,Y(1)+4,GREY,fs);
var v,yy;if(r>0){ctx.globalAlpha=.22*r;ctx.fillStyle=GREEN;ctx.beginPath();ctx.moveTo(X(1),Y(1));ctx.lineTo(X(1),Y(3));
 for(v=1;v<=3.0001;v+=.05)ctx.lineTo(X(v),Y(3/v));ctx.closePath();ctx.fill();ctx.globalAlpha=1;}
ctx.strokeStyle='#d6dae0';ctx.setLineDash([4,4]);ctx.lineWidth=1.2;ctx.beginPath();for(v=.9;v<=3.5;v+=.04){yy=Y(3/v);v>.9?ctx.lineTo(X(v),yy):ctx.moveTo(X(v),yy);}ctx.stroke();ctx.setLineDash([]);
LN(X(1),Y(1),X(1),Y(3),RED,3);A(X(1),Y(1.6),0,Y(2.3)-Y(1.6),RED,'',3);
ctx.strokeStyle=ORA2;ctx.lineWidth=3;ctx.beginPath();for(v=1;v<=3.0001;v+=.04){yy=Y(3/v);v>1?ctx.lineTo(X(v),yy):ctx.moveTo(X(v),yy);}ctx.stroke();
A(X(1.55),Y(3/1.55),X(1.7)-X(1.55),Y(3/1.7)-Y(3/1.55),ORA2,'',3);
LN(X(3),Y(1),X(1),Y(1),BLUE,3);A(X(2.25),Y(1),X(1.95)-X(2.25),0,BLUE,'',3);
DOT(X(1),Y(1),5,INK);DOT(X(1),Y(3),5,INK);DOT(X(3),Y(1),5,INK);
TB('A',X(1)-13,Y(1)+16,INK,fs+2);TB('B',X(1)-13,Y(3)+2,INK,fs+2);TB('C',X(3)+10,Y(1)+16,INK,fs+2);
TB('(1) V = cte',X(1)+7,Y(1.45),RED,fs,'left');TB('(2) T = cte',X(1.9)+8,Y(3/1.9)-6,ORA2,fs,'left');TB('(3) p = cte',X(2),Y(1)+17,BLUE_D,fs);
var s=(t*.004)%1,P;if(s<1/3)P={x:X(1),y:Y(1+6*s)};else if(s<2/3){var w=1+6*(s-1/3);P={x:X(w),y:Y(3/w)};}else P={x:X(3-6*(s-2/3)),y:Y(1)};
DOT(P.x,P.y,6,VIOLET);
if(r>.4){ctx.globalAlpha=Math.min(1,(r-.4)/.4);tag('sens horaire : W > 0',X(2.55),Y(3.15),DGREEN,fs+1);tag('cycle : ΔU = 0 ⇒ Q = W > 0',X(2.55),Y(3.15)+fs*2.2,DGREEN,fs+1);ctx.globalAlpha=1;}}},
  {t:"Bain du nourrisson à 37 °C (examen)",
   s:2,
   st:"La baignoire d’un nourrisson contient <b>12 L</b> d’eau à <b>52 °C</b> : beaucoup trop chaud. Quel volume d’eau froide du robinet, à <b>14 °C</b>, dois-tu ajouter pour que le bain soit à <b>37 °C</b> ? On néglige les échanges avec la baignoire et l’air, et on prend la même masse volumique pour l’eau chaude et l’eau froide.<br><b>A.</b> 4,7 L<br><b>B.</b> 7,8 L<br><b>C.</b> 12,9 L<br><b>D.</b> 18,4 L",
   sol:"<b>B.</b> Chaleur cédée par l’eau chaude = chaleur reçue par l’eau froide. La capacité thermique massique (4 186 J/(kg·K)) apparaît des deux côtés et se simplifie :<br>m<sub>chaude</sub>·(52 − 37) = m<sub>froide</sub>·(37 − 14) ⇒ m<sub>froide</sub> = 12 kg × 15/23 = 7,83 kg, soit <b>7,8 L</b>.<br>Contrôle : 37 °C est plus proche de 52 °C que de 14 °C, il faut donc moins d’eau froide que d’eau chaude.<br>A : garde un volume total de 12 L, comme si on remplaçait de l’eau chaude au lieu d’en ajouter (12 × 15/38). C : oublie de soustraire 14 °C au dénominateur (12 × 15/14). D : inverse les deux écarts de température (12 × 23/15).",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.55,yb=H*.86,bw=Math.min(W*.62,H*1.35),bh=H*.4,yt=yb-bh;floor(W*.03,W*.97,yb+4);
ctx.fillStyle='#f4f7fb';ctx.strokeStyle=BLUE_D;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(cx-bw/2,yt);ctx.lineTo(cx+bw/2,yt);
ctx.quadraticCurveTo(cx+bw/2-bw*.04,yb,cx+bw/2-bw*.12,yb);ctx.lineTo(cx-bw/2+bw*.12,yb);ctx.quadraticCurveTo(cx-bw/2+bw*.04,yb,cx-bw/2,yt);ctx.closePath();ctx.fill();ctx.stroke();
var wy=yt+bh*.22,g=ctx.createLinearGradient(0,wy,0,yb);g.addColorStop(0,'rgba(226,75,74,.32)');g.addColorStop(1,'rgba(226,75,74,.12)');
ctx.save();ctx.beginPath();ctx.moveTo(cx-bw/2,yt);ctx.lineTo(cx+bw/2,yt);ctx.quadraticCurveTo(cx+bw/2-bw*.04,yb,cx+bw/2-bw*.12,yb);ctx.lineTo(cx-bw/2+bw*.12,yb);ctx.quadraticCurveTo(cx-bw/2+bw*.04,yb,cx-bw/2,yt);ctx.clip();
ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx-bw/2,wy);for(var x=cx-bw/2;x<=cx+bw/2;x+=6)ctx.lineTo(x,wy+Math.sin(x*.05+t*.08)*2);ctx.lineTo(cx+bw/2,yb);ctx.lineTo(cx-bw/2,yb);ctx.closePath();ctx.fill();ctx.restore();
var rx=cx-bw*.32,ry=H*.1;LN(W*.03,ry,rx,ry,'#8d949c',8);LN(rx,ry,rx,ry+H*.07,'#8d949c',8);ctx.fillStyle='#6f767e';ctx.fillRect(rx-12,ry-14,24,7);
ctx.strokeStyle='rgba(55,138,221,.75)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(rx,ry+H*.07);ctx.lineTo(rx,wy);ctx.stroke();
for(var i=0;i<4;i++){var yy=ry+H*.07+((t*2.2+i*23)%Math.max(10,wy-ry-H*.07));DOT(rx+2,yy,2.2,'#dcecfb');}
var dx=cx+bw*.12+Math.sin(t*.03)*bw*.06,dy=wy-4;ctx.fillStyle='#f5c518';ctx.strokeStyle='#b8900a';ctx.lineWidth=1.4;
ctx.beginPath();ctx.ellipse(dx,dy,15,9,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(dx+10,dy-10,7,0,7);ctx.fill();ctx.stroke();
ctx.fillStyle=ORA2;ctx.beginPath();ctx.moveTo(dx+16,dy-11);ctx.lineTo(dx+23,dy-9);ctx.lineTo(dx+16,dy-7);ctx.fill();DOT(dx+11,dy-12,1.4,INK);
thm(cx+bw*.36,yb-12,bh*.75,r>0?.37+.15*(1-r):.52,RED);
tag('12 L à 52 °C',cx-bw*.02,wy+bh*.42,DRED,fs+1);tag('robinet : 14 °C',rx+(m?W*.17:W*.12),ry+H*.04,BLUE_D,fs);
tag(r>.5?'37 °C ✓':'objectif : 37 °C',cx+bw*.36,yt-14,r>.5?DGREEN:INK,fs);}},
  {t:"Compresseur d’atelier : l’eau à purger dans la cuve (examen)",
   s:4,
   st:"Le compresseur d’un atelier aspire l’air ambiant (<b>22 °C</b>, <b>101 kPa</b>, humidité relative <b>55 %</b>) et le refoule dans une cuve de <b>10,0 L</b>. À la fin, la cuve contient tout l’air qui occupait <b>60,0 L</b> dans l’atelier ; on attend qu’elle revienne à 22 °C. La vapeur d’eau sature, à 22 °C, dès que sa pression atteint <b>2,64 kPa</b>. On traite l’air sec et la vapeur comme des gaz parfaits (R = 8,314 J/(mol·K), M(H₂O) = 18,0 g/mol) et on néglige le volume de l’eau liquide.<br><b>(a)</b> Quelle masse d’eau liquide faudra-t-il purger au fond de la cuve ?<br><b>(b)</b> On ouvre ensuite la vanne : l’air qui sort se détend jusqu’à 101 kPa, toujours à 22 °C. Quelle est son humidité relative ?<br><b>(c)</b> Quel volume d’air de l’atelier peut-on, au plus, refouler dans la cuve sans qu’il s’y dépose de l’eau ?",
   sol:"<b>(a)</b> Dans l’atelier, p<sub>vap</sub> = 0,55 × 2,64 = 1,452 kPa. Vapeur aspirée : n₀ = pV/(RT) = 1 452 × 60,0·10⁻³/(8,314 × 295,15) = 3,550·10⁻² mol (0,639 g). Sans condensation, serrée dans 10,0 L, sa pression vaudrait 6 × 1,452 = 8,71 kPa : impossible, elle ne peut pas dépasser 2,64 kPa à 22 °C. La cuve ne garde donc que n₁ = 2 640 × 10,0·10⁻³/(8,314 × 295,15) = 1,076·10⁻² mol (0,194 g) de vapeur ; le reste se condense : 2,474·10⁻² mol × 18,0 g/mol = <b>0,445 g</b> d’eau à purger. Température en kelvins obligatoire : en °C, on trouverait 13 fois plus.<br><b>(b)</b> Dans la cuve : vapeur saturante 2,64 kPa, air sec 6 × (101 − 1,452) = 597,3 kPa, total 599,9 kPa. En sortant, le mélange garde sa composition : chaque pression partielle est multipliée par 101/599,9. p<sub>vap</sub> = 2,64 × 101/599,9 = 0,444 kPa, soit une humidité relative de 0,444/2,64 = <b>16,8 %</b> (environ 100 %/6). L’air comprimé puis détendu est sec : son eau est restée au fond de la cuve.<br><b>(c)</b> L’eau commence à se déposer quand la vapeur atteint 2,64 kPa dans la cuve (Boyle-Mariotte, 22 °C) : 1,452 × V = 2,64 × 10,0 ⇒ V = <b>18,2 L</b>.<br>Pièges : croire que toute la vapeur aspirée se condense (0,639 g) ; garder 55 % ou 100 % en (b) ; inverser le rapport en (c) (10,0 × 0,55 = 5,5 L).",
   num:[{"q": "(a) Masse d’eau à purger", "v": 0.445, "u": "g", "tol": 0.02, "p": {"0.639": "concept", "5.98": "unites"}}, {"q": "(b) Humidité relative de l’air qui sort", "v": 16.8, "u": "%", "tol": 0.02, "p": {"55": "concept", "100": "concept"}}, {"q": "(c) Volume d’air maximal sans dépôt d’eau", "v": 18.2, "u": "L", "tol": 0.02, "p": {"5.5": "formule"}}],
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var cx=W*.55,tw=Math.min(W*.5,H*1.25),th=Math.min(H*.28,tw*.4),cy=H*.6,x0=cx-tw/2,x1=cx+tw/2,yb=H*.92;floor(W*.03,W*.97,yb);LN(x0+tw*.2,cy+th/2-4,x0+tw*.16,yb,'#59616a',5);LN(x1-tw*.2,cy+th/2-4,x1-tw*.16,yb,'#59616a',5);var g=ctx.createLinearGradient(0,cy-th/2,0,cy+th/2);g.addColorStop(0,'#d9705f');g.addColorStop(.3,'#f4b2a5');g.addColorStop(1,'#93372a');ctx.fillStyle=g;ctx.strokeStyle='#7a2a20';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x0,cy-th/2,tw,th,th/2);ctx.fill();ctx.stroke();var ix0=x0+th*.4,ix1=x1-th*.4,iy0=cy-th*.34,iy1=cy+th*.34;ctx.fillStyle='rgba(244,248,252,.96)';ctx.beginPath();ctx.roundRect(ix0,iy0,ix1-ix0,iy1-iy0,6);ctx.fill();var wh=(iy1-iy0)*(.1+.08*r);ctx.fillStyle='rgba(55,138,221,.55)';ctx.fillRect(ix0+3,iy1-wh,ix1-ix0-6,wh-2);for(var i=0;i<28;i++){var fx=((i*37)%100)/100,fy=((i*61+13)%100)/100,x=ix0+6+fx*(ix1-ix0-12)+Math.sin(t*.09+i)*3,y=iy0+5+fy*(iy1-iy0-wh-10)+Math.cos(t*.08+i*1.3)*2;DOT(x,y,i%5===0?2.8:2,i%5===0?BLUE:'#9aa3ad');}for(var j=0;j<3;j++){var f2=(t*.015+j/3)%1;DOT(ix0+(ix1-ix0)*(.25+.25*j),iy0+4+(iy1-iy0-wh-6)*f2,2.2,BLUE_D);}LN(cx,cy+th/2,cx,cy+th/2+H*.05,'#59616a',5);ctx.fillStyle='#59616a';ctx.fillRect(cx-8,cy+th/2+H*.05-4,16,8);TB('purge',cx+12,cy+th/2+H*.05+4,GREY,fs-1,'left');var mx=x0+tw*.25,my=cy-th/2,mw=tw*.26,mh=th*.6;ctx.fillStyle='#3e4650';ctx.beginPath();ctx.roundRect(mx-mw/2,my-mh,mw,mh,6);ctx.fill();var fr=mh*.36,fxc=mx-mw*.18,fyc=my-mh*.5;ctx.strokeStyle='#cfd5dc';ctx.lineWidth=2;ctx.beginPath();ctx.arc(fxc,fyc,fr,0,7);ctx.stroke();for(var k=0;k<3;k++){var a=t*.3+k*2.09;LN(fxc,fyc,fxc+Math.cos(a)*fr*.85,fyc+Math.sin(a)*fr*.85,'#cfd5dc',3);}var gx=x1-tw*.22,gr=Math.max(9,th*.2),gy=my-gr-8;LN(gx,my,gx,gy+gr,'#59616a',4);ctx.fillStyle='#fff';ctx.strokeStyle='#59616a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(gx,gy,gr,0,7);ctx.fill();ctx.stroke();var an=Math.PI*.8+Math.PI*1.1;LN(gx,gy,gx+Math.cos(an)*gr*.72,gy+Math.sin(an)*gr*.72,RED,2);DOT(gx,gy,2.4,INK);for(var q=0;q<7;q++){var s=(t*.008+q/7)%1,ax=W*.03+s*(mx-mw/2-W*.03-4),ay=fyc+Math.sin(s*7+q*1.7)*mh*.45;DOT(ax,ay,2.4,'rgba(55,138,221,'+(.25+.65*s)+')');}LN(x1-2,cy-th*.1,x1+W*.035,cy-th*.1,'#59616a',5);tag('atelier : 22 °C · 101 kPa · HR 55 %',W*.5,H*.07,BLUE_D,fs+1);tag('air de 60,0 L',W*.1,fyc-mh*.75,INK,fs);tag('cuve 10,0 L',cx+tw*.04,cy+th/2+H*.05+fs+9,INK,fs);if(r>0){ctx.globalAlpha=Math.min(1,r*1.5);A(x1+W*.035,cy-th*.1,W*.06,0,GREEN,'',2.4);tag('eau à purger : 0,445 g',cx,iy0-fs-4,DGREEN,fs+1);tag('air sorti : HR ≈ 17 %',Math.min(W-62,x1+W*.02),cy+th*.55,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Barre d’acier qui rayonne 81 fois plus (examen)",
   s:2,
   st:"Un ferronnier prend une barre d’acier restée dans son atelier à <b>20 °C</b> et la chauffe dans sa forge. À quelle température la barre émet-elle <b>81 fois plus</b> de puissance rayonnée par mètre carré qu’à 20 °C ? (L’émissivité de l’acier est supposée constante.)<br><b>A.</b> 606 °C<br><b>B.</b> 60 °C<br><b>C.</b> 879 °C<br><b>D.</b> 23 472 °C",
   sol:"<b>A.</b> Loi de Stefan-Boltzmann : la puissance émise par mètre carré vaut eσT⁴, avec T en kelvins. Un rapport 81 = 3⁴ ⇒ T/T₀ = 3 ⇒ T = 3 × 293,15 = 879,45 K, soit <b>606 °C</b> (la barre commence à rougeoyer).<br>B : prend la racine quatrième sur la température en °C (3 × 20 °C). C : trouve la bonne valeur en kelvins mais l’écrit en °C. D : oublie la puissance 4 (81 × 293,15 K = 23 745 K, soit 23 472 °C).",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function hd(x,y,ux,uy,c,s){s=s||8;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+ux*s,y+uy*s);ctx.lineTo(x-uy*s*.6,y+ux*s*.6);ctx.lineTo(x+uy*s*.6,y-ux*s*.6);ctx.closePath();ctx.fill();}function wv(x1,y1,x2,y2,c,w){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(var i=0;i<=48;i++){var s=i/48*(L-9),a=Math.sin(s*.33-t*.18)*4;var X=x1+ux*s-uy*a,Y=y1+uy*s+ux*a;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();hd(x2-ux*9,y2-uy*9,ux,uy,c,8);}
var y=H*.62,bw=W*.3,bh=Math.max(12,H*.06),xl=W*.06,xr=W*.58;
floor(W*.03,W*.97,H*.9);
ctx.fillStyle='#8a6a4a';ctx.fillRect(xl-6,y+bh/2,bw+12,8);LN(xl+6,y+bh/2+8,xl+6,H*.9,'#8a6a4a',5);LN(xl+bw-6,y+bh/2+8,xl+bw-6,H*.9,'#8a6a4a',5);
var g1=ctx.createLinearGradient(0,y-bh/2,0,y+bh/2);g1.addColorStop(0,'#c5cbd2');g1.addColorStop(.5,'#eef1f4');g1.addColorStop(1,'#8f98a2');
ctx.fillStyle=g1;ctx.beginPath();ctx.roundRect(xl,y-bh/2,bw,bh,3);ctx.fill();
ctx.fillStyle='#3d3d3a';ctx.beginPath();ctx.moveTo(xr+bw*.15,y+bh/2);ctx.lineTo(xr+bw*.85,y+bh/2);ctx.lineTo(xr+bw*.75,y+bh/2+H*.08);ctx.lineTo(xr+bw*.62,y+bh/2+H*.08);
ctx.lineTo(xr+bw*.62,H*.9);ctx.lineTo(xr+bw*.38,H*.9);ctx.lineTo(xr+bw*.38,y+bh/2+H*.08);ctx.lineTo(xr+bw*.25,y+bh/2+H*.08);ctx.closePath();ctx.fill();
var fl=.85+.15*Math.sin(t*.2),g2=ctx.createLinearGradient(0,y-bh/2,0,y+bh/2);g2.addColorStop(0,'#ffb347');g2.addColorStop(.5,'#ff6a2a');g2.addColorStop(1,'#b3261e');
ctx.save();ctx.shadowColor='rgba(255,90,30,'+(.8*fl)+')';ctx.shadowBlur=22;ctx.fillStyle=g2;ctx.beginPath();ctx.roundRect(xr,y-bh/2,bw,bh,3);ctx.fill();ctx.restore();
wv(xl+bw*.5,y-bh/2-4,xl+bw*.5,y-bh/2-H*.12,'#c5a0a0',1.4);
for(var i=0;i<4;i++){var a=-Math.PI/2+(i-1.5)*.32,x0=xr+bw*(.2+.2*i);wv(x0,y-bh/2-4,x0+Math.cos(a)*H*.22,y-bh/2-4+Math.sin(a)*H*.22,RED,2.6);}
tag('20 °C',xl+bw/2,y+bh/2+H*.1,BLUE_D,fs+1);tag(r>.4?'≈ 606 °C (879 K)':'θ = ?',xr+bw/2,H*.14,r>.4?DGREEN:DRED,fs+2);
tag('× 81 par m²',W*.5,y-bh/2-H*.2,ORA2,fs+1);A(xl+bw+8,y,xr-xl-bw-16,0,GREY,'',2);}},
  {t:"Cloison rompue : un gaz parfait envahit le vide (examen)",
   s:3,
   st:"Un récipient rigide, aux parois parfaitement isolantes, est partagé en deux compartiments égaux par une cloison. L’un contient <b>0,40 mol</b> d’un gaz parfait à <b>300 K</b> ; l’autre est vide. La cloison cède : le gaz envahit tout le récipient, puis s’immobilise. Entre l’état initial et l’état final, laquelle de ces affirmations est correcte ? (R = 8,314 J/(mol·K))<br><b>A.</b> La température du gaz a baissé, puisqu’il s’est détendu.<br><b>B.</b> Son entropie n’a pas changé, puisqu’il n’a reçu aucune chaleur.<br><b>C.</b> Son énergie interne et sa température n’ont pas changé, et son entropie a augmenté d’environ 2,3 J/K.<br><b>D.</b> Il a fourni un travail nRT·ln 2 ≈ 690 J, puisque son volume a doublé.",
   sol:"<b>C.</b> Parois isolantes : Q = 0. Le gaz se détend dans le vide : rien ne lui résiste, il ne pousse aucun piston, donc W = 0. Premier principe : ΔU = Q − W = 0. L’énergie interne d’un gaz parfait ne dépend que de T : la température reste 300 K.<br>L’entropie est une fonction d’état : on la calcule sur un chemin réversible qui relie les mêmes états, ici une isotherme à 300 K de V à 2V : ΔS = nR·ln 2 = 0,40 × 8,314 × 0,693 = <b>2,3 J/K</b> > 0. La transformation est irréversible : le gaz ne retourne jamais seul dans son compartiment. Pendant la détente, le gaz n’est pas à l’équilibre (sa pression et sa température n’y sont pas définies) : on ne raisonne que sur l’état initial et l’état final.<br>A : un gaz qui se détend sans échange de chaleur se refroidit quand il fournit du travail (il pousse un piston) ; ici, il n’en fournit aucun. B : ΔS = Q/T ne vaut que pour une transformation réversible ; pour une transformation irréversible, ΔS > Q/T, donc ici ΔS > 0. D : nRT·ln 2 est le travail d’une détente isotherme réversible, contre un piston ; dans le vide, le gaz ne fournit aucun travail.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var x0=W*.1,x1=W*.9,y0=H*.24,y1=H*.78,mid=(x0+x1)/2,ep=Math.max(8,W*.018);ctx.fillStyle='#efe4cf';ctx.fillRect(x0-ep,y0-ep,x1-x0+2*ep,y1-y0+2*ep);for(var h=x0-ep;h<x1+ep-4;h+=8){LN(h,y0-ep,h+ep*.8,y0,'#d4c3a1',1);LN(h,y1,h+ep*.8,y1+ep,'#d4c3a1',1);}ctx.fillStyle='#fbfcfe';ctx.fillRect(x0,y0,x1-x0,y1-y0);ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.strokeRect(x0,y0,x1-x0,y1-y0);var cyc=(t%420)/420,k=cyc<.3?0:cyc<.75?(cyc-.3)/.45:1;k=k*k*(3-2*k);if(r>0)k=Math.max(k,Math.min(1,r*1.4));var al=r>0?1:cyc>.95?1-(cyc-.95)/.05:cyc<.03?cyc/.03:1;if(k===0){LN(mid,y0,mid,y1,'#59616a',4);}else{ctx.globalAlpha=Math.max(0,1-k*4);LN(mid,y0,mid,(y0+y1)/2-14,'#59616a',4);LN(mid,(y0+y1)/2+14,mid,y1,'#59616a',4);ctx.globalAlpha=1;}ctx.globalAlpha=al;for(var i=0;i<34;i++){var fx=((i*37+11)%100)/100,fy=((i*53+7)%100)/100,x=x0+7+fx*((mid-x0-14)+k*(x1-mid))+Math.sin(t*.13+i*1.9)*3,y=y0+7+fy*(y1-y0-14)+Math.cos(t*.11+i)*3;DOT(x,y,2.6,VIOLET);}ctx.globalAlpha=1;if(k<.35){ctx.globalAlpha=1-k/.35;TB('vide',(mid+x1)/2,(y0+y1)/2+5,GREY,fs+3);ctx.globalAlpha=1;}tag('0,40 mol · 300 K',(x0+mid)/2,y0+fs+6,VIO_D,fs);if(r===0&&cyc>=.3&&cyc<.45)tag('la cloison cède',mid,y0-ep-fs-2,DRED,fs+1);TB('parois isolantes, récipient rigide',W*.5,y1+ep+fs+8,ORANGE,fs);if(r>0){ctx.globalAlpha=Math.min(1,r*1.5);tag('W = 0 · Q = 0 ⇒ ΔU = 0 : T reste 300 K',W*.5,y0-ep-fs-2,DGREEN,fs+1);tag('ΔS = nR·ln 2 ≈ 2,3 J/K',W*.5,(y0+y1)/2,DGREEN,fs+1);ctx.globalAlpha=1;}}},
  {t:"CO₂ au-delà de 31 °C : liquide ou gaz ? (examen)",
   s:2,
   st:"Le point critique du dioxyde de carbone se situe à <b>31,0 °C</b> et <b>73,8 bar</b>. Dans une usine de décaféination, on comprime lentement du CO₂ gazeux maintenu à <b>40 °C</b> jusqu’à <b>200 bar</b>. Que se passe-t-il ?<br><b>A.</b> Sa masse volumique augmente continûment, sans jamais deux phases séparées : liquide et gaz ne se distinguent plus.<br><b>B.</b> Il se liquéfie dès que la pression dépasse 73,8 bar : on voit apparaître une surface liquide.<br><b>C.</b> Il passe directement à l’état solide, comme de la neige carbonique.<br><b>D.</b> Rien de particulier : au-dessus de 31,0 °C, il reste un gaz parfait, quelle que soit la pression.",
   sol:"<b>A.</b> Le point critique termine la courbe de vaporisation. Au-delà de la température critique, il n’y a plus de changement d’état liquide-gaz : aucune surface de séparation n’apparaît, le fluide devient simplement de plus en plus dense. C’est un fluide supercritique, ici un très bon solvant de la caféine.<br>B : traite la pression critique comme une pression de liquéfaction ; une surface liquide n’apparaît qu’en dessous de 31,0 °C, quand la pression atteint la pression de vapeur saturante. C : passer au solide demanderait de refroidir fortement. D : à 200 bar, le fluide est si dense qu’il s’écarte nettement du modèle du gaz parfait.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var ox=W*.12,oy=H*.88,gw=W*.82,gh=H*.78;function X(u){return ox+gw*u;}function Y(v){return oy-gh*v;}
LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('T',ox+gw-4,oy+17,GREY,fs+1);TB('p',ox-12,oy-gh+10,GREY,fs+1);
var tp={x:.3,y:.22},C={x:.62,y:.62},xs=.76;
if(r>0){ctx.globalAlpha=.25*r;ctx.fillStyle=VIOLET;ctx.fillRect(X(C.x),Y(1),X(1)-X(C.x),Y(C.y)-Y(1));ctx.globalAlpha=1;
 TB('fluide',X(.9),Y(.8),VIO_D,fs+1);TB('supercritique',X(.9),Y(.8)+fs+4,VIO_D,fs+1);}
ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(X(.04),Y(.03));ctx.quadraticCurveTo(X(.2),Y(.06),X(tp.x),Y(tp.y));ctx.stroke();
ctx.beginPath();ctx.moveTo(X(tp.x),Y(tp.y));ctx.lineTo(X(.36),Y(.98));ctx.stroke();
ctx.beginPath();ctx.moveTo(X(tp.x),Y(tp.y));ctx.quadraticCurveTo(X(.5),Y(.3),X(C.x),Y(C.y));ctx.stroke();
DOT(X(tp.x),Y(tp.y),4.5,INK);DOT(X(C.x),Y(C.y),6,RED);
LN(X(C.x),Y(C.y),X(C.x),oy,'#d7dbe0',1,[4,4]);LN(ox,Y(C.y),X(C.x),Y(C.y),'#d7dbe0',1,[4,4]);
T('31,0 °C',X(C.x)+4,oy+14,DRED,fs,'right');T('73,8 bar',ox+4,Y(C.y)-5,DRED,fs,'left');tag('point critique',X(C.x)-W*.06,Y(C.y)-16,DRED,fs);
TB('solide',X(.16),Y(.55),GREY,fs+1);TB('liquide',X(.44),Y(.45),BLUE_D,fs+1);TB('gaz',X(.5),Y(.1),GREY,fs+1);
LN(X(xs),Y(.08),X(xs),Y(.95),GREEN,2.6);var s=(t*.005)%1;DOT(X(xs),Y(.08+.87*s),6,GREEN);A(X(xs),Y(.5),0,-gh*.1,GREEN,'',2.6);
T('40 °C',X(xs)-4,oy+14,DGREEN,fs,'left');TB('compression',X(xs)+6,Y(.3),DGREEN,fs,'left');TB('200 bar',X(xs)+6,Y(.95)+4,DGREEN,fs,'left');}},
  {t:"Secouer un thermos : qu’est-ce qui change U ? (examen)",
   s:1,
   st:"Tu fermes un thermos à moitié rempli d’eau (parois parfaitement isolantes, volume rigide) et tu le secoues vigoureusement pendant plusieurs minutes. La température de l’eau monte un peu. Qu’est-ce qui a fait augmenter l’énergie interne de l’eau ?<br><b>A.</b> Le travail que tu as fourni à l’eau en l’agitant.<br><b>B.</b> La chaleur de tes mains, transmise à travers les parois.<br><b>C.</b> La hausse de température elle-même : c’est elle qui fait monter l’énergie interne.<br><b>D.</b> Rien : sans échange de chaleur, l’énergie interne ne peut pas varier.",
   sol:"<b>A.</b> Premier principe : ΔU = Q − W, avec Q la chaleur reçue et W le travail fourni par le système (un travail reçu compte donc positivement). Les parois isolantes imposent Q = 0 ; l’énergie interne augmente uniquement grâce au travail que tu fournis : les frottements dans l’eau agitée le transforment en agitation thermique (c’est l’expérience de Joule).<br>B : exclue par l’isolation. C : confond une variable d’état (la température, qui monte parce que U augmente) avec un échange d’énergie. D : oublie le travail, l’autre manière de modifier U.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.42,cy=H*.52,hb=Math.min(H*.66,W*.9),wb=hb*.38,a=Math.sin(t*.25)*.22;
ctx.save();ctx.translate(cx,cy);ctx.rotate(a);
var g=ctx.createLinearGradient(-wb/2,0,wb/2,0);g.addColorStop(0,'#3e5c7a');g.addColorStop(.45,'#8fb3d6');g.addColorStop(1,'#2f4b66');
ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-wb/2,-hb/2+hb*.12,wb,hb*.88,12);ctx.fill();
ctx.fillStyle='#2b3a49';ctx.beginPath();ctx.roundRect(-wb*.38,-hb/2,wb*.76,hb*.14,6);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.88)';ctx.beginPath();ctx.roundRect(-wb/2+7,-hb/2+hb*.16,wb-14,hb*.8,8);ctx.fill();
ctx.save();ctx.beginPath();ctx.roundRect(-wb/2+7,-hb/2+hb*.16,wb-14,hb*.8,8);ctx.clip();
ctx.fillStyle='rgba(55,138,221,.45)';ctx.beginPath();var yl=hb*.1;ctx.moveTo(-wb,yl);for(var x=-wb/2;x<=wb/2;x+=4)ctx.lineTo(x,yl+Math.sin(x*.12+t*.5)*6-a*x*.8);ctx.lineTo(wb,hb);ctx.lineTo(-wb,hb);ctx.closePath();ctx.fill();
for(var i=0;i<6;i++)DOT(-wb*.3+i*wb*.12,yl+20+Math.sin(t*.3+i)*8,2,'#fff');ctx.restore();ctx.restore();
ctx.strokeStyle=ORA2;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(cx,cy,hb*.62,-2.6,-2.0);ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,hb*.62,-1.15,-.55);ctx.stroke();
TB('on secoue',cx,cy-hb*.62-8,ORA2,fs+1);
thm(W*.82,H*.78,H*.5,.45+.1*Math.max(r,0),RED);TB('θ monte',W*.82,H*.9,DRED,fs);
tag('parois isolantes, volume rigide',W*.42,H*.95,INK,fs);
if(r>.4)tag('W reçu > 0 , Q = 0',W*.82,H*.14,DGREEN,fs);}},
  {t:"Bougies : paraffine fondue versée dans l’eau (examen)",
   s:4,
   st:"Pour fabriquer des bougies, on verse <b>150 g</b> de paraffine liquide à <b>85 °C</b> dans un bac en verre qui contient <b>1,00 kg</b> d’eau à <b>15 °C</b>. Le bac a une capacité thermique de <b>350 J/K</b> et on néglige les échanges avec l’air. Paraffine : elle se solidifie à 58 °C ; chaleur latente de fusion 200 kJ/kg ; capacité thermique massique 2 900 J/(kg·K) à l’état liquide et 2 100 J/(kg·K) à l’état solide. Eau : c = 4 186 J/(kg·K).<br><b>(a)</b> Quelle énergie la paraffine cède-t-elle pour devenir entièrement solide à 58 °C ?<br><b>(b)</b> À quelle température tout le contenu du bac se stabilise-t-il ? Vérifie que l’hypothèse « toute la paraffine est solide » tient.<br><b>(c)</b> Quelle masse d’eau à 15 °C faudrait-il au minimum dans le même bac pour que toute la paraffine se solidifie ?",
   sol:"<b>(a)</b> Refroidir le liquide de 85 à 58 °C : 0,150 × 2 900 × 27 = 11 745 J ; se solidifier : 0,150 × 200 000 = 30 000 J. Total : <b>41 745 J ≈ 41,7 kJ</b>.<br><b>(b)</b> L’eau et le bac peuvent absorber (1,00 × 4 186 + 350) × (58 − 15) = 195 048 J avant d’atteindre 58 °C : c’est plus que 41 745 J, donc toute la paraffine se solidifie et θ<sub>f</sub> < 58 °C. Bilan (chaleur cédée = chaleur reçue) :<br>41 745 + 0,150 × 2 100 × (58 − θ) = 4 536 × (θ − 15) ⇒ θ = (41 745 + 18 270 + 68 040)/4 851 = <b>26,4 °C</b>, bien en dessous de 58 °C : l’hypothèse est cohérente.<br><b>(c)</b> Cas limite : la paraffine finit tout juste solide à 58 °C, sans refroidir davantage. (m·4 186 + 350) × 43 = 41 745 ⇒ m = (970,8 − 350)/4 186 = 0,1483 kg ≈ <b>148 g</b>. Oublier le bac donnerait 232 g.",
   num:[{"q": "(a) Énergie cédée jusqu’à l’état solide à 58 °C", "v": 41.745, "u": "kJ", "tol": 0.02, "p": {"30": "concept", "11.74": "concept"}}, {"q": "(b) Température finale", "v": 26.4, "u": "°C", "tol": 0.02, "p": {"27.3": "concept", "20.2": "concept"}}, {"q": "(c) Masse d’eau minimale", "v": 148.3, "u": "g", "tol": 0.02, "p": {"232": "concept"}}],
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var tx=W*.5,tw=Math.min(W*.6,H*1.4),tb=H*.9,th=H*.3,tt=tb-th;floor(W*.03,W*.97,tb+4);
var g=ctx.createLinearGradient(0,tt,0,tb);g.addColorStop(0,'rgba(55,138,221,.25)');g.addColorStop(1,'rgba(55,138,221,.4)');
ctx.fillStyle=g;ctx.fillRect(tx-tw/2,tt+th*.25,tw,th*.75);
var wl=r>0?(r>.5?'#f3e2a6':'#f6c453'):'#f6c453';ctx.fillStyle=wl;ctx.beginPath();ctx.ellipse(tx-tw*.1,tt+th*.25,tw*.22,6,0,0,7);ctx.fill();
ctx.strokeStyle='rgba(120,140,160,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx-tw/2,tt);ctx.lineTo(tx-tw/2,tb);ctx.lineTo(tx+tw/2,tb);ctx.lineTo(tx+tw/2,tt);ctx.stroke();
ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=3;LN(tx-tw/2+6,tt+8,tx-tw/2+6,tb-8,'rgba(255,255,255,.9)',3);
var px=tx-tw*.12,py=H*.18;ctx.save();ctx.translate(px,py);ctx.rotate(.55);ctx.fillStyle='#7f8790';ctx.beginPath();ctx.roundRect(-W*.1,-H*.07,W*.14,H*.1,5);ctx.fill();
LN(-W*.1,-H*.02,-W*.2,-H*.04,'#5c636b',6);ctx.restore();
ctx.strokeStyle='#f0b429';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(px+W*.035,py+H*.04);ctx.quadraticCurveTo(px+W*.05,py+H*.12,tx-tw*.1,tt+th*.25);ctx.stroke();
for(var i=0;i<3;i++){var f=((t*.03+i/3)%1);DOT(px+W*.04+f*W*.02,py+H*.05+f*(tt+th*.25-py-H*.05),3.2,'#f6c453');}
thm(tx+tw*.38,tb-10,th*.85,.25+.1*r,RED);
tag('150 g de paraffine, 85 °C',px+(m?W*.14:W*.24),py-H*.08,ORANGE,fs);tag('1,00 kg d’eau, 15 °C',tx,tb-th*.25,BLUE_D,fs);
tag('bac : 350 J/K',tx-tw*.32,tt-12,GREY,fs);
if(r>.4)tag('θ ≈ 26,4 °C',tx+tw*.38,tt-14,DGREEN,fs+1);}},
  {t:"Même chaleur, deux récipients d’hélium (examen)",
   s:2,
   st:"Deux échantillons identiques d’hélium (gaz parfait monoatomique) reçoivent chacun la même quantité de chaleur. Le premier est dans un récipient rigide ; le second est sous un piston libre, à pression constante. Que peux-tu dire de leurs élévations de température ?<br><b>A.</b> Elles sont égales, puisque les deux gaz reçoivent la même chaleur.<br><b>B.</b> Le gaz sous le piston s’échauffe 5/3 fois plus que celui du récipient rigide.<br><b>C.</b> Le gaz du récipient rigide s’échauffe 7/5 fois plus que celui sous le piston.<br><b>D.</b> Le gaz du récipient rigide s’échauffe 5/3 fois plus que celui sous le piston.",
   sol:"<b>D.</b> À volume constant : Q = n·C<sub>v</sub>·ΔT<sub>V</sub> avec C<sub>v</sub> = 3R/2. À pression constante : Q = n·C<sub>p</sub>·ΔT<sub>p</sub> avec C<sub>p</sub> = C<sub>v</sub> + R = 5R/2 (relation de Mayer). D’où ΔT<sub>V</sub>/ΔT<sub>p</sub> = C<sub>p</sub>/C<sub>v</sub> = 5/3 : sous le piston, une partie de la chaleur sert à pousser le piston (travail) au lieu de chauffer le gaz.<br>A : oublie ce travail. B : inverse le rapport. C : utilise 7/5, le rapport valable pour un gaz diatomique (comme l’air), pas pour l’hélium.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var yb=H*.62,s=Math.min(W*.24,H*.36),x1=W*.27,x2=W*.73;
function flame(x,y){var k=1+.12*Math.sin(t*.3+x);ctx.fillStyle='rgba(255,140,40,.85)';ctx.beginPath();ctx.moveTo(x-s*.18,y);ctx.quadraticCurveTo(x-s*.12,y-s*.26*k,x,y-s*.4*k);ctx.quadraticCurveTo(x+s*.12,y-s*.26*k,x+s*.18,y);ctx.fill();
 ctx.fillStyle='rgba(55,138,221,.7)';ctx.beginPath();ctx.moveTo(x-s*.08,y);ctx.quadraticCurveTo(x,y-s*.2*k,x+s*.08,y);ctx.fill();}
function gas(x,y0,y1,w){for(var i=0;i<16;i++){var fx=((i*37)%100)/100,fy=((i*59+11)%100)/100;DOT(x-w/2+6+fx*(w-12)+Math.sin(t*.1+i)*2,y0+6+fy*(y1-y0-12)+Math.cos(t*.09+i)*2,2.4,ORA2);}}
ctx.fillStyle='rgba(216,90,48,.07)';ctx.fillRect(x1-s/2,yb-s*.8,s,s*.8);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.strokeRect(x1-s/2,yb-s*.8,s,s*.8);gas(x1,yb-s*.8,yb,s);
var pz=yb-s*.8-s*.12*r;ctx.fillStyle='rgba(216,90,48,.07)';ctx.fillRect(x2-s/2,pz,s,yb-pz);
LN(x2-s/2,yb-s*1.15,x2-s/2,yb,INK,3);LN(x2+s/2,yb-s*1.15,x2+s/2,yb,INK,3);LN(x2-s/2,yb,x2+s/2,yb,INK,3);
ctx.fillStyle='#b9c0c8';ctx.fillRect(x2-s/2+2,pz-10,s-4,10);gas(x2,pz,yb,s);
flame(x1,yb+s*.42);flame(x2,yb+s*.42);A(x1,yb+s*.02,0,-s*.18,RED,'',2.4);A(x2,yb+s*.02,0,-s*.18,RED,'',2.4);
TB('Q',x1+12,yb-s*.08,DRED,fs+1,'left');TB('Q',x2+12,yb-s*.08,DRED,fs+1,'left');
TB('récipient rigide',x1,H*.1,INK,fs+1);TB('piston libre (p constante)',x2,H*.1,INK,fs+1);
if(r>.4){tag('ΔT × 5/3',x1,yb-s*.4,DGREEN,fs+1);tag('ΔT',x2,yb-s*.4,DGREEN,fs+1);A(x2+s*.6,pz+6,0,-s*.1,GREEN,'',2.2);}
else{tag('ΔT = ?',x1,yb-s*.4,INK,fs+1);tag('ΔT = ?',x2,yb-s*.4,INK,fs+1);}
TB('hélium',x1,yb+s*.62,GREY,fs);TB('hélium',x2,yb+s*.62,GREY,fs);}},
  {t:"Deux chemins entre deux états : quelle chaleur ? (examen)",
   s:3,
   st:"Un gaz parfait passe de l’état A (<b>1,2 bar ; 2,0 L</b>) à l’état C (<b>2,0 bar ; 5,0 L</b>) par deux chemins. Chemin ABC : il se dilate à pression constante jusqu’à 5,0 L, puis on le chauffe à volume constant jusqu’à 2,0 bar. Chemin ADC : on le chauffe d’abord à volume constant jusqu’à 2,0 bar, puis il se dilate à pression constante jusqu’à 5,0 L. Par le chemin ABC, le gaz reçoit <b>1 500 J</b> de chaleur. Quelle chaleur reçoit-il par le chemin ADC ?<br><b>A.</b> 1 140 J<br><b>B.</b> 1 260 J<br><b>C.</b> 1 500 J<br><b>D.</b> 1 740 J",
   sol:"<b>D.</b> Travail fourni par le gaz = aire sous le chemin dans le diagramme p-V ; seules les étapes à pression constante en fournissent.<br>ABC : W = 1,2·10⁵ Pa × 3,0·10⁻³ m³ = 360 J. ADC : W = 2,0·10⁵ Pa × 3,0·10⁻³ m³ = 600 J.<br>L’énergie interne est une fonction d’état : ΔU = Q − W = 1 500 − 360 = 1 140 J, la même par les deux chemins. Donc Q<sub>ADC</sub> = ΔU + W<sub>ADC</sub> = 1 140 + 600 = <b>1 740 J</b> : le chemin qui passe par la haute pression fournit plus de travail, il demande donc plus de chaleur.<br>A : donne ΔU au lieu de la chaleur. B : se trompe de signe dans le premier principe (ΔU = Q + W = 1 860 J, puis 1 860 − 600). C : traite la chaleur comme une fonction d’état.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var ox=W*.14,oy=H*.84,gw=W*.78,gh=H*.72;function X(v){return ox+gw*v/6.4;}function Y(q){return oy-gh*q/2.6;}ctx.strokeStyle='#eef0f3';ctx.lineWidth=1;for(var v=1;v<=6;v++){ctx.beginPath();ctx.moveTo(X(v),oy);ctx.lineTo(X(v),oy-gh);ctx.stroke();}for(var q=.4;q<=2.41;q+=.4){ctx.beginPath();ctx.moveTo(ox,Y(q));ctx.lineTo(ox+gw,Y(q));ctx.stroke();}LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('V (L)',ox+gw,oy+18,GREY,fs,'right');TB('p (bar)',ox+4,oy-gh-4,GREY,fs,'left');[2,5].forEach(function(v){T(String(v),X(v),oy+14,GREY,fs);});T('1,2',ox-6,Y(1.2)+4,GREY,fs,'right');T('2,0',ox-6,Y(2)+4,GREY,fs,'right');if(r>0){ctx.globalAlpha=.2*r;ctx.fillStyle=ORANGE;ctx.fillRect(X(2),Y(2),X(5)-X(2),oy-Y(2));ctx.fillStyle=BLUE;ctx.fillRect(X(2),Y(1.2),X(5)-X(2),oy-Y(1.2));ctx.globalAlpha=1; tag('+ 240 J',X(3.5),Y(1.6),ORA2,fs);tag('W(ABC) = 360 J',X(3.5),Y(.95),BLUE_D,fs);tag('W(ADC) = 360 + 240 = 600 J',X(3.5),Y(.6),ORA2,fs);tag('ΔU = 1 140 J ⇒ Q(ADC) = 1 740 J',X(3.5),Y(.25),DGREEN,fs);}LN(X(2),Y(1.2),X(5),Y(1.2),BLUE,3);LN(X(5),Y(1.2),X(5),Y(2),BLUE,3);A(X(3.3),Y(1.2),X(3.7)-X(3.3),0,BLUE,'',3);A(X(5),Y(1.5),0,Y(1.72)-Y(1.5),BLUE,'',3);LN(X(2),Y(1.2),X(2),Y(2),ORA2,3);LN(X(2),Y(2),X(5),Y(2),ORA2,3);A(X(2),Y(1.5),0,Y(1.72)-Y(1.5),ORA2,'',3);A(X(3.3),Y(2),X(3.7)-X(3.3),0,ORA2,'',3);[[2,1.2,'A',-14,16],[5,1.2,'B',12,16],[5,2,'C',12,-8],[2,2,'D',-14,-8]].forEach(function(a){DOT(X(a[0]),Y(a[1]),5,INK);TB(a[2],X(a[0])+a[3],Y(a[1])+a[4],INK,fs+2);});var s=(t*.004)%1,P=s<.5?{x:X(2+6*s),y:Y(1.2)}:{x:X(5),y:Y(1.2+1.6*(s-.5))};DOT(P.x,P.y,5,BLUE_D);var P2=s<.5?{x:X(2),y:Y(1.2+1.6*s)}:{x:X(2+6*(s-.5)),y:Y(2)};DOT(P2.x,P2.y,5,ORA2);tag('Q(ABC) = 1 500 J',X(3.5),Y(2.35),BLUE_D,fs);}},
  {t:"Balle en étain : remonter à sa vitesse d’impact (examen)",
   s:4,
   st:"Au stand de tir, une balle en étain de <b>4,0 g</b>, à <b>15 °C</b>, s’écrase sur une épaisse plaque d’acier et s’arrête net. On admet que <b>70 %</b> de l’énergie cinétique perdue reste dans la balle sous forme de chaleur. En ramassant les débris, on constate qu’<b>un quart</b> de l’étain a fondu. Étain : capacité thermique massique 228 J/(kg·K) (solide), température de fusion 232 °C, chaleur latente de fusion 59,0 kJ/kg.<br><b>(a)</b> Quelle énergie thermique la balle a-t-elle reçue ?<br><b>(b)</b> À quelle vitesse est-elle arrivée sur la plaque ?<br><b>(c)</b> En dessous de quelle vitesse d’arrivée l’étain n’aurait-il pas du tout fondu ?",
   sol:"<b>(a)</b> La balle a atteint 232 °C, puis un quart (1,0 g) a fondu. Chauffer 4,0 g de 15 à 232 °C : 0,0040 × 228 × 217 = 197,9 J ; fondre 1,0 g : 0,0010 × 59 000 = 59,0 J. Total : <b>256,9 J ≈ 257 J</b>.<br><b>(b)</b> Ces 256,9 J représentent 70 % de l’énergie cinétique : ½·m·v² = 256,9/0,70 = 367,0 J ⇒ v = √(2 × 367,0/0,0040) = <b>428 m/s</b>.<br><b>(c)</b> Seuil : l’énergie reçue suffit tout juste à amener la balle à 232 °C. 0,70 × ½ × 0,0040 × v² = 197,9 J ⇒ v = <b>376 m/s</b>.<br>Pièges : oublier l’échauffement jusqu’à 232 °C (59 J en (a)) ; faire fondre toute la balle (434 J) ; oublier les 70 % (358 m/s en (b), 315 m/s en (c)) ; multiplier par 0,70 au lieu de diviser (300 m/s en (b)).",
   num:[{"q": "(a) Énergie reçue par la balle", "v": 256.9, "u": "J", "tol": 0.02, "p": {"59": "concept", "433.9": "concept"}}, {"q": "(b) Vitesse d’arrivée", "v": 428.4, "u": "m/s", "tol": 0.02, "p": {"358.4": "concept", "299.9": "calcul"}}, {"q": "(c) Vitesse en dessous de laquelle rien ne fond", "v": 376.0, "u": "m/s", "tol": 0.02, "p": {"314.6": "concept"}}],
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var px=W*.78,yc=H*.5,pw=Math.max(16,W*.06),ph=H*.62;floor(W*.03,W*.97,H*.86);
var g=ctx.createLinearGradient(px,0,px+pw,0);g.addColorStop(0,'#7c858f');g.addColorStop(.4,'#c9cfd5');g.addColorStop(1,'#6b737c');
ctx.fillStyle=g;ctx.fillRect(px,yc-ph/2,pw,ph);ctx.strokeStyle='#59616a';ctx.lineWidth=1;for(var y=yc-ph/2+6;y<yc+ph/2;y+=10){ctx.beginPath();ctx.moveTo(px,y);ctx.lineTo(px+pw,y+6);ctx.stroke();}
LN(px+pw/2,yc+ph/2,px+pw/2,H*.86,'#59616a',6);
var L=Math.max(18,W*.05),hh=Math.max(7,H*.025);
if(r===0){var s=(t*.012)%1,bx=W*.08+s*(px-L-W*.08);
 for(var k=1;k<5;k++)LN(bx-k*L*.7,yc,bx-k*L*.7+L*.4,yc,'rgba(160,160,160,'+(.5-k*.1)+')',1.5);
 var gb=ctx.createLinearGradient(0,yc-hh,0,yc+hh);gb.addColorStop(0,'#d7dade');gb.addColorStop(.5,'#ffffff');gb.addColorStop(1,'#9aa1a9');
 ctx.fillStyle=gb;ctx.beginPath();ctx.moveTo(bx,yc-hh);ctx.lineTo(bx+L*.6,yc-hh);ctx.quadraticCurveTo(bx+L,yc,bx+L*.6,yc+hh);ctx.lineTo(bx,yc+hh);ctx.closePath();ctx.fill();ctx.strokeStyle=GREY;ctx.lineWidth=1.2;ctx.stroke();
 A(W*.12,yc-H*.14,W*.16,0,BLUE,'',2.4);tag('4,0 g · 15 °C · v = ?',W*.32,yc-H*.24,BLUE_D,fs+1);}
else{ctx.fillStyle='#ff9a3c';ctx.beginPath();ctx.ellipse(px-5,yc,6,hh*2.4,0,0,7);ctx.fill();
 for(var i=0;i<6;i++){var a=-1.2+i*.48;DOT(px-10-Math.cos(a)*18*r,yc+Math.sin(a)*24*r,2.4,'#f0b429');}
 tag('70 % de l’énergie cinétique → chaleur',W*.4,yc-H*.24,DRED,fs);tag('un quart fond à 232 °C ⇒ v ≈ 428 m/s',W*.4,yc+H*.2,DGREEN,fs+1);}
tag('plaque d’acier',px+pw/2,yc-ph/2-14,GREY,fs);}},
  {t:"Quatre situations : laquelle sans travail du gaz ? (examen)",
   s:1,
   st:"Dans laquelle de ces quatre situations le gaz ne fournit ni ne reçoit aucun travail des forces de pression ?<br><b>A.</b> L’eau d’une casserole ouverte bout sous la pression atmosphérique ; la vapeur formée repousse l’air ambiant.<br><b>B.</b> Dans un cylindre de moteur, l’air est comprimé si vite qu’il n’a pas le temps d’échanger de la chaleur (Q = 0).<br><b>C.</b> L’air d’une seringue bouchée est comprimé lentement, à température constante.<br><b>D.</b> L’air d’un pneu de vélo, supposé indéformable, se réchauffe au soleil et sa pression monte.",
   sol:"<b>D.</b> Le travail des forces de pression vaut W = ∫ p·dV : il n’est nul que si le volume ne change pas (transformation isochore). Le pneu étant indéformable, V reste constant : la pression monte mais W = 0, et toute la chaleur reçue du soleil augmente l’énergie interne de l’air.<br>A : une pression constante ne donne pas un travail nul (W = p·ΔV, et la vapeur occupe un grand volume). B : Q = 0 ne veut pas dire W = 0 ; c’est même le travail reçu qui fait monter l’énergie interne de l’air (ΔU = −W > 0). C : une température constante donne ΔU = 0, pas W = 0 ; l’air reçoit du travail et cède autant de chaleur.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var cols=m?2:4,rows=m?2:1,cw=W/cols,ch=H/rows;
function cell(i){return {x:(i%cols)*cw,y:Math.floor(i/cols)*ch};}
for(var i=0;i<4;i++){var c=cell(i);ctx.strokeStyle=(r>.4&&i===3)?GREEN:'#e6e9ed';ctx.lineWidth=(r>.4&&i===3)?3:1.2;ctx.beginPath();ctx.roundRect(c.x+5,c.y+5,cw-10,ch-10,8);ctx.stroke();
 TB('ABCD'[i],c.x+16,c.y+22,INK,fs+3,'left');}
var u=Math.min(cw,ch);
var c0=cell(0),x=c0.x+cw/2,y=c0.y+ch*.7;ctx.fillStyle='#7f8790';ctx.beginPath();ctx.roundRect(x-u*.25,y-u*.18,u*.5,u*.2,4);ctx.fill();LN(x-u*.34,y-u*.14,x-u*.25,y-u*.14,'#555',4);
ctx.fillStyle='rgba(55,138,221,.5)';ctx.fillRect(x-u*.23,y-u*.15,u*.46,u*.1);ctx.fillStyle='rgba(255,140,40,.8)';ctx.beginPath();ctx.moveTo(x-u*.12,y+u*.1);ctx.quadraticCurveTo(x,y-u*.02+Math.sin(t*.3)*2,x+u*.12,y+u*.1);ctx.fill();
for(var k=0;k<3;k++){var f=(t*.01+k/3)%1;ctx.strokeStyle='rgba(150,160,170,'+(1-f)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x-u*.12+k*u*.12,y-u*.22-f*u*.3,u*.04,0,Math.PI*1.4);ctx.stroke();}
var c1=cell(1),ex=c1.x+cw/2,top=c1.y+ch*.5-u*.32,ew=u*.22,eh=u*.38,ph=t*.09,kx0=ex,ky0=top+eh+u*.16,rk=u*.06,kx=kx0+Math.cos(ph)*rk,ky=ky0+Math.sin(ph)*rk,pin=ky-Math.sqrt(Math.pow(u*.3,2)-Math.pow(kx-ex,2)),pt=pin-u*.04;ctx.fillStyle='rgba(255,140,40,'+(.12+.4*(1-(pt-top)/(eh*.75)))+')';ctx.fillRect(ex-ew/2,top,ew,pt-top);ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(ex-ew/2,top+eh);ctx.lineTo(ex-ew/2,top);ctx.lineTo(ex+ew/2,top);ctx.lineTo(ex+ew/2,top+eh);ctx.stroke();ctx.fillStyle='#8d949c';ctx.fillRect(ex-ew/2+2,pt,ew-4,u*.06);LN(ex,pin,kx,ky,'#59616a',3);ctx.strokeStyle='#59616a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(kx0,ky0,rk,0,7);ctx.stroke();DOT(kx,ky,3,'#59616a');DOT(kx0,ky0,2,'#59616a');TB('Q = 0',ex,Math.min(c1.y+ch-14,ky0+rk+fs+8),GREY,fs-1);
var c2=cell(2),sx=c2.x+cw*.18,sy=c2.y+ch*.55,sl=cw*.6,sp=sl*(.75-.35*((t*.004)%1));ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(sx,sy-u*.07,sl,u*.14);
ctx.fillStyle='rgba(127,119,221,.15)';ctx.fillRect(sx+sl-sp,sy-u*.07,sp,u*.14);LN(sx+sl-sp,sy-u*.07,sx+sl-sp,sy+u*.07,INK,4);LN(sx+sl-sp,sy,sx+sl-sp-u*.3,sy,GREY,3);
ctx.fillStyle=INK;ctx.fillRect(sx+sl,sy-u*.03,u*.04,u*.06);TB('T = cte',sx+sl/2,sy+u*.18,GREY,fs-1);
var c3=cell(3),wx=c3.x+cw/2,wy=c3.y+ch*.62,rw=u*.22;ctx.strokeStyle='#333';ctx.lineWidth=u*.05;ctx.beginPath();ctx.arc(wx,wy,rw,0,7);ctx.stroke();
ctx.lineWidth=1;for(var k2=0;k2<12;k2++){var an=k2*Math.PI/6;LN(wx,wy,wx+Math.cos(an)*rw,wy+Math.sin(an)*rw,'#999',1);}DOT(wx,wy,3,'#555');
var sxx=c3.x+cw*.8,syy=c3.y+ch*.22;DOT(sxx,syy,u*.07,'#f5c518');for(var k3=0;k3<8;k3++){var an2=k3*Math.PI/4+t*.01;LN(sxx+Math.cos(an2)*u*.09,syy+Math.sin(an2)*u*.09,sxx+Math.cos(an2)*u*.13,syy+Math.sin(an2)*u*.13,'#f0b429',2);}}},
  {t:"Mesurer la chaleur de vaporisation avec de la vapeur (examen)",
   s:4,
   st:"Pour mesurer L<sub>v</sub>, l’énergie qu’il faut fournir à un kilogramme d’eau bouillante pour la vaporiser, on fait barboter de la vapeur d’eau à <b>100 °C</b> dans un récipient de capacité thermique <b>250 J/K</b> qui contient <b>380 g</b> d’eau à <b>15 °C</b>. On arrête quand la température atteint <b>40 °C</b> : la masse d’eau a alors augmenté de <b>19,2 g</b>. Une estimation montre que l’ensemble a perdu <b>2,00 kJ</b> vers l’air pendant la mesure. Eau liquide : c = 4 186 J/(kg·K).<br><b>(a)</b> Quelle chaleur l’eau et le récipient ont-ils reçue ?<br><b>(b)</b> Quelle valeur de L<sub>v</sub> obtiens-tu ?<br><b>(c)</b> Quelle valeur aurait-on obtenue en oubliant les pertes ?",
   sol:"<b>(a)</b> Q<sub>reçue</sub> = (0,380 × 4 186 + 250) × (40 − 15) = 1 840,7 × 25 = <b>46 017 J ≈ 46,02 kJ</b>.<br><b>(b)</b> Les 19,2 g de vapeur cèdent L<sub>v</sub>·m en se condensant, puis l’eau condensée refroidit de 100 à 40 °C : 0,0192 × 4 186 × 60 = 4 822,3 J. Ce qu’ils cèdent sert à chauffer l’eau et le récipient, et compense les pertes :<br>0,0192·L<sub>v</sub> + 4 822,3 = 46 017 + 2 000 ⇒ L<sub>v</sub> = 43 194,7/0,0192 = 2 249 725 J/kg ≈ <b>2 250 kJ/kg</b>, très proche de la valeur tabulée (2 256 kJ/kg).<br><b>(c)</b> Sans les pertes : L<sub>v</sub> = (46 017 − 4 822,3)/0,0192 ≈ <b>2 146 kJ/kg</b>, trop faible d’environ 5 % : des pertes ignorées font toujours sous-estimer la chaleur cédée par la vapeur.<br>Pièges : oublier le refroidissement de l’eau condensée (2 501 kJ/kg) ; placer les pertes du mauvais côté du bilan (2 041 kJ/kg).",
   num:[{"q": "(a) Chaleur reçue par l’eau et le récipient", "v": 46.017, "u": "kJ", "tol": 0.02, "p": {"39.77": "concept"}}, {"q": "(b) Chaleur latente de vaporisation", "v": 2249.7, "u": "kJ/kg", "tol": 0.02, "p": {"2501": "concept", "2041": "signe"}}, {"q": "(c) Valeur sans tenir compte des pertes", "v": 2145.6, "u": "kJ/kg", "tol": 0.02, "p": {"2396.7": "concept"}}],
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var fx=W*.2,fy=H*.6,fr=Math.min(W*.1,H*.17),bx=W*.68,bw=Math.min(W*.28,H*.55),bb=H*.88,bt=H*.4;
floor(W*.03,W*.97,H*.92);
ctx.fillStyle='rgba(55,138,221,.3)';ctx.beginPath();ctx.arc(fx,fy,fr,0,Math.PI);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(fx,fy,fr,-Math.PI*.38,Math.PI*1.38);ctx.stroke();
LN(fx-fr*.36,fy-fr*.93,fx-fr*.36,H*.2,INK,2.4);LN(fx+fr*.36,fy-fr*.93,fx+fr*.36,H*.2+fr*.3,INK,2.4);
ctx.strokeStyle='#9aa1a9';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(fx,H*.2);ctx.lineTo(fx,H*.14);ctx.lineTo(bx-bw*.1,H*.14);ctx.lineTo(bx-bw*.1,bb-H*.08);ctx.stroke();
var k=1+.15*Math.sin(t*.35);ctx.fillStyle='rgba(255,140,40,.85)';ctx.beginPath();ctx.moveTo(fx-fr*.4,H*.9);ctx.quadraticCurveTo(fx,H*.9-fr*.9*k,fx+fr*.4,H*.9);ctx.fill();
LN(fx-fr*.9,fy+fr,fx-fr*.9,H*.92,'#59616a',3);LN(fx+fr*.9,fy+fr,fx+fr*.9,H*.92,'#59616a',3);LN(fx-fr*1.1,fy+fr+2,fx+fr*1.1,fy+fr+2,'#59616a',3);
ctx.fillStyle='rgba(55,138,221,.22)';ctx.fillRect(bx-bw/2,bt+(bb-bt)*.2,bw,(bb-bt)*.8);ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(bx-bw/2,bt);ctx.lineTo(bx-bw/2,bb);ctx.lineTo(bx+bw/2,bb);ctx.lineTo(bx+bw/2,bt);ctx.stroke();
for(var i=0;i<6;i++){var f=(t*.012+i/6)%1;DOT(bx-bw*.1+Math.sin(i*2+t*.05)*4,bb-H*.08-f*(bb-bt)*.65,2.5+f*1.5,'rgba(255,255,255,.9)');}
thm(bx+bw*.3,bb-12,(bb-bt)*.85,.22+.18*r,RED);
tag('vapeur 100 °C',fx+W*.12,H*.08,GREY,fs);tag('380 g d’eau : 15 °C → 40 °C',bx,bt-14,BLUE_D,fs);tag('+ 19,2 g',bx-bw*.1,bb-(bb-bt)*.45,DGREEN,fs);
tag('pertes : 2,00 kJ',bx+bw*.15,H*.27,DRED,fs);}},
  {t:"Identifier un métal par calorimétrie (examen)",
   s:3,
   st:"Pour identifier un métal, tu chauffes un cylindre de <b>250 g</b> dans de l’eau bouillante à <b>98 °C</b>, puis tu le plonges dans un calorimètre (capacité thermique : <b>120 J/K</b>) qui contient <b>400 g</b> d’eau à <b>16,0 °C</b>. L’équilibre s’établit à <b>25,1 °C</b>. Que vaut la capacité thermique massique du métal ? (Eau : c = 4 186 J/(kg·K) ; pertes négligées.)<br><b>A.</b> 0,896 J/(kg·K)<br><b>B.</b> 797 J/(kg·K)<br><b>C.</b> 836 J/(kg·K)<br><b>D.</b> 896 J/(kg·K)",
   sol:"<b>D.</b> Chaleur reçue par l’eau et le calorimètre : (0,400 × 4 186 + 120) × (25,1 − 16,0) = 1 794,4 × 9,1 = 16 329 J. Chaleur cédée par le métal : 0,250 × c × (98 − 25,1) = 18,225·c. D’où c = 16 329/18,225 = <b>896 J/(kg·K)</b> : c’est très probablement de l’aluminium (environ 900 J/(kg·K)).<br>A : garde la masse du métal en grammes ; on obtient 0,896 J/(g·K), qui n’est pas en J/(kg·K). B : refroidit le métal de 98 °C à 16,0 °C au lieu de 25,1 °C. C : oublie le calorimètre.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.66,cw=Math.min(W*.3,H*.6),cb=H*.9,ct=H*.36,kx=W*.2,kw=Math.min(W*.22,H*.44);floor(W*.03,W*.97,H*.92);
ctx.fillStyle='#7f8790';ctx.beginPath();ctx.roundRect(kx-kw/2,H*.5,kw,H*.32,6);ctx.fill();ctx.fillStyle='rgba(55,138,221,.4)';ctx.fillRect(kx-kw/2+5,H*.56,kw-10,H*.23);
for(var i=0;i<5;i++){var f=(t*.02+i/5)%1;DOT(kx-kw*.3+i*kw*.15,H*.78-f*H*.2,2.4,'rgba(255,255,255,.9)');}
var k=1+.15*Math.sin(t*.35);ctx.fillStyle='rgba(255,140,40,.85)';ctx.beginPath();ctx.moveTo(kx-kw*.35,H*.9);ctx.quadraticCurveTo(kx,H*.9-H*.06*k,kx+kw*.35,H*.9);ctx.fill();
TB('98 °C',kx,H*.47,DRED,fs+1);
ctx.fillStyle='#e9edf2';ctx.beginPath();ctx.roundRect(cx-cw/2-9,ct-6,cw+18,cb-ct+8,10);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();
ctx.fillStyle='rgba(55,138,221,.28)';ctx.fillRect(cx-cw/2,ct+(cb-ct)*.22,cw,(cb-ct)*.78-2);ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.strokeRect(cx-cw/2,ct,cw,cb-ct-2);
var s=(t*.006)%1,mx=s<.5?kx+(cx-kx)*s*2:cx,my=s<.5?H*.3-Math.sin(s*2*Math.PI)*H*.08:ct+(cb-ct)*.5;
LN(mx,H*.04,mx,my-H*.06,GREY,1.2);var gm=ctx.createLinearGradient(mx-12,0,mx+12,0);gm.addColorStop(0,'#9aa1a9');gm.addColorStop(.5,'#eef1f4');gm.addColorStop(1,'#8a929b');
ctx.fillStyle=gm;ctx.beginPath();ctx.roundRect(mx-12,my-H*.06,24,H*.12,4);ctx.fill();
thm(cx+cw*.33,cb-14,(cb-ct)*.8,.3+.08*Math.min(1,r*2),RED);
tag('250 g',mx,my-H*.1,INK,fs);tag('400 g d’eau, 16,0 °C',cx-cw*.05,cb-(cb-ct)*.18,BLUE_D,fs);tag('calorimètre 120 J/K',cx,ct-18,GREY,fs);
tag(r>.4?'c ≈ 896 J/(kg·K) : aluminium':'équilibre : 25,1 °C',W*.5,H*.08,r>.4?DGREEN:INK,fs+1);}},
  {t:"Pâtes au sommet du mont Blanc (examen)",
   s:2,
   st:"Au sommet du mont Blanc, la pression atmosphérique vaut environ <b>55 kPa</b>. Voici, pour l’eau, la pression de vapeur saturante à quelques températures : 80 °C → 47,4 kPa ; 85 °C → 57,8 kPa ; 90 °C → 70,1 kPa ; 95 °C → 84,5 kPa. À quelle température environ l’eau d’une casserole bout-elle là-haut ?<br><b>A.</b> −71 °C<br><b>B.</b> 54 °C<br><b>C.</b> 84 °C<br><b>D.</b> 100 °C",
   sol:"<b>C.</b> L’eau bout quand sa pression de vapeur saturante atteint la pression extérieure. 55 kPa se situe entre 47,4 kPa (80 °C) et 57,8 kPa (85 °C) ; par interpolation linéaire : 80 + 5 × (55 − 47,4)/(57,8 − 47,4) = 83,7 °C, soit <b>environ 84 °C</b>. Les pâtes y cuisent plus lentement.<br>D : l’eau ne bout à 100 °C que sous 101,3 kPa. B : applique une proportionnalité entre p et θ en °C (100 × 55/101,3). A : applique p/T = constante en kelvins (373,15 × 55/101,3 = 203 K) ; la pression de vapeur saturante ne suit pas la loi des gaz parfaits, elle croît beaucoup plus vite avec T.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var mw=W*.36,base=H*.9;floor(W*.02,mw+W*.02,base);
ctx.fillStyle='#8d96a0';ctx.beginPath();ctx.moveTo(W*.02,base);ctx.lineTo(mw*.45,H*.3);ctx.lineTo(mw*.62,H*.42);ctx.lineTo(mw*.78,H*.36);ctx.lineTo(mw+W*.02,base);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(mw*.36,H*.42);ctx.lineTo(mw*.45,H*.3);ctx.lineTo(mw*.55,H*.38);ctx.lineTo(mw*.5,H*.44);ctx.lineTo(mw*.44,H*.4);ctx.closePath();ctx.fill();
var px=mw*.45,py=H*.3;ctx.fillStyle='#59616a';ctx.fillRect(px-14,py-14,28,12);ctx.fillStyle='rgba(55,138,221,.6)';ctx.fillRect(px-12,py-13,24,5);
for(var i=0;i<3;i++){var f=(t*.015+i/3)%1;ctx.strokeStyle='rgba(150,160,170,'+(1-f)+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(px-8+i*8,py-18-f*20,3,0,5);ctx.stroke();}
tag('55 kPa',px,py-H*.16,BLUE_D,fs+1);
var gx=W*.46,gb=H*.82,gw=W*.5,gh=H*.66;function X(c){return gx+gw*(c-75)/27;}function Y(q){return gb-gh*(q-40)/65;}
LN(gx,gb,gx+gw,gb,AX,1.4);LN(gx,gb,gx,gb-gh,AX,1.4);TB('θ (°C)',gx+gw,gb+28,GREY,fs,'right');TB('p sat (kPa)',gx+4,gb-gh-6,GREY,fs,'left');
var D=[[75,38.6],[80,47.4],[85,57.8],[90,70.1],[95,84.5],[100,101.3],[102,108.8]];ctx.strokeStyle=BLUE;ctx.lineWidth=2.6;ctx.beginPath();
D.forEach(function(d,i){var x=X(d[0]),y=Y(Math.max(40,d[1]));i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
[[80,47.4],[85,57.8],[90,70.1],[95,84.5]].forEach(function(d){DOT(X(d[0]),Y(d[1]),4,BLUE_D);T(String(d[0]),X(d[0]),gb+14,GREY,fs-1);});
LN(gx,Y(55),gx+gw,Y(55),DRED,1.6,[5,4]);T('55',gx-4,Y(55)+4,DRED,fs,'right');
if(r>0){ctx.globalAlpha=r;LN(X(83.65),Y(55),X(83.65),gb,DGREEN,2,[4,3]);tag('≈ 84 °C',X(83.65)+W*.06,Y(48),DGREEN,fs+1);ctx.globalAlpha=1;}}},
  {t:"Bille chauffée au rouge : quelle précision sur la température ? (examen)",
   s:3,
   st:"Tu évalues la puissance que rayonne une bille d’acier chauffée au rouge, P = eσ·πd²·T⁴ (sphère de diamètre d). Le diamètre est mesuré au pied à coulisse : <b>d = 20,0 mm ± 0,1 mm</b> ; la température vaut environ <b>700 °C</b>. L’émissivité e et la constante σ sont considérées comme exactes. Avec quelle incertitude, au plus, faut-il mesurer la température pour que l’incertitude relative sur P ne dépasse pas <b>5 %</b> ?<br><b>A.</b> ± 7,0 °C<br><b>B.</b> ± 9,7 °C<br><b>C.</b> ± 11 °C<br><b>D.</b> ± 39 °C",
   sol:"<b>B.</b> Pour un produit de puissances, les incertitudes relatives s’ajoutent, multipliées par les exposants : ΔP/P = 2·Δd/d + 4·ΔT/T. Le diamètre prend déjà 2 × 0,1/20,0 = 1,0 % ; il reste 4,0 % pour la température : 4·ΔT/T ≤ 0,040, donc ΔT/T ≤ 0,010. Avec T en kelvins (973,15 K) : ΔT ≤ 0,010 × 973,15 = <b>9,7 K</b>, soit ± 9,7 °C (un écart a la même valeur en °C et en K).<br>A : calcule ΔT/T avec 700 au lieu de 973,15 K (7,0 °C). C : oublie l’exposant 2 du diamètre (10,9 °C). D : oublie l’exposant 4 de la température (39 °C).",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function hd(x,y,ux,uy,c,s){s=s||8;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+ux*s,y+uy*s);ctx.lineTo(x-uy*s*.6,y+ux*s*.6);ctx.lineTo(x+uy*s*.6,y-ux*s*.6);ctx.closePath();ctx.fill();}function wv(x1,y1,x2,y2,c,w){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(var i=0;i<=48;i++){var s=i/48*(L-9),a=Math.sin(s*.33-t*.18)*4;var X=x1+ux*s-uy*a,Y=y1+uy*s+ux*a;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();hd(x2-ux*9,y2-uy*9,ux,uy,c,8);}var cx=W*.42,cy=H*.6,R=Math.min(W*.12,H*.2);LN(cx+R*.8,cy-R*.35,W*.93,cy-R*1.15,'#59616a',5);LN(cx+R*.8,cy+R*.35,W*.93,cy-R*.45,'#59616a',5);for(var i=0;i<5;i++){var a=-Math.PI*.95+i*Math.PI*.2;wv(cx+Math.cos(a)*R*1.12,cy+Math.sin(a)*R*1.12,cx+Math.cos(a)*R*2.05,cy+Math.sin(a)*R*2.05,RED,2.2);}var fl=.85+.15*Math.sin(t*.12),g=ctx.createRadialGradient(cx-R*.35,cy-R*.35,R*.08,cx,cy,R);g.addColorStop(0,'rgba(255,226,150,'+fl+')');g.addColorStop(.45,'rgba(255,112,48,'+fl+')');g.addColorStop(1,'#6e1a10');ctx.save();ctx.shadowColor='rgba(255,90,30,.75)';ctx.shadowBlur=22*fl;DOT(cx,cy,R,g);ctx.restore();var yd=cy+R+14;LN(cx-R,yd,cx+R,yd,INK,1.5);LN(cx-R,yd-6,cx-R,yd+6,INK,1.5);LN(cx+R,yd-6,cx+R,yd+6,INK,1.5);tag('d = 20,0 mm ± 0,1 mm',cx,yd+fs+8,INK,fs);tag('θ ≈ 700 °C : ΔT = ?',W*.5,H*.08,DRED,fs+1);tag('P = eσ·πd²·T⁴',W*.78,cy+R*.6,INK,fs);if(r>.4)tag('2 × 0,5 % + 4·ΔT/T ≤ 5 % ⇒ ΔT ≤ 9,7 K',W*.5,H*.17,DGREEN,fs+1);}},
  {t:"Oxygène et azote réunis par un robinet (examen)",
   s:2,
   st:"Une bouteille de <b>3,0 L</b> contient du dioxygène sous <b>4,0 bar</b> ; une bouteille de <b>5,0 L</b> contient du diazote sous <b>1,2 bar</b>. Les deux gaz sont à la même température, qui ne change pas. On ouvre le robinet qui relie les bouteilles et les gaz se mélangent. Quelle pression règne finalement dans les bouteilles ?<br><b>A.</b> 2,25 bar<br><b>B.</b> 2,60 bar<br><b>C.</b> 2,95 bar<br><b>D.</b> 5,20 bar",
   sol:"<b>A.</b> Chaque gaz occupe ensuite les 8,0 L et se détend comme s’il était seul (Boyle-Mariotte, T constante) : p(O₂) = 4,0 × 3,0/8,0 = 1,50 bar ; p(N₂) = 1,2 × 5,0/8,0 = 0,75 bar. Loi de Dalton : p = 1,50 + 0,75 = <b>2,25 bar</b>.<br>B : moyenne simple des deux pressions. C : pondère par les volumes, mais en les inversant. D : additionne les pressions de départ sans tenir compte du volume plus grand offert à chaque gaz.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var yb=H*.82,s=Math.min(W*.2,H*.42),x1=W*.24,x2=W*.68,w1=s*.85,h1=s*1.05,w2=s*1.2,h2=s*1.25,vx=(x1+x2)/2;
function bottle(x,w,h,c){ctx.fillStyle=c;ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.roundRect(x-w/2,yb-h,w,h,w*.25);ctx.fill();ctx.stroke();}
bottle(x1,w1,h1,'rgba(226,75,74,.06)');bottle(x2,w2,h2,'rgba(55,138,221,.06)');
var ty=yb-h1*.5;LN(x1+w1/2,ty,x2-w2/2,ty,'#8d949c',7);
var open=r>.3;DOT(vx,ty,9,'#fff');ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.arc(vx,ty,9,0,7);ctx.stroke();
var an=open?0:Math.PI/2;LN(vx-Math.cos(an)*8,ty-Math.sin(an)*8,vx+Math.cos(an)*8,ty+Math.sin(an)*8,INK,3);LN(vx,ty-9,vx,ty-20,INK,2);LN(vx-8,ty-20,vx+8,ty-20,INK,3);
function dots(x,w,h,n,col,seed){for(var i=0;i<n;i++){var fx=((i*37+seed)%100)/100,fy=((i*61+seed*3)%100)/100;DOT(x-w/2+8+fx*(w-16)+Math.sin(t*.09+i+seed)*2.5,yb-h+10+fy*(h-20)+Math.cos(t*.08+i)*2.5,2.6,col);}}
if(!open){dots(x1,w1,h1,24,RED,3);dots(x2,w2,h2,15,BLUE,7);}else{dots(x1,w1,h1,9,RED,3);dots(x1,w1,h1,6,BLUE,11);dots(x2,w2,h2,15,RED,5);dots(x2,w2,h2,9,BLUE,7);}
tag('O₂ · 3,0 L · 4,0 bar',x1,yb+18,DRED,fs);tag('N₂ · 5,0 L · 1,2 bar',x2,yb+18,BLUE_D,fs);
tag(open?'robinet ouvert':'robinet fermé',vx,ty-34,INK,fs);
if(r>.5)tag('p = 1,50 + 0,75 = 2,25 bar',W*.5,H*.08,DGREEN,fs+1);else TB('T constante',W*.5,H*.08,GREY,fs+1);}},
  {t:"Glaçons dans la limonade : que reste-t-il ? (examen)",
   s:3,
   st:"Tu plonges <b>400 g</b> de glaçons sortis du congélateur à <b>−15 °C</b> dans <b>0,80 kg</b> de limonade à <b>25 °C</b>, que l’on assimile à de l’eau. On néglige les échanges avec le verre et l’air. Glace : c = 2 090 J/(kg·K), L<sub>f</sub> = 334 kJ/kg ; eau liquide : c = 4 186 J/(kg·K). Que contient le verre à l’équilibre ?<br><b>A.</b> Uniquement du liquide, à environ 17 °C.<br><b>B.</b> De la glace et du liquide à 0 °C, avec environ 149 g de glace.<br><b>C.</b> De la glace et du liquide à 0 °C, avec environ 187 g de glace.<br><b>D.</b> De la glace et du liquide à 0 °C, avec environ 213 g de glace.",
   sol:"<b>C.</b> On compare les énergies palier par palier. La limonade peut céder au plus 0,80 × 4 186 × 25 = 83 720 J en descendant à 0 °C. Réchauffer la glace de −15 à 0 °C : 0,400 × 2 090 × 15 = 12 540 J ; la fondre entièrement demanderait encore 0,400 × 334 000 = 133 600 J. 83 720 J suffisent pour réchauffer la glace, mais pas pour toute la fondre : l’équilibre est à 0 °C, avec de la glace et du liquide.<br>Masse fondue : (83 720 − 12 540)/334 000 = 0,213 kg ; il reste 400 − 213 = <b>187 g</b> de glace.<br>A : oublie la chaleur latente et fait la moyenne des températures pondérée par m·c (17 °C). B : oublie de réchauffer la glace de −15 °C à 0 °C. D : donne la masse fondue au lieu de la masse restante.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.42,gw=Math.min(W*.3,H*.55),gb=H*.9,gt=H*.12,ly=gt+(gb-gt)*.2;floor(W*.03,W*.97,gb+4);
ctx.fillStyle='rgba(240,200,60,.28)';ctx.beginPath();ctx.moveTo(cx-gw/2+4,ly);ctx.lineTo(cx+gw/2-4,ly);ctx.lineTo(cx+gw*.42,gb);ctx.lineTo(cx-gw*.42,gb);ctx.closePath();ctx.fill();
var k=r>0?1-.45*r:1;
[[-.22,0,.0],[.12,.02,.4],[-.02,.12,.8],[.2,.18,1.3],[-.24,.2,2]].forEach(function(c,i){var x=cx+c[0]*gw,y=ly+c[1]*(gb-gt)+Math.sin(t*.04+c[2])*2,sz=gw*.2*k;
 ctx.save();ctx.translate(x,y);ctx.rotate(.3*Math.sin(i*1.7));ctx.fillStyle='rgba(220,238,252,.92)';ctx.strokeStyle='#9cc3e6';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-sz/2,-sz/2,sz,sz,3);ctx.fill();ctx.stroke();
 LN(-sz*.3,-sz*.3,-sz*.05,-sz*.3,'#fff',2);ctx.restore();});
for(var i=0;i<6;i++){var f=(t*.01+i/6)%1;DOT(cx-gw*.3+i*gw*.12,gb-6-f*(gb-ly-20),1.8,'rgba(255,255,255,.95)');}
ctx.strokeStyle='rgba(120,140,160,.9)';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(cx-gw/2,gt);ctx.lineTo(cx-gw*.42,gb);ctx.lineTo(cx+gw*.42,gb);ctx.lineTo(cx+gw/2,gt);ctx.stroke();
LN(cx-gw/2+8,gt+10,cx-gw*.42+8,gb-10,'rgba(255,255,255,.9)',3);
tag('400 g de glace à −15 °C',cx+gw*.5+W*(m?.17:.16),H*.28,BLUE_D,fs);tag('0,80 kg de limonade à 25 °C',cx+gw*.5+W*(m?.17:.16),H*.6,ORANGE,fs);
if(r>.5)tag('équilibre : 0 °C, glace + liquide',W*.5,H*.06,DGREEN,fs+1);}},
  {t:"Pompe à vélo bouchée : la pression une fois refroidie (examen)",
   s:3,
   st:"Tu bouches du doigt l’embout d’une pompe à vélo qui contient <b>0,30 L</b> d’air à <b>100 kPa</b>, à la température de la pièce (<b>20 °C</b>). D’un coup sec, tu enfonces la poignée jusqu’à ce que l’air n’occupe plus que <b>0,12 L</b>, et tu la maintiens. L’air, chauffé par la compression, revient peu à peu à 20 °C. Quelle pression règne alors dans la pompe ? (Air : gaz parfait, γ = 1,4.)<br><b>A.</b> 40 kPa<br><b>B.</b> 100 kPa<br><b>C.</b> 250 kPa<br><b>D.</b> 361 kPa",
   sol:"<b>C.</b> Une fois l’air revenu à 20 °C, l’état final a la même température que l’état initial. Que la compression ait été brusque n’y change rien : on compare deux états d’équilibre à la même température (pendant le coup sec, l’air n’est pas à l’équilibre et pV = nRT ne s’y applique pas). Loi de Boyle-Mariotte entre ces deux états : p₂ = p₁·V₁/V₂ = 100 × 0,30/0,12 = <b>250 kPa</b>.<br>D : pV<sup>γ</sup> = constante (100 × 2,5<sup>1,4</sup> = 361 kPa) décrit au mieux l’instant qui suit le coup sec, si l’on assimile la compression à une adiabatique réversible : l’air n’a pas encore eu le temps d’échanger de la chaleur (il est alors vers 423 K, soit 150 °C). En refroidissant à volume constant, sa pression redescend jusqu’à 250 kPa. B : la température revient à 20 °C, mais pas le volume : la pression ne peut pas revenir à 100 kPa. A : inverse le rapport des volumes ; une compression ne peut pas faire baisser la pression.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}var px=W*.3,pw=Math.max(26,Math.min(W*.08,H*.13)),yT=H*.34,yB=H*.84,Lc=yB-yT;floor(W*.03,W*.97,yB+10);var cyc=(t%320)/320,e=cyc<.12?0:cyc<.16?(cyc-.12)/.04:cyc<.9?1:1-(cyc-.9)/.1,heat=cyc<.12?0:cyc<.16?e:cyc<.9?Math.exp(-(cyc-.16)*7):0;if(r>.5){e=1;heat=0;}var Vv=.30-.18*e,yP=yB-Lc*.9*(Vv/.30);ctx.fillStyle='rgba(255,140,40,'+(.06+.4*heat)+')';ctx.fillRect(px-pw/2,yP,pw,yB-yP);for(var i=0;i<12;i++){var fx=((i*37)%100)/100,fy=((i*61+17)%100)/100;DOT(px-pw/2+5+fx*(pw-10)+Math.sin(t*(.1+.2*heat)+i)*2,yP+5+fy*(yB-yP-10),2,VIOLET);}ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(px-pw/2,yT);ctx.lineTo(px-pw/2,yB);ctx.lineTo(px+pw/2,yB);ctx.lineTo(px+pw/2,yT);ctx.stroke();LN(px-pw/2-3,yT,px+pw/2+3,yT,INK,4);ctx.fillStyle='#59616a';ctx.fillRect(px-pw/2+2,yP-6,pw-4,6);var yH=yP-6-Lc*.62;LN(px,yP-6,px,yH,'#8d949c',4);ctx.fillStyle='#3e4650';ctx.beginPath();ctx.roundRect(px-pw*1.3,yH-9,pw*2.6,10,5);ctx.fill();if(e>0&&e<1)A(px+pw*1.6,yH-28,0,24,RED,'',2.6);LN(px+pw/2,yB-7,px+pw/2+W*.07,yB-7,'#59616a',6);ctx.fillStyle='#f1c7a6';ctx.strokeStyle='#c98f74';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(px+pw/2+W*.07+7,yB-9,9,7,0,0,7);ctx.fill();ctx.stroke();var gr=Math.max(11,pw*.55),gx=px+pw/2+gr+10,gy=yT+Lc*.3;LN(px+pw/2,gy,gx-gr,gy,'#59616a',4);ctx.fillStyle='#fff';ctx.strokeStyle='#59616a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(gx,gy,gr,0,7);ctx.fill();ctx.stroke();var pk=100*(.30/Vv)*(1+.443*heat),an=Math.PI*.75+Math.min(1,pk/400)*Math.PI*1.5;LN(gx,gy,gx+Math.cos(an)*gr*.75,gy+Math.sin(an)*gr*.75,RED,2);DOT(gx,gy,2.4,INK);thm(px-pw/2-16,yB-8,Lc*.55,.22+.6*heat,RED);tag('départ : 0,30 L · 100 kPa · 20 °C',W*.7,H*.12,INK,fs);tag(e<=0?'on enfonce d’un coup sec':e<1?'0,30 L → 0,12 L':heat>.15?'air chaud juste après':'air revenu à 20 °C',W*.7,H*.23,e>=1&&heat<=.15?BLUE_D:DRED,fs);if(r>0){ctx.globalAlpha=Math.min(1,r*1.5);T(Math.round(pk)+' kPa',gx,gy+gr+fs+4,DGREEN,fs);tag('à 20 °C : p = 250 kPa',W*.7,H*.5,DGREEN,fs+1);ctx.globalAlpha=1;}}},
  {t:"Glace sur le toit vitré d’une véranda (examen)",
   s:3,
   st:"Le toit vitré d’une véranda (surface <b>1,5 m²</b> ; verre de <b>4,0 mm</b> d’épaisseur et de conductivité thermique <b>0,80 W/(m·K)</b>) est couvert d’une couche de glace fondante à <b>0 °C</b>. Un film chauffant collé sous le verre maintient la face intérieure de la vitre à <b>6,0 °C</b> ; la face extérieure, au contact de la glace, est à 0 °C. On admet que la glace ne reçoit de chaleur que par conduction à travers le verre (on néglige la convection et le rayonnement entre la glace et l’air du dehors) et que l’eau de fonte s’écoule aussitôt. L<sub>f</sub> = 334 kJ/kg ; masse volumique de la glace : 917 kg/m³.<br><b>(a)</b> Quelle puissance thermique traverse la vitre ?<br><b>(b)</b> Quelle masse de glace fond en une heure ?<br><b>(c)</b> De combien de millimètres l’épaisseur de la couche de glace diminue-t-elle en une heure ?",
   sol:"<b>(a)</b> Loi de Fourier : P = k·S·ΔT/e = 0,80 × 1,5 × 6,0/(4,0·10⁻³) = <b>1 800 W</b> (l’épaisseur en mètres ; en millimètres, on trouverait 1,8 W). C’est 1 200 W par mètre carré : seul un vitrage chauffant peut fournir un tel flux en gardant la face intérieure à 6,0 °C.<br><b>(b)</b> Cette puissance sert entièrement à faire fondre la glace, qui reste à 0 °C : en 3 600 s, Q = 1 800 × 3 600 = 6,48·10⁶ J, donc m = Q/L<sub>f</sub> = 6,48·10⁶/334 000 = <b>19,4 kg</b>.<br><b>(c)</b> Volume fondu : 19,4/917 = 21,16·10⁻³ m³, réparti sur 1,5 m² : épaisseur 14,10·10⁻³ m ≈ <b>14,1 mm</b> par heure. Attention à utiliser la masse volumique de la glace (avec celle de l’eau liquide, on trouverait 12,9 mm).",
   num:[{"q": "(a) Puissance conduite", "v": 1800.0, "u": "W", "tol": 0.02, "p": {"1.8": "unites"}}, {"q": "(b) Masse fondue en 1 h", "v": 19.4, "u": "kg", "tol": 0.02, "p": {"0.323": "unites"}}, {"q": "(c) Épaisseur perdue en 1 h", "v": 14.1, "u": "mm", "tol": 0.02, "p": {"12.93": "concept"}}],
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var wx=W*.12,gy=H*.92,top=H*.24,rx=W*.9,ry=H*.52,ang=Math.atan2(ry-top,rx-wx),L=Math.hypot(rx-wx,ry-top),ux=Math.cos(ang),uy=Math.sin(ang),nx=uy,ny=-ux;
floor(W*.02,W*.98,gy);ctx.fillStyle='#c9734f';ctx.fillRect(wx-W*.06,H*.12,W*.06,gy-H*.12);
ctx.strokeStyle='#efe6df';ctx.lineWidth=1;for(var y=H*.14;y<gy;y+=10){ctx.beginPath();ctx.moveTo(wx-W*.06,y);ctx.lineTo(wx,y);ctx.stroke();}
LN(rx,ry,rx,gy,'#8d949c',4);
ctx.fillStyle='rgba(55,138,221,.35)';ctx.beginPath();ctx.moveTo(wx,top);ctx.lineTo(rx,ry);ctx.lineTo(rx+nx*6,ry+ny*6);ctx.lineTo(wx+nx*6,top+ny*6);ctx.closePath();ctx.fill();
var ice=Math.max(6,H*.035);ctx.fillStyle='rgba(225,240,252,.95)';ctx.strokeStyle='#9cc3e6';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(wx+nx*6,top+ny*6);ctx.lineTo(rx+nx*6,ry+ny*6);
ctx.lineTo(rx+nx*(6+ice),ry+ny*(6+ice));ctx.lineTo(wx+nx*(6+ice),top+ny*(6+ice));ctx.closePath();ctx.fill();ctx.stroke();
for(var i=0;i<3;i++){var f=(t*.01+i/3)%1;DOT(rx+4,ry+8+f*(gy-ry-12),2.6,BLUE);}
for(var k=0;k<4;k++){var s=.2+k*.2,X=wx+ux*L*s,Y=top+uy*L*s;A(X-nx*H*.14,Y-ny*H*.14,nx*H*.1,ny*H*.1,RED,'',2.4);}
LN(wx-nx*2,top-ny*2,rx-nx*2,ry-ny*2,ORA2,3.5);for(var z=.05;z<.98;z+=.06){var zx=wx+ux*L*z-nx*2,zy=top+uy*L*z-ny*2;LN(zx,zy,zx-nx*5,zy-ny*5,ORA2,1.5);}
tag('verre 4,0 mm · 1,5 m² · k = 0,80 W/(m·K)',W*.5,H*.07,INK,fs);tag('glace fondante 0 °C',wx+ux*L*.75+nx*H*.08,top+uy*L*.75+ny*H*.08,BLUE_D,fs);
tag('film chauffant : face intérieure 6,0 °C',W*.6,H*.72,DRED,fs);
if(r>.5)tag('P = 1 800 W',W*.62,H*.82,DGREEN,fs+1);}},
  {t:"Retrouver la température du congélateur (examen)",
   s:3,
   st:"Dans un thermos de capacité thermique <b>150 J/K</b> qui contient <b>500 g</b> d’eau à <b>30 °C</b>, tu ajoutes <b>150 g</b> de glace sortie d’un congélateur. À l’équilibre, toute la glace a fondu et le thermomètre indique <b>4,0 °C</b>. Glace : c = 2 090 J/(kg·K), L<sub>f</sub> = 334 kJ/kg ; eau liquide : c = 4 186 J/(kg·K). Quelle était la température du congélateur ?<br><b>A.</b> −5,8 °C<br><b>B.</b> −9,1 °C<br><b>C.</b> −18,2 °C<br><b>D.</b> −26,2 °C",
   sol:"<b>C.</b> Chaleur cédée par l’eau chaude et le thermos, de 30 à 4,0 °C : (0,500 × 4 186 + 150) × 26,0 = 58 318 J. La glace l’a reçue en trois temps : fondre, 0,150 × 334 000 = 50 100 J ; réchauffer l’eau de fonte de 0 à 4,0 °C, 0,150 × 4 186 × 4,0 = 2 512 J ; le reste, 58 318 − 50 100 − 2 512 = 5 706 J, l’a réchauffée de sa température de départ jusqu’à 0 °C : ΔT = 5 706/(0,150 × 2 090) = 18,2 K, donc θ = <b>−18,2 °C</b> (un congélateur ordinaire).<br>A : oublie le thermos. B : utilise pour la glace la capacité thermique de l’eau liquide. D : oublie de réchauffer l’eau de fonte de 0 à 4,0 °C.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.6,cw=Math.min(W*.3,H*.6),cb=H*.9,ct=H*.22;floor(W*.03,W*.97,cb+4);
ctx.fillStyle='#4a6b8a';ctx.beginPath();ctx.roundRect(cx-cw/2-10,ct-12,cw+20,cb-ct+12,12);ctx.fill();ctx.fillStyle='#e8eef4';ctx.beginPath();ctx.roundRect(cx-cw/2,ct,cw,cb-ct-6,8);ctx.fill();
ctx.fillStyle='rgba(55,138,221,.32)';ctx.fillRect(cx-cw/2,ct+(cb-ct)*.25,cw,(cb-ct)*.75-6);
var n=r>.5?0:5;for(var i=0;i<n;i++){var x=cx-cw*.32+i*cw*.16,y=ct+(cb-ct)*.25+Math.sin(t*.05+i)*2,sz=cw*.14*(r>.5?.8:1);ctx.fillStyle='rgba(225,240,252,.95)';ctx.strokeStyle='#9cc3e6';ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(x-sz/2,y-sz/2,sz,sz,3);ctx.fill();ctx.stroke();}
thm(cx+cw*.36,cb-16,(cb-ct)*.6,r>.5?.15:.45,RED);
var fx=W*.17,fw=Math.min(W*.2,H*.36);ctx.fillStyle='#f1f4f8';ctx.strokeStyle=GREY;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(fx-fw/2,H*.3,fw,H*.56,6);ctx.fill();ctx.stroke();LN(fx-fw/2,H*.5,fx+fw/2,H*.5,GREY,2);
ctx.strokeStyle=BLUE;ctx.lineWidth=2;for(var k=0;k<3;k++){var an=k*Math.PI/3+t*.01;LN(fx-Math.cos(an)*12,H*.4-Math.sin(an)*12,fx+Math.cos(an)*12,H*.4+Math.sin(an)*12,BLUE,2);}
tag(r>.5?'θ ≈ −18,2 °C':'θ = ?',fx,H*.66,r>.5?DGREEN:DRED,fs+1);A(fx+fw/2+4,H*.45,cx-cw/2-fx-fw/2-20,0,BLUE,'',2.4);TB('150 g',(fx+fw/2+cx-cw/2-16)/2,H*.45-8,BLUE_D,fs);
tag('500 g d’eau à 30 °C · thermos 150 J/K',W*.5,H*.08,INK,fs);if(r>.5)tag('tout a fondu : 4,0 °C',cx,cb-(cb-ct)*.3,DGREEN,fs);}},
  {t:"Vitre plus épaisse, hiver plus froid (examen)",
   s:2,
   st:"À travers une vitre de <b>4 mm</b>, une pièce à 20 °C perd par conduction un flux de chaleur Φ quand il fait <b>5 °C</b> dehors. On remplace la vitre par une autre du même verre et de même surface, mais de <b>10 mm</b> d’épaisseur ; il fait maintenant <b>−5 °C</b> dehors et la pièce est toujours à 20 °C. On admet que les deux faces de la vitre sont aux températures intérieure et extérieure. Que devient le flux ?<br><b>A.</b> 0,67 Φ<br><b>B.</b> 0,40 Φ<br><b>C.</b> 1,67 Φ<br><b>D.</b> 4,2 Φ",
   sol:"<b>A.</b> Loi de Fourier : Φ = k·S·ΔT/e. Seuls l’écart de température et l’épaisseur changent : ΔT passe de 15 K à 25 K (× 5/3) et e de 4 mm à 10 mm (÷ 2,5). Φ′ = Φ × (5/3)/2,5 = <b>0,67 Φ</b> : la vitre épaisse compense largement le froid plus vif.<br>B : tient compte de l’épaisseur mais oublie que l’écart de température a augmenté. C : oublie l’épaisseur. D : multiplie par le rapport des épaisseurs au lieu de diviser.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
function pane(x0,w,e,tin,tout,lab,f,show){var y0=H*.2,h=H*.6,gx=x0+w*.5;
 ctx.fillStyle='rgba(226,75,74,.07)';ctx.fillRect(x0,y0,w*.5-e/2,h);ctx.fillStyle='rgba(55,138,221,.08)';ctx.fillRect(gx+e/2,y0,w*.5-e/2,h);
 var g=ctx.createLinearGradient(gx-e/2,0,gx+e/2,0);g.addColorStop(0,'#cfe6f5');g.addColorStop(1,'#a9cfe9');ctx.fillStyle=g;ctx.fillRect(gx-e/2,y0,e,h);ctx.strokeStyle='#7aa7c7';ctx.lineWidth=1.2;ctx.strokeRect(gx-e/2,y0,e,h);
 TB(tin,x0+w*.2,y0+fs+8,DRED,fs+2);TB(tout,x0+w*.8,y0+fs+8,BLUE_D,fs+2);TB('intérieur',x0+w*.2,y0+2*fs+14,GREY,fs-1);TB('dehors',x0+w*.8,y0+2*fs+14,GREY,fs-1);
 TB(lab,gx,y0-10,INK,fs+1);
 for(var i=0;i<3;i++){var y=y0+h*(.45+.2*i),ph=((t*.02+i*.3)%1);if(show){A(x0+w*.32,y,w*.36*(.4+.6*f),0,RED,'',2+3*f);}DOT(x0+w*.32+ph*w*.36,y-6,2,'rgba(226,75,74,.6)');}
 TB(show?(f===1?'Φ':'Φ′ = 0,67 Φ'):'Φ′ = ?',gx,y0+h+18,show?(f===1?INK:DGREEN):INK,fs+1);}
var e1=Math.max(4,W*.012);pane(W*.02,W*.46,e1,'20 °C','5 °C','avant : 4 mm',1,true);pane(W*.52,W*.46,e1*2.5,'20 °C','−5 °C','après : 10 mm',.67,r>.4);
LN(W*.5,H*.14,W*.5,H*.88,'#e3e6ea',1.5);}},
  {t:"Détente adiabatique de l’argon (examen)",
   s:3,
   st:"Dans un cylindre aux parois calorifugées, <b>0,50 mol</b> d’argon (gaz parfait monoatomique) se détend en poussant un piston ; sa température passe de <b>400 K</b> à <b>300 K</b>. Quel travail le gaz fournit-il au piston ? (R = 8,314 J/(mol·K))<br><b>A.</b> −624 J<br><b>B.</b> 416 J<br><b>C.</b> 624 J<br><b>D.</b> 1 039 J",
   sol:"<b>C.</b> Parois calorifugées : Q = 0. Premier principe : ΔU = Q − W ⇒ W = −ΔU = −n·C<sub>v</sub>·ΔT, avec C<sub>v</sub> = 3R/2 pour un gaz monoatomique : W = −0,50 × 1,5 × 8,314 × (300 − 400) = <b>+624 J</b>. Le gaz fournit ce travail en puisant dans son énergie interne : c’est pour cela qu’il se refroidit.<br>A : c’est ΔU, pas le travail fourni (erreur de signe). B : n·R·ΔT est le travail d’une transformation isobare. D : utilise C<sub>v</sub> = 5R/2, valable pour un gaz diatomique.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function thm(x,yb,h,f,c){ctx.fillStyle='#fff';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(x-4,yb-h,8,h,4);ctx.fill();ctx.stroke();DOT(x,yb+3,7,c||RED);ctx.fillStyle=c||RED;ctx.fillRect(x-2,yb-h*f,4,h*f);}
var cx=W*.12,cy=H*.55,cl=W*.62,ch=Math.min(H*.42,W*.3),s=.5+.5*Math.sin(t*.03),px=cx+cl*(.42+.4*s),T=400-100*(px-cx-cl*.42)/(cl*.4);
ctx.fillStyle='#e9e2d6';ctx.fillRect(cx-10,cy-ch/2-10,cl+10,ch+20);ctx.strokeStyle='#b8a88f';ctx.lineWidth=1;for(var x=cx-8;x<cx+cl;x+=8){ctx.beginPath();ctx.moveTo(x,cy-ch/2-10);ctx.lineTo(x+6,cy-ch/2);ctx.stroke();ctx.beginPath();ctx.moveTo(x,cy+ch/2);ctx.lineTo(x+6,cy+ch/2+10);ctx.stroke();}
var hot=(T-300)/100;ctx.fillStyle='rgba('+Math.round(120+120*hot)+',110,'+Math.round(220-120*hot)+',.18)';ctx.fillRect(cx,cy-ch/2,px-cx,ch);
for(var i=0;i<18;i++){var fx=((i*37)%100)/100,fy=((i*61)%100)/100;DOT(cx+6+fx*(px-cx-12)+Math.sin(t*.1*(.6+hot)+i)*3,cy-ch/2+6+fy*(ch-12)+Math.cos(t*.09+i)*3,2.4,VIOLET);}
LN(cx,cy-ch/2,cx+cl,cy-ch/2,INK,2.5);LN(cx,cy+ch/2,cx+cl,cy+ch/2,INK,2.5);LN(cx,cy-ch/2,cx,cy+ch/2,INK,2.5);
ctx.fillStyle='#b9c0c8';ctx.fillRect(px,cy-ch/2+2,10,ch-4);LN(px+10,cy,W*.92,cy,'#8d949c',5);
thm(W*.88,H*.85,H*.36,.25+.5*hot,RED);TB(Math.round(T)+' K',W*.88,H*.42,DRED,fs+1);
tag('parois calorifugées : Q = 0',W*.4,H*.1,INK,fs);tag('0,50 mol d’argon',cx+cl*.2,cy+ch/2+24,VIO_D,fs);
if(r>.5)tag('W = −ΔU = 624 J',W*.4,H*.9,DGREEN,fs+1);}},
  {t:"Plaque froide pour glace roulée : quelle masse d’acier ? (examen)",
   s:3,
   st:"Un glacier prépare des « glaces roulées » sur une plaque d’acier refroidie à <b>−25 °C</b>, puis débranchée. Il y verse <b>150 g</b> d’un mélange liquide à <b>10 °C</b>, que l’on assimile à de l’eau. Quelle masse minimale doit avoir la plaque pour que tout le mélange gèle sans autre refroidissement ? Acier : c = 460 J/(kg·K) ; eau : c = 4 186 J/(kg·K), L<sub>f</sub> = 334 kJ/kg ; échanges avec l’air négligés.<br><b>A.</b> 0,55 kg<br><b>B.</b> 3,50 kg<br><b>C.</b> 4,36 kg<br><b>D.</b> 4,90 kg",
   sol:"<b>D.</b> Masse minimale : à la fin, le mélange est tout juste entièrement solide à 0 °C et la plaque est remontée à 0 °C. Le mélange cède 0,150 × (4 186 × 10 + 334 000) = 56 379 J (refroidissement jusqu’à 0 °C, puis solidification). La plaque, de −25 °C à 0 °C, absorbe m × 460 × 25 = 11 500·m J. Donc m = 56 379/11 500 = <b>4,90 kg</b>.<br>A : oublie la chaleur latente de solidification. B : fait monter la plaque jusqu’à 10 °C au lieu de 0 °C. C : oublie de refroidir le liquide de 10 °C à 0 °C.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;
var y=H*.66,x0=W*.1,x1=W*.9,th=Math.max(14,H*.08);
ctx.fillStyle='#59616a';ctx.fillRect(x0+W*.05,y+th,W*.7,H*.2);floor(W*.03,W*.97,y+th+H*.2);
var g=ctx.createLinearGradient(0,y,0,y+th);g.addColorStop(0,'#e9eef3');g.addColorStop(.3,'#b6c0ca');g.addColorStop(1,'#7c868f');ctx.fillStyle=g;ctx.fillRect(x0,y,x1-x0,th);
ctx.fillStyle='rgba(255,255,255,.75)';for(var i=0;i<22;i++)DOT(x0+((i*41)%100)/100*(x1-x0),y+2+((i*17)%5),1.3,'#fff');
var cxp=W*.42,cyp=H*.2,s=(t*.01)%1;ctx.save();ctx.translate(cxp,cyp);ctx.rotate(1.0);ctx.fillStyle='#f6f0e6';ctx.strokeStyle=GREY;ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-W*.04,-H*.06,W*.08,H*.12,5);ctx.fill();ctx.stroke();ctx.restore();
ctx.strokeStyle='rgba(244,226,190,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cxp+W*.03,cyp+H*.04);ctx.quadraticCurveTo(cxp+W*.06,cyp+H*.2,cxp+W*.08,y-2);ctx.stroke();
ctx.fillStyle='rgba(244,226,190,.95)';ctx.beginPath();ctx.ellipse(W*.52,y-3,W*.16*(.6+.4*s),4,0,0,7);ctx.fill();
ctx.save();ctx.translate(W*.74,y-H*.1);ctx.rotate(-.5);ctx.fillStyle='#c9cfd5';ctx.fillRect(-W*.05,-3,W*.08,6);ctx.fillStyle='#4a4a4a';ctx.fillRect(W*.03,-4,W*.06,8);ctx.restore();
tag('plaque d’acier : −25 °C',W*.3,y+th+18,BLUE_D,fs);tag('150 g de mélange à 10 °C',cxp+(m?W*.26:W*.2),cyp,ORANGE,fs);
if(r>.5)tag('m min = 4,90 kg',W*.5,H*.06,DGREEN,fs+1);else tag('masse minimale de la plaque ?',W*.5,H*.06,INK,fs);}},
  {t:"Puissance nette rayonnée par un radiateur (examen)",
   s:2,
   st:"Un radiateur à eau chaude présente une surface rayonnante de <b>1,2 m²</b> à <b>60 °C</b>, d’émissivité <b>0,90</b>. Les murs de la pièce sont à <b>19 °C</b>. On admet que le radiateur absorbe le rayonnement des murs avec la même émissivité. Quelle puissance nette perd-il par rayonnement ? (σ = 5,67·10⁻⁸ W/(m²·K⁴))<br><b>A.</b> 0,17 W<br><b>B.</b> 0,79 W<br><b>C.</b> 308 W<br><b>D.</b> 754 W",
   sol:"<b>C.</b> P<sub>nette</sub> = eσA·(T⁴ − T<sub>murs</sub>⁴), avec les températures en kelvins : T = 333,15 K et T<sub>murs</sub> = 292,15 K. P = 0,90 × 5,67·10⁻⁸ × 1,2 × (333,15⁴ − 292,15⁴) ≈ <b>308 W</b>.<br>A : élève à la puissance 4 l’écart de température (41 K). B : calcule les T⁴ en °C. D : ne compte que l’émission du radiateur et oublie ce qu’il reçoit des murs.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;function hd(x,y,ux,uy,c,s){s=s||8;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+ux*s,y+uy*s);ctx.lineTo(x-uy*s*.6,y+ux*s*.6);ctx.lineTo(x+uy*s*.6,y-ux*s*.6);ctx.closePath();ctx.fill();}function wv(x1,y1,x2,y2,c,w){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(var i=0;i<=48;i++){var s=i/48*(L-9),a=Math.sin(s*.33-t*.18)*4;var X=x1+ux*s-uy*a,Y=y1+uy*s+ux*a;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();hd(x2-ux*9,y2-uy*9,ux,uy,c,8);}
var wx=W*.1,gy=H*.9;floor(W*.03,W*.97,gy);wall(wx,H*.06,gy,-1);wall(W*.92,H*.06,gy,1);
var rx=wx+6,ry=H*.36,rw=W*.06,rh=H*.42,fl=.85+.15*Math.sin(t*.1);
for(var i=0;i<6;i++){var g=ctx.createLinearGradient(rx,0,rx+rw,0);g.addColorStop(0,'#c9cfd5');g.addColorStop(.5,'#f4f6f8');g.addColorStop(1,'#a7afb8');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(rx+i*0,ry+i*rh/6,rw,rh/6-3,3);ctx.fill();}
ctx.save();ctx.shadowColor='rgba(226,75,74,'+(.5*fl)+')';ctx.shadowBlur=16;ctx.strokeStyle='rgba(226,75,74,.6)';ctx.lineWidth=2;ctx.strokeRect(rx,ry,rw,rh);ctx.restore();
for(var k=0;k<3;k++){var y=ry+rh*(.2+.3*k);wv(rx+rw+6,y,W*.84,y-H*.06+k*H*.06,RED,2.6);}
for(var k2=0;k2<2;k2++){var y2=ry+rh*(.35+.3*k2);wv(W*.84,y2+H*.04,rx+rw+10,y2,BLUE,1.4);}
tag('1,2 m² · 60 °C · e = 0,90',rx+rw+W*.2,ry-H*.12,DRED,fs);tag('murs à 19 °C',W*.78,H*.14,BLUE_D,fs);
if(r>.5)tag('P nette ≈ 308 W',W*.52,H*.86,DGREEN,fs+1);}},
  {t:"Moteur Diesel : ΔU de l’air avant l’échappement (examen)",
   s:3,
   st:"Dans un cylindre de moteur Diesel, <b>0,060 mol</b> d’air (gaz parfait diatomique) à <b>300 K</b> subit : (1) une compression adiabatique qui porte sa température à <b>910 K</b> ; (2) une combustion à pression constante qui la porte à <b>1 950 K</b> ; (3) une détente adiabatique jusqu’à <b>880 K</b>, juste avant l’ouverture de la soupape. On néglige la quantité de carburant. Quelle est la variation totale de l’énergie interne de l’air ? (R = 8,314 J/(mol·K))<br><b>A.</b> 289 J<br><b>B.</b> 723 J<br><b>C.</b> 1 013 J<br><b>D.</b> 1 816 J",
   sol:"<b>B.</b> L’énergie interne d’un gaz parfait ne dépend que de sa température : seuls comptent l’état de départ (300 K) et l’état d’arrivée (880 K), pas les étapes intermédiaires. ΔU = n·C<sub>v</sub>·ΔT = 0,060 × (5/2) × 8,314 × (880 − 300) = <b>723 J</b>.<br>A : n·R·ΔT oublie le facteur 5/2 de C<sub>v</sub>. C : utilise C<sub>p</sub> = 7R/2 au lieu de C<sub>v</sub> ; C<sub>p</sub> ne sert qu’à calculer une chaleur à pression constante. D : c’est la chaleur reçue pendant la combustion, n·C<sub>p</sub>·(1 950 − 910) ; or ΔU = Q − W, et l’air fournit aussi du travail.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var ox=W*.13,oy=H*.86,gw=W*.8,gh=H*.72;function X(v){return ox+gw*v/7;}function Y(q){return oy-gh*q/13.6;}LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('p',ox-12,oy-gh+8,GREY,fs+1);TB('V',ox+gw-4,oy+18,GREY,fs+1);TB('allure, échelles non respectées',ox+gw,oy-gh+4,GREY,fs-1,'right');var p2=Math.pow(6,1.4),p4=p2*Math.pow(2.2/6,1.4),v;function c1(v){return Math.pow(6/v,1.4);}function c3(v){return p2*Math.pow(2.2/v,1.4);}ctx.strokeStyle='#e3e6ea';ctx.setLineDash([4,4]);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(X(6),Y(p4));ctx.lineTo(X(6),Y(1));ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle=BLUE;ctx.lineWidth=3;ctx.beginPath();for(v=6;v>=.999;v-=.05){v<6?ctx.lineTo(X(v),Y(c1(v))):ctx.moveTo(X(v),Y(c1(v)));}ctx.stroke();A(X(3.4),Y(c1(3.4)),X(3)-X(3.4),Y(c1(3))-Y(c1(3.4)),BLUE,'',3);LN(X(1),Y(p2),X(2.2),Y(p2),RED,3);A(X(1.4),Y(p2),X(1.8)-X(1.4),0,RED,'',3);ctx.strokeStyle=VIOLET;ctx.lineWidth=3;ctx.beginPath();for(v=2.2;v<=6.001;v+=.05){v>2.2?ctx.lineTo(X(v),Y(c3(v))):ctx.moveTo(X(v),Y(c3(v)));}ctx.stroke();A(X(3.6),Y(c3(3.6)),X(4)-X(3.6),Y(c3(4))-Y(c3(3.6)),VIOLET,'',3);[[6,1,'300 K',8,4,'left'],[1,p2,'910 K',-8,4,'right'],[2.2,p2,'1 950 K',8,-8,'left'],[6,p4,'880 K',8,4,'left']].forEach(function(a){DOT(X(a[0]),Y(a[1]),5,INK);TB(a[2],X(a[0])+a[3],Y(a[1])+a[4],INK,fs,a[5]);});TB('départ',X(6)+8,Y(1)+4+fs+2,GREY,fs-1,'left');TB('arrivée',X(6)+8,Y(p4)-fs,GREY,fs-1,'left');TB('(1) Q = 0',X(1.6)+10,Y(c1(1.6))+4,BLUE_D,fs,'left');TB('(2) p = cte',X(1.22),Y(p2)+fs+8,DRED,fs,'left');TB('(3) Q = 0',X(3.9)+6,Y(c3(3.9))-10,VIO_D,fs,'left');var s=(t*.003)%1,P;if(s<.35){v=6-5*s/.35;P={x:X(v),y:Y(c1(v))};}else if(s<.5){v=1+1.2*(s-.35)/.15;P={x:X(v),y:Y(p2)};}else if(s<.85){v=2.2+3.8*(s-.5)/.35;P={x:X(v),y:Y(c3(v))};}else P={x:X(6),y:Y(p4)};DOT(P.x,P.y,6,ORA2);if(r>.4){ctx.globalAlpha=Math.min(1,(r-.4)/.4);tag('ΔU = n·Cv·(880 − 300)',X(4.9),Y(10.3),DGREEN,fs+1);tag('ne dépend que de T',X(4.9),Y(10.3)+fs*2.1,DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Courbe de refroidissement : chaleur latente de fusion (examen)",
   s:3,
   st:"Un échantillon de <b>30 g</b> d’une substance pure, liquide au départ, est placé dans un refroidisseur qui lui retire de la chaleur à un rythme constant de <b>12 W</b>. Le graphique montre sa température en fonction du temps (t en minutes, θ en °C). Que vaut la chaleur latente de fusion de la substance ?<br><b>A.</b> 1,3 kJ/kg<br><b>B.</b> 1,6 kJ/kg<br><b>C.</b> 96 kJ/kg<br><b>D.</b> 144 kJ/kg",
   sol:"<b>C.</b> Le palier à 72 °C est la solidification : la température ne varie pas tant que du liquide se transforme en solide. Il dure de 2,0 à 6,0 min, soit 4,0 min = 240 s. Chaleur retirée pendant le palier : Q = P·Δt = 12 × 240 = 2 880 J, pour 0,030 kg : L<sub>f</sub> = 2 880/0,030 = 96 000 J/kg = <b>96 kJ/kg</b> (la solidification rend exactement la chaleur latente de fusion).<br>A : divise en plus par 72 °C, comme pour une capacité thermique ; pendant un changement d’état, la température ne varie pas. B : garde la durée en minutes (12 × 4,0/0,030 = 1 600 J/kg). D : compte toute la chaleur retirée depuis le début (6,0 min), refroidissement du liquide compris.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var ox=W*.14,oy=H*.84,gw=W*.8,gh=H*.72;function X(q){return ox+gw*q/9;}function Y(c){return oy-gh*(c-20)/90;}LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('t (min)',ox+gw,oy+30,GREY,fs,'right');TB('θ (°C)',ox+4,oy-gh-6,GREY,fs,'left');var P=[[0,95],[2,72],[6,72],[8,35]];[2,6,8].forEach(function(q){LN(X(q),oy,X(q),Y(q===8?35:72),'#e3e6ea',1,[3,3]);T(String(q),X(q),oy+14,GREY,fs-1);});T('0',ox,oy+14,GREY,fs-1);[[95,0],[72,6],[35,8]].forEach(function(a){LN(ox,Y(a[0]),X(a[1]),Y(a[0]),'#e3e6ea',1,[3,3]);T(String(a[0]),ox-5,Y(a[0])+4,GREY,fs-1,'right');});if(r>0){ctx.globalAlpha=r;LN(X(2),Y(72),X(6),Y(72),GREEN,8);ctx.globalAlpha=1;}ctx.strokeStyle=BLUE_D;ctx.lineWidth=3;ctx.beginPath();P.forEach(function(a,i){i?ctx.lineTo(X(a[0]),Y(a[1])):ctx.moveTo(X(a[0]),Y(a[1]));});ctx.stroke();var s=(t*.003)%1,q=s*8,c=35;for(var i=0;i<P.length-1;i++){if(q>=P[i][0]&&q<=P[i+1][0]){c=P[i][1]+(P[i+1][1]-P[i][1])*(q-P[i][0])/(P[i+1][0]-P[i][0]);}}DOT(X(q),Y(c),6,ORA2);TB('liquide',X(1)+8,Y(86),GREY,fs-1,'left');TB('solidification',X(4),Y(72)-9,GREY,fs-1);TB('solide',X(7)+8,Y(56),GREY,fs-1,'left');tag('30 g · 12 W retirés',X(5.6),Y(100),INK,fs);if(r>.4){ctx.globalAlpha=Math.min(1,(r-.4)/.4);tag('Δt = 4,0 min = 240 s',X(4),Y(60),DGREEN,fs+1);tag('L = 12 × 240/0,030 = 96 kJ/kg',X(3.8),Y(42),DGREEN,fs);ctx.globalAlpha=1;}}},
  {t:"Refroidi à piston bloqué, puis comprimé à température constante (examen)",
   s:4,
   st:"Un cylindre fermé par un piston contient <b>0,50 mol</b> de diazote (gaz parfait diatomique) à <b>400 K</b>. (1) On bloque le piston et on refroidit le gaz jusqu’à ce que sa pression soit divisée par deux. (2) On libère le piston et on comprime lentement le gaz, à température constante, jusqu’à ce que sa pression retrouve sa valeur de départ. Quelle chaleur le gaz cède-t-il au total pendant ces deux étapes ? (R = 8,314 J/(mol·K))<br><b>A.</b> 2,08 kJ<br><b>B.</b> 2,65 kJ<br><b>C.</b> 3,23 kJ<br><b>D.</b> 3,49 kJ",
   sol:"<b>B.</b> Étape (1), volume constant : p/T reste constant, donc diviser la pression par deux divise la température par deux : T₂ = 200 K. Aucun travail : Q₁ = n·C<sub>v</sub>·ΔT = 0,50 × (5/2) × 8,314 × (200 − 400) = −2 078 J.<br>Étape (2), isotherme à <b>200 K</b> : pour doubler la pression, il faut diviser le volume par deux. ΔU = 0, donc Q₂ = W₂ = nRT₂·ln(V<sub>f</sub>/V<sub>i</sub>) = 0,50 × 8,314 × 200 × ln(1/2) = −576 J.<br>Total : Q = −2 655 J ; le gaz cède <b>2,65 kJ</b>.<br>A : croit qu’une transformation à température constante n’échange pas de chaleur ; c’est ΔU qui est nul, pas Q. C : fait l’isotherme à 400 K, en oubliant que l’étape (1) a changé la température. D : utilise C<sub>p</sub> = 7R/2 pour l’étape à volume constant.",
   d:function(p){var r=(typeof cxE!=='undefined'&&ctx===cxE)?p:0,m=W<520,fs=m?10:12,t=tG||0;var ox=W*.15,oy=H*.86,gw=W*.76,gh=H*.72;function X(v){return ox+gw*v/1.3;}function Y(q){return oy-gh*q/1.25;}LN(ox,oy,ox+gw,oy,AX,1.5);LN(ox,oy,ox,oy-gh,AX,1.5);TB('p',ox-12,oy-gh+8,GREY,fs+1);TB('V',ox+gw-4,oy+18,GREY,fs+1);LN(X(1),oy,X(1),Y(.5),'#e3e6ea',1,[3,3]);LN(X(.5),oy,X(.5),Y(1),'#e3e6ea',1,[3,3]);LN(ox,Y(1),X(.5),Y(1),'#e3e6ea',1,[3,3]);LN(ox,Y(.5),X(1),Y(.5),'#e3e6ea',1,[3,3]);T('V₁',X(1),oy+15,GREY,fs);T('V₁/2',X(.5),oy+15,GREY,fs);T('p₁',ox-6,Y(1)+4,GREY,fs,'right');T('p₁/2',ox-6,Y(.5)+4,GREY,fs,'right');var v;ctx.strokeStyle='#d6dae0';ctx.setLineDash([4,4]);ctx.lineWidth=1.2;ctx.beginPath();for(v=.82;v<=1.29;v+=.02){v>.82?ctx.lineTo(X(v),Y(1/v)):ctx.moveTo(X(v),Y(1/v));}ctx.stroke();ctx.beginPath();for(v=1;v<=1.29;v+=.02){v>1?ctx.lineTo(X(v),Y(.5/v)):ctx.moveTo(X(v),Y(.5/v));}ctx.stroke();ctx.setLineDash([]);LN(X(1),Y(1),X(1),Y(.5),BLUE,3);A(X(1),Y(.82),0,Y(.68)-Y(.82),BLUE,'',3);ctx.strokeStyle=ORA2;ctx.lineWidth=3;ctx.beginPath();for(v=1;v>=.4999;v-=.02){v<1?ctx.lineTo(X(v),Y(.5/v)):ctx.moveTo(X(v),Y(.5/v));}ctx.stroke();A(X(.74),Y(.5/.74),X(.66)-X(.74),Y(.5/.66)-Y(.5/.74),ORA2,'',3);DOT(X(1),Y(1),5,INK);DOT(X(1),Y(.5),5,INK);DOT(X(.5),Y(1),5,INK);TB('départ : 400 K',X(1)-8,Y(1)-10,INK,fs,'right');TB('fin',X(.5),Y(1)-10,INK,fs);TB('(1) V = cte',X(1)+8,Y(.75)+4,BLUE_D,fs,'left');TB('(2) T = cte',X(.62)-4,Y(.5/.62)+fs+10,ORA2,fs,'right');var s=(t*.004)%1,P;if(s<.4){P={x:X(1),y:Y(1-.5*s/.4)};}else if(s<.9){v=1-.5*(s-.4)/.5;P={x:X(v),y:Y(.5/v)};}else P={x:X(.5),y:Y(1)};DOT(P.x,P.y,6,VIOLET);if(r>.4){ctx.globalAlpha=Math.min(1,(r-.4)/.4);TB('200 K',X(1)+8,Y(.5)+fs+6,DGREEN,fs,'left');TB('200 K',X(.5)-10,Y(1)+fs+6,DGREEN,fs,'right');tag('Q₁ = −2 078 J',X(.42),Y(.4),DGREEN,fs);tag('Q₂ = −576 J',X(.42),Y(.4)+fs*2.2,DGREEN,fs);tag('Q = −2,65 kJ : cédés',X(.42),Y(.4)+fs*4.6,DGREEN,fs+1);ctx.globalAlpha=1;}}}
 ]}
]);
