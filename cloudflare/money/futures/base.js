(function(){
'use strict'
const root=document.getElementById('futures')
if(!root||root.dataset.on)return
root.dataset.on='1'
const km=document.documentElement.lang==='km',t=(en,kh)=>km?kh:en
const $=q=>root.querySelector(q),video=document.querySelector('video')
const clip=(v,min,max)=>Math.max(min,Math.min(v,max)),fmt=v=>Number(v.toFixed(1)).toLocaleString('en-US')
const pathsIds=['city','worlds','economy','earth','space','game'].map(id=>'#future-'+id)
let stored=true
function load(n,alt){try{return JSON.parse(localStorage.getItem('scc.future.v1.'+n))??alt}catch{stored=false;return alt}}
function save(n,v){try{localStorage.setItem('scc.future.v1.'+n,JSON.stringify(v))}catch{stored=false}}
let L=load('level',0)
if(![0,1,2,3].includes(L))L=0
let tab=0,sub=0,handlers=[],consent=false,answers={},moduleSeen=load('visited',0)|0
const cv=$('canvas')
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const p=s=>'<p>'+s+'</p>',note=s=>'<div class="fxNote">'+s+'</div>',row=(...a)=>'<div class="fxRow">'+a.join('')+'</div>'
const link=(url,label)=>`<a class="fxLink" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const btn=(label,action,on=null,disabled=false,aria='')=>`<button type="button" data-do="${handlers.push(action)-1}" ${on===null?'':'aria-pressed="'+!!on+'"'} ${disabled?'disabled':''} ${aria?'aria-label="'+esc(aria)+'"':''}>${label}</button>`
const pick=(title,opts,value,act)=>`<label class="fxPick">${title}<select data-pick="${handlers.push(act)-1}">${opts.map((a,i)=>'<option value="'+i+'" '+(value===i?'selected':'')+'>'+a+'</option>').join('')}</select></label>`
const step=(label,v,low,high,delta,act)=>{
 const field=L?`<input type="number" step="any" aria-label="${label}" min="${low}" max="${high}" value="${v}" data-num="${handlers.push(act)-1}">`:'<b>'+fmt(v)+'</b>'
 return `<div class="fxStep"><span>${label}</span><div>${btn('−',()=>act(Math.max(low,v-delta)),null,v<=low,label+' −')}${field}${btn('+',()=>act(Math.min(high,v+delta)),null,v>=high,label+' +')}</div></div>`
}
const stats=rows=>'<div class="fxStats">'+rows.map(([label,v])=>'<div>'+label+'<strong>'+v+'</strong></div>').join('')+'</div>'
const bars=(names,a,b)=>'<div class="fxBars">'+names.map((n,i)=>`<div><span>${n}</span><b>${fmt(a[i])}${b?' / '+fmt(b[i]):''}</b><i style="width:${clip(a[i],0,100)}%"></i>${b?'<i style="width:'+clip(b[i],0,100)+'%"></i>':''}</div>`).join('')+'</div>'
function trend(rows,n){
 const colors=['#80efd0','#ffcd70','#c7adff']
 return `<div class="fxTrend"><svg viewBox="0 0 410 145" role="img" aria-label="${n.join(', ')}">${[0,50,100,150].map(v=>'<path d="M36 '+(128-v*.77)+'h365" stroke="#8bcac855"/><text x="0" y="'+(133-v*.77)+'">'+v+'</text>').join('')}${colors.map((c,i)=>'<polyline fill="none" stroke-width="3" stroke="'+c+'" points="'+rows.map(r=>(36+r[0]*3.62)+','+(128-r[i+1]*.77)).join(' ')+'"/>').join('')}</svg><div>0 → 100 ${t('years','ឆ្នាំ')} · ${n.map((a,i)=>'<span style="color:'+colors[i]+'">'+a+'</span>').join(' · ')}</div></div>`
}
function view(title,controls,summary){
 $('#fxTitle').textContent=title
 $('#fxInputs').innerHTML=controls
 $('#fxObservation').innerHTML=summary
}

