const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const original=fs.readFileSync(__dirname+'/circuit-lab.js','utf8');
const body=original.slice(original.indexOf("'use strict'"),original.indexOf('// Mount on the existing subject-lab hash.'));
const M=vm.runInNewContext('(()=>{'+body+';return {DEFAULT,dcModel,inductorModel,transformerModel,resistance,drawDC,drawInductor,drawTransformer,drawSafety,projectScene,inspectPart,closeCamera,featureNames,inspectionOhms,bandCodes}})()');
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
// Each component should render in both languages and at different viewing angles.
const keys=Object.keys(M.featureNames)
assert.equal(keys.length,16)
const colorMap={24:['#ca2216','#f7ca16','#161823'],47:['#ffd114','#8842a5','#17151a'],100:['#723815','#141417','#723815'],220:['#c3261a','#c3261a','#713417']}
assert.equal(JSON.stringify(M.bandCodes),JSON.stringify(colorMap))
for(const [load,ohms] of [['resistor',47],['diode',100],['led',220],['capacitor',100]])assert.equal(M.inspectionOhms({...d,load}),ohms)
assert.equal(M.inspectionOhms({...d,mode:'inductor'}),24)
let closeUps=0
for(const lang of ['en','km'])for(const key of keys)for(const [yaw,pitch] of [[-.21,.74],[1.57,.25],[0,1.53],[3.89,.58]]){
 const before=calls
 M.projectScene(canvas,{yaw,pitch,zoom:1,macro:M.closeCamera(key)},g=>M.inspectPart(g,d,M.dcModel(d,.1),.1,.15,lang,key),lang)
 assert(calls-before>40,key+' should render full geometry')
 closeUps++
}
console.log({modelCombinations:n,sceneRenders:renders,closeUps,finiteCanvasOps:calls})
