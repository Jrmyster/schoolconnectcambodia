// Orthographic mesh renderer. Interpolated vertex lighting and a per-pixel depth buffer.
const {sin,cos,PI,abs,max,min,sqrt,hypot,floor}=Math,T=2*PI
const mix=(a,b,t)=>a+(b-a)*t
function renderer(canvas){
const c=canvas.getContext('2d'),back=document.createElement('canvas'),bg=back.getContext('2d'),front=document.createElement('canvas'),g=front.getContext('2d')
let W,H,S,img,buf,Z,last,ca,sa,ct,st,X,Y,R,K,rx,ry,phase
function tri(a,b,d){
 if(a[1]>b[1]){const t=a;a=b;b=t}if(b[1]>d[1]){const t=b;b=d;d=t}if(a[1]>b[1]){const t=a;a=b;b=t}
 const h=d[1]-a[1];if(h<.001)return
 const l=max(0,Math.ceil(a[1])),u=min(H,Math.ceil(d[1]))
 for(let y=l;y<u;y++){
  let f=y<b[1]?a:b,j=y<b[1]?b:d,v=(y-f[1])/(j[1]-f[1]),q=(y-a[1])/h
  let x0=mix(a[0],d[0],q),x1=mix(f[0],j[0],v)
  let i=max(0,Math.ceil(min(x0,x1))),stop=min(W,Math.ceil(max(x0,x1)))
  if(i>=stop)continue
  let z=mix(a[2],d[2],q),r=mix(a[3],d[3],q),s=mix(a[4],d[4],q),t=mix(a[5],d[5],q)
  const inv=1/(x1-x0),dz=(mix(f[2],j[2],v)-z)*inv,dr=(mix(f[3],j[3],v)-r)*inv,ds=(mix(f[4],j[4],v)-s)*inv,dt=(mix(f[5],j[5],v)-t)*inv
  z+=dz*(i-x0);r+=dr*(i-x0);s+=ds*(i-x0);t+=dt*(i-x0)
  for(let a=y*W+i;i<stop;i++,a++,z+=dz,r+=dr,s+=ds,t+=dt){
   if(z>Z[a]){Z[a]=z;let k=a*4;buf[k]=r;buf[k+1]=s;buf[k+2]=t;buf[k+3]=255}
  }
 }
}
function pose(x=0,y=0,z=0,size=1,turn=0){X=x;Y=y;K=z;R=size;rx=cos(turn);ry=sin(turn)}
function mesh(color,m,n,fn,pattern){
 let prev,cur,next
 const col=parseInt(color,16)
 for(let j=0;j<=n;j++){
  next=j<n?Array.from({length:m},(_,i)=>{
   const [x,y,z]=fn(i*T/m,j),p=(x*rx+z*ry)*R+X,k=(z*rx-x*ry)*R+K,h=y*R+Y,d=k*ca-p*sa
   return [(p*ca+k*sa)*S+.5*W,(d*st-h*ct)*S+.5*H,d*ct+h*st,0,0,0]
  }):null
  if(cur){
   for(let i=0;i<m;i++){
    let a=cur[(i+m-1)%m],b=cur[(i+1)%m],f=(prev||cur)[i],d=(next||cur)[i]
    const x=b[0]-a[0],y=a[1]-b[1],z=(b[2]-a[2])*S,u=d[0]-f[0],v=f[1]-d[1],w=(d[2]-f[2])*S
    let A=y*w-z*v,B=z*u-x*w,C=x*v-y*u,len=(C<0?-1:1)/sqrt(A*A+B*B+C*C+.000000001)
    A*=len;B*=len;C*=len
    const lum=.42+.68*max(0,-A*.5+B*.77+C*.4)+.16*B,rim=(1-C)**3,spec=56*max(0,-.34*A+.45*B+.828*C)**19,
    rgb=pattern?parseInt(pattern(i*T/m,j-1),16):col,p=cur[i]
    p[3]=(rgb>>16)*lum+spec+rim*48+8;p[4]=(rgb>>8&255)*lum+spec+rim*78+6;p[5]=(rgb&255)*(lum*.88+.12)+spec+rim*89+11
   }
   if(prev)for(let i=0;i<m;i++){const h=(i+1)%m;tri(prev[i],prev[h],cur[i]);tri(prev[h],cur[h],cur[i])}
  }
  prev=cur;cur=next
 }
}
const ell=(co,x,y,z,a,b=a,d=a,rot=0,pat)=>{
 let m=a+b>1?26:a+b>.34?16:10,n=m/2,cr=cos(rot),sr=sin(rot)
 mesh(co,m,n+1,(p,j)=>{let t=(j/n-.5)*(PI-.002),u=a*cos(p)*cos(t),v=b*sin(t);return [x+cr*u-sr*v,y+sr*u+cr*v,z+d*sin(p)*cos(t)]},pat)
}
function tube(co,points,m=12,pat){
 const axes=points.map(([x,y,z,r,b=r],j)=>{
 let a=points[max(0,j-1)],e=points[min(points.length-1,j+1)],u=e[0]-a[0],v=e[1]-a[1],w=e[2]-a[2],l=hypot(u,v)||1,h=hypot(u,v,w)||1
 if(!u&&!v)return [1,0,0,1,0]
 return [-v/l,u/l,-u*w/(l*h),-v*w/(l*h),l/h]})
 mesh(co,m,points.length,(p,j)=>{let [x,y,z,r,b=r]=points[j],u=cos(p)*r,v=sin(p)*b,[a,d,e,f,g]=axes[j];return [x+a*u+e*v,y+d*u+f*v,z+g*v]},pat)
}
function link(co,a,b,r,s=r){tube(co,[[...a,r],[...b,s]],10);ell(co,...a,r);ell(co,...b,s)}
function eye(x,y,z,r,k=1){
 ell('ffc66a',x,y,z,r,r,.74*r);ell('151327',x+.18*r,y,z+k*.5*r,.76*r,.84*r,.54*r);ell('fffadf',x+.36*r,y+.34*r,z+k*.95*r,.23*r)
}
function draw(index,t,turn=0,tilt=.095,zoom=1,data){
 if(W!==canvas.width||H!==canvas.height){W=canvas.width;H=canvas.height;front.width=back.width=W;front.height=back.height=H;img=g.createImageData(W,H);buf=img.data;Z=new Float32Array(W*H);last=-1}
 const tag=index===21?21+data.mode:index;if(last!==tag){last=tag;habitat(bg,index,W,H,data?.mode)}
 c.drawImage(back,0,0)
 S=min(W/10.6,H/6)*zoom;ca=cos(turn);sa=sin(turn);ct=cos(tilt);st=sin(tilt);phase=t
 Z.fill(-1e4);buf.fill(0)
 c.save();c.translate(W/2,H/2);c.scale(S,S)
 weather(c,index,t)
 pose()
 animal(index,t,data)
 g.putImageData(img,0,0)
 c.restore();c.drawImage(front,0,0)
}
function shadow(x,y,z,r){c.save();c.translate(x*ca+z*sa,(z*ca-x*sa)*st-y*ct);c.scale(r,r*.17);let f=c.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'#17162bd9');f.addColorStop(1,'#17162b00');c.fillStyle=f;c.beginPath();c.arc(0,0,1,0,T);c.fill();c.restore()}
/*ANIMALS*/
return draw
}
