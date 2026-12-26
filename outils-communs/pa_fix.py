import re
def sub(f,pairs):
    s=open(f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
sub('analyse-dimensionnelle/index.html',[
("function tile(j,x,y,w,h){const v=P.v[j],c=VC()[j],mob=w<250,",
 "/* place trop étroite pour la dimension à côté des boutons (téléphone) : nom et dimension passent sur une ligne à eux, sous le symbole */\nconst deuxLignes=()=>{if(W>=440)return false;const mw=(W-20-96-22)-6-52-36-39-10;return P.v.some(v=>tw('['+v[0]+'] = '+ds(v[3]),12,800)>mw);};\nfunction tile(j,x,y,w,h,two){const v=P.v[j],c=VC()[j],mob=w<250,"),
("  T(v[0]+'^{'+GR[j]+'}',x+(mob?8:11),y+h/2+2,{s:mob?19:23,w:800,c,a:'left'});const tx=",
 "  const ym=two?y+19:y+h/2;T(v[0]+'^{'+GR[j]+'}',x+(mob?8:11),ym+2,{s:mob?19:23,w:800,c,a:'left'});const tx="),
("  T(v[4]||v[1],tx,y+h/2-9,{s:fit(v[4]||v[1],mob?12:13,700,mw,11),w:700,a:'left',c:C.mut});const dt='['+v[0]+'] = '+ds(v[3]);T(dt,tx,y+h/2+9,{s:fit(dt,mob?13:14,800,mw,11),w:800,a:'left'});",
 "  const dt='['+v[0]+'] = '+ds(v[3]),nm=v[4]||v[1];\n  if(two){const y2=y+h-12,wd=tw(dt,12,800),wn=w-16-wd-8;T(dt,x+8,y2,{s:12,w:800,a:'left'});if(tw(nm,11,700)<=wn)T(nm,x+w-8,y2,{s:fit(nm,12,700,wn,11),w:700,a:'right',c:C.mut});}\n  else{T(nm,tx,y+h/2-9,{s:fit(nm,mob?12:13,700,mw,11),w:700,a:'left',c:C.mut});T(dt,tx,y+h/2+9,{s:fit(dt,mob?13:14,800,mw,11),w:800,a:'left'});}"),
("  const by=y+(h-bw)/2;[[xb,","  const by=ym-bw/2;[[xb,"),
("known[j]?'?':fe(ex[j]),xb+bw+ex_/2,y+h/2,","known[j]?'?':fe(ex[j]),xb+bw+ex_/2,ym,"),
("const mob=W<440,wide=W>640,hh=wide?0:mob?150:156,Y=86;","const mob=W<440,wide=W>640,two=!wide&&deuxLignes(),hh=wide?0:mob?(two?180:150):156,Y=86;"),
("tile(j,16+pw+8,Y+8+j*(th+5),W-20-pw-22,th);","tile(j,16+pw+8,Y+8+j*(th+5),W-20-pw-22,th,two);"),
])
sub('venturi-aspiration/index.html',[
("T('l’air accélère',xd,y+13,","T('v_{2} > v_{1}',xd,y+13,"),
("T('sa pression chute',xd,b2-2,","T('p_{2} < p_{0}',xd,b2-2,"),
(":'C’est moins que H = '+Hc+' : la colonne",":(fr(N.h,1)===fr(s.H,1)?'C’est à peine moins que H = ':'C’est moins que H = ')+Hc+' : la colonne"),
])
sub('projections-axes/index.html',[
("const cy=y+8+rh*(i+.5),bw=mob?w*.2:w*.26,bx=x+w-14-bw,fs=fit(r.t,mob?14:16,800,w-40-bw,11);",
 "const cy=y+8+rh*(i+.5),bmax=mob?w*.2:w*.26,fs=fit(r.t,mob?14:16,800,w-40-bmax,11),bw=Math.min(bmax,w-40-Math.max(...rows.map(q=>tw(q.t,fit(q.t,mob?14:16,800,w-40-bmax,11),800)))),bx=x+w-14-bw;"),
])
