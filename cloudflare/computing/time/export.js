function lightWing(i,p,g){return (5*i+7*g)%12<p}
const art=document.createElement('canvas'),stage=document.querySelector('canvas'),paint=renderer(art),ctx=stage.getContext('2d')
art.width=1280;art.height=532
function film(frame,km=false){
 const i=floor(frame/100),t=frame%100/20,r=chapters[i],ext=r[6],f=ext?'#ffab77':'#72edd3'
 paint(...shot(i,t))
 ctx.fillStyle='#071d2a';ctx.fillRect(0,0,1280,720);ctx.drawImage(art,0,0)
 const glow=ctx.createLinearGradient(0,0,0,112);glow.addColorStop(0,'#031023d9');glow.addColorStop(1,'#04183300');ctx.fillStyle=glow;ctx.fillRect(0,0,1280,112)
 function say(s,x,y,size,c='#fff',bold=650,limit=1190){ctx.font=bold+' '+size+'px "Open Sans","Noto Sans Khmer",sans-serif';ctx.fillStyle=c;ctx.fillText(s,x,y,limit)}
 say(age(r,km),43,53,31,'#fff6d5',700,520)
 ctx.textAlign='right'
 say(ext?(km?'ការផុតពូជធំ ':'MASS EXTINCTION  ')+ext+' / 5':'SCHOOL CONNECT  ·  CAMBODIA',1238,51,ext?27:20,ext?'#fff0af':'#e6fff9',800,552)
 ctx.textAlign='left'
 ctx.fillStyle='#245064';ctx.fillRect(0,529,1280,6);ctx.fillStyle=f;ctx.fillRect(0,529,1280*frame/2200,6)
 chapters.forEach((v,j)=>{if(v[6]){ctx.fillStyle='#ff935f';ctx.beginPath();ctx.arc(1280*(j+.5)/22,532,8,0,T);ctx.fill()}})
 say(r[km?2:1],42,593,40,f,760,1120)
 ctx.textAlign='right';say((i+1)+' / 22',1235,589,20,'#abd8d7');ctx.textAlign='left'
 let tokens=km?Array.from(new Intl.Segmenter('km',{granularity:'word'}).segment(r[4]),v=>v.segment):r[3].split(/(?<= )/)
 let font=km?27:28
 function wrap(){
 ctx.font='500 '+font+'px "Open Sans","Noto Sans Khmer",sans-serif';let lines=['']
 for(let word of tokens)if(ctx.measureText(lines.at(-1)+word).width>1180)lines.push(word.trimStart());else lines[lines.length-1]+=word
 return lines
 }
 let lines=wrap();while(lines.length>2&&font>16){font--;lines=wrap()}
 lines.forEach((l,j)=>say(l,43,643+j*43,font,'#f3fbff',500))
 let fade=min(1,t*4,(5-t)*4);if(fade<1){ctx.fillStyle='rgba(4,15,29,'+(1-fade)+')';ctx.fillRect(0,0,1280,720)}
 return stage.toDataURL('image/jpeg',.94).split(',')[1]
}
