/* Exercices d'analyse dimensionnelle de physique BA1, écrits par SFA (25 décembre 2026).
   Rangés à la fin du chapitre « Vecteurs : somme, scalaire, vectoriel » (Outils mathématiques), après examens-plus.js :
   les adresses existantes ne bougent pas, et la simulation « Analyse dimensionnelle » mène au premier (#c=1&e=32).
   Ajouter les suivants À LA FIN de cette liste. Même format que examens-plus.js. */
window.PHYS_QCM_PLUS = (window.PHYS_QCM_PLUS || []).concat([
 {ch:"Vecteurs : somme, scalaire, vectoriel", ex:[
  {t:"Analyse dimensionnelle : distance de freinage",
   s:1,
   st:"Une voiture roule à la vitesse v (en m/s) quand le conducteur freine. Elle ralentit avec une décélération constante a (en m/s²). Tu ne te souviens plus de la formule de la distance de freinage d, mais tu sais vérifier des unités. Une seule de ces formules peut être juste. Laquelle ?<br><b>A.</b> d = v/(2a)<br><b>B.</b> d = v²/(2a)<br><b>C.</b> d = 2a/v²<br><b>D.</b> d = v·a²",
   sol:"<b>B.</b> Une distance s’exprime en mètres. [v²/a] = (m²·s⁻²)/(m·s⁻²) = <b>m</b> ✓. Le 2 est un nombre pur : il ne change rien aux unités. Les pièges : <b>A</b> donne (m·s⁻¹)/(m·s⁻²) = s : c’est un temps, pas une distance ; <b>C</b> est la formule retournée : elle s’exprime en m⁻¹ ; <b>D</b> donne m³·s⁻⁵, qui ne correspond à rien d’utile. Conséquence à retenir : d dépend du CARRÉ de la vitesse. Si tu roules 2 fois plus vite, il te faut 4 fois plus de distance pour t’arrêter.",
   d:function(p){var fs=W<520?11:13,gy=H*.66,t=(tGlob/60)%4.2,x0=W*.05,D=W*.56,T0=2.6,u=Math.min(1,t/T0),x=x0+D*(2*u-u*u),vv=1-u;
ctx.fillStyle='#eef1f4';ctx.fillRect(0,gy,W,H*.16);LN(0,gy,W,gy,'#b9c0c8',2);LN(0,gy+H*.08,W,gy+H*.08,'#fff',3,[18,14]);
var k=Math.min(W*.2,H*.36,150)/100,cw=100*k;ctx.save();ctx.translate(x,gy-2);ctx.scale(k,k);ctx.rotate(vv>.02?.02:0);
var cg=ctx.createLinearGradient(0,-40,0,-8);cg.addColorStop(0,'#6fb0ec');cg.addColorStop(1,'#2f78c4');ctx.fillStyle=cg;ctx.strokeStyle='#1d4f86';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(2,-10);ctx.lineTo(2,-22);ctx.quadraticCurveTo(3,-26,10,-27);ctx.lineTo(24,-29);ctx.quadraticCurveTo(32,-43,42,-43);ctx.lineTo(58,-43);ctx.quadraticCurveTo(66,-42,75,-28);ctx.quadraticCurveTo(96,-26,98,-18);ctx.lineTo(98,-10);ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='#dcecfa';ctx.beginPath();ctx.moveTo(30,-29);ctx.quadraticCurveTo(35,-39,42,-39);ctx.lineTo(48,-39);ctx.lineTo(48,-28);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(51,-39);ctx.lineTo(57,-39);ctx.quadraticCurveTo(64,-38,69,-28);ctx.lineTo(51,-28);ctx.closePath();ctx.fill();
ctx.fillStyle=vv>.02?'#ff3b30':'#c98b86';ctx.fillRect(1,-22,5,7);if(vv>.02){ctx.fillStyle='rgba(255,59,48,.22)';ctx.beginPath();ctx.arc(1,-18,11,0,7);ctx.fill();}ctx.fillStyle='#ffe9a8';ctx.fillRect(92,-20,5,5);
[22,78].forEach(function(o){DOT(o,-8,9.5,'#2b3038');DOT(o,-8,5,'#c3cad2');var an=(x/k)/9.5;LN(o-4*Math.cos(an),-8-4*Math.sin(an),o+4*Math.cos(an),-8+4*Math.sin(an),'#6b7480',1.4);});ctx.restore();
if(vv>.05)A(x+cw+6,gy-20*k,cw*.6*vv,0,BLUE_D,'v',3);
if(vv>.02)A(x+cw*.62,gy-54*k,-cw*.5,0,ORA2,'a',3);
LN(x0,gy+H*.2,x0+D,gy+H*.2,VIOLET,1.6);LN(x0,gy+H*.17,x0,gy+H*.23,VIOLET,1.6);LN(x0+D,gy+H*.17,x0+D,gy+H*.23,VIOLET,1.6);
TB('distance de freinage d (en m)',x0+D/2,gy+H*.2+fs+7,VIOLET,fs);
if(p>0){ctx.globalAlpha=p;tag('[v²/a] = (m²/s²) ÷ (m/s²) = m',W*.5,H*.13,DGREEN,fs+1);ctx.globalAlpha=1;}else TB('Quelle formule donne des mètres ?',W*.5,H*.13+4,INK,fs+1);
}},
  {t:"Analyse dimensionnelle : l’intrus parmi les énergies",
   s:1,
   st:"Quatre expressions, mais une seule n’est <b>pas</b> une énergie. Laquelle ?<br>(k : raideur d’un ressort en N/m ; x et h : longueurs ; p : pression en Pa ; V : volume ; m : masse ; g : accélération de la pesanteur ; v : vitesse.)<br><b>A.</b> ½·k·x²<br><b>B.</b> p·V<br><b>C.</b> m·g·v<br><b>D.</b> m·g·h",
   sol:"<b>C.</b> Une énergie s’exprime en joules : 1 J = 1 N·m = 1 kg·m²·s⁻². <b>A</b> : (N/m)·m² = N·m = J ✓. <b>B</b> : Pa·m³ = (N/m²)·m³ = N·m = J ✓. <b>D</b> : m·g est une force, en newtons, multipliée par une hauteur : N·m = J ✓. <b>C</b> : m·g·v = N·(m/s) = J/s = <b>W</b> : c’est une puissance, celle qu’il faut pour soulever la masse m à la vitesse constante v. Une astuce qui fait gagner du temps : repère d’abord une force (k·x, m·g) ou une pression, au lieu de tout écrire en kg, m et s.",
   d:function(p){var fs=W<520?11:13,two=W<560,cols=two?2:4,cw=W*.92/cols,hh=two?H*.38:H*.56,t=tGlob/60,q=[['½·k·x²','(N/m)·m²','J'],['p·V','(N/m²)·m³','J'],['m·g·v','N·(m/s)','W'],['m·g·h','N·m','J']];
TB(p>.5?'Trois énergies, une puissance':'Laquelle n’est pas une énergie ?',W*.5,H*.1,p>.5?DGREEN:INK,fs+1);
q.forEach(function(c,i){var x=W*.04+cw*(i%cols)+cw/2,y=(two?H*.35:H*.52)+Math.floor(i/cols)*hh*1.08,w=cw*.45,h=hh*.46,bad=i===2,on=p>0;
 ctx.fillStyle=on?(bad?'#fbecec':'#e6f4ee'):'#f5f7fa';ctx.strokeStyle=on?(bad?RED:GREEN):AX;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-w,y-h,2*w,2*h,10);ctx.fill();ctx.stroke();
 var o=Math.sin(t*2.6+i),z=Math.min(w*.8/50,h*.5/28,2.1),w0=w,h0=h,x_=x,iy;ctx.save();ctx.translate(x,y-h*.3);ctx.scale(z,z);x=0;iy=0;w=62;
 if(i===0){LN(-44,-14,-44,14,INK,3);spring(-44,12+o*9,0,7);blockR(23+o*9,0,11,11,BLUE);}
 if(i===1){var pw=w*.5,ph=26,yy=iy-8+o*5;ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-pw,iy-22);ctx.lineTo(x-pw,iy+ph-6);ctx.lineTo(x+pw,iy+ph-6);ctx.lineTo(x+pw,iy-22);ctx.stroke();ctx.fillStyle='rgba(55,138,221,.18)';ctx.fillRect(x-pw+1,yy,2*pw-2,iy+ph-7-yy);ctx.fillStyle='#8a94a0';ctx.fillRect(x-pw+1,yy-6,2*pw-2,6);}
 if(i===2){var r=((t*.55)%1);LN(x,iy-26,x,iy+18-34*r,'#8a8f96',1.6);DOT(x,iy-26,4,INK);blockR(x,iy+18-34*r+7,10,7,ORA2);A(x+18,iy+22-34*r+7,0,-18,BLUE_D,'',2);}
 if(i===3){floor(x-w*.5,x+w*.5,iy+20);blockR(x,iy-14,10,8,BLUE);LN(x+20,iy-6,x+20,iy+20,VIOLET,1.4,[3,3]);TB('h',x+30,iy+10,VIOLET,fs-1);}
 ctx.restore();x=x_;w=w0;h=h0;TB(c[0],x,y+h*.52,INK,fs+3);if(on){ctx.globalAlpha=p;TB(c[1]+' = '+c[2],x,y+h*.52+fs+7,bad?DRED:DGREEN,fs-1);ctx.globalAlpha=1;}});
}},
  {t:"Analyse dimensionnelle : ce qu’elle ne peut pas te dire",
   s:2,
   st:"À l’examen, tu hésites entre quatre formules pour l’énergie cinétique d’une balle de masse m et de vitesse v : <b>(1)</b> E = m·v² ; <b>(2)</b> E = ½·m·v² ; <b>(3)</b> E = ½·m·v ; <b>(4)</b> E = ½·m²·v. Tu n’as que l’analyse dimensionnelle pour trancher. Que peux-tu affirmer ?<br><b>A.</b> Seule la formule (2) est homogène, donc c’est la bonne.<br><b>B.</b> Les formules (3) et (4) sont fausses, mais tu ne peux pas choisir entre (1) et (2).<br><b>C.</b> Les formules (1) et (2) sont homogènes, donc elles sont justes toutes les deux.<br><b>D.</b> Rien : aucune formule ne peut être écartée.",
   sol:"<b>B.</b> Une énergie s’exprime en kg·m²·s⁻². (1) et (2) donnent toutes les deux kg·m²·s⁻² : homogènes. (3) donne kg·m·s⁻¹ (une quantité de mouvement) et (4) donne kg²·m·s⁻¹ : elles sont <b>fausses à coup sûr</b>. Mais le facteur ½ est un nombre sans dimension : l’analyse dimensionnelle ne le voit pas. C’est la physique (le travail de la force) qui montre que (2) est la bonne. À retenir : <b>pas homogène ⇒ fausse ; homogène ⇒ peut-être juste</b>. Les pièges : <b>A</b> croit que le ½ change l’unité ; <b>C</b> confond « homogène » et « juste » ; <b>D</b> oublie que (3) et (4) n’ont pas l’unité d’une énergie.",
   d:function(p){var fs=W<520?11:13,t=(tGlob/60)%2.4,q=[['(1)  m·v²','kg·m²/s²',1],['(2)  ½·m·v²','kg·m²/s²',1],['(3)  ½·m·v','kg·m/s',0],['(4)  ½·m²·v','kg²·m/s',0]],x0=W*.05,wL=W*.44,rh=H*.17,y0=H*.18;
q.forEach(function(c,i){var y=y0+i*rh*1.16;ctx.fillStyle=p>0?(c[2]?'#e6f4ee':'#fbecec'):'#f5f7fa';ctx.strokeStyle=p>0?(c[2]?GREEN:RED):AX;ctx.lineWidth=1.8;ctx.beginPath();ctx.roundRect(x0,y,wL,rh,8);ctx.fill();ctx.stroke();TB(c[0],x0+12,y+rh/2+5,INK,fs+2,'left');
 if(p>0){ctx.globalAlpha=p;TB(c[1],x0+wL-10,y+rh/2+5,c[2]?DGREEN:DRED,fs-1,'right');if(!c[2])LN(x0+8,y+rh/2,x0+8+(wL*.44)*p,y+rh/2,RED,2);ctx.globalAlpha=1;}});
var gy=H*.72,bx=W*.56+(W*.34)*(t/2.4),R=Math.min(15,H*.055);floor(W*.54,W*.97,gy);
for(var i=1;i<5;i++){ctx.globalAlpha=.12*(5-i);DOT(bx-i*13>W*.55?bx-i*13:bx,gy-R-2,R*(1-i*.08),'#D85A30');}ctx.globalAlpha=1;DOT(bx,gy-R-2,R,'#e58a5f');DOT(bx-R*.3,gy-R*1.35-2,R*.35,'#f7d3c0');A(bx+R+3,gy-R-2,Math.min(38,W*.08),0,BLUE,'v',2.4);TB('masse m',bx,gy-2*R-12,GREY,fs-1);
if(p>.4){ctx.globalAlpha=Math.min(1,(p-.4)*2);tag('le ½ n’a pas d’unité :',W*.755,H*.2,INK,fs);tag('les unités ne le voient pas',W*.755,H*.2+fs*1.8,DGREEN,fs);ctx.globalAlpha=1;}else TB('Énergie cinétique : E = ?',W*.755,H*.22,INK,fs+1);
}},
  {t:"Analyse dimensionnelle : unité de la conductivité thermique",
   s:2,
   st:"En hiver, la chaleur traverse une vitre. La puissance perdue Φ (en watts) vaut <b>Φ = λ·S·ΔT/e</b>, où S est la surface de la vitre (m²), ΔT la différence de température entre ses deux faces (K) et e son épaisseur (m). Quelle est l’unité de la conductivité thermique λ, écrite avec les <b>unités de base</b> du SI ?<br><b>A.</b> kg·m·s⁻²·K⁻¹<br><b>B.</b> kg·s⁻³·K⁻¹<br><b>C.</b> kg·m³·s⁻³·K⁻¹<br><b>D.</b> kg·m·s⁻³·K⁻¹",
   sol:"<b>D.</b> On isole λ = Φ·e/(S·ΔT), donc [λ] = W·m/(m²·K) = <b>W·m⁻¹·K⁻¹</b>, l’unité que tu trouves dans les tables. Puis on descend aux unités de base : 1 W = 1 J/s = 1 kg·m²·s⁻³. Donc [λ] = kg·m²·s⁻³·m⁻¹·K⁻¹ = <b>kg·m·s⁻³·K⁻¹</b>. Les pièges : <b>A</b> prend Φ pour une énergie en joules (kg·m²·s⁻²) au lieu d’une puissance ; <b>B</b> oublie l’épaisseur e : on obtient des W·m⁻²·K⁻¹ ; <b>C</b> multiplie par m au lieu de diviser (W·m·K⁻¹).",
   d:function(p){var fs=W<520?11:13,x1=W*.4,e=W*.13,yt=H*.12,yb=H*.86,t=tGlob/60;
var g1=ctx.createLinearGradient(0,0,x1,0);g1.addColorStop(0,'#fde3d3');g1.addColorStop(1,'#fdf1e9');ctx.fillStyle=g1;ctx.fillRect(0,yt,x1,yb-yt);
var g2=ctx.createLinearGradient(x1+e,0,W,0);g2.addColorStop(0,'#eaf3fb');g2.addColorStop(1,'#cfe3f5');ctx.fillStyle=g2;ctx.fillRect(x1+e,yt,W-x1-e,yb-yt);
var g3=ctx.createLinearGradient(x1,0,x1+e,0);g3.addColorStop(0,'#f3cdb8');g3.addColorStop(.5,'#e3e6ea');g3.addColorStop(1,'#a9cbe8');ctx.fillStyle=g3;ctx.fillRect(x1,yt,e,yb-yt);ctx.strokeStyle='#7f8b98';ctx.lineWidth=1.6;ctx.strokeRect(x1,yt,e,yb-yt);
LN(x1+e*.2,yt+18,x1+e*.55,yt+18+e*.6,'rgba(255,255,255,.8)',3);
for(var i=0;i<4;i++){var u=((t*.32+i*.25)%1),x=W*.12+u*W*.72,y=H*(.34+.1*(i%4)),al=Math.sin(Math.PI*u);ctx.globalAlpha=Math.max(0,al);A(x-26,y,34,0,u<.5?ORA2:'#5b93c9','',2.8);}ctx.globalAlpha=1;
TB('intérieur : chaud',W*.03,yt+fs+7,ORA2,fs,'left');TB('extérieur : froid',W*.97,yt+fs+7,BLUE_D,fs,'right');TB('vitre',x1+e/2,yt-6,INK,fs);
LN(x1,yb+9,x1+e,yb+9,VIOLET,1.6);LN(x1,yb+4,x1,yb+14,VIOLET,1.6);LN(x1+e,yb+4,x1+e,yb+14,VIOLET,1.6);TB('e',x1+e/2,yb+9+fs+5,VIOLET,fs+1);TB('Φ = λ·S·ΔT/e',W*.03,yb+9+fs+5,INK,fs+1,'left');
if(p>0){ctx.globalAlpha=p;tag('[λ] = W/(m·K)',W*.78,H*.7,INK,fs);tag('= kg·m·s⁻³·K⁻¹',W*.78,H*.7+fs*1.9,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Analyse dimensionnelle : unité de la viscosité",
   s:2,
   st:"Une petite bille de rayon r tombe lentement dans du miel à la vitesse v. Le miel la freine avec la force de Stokes <b>F = 6π·η·r·v</b>, où η est la viscosité du miel. Quelle est l’unité de η dans le SI ?<br><b>A.</b> kg·m·s⁻¹<br><b>B.</b> kg·s⁻¹<br><b>C.</b> kg·m⁻¹·s⁻¹, c’est-à-dire des Pa·s<br><b>D.</b> kg·m⁻¹·s⁻², c’est-à-dire des Pa",
   sol:"<b>C.</b> On isole η = F/(6π·r·v) ; 6π est un nombre pur. [η] = N/(m·m·s⁻¹) = kg·m·s⁻²/(m²·s⁻¹) = <b>kg·m⁻¹·s⁻¹</b>. Et comme 1 Pa = 1 N/m² = 1 kg·m⁻¹·s⁻², c’est bien un pascal multiplié par une seconde : <b>Pa·s</b>. L’eau à 20 °C a une viscosité d’environ 1·10⁻³ Pa·s ; celle du miel est plusieurs milliers de fois plus grande. Les pièges : <b>A</b> correspond à des N·s, l’unité d’une impulsion ; <b>B</b> oublie de diviser par le rayon ; <b>D</b> est une pression : il manque la seconde qui vient de la vitesse.",
   d:function(p){var fs=W<520?11:13,x=W*.3,w=Math.min(W*.15,70),yt=H*.1,yb=H*.92,t=(tGlob/60)%5,y=yt+38+(yb-yt-62)*t/5,R=Math.min(13,H*.045);
var g=ctx.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#e2a02a');g.addColorStop(.35,'#f7cf6a');g.addColorStop(1,'#d18f1f');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x-w,yt+18,2*w,yb-yt-18,[0,0,10,10]);ctx.fill();
ctx.strokeStyle='#7f8b98';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-w,yt);ctx.lineTo(x-w,yb-8);ctx.quadraticCurveTo(x-w,yb,x-w+10,yb);ctx.lineTo(x+w-10,yb);ctx.quadraticCurveTo(x+w,yb,x+w,yb-8);ctx.lineTo(x+w,yt);ctx.stroke();
var b=ctx.createRadialGradient(x-R*.35,y-R*.4,1,x,y,R);b.addColorStop(0,'#fff');b.addColorStop(.4,'#b6bfc9');b.addColorStop(1,'#69737e');ctx.fillStyle=b;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();
A(x,y-R-1,0,-26,RED,'',2.6);TB('F',x+13,y-R-20,DRED,fs+1);TB('(seul le frottement F est dessiné)',W*.97,H*.16+fs+8,GREY,W<520?9:11,'right');A(x+R+9,y-8,0,20,BLUE_D,'',2.4);TB('v',x+R+20,y+8,BLUE_D,fs+1,'left');
TB('miel : viscosité η',x+w+14,yb-8,ORANGE,fs,'left');TB('F = 6π·η·r·v',W*.97,H*.16,INK,fs+2,'right');
if(p>0){ctx.globalAlpha=p;tag('[η] = N/(m · m/s)',W*.74,H*.42,INK,fs);tag('= kg·m⁻¹·s⁻¹ = Pa·s',W*.74,H*.42+fs*2.1,DGREEN,fs+1);ctx.globalAlpha=1;}
}},
  {t:"Analyse dimensionnelle : le nombre sans dimension du sang",
   s:2,
   st:"Dans une artère, l’écoulement du sang est calme (laminaire) ou agité (turbulent) selon la valeur d’un nombre <b>sans dimension</b>. Il se construit avec la masse volumique ρ du sang (kg/m³), sa vitesse moyenne v (m/s), le diamètre D de l’artère (m) et la viscosité η du sang (Pa·s = kg·m⁻¹·s⁻¹). Lequel de ces quotients est sans dimension ?<br><b>A.</b> ρ·v·D/η<br><b>B.</b> ρ·v/(D·η)<br><b>C.</b> η·v/(ρ·D)<br><b>D.</b> ρ·v²·D/η",
   sol:"<b>A.</b> Numérateur : [ρ·v·D] = kg·m⁻³ · m·s⁻¹ · m = kg·m⁻¹·s⁻¹, exactement l’unité de η : le quotient est un <b>nombre pur</b>. C’est le nombre de Reynolds, Re. Exemple pour l’aorte, avec ρ = 1 060 kg/m³, v = 0,30 m/s, D = 2,5 cm et η = 4,0·10⁻³ Pa·s : Re = 1 060 × 0,30 × 0,025/(4,0·10⁻³) ≈ <b>2,0·10³</b>, juste sous la limite d’environ 2 300 où l’écoulement dans un tube peut devenir turbulent. Les pièges : <b>B</b> s’exprime en m⁻² (le diamètre est du mauvais côté) ; <b>C</b> s’exprime en m²·s⁻² ; <b>D</b> s’exprime en m/s (une vitesse de trop).",
   d:function(p){var fs=W<520?11:13,yc=H*.45,R=H*.19,t=tGlob/60,x0=0,x1=W;
ctx.fillStyle='#f6d9d6';ctx.fillRect(x0,yc-R-10,x1,2*R+20);var g=ctx.createLinearGradient(0,yc-R,0,yc+R);g.addColorStop(0,'#c9423c');g.addColorStop(.5,'#ec7f78');g.addColorStop(1,'#c9423c');ctx.fillStyle=g;ctx.fillRect(x0,yc-R,x1,2*R);
LN(0,yc-R-10,W,yc-R-10,'#c98e89',1.5);LN(0,yc+R+10,W,yc+R+10,'#c98e89',1.5);
for(var i=0;i<26;i++){var f=((i*.37)%1)*1.76-.88,sp=1-f*f,x=((i*97)+t*95*sp)%(W+40)-20,y=yc+f*R;ctx.save();ctx.translate(x,y);ctx.rotate(.3*Math.sin(i*2));ctx.fillStyle='#9e2320';ctx.beginPath();ctx.ellipse(0,0,8.5,5,0,0,7);ctx.fill();ctx.fillStyle='#c4443e';ctx.beginPath();ctx.ellipse(0,0,4,2,0,0,7);ctx.fill();ctx.restore();}
[-.7,-.35,0,.35,.7].forEach(function(f){A(W*.12,yc+f*R,Math.min(74,W*.16)*(1-f*f),0,'#fff','',2.2);});TB('v : vitesse moyenne',W*.97,yc-R-20,DRED,fs,'right');
LN(W*.9,yc-R,W*.9,yc+R,'#fff',1.8);LN(W*.9-6,yc-R+1,W*.9+6,yc-R+1,'#fff',1.8);LN(W*.9-6,yc+R-1,W*.9+6,yc+R-1,'#fff',1.8);TB('D',W*.9-13,yc+5,'#fff',fs+3);
TB('sang : ρ et η',W*.03,yc-R-20,DRED,fs,'left');
if(p>0){ctx.globalAlpha=p;tag('[ρ·v·D] = [η] = kg·m⁻¹·s⁻¹',W*.5,H*.8,INK,fs+1);tag('Re = ρ·v·D/η n’a pas d’unité',W*.5,H*.8+fs*2.2,DGREEN,fs+1);ctx.globalAlpha=1;}else TB('Quel quotient n’a pas d’unité ?',W*.5,H*.85,INK,fs+1);
}},
  {t:"Analyse dimensionnelle : l’épaisseur de l’atmosphère",
   s:2,
   st:"Si on suppose que la température de l’air est la même partout, la pression diminue avec l’altitude h selon <b>p(h) = p₀·e<sup>−h/H</sup></b>. La longueur H ne dépend que de trois grandeurs mesurées au sol : la pression p₀ = 1,013·10⁵ Pa, la masse volumique de l’air ρ₀ = 1,20 kg/m³ et g = 9,81 m/s². La constante sans dimension vaut 1.<br><b>(a)</b> Trouve la formule de H par analyse dimensionnelle, puis calcule H.<br><b>(b)</b> Calcule la pression à 4 800 m, près du sommet du mont Blanc.",
   num:[{"q":"(a) Longueur H","v":8.61,"u":"km","p":{"8605":"unites","84.4":"formule"}},{"q":"(b) Pression à 4 800 m","v":58.0,"u":"kPa","p":{"57990":"unites","44.8":"concept"}}],
   sol:"<b>(a)</b> On note M, L et T les dimensions d’une masse, d’une longueur et d’un temps. On cherche H = p₀<sup>α</sup>·ρ₀<sup>β</sup>·g<sup>γ</sup>, avec [p₀] = M·L⁻¹·T⁻², [ρ₀] = M·L⁻³ et [g] = L·T⁻². Masse : α + β = 0. Temps : −2α − 2γ = 0. Longueur : −α − 3β + γ = 1. Les deux premières donnent β = γ = −α ; la troisième devient −α + 3α − α = 1, donc α = 1 et β = γ = −1. Donc <b>H = p₀/(ρ₀·g)</b> = 1,013·10⁵/(1,20 × 9,81) = 8 605 m ≈ <b>8,61 km</b>.<br><b>(b)</b> p = 1,013·10⁵ × e<sup>−4 800/8 605</sup> = 1,013·10⁵ × 0,572 ≈ 5,80·10⁴ Pa = <b>58,0 kPa</b>, un peu plus de la moitié de la pression au sol. (La vraie valeur est d’environ 55 kPa, parce que l’air se refroidit quand on monte.) Remarque que h/H n’a pas d’unité : l’exposant d’une exponentielle est <b>toujours</b> un nombre pur, donc h doit être en mètres si H est en mètres. Le piège classique du (b) : prendre une baisse en ligne droite, p₀·(1 − h/H) = 44,8 kPa ; la pression baisse de moins en moins vite.",
   d:function(p){var fs=W<520?11:13,gb=H*.88,gt=H*.08,x0=W*.07,xw=W*.42,hm=12,Hh=8.605,Y=function(h){return gb-(gb-gt)*h/hm;},t=tGlob/60;
var s=ctx.createLinearGradient(0,gb,0,gt);s.addColorStop(0,'#cfe5f7');s.addColorStop(1,'#5f8fc2');ctx.fillStyle=s;ctx.fillRect(x0,gt,xw,gb-gt);
for(var i=0;i<46;i++){var u=((i*.618)%1),h=-Hh*Math.log(1-u*.752);if(h<hm)DOT(x0+4+((i*61+8*Math.sin(t*1.3+i))%(xw-8)+(xw-8))%(xw-8),Y(h)-2,1.7,'rgba(255,255,255,.9)');}
ctx.fillStyle='#8f9aa6';ctx.beginPath();ctx.moveTo(x0,gb);ctx.lineTo(x0+xw*.3,Y(3.1));ctx.lineTo(x0+xw*.4,Y(2.7));ctx.lineTo(x0+xw*.62,Y(4.8));ctx.lineTo(x0+xw*.8,Y(2.9));ctx.lineTo(x0+xw,Y(1.1));ctx.lineTo(x0+xw,gb);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x0+xw*.62,Y(4.8));ctx.lineTo(x0+xw*.525,Y(3.9));ctx.lineTo(x0+xw*.58,Y(4.05));ctx.lineTo(x0+xw*.63,Y(3.75));ctx.lineTo(x0+xw*.72,Y(3.75));ctx.closePath();ctx.fill();
TB('4 800 m',x0+xw*.62,Y(4.8)-7,'#fff',fs);
var gx=W*.6,gw=W*.35;LN(gx,gb,gx+gw+6,gb,AX,1.5);LN(gx,gb,gx,gt,AX,1.5);TB('pression p',gx+gw*.42,gb+fs+6,GREY,fs);TB('h',gx-7,gt+8,GREY,fs,'right');
ctx.strokeStyle=BLUE;ctx.lineWidth=2.6;ctx.beginPath();for(var k=0;k<=60;k++){var hh=hm*k/60,X=gx+gw*Math.exp(-hh/Hh);k?ctx.lineTo(X,Y(hh)):ctx.moveTo(X,Y(hh));}ctx.stroke();LN(gx+gw,gb-4,gx+gw,gb+4,BLUE_D,1.6);TB('p₀',gx+gw,gb+fs+6,BLUE_D,fs);
var hb=hm*(.5-.5*Math.cos(t*.7));DOT(gx+gw*Math.exp(-hb/Hh),Y(hb),5,BLUE_D);
if(p>0){ctx.globalAlpha=p;var q=Math.exp(-4.8/Hh);LN(x0+xw*.62,Y(4.8),gx+gw*q,Y(4.8),VIOLET,1.3,[4,4]);LN(gx+gw*q,Y(4.8),gx+gw*q,gb,VIOLET,1.3,[4,4]);tag('58 kPa',gx+gw*q-4,gb-14,VIOLET,fs);tag('H = p₀/(ρ₀·g)',W*.85,H*.2,DGREEN,fs);tag('≈ 8,6 km',W*.85,H*.2+fs*1.8,DGREEN,fs);ctx.globalAlpha=1;}
}},
  {t:"Analyse dimensionnelle : la puissance d’une éolienne",
   s:2,
   st:"La puissance P d’une éolienne ne dépend que de la masse volumique de l’air ρ (kg/m³), de la surface S balayée par les pales (m²) et de la vitesse v du vent (m/s) : <b>P = C·ρ<sup>α</sup>·S<sup>β</sup>·v<sup>γ</sup></b>, où C est un nombre sans dimension.<br><b>(a)</b> Détermine l’exposant γ de la vitesse.<br><b>(b)</b> Par quel facteur la puissance est-elle multipliée si le vent souffle 1,5 fois plus vite ?<br><b>(c)</b> Calcule P pour C = 0,20 ; ρ = 1,2 kg/m³ ; S = 5 000 m² et v = 10 m/s.",
   num:[{"q":"(a) Exposant γ","v":3,"u":"","p":{"2":"concept","1":"concept"}},{"q":"(b) Facteur sur la puissance","v":3.375,"u":"","p":{"2.25":"formule","1.5":"concept"}},{"q":"(c) Puissance P","v":1.2,"u":"MW","p":{"0.12":"formule","1200000":"unites"}}],
   sol:"<b>(a)</b> [P] = W = M·L²·T⁻³, [ρ] = M·L⁻³, [S] = L² et [v] = L·T⁻¹. Masse : <b>α = 1</b>. Temps : −γ = −3, donc <b>γ = 3</b>. Longueur : −3α + 2β + γ = 2, donc −3 + 2β + 3 = 2 et <b>β = 1</b>. La loi est P = C·ρ·S·v³.<br><b>(b)</b> 1,5³ = <b>3,375</b> : avec 50 % de vent en plus, l’éolienne donne environ 3,4 fois plus de puissance (tant qu’elle n’a pas atteint son maximum). C’est pour cela qu’on les place là où il y a beaucoup de vent.<br><b>(c)</b> P = 0,20 × 1,2 × 5 000 × 10³ = 1,2·10⁶ W = <b>1,2 MW</b>. Le piège : prendre γ = 2 par analogie avec l’énergie cinétique ½·m·v². Mais la masse d’air qui passe chaque seconde (ρ·S·v) augmente elle aussi avec v : ça fait un v de plus.",
   d:function(p){var fs=W<520?11:13,cx=W*.3,cy=H*.4,R=Math.min(W*.19,H*.33),t=tGlob/60,gb=H*.93;
var s=ctx.createLinearGradient(0,0,0,H);s.addColorStop(0,'#e4f0fa');s.addColorStop(1,'#fbfdff');ctx.fillStyle=s;ctx.fillRect(0,0,W,H);ctx.fillStyle='#cfe6c9';ctx.beginPath();ctx.moveTo(0,gb);ctx.quadraticCurveTo(W*.3,gb-14,W*.6,gb);ctx.quadraticCurveTo(W*.8,gb+8,W,gb-4);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
var sq=.36;function wind(front){for(var k=0;k<5;k++){var u=((t*.42+k*.23)%1),wx=cx-W*.27+u*W*.54,yy=cy-R*.72+k*R*.36;if((wx>cx)!==front)continue;ctx.globalAlpha=Math.sin(Math.PI*u)*.9;A(wx,yy,26,0,BLUE,'',2.2);}ctx.globalAlpha=1;}
wind(false);
ctx.fillStyle='#dfe4ea';ctx.strokeStyle='#9aa5b1';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx+4,cy);ctx.lineTo(cx+10,cy);ctx.lineTo(cx+14,gb-6);ctx.lineTo(cx,gb-6);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#c9d0d8';ctx.beginPath();ctx.roundRect(cx-2,cy-6,26,12,5);ctx.fill();ctx.stroke();
ctx.save();ctx.translate(cx,cy);ctx.scale(sq,1);ctx.fillStyle='rgba(55,138,221,.16)';ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
for(var i=0;i<3;i++){ctx.save();ctx.rotate(t*1.7+i*2.0944);ctx.fillStyle='#fff';ctx.strokeStyle='#7f8b98';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-5,0);ctx.quadraticCurveTo(-13,-R*.28,-2,-R);ctx.quadraticCurveTo(8,-R*.4,5,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}ctx.restore();
ctx.strokeStyle='rgba(55,138,221,.75)';ctx.lineWidth=1.4;ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(cx,cy,R*sq,R,0,0,7);ctx.stroke();ctx.setLineDash([]);DOT(cx,cy,5,'#7f8b98');wind(true);
TB('surface S',cx+R*sq+6,cy-R*.86,BLUE_D,fs,'left');TB('vent : v',W*.02,cy-R*.86,BLUE_D,fs,'left');
var gx=W*.62,gw=W*.32,gt=H*.2,gy=H*.8,m=2.3;LN(gx,gy,gx+gw+6,gy,AX,1.5);LN(gx,gy,gx,gt-6,AX,1.5);TB('v',gx+gw,gy+fs+5,GREY,fs,'right');TB('P',gx-8,gt+4,GREY,fs,'right');
if(p>0){ctx.strokeStyle=GREEN;ctx.lineWidth=2.6;ctx.beginPath();for(var q=0;q<=50*p;q++){var a=1.6*q/50,X=gx+gw*a/1.6,Y=gy-(gy-gt)*a*a*a/4.1;q?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();ctx.globalAlpha=p;
 [[1,'×1'],[1.5,'×3,4']].forEach(function(c){var X=gx+gw*c[0]/1.6,Y=gy-(gy-gt)*Math.pow(c[0],3)/4.1;LN(X,gy,X,Y,VIOLET,1.2,[3,3]);DOT(X,Y,4.5,VIOLET);TB(c[1],X-7,Y-6,VIOLET,fs,'right');});tag('P = C·ρ·S·v³',gx+gw*.45,H*.1,DGREEN,fs+1);ctx.globalAlpha=1;}
else {TB('quelle',gx+gw/2,(gt+gy)/2-fs,GREY,fs);TB('courbe ?',gx+gw/2,(gt+gy)/2+4,GREY,fs);}
}},
  {t:"Analyse dimensionnelle : une artère qui se bouche",
   s:3,
   st:"En régime laminaire, le débit de sang Q (m³/s) dans une artère ne dépend que du rayon r de l’artère (m), de la viscosité η du sang (Pa·s) et de la chute de pression par mètre d’artère G = Δp/L (Pa/m) : <b>Q = C·G<sup>α</sup>·r<sup>β</sup>·η<sup>γ</sup></b>, où C est un nombre sans dimension. Des dépôts de graisse réduisent le rayon de <b>20 % sur toute la longueur</b> de l’artère. Si G et η ne changent pas, le débit tombe à environ :<br><b>A.</b> 80 % de sa valeur de départ<br><b>B.</b> 64 % de sa valeur de départ<br><b>C.</b> 51 % de sa valeur de départ<br><b>D.</b> 41 % de sa valeur de départ",
   sol:"<b>D.</b> Dimensions : [Q] = L³·T⁻¹, [G] = Pa/m = M·L⁻²·T⁻², [η] = M·L⁻¹·T⁻¹. Masse : α + γ = 0, donc γ = −α. Temps : −2α − γ = −1, donc −2α + α = −1 et <b>α = 1</b>, <b>γ = −1</b>. Longueur : −2α + β − γ = 3, donc −2 + β + 1 = 3 et <b>β = 4</b>. La loi est Q = C·G·r⁴/η : c’est la loi de Poiseuille, avec C = π/8. Le rayon passe de r à 0,80·r, donc Q est multiplié par 0,80⁴ = 0,41 : il ne reste que <b>41 %</b> du débit. Les pièges : <b>A</b> croit que Q est proportionnel au rayon ; <b>B</b> ne compte que la section (r²) et oublie que le sang va aussi moins vite ; <b>C</b> prend β = 3 (0,80³ = 0,51), souvent à cause du m³ de Q.",
   d:function(p){var fs=W<520?11:13,R=H*.115,t=tGlob/60,n=.8;
function art(yc,q,lab,rl,col){ctx.fillStyle='#f3cfcb';ctx.fillRect(0,yc-R-8,W,2*R+16);if(q<1){ctx.fillStyle='#f2d27a';ctx.fillRect(0,yc-R,W,2*R);}
 var r=R*q,g=ctx.createLinearGradient(0,yc-r,0,yc+r);g.addColorStop(0,'#c9423c');g.addColorStop(.5,'#ec7f78');g.addColorStop(1,'#c9423c');ctx.fillStyle=g;ctx.fillRect(0,yc-r,W,2*r);
 for(var i=0;i<18;i++){var f=((i*.41)%1)*1.5-.75,X=((i*83)+t*105*q*q*(1-f*f))%(W+30)-15,Yy=yc+f*r;ctx.fillStyle='#9e2320';ctx.beginPath();ctx.ellipse(X,Yy,7,4,0,0,7);ctx.fill();ctx.fillStyle='#c4443e';ctx.beginPath();ctx.ellipse(X,Yy,3.2,1.6,0,0,7);ctx.fill();}
 LN(W*.5,yc,W*.5,yc-r,'#fff',1.8);LN(W*.5-5,yc-r+1,W*.5+5,yc-r+1,'#fff',1.8);DOT(W*.5,yc,2.5,'#fff');TB(rl,W*.5+7,yc-r*.35,'#fff',fs+1,'left');TB(lab,W*.03,yc-R-14,col,fs,'left');}
art(H*.24,1,'avant','r',BLUE_D);art(H*.58,n,'après : un dépôt sur toute la longueur','0,80·r',ORANGE);
var bx=W*.3,bw=W*.5,y=H*.8;TB('débit avant',bx-8,y+9,GREY,fs,'right');ctx.fillStyle=BLUE;ctx.fillRect(bx,y,bw,12);TB('100 %',bx+bw+6,y+10,BLUE_D,fs,'left');
TB('débit après',bx-8,y+30,GREY,fs,'right');ctx.fillStyle='#eef1f4';ctx.fillRect(bx,y+21,bw,12);if(p>0){ctx.fillStyle=RED;ctx.fillRect(bx,y+21,bw*(1-(1-.4096)*p),12);ctx.globalAlpha=p;TB('41 %',bx+bw+6,y+31,DRED,fs,'left');tag('Q ∝ r⁴ : 0,80⁴ = 0,41',W*.76,H*.05,DGREEN,fs+1);ctx.globalAlpha=1;}else TB('?',bx+bw/2,y+32,INK,fs+1);
}},
  {t:"Analyse dimensionnelle : l’explosion d’une étoile",
   s:3,
   st:"Quand une étoile massive explose (supernova), elle crée une bulle de gaz très chaud, qui grandit pendant des milliers d’années en balayant le gaz autour. Pendant une longue phase, le rayon R de cette bulle ne dépend que de l’énergie E de l’explosion (J), de la masse volumique ρ du gaz autour (kg/m³) et du temps t écoulé (s) : R = C·E<sup>α</sup>·ρ<sup>β</sup>·t<sup>γ</sup>, avec une constante C sans dimension proche de 1 (on prend C = 1).<br><b>(a)</b> Détermine l’exposant γ du temps.<br><b>(b)</b> Calcule R pour E = 1,0·10⁴⁴ J, ρ = 2,0·10⁻²¹ kg/m³ et t = 1 000 ans (1 an = 3,156·10⁷ s ; 1 année-lumière = 9,461·10¹⁵ m).<br><b>(c)</b> Par quel facteur R est-il multiplié quand t est multiplié par 32 ?",
   num:[{"q":"(a) Exposant γ","v":0.4,"u":"","p":{"1":"concept","0.2":"formule","2":"formule"}},{"q":"(b) Rayon R","v":14.6,"u":"années-lumière","p":{"0.0146":"unites","1.38e17":"unites"}},{"q":"(c) Facteur sur R","v":4,"u":"","p":{"32":"concept","2":"formule"}}],
   sol:"<b>(a)</b> [E] = M·L²·T⁻², [ρ] = M·L⁻³, [t] = T, et on veut une longueur. Masse : α + β = 0, donc β = −α. Longueur : 2α − 3β = 1, donc 5α = 1 : <b>α = 1/5</b> et <b>β = −1/5</b>. Temps : −2α + γ = 0, donc <b>γ = 2/5 = 0,4</b>. La loi est R = (E·t²/ρ)<sup>1/5</sup>.<br><b>(b)</b> t = 1 000 × 3,156·10⁷ = 3,156·10¹⁰ s. R = (1,0·10⁴⁴ × (3,156·10¹⁰)²/2,0·10⁻²¹)<sup>1/5</sup> = (4,98·10⁸⁵)<sup>1/5</sup> ≈ 1,38·10¹⁷ m, soit 1,38·10¹⁷/9,461·10¹⁵ ≈ <b>14,6 années-lumière</b>.<br><b>(c)</b> 32<sup>2/5</sup> = (2⁵)<sup>2/5</sup> = 2² = <b>4</b> : la bulle grandit de moins en moins vite, parce qu’elle doit pousser de plus en plus de gaz. Les pièges : laisser t en années (il faut des secondes, comme dans les joules), et croire que R est proportionnel au temps.",
   d:function(p){var fs=W<520?11:13,cx=W*.31,cy=H*.5,Rm=Math.min(W*.27,H*.43),t=(tGlob/60)%6,q=Math.max(.0005,t/6),r=Rm*Math.pow(q,.4);
ctx.fillStyle='#0e1524';ctx.fillRect(0,0,W,H);for(var i=0;i<70;i++)DOT((i*131.7)%W,(i*71.3)%H,.6+(i%3)*.35,'rgba(255,255,255,'+(.35+.3*Math.sin(tGlob*.03+i))+')');
var g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,240,200,.55)');g.addColorStop(.55,'rgba(230,110,90,.18)');g.addColorStop(.88,'rgba(240,120,80,.5)');g.addColorStop(1,'rgba(120,190,255,.85)');ctx.fillStyle=g;ctx.beginPath();for(var k=0;k<=72;k++){var a=k/72*2*Math.PI,rr=r*(1+.018*Math.sin(9*a)+.014*Math.sin(17*a+1));k?ctx.lineTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a)):ctx.moveTo(cx+rr*Math.cos(a),cy+rr*Math.sin(a));}ctx.closePath();ctx.fill();DOT(cx,cy,2.6,'#fff');
if(r>30){LN(cx,cy,cx+r*Math.cos(-.6),cy+r*Math.sin(-.6),'#fff',1.4,[4,3]);TB('R',cx+r*.5*Math.cos(-.6)-9,cy+r*.5*Math.sin(-.6)-6,'#fff',fs+2);}
TB('gaz : ρ',W*.03,H*.95,'#9fb6d6',fs,'left');
var gx=W*.66,gw=W*.28,gt=H*.26,gb=H*.8;LN(gx,gb,gx+gw+6,gb,'#5b6b86',1.5);LN(gx,gb,gx,gt-8,'#5b6b86',1.5);TB('t',gx+gw+2,gb+fs+5,'#9fb6d6',fs);TB('R',gx-9,gt+2,'#9fb6d6',fs);
ctx.strokeStyle='#7cc0ff';ctx.lineWidth=2.6;ctx.beginPath();for(k=0;k<=60;k++){var u=k/60,X=gx+gw*u,Y=gb-(gb-gt)*Math.pow(u,.4);k?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();DOT(gx+gw*q,gb-(gb-gt)*Math.pow(q,.4),5,'#ffd9a0');
if(p>0){ctx.globalAlpha=p;tag('R = (E·t²/ρ)^(1/5)',gx+gw*.46,H*.09,DGREEN,fs);tag('1 000 ans : 14,6 al',gx+gw*.46,H*.09+fs*1.9,VIOLET,fs);ctx.globalAlpha=1;}
}}
 ]}
]);
