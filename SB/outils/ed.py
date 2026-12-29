"""remplacements sûrs dans src/<fichier> : from ed import ed ; ed('x.js', [(avant, après), …]) : chaque « avant » doit être présent une seule fois"""
def ed(f, L):
    p='/home/claude/vague7/SB/src/'+f; s=open(p,encoding='utf-8').read()
    for i,(a,b) in enumerate(L):
        assert s.count(a)==1,(i,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(f,len(L),'remplacements')
