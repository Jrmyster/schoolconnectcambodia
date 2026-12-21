  // Classroom-scale demonstrations. Distances, colors, and particle counts are schematic unless the readout gives units.
  const vec=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,k)=>a.map(x=>x*k)
  const sphereAt=(v,r,c,a=.22)=>mesh((i,j)=>vec(v,rim(r*sin(PI*j),T*i,r*cos(PI*j))),18,9,()=>c,a)
  const molecule=(vs,cs,links,offset=[0,0,0],r=.22)=>{
   links.forEach(([a,b])=>edge(vec(vs[a],offset),vec(vs[b],offset),white,6,.85))
   vs.forEach((v,i)=>ball(vec(v,offset),i===0?r*1.25:r,cs[i%cs.length]))
  }
  const rod=(a,b,c=ice)=>edge(a,b,c,7)
  const trolley=(x,y,c,w=.68)=>{box(x-w/2,y-.36,-.75,w,.72,.36,c);for(const d of [-1,1])for(const e of [-1,1])ball([x+d*w*.27,y+e*.36,-.82],.13,grid)}
  const track=()=>{box(-2.65,-.77,-1.08,5.3,1.54,.12,grid,.8);for(let i=-5;i<=5;i++)edge([i*.48,-.74,-.94],[i*.48,.74,-.94],ice,.8,.5)}
  const tank=(x,w,c=blue,z=-1.2,h=2.1)=>{box(x,-.8,z,w,1.6,h,c,.17);quad(x,-.8,z+h*.65,w,1.6,c,.25)}
  const particles=(k,x,w,y,d,z,h,c,shift=0)=>beads(k,i=>[x+w*((i*.618+shift)%1),y+d*((i*.414+shift*.52)%1),z+h*((i*.731+shift*.38)%1)],c,.09)
  const spring=(a,b,turns=10,c=mint)=>{curve(t=>{const v=lerp(a,b,t);return [v[0],v[1]+.13*sin(T*turns*t),v[2]+.13*cos(T*turns*t)]},c,3,80)}
  const xz=(x,z,y=0)=>[x,y,z], level=(z,c=ice,x=-2.45,w=4.9,y=0)=>edge([x,y,z],[x+w,y,z],c,3)
  const graphAxes=()=>{arrow([-2.6,0,-1.2],[2.65,0,-1.2],grid,1.5);arrow([-2.6,0,-1.2],[-2.6,0,2],grid,1.5)}
  const marker=(x,z,c=gold,y=0)=>{ball([x,y,z],.15,c);edge([x,y,-1.2],[x,y,z],c,1.6,.7)}
  const atomColors=[lilac,pink,ice,gold,mint]
  const tetra=[[0,0,0],[.75,.75,.75],[-.75,-.75,.75],[-.75,.75,-.75],[.75,-.75,-.75]]
  const octa=[[0,0,0],[1.3,0,0],[-1.3,0,0],[0,1.3,0],[0,-1.3,0],[0,0,1.3],[0,0,-1.3]]
  const central=vs=>vs.slice(1).map((_,i)=>[0,i+1])
  const wave=(a,b,f,c=mint,A=.35)=>curve(t=>{const v=lerp(a,b,t);return [v[0],v[1],v[2]+A*sin(T*f*t-phase)]},c,3,72)
  const arcLoop=(v,r,c=ice,axis=0)=>curve(t=>vec(v,axis===0?[0,r*cos(T*t),r*sin(T*t)]:axis===1?[r*cos(T*t),0,r*sin(T*t)]:rim(r,T*t)),c,2,42)
  const distribution=(f,x,c=mint,y=0)=>{graphAxes();const fn=plot(t=>-1.2+2.8*f(t),c,y);marker(-2.5+5*x,fn(x)[2],gold,y)}
  const bipolar=(x,z,r)=>{ball([x-r,0,z],.22,pink);ball([x+r,0,z],.22,ice);edge([x-r,0,z],[x+r,0,z],white,4)}
