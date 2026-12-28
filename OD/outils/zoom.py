"""zoom.py <sortie> <id>:<t> … : images en DPR 2 à 538 px, côte à côte"""
import sys
from lib import *; from sheet import sheet
fs=[]
with sync_playwright() as p:
    br=p.chromium.launch()
    for n,z in enumerate(sys.argv[2:]):
        i,t=z.split(':'); cx,pg=open_page(br,i,538,dsf=2); run(pg,(float(t)-.3)*1000); f=f'/tmp/od/zz-{n}.png'; shot(pg,f); fs.append(f); cx.close()
    br.close()
sheet(fs,sys.argv[1],3)
