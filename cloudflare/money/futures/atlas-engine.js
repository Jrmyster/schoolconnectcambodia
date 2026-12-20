// The same orthographic triangle renderer runs on desktop and on phones
// without WebGL. Geometry, sun depth and the static camera pass are cached.
let atlasX=0,atlasZ=0,atlasMove=false,atlasDragTime=-1,atlasCache=null
const atMix=(c,d,f)=>{
 f=clip(f,0,1)
 return ((c>>16)*(1-f)+(d>>16)*f)<<16|((c>>8&255)*(1-f)+(d>>8&255)*f)<<8|((c&255)*(1-f)+(d&255)*f)
}
const atRGB=(r,g,b)=>Math.min(255,Math.max(0,r))<<16|Math.min(255,Math.max(0,g))<<8|Math.min(255,Math.max(0,b))
const atPixel=c=>0xff000000|(c&255)<<16|c&65280|c>>16
function atlasMesh(dark){
 let mesh=new Float32Array(110000),used=0,ox=0,oy=0,oz=0,r=1,signX=1
 function frame(x,y,z,size,dir){ox=x;oy=y;oz=z;r=size;signX=dir}
 function tri(a,b,c,color,lit=0){
  if(used+10>=mesh.length){const n=new Float32Array(mesh.length*2);n.set(mesh);mesh=n}
  let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=c[0]-a[0],Y=c[1]-a[1],Z=c[2]-a[2]
  let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
  if(ny<0){nx=-nx;ny=-ny;nz=-nz}
  const len=Math.sqrt(nx*nx+ny*ny+nz*nz)||1
  const k=Math.max(0,(-.73*nx+ny+.48*nz)/len*.753),v=.65+.48*k+.073*ny/len
  const red=color>>16,g=color>>8&255,bv=color&255
  let col=dark?lit===1?color:atRGB(5+red*v*.265,10+g*v*.42,23+bv*v*.64):atRGB(red*(v+.09*k),g*v,bv*(v+.16-.24*k))
  if(lit===2)col=color
  for(const p of [a,b,c]){mesh[used++]=ox+p[0]*r*signX;mesh[used++]=oy+p[1]*r;mesh[used++]=oz+p[2]*r}
  mesh[used++]=col
 }
 function quad(a,b,c,d,col,lit){tri(a,b,c,col,lit);tri(a,c,d,col,lit)}
 function prism(x,y,z,w,H,b,col,top=col,r=1,s=r,lit=0){
  let X=x+w/2,l=x-w/2,Z=z+b/2,k=z-b/2,Y=y+H
  let a=[l,y,k],c=[X,y,k],d=[X,y,Z],e=[l,y,Z]
  let A=[x-w*r/2,Y,z-b*s/2],C=[x+w*r/2,Y,z-b*s/2],D=[x+w*r/2,Y,z+b*s/2],E=[x-w*r/2,Y,z+b*s/2]
  quad(a,A,C,c,col,lit);quad(c,C,D,d,col,lit);quad(d,D,E,e,col,lit);quad(e,E,A,a,col,lit)
  quad(A,C,D,E,top,lit)
 }
 function flat(x,y,z,w,h,c,l=0){
  quad([x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2],c,l)
 }
 function cone(x,y,z,r,h,t,c,n=7,lit=0){
  let u=[x+r,y,z],v=[x+t,y+h,z]
  for(let i=1;i<=n;i++){
   const a=T*i/n,dx=cos(a),dz=sin(a),U=[x+r*dx,y,z+r*dz],V=[x+t*dx,y+h,z+t*dz]
   tri(u,v,U,c,lit)
   if(t){tri(v,V,U,c,lit);tri(v,[x,y+h,z],V,c,lit)}
   u=U;v=V
  }
 }
 function beam(a,b,r,c,lit=0){
  let A=[a[0]+r,a[1],a[2]],B=[b[0]+r,b[1],b[2]]
  for(let i=1;i<=4;i++){
   const dx=i===2?-r:i===4?r:0,dz=i===1?r:i===3?-r:0
   const C=[a[0]+dx,a[1],a[2]+dz],D=[b[0]+dx,b[1],b[2]+dz]
   quad(A,B,D,C,c,lit);A=C;B=D
  }
  if(Math.abs(a[1]-b[1])<.06)quad([a[0],a[1]+r,a[2]],[b[0],b[1]+r,b[2]],[b[0],b[1]-r,b[2]],[a[0],a[1]-r,a[2]],c,lit)
 }
 return {frame,tri,quad,prism,flat,cone,beam,data:()=>mesh.subarray(0,used)}
}
// Scan-convert triangles into a depth buffer. A second orthographic view
// along the sun direction provides the shadow height at each ground point.
function atlasDraw(arr,W,H,dep,rgb,ax,az,bx,by,bz,cx,cy,cz,sx,sy){
 for(let j=0;j<arr.length;j+=10){
  let x=arr[j],y=arr[j+1],z=arr[j+2],X=arr[j+3],Y=arr[j+4],Z=arr[j+5],a=arr[j+6],b=arr[j+7],c=arr[j+8]
  const x0=sx+ax*x+az*z,x1=sx+ax*X+az*Z,x2=sx+ax*a+az*c
  if(x0<0&&x1<0&&x2<0||x0>=W&&x1>=W&&x2>=W)continue
  const y0=sy+bx*x+by*y+bz*z,y1=sy+bx*X+by*Y+bz*Z,y2=sy+bx*a+by*b+bz*c
  let low=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),high=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)))
  if(high<low)continue
  const d0=cx*x+cy*y+cz*z,d1=cx*X+cy*Y+cz*Z,d2=cx*a+cy*b+cz*c,den=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0)
  if(Math.abs(den)<.0001)continue
  const rx=((d1-d0)*(y2-y0)-(d2-d0)*(y1-y0))/den,ry=((d2-d0)*(x1-x0)-(d1-d0)*(x2-x0))/den
  const m0=(x1-x0)/(y1-y0),m1=(x2-x1)/(y2-y1),m2=(x0-x2)/(y0-y2),col=arr[j+9]
  for(let t=low;t<=high;t++){
   let l=1e8,r=-1e8
   if((t-y0)*(t-y1)<=0&&y0!==y1)l=r=x0+(t-y0)*m0
   if((t-y1)*(t-y2)<=0&&y1!==y2){let u=x1+(t-y1)*m1;l=Math.min(l,u);r=Math.max(r,u)}
   if((t-y2)*(t-y0)<=0&&y2!==y0){let u=x2+(t-y2)*m2;l=Math.min(l,u);r=Math.max(r,u)}
   let L=Math.max(0,Math.ceil(l-1e-6)),R=Math.min(W-1,Math.floor(r+1e-6))
   let d=d0+(t-y0)*ry+(L-x0)*rx
   for(let i=t*W+L,end=t*W+R;i<=end;i++,d+=rx)if(d>=dep[i]-.000015){dep[i]=d;if(rgb)rgb[i]=col}
  }
 }
}
function atlasSun(mesh,W=1280,span=48){
 const S=W/span,hmap=new Float32Array(W*W)
 // Bake light-space vertices once, including the entire city centre.
 const a=new Float32Array(mesh)
 for(let j=0;j<a.length;j+=10)for(let k=j;k<j+9;k+=3){a[k]+=.73*a[k+1];a[k+2]-=.48*a[k+1]}
 atlasDraw(a,W,W,hmap,null,S,0,0,0,S,0,1,0,W/2,W/2)
 return {W,S,hmap}
}
function atlasImage(scene,W,H,u,center,turn,tilt,night,map=false){
 const co=cos(turn),si=sin(turn),p=tilt,l=Math.sqrt(1-p*p)
 const ox=W*.5-u*(center[0]*co-center[1]*si),oy=H*(map?.5:.51)-u*p*(center[0]*si+center[1]*co)
 const dep=new Float32Array(W*H).fill(-300),rgb=new Int32Array(W*H)
 const img=new ImageData(W,H),out=new Uint32Array(img.data.buffer)
 const paint=arr=>atlasDraw(arr,W,H,dep,rgb,u*co,-u*si,u*si*p,-u*l,u*co*p,l*si,p,l*co,ox,oy)
 paint(scene.mesh)
 const Sun=scene.sun
 const fogColor=night?0x152148:0xbde2d9,n=W*H,water=night?0x0a345a:scene.water
 const waves=[]
 for(let j=0;j<H;j++){
  const v=(j-oy)/u,fog=map?0:Math.pow(Math.max(0,.58-j/H),2)*1.13
  const surf=v*l/p
  for(let i=0;i<W;i++){
   const k=W*j+i,a=(i-ox)/u,d=dep[k]
   if(map){out[k]=atPixel(rgb[k]);continue}
   let col=rgb[k]
   if(d<surf-.001){
    let deep=Math.min(1,(surf-d)*p*1.55),shine=(sin(i*.048+j*1.46)+sin(i*.011+j*.41)+sin(i*.073+j*.13))*.06
    col=atMix(water,night?0x2692a5:0x86efe1,.13+(1-deep)*.76+shine)
    const ref=Math.floor(j-1.9*u*Math.min(1.22,(surf-d)*p)-2)
    const f=ref*W+clip(i+Math.round(4*sin(j*2+i*.035)),0,W-1)
    if(ref>=0&&dep[f]>(ref-oy)/u*l/p)col=atMix(col,rgb[f],.23+shine)
    dep[k]=surf
    if((k*37+j*17)%317===0)waves.push(i,j)
   }else{
    const elev=d*p-v*l,along=d*l+v*p,X=a*co+along*si,Z=along*co-a*si
    let x=Math.floor((X+elev*.73)*Sun.S+Sun.W*.5),z=Math.floor((Z-elev*.48)*Sun.S+Sun.W*.5)
    if(x>1&&z>1&&x<Sun.W-2&&z<Sun.W-2&&!(night&&(col>>16)>156)){
     const t=z*Sun.W+x,r=Sun.hmap,q=elev+.067
     const shade=(r[t]>q)*2+(r[t-1]>q)+(r[t+1]>q)+(r[t+Sun.W]>q)+(r[t-Sun.W]>q)
     if(shade)col=atMix(col,night?0x0a1638:0x142951,shade*(night?.074:.071))
    }
   }
   if(fog>.001)col=atMix(col,fogColor,fog)
   out[k]=atPixel(col)
  }
 }
 const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H
 const ctx=tmp.getContext('2d',{alpha:false})
 const saved=new Uint32Array(out),depth=new Float32Array(dep)
 ctx.putImageData(img,0,0)
 return {tmp,waves,render(arr){
  dep.set(depth);out.set(saved)
  paint(arr)
  for(let k=0;k<n;k++)if(dep[k]>depth[k]+.00001)out[k]=atPixel(rgb[k])
  ctx.putImageData(img,0,0)
 }}
}
let atlasRelief
function nationalRelief(g,w,h,U){
 const key=[w,h,U,yaw,civTilt,civNight].join('/')
 if(key!==atlasRelief?.key){
  const m=atlasMesh(civNight),data=atob(khElevation)
  let upper=[]
  for(let j=0;j<185;j++){
   let row=[]
   for(let i=0;i<225;i++){
    const v=data.charCodeAt(j*225+i)
    const point=[(102.2+i*.025-104.94)*2.58,.000036*v*v+.0012*v,(12.47-14.8+j*.025)*2.65]
    row.push(point)
    if(i&&j){
     let c=v<26?atMix(0xaecf70,0x7cb953,v/26):v<53?atMix(0x77bb4f,0x268657,(v-26)/27):v<119?atMix(0x268657,0x13574e,(v-53)/66):atMix(0x21604e,0xc4b081,(v-119)/60)
     m.tri(upper[i-1],row[i-1],point,c);m.tri(upper[i-1],point,upper[i],c)
    }
   }
   upper=row
  }
  let d=Math.min(1.5,1250/w)
  atlasRelief={key,b:atlasImage({mesh:m.data()},Math.round(w*d),Math.round(h*d),U*d,[0,0],yaw,civTilt,civNight,true).tmp}
 }
 g.drawImage(atlasRelief.b,0,0,w,h)
}

