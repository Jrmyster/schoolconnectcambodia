// The 3D objects are visual cues. Path A and B use independently movable evidence.
 const {cards,slots,rows,mark,pixel,anchors}=state
 const at=(j,k)=>[(j-1)*(rows>1?2.42:2.54),k?.05:rows>1?.34:.02,rows>1?(k?1.32:-1.36):(j===1?-.74:.24)]
 for(let k=0;k<rows;k++){
  let hue=k?v:mint
  for(let j=0;j<3;j++){
   const [x,y,z]=at(j,k),slot=slots[j][k],on=slot!=null
   const [key,name]=cards[on?Math.floor(slot/3):k][on?slot%3:j].split(':')
   const q=rows>1?.56:.83,current=on?slot>=3?v:mint:g
   if(j){
    let from=at(j-1,k),to=at(j,k)
    edge(from,to,on?hue:tea,.028)
    if(on)s(...from.map((c,i)=>c+(to[i]-c)*(t*.45%1)),.08,g)
   }
   floor(x,z,q*1.22,'#00000050')
   ring(x,y+.09,z,q*1.18,on?hue:tea,0,0,.044)
   pivot(x,y+.13,z,q*(on?1:.69),()=>model(key,on?current:tint(A,.78),on?name||'':''),.17*sin(t*.45+j))
   tag((k?'B':'A')+(j+1)+' · '+(on?mark(slot):'?'),x,y+(on?2.45:1.94)*q+.2,z,current,.35)
   anchors.push([point(x,y+q,z).map(a=>a/pixel),j,k])
  }
 }
 flush()
}
