import asyncio; from v import main
P='secondaire/chimie/4e/'
asyncio.run(main('/home/claude/sim-v6-I',[
 ('i-av-420',P+'c4-c05-avancement/',420,[('s','Réaction','méthane'),('s','Quantité initiale du réactif 1','2'),('s','Quantité initiale du réactif 2','5'),('s','Avancement','max'),('w',5000)]),
 ('i-ole-1280',P+'c4-c02-oleique/',1280,[('s','Diamètre','25'),('w',6000)]),
 ('i-ole-st',P+'c4-c02-oleique/?studio',538,[('w',9000)]),
 ('i-chaux-420',P+'c4-c06-chaux/',420,[('s','Masse de pierre','max'),('w',5000)]),
 ('i-niv-420',P+'c4-c05-niveaux/',420,[('s','Réaction','acide'),('w',3500)]),
]))
