function plot(){
 $('field').hidden=L<2;if(L<2)return
 const [,,f,g]=law,probe=L===3
 $('fieldname').textContent=probe?'Where do the two rules disagree most?':'Which settings reach the target?'
 $('fieldnote').textContent=probe?'Height shows the absolute difference between A and B. Pick another trial before collecting evidence.':'Height shows the predicted reading above the minimum of this grid. Gold marks the target. Find the lowest-cost gold setting.'
 let rows=[]
 for(let i=1;i<=5;i++)for(let j=1;j<=5;j++)rows.push([i,j,probe?Math.abs(f(i,j)-g(i,j)):g(i,j)])
 let lo=Math.min(...rows.map(a=>a[2])),hi=Math.max(...rows.map(a=>a[2])),sp=hi-lo||1
 let svg='',xs=[]
 for(let [i,j,n] of rows){
  let px=210+(i-j)*34,py=105+(i+j)*12,h=4+82*(n-lo)/sp,lit=probe?n===hi:fmt(n)===fmt(g(4,3)),k=lit?sun:aqua
  const tail=py-h
  svg+='<g><path d="M'+px+' '+py+'l-13 -5v-'+h+'l13 5z" fill="'+shade(k,.62)+'"/><path d="M'+px+' '+py+'l13 -5v-'+h+'l-13 5z" fill="'+shade(k,.43)+'"/><path d="M'+px+' '+tail+'l13 -5 -13 -5 -13 5z" fill="'+k+'"/></g>'
  xs.push('<circle cx="'+px+'" cy="'+(tail-5)+'" r="12" tabindex="0" role="button" aria-label="x '+i+' y '+j+'" data-i="'+i+'" data-j="'+j+'" stroke="'+(i===x&&j===y?'#fff':'transparent')+'" stroke-width="2" fill="transparent"><title>('+i+', '+j+')</title></circle>')
 }
 $('terrain').innerHTML=svg+xs.join('')+'<g fill="#c4e5dd" font-size="13"><text x="34" y="197">y ↙</text><text x="355" y="197">↘ x</text></g>'
 $('inspect').textContent=probe?'Tap a bar top to inspect a possible trial.':'Selected ('+x+', '+y+') · '+fmt(g(x,y))+' '+unit
}
