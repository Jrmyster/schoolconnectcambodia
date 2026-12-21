  case 'impulse-momentum':{
   track();const x=-1.9+3.8*q;trolley(x,0,mint);arrow([x,0,-.25],[x+.25+n/6,0,-.25],gold);box(-2.35,1.1,-.9,4.7,.15,n*.12,blue,.5);note([0,1.1,-.6+n*.12],'J = FΔt',white);say('J = '+fix(2*n)+' N·s');break}
  case 'elastic-collisions':{
   track();let a=p<.5?mix(-2,-.38,p*2):mix(-.38,1.3,2*p-1),b=p<.5?.34:a+.72;trolley(a,0,mint);trolley(b,0,pink);arrow([a,-.1,-.14],[a+.35+n*.09,-.1,-.14],gold);say('v = '+fix(n/2)+' m/s');break}
  case 'center-of-mass':{
   rod([-2,0,0],[2,0,0]);ball([-2,0,0],.15+.065*n,mint);ball([2,0,0],.36,pink);const x=-2+4*3/(n+3);ball([x,0,0],.18,gold);arrow([x,0,1.1+.4*q],[x,0,.2],gold);note([x,0,-.5],'COM');say('x_cm = '+fix(12/(n+3))+' m');break}
  case 'moment-of-inertia':case 'angular-momentum':{
   const r=slug==='moment-of-inertia'?.24+n*.12:mix(1.75,.58,q);ring(.32,-1.1,blue,.18);edge([0,0,-1],[0,0,1.5],ice,5);circle(r,0,grid);const a=phase*(slug==='angular-momentum'?1+n/4:1);for(let k=0;k<2;k++){const v=rim(r,a+k*PI);rod(O,v,white);ball(v,.29,k?pink:mint)}arrow([0,0,0],[0,0,1.4],gold);say(slug==='moment-of-inertia'?'I = '+fix(n*n/8)+' kg·m²':'ω₂ = '+fix(2*n)+' rad/s');break}
  case 'lagrangian-mechanics':{
   const l=.5+n*.13,a=.7*cos(phase*sqrt(12/n)),v=[l*sin(a),0,1.1-l*cos(a)];rod([0,0,1.1],v,white);ball(v,.27,gold);box(-.55,-.5,1.08,1.1,1,.18,blue);curve(t=>[l*sin(-.7+1.4*t),0,1.1-l*cos(-.7+1.4*t)],mint,1.5);say('g/L = '+fix(98/n)+' s⁻²');break}
  case 'hamiltonian-phase-space':{
   graphAxes();const r=.35+n/8;curve(t=>[r*cos(T*t),0,r*sin(T*t)],mint,4);ball([r*cos(phase),0,r*sin(phase)],.18,gold);arrow([0,0,0],[r*cos(phase),0,r*sin(phase)],pink);say('H = '+fix(n*n/32)+' J');break}
  case 'rotating-reference-frame':{
   ring(2,-.8,blue,.15);circle(2,-.58,ice);const r=.2+1.6*p,a=phase*.5+n*p/6;curve(t=>rim(.2+1.6*t,(PI+n/6)*t,-.52),gold,3);ball(rim(r,a,-.36),.17,mint);arrow(rim(r,a,-.34),vec(rim(r,a,-.34),rim(.25+n*.055,a-PI/2)),pink);say('|a_C| = '+fix(.4*n)+' m/s²');break}
  case 'bernoulli-continuity':case 'viscous-pipe-flow':{
   const wide=slug==='viscous-pipe-flow'?.2+n*.075:.48+n*.055;const rad=t=>slug==='viscous-pipe-flow'?wide:mix(wide,.24,Math.exp(-(((t-.6)*4)**2)));mesh((u,v)=>[-2.55+5.1*u,rad(u)*cos(T*v),rad(u)*sin(T*v)],20,20,()=>ice,.22);
   for(let i=0;i<16;i++){const t=(i/16+p*(.2+n*.07))%1;ball([-2.55+5.1*t,rad(t)*.48*cos(i*2.4),rad(t)*.48*sin(i*2.4)],.09,i%2?mint:gold)}
   say(slug==='viscous-pipe-flow'?'Q/Q₀ = '+fix((n/4)**4):'v₂ = '+fix(n)+' m/s');break}
  case 'electric-flux-gauss':{
   sphereAt(O,1.55,ice,.18);ball(O,.19+n*.018,pink);for(let i=0;i<n*2;i++){const r=1.9,a=i*2.399,b=Math.acos(1-2*(i+.5)/(n*2));const v=[r*sin(b)*cos(a),r*sin(b)*sin(a),r*cos(b)];arrow(mul(v,.3),v,gold,2);ball(mul(v,.3+.6*p),.065,mint)}say('ε₀Φ = '+n+' nC');break}
  case 'electric-dipoles':{
   bipolar(0,0,.8);arrow([-.8,0,0],[.8,0,0],gold,3);for(let i=0;i<7;i++)curve(t=>[-.8+1.6*t,(i-3)*.42*sin(PI*t),.23*sin(PI*t)*cos(phase)],ice,2);say('p = '+2*n+' nC·cm');break}
  case 'capacitor-dielectric':case 'maxwell-displacement':{
   for(const x of [-.8,.8])poly([[x,-1.25,-1.2],[x,1.25,-1.2],[x,1.25,1.2],[x,-1.25,1.2]],x<0?pink:ice,.8)
   for(let i=0;i<9;i++){const y=(i%3-1)*.8,z=(Math.floor(i/3)-1)*.8;arrow([-.7,y,z],[.7,y,z],gold,2);ball([mix(-.7,.7,p),y,z],.07,mint)}
   if(slug==='capacitor-dielectric')box(-.36,-1,-1,.72,2,2,lilac,.15+.035*n);else for(let i=0;i<3;i++)arcLoop(O,.5+i*.4,mint,0)
   say(slug==='capacitor-dielectric'?'C = '+2*n+' nF':'I_d = '+n+' mA');break}
  case 'biot-savart-loop':case 'faraday-induction':case 'rl-transients':case 'lc-resonance':{
   const turns=slug==='faraday-induction'?n:6;curve(t=>[-1+2*t,1.1*cos(T*turns*t),1.1*sin(T*turns*t)],peach,4,120);
   if(slug==='faraday-induction'){box(-1.8+1.7*q,-.38,-.38,1.2,.76,.76,pink);arrow([-2,0,1.35],[-.3,0,1.35],gold)}
   else if(slug==='biot-savart-loop'){for(let i=0;i<7;i++)curve(t=>[2.5*cos(T*t),(.12+i*.22)*sin(T*t),(.12+i*.22)*sin(T*t)*.45],ice,1.5);arrow([-1.8,0,0],[1.8,0,0],gold,2+n/4);ball([-1+2*p,1.1*cos(T*6*p),1.1*sin(T*6*p)],.13,gold)}
   else {const y=1.55;line([[-1,y,-1],[2,y,-1],[2,y,1],[-1,y,1],[-1,y,-1]],white,2);if(slug==='lc-resonance'){for(const x of [1.65,1.95])poly([[x,y-.45,-.6],[x,y+.45,-.6],[x,y+.45,.6],[x,y-.45,.6]],x===1.65?pink:ice,.9)}else box(1.7,y-.3,-.3,.53,.6,.6,pink);ball([2,y,mix(-1,1,p)],.13,gold)}
   say(({ 'biot-savart-loop':'B = '+fix(2*PI*n)+' µT','faraday-induction':'|ε| = '+fix(.02*n)+' V','rl-transients':'τ = '+fix(n/2)+' ms','lc-resonance':'ω₀² = '+fix(1/n)+' s⁻²'})[slug]);break}
  case 'poynting-vector':{
   const a=.22+n*.07;curve(t=>[-2.6+5.2*t,0,a*sin(T*2*t-phase)],pink,4);curve(t=>[-2.6+5.2*t,a*sin(T*2*t-phase),0],ice,4);arrow([-2.5,0,0],[2.6,0,0],gold,3);note([0,0,a+.35],'E',pink);note([0,a+.35,0],'B',ice);say('S/S₀ = '+n*n);break}
  case 'coupled-oscillators':case 'driven-resonance':{
   const x=slug==='coupled-oscillators'?.5*sin(phase):min(1.3,2/n)*sin(phase);track();trolley(-1.35+x,0,mint);spring([-2.6,0,-.3],[-1.35+x,0,-.3],10);if(slug==='coupled-oscillators'){const b=1.35-x;trolley(b,0,pink);spring([-1.35+x,0,-.3],[b,0,-.3],8+n);spring([b,0,-.3],[2.6,0,-.3],10)}else arrow([-1.35+x,0,.1],[-1.35+x+.5*cos(phase),0,.1],gold);say(slug==='coupled-oscillators'?'ω₋² = '+(4+2*n)+' s⁻²':'A = '+fix(2/n)+' m');break}
  case 'doppler-effect':{
   const v=n/12,x=-1.8+3.1*p;ball([x,0,0],.24,gold);for(let i=0;i<9;i++){const age=(i+p)/9;curve(t=>vec([x-2*v*age,0,0],rim(2.8*age,T*t)),i%2?mint:ice,2)}say('f′ = '+fix(115600/(340-10*n))+' Hz');break}
  case 'standing-wave-modes':{
   rod([-2.5,0,-1],[-2.5,0,1],white);rod([2.5,0,-1],[2.5,0,1],white);curve(t=>[-2.5+5*t,0,1.3*sin(n*PI*t)*cos(phase)],mint,4,120);for(let i=0;i<=n;i++)ball([-2.5+5*i/n,0,0],.09,gold);say('f = '+5*n+' Hz');break}
  case 'double-slit-interference':case 'single-slit-diffraction':{
   const d=slug==='double-slit-interference'?.18+n*.055:.01;for(let i=0;i<12;i++){const y=-1.5+i*.26;if(Math.abs(y-d)>.13&&Math.abs(y+d)>.13)box(-1.1,y,-1.15,.18,.23,2.3,grid,.86)}
   for(const y of d>.1?[-d,d]:[0])for(let j=0;j<6;j++){const r=.25+j*.34+.22*p;curve(t=>[-1+r*cos((t-.5)*PI),y+r*sin((t-.5)*PI),0],ice,1.7,20,.8)}
   for(let i=0;i<36;i++){const y=-1.7+i*.095,a=y*n*1.2;const val=slug==='double-slit-interference'?cos(a)**2:(Math.abs(a)<.001?1:(sin(a)/a)**2);box(1.6,y,-1.05,.18,.085,2.1,spectrum(val),.16+.82*val)}say(slug==='double-slit-interference'?'Δy = '+fix(10/n)+' mm':'sin θ₁ = '+fix(.5/n));break}
  case 'polarization-malus':{
   const a=n*PI/24;for(const x of [-.7,.8]){const ang=x<0?0:a;arcLoop([x,0,0],1.35,ice,0);for(let k=-4;k<=4;k++){const d=k*.23,h=sqrt(1.8-d*d);line([[x,d*cos(ang)-h*sin(ang),d*sin(ang)+h*cos(ang)],[x,d*cos(ang)+h*sin(ang),d*sin(ang)-h*cos(ang)]],grid,2)}}
   wave([-2.5,0,0],[-.7,0,0],2,pink,.7);curve(t=>[.8+1.7*t,.7*cos(a)*sin(a)*sin(T*2*t-phase),.7*cos(a)*cos(a)*sin(T*2*t-phase)],gold,3);say('I/I₀ = '+fix(cos(a)**2));break}
  case 'michelson-interferometer':{
   poly([[-.6,-.6,-.8],[.6,.6,-.8],[.6,.6,.8],[-.6,-.6,.8]],ice,.5);box(1.6+n*.07,-.65,-.8,.12,1.3,1.6,white);box(-.65,1.85,-.8,1.3,.12,1.6,white);line([[-2.5,0,0],[0,0,0],[1.6+n*.07,0,0],[0,0,0],[0,-2,0]],gold,3);line([[0,0,0],[0,1.85,0],[0,0,0],[0,-2,0]],mint,3);for(let i=0;i<5;i++)arcLoop([0,-2,0],.1+i*.16+.12*p,i%2?gold:ice,1);say('Fringes shifted = '+n);break}
  case 'photoelectric-effect':{
   box(-.95,-1.2,-1.1,1.9,2.4,.28,blue);wave([-2,0,1.7],[0,0,-.72],2.5,gold,.25);for(let i=0;i<5;i++){const s=(p+i/5)%1;ball([.12*i-.35+s*.7,0,-.7+s*(.4+n*.14)],.11,mint)}say('K_max = '+fix(n/4)+' eV');break}
  case 'compton-scattering':{
   const a=n*PI/12;wave([-2.5,0,0],[0,0,0],3,gold,.2);const v=[2*cos(a),2*sin(a),0];wave(O,v,2/(1+(1-cos(a))),pink,.22);ball(O,.18,mint);arrow(O,[1.3,-.7*sin(a),0],ice);ball(mul([1.3,-.7*sin(a),0],p),.11,mint);say('Δλ/λ_C = '+fix(1-cos(a)));break}
  case 'de-broglie-wavelength':case 'heisenberg-uncertainty':{
   if(slug==='de-broglie-wavelength'){wave([-2.5,0,0],[2.5,0,0],n,mint,.5);ball([mix(-2.5,2.5,p),0,0],.19,gold);arrow([0,-.6,-.5],[.2+n*.17,-.6,-.5],pink)}else{const w=.17+n*.09;plot(t=>-1+2.7*exp(-(((t-.5)/w)**2)*5),mint,-.8);plot(t=>-1+2.7*exp(-(((t-.5)*w*9)**2)),pink,.8);ball([0,-.8,1.7],.1+q*.1,gold)}say((slug==='de-broglie-wavelength'?'λ/λ₀':'σ_p/σ_p₀')+' = '+fix(1/n));break}
  case 'quantum-tunneling':{
   const w=.3+n*.11;box(-w/2,-.9,-1.2,w,1.8,2.5,lilac,.45);curve(t=>{const x=-2.5+5*t;return [x,0,.55*sin(22*x-phase)*exp(-n*clamp((x+w/2)/w)/2)]},mint,4,120);say('T/T₀ ≈ '+fix(exp(-n)));break}
  case 'quantum-harmonic-oscillator':case 'perturbation-theory':{
   graphAxes();plot(t=>-1.1+2.8*(2*t-1)**2,ice);const j=slug==='quantum-harmonic-oscillator'?n:4;for(let i=0;i<j;i++){const z=-1+(i+.5)*2.4/j;level(z,i===j-1?gold:grid,-sqrt((z+1.1)/2.8)*2.5,5*sqrt((z+1.1)/2.8));}const z=.95;curve(t=>[-1.65+3.3*t,0,z+.18*sin(PI*j*t)*cos(phase)],pink,3);if(slug==='perturbation-theory')arrow([2,0,.2],[2,0,.2+n*.1],gold);say(slug==='perturbation-theory'?'ΔE = '+n+' meV':'E/ℏω = '+fix(n-.5));break}
  case 'stern-gerlach-spin':{
   box(-.5,-.75,-1.1,1,1.5,.55,blue);box(-.5,-.75,.65,1,1.5,.55,pink);line([[-2.6,0,0],[0,0,0],[2.4,0,.95]],mint,3);line([[0,0,0],[2.4,0,-.95]],ice,3);for(let i=0;i<8;i++){const s=(p+i/8)%1;ball([mix(-2.6,2.4,s),0,s<.52?0:(s-.52)*2*(i/8<cos(n*PI/24)**2?1:-1)],.09,gold)}say('P(up) = '+fix(cos(n*PI/24)**2));break}
  case 'quantum-superposition':{
   sphereAt(O,1.6,ice,.16);arcLoop(O,1.6,mint,2);arcLoop(O,1.6,grid,0);edge([0,0,-1.75],[0,0,1.75],white,2);const a=n*PI/12;const v=[1.6*sin(a)*cos(phase),1.6*sin(a)*sin(phase),1.6*cos(a)];arrow(O,v,gold,4);ball(v,.17,pink);say('P(1) = '+fix(sin(a/2)**2));break}
  case 'equipartition-theorem':case 'boltzmann-distribution':case 'microstates-entropy':{
   if(slug==='equipartition-theorem'){tank(-2.1,4.2,blue);particles(n,-1.9,3.8,-.65,1.3,-.9,1.8,i=>colors[i%8],p*.6)}
   else if(slug==='boltzmann-distribution'){level(-.8,ice);level(.1+n*.12,pink);particles(20,-2,4,-.3,.6,-.7,.13,mint,p*.3);particles(max(1,Math.round(20*exp(-n/2))),-2,4,-.3,.6,.2+n*.12,.13,gold,p*.3)}
   else{for(let i=0;i<n;i++){const x=(i%6)*.72-1.8,y=Math.floor(i/6)*1.15-.55;box(x-.26,y-.33,-.9,.52,.66,1.25,grid,.3);ball([x,y,-.6+.78*((Math.floor(p*16)>>i%4)&1)],.2,i%2?mint:gold)}}
   say(slug==='equipartition-theorem'?'U/kBT = '+fix(1.5*n):slug==='boltzmann-distribution'?'N₂/N₁ = '+fix(exp(-n/2)):'S/kB = '+fix(n*Math.log(2)));break}
  case 'carnot-cycle':{
   graphAxes();const th=1+n/12,gamma=1.4,ratio=th**(1/(gamma-1)),v=[1,1.55,1.55*ratio,ratio],prs=[th,th/1.55,1/v[2],1/v[3]],x=V=>-2.4+4.7*(V-1)/(v[2]-1),z=P=>-1.15+2.75*P/th;const f=(j,t)=>{const V=mix(v[j],v[(j+1)%4],t),P=(j===0||j===2)?prs[j]*v[j]/V:prs[j]*(v[j]/V)**gamma;return [x(V),0,z(P)]};for(let j=0;j<4;j++)curve(t=>f(j,t),[pink,gold,ice,mint][j],4);const i=min(3,Math.floor(p*4));ball(f(i,p*4-i),.16,white);note([-2.45,0,1.85],'P');note([2.35,0,-1.35],'V');say('η = '+fix(25*n/(300+25*n)));break}
  case 'fermi-dirac-distribution':case 'bose-einstein-distribution':{
   const bose=slug.startsWith('bose');const f=t=>1/(exp(.25+3*t)+(bose?-1:1));bars(range(12,i=>f(i/12)),n-1,i=>bose?lilac:mint,.85);ball([pt(n-1,12),.6,.8*q],.12,gold);say('f(E) = '+fix(1/(exp(n/4)+(bose?-1:1))));break}
  case 'lorentz-factor':case 'minkowski-diagrams':case 'relativistic-energy':{
   graphAxes();if(slug==='lorentz-factor'){const g=1/sqrt(1-(n/13)**2);box(-2.2+2*p,-.4,-.55,1.7/g,.8,1.1,mint);arcLoop([0,0,.2],.5,gold,1);arrow([0,0,.2],[.43*sin(phase/g),0,.2+.43*cos(phase/g)],white);say('Δt = '+fix(g)+' s')}
   else if(slug==='minkowski-diagrams'){line([[-2.1,0,2.1],[0,0,0],[2.1,0,2.1]],ice,3);poly([[-2.1,0,2.1],[0,0,0],[2.1,0,2.1]],blue,.25);const v=[n/6,0,2.16];arrow(O,v,gold);ball(mul(v,p),.13,pink);say('s² = '+(169-n*n)+' m²')}
   else{const x=n/5,z=.6;arrow(O,[x,0,0],ice);arrow([x,0,0],[x,0,z],pink);arrow(O,[x,0,z],gold,4);ball([x*p,0,z*p],.15,mint);say('E = '+fix(sqrt(9+n*n))+' MeV')}break}
  case 'crystal-reciprocal-lattice':{
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){ball([-2.3+i*(.18+n*.04),-1.25+j*(.18+n*.04),-.6],.12,mint);ball([.3+i*(.17+1/n*.36),-.8+j*(.17+1/n*.36),.75],.10,pink)}arrow([-1.3,0,-.4],[1,0,.65],gold);ball([-.8+1.8*p,0,.1],.12,gold);say('b/b₀ = '+fix(1/n));break}
  case 'phonon-dispersion':{
   const k=n*PI/12;for(let i=0;i<14;i++){const v=[-2.5+i*5/13,.16*sin(k*i-phase),.13*sin(k*i-phase)];if(i)edge([-2.5+(i-1)*5/13,.16*sin(k*(i-1)-phase),.13*sin(k*(i-1)-phase)],v,white,3);ball(v,.17,mint)}plot(t=>-1+1.4*sin(PI*t/2),pink,.7);say('ω/√(k/m) = '+fix(2*sin(n*PI/24)));break}
  case 'energy-bands':{
   const d=.15+n*.09;for(let a=0;a<5;a++){level(-.45-d/2-a*.13,mint);level(.45+d/2+a*.13,ice)}arrow([0,0,-.45-d/2],[0,0,.45+d/2],gold);ball([0,0,mix(-.45-d/2,.45+d/2,q)],.13,pink);say('E_g = '+fix(n/4)+' eV');break}
  case 'hall-effect':{
   box(-2.3,-.85,-.35,4.6,1.7,.38,blue,.6);for(let i=0;i<9;i++){const x=-2.3+4.6*((i/9+p)%1);ball([x,-.55+.9/(1+n*.2),.05],.11,mint);arrow([x,.65,1.1],[x,.65,.35],pink,1.6)}arrow([0,-.8,.23],[0,.8,.23],gold);say('V_H/V₀ = '+n);break}
  case 'superconducting-meissner':{
   ring(1.1,-.65,blue,.45);for(let i=0;i<min(12,n+3);i++){const x=-2.5+i*5/(min(12,n+3)-1),side=x<0?-1:1;curve(t=>[x+side*(1.18-abs(x))*clamp(1-abs(2*t-1)*2)*q,0,-1.7+3.4*t],ice,2); }say('Ideal expelled flux = '+n+' µWb');break}
  case 'nuclear-binding-energy':case 'radioactive-decay-law':{
   if(slug==='nuclear-binding-energy'){for(let i=0;i<19;i++){const a=i*2.399,b=Math.acos(1-2*(i+.5)/19);ball(mul([sin(b)*cos(a),sin(b)*sin(a),cos(b)],.5+n*.012),.26,i%2?pink:ice)}arrow([0,0,.9],[1.3*q,0,1.3],gold);say('E_B = '+fix(.9315*n)+' MeV')}
   else {const k=Math.round(48*2**(-n));for(let i=0;i<48;i++){const a=i*2.399,r=.32*sqrt(i);ball([r*cos(a),r*sin(a),.18*sin(i+phase)],.13,i<k?mint:grid)}say('N = '+fix(4096/2**n)+' (expected)')}break}
  case 'rutherford-scattering':{
   ball(O,.31,pink);const b=.12+n*.12,theta=2*Math.atan(1/n);const f=t=>t<.5?[-2.5+5*t,b,0]:[5*(t-.5)*cos(theta),b+5*(t-.5)*sin(theta),0];curve(f,gold,3);ball(f(p),.15,ice);say('tan(θ/2) = '+fix(1/n));break}
  case 'particle-track-detectors':{
   const r=.2+n*.12;box(-2.3,-1.55,-.95,4.6,3.1,.2,grid,.8);curve(t=>rim(r,2*PI*t,-.45+t*.65),mint,4);for(let i=0;i<10;i++)ball(rim(r,2*PI*i/10,-.45+i*.065),.09,gold);ball(rim(r,phase,-.45+p*.65),.17,pink);say('p_T = '+fix(2.998*n)+' MeV/c');break}
  case 'poisson-counting':{
   const w=.15+.03*n;distribution(t=>exp(-(((t-.5)/w)**2)/2),p,mint);arrow([-w*2.5,0,-.95],[w*2.5,0,-.95],gold);say('σ_N = '+fix(10*sqrt(n)));break}
  case 'lewis-formal-charge':{
   ball(O,.36,pink);for(let i=0;i<2;i++){const a=i*PI+.3;ball(rim(1.13,a-.12),.12,gold);ball(rim(1.13,a+.12),.12,gold)}for(let i=0;i<n;i++){const a=T*i/n+phase*.2,v=rim(1.7,a);ball(v,.12,ice);ball(rim(.87,a-.07),.085,mint);ball(rim(.87,a+.07),.085,mint)}say('FC = '+(2-n));break}
  case 'molecular-geometry':case 'chirality-stereochemistry':{
   if(slug==='molecular-geometry'){molecule(tetra,atomColors,central(tetra));const a=tetra[1],b=tetra[2];curve(t=>mul(lerp(a,b,t),.8),gold,3);ball(mul(lerp(a,b,q),.85),.12,mint);note([0,0,1.5],'109.47°');say('Tetrahedral bonds across '+n+' molecules = '+4*n)}
   else {const rot=v=>[v[0]*cos(phase)+v[1]*sin(phase),-v[0]*sin(phase)+v[1]*cos(phase),v[2]];molecule(tetra.map(rot),atomColors,central(tetra),[-1.4,0,0]);molecule(tetra.map(v=>rot([-v[0],v[1],v[2]])),atomColors,central(tetra),[1.4,0,0]);poly([[0,-1.2,-1.3],[0,1.2,-1.3],[0,1.2,1.3],[0,-1.2,1.3]],ice,.20);say('Maximum configurations = '+2**n)}break}
  case 'molecular-polarity':{
   const a=n*PI/36;const vs=[[0,0,0],[1.4*cos(a),1.4*sin(a),0],[1.4*cos(a),-1.4*sin(a),0]];molecule(vs,[pink,ice,ice],central(vs));for(const x of vs.slice(1))arrow(O,mul(x,1.1+.1*q),mint);arrow(O,[2*cos(a),0,.2],gold,4);say('μ = '+fix(2*cos(a))+' D');break}
  case 'molecular-orbital-theory':case 'crystal-field-splitting':case 'spin-states':{
   if(slug==='molecular-orbital-theory'){for(const [x,y,r,c] of [[0,-.8,.8,mint],[-.88,.9,.63,pink],[.88,.9,.63,ice]])sphereAt([x,y,0],r,c,.3+.1*q);for(let i=0;i<n;i++)ball([-1.7+i*.3,.85,1.05],.08,gold);say('BO = '+fix((12-n)/2))}
   else{const d=.25+(slug==='crystal-field-splitting'?n*.10:.7*q);for(let j=0;j<3;j++){const x=-1.5+j*1.2;edge([x-.4,0,-d],[x+.4,0,-d],mint,5);arrow([x-.14,0,-d],[x-.14,0,-d+.32],gold,2);if(slug==='spin-states'&&j===0)arrow([x+.14,0,-d+.32],[x+.14,0,-d],pink,2)}for(let j=0;j<2;j++){const x=-.9+j*1.2;edge([x-.4,0,d],[x+.4,0,d],pink,5);if(slug==='spin-states')arrow([x,0,d],[x,0,d+.35],gold,2)}if(slug==='spin-states'){for(let j=0;j<3;j++)arrow([-.9+j*.6,.75,-d+.34],[ -.9+j*.6,.75,-d],pink,2);say('High-spin d⁶: '+4*n+' unpaired across '+n+' ions')}else{arrow([2.2,0,-d],[2.2,0,d],gold);ball([2.2,0,mix(-d,d,p)],.12,pink);say('Δo = '+10*n+' kJ/mol')}}break}
  case 'hess-law':case 'gibbs-free-energy':case 'biochemical-energy-coupling':{
   let end=slug==='hess-law'?(.6-n*.17):slug==='gibbs-free-energy'?(.75-n*.16):(.15+n*.12-1.4);const A=[-2.1,0,.45],B=[0,0,-.75],C=[2.1,0,end];level(A[2],ice,-2.5,1);level(B[2],pink,-.5,1);level(C[2],mint,1.6,1);line([A,B,C],gold,4);curve(t=>[-2.1+4.2*t,.8*sin(PI*t),mix(A[2],C[2],t)],lilac,3);ball(p<.5?lerp(A,B,p*2):lerp(B,C,p*2-1),.16,white);say('Δ'+(slug==='hess-law'?'H':'G')+' = '+(slug==='hess-law'?10-5*n:slug==='gibbs-free-energy'?10-2*n:2*n-30)+' kJ/mol');break}
  case 'reaction-quotient-equilibrium':case 'buffer-chemistry':case 'chemical-potential':{
   tank(-2.3,2.1,ice);tank(.2,2.1,mint);particles(slug==='buffer-chemistry'?5:8,-2.15,1.8,-.65,1.3,-1,1.6,pink,p*.45);particles(n+2,.35,1.8,-.65,1.3,-1,1.6,mint,p*.45);arrow([-.3,0,.55],[.3,0,.55],gold);arrow([.3,0,.15],[-.3,0,.15],ice);say(slug==='reaction-quotient-equilibrium'?'Q = '+fix(n/2)+' · K = 3':slug==='buffer-chemistry'?'pH = '+fix(4.76+Math.log10(n)):'μ − μ° = '+fix(2.478*Math.log(n))+' kJ/mol');break}
  case 'solubility-product':case 'colligative-properties':{
   tank(-2.4,4.8,blue,-1.2,2.35);for(let i=0;i<5;i++)for(let j=0;j<4;j++){ball([-1.5+i*.66,-.75+j*.44,-.85],.18,(i+j)%2?ice:pink);if(slug==='colligative-properties'&&(i+j)%4===0)ball([-1.5+i*.66,-.75+j*.44,-.48],.16,gold)}particles(n+4,-2.1,4.2,-.65,1.3,-.33,1.4,i=>i%2?mint:gold,p*.5);say(slug==='solubility-product'?'s = '+fix(sqrt(n))+' mmol/L':'ΔT_f = '+fix(.186*n)+' K');break}
  case 'galvanic-cells':case 'nernst-equation':{
   tank(-2.3,2,ice);tank(.3,2,pink);for(const x of [-1.4,1.4])box(x-.16,-.38,-.73,.32,.76,2.15,x<0?peach:gold,.95);const a=[-1.4,0,1.42],b=[-1.4,0,1.9],c=[1.4,0,1.9],d=[1.4,0,1.42];line([a,b,c,d],white,4);ball(lerp(b,c,p),.13,mint);curve(t=>[-1.1+2.2*t,.5,1.15+.48*sin(PI*t)],lilac,7);particles(n+6,-2.1,1.6,-.6,1.2,-.95,1.3,ice,p*.4);particles(13,.5,1.6,-.6,1.2,-.95,1.3,pink,p*.4);say('E = '+fix(slug==='galvanic-cells'?.34+.1*n:1-.02958*Math.log10(n))+' V');break}
  case 'alkene-ez':{
   for(const [x,e] of [[-1.35,1],[1.35,-1]]){const vs=[[-.5,0,0],[.5,0,0],[-.9,.65,0],[-.9,-.65,0],[.9,.65*e,0],[.9,-.65*e,0]];molecule(vs,[lilac,lilac,gold,ice,gold,ice],[[0,1],[0,2],[0,3],[1,4],[1,5]],[x,0,0],.17);edge([x-.5,.08,.11],[x+.5,.08,.11],white,3);note([x,0,1],e===1?'Z':'E');ball([x,0,.6+.2*q],.07,pink)}say('Maximum configurations = '+2**n);break}
  case 'newman-projections':{
   const a=n*PI/18;const vs=[[-.6,0,0],[.6,0,0]];ball(vs[0],.24,lilac);ball(vs[1],.24,lilac);rod(...vs,white);for(let i=0;i<3;i++){const t=T*i/3;const A=[-1.1,cos(t),sin(t)],B=[1.1,cos(t+a),sin(t+a)];rod(vs[0],A);rod(vs[1],B);ball(A,.21,i===0?gold:ice);ball(B,.21,i===0?pink:mint)}arcLoop(O,1.3,grid,0);ball([0,1.3*cos(phase),1.3*sin(phase)],.09,gold);say('V = '+fix(6*(1+cos(n*PI/6)))+' kJ/mol');break}
  case 'cyclohexane-chair':{
   const z=cos(phase),vs=range(6,i=>rim(1.1,T*i/6,(i%2?1:-1)*.43*z));molecule(vs,range(6,()=>lilac),range(6,i=>[i,(i+1)%6]));for(let i=0;i<6;i++){const v=vs[i],a=vec(v,[0,0,(i%2?1:-1)*.85*z]),b=vec(v,mul(rim(.72,T*i/6),1));rod(v,a,white);rod(v,b,white);ball(a,.14,i===0?gold:ice);ball(b,.14,mint)}say('K_eq/ax = '+fix(exp(n/2.478)));break}
  case 'organic-acid-base':case 'resonance-delocalization':{
   const a=[0,0,0],b=[1,.65,0],c=[1,-.65,0],d=[-1,0,0];molecule([a,b,c,d],[lilac,pink,pink,ice],[[0,1],[0,2],[0,3]]);for(const v of [b,c]){edge([.06,0,.16],vec(v,[0,0,.16]),mint,2,.65);sphereAt(v,.33,ice,.17)}if(slug==='organic-acid-base'){const h=lerp(vec(b,[.7,.35,0]),[2.3,1.2,.5],p);ball(h,.16,gold);edge(b,h,white,2,1-p*.8)}else ball([1,.65*cos(phase),.25],.11,gold);say(slug==='organic-acid-base'?'pKₐ = '+n:'Σ bond orders = '+3*n);break}
  case 'aromaticity':{
   const m=6;const vs=range(m,i=>rim(1.22,T*i/m));molecule(vs,range(m,()=>lilac),range(m,i=>[i,(i+1)%m]));for(let i=0;i<m;i++){for(const z of [-.58,.58])sphereAt(rim(1.22,T*i/m,z),.42,z>0?mint:pink,.33)}circle(1.22,.58,gold,2);ball(rim(1.22,phase,.58),.11,gold);say('Hückel sequence: '+(4*n+2)+' π electrons');break}
  case 'substitution-stereochemistry':{
   const z=.6*cos(phase/2),vs=[[0,0,0],...range(3,i=>rim(.8,T*i/3,z)),[0,0,1.35-1.15*p],[0,0,-.2-1.45*p]];molecule(vs,[lilac,ice,gold,pink,mint,peach],[[0,1],[0,2],[0,3]],O,.2);edge(O,vs[4],mint,4,.15+.85*p);edge(O,vs[5],peach,4,1-.85*p);say('Scaled rate = '+n);break}
  case 'diels-alder-orbitals':{
   const r=1.22,vs=range(6,i=>vec(rim(r,T*i/6+PI/6),[0,i<2?1.25*(1-q):0,0]));molecule(vs,range(6,i=>i<2?gold:lilac),[[0,1],[2,3],[3,4],[4,5]]);for(const [a,b] of [[1,2],[5,0]])edge(vs[a],vs[b],mint,5,.15+.8*q);for(let i=0;i<6;i++)sphereAt(vec(vs[i],[0,0,.4]),.29,i%2?pink:ice,.35);say('New σ bonds across events = '+2*n);break}
  case 'coordination-geometry':case 'chelation':case 'molecular-symmetry':case 'organometallic-electron-count':{
   if(slug==='molecular-symmetry'){const m=n+2,a=phase/m,vs=[O,...range(m,i=>rim(1.45,T*i/m+a))];molecule(vs,[gold,...range(m,()=>mint)],central(vs),O,.15);circle(1.65,0,grid);say('θ_min = '+fix(360/m)+'°')}
   else if(slug==='organometallic-electron-count'){ball(O,.36,gold);sphereAt(O,1.35,ice,.15);for(let i=0;i<n;i++){const a=T*i/n+phase*.25;ball(rim(1.25,a-.055,.28*sin(i)),.11,mint);ball(rim(1.25,a+.055,.28*sin(i)),.11,mint)}say('VE = '+(6+2*n))}
   else{molecule(octa,[gold,ice,ice,mint,mint,pink,pink],central(octa));if(slug==='chelation')for(const [a,b,c] of [[1,3,ice],[2,5,mint],[4,6,pink]])curve(t=>{let v=lerp(octa[a],octa[b],t);return mul(v,1+.7*sin(PI*t))},c,6);ball([0,0,.1+.1*q],.1,white);say('Total donor contacts = '+6*n)}break}
  case 'integrated-rate-laws':{
   tank(-2.3,4.6,ice);const k=Math.round(60*exp(-.2*n));particles(60,-2,4,-.55,1.1,-.92,1.6,i=>i<k?mint:pink,p*.5);say('[A] = '+fix(exp(-.2*n))+' M');break}
  case 'arrhenius-kinetics':{
   graphAxes();const h=.5+n*.12;const f=t=>-1+ h*exp(-(((t-.5)*4)**2));plot(f,pink);ball([-2.5+5*p,0,f(p)+.16],.13,gold);level(-1+h,ice);say('k/A = '+fix(exp(-n/2)));break}
  case 'clausius-clapeyron':case 'raoult-law':{
   tank(-2.3,4.6,ice,-1.15,2.6);particles(32,-2,4,-.65,1.3,-.95,.8,i=>slug==='raoult-law'&&i>32*n/12?pink:mint,p*.5);particles(slug==='raoult-law'?2*n:n+4,-2,4,-.65,1.3,.3,1.0,gold,p*.6);say(slug==='raoult-law'?'P_A = '+10*n+' kPa':'ln(P₂/P₁) = '+fix(.4*n));break}
  case 'molecular-vibrations':case 'infrared-active-modes':{
   const x=.9+.24*sin(phase*sqrt(n)/2);if(slug==='molecular-vibrations'){ball([-x,0,0],.37,pink);ball([x,0,0],.31,ice);spring([-x,0,0],[x,0,0],8,gold);say('ω = '+fix(sqrt(n))+' rad/s')}
   else {const a=.85+.25*sin(phase),vs=[O,[x*cos(a),x*sin(a),0],[x*cos(a),-x*sin(a),0]];molecule(vs,[pink,ice,ice],central(vs),O,.27);arrow(O,[1.4*cos(a),0,.2],gold);say('Normal modes = '+3*n)}break}
  case 'standard-additions':{
   graphAxes();const f=t=>-1+2.8*t;plot(f,mint);for(let i=0;i<5;i++)marker(-1.2+i*.76,f((1.3+i*.76)/5),ice);const x=-1.2+n*.30;marker(x,f((x+2.5)/5),gold);ball([-2.5+5*p,0,f(p)],.09,pink);say('Signal = '+2*(3+n));break}
  case 'internal-standards':case 'chromatographic-resolution':case 'nmr-spin-coupling':case 'mass-isotope-patterns':{
   graphAxes();if(slug==='internal-standards'){plot(t=>-1.2+1.7*exp(-(((t-.27)*14)**2))+.14*n*exp(-(((t-.72)*14)**2)),mint);marker(1.1,-1.2+.14*n,gold);say('Response ratio = '+fix(n/2))}
   else if(slug==='chromatographic-resolution'){const d=.035*n;plot(t=>-1.2+2.2*exp(-(((t-(.5-d))*12)**2)),ice);plot(t=>-1.2+2.2*exp(-(((t-(.5+d))*12)**2)),pink);arrow([-5*d,0,1.2],[5*d,0,1.2],gold,2);say('R_s = '+fix(n/2))}
   else {const m=n;const probs=range(m+1,k=>{let c=1;for(let j=1;j<=k;j++)c=c*(m-j+1)/j;return c*(slug==='nmr-spin-coupling'?1:.01**k*.99**(m-k))});bars(probs,Math.floor(p*(m+1))%(m+1),i=>i%2?pink:mint,.48);say(slug==='nmr-spin-coupling'?'Lines = '+(n+1):'P(0 heavy) = '+fix(.99**n))}ball([mix(-2.5,2.5,p),.6,-.95],.09,gold);break}
  case 'partition-extraction':{
   tank(-1.15,2.3,ice,-1.25,2.7);box(-1.12,-.79,-1.23,2.24,1.58,1.17,blue,.32);box(-1.12,-.79,-.06,2.24,1.58,1.18,mint,.28);const k=Math.round(40*n/(1+n));particles(k,-.98,1.96,-.66,1.32,.08,.86,gold,p*.5);particles(40-k,-.98,1.96,-.66,1.32,-1.12,.9,gold,p*.5);say('Extracted fraction = '+fix(n/(1+n)));break}
  case 'bragg-diffraction':{
   const d=.25+n*.075;for(let k=0;k<3;k++)for(let i=0;i<5;i++)for(let j=0;j<3;j++)ball([-1.7+i*.85,-.8+j*.8,-d+k*d],.105,i%2?ice:mint);for(let k=0;k<2;k++){const v=[-.4+k*.45,0,-d+k*d];line([vec(v,[-1.8,0,1.04]),v,vec(v,[1.8,0,1.04])],k?gold:pink,3);ball(p<.5?lerp(vec(v,[-1.8,0,1.04]),v,p*2):lerp(v,vec(v,[1.8,0,1.04]),p*2-1),.085,white)}say('λ = '+n+' Å');break}
  case 'measurement-uncertainty':{
   const a=n/12,b=2/12,c=sqrt(n*n+4)/12;for(const [j,v,col] of [[0,a,ice],[1,b,pink],[2,c,gold]]){const z=-.8+j*1.05;edge([-1.8*v,0,z],[1.8*v,0,z],col,5);for(const s of [-1,1])edge([s*1.8*v,0,z-.12],[s*1.8*v,0,z+.12],col,3);ball([0,0,z],.12,col)}ball([1.8*c*cos(phase),0,1.3],.09,mint);say('σ_sum = '+fix(sqrt(n*n+4)));break}
  case 'michaelis-menten':case 'enzyme-inhibition':case 'cooperative-binding':{
   const occ=slug==='michaelis-menten'?n/(2+n):slug==='enzyme-inhibition'?1/(n+2):n*n/(16+n*n);
   const m=slug==='cooperative-binding'?4:1;for(let j=0;j<m;j++){const v=m===1?[-.5,0,0]:rim(.95,T*j/m);for(let i=0;i<10;i++){const a=T*i/10;ball(vec(v,rim(.48,a,.2*sin(i))),.31,i%2?blue:lilac)}if(j/m<occ)ball(vec(v,[0,0,.45]),.22,gold)}particles(n+2,-2.2,4.4,-.9,1.8,-.75,1.7,slug==='enzyme-inhibition'?pink:mint,p*.55);say(slug==='cooperative-binding'?'Y = '+fix(occ):'v = '+fix(10*occ));break}
  case 'protein-folding':{
   mesh((s,t)=>rim(.35+1.65*t,T*s,-1.2+2.4*t*t),28,12,()=>lilac,.13);const vs=range(22,i=>{const f=i/21,r=mix(1.7,.52,q),a=i*(1.65+n*.03);return rim(r*(.7+.3*sin(i)),a,mix(1.4,-.65,q)+.45*sin(i*.7)+.2*f)});molecule(vs,range(22,i=>colors[i%8]),range(21,i=>[i,i+1]),O,.13);say('K_fold = '+fix(exp(n/3)));break}
  case 'amino-acid-isoelectric-point':{
   const vs=[O,[-1.2,0,0],[1.15,0,0],[1.75,.65,0],[1.75,-.65,0],[0,0,1.1]];molecule(vs,[lilac,ice,lilac,pink,pink,mint],[[0,1],[0,2],[2,3],[2,4],[0,5]]);const a=[-1.55,.4,.7],b=[1.9,-.55,.7];ball(a,.16,p<.66?gold:grid);ball(b,.16,p<.33?gold:grid);note(a,p<.66?'+':'0');note(b,p<.33?'0':'−');say('pI = '+fix(5+n/8));break}
