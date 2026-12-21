const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const original=fs.readFileSync(__dirname+'/circuit-lab.js','utf8');
const body=original.slice(original.indexOf("'use strict'"),original.indexOf('// Mount on the existing subject-lab hash.'));
const M=vm.runInNewContext('(()=>{'+body+';return {DEFAULT,dcModel,inductorModel,transformerModel,resistance,drawDC,drawInductor,drawTransformer,drawSafety,projectScene}})()');
let calls=0;const grad={addColorStop(){}},ctx=new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:s=>({width:s.length*8})},{get:(o,k)=>k in o?o[k]:(...args)=>{for(let a of args)if(typeof a==='number')assert(Number.isFinite(a),k+' nonfinite');calls++}});
const canvas={getContext:()=>ctx,width:720,height:480},camera={yaw:-.20,pitch:.64,zoom:1};
const render=(draw,s,m,time,lang)=>M.projectScene(canvas,camera,g=>draw(g,s,m,time,.8,lang),lang)
let n=0,renders=0,d=M.DEFAULT;
for(let v of [3,6,9,12])for(let material of ['copper','silver','aluminum','iron','nichrome','graphite','rubber'])for(let load of ['lamp','resistor','led','motor','diode','capacitor'])for(let closed of [true,false])for(let reverse of [true,false]){let s={...d,v,material,load,closed,reverse},m=M.dcModel(s,1);assert(Number.isFinite(m.current)&&m.current>=0);if(!closed||material==='rubber')assert.equal(m.current,0);n++}
for(let material of ['copper','silver','aluminum','iron','nichrome','graphite','rubber'])for(let load of ['lamp','resistor','led','motor','diode','capacitor']){let s={...d,material,load};render(M.drawDC,s,M.dcModel(s,0.1),.1,'en');renders++}
for(let inductance of [10,47,100,220])for(let frequency of [10,50,100,200])for(let wave of ['ac','dc']) {let s={...d,inductance,frequency,wave},m=M.inductorModel(s,.1);assert(Number.isFinite(m.i)&&m.i>=0);render(M.drawInductor,s,m,.1,'km');n++;renders++}
for(let ratio of [.5,1,2])for(let transformWave of ['ac','dc']) {let s={...d,ratio,transformWave},m=M.transformerModel(s);assert.equal(m.secondary,transformWave==='ac'?6*ratio:0);render(M.drawTransformer,s,m,.1,'en');n++;renders++}
for(let scenario of ['intact','fault','trip','off']){render(M.drawSafety,{...d,scenario},{},.1,'km');renders++}
assert.equal((M.dcModel(d).current*1e3).toFixed(2),'246.55');assert.equal((M.dcModel({...d,material:'nichrome'}).current*1e3).toFixed(2),'130.43');assert.equal(M.inductorModel({...d,inductance:220,frequency:100}).x.toFixed(2),'138.23');
console.log({modelCombinations:n,sceneRenders:renders,finiteCanvasOps:calls});
