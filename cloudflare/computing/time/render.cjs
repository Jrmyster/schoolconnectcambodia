const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const {world}=await import('./assemble.mjs'),b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu']}),p=await b.newPage()
try{
await p.setContent('<canvas width="1280" height="720"></canvas>');p.on('pageerror',e=>console.error(e))
await p.addScriptTag({content:world+';'+['film','export'].map(x=>fs.readFileSync(__dirname+'/'+x+'.js','utf8')).join('\n')})
let start=Date.now(),lang=process.argv[2],dir='frames'+lang;fs.mkdirSync(dir,{recursive:true})
for(let n=+(process.argv[3]||0);n<2200;n+=+(process.argv[4]||1)){
let uri=await p.evaluate(([n,km])=>film(n,km),[n,lang==='km'])
fs.writeFileSync(dir+'/'+String(n).padStart(4,0)+'.jpg',Buffer.from(uri,'base64'));if(n%200===0)console.log(n,Date.now()-start)
}
}finally{await b.close()}})()
