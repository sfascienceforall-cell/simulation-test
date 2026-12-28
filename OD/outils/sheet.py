from PIL import Image
def sheet(files, out, cols, h=None):
    ims=[Image.open(f).convert('RGB') for f in files]; w=max(i.width for i in ims); hh=max(i.height for i in ims)
    rows=-(-len(ims)//cols); S=Image.new('RGB',(cols*(w+8),rows*(hh+8)),'#888')
    for k,i in enumerate(ims): S.paste(i,((k%cols)*(w+8),(k//cols)*(hh+8)))
    S.save(out); print(out,S.size)
