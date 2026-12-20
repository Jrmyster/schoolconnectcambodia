// Orthographic diorama, built from triangle meshes. The same meshes can be
// projected into Canvas 2D on devices without WebGL.
function townRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:!lite,premultipliedAlpha:true,preserveDrawingBuffer:false})
 if(!gl)return townPaper(canvas)
 const vert=`precision highp float;
 attribute vec3 pos, tint;
 attribute float kind;
 uniform vec4 view,move;
 uniform vec3 centre;
 uniform vec2 scale;
 uniform float lightPass;
 varying vec3 rgb,world,uv;
 varying float mat;
 void main(){
  vec3 p=pos;
  p.y*=move.w;
  p+=move.xyz;
  rgb=tint;world=p;mat=kind;
  vec3 s=vec3((p.x+0.56*p.y)/22.,(p.z-0.38*p.y)/17.,-p.y/14.);
  uv=s*.5+.5;
  vec3 d=p-centre;
  float z=view.y*d.x+view.x*d.z;
  vec3 eye=vec3((view.x*d.x-view.y*d.z)*scale.x,(d.y*view.w-z*view.z)*scale.y,-(d.y*view.z+z*view.w)/50.);
  gl_Position=vec4(mix(eye,s,lightPass),1.);
 }`
 const frag=`precision highp float;
 varying vec3 rgb,world,uv;
 varying float mat;
 uniform float night,clock;
 uniform sampler2D shadow;
 float blocked(vec2 d){
  vec2 v=texture2D(shadow,uv.xy+d).rg;
  return step(v.r+v.g/255.+.004,uv.z);
 }
 void main(){
  vec3 c=rgb;
  float shade=.25*(blocked(vec2(.0006,.0006))+blocked(vec2(-.0006,.0006))+blocked(vec2(.0006,-.0006))+blocked(vec2(-.0006,-.0006)));
  c*=mix(vec3(1.),vec3(.34,.46,.72),night);
  if(mat>1.5&&mat<2.5){
   vec2 w=world.xz;
   float rip=sin(w.x*3.+w.y*16.+clock*1.7)+sin(w.x*1.4-w.y*13.-clock)+sin(w.y*21.+clock*.82);
   c+=vec3(.28,.38,.35)*smoothstep(2.35,2.92,rip)*(.95-night*.4);
   c+=vec3(.04,.12,.14)*(.5+.5*sin(w.y*2.+w.x*.34+clock*.4));
   c+=night*vec3(.33,.2,.04)*pow(max(0.,sin(w.x*1.55+rip*.17)),12.)*.55;
  }
  c*=mix(vec3(1.),vec3(.62,.73,.83),shade*(1.-night*.7));
  if(mat>.5&&mat<1.5)c=mix(c,vec3(1.,.82,.42),night);
  if(mat>2.5)c=rgb*(1.+night*.18);
  gl_FragColor=vec4(c,1.);
 }`
 const depth=`precision highp float;
 void main(){float z=gl_FragCoord.z;gl_FragColor=vec4(floor(z*255.)/255.,fract(z*255.),0.,1.);}`
 const lowPrecision=!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision
 const shader=(type,source)=>{
  if(lowPrecision)source=source.replace('precision highp','precision mediump')
  const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  return s
 }
 const program=fs=>{
  const p=gl.createProgram()
  for(const [t,s] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,fs]]){
   const sh=shader(t,s);gl.attachShader(p,sh);gl.deleteShader(sh)
  }
  for(const [i,k] of ['pos','tint','kind'].entries())gl.bindAttribLocation(p,i,k)
  gl.linkProgram(p)
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
  return Object.fromEntries(['view','move','scale','centre','lightPass','night','clock','shadow'].map(k=>[k,gl.getUniformLocation(p,k)]).concat([['id',p]]))
 }
 const screen=program(frag),sun=program(depth),buf=gl.createBuffer()
 const map=gl.createTexture(),fb=gl.createFramebuffer(),z=gl.createRenderbuffer(),size=lite?512:1024
 gl.bindTexture(gl.TEXTURE_2D,map)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST)
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,map,0)
 gl.bindRenderbuffer(gl.RENDERBUFFER,z)
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size)
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z)
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 for(let j=0;j<3;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,j===2?1:3,gl.FLOAT,false,28,j*12)}
 let batches=[],dirty=true,wasGrowing=false
 function draw(v,time,night,growth){
  const pass=(p,light)=>{
   gl.useProgram(p.id)
   gl.bindFramebuffer(gl.FRAMEBUFFER,light?fb:null)
   gl.viewport(0,0,light?size:canvas.width,light?size:canvas.height)
   if(light)gl.clearColor(1,1,1,1);else gl.clearColor(0,0,0,0)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniform4fv(p.view,v.rot);gl.uniform3fv(p.centre,v.center);gl.uniform2fv(p.scale,v.scale)
   gl.uniform1f(p.lightPass,+light);gl.uniform1f(p.night,+night);gl.uniform1f(p.clock,time)
   for(const b of batches){
    if(light&&b.motion)continue
    const m=b.motion?b.motion(time):[0,0,0]
    const h=growth(b)
    if(h<=0)continue
    gl.uniform4f(p.move,...m,h)
    gl.drawArrays(gl.TRIANGLES,b.first,b.length)
   }
  }
  if(dirty||wasGrowing||growth.moving)pass(sun,true)
  dirty=false;wasGrowing=growth.moving;pass(screen,false)
 }
 return {draw,set(model){
  let data=[];batches=model
  for(const b of batches){b.first=data.length/7;b.length=b.data.length/7;for(const n of b.data)data.push(n)}
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);dirty=true
 },dispose(){
  gl.deleteBuffer(buf);gl.deleteProgram(screen.id);gl.deleteProgram(sun.id)
  gl.deleteFramebuffer(fb);gl.deleteRenderbuffer(z);gl.deleteTexture(map)
 }}
}
function townPaper(canvas){
 const ctx=canvas.getContext('2d')
 let batches
 return {paper:true,set(a){batches=a},dispose(){},draw(v,time,night,growth){
  const W=canvas.width,H=canvas.height,tris=[]
  ctx.clearRect(0,0,W,H)
  for(const b of batches){
   const h=growth(b),d=b.data,m=b.motion?b.motion(time):[0,0,0]
   if(h<=0)continue
   for(let k=0;k<d.length;k+=21){
    const pts=[]
    for(let j=k;j<k+21;j+=7)pts.push(v.project(d[j]+m[0],d[j+1]*h+m[1],d[j+2]+m[2],W,H))
    const [a,c,e]=pts
    if(Math.abs((a[0]-e[0])*(c[1]-e[1])-(c[0]-e[0])*(a[1]-e[1]))<.25)continue
    const color=night&&d[k+6]===1?'#ffda73':'rgb('+[0,1,2].map(j=>Math.round(255*d[k+3+j]*(night&&d[k+6]!==3?[.39,.51,.75][j]:1))).join(',')+')'
    tris.push([a[2]+c[2]+e[2],a,c,e,color])
   }
  }
  tris.sort((a,b)=>a[0]-b[0]);ctx.lineWidth=.55
  for(const [,a,b,c,col] of tris){ctx.fillStyle=ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.fill();ctx.stroke()}
 }}
}
