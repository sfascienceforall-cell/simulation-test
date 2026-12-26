import asyncio; from v import main
P='secondaire/chimie/3e/'
asyncio.run(main('/home/claude/sim-v6-H',[
 ('h-courbe-1280',P+'c3-c01-courbe-chauffe/',1280,[('s','Substance','salée'),('s','Moment','max'),('w',1500)]),
 ('h-bal-420-max',P+'c3-c03-balance/',420,[('s','Abondance','max'),('w',2500)]),
 ('h-bal-420-min',P+'c3-c03-balance/',420,[('s','Abondance','min'),('w',2500)]),
 ('h-mag-1280',P+'c3-c07-magnesium/',1280,[('w',2500)]),
 ('h-dil-538-3',P+'c3-c06-dilution/',538,[('w',9500)]),
 ('h-dil-420-50',P+'c3-c06-dilution/',420,[('b','50'),('w',600)]),
 ('h-dil-studio',P+'c3-c06-dilution/?studio',538,[('w',9000)]),
]))
