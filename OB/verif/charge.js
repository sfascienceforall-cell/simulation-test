/* charge les aides et une scène hors navigateur : require('./charge.js')(['conf.js'], 'noms, à, exporter') */
const fs=require('fs'),S='/home/claude/vague7/OB/src/';
module.exports=function(F,noms){ const w={}; global.window=w; global.performance=global.performance||{now(){return 0}}; const SFA={sim(d){SFA.d=d},studio:false,night:(c)=>c}; w.SFA=SFA; global.SFA=SFA;
  const t=['labc.js','aid.js',...F.filter(f=>/^data/.test(f)),'mol.js','rxb.js','draw.js','com.js',...F.filter(f=>!/^data/.test(f))].map(f=>fs.readFileSync(S+f,'utf8')).join('\n');
  return new Function('window','SFA','document',t+'\nreturn {D:D,M:M,X:X,'+noms+'};')(w,SFA,{}); };
