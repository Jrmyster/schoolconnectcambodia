// Artwork and machine movements share the coordinates of the original panorama.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const cog=(x,y,r,teeth,period,tilt=1)=>`
<g transform="translate(${x} ${y}) scale(${r/100*tilt} ${r/100})">
 <circle r="91" fill="#2c190f" opacity=".84"/>
 <g class="wheel" style="--period:${Math.abs(period)}s;animation-direction:${period<0?'reverse':'normal'}">
  <g fill="url(#bronze)" stroke="#5b2a12" stroke-width="2">
   ${repeat(teeth,i=>`<path d="M-7 -83L-5 -99H5L7 -83Z" transform="rotate(${i*360/teeth})"/>`)}
   ${repeat(8,i=>`<path d="M-9 -17L-5 -70L-11 -81H11L5 -70L9 -17Z" transform="rotate(${i*45})"/>`)}
   <circle r="79" fill="none" stroke="url(#bronze)" stroke-width="17"/>
   <circle r="87" fill="none" stroke="#ffe585" stroke-width="1.6"/>
   <circle r="70" fill="none" stroke="#f8bb59"/>
   ${repeat(8,i=>`<circle cx="0" cy="-79" r="3.1" transform="rotate(${i*45+22.5})" fill="#5a2815" stroke="#ffe4a6" stroke-width="1"/>`)}
   <circle r="29"/><circle r="21" fill="#532c15" stroke="#ffce67"/><circle r="15"/>
   <path d="M-7 -3L0 -8L7 -3V4L0 8L-7 4Z" fill="#102e34"/>
  </g>
 </g>
</g>`
// Constellations and copper filaments. All animation is controlled by CSS.
const dots=[[632,74],[679,96],[733,72],[783,86],[850,45],[909,69],[922,135],[973,114],[1010,142]]
const pipe=(d,delay)=>`<g fill="none" stroke-linecap="round">
 <path d="${d}" stroke="#18ecec" opacity=".6" stroke-width="5"/>
 <path class="surge" pathLength="100" d="${d}" stroke="#e0ffff" stroke-width="3.4" style="animation-delay:${delay}s"/>
</g>`
export function scene(root){
 return `<div class="sky" aria-hidden="true">
 <div class="horizon"><picture>
 <source media="(max-width:740px)" srcset="${root}-garden-sm-v1.webp">
 <img alt="" width="1672" height="941" fetchpriority="high" src="${root}-garden-v1.webp"></picture>
 <svg class="mechanism" viewBox="0 0 1672 941" xmlns="http://www.w3.org/2000/svg" focusable="false">
 <defs>
 <linearGradient id="bronze" x2=".8" y2="1"><stop stop-color="#fff6ae"/><stop offset=".23" stop-color="#ffa643"/><stop offset=".48" stop-color="#a7561d"/><stop offset=".74" stop-color="#ffda7e"/><stop offset="1" stop-color="#a4450e"/></linearGradient>
 <radialGradient id="light"><stop stop-color="#fff" /><stop offset=".12" stop-color="#fffead"/><stop offset=".44" stop-color="#ffac2a" stop-opacity=".47"/><stop offset="1" stop-color="#ff8827" stop-opacity="0"/></radialGradient>
 <radialGradient id="cyan"><stop stop-color="#fff"/><stop offset=".22" stop-color="#bbffff"/><stop offset="1" stop-color="#0cf9fd" stop-opacity="0"/></radialGradient>
 <linearGradient id="silk" x1=".45" x2=".46" y2="1"><stop stop-color="#fff4a1"/><stop offset=".33" stop-color="#ffb14d"/><stop offset=".62" stop-color="#c46527"/><stop offset="1" stop-color="#432140"/></linearGradient>
 </defs>
 <circle cx="1115" cy="219" r="156" fill="url(#light)" class="sun"/>
 <g fill="none" stroke="#83e8ff" stroke-width="1.2" opacity=".68">
 <path d="M632 74L679 96L733 72L783 86L850 45L909 69L922 135L973 114L1010 142M783 86L909 69M850 45L922 135"/>
 ${dots.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?3:5}" fill="white" style="animation-delay:-${i*1.6}s" class="twinkle"/>`).join('')}
 </g>
 <g transform="translate(1000 145) rotate(-6)">
 <g class="drifter" stroke="#482338" stroke-linejoin="round" stroke-width="1.4">
  <path d="M-23 11L-14 26H14L26 10M-10 13V25M7 13V25" fill="none"/>
  <path d="M-42 -6L-58 -18L-42 -16L-27 -4L-33 9L-50 12L-44 3Z" fill="#246075"/>
  <path d="M-48 1C-25 -19 30 -22 45 -3C47 19 -23 18 -48 1Z" fill="url(#silk)"/>
  <path d="M-47 1Q8 -12 45 -3Q7 7 -47 1M-24 -10Q-17 -1 -24 9M-4 -14Q-11 -1 -3 13M22 -14Q11 -1 22 11M35 -10Q26 -1 35 7" fill="none" stroke="#6f3526" stroke-width="1"/>
  <path d="M-47 1Q-20 11 27 8" stroke="#ffdb91" fill="none" stroke-width="1"/>
  <path d="M-55 3L-47 -1L-28 0L-36 4Z" fill="#266576"/>
  <path d="M-23 22H-17L-12 19H9L14 22L22 21L15 28H-12Z" fill="#432635"/>
  <path d="M-10 22H-6M-3 22H1M4 22H8" stroke="#ffe79e" stroke-width="2.8"/>
  <circle cx="14" cy="25" r="5" fill="url(#cyan)" stroke="none" class="twinkle"/>
  <path d="M-23 15V29" stroke-width="2.5" class="propeller"/>
 </g></g>
 ${cog(95,616,133,30,60,.60)}
 ${cog(1538,442,31,14,-22)}
 ${cog(1509,473,16,8,12.57)}
 ${pipe('M67 334L67 263Q67 243 88 243H102Q114 242 114 213V190Q114 175 93 175',-1)}
 ${pipe('M1369 389Q1414 407 1450 448T1533 503',-2)}
 ${pipe('M1481 651V724Q1481 764 1445 764H1275Q1244 764 1244 799',-.2)}
 ${pipe('M191 694V744Q191 781 211 781H248',-3.5)}
 <g transform="translate(1438 187)">
 ${[-21,33].map((angle,i)=>`<g transform="rotate(${angle})"><ellipse rx="${124+i*11}" ry="${36+i*12}" fill="none" stroke="#beffff" stroke-width="1.4" opacity=".8"/>
 <g transform="scale(1 ${(36+i*12)/(124+i*11)})"><g class="electron" style="--period:${i?10:7}s;animation-delay:-${i?3:6}s">
 <circle cx="${124+i*11}" cy="0" r="18" fill="url(#cyan)"/><circle cx="${124+i*11}" r="5" fill="#fff"/>
 </g></g></g>`).join('')}
 </g>
 <g stroke="#d6fffe" opacity=".6" stroke-width="2" fill="none">
 ${repeat(7,i=>`<path class="cascade" style="animation-delay:-${i*.28}s" d="M${1310+i*11} 585q-15 16 -18 40t-26 53"/>`)}
 </g>
 ${repeat(24,i=>`<circle cx="${(i*437+100)%1666}" cy="${130+(i*173)%770}" r="${7+i%5*2}" fill="url(#light)" class="firefly" style="animation-delay:-${i*2.72}s;--flight:${6+i%7}s"/>`)}
 </svg></div>
 <div class="veil"></div></div>`
}
