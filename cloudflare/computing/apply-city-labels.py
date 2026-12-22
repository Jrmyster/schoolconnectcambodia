"""Add English city vocabulary to an exported SCC Worker, keeping the input intact.
Usage: python apply-city-labels.py current.mjs candidate.mjs
"""
import json, re, sys
from pathlib import Path
updates = [
  [
    "campus",
    [
      [
        " (html.dataset.sdSeason==='flowers'?repeat(18,i=>round(i*61%930,145+i*47%130,4,'#ffc0d6')):'')+\n '<g class=\"sdBoat\">'+g(458,366,fill('M-51-9L48-9L28 2H-26Z','#803335')+box(-23,-23,42,14,'#ffdc79')+fill('M-31-21L-13-33H14L27-21Z','#d85b38')+stroke('M-86 5H-16M-60 12H27','#dbfcfb',2))+'</g>'+\n (dark?box(0,111,960,294,'#1e185331')+repeat(48,i=>round(13+i*97%941,135+i*63%157,1.9,'#ffe391')):'')+'</svg>'\n}\n\n",
        " (html.dataset.sdSeason==='flowers'?repeat(18,i=>round(i*61%930,145+i*47%130,4,'#ffc0d6')):'')+\n '<g class=\"sdBoat\">'+g(458,366,fill('M-51-9L48-9L28 2H-26Z','#803335')+box(-23,-23,42,14,'#ffdc79')+fill('M-31-21L-13-33H14L27-21Z','#d85b38')+stroke('M-86 5H-16M-60 12H27','#dbfcfb',2))+'</g>'+\n (dark?box(0,111,960,294,'#1e185331')+repeat(48,i=>round(13+i*97%941,135+i*63%157,1.9,'#ffe391')):'')+\n [['Hill',250,83],['House',410,169],['River',562,334],['Road',794,275]].map(([name,x,y])=>g(x,y,stroke('M0 0V-42','#ffdf83',4)+box(-84,-80,168,42,'#062737',12)+'<text y=\"-49\" fill=\"white\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"bold\">'+name+'</text>')).join('')+'</svg>'\n}\n\n"
      ],
      [
        "}\n\nlet activeTown\nfunction townState(scores){\n",
        "}\n\n// Coordinates are projected by the scene itself. Reserve existing UI and selected pins.\nfunction mapWords(g,w,h,items,used=[],limit=10,mini=false){\n g.save()\n const size=mini?11:w<520?12:14,hh=size+10\n g.font='bold '+size+'px system-ui,sans-serif'\n g.textAlign='center';g.textBaseline='middle'\n const seen=new Set(),placed=[]\n for(const [name,X,Y] of items){\n  if(X<4||X>w-4||Y<5||Y>h-5||seen.has(name)||!name)continue\n  const W=Math.ceil(g.measureText(name).width)+16\n  if(W>w-10)continue\n  const gap=mini?16:26\n  for(const [dx,dy] of [[0,-gap],[0,gap],[W*.55,-gap],[-W*.55,-gap],[W*.55,gap],[-W*.55,gap],[0,-gap*2],[0,gap*2]]){\n   const x=Math.max(W/2+4,Math.min(w-W/2-4,X+dx)),y=Y+dy\n   if(y<hh/2+3||y>h-hh/2-3||Math.abs(X-x)>W*.58)continue\n   if(used.some(r=>Math.abs(x-r.x)<(W+r.W)/2+5&&Math.abs(y-r.y)<(hh+r.ht)/2+4||\n     Math.abs(X-r.x)<r.W/2+2&&Math.abs(Y-r.y)<r.ht/2+2||\n     Math.abs(x-r.X)<W/2+3&&Math.abs(y-r.Y)<hh/2+3))continue\n   const r={x,y,X,Y,W,ht:hh,name}\n   placed.push(r);used.push(r);seen.add(name);break\n  }\n  if(placed.length>=limit)break\n }\n for(const {x,y,X,Y} of placed){\n  g.beginPath();g.moveTo(X,Y);g.lineTo(x,y)\n  g.strokeStyle='#042839';g.lineWidth=3;g.stroke()\n  g.strokeStyle='#ffdb79';g.lineWidth=1.6;g.stroke()\n  g.beginPath();g.arc(X,Y,3,0,Math.PI*2);g.fillStyle='#ffe08b';g.fill()\n  g.strokeStyle='#153b40';g.stroke()\n }\n for(const {x,y,W,name} of placed){\n  g.beginPath();g.roundRect(x-W/2,y-hh/2,W,hh,hh*.39)\n  g.fillStyle='#062737f5';g.fill();g.lineWidth=1;g.strokeStyle='#87efd6';g.stroke()\n  g.fillStyle='white';g.fillText(name,x,y+.5)\n }\n g.restore()\n return placed.map(p=>p.name)\n}\nfunction townWords(state,base){\n const items=[['Bridge',-7.5,.54,-.12],['Pagoda',-6,2.83,-3.35],['High-rise',-3.52,4.26,-7.86],\n  ['House',14.2,.94,-8],['River',.4,-.29,.73],['Road',10,.1,6.55],\n  ['Intersection',1.5,.12,-5.35],['Palm tree',-1.5,.65, .62+.84*Math.sin(-1.5*.32)+1.94],\n  ['Riverbank',5,0,.62+.84*Math.sin(1.6)-1.62],['High-rise',11.48,2.81,4.29],\n  ['House',-14.2,.94,4.8],['House',14.2,.94,8.05],['Road',-11,.1,-5.35],\n  ['Intersection',-7.5,.12,6.55],['River',-11,-.31,.62+.84*Math.sin(-3.52)]]\n const projects=['Solar school','Classroom','Irrigation canal','Water tanks','Bus shelter','Market','Digital library','Satellite dish','Heritage centre','Story centre','Compost centre','Repair workshop']\n const choices=[['School','Solar farm'],['Pond','Canals'],['Bus station','Shuttle stop'],['Learning centre','Library'],['Art studio','Archives'],['Repair shop','Sorting centre']]\n const built=[]\n townSites.forEach(([x,z],i)=>{\n  if(i<12){\n   const n=base?0:state.goals[i]\n   if(n)built.push([n===3?projects[i]:n===1?'Foundation':'Construction site',x,[0,.3,1.25,1.38][n],z])\n   else if(i===2||i===3)items.splice(4,0,['Rice field',x,.18,z])\n   else items.push(['House',x+([0,1,8,9].includes(i)?0:.52),.8,z+([0,1,8,9].includes(i)?0:.34)])\n  }else if(!base&&i<28&&state.scores[i-12])built.push([parcels[i-12][0],x,i===12?.53:1.2,z])\n  else if(!base&&i>=28&&state.policy[i-28]>=0)built.push([choices[i-28][state.policy[i-28]],x,.76,z])\n })\n return [...built.slice(0,3),...items.slice(0,8),...built.slice(3),...items.slice(8)]\n}\nfunction wordLayer(canvas,mini=false){\n const layer=document.createElement('canvas')\n layer.setAttribute('aria-hidden','true')\n layer.style.cssText='pointer-events:none!important;position:absolute;inset:0;width:100%;height:100%;background:transparent'\n canvas.after(layer)\n const g=layer.getContext('2d')\n let last=''\n return (camera,w,h,words,reserved=[],enabled=true)=>{\n  const key=JSON.stringify([w,h,camera.rot,camera.scale,camera.center,words,reserved,enabled])\n  if(last===key)return\n  last=key\n  const d=Math.min(2,devicePixelRatio||1)\n  if(layer.width!==Math.round(w*d)||layer.height!==Math.round(h*d)){layer.width=Math.round(w*d);layer.height=Math.round(h*d)}\n  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)\n  const names=enabled?mapWords(g,w,h,words.map(([name,x,y,z])=>[name,...camera.project(x,y,z,w,h)]),reserved,mini?(w<380?3:5):w<500?7:w<840?11:18,mini):[]\n  layer.dataset.words=names.join(', ')\n  if(!mini)canvas.setAttribute('aria-description',names.join(', '))\n }\n}\n\nlet activeTown\nfunction townState(scores){\n"
      ],
      [
        "  ['ctLeft',t('Rotate left','បង្វិលឆ្វេង'),'↶'],['ctRight',t('Rotate right','បង្វិលស្ដាំ'),'↷'],\n  ['ctLess',t('Zoom out','បង្រួម'),'−'],['ctMore',t('Zoom in','ពង្រីក'),'+'],\n  ['ctHome',t('Whole city','ទីក្រុងទាំងមូល')],['ctPause',t('Pause','ផ្អាក')],['ctNight',t('Night','យប់')]\n ]\n let state=townState(scores),base=false,mode=0,choice=read('future.work.1.project',0)\n",
        "  ['ctLeft',t('Rotate left','បង្វិលឆ្វេង'),'↶'],['ctRight',t('Rotate right','បង្វិលស្ដាំ'),'↷'],\n  ['ctLess',t('Zoom out','បង្រួម'),'−'],['ctMore',t('Zoom in','ពង្រីក'),'+'],\n  ['ctWords',t('English labels','ស្លាកភាសាអង់គ្លេស')],['ctHome',t('Whole city','ទីក្រុងទាំងមូល')],['ctPause',t('Pause','ផ្អាក')],['ctNight',t('Night','យប់')]\n ]\n let state=townState(scores),base=false,mode=0,choice=read('future.work.1.project',0)\n"
      ],
      [
        " <div id=\"ctMessage\" role=\"status\"></div></div></div>`\n const view=$('ctView'),stage=$('ctStage'),pin=$('ctPin')\n function updateStats(){\n  $('ctStats').textContent=state.goals.filter(x=>x===3).length+' / 12 '+groupNames[0]+'   ·   '+state.policy.filter(n=>n!==-1).length+' / 6 '+groupNames[1]+'   ·   '+state.scores.filter(Boolean).length+' / 16 '+groupNames[2]\n",
        " <div id=\"ctMessage\" role=\"status\"></div></div></div>`\n const view=$('ctView'),stage=$('ctStage'),pin=$('ctPin')\n const showWords=wordLayer(view)\n let english=true,wordSites=[]\n $('ctWords').setAttribute('aria-pressed','true')\n $('ctWords').onclick=()=>{english=!english;$('ctWords').setAttribute('aria-pressed',String(english));wake()}\n function updateStats(){\n  $('ctStats').textContent=state.goals.filter(x=>x===3).length+' / 12 '+groupNames[0]+'   ·   '+state.policy.filter(n=>n!==-1).length+' / 6 '+groupNames[1]+'   ·   '+state.scores.filter(Boolean).length+' / 16 '+groupNames[2]\n"
      ],
      [
        "  }\n  $('ctDetails').innerHTML=content\n  q('span',pin).textContent=title\n  $('ctFocus').onclick=()=>{if(base)changeComparison(false);focusSite()}\n  if(mode===2){\n",
        "  }\n  $('ctDetails').innerHTML=content\n  const pending=mode===0&&!state.goals[selected]||mode===2&&!state.scores[selected-12]\n  q('span',pin).textContent=(pending?t('Site: ','ទីតាំង៖ '):'')+title\n  $('ctFocus').onclick=()=>{if(base)changeComparison(false);focusSite()}\n  if(mode===2){\n"
      ],
      [
        "  }\n  if(dirtyMesh){\n   renderer.set(townModel(base?{scores:Array(16).fill(0),goals:Array(12).fill(0),policy:Array(6).fill(-1)}:state,lite||renderer.paper))\n   dirtyMesh=false\n",
        "  }\n  if(dirtyMesh){\n   wordSites=townWords(state,base)\n   renderer.set(townModel(base?{scores:Array(16).fill(0),goals:Array(12).fill(0),policy:Array(6).fill(-1)}:state,lite||renderer.paper))\n   dirtyMesh=false\n"
      ],
      [
        "  pin.style.left=Math.max(65,Math.min(W-65,a))+'px'\n  pin.style.top=Math.max(93,b)+'px'\n }\n function run(now){\n",
        "  pin.style.left=Math.max(65,Math.min(W-65,a))+'px'\n  pin.style.top=Math.max(93,b)+'px'\n  const reserved=[{x:W/2,y:29,W:Math.max(185,stage.querySelector(\".ctCompare\").offsetWidth),ht:56},{x:W/2,y:H-18,W:205,ht:36}]\n  if(!pin.hidden)reserved.push({x:parseFloat(pin.style.left),y:parseFloat(pin.style.top)-pin.offsetHeight/2,W:pin.offsetWidth,ht:pin.offsetHeight})\n  showWords(projection,W,H,wordSites,reserved,english)\n }\n function run(now){\n"
      ],
      [
        " <p>${next<0?t('All landmarks built. Earn lights and trees.','បានសង់គ្រប់សំណង់។ បន្តដាំដើមឈើ និងបន្ថែមភ្លើង។'):how+' → '+project}</p>\n <strong>${t('Visit my city','មើលទីក្រុងខ្ញុំ')} →</strong></div></a>`\n const canvas=q('canvas',el),fig=canvas.parentElement\n let run=false,tick=0,frame=0,renderer,dead=false,clock=0\n function stop(){cancelAnimationFrame(frame);frame=0}\n",
        " <p>${next<0?t('All landmarks built. Earn lights and trees.','បានសង់គ្រប់សំណង់។ បន្តដាំដើមឈើ និងបន្ថែមភ្លើង។'):how+' → '+project}</p>\n <strong>${t('Visit my city','មើលទីក្រុងខ្ញុំ')} →</strong></div></a>`\n const canvas=q('canvas',el),fig=canvas.parentElement,previewWords=wordLayer(canvas,true),sites=townWords(state,false)\n let run=false,tick=0,frame=0,renderer,dead=false,clock=0\n function stop(){cancelAnimationFrame(frame);frame=0}\n"
      ],
      [
        "   const a=-.21+.062*Math.sin(clock*.23),C=Math.cos(a),S=Math.sin(a),T=.6,U=.8\n   const scale=Math.min(w/35,h/18)*.96,sx=2*scale/w,sy=2*scale/h\n   renderer.draw({rot:[C,S,T,U],scale:[sx,sy],center:[0,1.25,0],project(x,y,z,W,H){\n    y-=1.25;const b=x*S+z*C\n    return [(1+sx*(x*C-z*S))*W/2,(1-sy*(y*U-b*T))*H/2,y*T+b*U]\n   }},clock,dark,()=>1)\n   fig.classList.add('cpDrawn')\n   if(!quiet)frame=requestAnimationFrame(draw)\n",
        "   const a=-.21+.062*Math.sin(clock*.23),C=Math.cos(a),S=Math.sin(a),T=.6,U=.8\n   const scale=Math.min(w/35,h/18)*.96,sx=2*scale/w,sy=2*scale/h\n   const camera={rot:[C,S,T,U],scale:[sx,sy],center:[0,1.25,0],project(x,y,z,W,H){\n    y-=1.25;const b=x*S+z*C\n    return [(1+sx*(x*C-z*S))*W/2,(1-sy*(y*U-b*T))*H/2,y*T+b*U]\n   }}\n   renderer.draw(camera,clock,dark,()=>1)\n   previewWords(camera,w,h,sites)\n   fig.classList.add('cpDrawn')\n   if(!quiet)frame=requestAnimationFrame(draw)\n"
      ],
      [
        " horizon(sky)\n}\nfunction sync(){\n queued=false\n",
        " horizon(sky)\n}\n// In the simplified planning diagrams the same blocks represent different sites.\n// Describe their shapes without implying a specific facility.\nfunction cityKey(route){\n const words={\n  '#arcade/2':'School block · Each layer is one floor.',\n  '#learn/society/urban-planning':'Town centre · Buildings around the centre · Routes between sites',\n  '#learn/society/human-rights':'Town centre · Neighbourhood buildings · Access routes',\n  '#learn/future/smart-cities':'Town centre · City blocks · Connecting roads',\n  '#learn/future/circular-cities':'Central hub · Outer ring of buildings · Radial routes',\n  '#learn/future/the-venus-project':'Shared services in the centre · Residential ring · Transit links'\n }[route]\n const target=words&&q(route==='#arcade/2'?'.cxViewport':'.mxStage .cxViewport')\n const old=q('#sccCityKey')\n if(old&&old.previousElementSibling!==target)old.remove()\n if(!target)return\n const key=old||document.createElement('div')\n key.id='sccCityKey';key.lang='en'\n key.style.cssText='padding:9px 14px;color:#bdf9e8;border:1px solid #477c80;border-radius:12px;background:#082837;font:600 14px/1.6 system-ui;text-align:center;pointer-events:none'\n if(key.textContent!==words)key.textContent=words\n if(key.previousElementSibling!==target)target.after(key)\n}\n\nfunction sync(){\n queued=false\n"
      ],
      [
        " const {period:p,month,day}=timeInCambodia()\n const route=location.pathname.startsWith('/scc-study/computing')&&!location.pathname.includes('preview')?'@'+location.hash.slice(1):location.pathname!=='/'&&!location.pathname.startsWith('/scc-study')?location.pathname:location.hash||'#home'\n const language=html.lang==='km'||q('main .language')?.textContent.trim().startsWith('ខ្មែរ')\n const saves=prefLite(),still=preference('still'),hidden=preference('hideRasmey')\n",
        " const {period:p,month,day}=timeInCambodia()\n const route=location.pathname.startsWith('/scc-study/computing')&&!location.pathname.includes('preview')?'@'+location.hash.slice(1):location.pathname!=='/'&&!location.pathname.startsWith('/scc-study')?location.pathname:location.hash||'#home'\n cityKey(route)\n const language=html.lang==='km'||q('main .language')?.textContent.trim().startsWith('ខ្មែរ')\n const saves=prefLite(),still=preference('still'),hidden=preference('hideRasmey')\n"
      ]
    ]
  ],
  [
    "moneyData",
    [
      [
        "// Ten distinct plots preserve the Automation City industry order and picking.\nlet districtCache=null\nfunction districtMap(s){\n const m=atlasMesh(false),{prism:B,cone:C,flat:F,beam:L}=m\n",
        "// Ten distinct plots preserve the Automation City industry order and picking.\nlet districtCache=null\n// Coordinates are projected by the scene itself. Reserve existing UI and selected pins.\nfunction mapWords(g,w,h,items,used=[],limit=10,mini=false){\n g.save()\n const size=mini?11:w<520?12:14,hh=size+10\n g.font='bold '+size+'px system-ui,sans-serif'\n g.textAlign='center';g.textBaseline='middle'\n const seen=new Set(),placed=[]\n for(const [name,X,Y] of items){\n  if(X<4||X>w-4||Y<5||Y>h-5||seen.has(name)||!name)continue\n  const W=Math.ceil(g.measureText(name).width)+16\n  if(W>w-10)continue\n  const gap=mini?16:26\n  for(const [dx,dy] of [[0,-gap],[0,gap],[W*.55,-gap],[-W*.55,-gap],[W*.55,gap],[-W*.55,gap],[0,-gap*2],[0,gap*2]]){\n   const x=Math.max(W/2+4,Math.min(w-W/2-4,X+dx)),y=Y+dy\n   if(y<hh/2+3||y>h-hh/2-3||Math.abs(X-x)>W*.58)continue\n   if(used.some(r=>Math.abs(x-r.x)<(W+r.W)/2+5&&Math.abs(y-r.y)<(hh+r.ht)/2+4||\n     Math.abs(X-r.x)<r.W/2+2&&Math.abs(Y-r.y)<r.ht/2+2||\n     Math.abs(x-r.X)<W/2+3&&Math.abs(y-r.Y)<hh/2+3))continue\n   const r={x,y,X,Y,W,ht:hh,name}\n   placed.push(r);used.push(r);seen.add(name);break\n  }\n  if(placed.length>=limit)break\n }\n for(const {x,y,X,Y} of placed){\n  g.beginPath();g.moveTo(X,Y);g.lineTo(x,y)\n  g.strokeStyle='#042839';g.lineWidth=3;g.stroke()\n  g.strokeStyle='#ffdb79';g.lineWidth=1.6;g.stroke()\n  g.beginPath();g.arc(X,Y,3,0,Math.PI*2);g.fillStyle='#ffe08b';g.fill()\n  g.strokeStyle='#153b40';g.stroke()\n }\n for(const {x,y,W,name} of placed){\n  g.beginPath();g.roundRect(x-W/2,y-hh/2,W,hh,hh*.39)\n  g.fillStyle='#062737f5';g.fill();g.lineWidth=1;g.strokeStyle='#87efd6';g.stroke()\n  g.fillStyle='white';g.fillText(name,x,y+.5)\n }\n g.restore()\n return placed.map(p=>p.name)\n}\n\nlet englishPins=true\nfunction districtMap(s){\n const m=atlasMesh(false),{prism:B,cone:C,flat:F,beam:L}=m\n"
      ],
      [
        " A.img.render(dyn.data())\n g.drawImage(A.img.tmp,0,0,w,h)\n for(let i=0;i<10;i++){\n  let x=(i%5-2)*2.8,z=i<5?-1.986:1.986\n",
        " A.img.render(dyn.data())\n g.drawImage(A.img.tmp,0,0,w,h)\n const occupied=[]\n for(let i=0;i<10;i++){\n  let x=(i%5-2)*2.8,z=i<5?-1.986:1.986\n"
      ],
      [
        "  g.beginPath();g.roundRect(b-d/2,v-14,d,28,8);g.fillStyle='#ffe192';g.fill()\n  g.fillStyle='#162d38';g.fillText(name,b,v+.5,d-9)\n }\n}\n\n",
        "  g.beginPath();g.roundRect(b-d/2,v-14,d,28,8);g.fillStyle='#ffe192';g.fill()\n  g.fillStyle='#162d38';g.fillText(name,b,v+.5,d-9)\n  occupied.push({x:b,y:v,W:d,ht:28,X,Y})\n }\n const words=['Rice field','Garment factory','Construction site','Transport hub','School','Health centre','Market','Power plant','Recycling centre','Water tanks']\n mapWords(g,w,h,[4,0,5,9,6,1,3,8,2,7].filter(i=>i!==s.focus||km).map(i=>[words[i],...project((i%5-2)*2.8,i===0?.62:1.25,i<5?-1.986:1.986)]),occupied,w<510?4:8)\n}\n\n"
      ],
      [
        " const [wealth,jobs,income,tech]=s.econ,local=s.local[place],future=s.builds.length\n const capital=place===0,rice=place===1,ancient=place===2,lake=place===3,port=place===4,river=place===5\n const marks=[],turbines=[],lamps=[]\n const dry=.47,riverWidth=[7.3,4.2,3.9,11.8,40,9.5][place],back=4.6+riverWidth\n let state=18277+place*999\n",
        " const [wealth,jobs,income,tech]=s.econ,local=s.local[place],future=s.builds.length\n const capital=place===0,rice=place===1,ancient=place===2,lake=place===3,port=place===4,river=place===5\n const marks=[],turbines=[],lamps=[],vocab=[]\n const word=(name,x,y,z)=>vocab.push([name,x,y,z])\n word(port?'Sea':lake?'Lake':'River',1,0,6.6)\n word('Intersection',4,.56,-2)\n word('Road',-10,.56,3)\n word('Crosswalk',-1.4,.57,-2)\n word(capital||rice||ancient?'Bridge':'Pier',ancient?10:capital||rice?-8:6.8,capital||rice||ancient?1.55:.5,capital||rice||ancient?5.205+[7.3,4.2,3.9][place]/2:5.4)\n const dry=.47,riverWidth=[7.3,4.2,3.9,11.8,40,9.5][place],back=4.6+riverWidth\n let state=18277+place*999\n"
      ],
      [
        " }\n function pagoda(x,z,y,r){\n  terrace(x,z,y,4.3*r,3.21*r);y+=.46\n  B(x,y,z,r*2.79,r*1.16,r*1.85,tile)\n",
        " }\n function pagoda(x,z,y,r){\n  word('Pagoda',x,y+2,z);\n  terrace(x,z,y,4.3*r,3.21*r);y+=.46\n  B(x,y,z,r*2.79,r*1.16,r*1.85,tile)\n"
      ],
      [
        " }\n function stone(x,z,y,r){\n  const c=0xcd9760,p=0x7c5946\n  terrace(x,z,y,4.63*r,3.52*r)\n",
        " }\n function stone(x,z,y,r){\n  word('Temple',x,y+2,z);\n  const c=0xcd9760,p=0x7c5946\n  terrace(x,z,y,4.63*r,3.52*r)\n"
      ],
      [
        " }\n function tower(x,z,y,r,h){\n  const c=choice([0x3d99ae,0x60b6bc,0x296089,0x598eb0,0x307e9a,0x55ad9a]),trim=choice([cream,0xb4dbe1,0x819cac])\n  const n=Math.max(3,Math.floor(h/.47))\n",
        " }\n function tower(x,z,y,r,h){\n  word('High-rise',x,y+h*.85,z);\n  const c=choice([0x3d99ae,0x60b6bc,0x296089,0x598eb0,0x307e9a,0x55ad9a]),trim=choice([cream,0xb4dbe1,0x819cac])\n  const n=Math.max(3,Math.floor(h/.47))\n"
      ],
      [
        " const slate=0x445463\n function field(x,z,y,a,b){\n  F(x,y+.02,z,a,b,0x9b9547)\n  for(let i=-1;i<=1;i++)for(let j of [-1,1]){\n",
        " const slate=0x445463\n function field(x,z,y,a,b){\n  word('Field',x,y+0.15,z);\n  F(x,y+.02,z,a,b,0x9b9547)\n  for(let i=-1;i<=1;i++)for(let j of [-1,1]){\n"
      ],
      [
        " }\n function grove(x,z,y,w=4.3,b=3.56){\n  F(x,y+.025,z,w,b,0x71b641)\n  for(let j=0;j<15;j++)tree(x+(rnd()-.5)*w,z+(rnd()-.5)*b,y,.6+rnd()*.97,j%5===0)\n }\n function crane(x,z,y,h){\n  for(let i of [-1,1])L([x+i*.56,y,z],[x+i*.17,y+h,z],.11,gold)\n  B(x,y+h,z+.6,.23,.17,3.3,gold)\n",
        " }\n function grove(x,z,y,w=4.3,b=3.56){\n  word('Grove',x,y+1,z);\n  F(x,y+.025,z,w,b,0x71b641)\n  for(let j=0;j<15;j++)tree(x+(rnd()-.5)*w,z+(rnd()-.5)*b,y,.6+rnd()*.97,j%5===0)\n }\n function crane(x,z,y,h){\n  word('Crane',x,y+2,z);\n  for(let i of [-1,1])L([x+i*.56,y,z],[x+i*.17,y+h,z],.11,gold)\n  B(x,y+h,z+.6,.23,.17,3.3,gold)\n"
      ],
      [
        " }\n function panels(x,z,y){\n  for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){\n   const X=x+j*.78,Z=z+i*.91\n",
        " }\n function panels(x,z,y){\n  word('Solar panels',x,y+0.6,z);\n  for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){\n   const X=x+j*.78,Z=z+i*.91\n"
      ],
      [
        " }\n function homes(x,z,y,stilt=false){\n  for(let i=-1;i<=1;i++)for(let j of [-1,1])house(x+i*1.54,z+j*.95,y,.91+rnd()*.14,stilt)\n  for(let i of [-1,1])tree(x+i*1.23,z,y,1.07,true)\n }\n function depot(x,z,y){\n  for(let i=-1;i<=1;i++){\n   const X=x+i*1.38\n",
        " }\n function homes(x,z,y,stilt=false){\n  word(stilt?'Stilt houses':'Houses',x,y+1,z);\n  for(let i=-1;i<=1;i++)for(let j of [-1,1])house(x+i*1.54,z+j*.95,y,.91+rnd()*.14,stilt)\n  for(let i of [-1,1])tree(x+i*1.23,z,y,1.07,true)\n }\n function depot(x,z,y){\n  word('Warehouse',x,y+1,z);\n  for(let i=-1;i<=1;i++){\n   const X=x+i*1.38\n"
      ],
      [
        " }\n function bazaar(x,z,y){\n  for(let j of [-1,1])for(let i=-2;i<=2;i++){\n   let X=x+i*.88,Z=z+j*.83\n",
        " }\n function bazaar(x,z,y){\n  word('Market',x,y+1,z);\n  for(let j of [-1,1])for(let i=-2;i<=2;i++){\n   let X=x+i*.88,Z=z+j*.83\n"
      ],
      [
        " }\n function depotTanks(x,z,y,c){\n  for(let i of [-1,0,1]){\n   let X=x+i*1.29\n",
        " }\n function depotTanks(x,z,y,c){\n  word('Storage tanks',x,y+1.3,z);\n  for(let i of [-1,0,1]){\n   let X=x+i*1.29\n"
      ],
      [
        "\n function campus(x,z,y,kind){\n  const h=['lab','research','college','office'].includes(kind)?2.35:1.32\n  for(let i=-1;i<=1;i++){\n",
        "\n function campus(x,z,y,kind){\n  word(({school:'School',clinic:'Clinic',hub:'Health centre',research:'Research centre',lab:'Laboratory',office:'Office',college:'College',scope:'Observatory',dish:'Satellite dish'})[kind]||'Campus',x,y+1.45,z)\n  const h=['lab','research','college','office'].includes(kind)?2.35:1.32\n  for(let i=-1;i<=1;i++){\n"
      ],
      [
        "  }\n  if(front&&port&&i<1){\n   for(let k=-2;k<=2;k++)for(let a of [-1,1])B(x+k*.82,y+.02,z+a*.87,.76,.54+.43*rnd(),1.54,choice([clay,glass,teal,cream,gold]));return\n  }\n  if(showConcepts&&innovationBlock(mesh,i,j,x,y,z,place,clip((tech-100)/70,0,1)))return\n  if(capital&&i===-2&&j===-1){grove(x,z,y);bazaar(x,z,y);return}\n  if(capital&&i===1&&j===-1){\n",
        "  }\n  if(front&&port&&i<1){\n   word(\"Container yard\",x,y+.85,z)\n   for(let k=-2;k<=2;k++)for(let a of [-1,1])B(x+k*.82,y+.02,z+a*.87,.76,.54+.43*rnd(),1.54,choice([clay,glass,teal,cream,gold]));return\n  }\n  if(showConcepts&&innovationBlock(mesh,i,j,x,y,z,place,clip((tech-100)/70,0,1))){\n   word(j===-2?'Wildlife crossing':i===1?'Vertical garden':'Fusion plant',x,y+(j===-2?.2:1.6),z)\n   return\n  }\n  if(capital&&i===-2&&j===-1){grove(x,z,y);bazaar(x,z,y);return}\n  if(capital&&i===1&&j===-1){\n"
      ],
      [
        " marks.push([2.81,1.1,2.28,places[place][1].split(' · ')[0],-2,false,1])\n if(showConcepts){\n  if(railCities.includes(place))transit(mesh,35.8,2.58,-8)\n  F(0,.579,3.556,33,.292,0x168371)\n  for(let i=-16;i<=16;i++)F(i,.585,3.668,.52,.026,seaLight,1)\n }\n const data=mesh.data()\n return {mesh:data,sun:atlasSun(data),turbines,lamps,marks,water:port?0x007fa7:lake?0x267f82:0x158995,back,bank:shore}\n}\n\n",
        " marks.push([2.81,1.1,2.28,places[place][1].split(' · ')[0],-2,false,1])\n if(showConcepts){\n  if(railCities.includes(place)){transit(mesh,35.8,2.58,-8);word('Elevated railway',.2,2.58,-8)}\n  F(0,.579,3.556,33,.292,0x168371)\n  for(let i=-16;i<=16;i++)F(i,.585,3.668,.52,.026,seaLight,1)\n }\n const data=mesh.data()\n return {mesh:data,sun:atlasSun(data),vocab,turbines,lamps,marks,water:port?0x007fa7:lake?0x267f82:0x158995,back,bank:shore}\n}\n\n"
      ],
      [
        " }\n drawOverview(g,w,h,u,ca,sa,tilt,cache)\n}\nfunction atlasPan(dx,dz){\n",
        " }\n drawOverview(g,w,h,u,ca,sa,tilt,cache)\n return world.vocab.map(([name,x,y,z])=>[name,...proj(x,y,z)]).sort((a,b)=>Math.hypot(a[1]-w/2,a[2]-h/2)-Math.hypot(b[1]-w/2,b[2]-h/2))\n}\nfunction atlasPan(dx,dz){\n"
      ],
      [
        " }\n const seed=i=>{let a=sin(i*21.8+3)*5548;return a-Math.floor(a)}\n const queue=[],marks=[]\n const add=(x,z,fn,extra=0)=>queue.push([x*sa+z*ca+extra,fn])\n const flush=()=>{queue.sort((a,b)=>a[0]-b[0]);for(const [,f] of queue)f();queue.length=0}\n",
        " }\n const seed=i=>{let a=sin(i*21.8+3)*5548;return a-Math.floor(a)}\n const queue=[],marks=[];let vocabulary=[]\n const add=(x,z,fn,extra=0)=>queue.push([x*sa+z*ca+extra,fn])\n const flush=()=>{queue.sort((a,b)=>a[0]-b[0]);for(const [,f] of queue)f();queue.length=0}\n"
      ],
      [
        "  flush()\n }else{\n  cityScene(g,w,h,s,(pt,name,id,hot,side)=>marks.push({pt,name,id,hot,side}))\n }\n drawPins()\n",
        "  flush()\n }else{\n  vocabulary=cityScene(g,w,h,s,(pt,name,id,hot,side)=>marks.push({pt,name,id,hot,side}))\n }\n drawPins()\n"
      ],
      [
        "   g.fillStyle=hot?'#242c26':'#fcffee';g.fillText(name,x,y+.6,W-11)\n   civHits.push({x,y,W,id,X,Y,ht})\n  }\n }\n",
        "   g.fillStyle=hot?'#242c26':'#fcffee';g.fillText(name,x,y+.6,W-11)\n   civHits.push({x,y,W,id,X,Y,ht})\n  }\n  if(!map&&englishPins){\n   const avoid=civHits.slice()\n   if(atlasInset){const {X,Y,W,H}=atlasInset;avoid.push({x:X+W/2,y:Y+H/2,W,ht:H})}\n   mapWords(g,w,h,vocabulary,avoid,small?5:12)\n  }\n }\n"
      ],
      [
        " }\n const location=pick(t('Explore','ស្វែងយល់'),[civHome,...places.map(v=>v[0])],civPlace+1,i=>civGo(i-1))\n $('#civNav').innerHTML=`<strong>${caption} · ${s.year}</strong>${location}`+btn(civNight?t('☀ Day','☀ ថ្ងៃ'):t('☾ Night','☾ យប់'),()=>civNight=!civNight,civNight)\n const timeline=yearsGame.map((y,j)=>btn(y,()=>{if(sub===4)sub=1;if(j===turn&&!civRun)top();else toYear(j,civRun)},j===N,j>record.length)).join('')\n const narr=sub===4?null:civDetail===-2?[places[here][1]+' · '+localNames[here]+' '+s.local[here]+'/100',places[here][s.local[here]>initial.local[here]?2:3]]:focus==null?null:projects[focus]\n",
        " }\n const location=pick(t('Explore','ស្វែងយល់'),[civHome,...places.map(v=>v[0])],civPlace+1,i=>civGo(i-1))\n $('#civNav').innerHTML=`<strong>${caption} · ${s.year}</strong>${location}`+btn(civNight?t('☀ Day','☀ ថ្ងៃ'):t('☾ Night','☾ យប់'),()=>civNight=!civNight,civNight)+(civPlace<0?'':btn(t('English labels','ស្លាកភាសាអង់គ្លេស'),()=>englishPins=!englishPins,englishPins))\n const timeline=yearsGame.map((y,j)=>btn(y,()=>{if(sub===4)sub=1;if(j===turn&&!civRun)top();else toYear(j,civRun)},j===N,j>record.length)).join('')\n const narr=sub===4?null:civDetail===-2?[places[here][1]+' · '+localNames[here]+' '+s.local[here]+'/100',places[here][s.local[here]>initial.local[here]?2:3]]:focus==null?null:projects[focus]\n"
      ]
    ]
  ]
]
def apply(source):
    for key, edits in updates:
        match = re.search("^const "+key+"=(.*)$",source,re.M)
        payload = json.loads(match[1])
        script = payload if key=="campus" else payload["labScript"]
        for before,after in edits:
            if script.count(before)!=1:
                raise ValueError("Review changed city source for "+key+" near "+before[:80])
            script=script.replace(before,after)
        if key=="campus":
            payload=script
        else:
            payload["labScript"]=script
        source=source[:match.start(1)]+json.dumps(payload,ensure_ascii=False,separators=(",",":"))+source[match.end(1):]
    return source
if __name__=="__main__":
    source=apply(Path(sys.argv[1]).read_text(encoding="utf-8"))
    with open(sys.argv[2],"x",encoding="utf-8") as output:
        output.write(source)
