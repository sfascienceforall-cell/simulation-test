import asyncio; from v import main
P='secondaire/chimie/6e/'
asyncio.run(main('/home/claude/sim-v6-K2',[
 ('k-aro-420',P+'c6-c02-aromes/',420,[('b','Ester'),('w',800),('b','Relancer'),('w',2500)]),
 ('k-ech-420',P+'c6-c08-echelle/',420,[('s','Couple A','Cu'),('s','Couple B','Cu'),('w',1200)]),
 ('k-eb8g-420',P+'c6-c01-ebullition/',420,[('s','Carbones','max'),('s','Temp','max'),('w',4000)]),
 ('k-eb8l-420',P+'c6-c01-ebullition/',420,[('s','Carbones','max'),('s','Temp','25'),('w',4000)]),
 ('k-eb8g-1280',P+'c6-c01-ebullition/',1280,[('s','Carbones','max'),('s','Temp','max'),('w',4000)]),
 ('k-eb-studio',P+'c6-c01-ebullition/?studio',538,[('w',1000)]),
]))
