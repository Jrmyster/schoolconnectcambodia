const moneyRoot=path+'-automation'
const moneyData=/*MONEY_DATA*/
async function serveMoney(request,u,head){
 const key=u.pathname.slice(moneyRoot.length)
 if(key==='-next-v1.js')return send(moneyData.labScript,'application/javascript; charset=utf-8',head,'no-cache')
 if(key==='-next-earth-v1.webp'){
  // Reuse the existing geology atlas rather than embedding a second copy.
  const raw=earth.split("const atlas='data:image/webp;base64,")[1].split("const img=new Image()")[0].split("'").filter((_,i)=>i%2===0).join('')
  return send(head?null:Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),'image/webp',head,'public, max-age=604800')
 }
 if(!key)return send(moneyData[u.searchParams.get('lang')==='km'?'km':'en'],'text/html; charset=utf-8',head,'no-cache')
 if(key==='-en.vtt'||key==='-km.vtt')return send(moneyData.captions[key.slice(1,3)],'text/vtt; charset=utf-8',head)
 if(key==='-en-v2.vtt'||key==='-km-v2.vtt')return send(moneyData.filmCaps[key.slice(1,3)],'text/vtt; charset=utf-8',head,'no-cache')
 if(key==='-en-v3.vtt'||key==='-km-v3.vtt')return send(moneyData.deflationCaps[key.slice(1,3)],'text/vtt; charset=utf-8',head,'no-cache')
 if(key==='-en-v4.vtt'||key==='-km-v4.vtt')return send(moneyData.spokenCaps[key.slice(1,3)],'text/vtt; charset=utf-8',head,'no-cache')
 const immutable='public, max-age=31536000, immutable'
 if(key==='-garden-v1.webp'||key==='-garden-sm-v1.webp'){
  const bytes=key==='-garden-v1.webp'?moneyData.garden:moneyData.gardenSmall
  return send(head?null:Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)),'image/webp',head,immutable)
 }
 if(key==='-v3.webp')return send(head?null:Uint8Array.from(atob(moneyData.deflationPoster),c=>c.charCodeAt(0)),'image/webp',head,immutable)
 if(key==='-v2.webp')return send(head?null:Uint8Array.from(atob(moneyData.filmPoster),c=>c.charCodeAt(0)),'image/webp',head,immutable)
 if(key==='-v1.webp')return send(Uint8Array.from(atob(moneyData.poster),c=>c.charCodeAt(0)),'image/webp',head,immutable)
 const spoken=key==='-v4.mp4',latest=key==='-v3.mp4',updated=key==='-v2.mp4'
 if(!spoken&&!latest&&!updated&&key!=='-v1.mp4')return new Response('Not found',{status:404})
 const size=spoken?9915767:latest?7947109:updated?6250548:1650306
 const headers={'Content-Type':'video/mp4','Content-Length':String(size),'Accept-Ranges':'bytes','Cache-Control':immutable,'X-Content-Type-Options':'nosniff'}
 if(head)return new Response(null,{headers})
 let start=0,end=size-1
 const range=request.headers.get('Range')
 if(range){
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range)
  if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
  start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
  end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
  headers['Content-Range']='bytes '+start+'-'+end+'/'+size
  headers['Content-Length']=String(end-start+1)
 }
 const pinned=spoken?'Jrmyster/schoolconnectcambodia/da6ac085184285aa110b8ce57c707c9e53b9863b/cloudflare/money/narration/Automation-and-Deflation-v4.mp4':latest?'Jrmyster/schoolconnectcambodia/efe7f27d69e40d8c4cb4479aab597eb2a3447cd5/cloudflare/money/deflation/Automation-and-Deflation.mp4':updated?'Jrmyster/schoolconnectcambodia/55d2dc0b480ca688cbeee26e3bf274d3badb4a7f/cloudflare/money/film/Automation-and-Wages.mp4':'Jrmyster/schoolconnectcambodia/59d819641b564113bb669bf24b637e50582b50f0/cloudflare/money/Automation_and_Money.mp4'
 for(const src of ['https://raw.githubusercontent.com/'+pinned,'https://cdn.jsdelivr.net/gh/'+pinned.replace(/\/([0-9a-f]{40})\//,'@$1/')]){
  try{
   const res=await fetch(src,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}}})
   if(res.status!==200)continue
   const data=await res.arrayBuffer()
   if(data.byteLength!==size)continue
   return new Response(range?data.slice(start,end+1):data,{status:range?206:200,headers})
  }catch{}
 }
 return new Response('Video temporarily unavailable',{status:503,headers:{'Cache-Control':'no-store','Retry-After':'30'}})
}
