// SCC Earth lab • loaded only on the original geology route.
;(()=>{
 if(!document.getElementById('root'))return
 function load(){
  if(location.hash.split('?')[0]!=='#learn/earth/geology'||document.getElementById('earth-script'))return
  const s=document.createElement('script')
  s.id='earth-script';s.src='/scc-study/computing-earth-v1.js'
  s.onerror=()=>s.remove()
  document.head.append(s)
 }
 addEventListener('hashchange',load);addEventListener('pageshow',load);load()
})()
// EARTH MODULE
;(()=>{
'use strict'
const root=document.getElementById('root')
if(!root||document.getElementById('earth-style'))return
const style=document.createElement('style')
style.id='earth-style'
style.textContent='.geoOpen>.exLesson>.mxBoard,.geoOpen>.cxSplit{display:none!important}.geoOpen>#earth-lab{display:block;width:100%;min-width:0;scroll-margin-top:78px;margin-block:18px}.geoOpen .exLesson{border:0!important}.geoOpen .geoSub{margin:24px 0 8px;font-size:1.2em}@media print{#earth-lab,.geoSub{display:none!important}}'
document.head.append(style)
const css=`:host{display:block;min-width:0;color:#f6fffb;font-family:inherit;text-align:left;line-height:1.52;font-size:16px;--a:#94f5df;--g:#ffdf95;--line:#41675f;--deep:#062e2b}
*{box-sizing:border-box;min-width:0}
section{border:1px solid #578878;border-radius:21px;background:var(--deep);overflow:hidden;color:#f3fcfa;box-shadow:0 10px 30px #00171826}
button,select{font:inherit;color:inherit;background:#113f3e;border:1px solid #59827a;padding:8px 12px;min-height:42px;font-size:.91rem;font-weight:650;border-radius:11px;cursor:pointer;line-height:1.45}
button:hover,select:hover{border-color:var(--a);background:#205753}
button[aria-pressed=true]{background:var(--a);color:#032724;border-color:var(--a)}
button[disabled]{opacity:.6;cursor:wait}
button:focus-visible,select:focus-visible,input:focus-visible,canvas:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #ffe09a;outline-offset:2px}
canvas:focus-visible{outline-offset:-5px}
a{color:var(--a);font-weight:650;text-underline-offset:3px}
a:hover{color:var(--g)}
header{background:#092823;border-bottom:1px solid var(--line);padding:10px}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.tabs button{background:none;border-color:transparent}
.tabs button[aria-pressed=true]{background:var(--g);color:#182c22}
.tabs button:hover{border-color:var(--g)}
.grid{display:grid;grid-template-columns:minmax(0,1.53fr) minmax(315px,1fr)}
.sky{display:flex;flex-direction:column;justify-content:flex-start;background:radial-gradient(ellipse at 47% 40%,#113b53,#071525 61%,#060d1c);border-right:1px solid var(--line);padding-bottom:12px}
.view{position:relative;width:100%;height:clamp(370px,36vw,536px)}
canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
canvas:active{cursor:grabbing}
.badge,.kicker,.field,.readout{font-size:.78rem;letter-spacing:.045em;font-weight:700;color:var(--a)}
.badge{position:absolute;top:9px;left:11px;background:#001c2bc4;padding:3px 8px;border-radius:6px;pointer-events:none}
.commands,.keys,.pair,nav,.feed,.readout{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.commands,.keys{justify-content:center;padding:0 8px}
.commands button{padding:6px 10px;min-width:42px;background:#132938;border-color:#416076}
.commands button[aria-pressed=true],.commands button:hover{background:#245062;color:var(--a)}
.legend{text-align:center;font-size:.82rem;color:#bbd7e7;margin:10px 7px 0}
.keys{gap:5px 14px;margin-bottom:4px;font-size:.8rem;color:#f2faff}
.key{display:inline-flex;align-items:center;gap:6px}
i{width:10px;height:10px;border-radius:50%;background:var(--ink);display:inline-block;flex:none;box-shadow:0 0 0 1px #0005}
.notes{padding:clamp(14px,1.6vw,24px);align-self:center;overflow-wrap:anywhere}
p{margin:5px 0 14px;font-size:.97rem}
h3,h4{color:var(--g);line-height:1.35;margin:6px 0 8px}
h3{font-size:1.32rem}
.read h3{font-size:1.09rem}
.field{display:block;letter-spacing:0;margin:0 0 13px}
select{display:block;width:100%;margin-top:4px;color:white}
option{color:white;background:#123938}
.fields,.strata,.read,.metrics{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.fields select{padding-inline:6px}
.strata button{padding:6px}
.pair button{flex:1}
.readout{justify-content:space-between;margin-top:16px}
output{color:#fff;font-size:.98rem}
input[type=range]{display:block;width:100%;min-height:34px;accent-color:var(--g);margin:3px 0 10px;cursor:pointer}
#layer,.feed,.detail{margin-top:15px;padding-top:13px;border-top:1px solid var(--line)}
.metrics>div{border:1px solid var(--line);border-radius:10px;padding:9px;background:#0e3b34;color:var(--a);font-size:.81rem}
.metrics b{display:block;font-size:.94rem;color:white}
small{display:block;margin-top:5px;color:#bddcd4;line-height:1.5}
.feed{font-size:.8rem;gap:5px 9px;justify-content:space-between;color:#d3ece5}
.feed b{color:var(--g)}
.feed.ok b{color:var(--a)}
.feed button{min-height:36px;font-size:.82rem}
.events{max-height:242px;overflow:auto;scrollbar-width:thin;scrollbar-color:#81b4aa #123732;padding:3px}
.events button{display:flex;text-align:left;gap:10px;align-items:center;width:100%;margin-bottom:6px;padding:9px;font-size:.86rem}
.events button b{color:var(--g);white-space:nowrap;flex:none}
.events button[aria-pressed=true] :is(b,small){color:#093631}
.events small{font-size:.75rem}
.detail{font-size:.85rem}
.detail h3{font-size:1.1rem}
.section{display:block;width:100%;border-radius:12px;max-height:190px;background:#0d3651}
.flow{stroke-dasharray:6 7;animation:up 1.4s linear infinite}
@keyframes up{to{stroke-dashoffset:-26}}
.paused .flow{animation-play-state:paused}
.lower{border-top:1px solid var(--line);padding:14px 20px 10px;background:#092923}
.read{gap:22px}
nav{gap:18px;margin-top:14px;font-size:.9rem}
details{border-top:1px solid var(--line);padding-top:10px}
summary{color:var(--g);font-weight:650;cursor:pointer;line-height:1.6}
.credit{padding:10px 20px;background:#092923;font-size:.84rem}
.credit p{font-size:.89rem}
[lang=km],[lang=km] :is(p,button,select,h3,summary){line-height:1.85;letter-spacing:0}
@media(max-width:1050px){.grid{grid-template-columns:minmax(0,1.15fr) minmax(285px,1fr)}.commands{gap:4px}.commands button{padding-inline:8px}.tabs button{padding-inline:5px}}
@container (max-width:725px){.grid,.read{display:block}.view{height:clamp(264px,94cqw,490px)}.tabs{grid-template-columns:1fr 1fr}.commands button{padding-inline:7px;min-width:37px;font-size:.81rem}.sky{border-right:0;border-bottom:1px solid var(--line)}.notes{align-self:start}.lower,.credit{padding-inline:14px}.legend,.keys{font-size:.77rem}.badge{font-size:.67rem}.keys{gap:4px 10px}.notes .events{max-height:220px}}
:host{container-type:inline-size}
@media(max-width:760px){.grid,.read{display:block}.tabs{grid-template-columns:1fr 1fr}.view{height:clamp(270px,88vw,465px)}.commands{gap:4px}.commands button{font-size:12px;padding:5px 7px;min-width:35px}.tabs button{font-size:.87rem}.notes{padding:13px}.fields select{font-size:13px}.sky{border-right:0}}
@media(prefers-reduced-motion:reduce){.flow{animation:none}}
.ridge{border-bottom:1px solid var(--line);padding-bottom:14px;margin-bottom:16px;display:grid;gap:22px;grid-template-columns:minmax(280px,.9fr) 1.1fr;align-items:center}
.ridge svg{display:block;width:100%;margin-top:8px;border-radius:13px;overflow:hidden;max-width:460px}
.ridge path{stroke-linejoin:round;stroke-linecap:round}
.ridge path:not([fill]){fill:none}
.ridge text{fill:white;paint-order:stroke;stroke:#331c20;stroke-width:2.7;stroke-linejoin:round;font:bold 12px system-ui,sans-serif}
.ridge p{margin-bottom:7px}
.tempo{color:#ffde9c;margin:4px 0}
.slice+.commands [data-act=current]{background:#93f5df;color:#082623;border-color:#8debd4}
.slice+.commands [data-act=speed]{min-width:54px}
@container(max-width:760px){.ridge{grid-template-columns:1fr;gap:8px}.ridge svg{margin-inline:auto}.slice+.commands{gap:5px}.slice+.commands button{padding:6px;font-size:.79rem}.slice+.commands [data-act=speed]{min-width:42px}}
.ridge>div:first-child{position:relative;max-width:460px}
.ridge button{display:block;margin:8px auto 0;padding:4px 10px;color:var(--a);font-size:.83rem}`
// Peter Bird (2003), doi:10.1029/2001GC000252, via Hugo Ahlenius / Nordpil
// and csterling, ODC-By 1.0. PB2002 steps joined in source order by pair and
// class, endpoint positions rounded to 0.01°. Coordinates are not local faults.
const names={"AF":"Africa","AN":"Antarctica","SO":"Somalia","IN":"India","AU":"Australia","EU":"Eurasia","NA":"North America","SA":"South America","NZ":"Nazca","PA":"Pacific","AR":"Arabia","SU":"Sunda","TI":"Timor","KE":"Kermadec","TO":"Tonga","NI":"Niuafo'ou","WL":"Woodlark","MO":"Maoke","SB":"South Bismarck","SS":"Solomon Sea","NB":"North Bismarck","NH":"New Hebrides","CA":"Caribbean","CO":"Cocos","OK":"Okhotsk","JF":"Juan de Fuca","AP":"Altiplano","ND":"North Andes","ON":"Okinawa","PS":"Philippine Sea","AM":"Amur","CL":"Caroline","MA":"Mariana","FT":"Futuna","SC":"Scotia","SL":"Shetland","AS":"Aegean Sea","AT":"Anatolia","YA":"Yangtze","BU":"Burma","RI":"Rivera","BH":"Birds Head","MS":"Molucca Sea","BS":"Banda Sea","MN":"Manus","CR":"Conway Reef","BR":"Balmoral Reef","EA":"Easter","JZ":"Juan Fernandez","GP":"Galapagos","SW":"Sandwich","PM":"Panama"}
Object.assign(names,{AF:'African',AN:'Antarctic',SO:'Somali',IN:'Indian',AU:'Australian',EU:'Eurasian',NA:'North American',SA:'South American',AR:'Arabian',AT:'Anatolian'})
const paths=atob('AAEEA9T/k+r8/6TqLAC76gABBgIsALvqYQCV6gABBARhAJXqqgDA6uwA5OovAQvrAAEGBC8BC+tRAfnqjAHb6roBveoAAQQCugG96uMB2OoAAQYD4wHY6vwByeomArLqAAEEAyYCsupqAt3qlwL76gABBgOXAvvq1ALe6gkDwOoAAQQFCQPA6j0D5epwAwnrrwM16+cDYesAAQYD5wNh6x4ERutKBCvrAAEEBEoEK+uTBGLrzgSL6woFtOsAAQYD'+
'CgW06ygFoutjBYDrAAEEAmMFgOumBbDrAAEGAqYFsOvnBZHrAAEEA+cFkesHBqjrLgbF6wABBgQuBsXrmwaf6/UGges+B2frAAEEAj4HZ+tPB3nrAAEGBU8HeevPB17rTQhV68oIR+sECULrAAEEAgQJQuv+CDjrAAEGBP4IOOtVCS3rpQki67cJKusBAAYCjQyk7XMMkO0BAAQFcwyQ7VcMYO07DDDtHQwF7f8L2+wBAAYC/wvb7NwLx+wBAAQJ'+
'3AvH7LkLn+ybC3/sdgtF7FELBuwtC8frGAuU6w8Leuv7ClbrAQAGBfsKVuu8CmPrsQpt66wKeetvCorrAQAEBW8KiutbCnLrSgpG6zoKIesnChLrAQAGBScKEusaChzrBQoj69YJIOu3CSrrAgEGAo0MpO31DIrtAgEEA/UMiu0IDbftGg3l7QIBBgcaDeXtNg0K7kYNAO5RDf/tYw3z7XoN8u2ODQvuAgEEA44NC+6fDT3urQ1h7gIBBgmtDWHu'+
'vg177u4Nee4NDnDuLg5v7lQOdO59DoDupw557uAOku4CAQQD4A6S7usOqO76DsvuAgEGAvoOy+5DD8DuAgEEA0MPwO5XD+vuag8X7wIBBgNqDxfv0w8I7zwQ+u4CAQQDPBD67kkQKO9VEFfvAgEGAlUQV++XEE/vAgEEBZcQT++hEH7vqxCt77UQ3O+/EAvwAgEGAr8QC/AxEQXwAgEEAjERBfAyER3wAgEGAjIRHfB1ERvwAgEEAnURG/B4ETvw'+
'AgEGAngRO/CyETvwAgEEArIRO/C1EVXwAgEGArURVfD/EVTwAgEEA/8RVPAIEpPwEBLR8AIBBgMQEtHwahLc8MIS5/ACAQQCwhLn8MIS+PACAQYDwhL48P8SJ/EnEyjxAgEEAicTKPEoEz3xAgEGAigTPfGDEz3xAgEEAoMTPfGEE1DxAgEGAoQTUPHaE1LxAgEEAtoTUvHbE1/xAgEGA9sTX/EkFGDxbBRh8QIBBANsFGHxbxSg8XIU4PECAQYD'+
'chTg8aoU4fHjFOLxAgEEAuMU4vHjFCDyAgEGAuMUIPIuFTbyAgEEAi4VNvIyFYLyAgEGAjIVgvKYFYDyAgEEApgVgPKaFZvyAgEGApoVm/LCFaHyAgEEAsIVofLGFdvyAgEGA8YV2/IIFt3yShbl8gIBBARKFuXyTRYt81AWYvNTFpfzAgEGA1MWl/OUFpzz1haf8wIBBALWFp/z3Rbf8wIBBgLdFt/zHRff8wIBBAIdF9/zHxcP9AIBBgMfFw/0'+
'cRcQ9LwXE/QCAQQCvBcT9LsXR/QCAQYCuxdH9LwXSPQCAQQDvBdI9L8XfvTBF7P0AgEGAsEXs/QJGLT0AgEEAgkYtPQIGML0AgEGAggYwvRIGL/0AgEEAkgYv/RGGN/0AgEGAkYY3/SDGOL0AgEEAoMY4vR+GAH1AgEGAn4YAfWxGAD1AgEEArEYAPWvGA71AgEGAq8YDvXaGAz1AgEEAtoYDPXYGCH1AgEGA9gYIfUvGSL1hRkj9QIBBAKFGSP1'+
'hxlB9QIBBgKHGUH17BlB9QIBBALsGUH17RlY9QIBBgLtGVj1ORpZ9QIBBAI5Gln1PBqB9QIBBgI8GoH1VhqB9QIBBAJWGoH1Vxqf9QIBBgJXGp/1jBqe9QIBBAKMGp71jhq79QIBBgKOGrv1zhq+9QIBBALOGr71zBrM9QIBBgLMGsz14hrK9QIBBALiGsr14xrX9QIBBgLjGtf1AxvZ9QIBBAIDG9n1Ahvu9QIBBgICG+71Ihvu9QIBBAIiG+71'+
'JRv49QIBBgIlG/j1VBv79QIDBgPAFvsEmxYUBYQWIgUCAwIDhBYiBY0WMwWVFkEFAgMGBJUWQQWJFkgFdBZUBWIWXgUCAwQCYhZeBWIWYQUCAwYDYhZhBVIWaQVBFnIFAgMCAkEWcgVIFn8FAgMGA0gWfwU6FoYFLBaNBQIDAgIsFo0FMhaWBQIDBgIyFpYF+xW2BQQCBAKrGlf9fRor/QQCBgJ9Giv9lxoD/QQCBAKXGgP9bBrd/AQCBgJsGt38'+
'lBqv/AQCBAOUGq/8ZRqI/DUaYfwEAgYCNRph/FIaPfwEAgQDUho9/CQaGfz2GfX7BAIGAvYZ9fsXGsz7BAIEAhcazPvZGZ/7BAIGAtkZn/vyGXz7BAIEAvIZfPuqGU77BAIGA6oZTvvLGSX77Rn9+gQCBALtGf36thnR+gQCBgK2GdH63Rme+gQCBALdGZ76wRmK+gQCBgbBGYr63Rlm+vkZQvohGgn6SRrS+VIaxvkEAgQCUhrG+S8asvkEAgYC'+
'Lxqy+VUafvkEAgQFVRp++Q8aU/nWGS/5mhkO+WUZ8vgEAgYFZRny+H4ZzPiYGaX4yxla+PMZKPgEAgQC8xko+BMaPfgEAgYCExo9+DAaGvgEAgQCMBoa+EsaKfgEAgYCSxop+GcaC/gEAgQCZxoL+HkaFPgEAgYCeRoU+IYaAfgEAgQChhoB+KUaE/gEAgYCpRoT+Mga6fcEAgQCyBrp96wa2PcEAgYDrBrY99Ean/cIG1/3BAIEAggbX/fgGkH3'+
'BAIGBOAaQfcEGxX3LBvf9kkbvfYEAgQCSRu99hwbnPYEAgYDHBuc9jgbe/ZSG1z2BAIEAlIbXPYvGz/2BAIGAi8bP/ZhGwz2BAIEAmEbDPZUG/v1BQAGBF/0ZA+L9FwPjvRWD5L0VQ8FAAQIkvRVD5n0WA+d9FkPo/RcD6f0Xg+u9GEPsfRiD7f0ZQ8FAAYHt/RlD7v0YQ/C9FoPxvRWD8v0UQ/N9E4P0vRIDwUABAPS9EgP1/RJD+D0TA8FAAYH'+
'4PRMD+P0SQ/m9EUP6PRCD+z0Pg/u9DsP8/Q2DwUABAXz9DYP+/Q3DwT1OQ8K9ToPFfU8DwUABhEV9TwPJfU8Dyz1Ng8w9TMPN/UuDzz1LA9E9SYPXPUmD2D1Hg9j9RsPZ/UVD2v1EQ9x9QkPc/UGD3r1AA9+9fwOhfX0DgUAAgKF9fQOkPUCDwUABgyQ9QIPl/X8Dpv1+A6j9fIOp/XuDq715w6y9eQOuvXdDsf13A7R9dUO1PXSDuD1yA4FAAQC'+
'4PXIDuv1zA4FAAYE6/XMDvP1xg729cMO/fW8DgUAAgL99bwOBvbGDgUABgQG9sYODva/DhH2vA4Z9rYOBQACAhn2tg4h9sEOBQAGAiH2wQ4y9rUOBQAEAjL2tQ4+9rQOBQAGEz72tA5D9rEOR/auDkz2qw5O9qkOU/amDlf2ow5d9p0OWvaXDlb2jw5V9ooOXPaBDmH2fg5p9nYObvZxDnX2aw569mYOgfZfDof2Xg4FAAQCh/ZeDpH2Xw4FAAYD'+
'kfZfDpv2XA7L9lEOBQAEB8v2UQ4P91YOUvdbDpn3Yg7g92gOGPhvDlD4dw4FAAIDUPh3Drr4kw7s+KMOBQAEBez4ow4i+aYOdvmgDtD5kg79+YkOBQAGAv35iQ4W+nYOBQACAxb6dg5f+okOqfqcDgUABASp+pwO9vpmDkL7MQ56+wEOBQACBHr7AQ68+xoO7fs3Dhr8UQ4FAAQDGvxRDkb8Ow6S/BUOBQADBZL8FQ7d/O8NMf3HDV/9sg2i/ZYN'+
'BQAFA6L9lg2k/XwNqP1iDQUAAwKo/WINu/1KDQUAARW7/UoN5P1HDQX+UA0p/k8Nav5cDYb+rQ2J/ugNtv4CDt/+Eg7//hsOOf8GDmj/+Q21//oNAAAGDkMAFw59ACwOxQBCDu4ASw5ZAWUOrgFxDgICfA4FAAIGAgJ8DlUCgw6mApQO0gKUDg0DmA47A6MOBQABBzsDow5fA8MOfgPtDp4D+g7KAwcP8QMRDw0EHQ8FAAAODQQdDyUEKg87BDsP'+
'WARDD3AERA+OBD8PmgQ1D7YEMA/bBC0P9wQUDzMFFQ9lBRcPgwUeD6sFJQ8FAAEEqwUlD+4F9Q4OBgAPHAb2DgUABQQcBvYOEwbjDgYGzQ7+BbIOBQADAv4Fsg4CBpYOBQAADAIGlg4vBo8OWAaTDpIGnA61BqYOzga6DuEG1w7xBvUO+QYGDwsHDA8RBycPDgc9DwUABAIOBz0PBAdNDwUAAgUEB00PLAc3D2IHHQ+mB/MO0AfPDgMCBAfAFvsE'+
'qhbMBJQWngR+FnAEaBZCBFIWEwQ8FuUDAwIGBjwW5QNCFtoDRxbaA14WyAN1FuIDrha5AwMCBAKuFrkDqhaxAwMCBgKqFrEDwhahAwMCBALCFqEDtxaNAwMCBgK3Fo0D0xZ2AwMCAgLTFnYDwRZhAwMCBgPBFmED5RZIAwQXMQMDAgQCBBcxAwAXKgMDAgYCABcqAysXCQMDAgICKxcJAyIX/wIDAgYDIhf/AlIX2wKCF7cCAwIEAoIXtwJ0F6UC'+
'AwIGBHQXpQKzF3cC4hdPAhYYJQIDAgQCFhglAgkYDgIDAgYECRgOAjgY6wFmGMQBnBibAQMCBAKcGJsBjxiFAQMCBgKPGIUBvRhrAQMCBAK9GGsBwxhyAQMCBgLDGHIB7hhcAQMCBALuGFwB9RhoAQMCBgL1GGgBPhlCAQMCBAI+GUIBRBlKAQMCBgJEGUoBeRkkAQMCBAJ5GSQBlRlKAQMCBgOVGUoBxBkpAe4ZEwEDAgQD7hkTAdoZ7wDHGc0A'+
'AwIGA8cZzQDpGboACxqiAAMCBAILGqIA+RmFAAMCBgL5GYUAHxprAAMCBAIfGmsAChpIAAMCBgIKGkgAPBoiAAMCBAI8GiIAHBr8/wMCBgIcGvz/QRre/wMCBAJBGt7/LhrG/wMCBgIuGsb/bhqY/wMCBAJuGpj/URpw/wMCBgJRGnD/iRpB/wMCBAKJGkH/exov/wMCBgJ7Gi//qRoC/wMCBAKpGgL/hRrf/gMCBgOFGt/+qxqx/tMah/4DAgQC'+
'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'+
'AAcGBXD5APGc+fDwvPnQ8MT5ofDI+YDwAAcEAsj5gPCX+XXwAAcGApf5dfCR+UXwAAcEApH5RfBp+TvwAAcGDWn5O/Bu+RHwdvnq73z5yO+f+avvq/l275X5Qe+f+Q3vqPnw7rf5w+7I+Zbu2Plp7un5PO4ABwQC6fk87i/6R+4ABwYCL/pH7kH6Eu4ABwQCQfoS7pv6HO4ABwYDm/oc7rP6w+3M+mrtAAcEBcz6au0T+3XtWvuA7aH7jO3o+5ft'+
'AAcGBej7l+36+2PtDvwv7SH8++w1/MbsAAcEAzX8xuyE/NPs0vzg7AAHBgLS/ODs3vzA7AAHBALe/MDs5PzB7AAHBgLk/MHsBP1y7AAHBAIE/XLsGf147AAHBgIZ/XjsNP077AAHBAM0/TvsmP1O7Pv9YuwABwYF+/1i7BL+Newp/gfsQP7Z61j+q+sABwQCWP6r63T+susABwYEdP6y66f+ZOvc/hXrE//H6gAHBAIT/8fqdv/j6gAHBgN2/+Pq'+
'pf+76tT/k+oEAQYCVBv79YEb0vUEAQQCgRvS9Zsb4fUEAQYCmxvh9bsbxfUEAQQCuxvF9cob0PUEAQYCyhvQ9fYbq/UEAQQC9hur9QQcsfUEAQYCBByx9ScclvUEAQQCJxyW9SEckPUEAQYDIRyQ9U4cZfV8HDv1BAEEAnwcO/WQHEf1BAEGApAcR/WsHDP1BAEEAqwcM/W5HDv1BAEGA7kcO/XlHBb1ER3w9AQBBAIRHfD0+xza9AQBBgP7HNr0'+
'Ix229EsdkvQEAQQCSx2S9EYdi/QEAQYCRh2L9IMdWPQEAQQCgx1Y9HAdR/QEAQYCcB1H9IAdPPQEAQQCgB089HMdMPQEAQYDcx0w9JwdD/TEHe3zBAEEAsQd7fO/HefzBAEGAr8d5/P1HbbzBAEEAvUdtvPYHZzzBAEGBdgdnPMBHnfzKx5S81YeLfOBHgnzBAEEAoEeCfM3HsjyBAEGAzceyPJwHpjyqR5n8gQBBAKpHmfypB5k8gQBBgKkHmTy'+
'yB5E8gQBBALIHkTyjB4Q8gQBBgOMHhDyvR7m8e4evfEEAQQD7h698bUejPF6HlzxBAEGAnoeXPG/HijxBAEEAr8eKPGKHgHxBAEGAooeAfGtHubwBAEEAq0e5vB/HsTwBAEGAn8exPCeHqrwBAEEAp4eqvB4Ho7wBAEGAngejvCjHmrwBAEEAqMeavBnHj/wBAEGBWceP/CoHgnwuh4J8Pwe1u8/H6PvBAEEAz8fo+9uH8nvnR/v7wQBBgSdH+/v'+
'7x+070Mgee+YID/vBAEEB5ggP+/BIGHv6iCD7xMhpe87IcjvYyHq74ohDfAEAQYFiiEN8MAh7+/3IdLvLiK172YimO8EAQQCZiKY75Eit+8EAQYNkSK378Uinu/6IoTvLyNr72QjUu+aIznv0SMg7wckCO8/JPDudiTY7q4kwO7nJKnuICWS7gQBBAIgJZLuFSWA7gQBBgMVJYDubSVe7sYlPe4EAQQDxiU97pslCO5wJdTtBAEGB3Al1O2uJbvt'+
'7CWi7Ssmiu1qJnHtqiZa7eomQu0EAQQC6iZC7SQnie0EAQYLJCeJ7WIndu2gJ2Lt3idP7R0oPO1cKCntnCgX7dwoBe0dKfTsXinj7J8p0uwEAQQCnynS7K0p7OwEAQYDrSns7P0p2+xNKsrsBAEEAk0qyuxIKsLsBAEGCUgqwuy3KqjsJyuO7E8riexpK4zsgCt/7J8rcOwhLGTsiixR7AQBBAKKLFHsrCyE7AQBBgOsLITsHi177E8th+wEAQQC'+
'Ty2H7GotpuwEAQYHai2m7JAtwezoLZ7sKy6G7E8ujOyhLn7s+y507AQBBAP7LnTsFC+o7DQv5+wEAQYCNC/n7Hwv2+wEAQQCfC/b7HAvnuwEAQYHcC+e7Jsvkuy+L4fs3y+L7Pgvk+wNMKbsLTCi7AQBBAItMKLsWTDQ7AQBBghZMNDscTDl7IUw6+ytMN7s0zDN7OEwuOzuMKDsLjGU7AQBBAQuMZTsPzG07FIx2OxjMQHtBAEGA2MxAe2OMfrs'+
'uzH07AQBBAS7MfTstDG/7LAxnOyqMXrsBAEGBaoxeuwfMmjsjTJV7AEzROxGMzzsBAEEAkYzPOxgM2LsBAEGDGAzYuyqM2LsIzRZ7HE0Vey/NFLs1TRj7Dc1X+x/NWLsyjVh7BA2YexXNl7sjTZc7AQBBAONNlzslTYD7J02wOsEAQYCnTbA69A2xOsEAQQF0DbE69g2levgNmXr6jYa6/I29OoEAQYH8jb06kE34+qRN9PqKjjR6lw4mOrMOJzq'+
'YDmj6gQBBAdgOaPqcDlz6oE5Q+qRORPqoznj6bQ5s+nGOYPpBAEGA8Y5g+nYOYfpITqQ6QQBBAUhOpDpQzpO6Vw6Iel1OvTomTq76AQBBgKZOrvo4TrF6AQBBAPhOsXo/TqW6Bk7Z+gEAQYDGTtn6I87fugEPJfoBAEEBQQ8l+hFPEzoijwB6NI8t+cePW3nBAEGBR49bee1PZjnSD7F59c+9Of7Pv7nAQgEA0/iKu4N4izuquEg7gEIBgSq4SDu'+
'oOEx7onhY+5z4afuAQgEBnPhp+4v4Zru6eCN7qTggu5R4Hju/99w7gEIBgT/33Du6t+o7tXf9O7F30LvAQgEAsXfQu9n3zbvAQgGBWffNu9n30HvWN+C70zfue9B3/DvAQgEBUHf8O//3unvvd7j71De1e/i3cjvAQgGAuLdyO/a3eHvAQgEBNrd4e9z3dzvI93W79Pc0e8BCAYC09zR78/c9u8BCAQDz9z2747c9O9N3PLvAQgGBk3c8u9E3Bfw'+
'QdxE8D3ccfA43KHwMtzR8AEIBAMy3NHw7tvM8Krbx/ABCAYCqtvH8KXb/fABCAQCpdv98Ejb+PABCAYDSNv48D/bRPE724zxAQgEBTvbjPHt2o7xn9qQ8UnalPHz2ZnxAQgGAvPZmfH02dPxAQgEEPTZ0/GO2d3xH9nj8bDY6vFv2PDxL9j38fDX//Gw1wbyYNcP8hHXGPLV1iDymdYo8lXWLfIS1jLyydU88oDVR/IBCAYCgNVH8lLVgvIJAQQE'+
'+z7+50Y/4OeCP7PnwD+G5wkBBgXAP4bn+T+Z5yxAqOddQLbnfkDA5wkBBAV+QMDntUCZ59VAhecWQVvnLkFO5wkBBgIuQU7nc0Fn5wkBBQRzQWfnvEF75+dBieccQpvnCQEECRxCm+dBQoTnb0Jn55RCVefNQjfnDEMT50BD9uZkQ+bm00O25gkBBgXTQ7bmEETN5klE4eZsRO/mlkQC5wkBBAyWRALnxkTt5vdE1+YSRc3mRkW25n1Fn+agRZTm'+
'1EWB5hJGbOZMRlLmALo55im6KOYJAQYEKboo5n+6RubVul/mW7uK5gkBBANbu4rmnbtq5t67SeYJAQYE3rtJ5iW8aeacvJ7mFr3c5gkBBAIWvdzmlL2q5gkBBgaUvarmqL205vG96OY6vhvnkb5Z5+u+l+cJAQQE676X5xS/i+d9v2Pn+L815wkBBgP4vzXnVMBn57LAoecJAQQDssCh5/rAi+dVwWznCQEGAlXBbOeLwY3nCQEEAovBjecCwmTn'+
'CQEGAgLCZOchwnnnCQEEAyHCeedwwl3nyMJE5wkBBgTIwkTnDsNp51vDnee4w97nCQEEArjD3ufGw9jnCQEGBcbD2Of6wwToQsQ86JTEgOjjxMXoCQEEAuPExehCxazoCQEGBULFrOh7xdXossUG6RTGS+lPxoXpCQEEAk/GhemDxnzpCQEGBYPGfOm0xp3p+sbd6TPHCepqxzbqCQEEBmrHNuqQxynqBMgG6n/I4unXyMzpMMm36QkBBgQwybfp'+
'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'+
'i+j2BnToGwdb6DsHR+hEBzXoYQf152gHFwYAI37c6gRV3AMFLNwcBQrcLwX12yoF1NtGBbDbXAWN22MFatt6BUPbjgUS26gF8dq+Bdja0QW12uUFlNr4BWraAAY32gAGBtoABtfZDwan2RwGfdkpBlHZOAYp2U0GA9leBs7YbAaZ2IAGRtinBv3XwAaw1+IGddcAB03XFgc31x0HGNctB/jWRgfj1lQHFwkGBsHW/AbU1vEG19anBtTWWgbY1hQG'+
'3NbnBRcJBALc1ucFG9f3BRcJBgYb1/cFKNe7BTTXfwVO1zUFZ9frBHfXpQQXCQQCd9elBG3XowQXCQYFbdejBHPXdQR610YEhdcEBIjX9AMXCQQCiNf0A0LX6gMXCQYEQtfqA0LXlgNG104DSddCAxcJBANJ10IDiddFA8jXSAMXCQYHyNdIA9fXCwPm184C8Nd8AvrXKQII2NEBFth6ARcJBAIW2HoBDth3ARcJBgMO2HcBFNhaARLYRAEXCAYD'+
'CtnjABLZ2wBc2dMAFwgEAlzZ0wBf2d0AFwgGBF/Z3QCT2dcAx9nQAOXZ0QAXCAQC5dnRAOLZvgAXCAYD4tm+ACjavQBv2rsAFwgEAm/auwB02uAAFwgGAnTa4ADO2t4AFwgEAs7a3gDQ2vsAFwgGBtDa+wAg2/QAb9vtALPb5gD4298AB9zcABcIBAIH3NwABNzHABcIBgIE3McAPtzJABcIBAI+3MkAPNy2ABcIBgI83LYAktyuABcIBAKS3K4A'+
'ltxwABcIBgeW3HAA7txrAEbdZwCe3WIA9t1dAE3eWACl3lMAFwgEAqXeUwCp3qQAFwgGAqnepAD23qAAFwgEBPbeoAD33s8A9979AAHfNwEXCAYEAd83ATjfOgFu3z0Bp984ARcIBAmn3zgBod9oAaHflwGh38gBod/5AaHfRwKh35ACod/IAqHf4QIFAwEFZxmGCZUZngnEGbYJ/RnWCTYa9gkFAwMGNhr2CUcaJgpFGlwKRRqVCk0a5wpOGhgL'+
'BQMFAk4aGAtEGikLBQMDA0QaKQtIGnoLShqkCwUDAQZKGqQLgRq/C68arAvUGmkL/RpeC0wbbgsFAwMETBtuC2IbqAtqG+ILchsdDAUDBQNyGx0MYhtKDFIbdwwFAwELUht3DIQbqwy2G98M4xsUDREcSQ1OHIwNhxxaDb8cJw0HHfQMVR3YDJAdkwwFAwMCkB2TDJQdWwwFAwEnlB1bDOQdKwwVHgIMVB7wC4AezwuiHq0L0x6YC/AeewsrH2IL'+
'Vx9dC3cfUguoHz8LyB8ZCxwgAQtmIOQKryDHCuAguQoRIasKciGdCrEhlgrIIXIK6iFrChIijgpHIoMKgCKBCuAijwoRI30KSSOGCqYjjQraI48KDySSCmskmAqNJJcKyyS+Cgsl6ApLJQILlyX+Cs8l+woHJvgKBgUFFxgxhR5mMVgerjErHtsx8B0FMrUdNDJ9HWAyRh2gMhgd3DLqHEYzqRzAM2YcDzQ8HFo0ExytNNcb+DSdGxw1jRtsNVMb'+
'qTU0Gxw2+BpINsAacjaHGtE2WRosNyoaBgUDBSw3KhqqNwkaJTjoGWI4tBmdOIEZBgUGBNz5Kxv6+UgbIvppGz/6fxsGBQQCP/p/G1v6exsGBQYEW/p7G3D6jBuE+qEbk/qqGwYFBAST+qobxPqlG/b6nhs3+5AbBgUGBDf7kBtP+58bcfuwG5D7wRsGBQQDkPvBG177yxss+9UbBgUGBCz71RtF++Qbbfv3G4/7CRwGBQQFj/sJHPT7+htV/Oob'+
'5vzSGx/9yRsGBQYFH/3JG0792BuH/eMbsP3rG8b98hsGBQQDxv3yG/z95xsm/t0bBgUGAyb+3RtM/ucbaf7tGwYFBAJp/u0bj/7kGwYFBjOP/uQb2v7uGxD/9xtS/wEcn/8OHNn/FxwcACIcWgAtHMcAQRwWAUscaQFaHK4BZhzxAXIcLwJ8HF4ChhymApMcwwKYHOMCnRwLA6kcLwOvHEcDtRxhA7kcdAPDHIADyxyIA9AckgPcHJgD5hyZA/Ic'+
'kwP/HJEDDh2CAx4dbgM0HV8DRx1OA1QdNQNfHRsDch0QA4Ed+AKVHfcCrh3wArwd7ALMHfQC2x30Auwd+gIAHvoCER7/AiMeDQNEHhQDWx4JA28eDwOBHgsDkB4GBQQGCwOQHqYCpB4vArge1QHJHoIB1x5XAd8eBgUGA1cB3x6GAfMetwERHwYFBAm3AREfSgEeH+4AKh+VADcfPwBDH+f/Th+f/1UfT/9fHxb/ZR8GBQYCFv9lH1j/fx8GBQQD'+
'WP9/H9r+jB+w/o8fBgUGA7D+jx/q/qMfD/+xHwYFBAMP/7Efp/69HzD+yR8GBQYHMP7JH2H+2x95/uIfCf7/Hzr+DSCE/iUgjv4pIAYFBAKO/ikgC/48IAYFBgIL/jwgtv1NIAYFBAK2/U0gL/1fIAYFBg4v/V8gkf1sIP39hSBh/pcgwP6lIBT/sSCH/8Ig0f/QICkA2iCCAOYg4ADyIC4B/iCBAQghlAEMIQYFBAKUAQwhwwEJIQYFBgXDAQkh'+
'BgIPIZsCHCEtAyohfgM1IQYFBAJ+AzUh1QMwIQYFBhXVAzAhKgQ7IZIEQiEsBVAhuwVaIUYGZSH9Bm8hiQd4IVYIhCEfCYYh6gmKIbcKiyH+CoshawuFIRkMjyEGDZ0h6Q2oIfYOtSFQEMMh/BDKIRcS0CEGBQQCFxLQIf4R1CEGBQYI/hHUIZAS2CHVE98hUBXjIaoW5yEHGOkhZhjkIf4Z2iEGBQQC/hnaIeYZ1SEGBQYC5hnVIT8bxyEGBQQC'+
'PxvHIaUatyEGBQYrpRq3IbUbrCGCHKMhTx2XIdEdkCGgHoEhrh90IXogbCEgIWYh6CFeIZEiVyEmI1IhDyRLIcgkRCFwJT4h/yU3IYEmMCHYJishNCgSIZooCiEiKQEhtCn1IBMq7iCOKuMg3SrbIFgrzSC9K74gFCyvIGwsnyDALIwgBi17IDstbSCKLVIgxS0+IAAuJiCGLhEg3i7gH0QvsB+eL4Af6C9VHzUwKB/nMNseGDGFHgYFBgVf9GQP'+
'b/SfD2/0ow9y9KgPcfSrDwYFBAJx9KsPavSrDwYFBgdq9KsPbPS1D230vQ9w9MYPc/TPD3L01w909NwPBgUEAnT03A+J9NkPBgUGBon02Q+O9OcPkPT3D5L0AxCU9BEQlfQaEAYFBAKV9BoQjPQdEAYFBgaM9B0Qj/QrEJT0OBCX9EgQmPRUEJz0XxAGBQQCnPRfEJL0YRAGBQYFkvRhEJT0cBCU9HoQlvSAEJb0hRAGBQQClvSFEIH0hRAGBQYG'+
'gfSFEIX0kRCH9J0QivSlEIz0qxCM9LAQBgUEAoz0sBCH9LAQBgUGBYf0sBCJ9LwQi/THEIz0zxCM9NQQBgUEAoz01BCb9NQQBgUGB5v01BCj9OEQq/TzELP0/RC49AsRvPQSEcD0GREGBQQCwPQZEdz0GREGBQYH3PQZEd30IRHg9CkR4PQyEeP0OhHk9D8R5fREEQYFBALl9EQR6/RCEQYFBgnr9EIR8PRPEfT0WRH29GQR+/RvEf/0exEC9YER'+
'AvWGEQX1ixEGBQQCBfWLEQD1jBEGBQYFAPWMEQL1kREF9ZcRBvWbEQj1oREGBQQCCPWhERH1nhEGBQYFEfWeERH1pBER9aoREvWwERP1thEGBQQCE/W2ERb1thEGBQYEFvW2ERf1uxEW9b8RGPXDEQYFBAIY9cMRHfXCEQYFBgQd9cIRHvXEER71yBEc9coRBgUEAhz1yhEi9ckRBgUGBSL1yREl9dARJ/XaESj15xEq9ewRBgUEAir17BEu9ewR'+
'BgUGAy717BEu9fIRMPX3EQYFBAIw9fcROPX2EQYFBgQ49fYROvX/ETv1BxI89Q0SBgUEAjz1DRJB9QwSBgUGB0H1DBJD9RYSQ/UcEkX1KRJH9TgSSPU9Ekj1RBIGBQQCSPVEEk71RBIGBQYNTvVEEk71TRJR9VQSU/VcEk71ZxJI9XESRfV2Ekb1fhJG9YMSRvWLEkj1kBJH9ZgSRvWeEgYFBAJG9Z4SPPWdEgYFBgo89Z0SOfWqEjb1tRI19b8S'+
'M/XJEi711RIt9eESK/XqEin19BIo9fsSBgUEAyj1+xIb9f0SD/X9EgYFBg0P9f0SDfUFEwf1EBMA9RsT+/QkE/b0LhPw9DQT7fQ6E+X0QRPj9EkT3/RUE9r0XhPY9GQTBgUEA9j0ZBPI9GUTvvRmEwYFBhy+9GYTufRtE7f0dhOw9H8TrfSHE630jxOq9JcTn/ScE5j0nhOM9KgTgfSyE3n0txN29LoTavTEE1/0zRNZ9NITVfTXE1H03hNO9OUT'+
'SvTrE0r09xNI9AUUSPQWFEj0KhRH9DkUR/RCFET0SxRF9FMUBgUEBUX0UxQi9FYU9/NaFN7zWxTJ81sUBgUGBMnzWxTL82oUyvNyFMrzehQGBQQQyvN6FKrzfxSN84IUe/OEFFzziBQ/84oUKvOMFBrzjhT78o8U1fKRFKfykhR/8pQUXPKXFGDylhRT8pYURvKXFAYFBgVG8pcURPKmFETysxRC8sEUQvLJFAYFBAJC8skUNPLMFAYFBgQ08swU'+
'OPLbFDry5BQ78ucUBgUEAjvy5xQn8usUBgUGByfy6xQt8vcUM/IHFTnyExVA8iMVRfIuFUjyNxUGBQQDSPI3FTXyORUj8jkVBgUGBiPyORUr8kwVMPJcFTfyZxU58nMVP/J5FQYFBAI/8nkVMvJ8FQYFBgcy8nwVO/KKFUPynRVM8qwVV/LBFV7yyRVg8tEVBgUEAmDy0RV48s0VBgUGB3jyzRV68toVgPLmFYXy9RWH8gIWivIMFozyEhYGBQQC'+
'jPISFpXyEhYGBQYElfISFpjyGhaf8iIWovIrFgYFBAKi8isWsfIqFgYFBgSx8ioWtPIuFrjyMxa68joWBgUEBLryOhbM8jgW2PI3FuHyOBYGBQYF4fI4FuPyRBbn8k0W6fJUFuryXhYGBQQD6vJeFvbyXxYI82EWBgUGBQjzYRYV83EWG/N7FiDzgRYk84cWBgUEAiTzhxYv84QWBgUGBS/zhBY585EWQvOcFk/zpBZR86kWBgUEAlHzqRZk86gW'+
'BgUGBmTzqBZ087cWgvPBFo3zyhaU89AWmvPXFgYFBAKa89cWrPPVFgYFBgas89UWufPhFsbz7RbS8/kW4PMBF+bzChcGBQQC5vMKF/nzBhcGBQYK+fMGFwf0FRcb9CQXKfQzFzj0QRdE9EoXV/RXF2z0Yxd59G0Xh/R4FwkYACVtOPUPcDjXD2g4xQ9hOLQPXDinD1k4mQ9XOIkPWDh0D1Q4YQ9TOEgPTDgzD0Y4Hw9COA4PPTj8Djk46Q41ONEO'+
'MDi7DiY4pA4cOJEOEDh6DgU4Zg74N1EO6zdEDt43Mg7RNyoOxDcjDrw3Fg61NxAOsDcKDqY37w2ZN94NjjfNDYk3wg1/N7wNezehDXc3iw1sN10NCRkEBUbPvw//zsMPuM7HD3HOyg8qzs0PCRkGAirOzQ8qztYPCRkEAirO1g8cztkPCRkGAxzO2Q8kzgwQLM4/EAkZBAIszj8QN848EAkZBgU3zjwQPM5EEEzOSRBgzowQic7NEAkZBAWJzs0Q'+
'K872EMvNHhFqzUURCM1rEQkZBgYIzWsRE82NETHNsRElzb0RPs3eEUXN7hEJGQQCRc3uETHN8hEJGQYEMc3yETPNDBJAzQ8STM0jEgkZBAJMzSMSY80gEgkZBgNjzSASgs1jEqLNpRIJGQQCos2lEonNsBIJGQYEic2wEqLN4BKNzfASpM0XEwkZBAOkzRcTVs02EwbNVBMJGQYEBs1UEyjNhhMazY4TKM2eEwkZBAIozZ4TF82mEwkZBgUXzaYT'+
'H823E+3M4xPNzP8T48wpFBkGADVGz78PMc/fDzPP+A8jzxIQGs8qEA3PRRAQz1YQDc9nEAvPdhAPz4UQF8+MEBjPmRARz6AQD8++EA/P0RAKz9oQBc/nEP3O9xD8zhYR/84pEQHPMBEIzzcRB89QEQfPZBEGz3MRAc95EQDPiBEBz54R+M7DEevO8xHfzhYS1M44EsjOWRLAzn8So86nEpfOwBJ/zt0SYs75Ej7OCxMnzhgTEs4sEw/OVRP9zXIT'+
'5M19E9fNkRO4zacTm824E27NyRNSzdwTOs32EyPNCBQBzRQU48wpFBgJACFtOPUPrDgkEOs4UxAcOXAQTTmMEI85rRDyOeEQUzoUEbo6QxHwOl0RJjt2EXg7pBG4O8kR+TvuETw8JBJqPE0Smjx2EtY8pRITPdISVj0CE409LxPEPVsT+D16Ey0+lxN0Pt4TvD4dFN8+YBQeP5EUdj+0FJc/8xTIPzsV7z9mFRdAkRUGCQADF0CRFWVAeBXBQFMV'+
'BgkEAsFAUxUBQTAVBgkAAwFBMBVlQQ8Vs0HtFAYJBAKzQe0U9EHJFAYJADb0QckUT0KmFK5CghQhQ1MUkEMwFA5EFBSVRPcTCEXiE2hFzhO6RcYTMUa7EwC6uhNIurkTkLq4E9O6uhMqu8MTZbvTE6272xP8u+ITS7zoE6C88xP1vP0TPr0LFIi9GBTWvSsU/702FGG+UBTWvmoUHb99FGW/kBSuv6IU97+zFELAxhSPwNkU2sDmFCXB8hRzwf4U'+
'wsEKFUnCIhWlwjgVAsNNFVzDZxXIw5QVLMS5FYnE5hXuxP8VMcUSFmDFHha2xT0WFsZnFmfGlxasxssW3sb5FhDHJxcGCQENEMcnF17HRhegx2gXA8iFF2DInxewyJgX5ciPF0PJlheMyXkXwslYF/XJLhcqygUXccrUFgYJAw1xytQWh8qxFqzKgxbLylAW6soeFhnL6hUyy84VZcucFZnLaRW4yz4V4csQFQPM6BQpzMEUBgkBAynMwRRfzJYU'+
'mcxqFAYJAwKZzGoUwsxFFAYJAQLCzEUU48wpFAYJAQJGz78PZs+/DwYJAw1mz78PgM+XD5vPaA+4zzwP1s8ODxLQyw4y0KkOWNCJDp7QVg7G0DIO9NAHDibR2Q1j0aoNBgkBCGPRqg2N0ZwNwNGKDeHRgA0B0nQNGdJrDTzSWg1u0kwNBgkDBG7STA2b0jENx9IODdjS/AwGCQUC2NL8DMzS8QwGCQMDzNLxDNnS6Azh0uAMBgkFAuHS4Aza0tgM'+
'BgkDA9rS2Azr0scM/9KzDAYJBQL/0rMM89KqDAYJAwfz0qoMDNOYDCzTgAxE02sMV9NYDGPTSgxs00AMBgkFA2zTQAxX0y8MTNMmDAYJAwVM0yYMWtMTDGvT/At50+sLi9PXCwYJBQKL09cLdNPECwYJAwJ008QLgdO2CwYJBAKB07YLkNOnCwYJBgKQ06cLhdOdCwYJBQKF050Le9OVCwYJAwR705ULj9OAC6jTaQvA01ULBgkFAsDTVQu6008L'+
'BgkDBbrTTwvT0zgL79MiCwXUEAsg1P0KBgkEBSDU/Qo/1OcKXdTRCnHUxQp+1L4KBgkGAn7Uvgpr1KIKBgkEAmvUogp/1JcKBgkGAn/Ulwpx1IUKBgkEBXHUhQqN1HAKqNReCrzUUgrE1EwKBgkGAsTUTAq61D8KBgkEBrrUPwrP1C8K69QdCgbVCwoV1QEKG9X8CQYJBgIb1fwJB9XmCQYJBAYH1eYJHdXWCTHVxglJ1bYJWtWqCWbVogkGCQYC'+
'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'+
'DwQGBsO63fm2utP5q7rK+aO6xPmdur75mrq1+Q8EBQKaurX5mLqu+Q8EAwaYuq75qbqg+bi6lPnIuof51bp4+eS6aPkPBAUF5Lpo+e66Wfn5ukb5Ars0+Qu7I/kPBAYOC7sj+RK7E/kYuwX5Irvz+CK76/gfu934HbvZ+BS7yfgNu7z4Cbu0+Aa7q/gFu6T4B7uX+Am7fvgPBAQCCbt++EK7bfgODwYHGLxT+hK8SfoHvDv6ALwv+vq7I/r1uxf6'+
'7rsF+g4PBALuuwX6z7sL+g4PBgLPuwv6xbv/+Q4PBQXFu//5v7v1+ba75vmxu9r5sbvM+Q4PBAKxu8z5zLvG+Q4PBgXMu8b5z7u7+c+7rPnOu5350buE+Q4PBQjRu4T507t2+dO7afnUu1X50LtS+cy7PPnPuzj5zLsf+Q4PAwLMux/50Lsd+Q4PBQvQux35z7sI+ca79fi8u+H4sbvO+Ki7vPihu6n4m7uU+JW7fviRu2b4j7tO+A4PAQKPu074'+
'Qrtt+A4EBgVCu234PbtT+Di7Q/g0uzz4Lrsl+A4EBAIuuyX4NLsj+A4EBhQ0uyP4MbsW+DC7Bvguu//3Lbvv9yi74Pcmu9f3I7vM9yC7wfcbu673GLub9xO7kPcMu3v3BLtn9wG7Uff7ukv3+bo29/W6H/fluv/20rrb9g4EBQPSutv2w7q99rK6lvYiAQARIOKp6zHiU+tO4iHrbOLu6pziy+rN4qjqDOOE6kzjYOp940LqxOMk6g3kB+qA5OLp'+
'8uTL6WbltenK5YrpReZy6cLmXOkiAQIIwuZc6SvnNOmP5xzpKOjz6K7ox+j36KvoQumQ6MTpWOgjAQAKxOlY6IvpO+hL6TDo/+gk6KDoGuhP6AjoC+j257Tn2Oda573nA+ee5yMBAwID557nR+d25yMBBQlH53bnnudk5+HnR+eE6GrnG+mR55XpqucB6sLnWOrn58rq+eciIwIExOlY6AXqRugz6krofepE6CIjAQN96kToyeou6Mrq+eciAQUC'+
'yur550DrKOgiAQYEQOso6KnrRegI7FfoH+yH6CIBBAYf7IfooOyM6Cftk+io7ZToMO6H6LnueOgFAAAC0AfPDu4HxA4kJQYEnQvXDXsL9Q1iCw0OPws0DiQlBQM/CzQOGQtyDgkLjw4kJQMDCQuPDgkLqA4MC8AOJCUFCAwLwA4EC9UO6wrvDs8KCg+aCjAPZQpaD0IKcQ8aCoMPJCUDAhoKgw/uCbAPJAUFBO4JsA+9CakPmAmmD2AJmA8kBQMG'+
'YAmYD0sJhA8qCVkPEQk3D/gIFA/hCPMOJAUFBeEI8w6oCPwObggCDz4IBA/8BwcPJAUDAvwHBw/sB+QOJAUBAuwH5A7uB8QOCgABCDkOEg47DvcNOA7JDTEOeA0SDlIN9Q0rDe0N+wzlDcwMCgADAuUNzAzbDYAMCgABAtsNgAzLDUIMCgADA8sNQgy6Df4Lpw24CyUKBQM5DhIONw4qDj8OWQ4lCgMCPw5ZDl8OnA4lCgEHXw6cDnwOpw64DscO'+
'3A7XDv0O5A4uD/cOZA8KDyUKAwJkDwoPsA8lDyUKAQKwDyUP3g8uDyUKAwLeDy4PBBBEDwUKAwIEEEQPBxAtDwUKAQgHEC0PHBAWD1gQ/A6FEO0OuBDXDt4QuQ4NEZ0OMhF+DgUKAwYyEX4OVBFJDmQREg5zEdoNhBGvDZQRgw0lBQMQBBBED80PYw+VD4IPVw+XDygPoQ/aDrsPeg7cDyEO9Q/hDQQQmw0QEGUNFBANDQYQpwz2D0wM5A8oDN4P'+
'BQzcDyUFBQIFDNwPuQvtDyUFAwS5C+0PVwvlDzkL4w/vCt4PJQUFA+8K3g/FCuAPpgrvDyUFAwSmCu8PZArXDykKwQ/uCbAPGAYADhdAkRXOP84Vgz8KFqg/NBbOP10W9D+GFhxAsBZEQNkWbUACF/JAMhd6QWAXB0KNF1tC1heyQh4YGAYDD7JCHhhMQhcY50EPGIJBBxgdQf0XdUD2F88/7BdrP+8XCD/yF6Q+8xdBPvQXvT39Fzg9BBiuPBEY'+
'IzwcGBgGAQIjPBwYnDtbGBgGAwacO1sYDzuZGHw61RjjORAZRDlJGZ04gRkYBQUTnTiBGdU4LBkJOdcYOjmBGGg5LBgVOQ0YwzjuF3I4zhckOK0X1jeMF4s3axeBNzwXdzcNF2033hZkN68WWzeAFlI3URZKNyIWQTfzFRgFAwVBN/MVWje9FXI3hxWKN1EVoTccFRgeAROhNxwVzTfaFMY3uBS9N4YUrjcyFKA33hOsN6gTuDdyE8Q3PBPQNwYT'+
'ejfFEiY3gxLnNlgSqjYsEnE2DhJcNvMRUDa9ET02gREiNk4RGB4CDyI2ThEgNioRODbfEDk2tRA6NmgQMjZREBk2NBAYNg4QNDbuDyo2zw8qNqcPCzaPD/E1fg/ZNWQP0TU6DxgeAQrRNToP2TUJD901yg7eNYYO2TVMDt01Lw70NRMOAjb1DRI20A0rNq8NHgUFA6E3HBUwNx8VvzYiFR4FAxO/NiIVYTY5FeA1UxVdNWsVyjSCFTU0lxXTM60V'+
'cTPCFRMz0hW0MuEVJzIIFpgxLRYGMVEWqTBWFk0wWhbwL10Wki9gFjUvYhbYLmQWHgUFBdguZBZ+LlMWJS5CFs0tMBZ2LR4WHgUDBXYtHhbuLBUWZiwKFt8r/hVUK/YVHgUFIFQr9hXgKsgVuiqdFZQqchV1KicVVyrcFBMqvBTPKZwUjCl7FEspWhQKKTkUyigXFPoo1xMqKZYTPilBE1Ip7BJgKbcSbSmCEnopTRKGKRgSlinsEaUpvxG1KZMR'+
'wylmEdIpOhHhKQ4RPSrbEJgqqBDZKm8QMStAEIgrERDdK+EPHgUBA90r4Q8bLAYQWiwsEB4FAwNaLCwQrywUEAQt/A8eBQUDBC38Dz0t3A92LbsPHgUDA3Ytuw+1LaYP9C2QDx4FAQn0LZAPMS6lD24uug/RLuEPNS8IEGMvJRCSL0IQwi9eEPEvexAeBQUO8S97ED8wORCLMPcP1jC0D+gwhg/6MFgPCzEqDxwx/Q4vMaoOQjFYDkQxIQ5FMeoN'+
'TDGmDVIxYQ0FCwEEsCWgBQsmogVmJqMFwSalBQULAwLBJqUF+SbMBQULBQX5JswFLicKBmMnSAaCJ3oGoSerBgULAwOhJ6sG2yfHBhYo4wYFCwELFijjBk4o5gaHKOkGvyjrBvgo7QZWKe8GtCnxBhIq8gZvKvIGzSrzBisr8gYFCwMDKyvyBmAr+waVKwQHBQsEBZUrBAfKKwwH/ysUB0MsJAeILDQHJgsEAogsNAeyLFsHJgsDA7IsWwflLI4H'+
'HS2xByYLAQMdLbEHcC2+B8MtygcmCwMDwy3KB+Yt8QcKLhgIJgsFAgouGAgdLmYIJgsDAh0uZghILqMIJgsBAkguowh4LpgIJgsDAngumAi6LrMIJgsBA7ouswjkLpMIDS9zCCcFAQOwJaAFrSXTBakl6gUDBQMEqSXqBaolBAatJUAGryWABgMFAQivJYAGryXQBqolBgeiJU8HlyWVB4Il1Ad6JSoIeCV4CAMFAwt4JXgIeCW7CHcl/gh9JUgJ'+
'jCWQCZ8l0Qm6JQUK2yVFCvElegoHJqQKEybSCgMFAQITJtIKByb4CicDAAkMJLcCFiR5AiYkOgIzJPUBSiS2AWskdAGfJDEB4ST2ABol0gAnBAAEGiXSAFIlvACJJZUAlCWHAAsEABSUJYcApiVwAMMlTADlJQwACSbJ/zEmg/9MJl3/ZiY2/58m9v7RJrX+8CaL/g4nYv40Jy7+Xyfu/Zcnqv3KJ3D9BSgw/U4oBv2IKO782ijP/AUmBQmILDQH'+
'cCxeB1gsiQc/LLMHJyzeBw4sCAj2KzMI3StdCMQrhwgFJgMGxCuHCG4rqQgXK8oIwCrqCGgqCgkQKioJBSYFGhAqKgnZKWUJoimhCWop3AlMKRQKLilMChYpmAr+KOQKFSkRCywpPwuCKW0L2SmbCzQquQuQKtUL7CrxC0krDAxxKzUMmiteDJsrmQydK9QM2ysTDRssUA09LHcNYCydDaQsnA3oLJsNBSYDAugsmw03LV0NBSYBBzctXQ2ELR8N'+
'0C3hDPwtuQwnLpIMUi5qDHwuQgwFJgMCfC5CDMMuMAwFJgUDwy4wDAUvQwxHL1YMBSYDBUcvVgyBL1QMvC9RDPYvTgwwMEsMGgcEAiXkbPdk5IP3GgcDAmTkg/ei5Jr3GgcFC6LkmvcB5Zr3X+Wa95PlmvfG5Zr3+eWa9yzmmvdx5p73t+ah9/LmpPcu56f3GgcBFy7np/dA5+T3Uuch+EfnYfg856H4JufT+BDnBPkO5y75xuY0+XLmUflN5nf5'+
'J+ad+fLl3fm+5Rz6quVT+m/lhfo15bf6B+XF+trk0vqc5On6XeT/+h3kFvvc4y37GgcDA9zjLfuf4yb7YeMf+xoHBQZh4x/7J+Pa+u3ilPq84lb6iuIY+lji2vkJBgQCltWPCIzVlAgJBgYHjNWUCJXVogic1awIm9W0CKfVxAi11dUIudXfCCgJBgaW1Y8IjdWBCILVdAh51WoIctVhCG7VVwgoCQQCbtVXCH/VTQgoCQYHf9VNCHXVOwhr1S8I'+
'YdUiCFnVGghS1RAIUNUICCgJBAJQ1QgIWdUCCCgJBgZZ1QIIV9X4B0zV6AdG1eIHR9XeBz/V0wcoCQQDP9XTB1zVvQd21asHKAkGAnbVqwd21aMHKAkEA3bVoweb1ZIHvNWCBygJBgK81YIHudV3BygJBAi51XcH4tVmBwDWXgcZ1lQHNNZJB0zWQwdj1j4HgNY8BygJBgWA1jwHfNYkB3nWFAd41goHedYBBygJBAJ51gEHwdb8BgYoAgqW1Y8I'+
'qNWICMXVfAjX1XkI59V+CPnVfggN1n8II9Z/CC/Wfwg/1oQIBigAEj/WhAhC1nwIR9Z0CEzWZAha1lMIYdZMCGTWRghs1kAIctYkCHHWEAhy1vsHddbkB33WyAeM1qwHndaUB7LWfAfF1moH49ZUBygXAgXB1vwGydYWB9DWLAfZ1j8H49ZUBx0mAwJ+L6UJZi/ACR0mAQdmL8AJQi+hCRcvXgkELxAJBy/SCAsvnAgNL3MIHQsACw0vcwgCL0gI'+
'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'+
'HSAEAm04EQaQOB0GHSAGBZA4HQaPOEwGlDhwBpA4ogaDOM4GHSAEAoM4zgahONoGHSAGDaE42gaNOPcGhzgKB4I4GQd/OCwHfDhUB3Y4cwd1OHgHWTi1B044twdIOMIHPTjbBzA4+gcdIAQCMDj6BxY4+AcdIAYLFjj4Bw04BQgDOBkI+DcwCPw3Ogj4N1QI8jd2COs3kQjcN6YIxTe+CLA32ggdIAUDsDfaCJI3/QjRN0IJHSAEAtE3QgkQOIcJ'+
'FQkGB2lDw/pbQ8H6TkO8+kBDs/otQ6j6CkOh+upCnfoVCQQC6kKd+upCgfoVCQYQ6kKB+t5CgPrHQn/6qEJ/+qhCjvp3Qov6TkKN+k5CmvpCQpv6MkKb+htCnPobQqv6B0Ks+u9BrfraQbD63EG5+hUJBQLcQbn6sEG5+hUJAQOwQbn6TEGr+udAnvotFQYH7kNr+exDTPneQyv51kMY+ctD/Pi9Q+D4rUPD+C0VBAKtQ8P4v0PE+C0VBg2/Q8T4'+
'wUOr+MFDlPjAQ374v0Np+LxDUvi4Qzv4tkMn+LdDCvi6Q/L3ukPc97pDzfe6Q773LRUEArpDvvcERL33LRUGBAREvfcERKj3A0SS9wFEePctFQUCAUR49/5DUPctFQYC/kNQ9/tDN/cVBAQDXEPy9n5D/faYQwP3FQQGAphDA/epQxX3FQQEAqlDFffRQxX3FQQGAtFDFff7Qzf3LhUGEmlDw/p6Q6f6iEOM+pZDa/qiQ1X6pkNF+qlDO/quQy76'+
'sUMl+rRDHPq3QxX6uEMN+rtDAPq/Q/j5wkPy+chD6/nKQ+j5zEPe+S4VBALMQ975vEPW+S4VBgq8Q9b5xUPI+clDvfnNQ7H5wkOm+c9DjvnXQ4P53EN5+eNDcPnuQ2v5Li0EAu5Da/kqRIj5Li0CAipEiPlRRGn5Li0EAlFEaflnRHX5Li0CAmdEdflzRHb5Li0EAnNEdvmCRIH5Li0CBYJEgfmNRIL5mUSF+bVEiPnSRIn5BC0GCNJEifnSRH35'+
'z0Ru+ctEYPnHRFP5xERE+b9EJvm9RAz5BC0EAr1EDPniRAr5BC0GFOJECvniRPT43kTq+NhE4PjWRNj41US7+M5Er/jGRJ/4vkSS+LhEjPi2RIT4tURz+LBEaPipRF34lERJ+JVEMviXRB34r0Tx98xEu/elRKL3BC0EA6VEovdzRIH3MkRX9wQtAgIyRFf3+0M39y4EAgLSRIn55kSH+S4EBAvmRIf590SI+QNFifkPRYr5GEWK+R9FjPkoRYz5'+
'MUWO+TdFjvk/RY35TUWN+S4EBgJNRY35TUWi+S4EBAJNRaL5R0Wi+S4EBgJHRaL5TEWr+S4EAgJMRav5X0Wq+S4EBApfRar5bEWp+XVFqfl8Rar5iUWv+ZFFsfmZRbX5pEW1+bBFtvm5Rbf5LgQGA7lFt/m8RcL5wEXK+S4EBATARcr55kXT+Q1G2/kpRuD5LgQDAylG4PlFRuP5yrnu+QkuBgJpQ8P6mUO7+gkuBQKZQ7v610O4+gkuBgbXQ7j6'+
'8kPP+ihExPo6RMP6RkTF+lJEy/oJLgUCUkTL+ntE1PoJLgYDe0TU+p5Ey/q7RML6CS4CArtEwvrCRKz6CS4GBMJErPraRKn6/kSj+iFFl/oJLgQJIUWX+jVFjfpORYP6i0Vp+rdFVvrtRTr6E0Yn+jtGDvrKue75CQQEAsq57vnoue/5IQQEAui57/knuv75IQQDBCe6/vleugT6l7r8+c+67PkhCQMEHbtJ+ui6RfqzukH6kbpH+iEJAQORukf6'+
'YLpo+i+6ifohCQYCL7qJ+iu6cfohCQQCK7px+h+6cvohCQYCH7py+g+6K/ohCQQCD7or+ve5KvohCQYC97kq+ui57/kvCQYETtNd90bTVPdG0zL3P9MC9y8JBAI/0wL3IdMA9y8JBgIh0wD3GNPy9i8JBAIY0/L2AtPs9i8JBgIC0+z2+9Lc9i8JBAL70tz22NLV9i8JBgTY0tX26tKs9uzSnvbk0pb2LwkEAuTSlva50oj2LwkGArnSiPaz0nr2'+
'LwkEArPSevae0nL2LwkGA57Scvaa0mj2ptJL9i8JBAKm0kv2f9Ir9i8JBgl/0iv2jdIS9q3S+fXH0tv14NLA9ffSqfUK05z1Q9OQ9X7TifUvCQQDftOJ9Z/Th/Xe04X1LwgGAt7ThfXh05D1LwgEAuHTkPX804j1LwgGBfzTiPX+06H1/NO89f3T1PUC1N/1LwgEAgLU3/UJ1N/1LwgGAgnU3/UK1O31LwgEAgrU7fUT1O31LwgGBxPU7fUU1Pj1'+
'HNT69RvUBPYZ1BH2FNQo9hPUNvYvCAQCE9Q29kLUOfYvCAYGQtQ59kLUR/Y71F72NtRz9jTUivY21JX2LwgEAjbUlfZd1J32LwgGCF3UnfZY1K72UdS79k7U1fZN1OP2WtTv9kjUAvcr1Bb3LwgEAyvUFvcH1Cr349M/9y8IAgbj0z/3wNNS95/TW/eB0173bNNd907TXfcwCQYFPtSu8zzUl/M61IXzOtR18zHUXvMwCQICMdRe8xzUX/MwCQYG'+
'HNRf8xfUT/MW1DHzFNQR8xLU9PIO1NvyMAkCAg7U2/IE1NryMAkGCQTU2vIB1LjyCNSa8hbUgPIt1HXyWNRn8nzUXfKX1FXytdRL8jABBga11Evy09RO8ufUWfL61GbyENVy8ifVe/IwAQQCJ9V78lLVgvIwCAYJUtWC8lDVpPJR1cDyWNXW8kzV9fJD1Q7zWtUa82/VIvNX1T7zMAgCCFfVPvNB1VjzHdV18/PUiPPD1J3zkNSs82LUrPM+1K7z'+
'CAkGBN7ThfXR03P1z9NZ9c/TOvUICQQCz9M69dzTN/UICQYE3NM39d/TH/Xh0wP149Pq9AgJBALj0+r029Pq9AgJBgTb0+r02tPZ9NrTwfTg06v0CAkEA+DTq/Qb1Jz0U9SR9AgJBglT1JH0WdRy9FfURvRX1DX0VNQe9E/UCvRM1AX0RdTg80LUvfMICQQCQtS980TUvfMICQYCRNS98z7UrvMxCQYNIdgIASDYAQEg2PoAINj5ACDY8QAf2O8A'+
'H9jpACDY5wAh2NgAIdjWACHYygAg2MUAH9i+ADEJBAIf2L4AHti+ADEJBgIe2L4AG9iyADEJBAIb2LIADtivADEJBgIO2K8AEdiaADEJBAIR2JoADtiZADEJBgQO2JkAEtiIABDYhwAU2HoAMQkEAhTYegAS2HkAMQkGAhLYeQAW2HEAMQgGBRbYcQAg2HkALNh/ADrYhQBM2IwAMQgEAkzYjABS2IQAMQgGBFLYhABb2IsAYtiGAGnYjAAxCAQC'+
'adiMAG3YhwAxCAYEbdiHAHnYjgB92IsAh9iTADEIBAKH2JMAhdiXADEIBgKF2JcAkNimADEIBAKQ2KYAj9ioADEIBgKP2KgAldiuADEIBAKV2K4Aj9i3ADEIAgeP2LcAh9i/AH3YxgBx2M0AaNjSAGDY2ABZ2N8AMRcGBVnY3wBb2AUBRtgIATTYCAEh2AgBCRcGBCHYCAEd2BcBHtgYARzYIQEJFwQCHNghARrYIQEJFwYDGtghARXYMwES2EQB'+
'CAkGAhbYcQAQ2EcACAkEAhDYRwAT2EcACAkGBBPYRwAP2CUAC9gQAAjY//8XCAYCWdjfAHjY4AAXCAQCeNjgAHjY3AAXCAYFeNjcAIXY3QCw2NwAydjdAOnY3QAXCAQC6djdAOvY5gAXCAYE69jmAPnY4wAD2eMACtnjACIHAgR79IHq7fOW6lvzrurT8rrqIgcGA9Pyuur58pLqFvNW6iIHBAIW81bq1/JI6iIHAgLX8kjqffI76iIHAQJ98jvq'+
'5fFE6iIHAgPl8UTqm/Fv6jvxe+oiBwECO/F76uHwk+oiBwIL4fCT6n3wqeoe8MDqwO/Z6m/v9Oof7xDru+4x61nuU+vf7V3rYu1r68zsbusiBwQHzOxu6zXsaeue61nrJus3657qI+tI6hfr8ukL6yIHAwfy6QvrcekN69voEOtb6Anrz+f76nbn8Ood5+bqIgcFAx3n5uqx5tfqRebI6iIHAwxF5sjqrOXB6g3lveq15NHqdeTe6ifk8OrY4wTr'+
'e+Mt6xXjVeu04njrauKR6yDiqesyIgYGe/SB6mX0cOpb9GPqXfRS6l/0SOpa9EDqMiIEAlr0QOoo9DnqMiIGByj0Oeon9C7qJ/Ql6if0G+oo9BPqJ/QD6iL09OkyIgQCIvT06QD08+kyIgYEAPTz6f/z7en+8+fp/vPK6TIiBAL+88rpGfTL6TIiBgIZ9MvpIvSz6TIiBAIi9LPpO/Sz6TIiBgI79LPpQfSA6TIiBAJB9IDpV/SA6TIiBgJX9IDp'+
'WPQ+6TIiBAJY9D7pR/Q96TIiBgJH9D3pTfQI6TIiBAJN9AjpdPQG6TIiBgJ09AbpdfTB6DIiBAJ19MHoPfTB6DIiBgQ99MHoRfSW6FT0f+hw9GXoMiIEAnD0ZejM9GLoMiIDAsz0Yugu9WHoMiIGAi71Yegu9VLoMgEEAy71Uuh/9V3o0fVp6CIBBAO57njoJe9q6JHvXugiAQICke9e6OfvL+giAQYC5+8v6HHwUegiAQICcfBR6LvwKugiAQQD'+
'u/Aq6FTxFOjG8QXoIgEGA8bxBehm8i3o7/JK6CIBBQLv8kroW/Nn6CIBAwNb82fo4/Nd6GL0V+giAQQDYvRX6Mb0VOgu9VLoMgcADtH1aeg19pPocvbN6KH2/Oiy9kXpk/aS6Yn2q+la9tfpLfYD6vT1MOqv9VrqdfVt6jj1e+rP9ITqMgcEAs/0hOp79IHqCgMCBIYXIAeeF1gHtxeLB9EXvQcKAwQF0Re9B+sX5wcFGBAIKRhBCEIYXwgKAwIC'+
'QhhfCEUYoAgKAwQHRRigCGoYvwiQGNwI2xgQCRwZQQlBGWQJZxmGCQMKAgWGFyAHdhfSBnIXhwZsF04GZxcVBgMKBANnFxUGTBf0BTUX0gUDCgYCNRfSBQ8X5QUDCgQCDxflBeMWuQUDCgYC4xa5Bb0W1AUDCgQCvRbUBaYWtAUDCgYEpha0BXQWugVEFroF+xW2BQIKBgr7FbYF9RW4BfIVtgXmFbgFzhW9Bb8VwAW7FbwFrBXBBZgVxwWHFc0F'+
'AgoEAocVzQWBFb8FAgoGBIEVvwV4FcEFYRXIBU8VzwUCCgQDTxXPBUsVxAVFFbYFAgoGCEUVtgU/FbgFORW7BTUVvAUxFb0FKxW/BScVwQUfFcUFAgoEBB8VxQUaFboFERWpBQoVmwUCCgYFChWbBQYVnAXuFKQF2BSrBcoUsAUCCgQCyhSwBckUrgUCCgYEyRSuBcAUsAWrFLYFmhS8BQIKBAKaFLwFkxSwBQIKBgSTFLAFhxS0BW4UugVeFL0F'+
'AgoEB14UvQVKFJsFOBR7BSUUVwUZFEIFDhQvBQUUIAUCCgYEBRQgBfQTJwXcEzAFyhM4BQIKBALKEzgFwRMqBQIKBgPBEyoFsxMvBacTMwUCCgQDpxMzBaETKwWZEyAFAgoGBJkTIAWOEyUFeRMtBWgTMwUCCgQDaBMzBV8TJQVTExUFAgoGAlMTFQVPExgFAgoEA08TGAVHEwoFQBMABQIKBgNAEwAFKxMFBRgTCwUCCgQCGBMLBRAT/QQCCgYE'+
'EBP9BAYT8gT5EvUE7RL5BAIKBALtEvkE4xLpBAIKBgTjEukE2xLsBM4S8ATFEvMEAgoEA8US8wS/EuoEthLeBAIKBgO2Et4EqxLhBJ0S5AQCCgQDnRLkBJcS3ASSEtUEAgoGA5IS1QR8EtsEbBLeBAIKBAJsEt4EaRLUBAIKBgNpEtQEYRLXBFsS2AQCCgQDWxLYBFUSzgRNEsUEAgoGA00SxQRAEskEMhLNBAIKBAMyEs0EKxLEBCMSuQQCCgYD'+
'IxK5BBcSvgQMEsEEAgoEAwwSwQQHErsEAxK2BAIKBgQDErYE6RG6BNURvwTUEcAEAgoEA9QRwATQEbcEyBGuBAIKBgPIEa4EvxGyBLURtQQCCgQCtRG1BLARsAQCCgYIsBGwBJ4RsASLEbEEiBGyBH4RsgRjEbEENRGxBA0RsQQCCgUDDRGxBLwQnARrEIYEAAoFEloPbwcrD5kHAA/HB+AO9wfWDjYIxw6ICKoOyQh4DhMJSQ48CTkObQkoDp8J'+
'Fw7KCQUO9AnjDSAKwA1LCqANeQp/DaYKYg3lCgAKAwViDeUKcw0ZC4QNTguWDYMLpw24CwoABQZaD28Hdw8yB58PAwfBD78GuQ+PBrEPXgYKAAMCsQ9eBn8PKQYKAAUFfw8pBooP6gWjD8AFvA+WBd0PXgUKAAMC3Q9eBakPKQUKAAUEqQ8pBdMP7AT2D8UEGRCdBAoAAwIZEJ0ERRDDBAoABQJFEMMEaxCGBCQAABTuB8QOHAh+DlUITw5wCCYO'+
'jQgJDr4I9g3vCNgNJAmrDVMJhw2bCWoN/glhDVcKXA2jCmoN0AqPDfUKnw0gC7kNPgvLDVsL0g13C9cNnQvXDSUAAAudC9cNzgu7DQcMqw02DJsNZgyHDZEMeQ3DDG8N7gxlDS4NZg1NDXsNeg2XDSUAAwV6DZcNog21DdAN1Q37DfENOQ4SDgIABQ5rEIYEMBBsBBAQMQTvD/cDzQ/UA6sPsQOLD4sDaw9mA0wPPgMsDxYDCA/pAuQOvALJDogC'+
'rg5UAgIAAwKuDlQCaw5UAgIABQNrDlQCTA4kAi0O9QECAAMJLQ71AfoN/gHIDQcClQ0QAmINGQIvDSIC/AwqAsoMMwKXDDwCAgAFA5cMPAJnDP4BOAzAAQIAAwI4DMAB5wuoAQIABTDnC6gB6AtgAegLGQEhDAkBWgz4ACgMxAD3C5AA0QtLAKsLBgCTC8H/ewt9/2ELS/9HCxn/SwvH/k8LdP5wCzj+kQv9/ZALzv2QC579vQtZ/ekLFP0gDAX9'+
'Vwz2/IwM0PzADKn87gyg/BwNlvw2DUD8UA3r+48Nsft0DWz7WQ0n+08N2/p2DZb6nQ1R+pENEfqEDdH5og2f+cANbfnADTT5wA36+IQN1PhjDbP4Qg2S+CENcfgADVD4+Az99+8MqvcCAAMF7wyq98AMm/eQDIz3YAx+9zEMb/cCAAEFMQxv9wEMYffRC1P3oQtF93ELN/cCAAMFcQs390QLB/cYC9f26gqn9r0KePYCAAUFvQp49scKS/bSCh/2'+
'3Arz9ecKxvUCAAED5wrG9aUKqfVkCov1AgADA2QKi/VkCkT1Ywr99AIABQNjCv30ngrS9NkKpvQCAAMD2Qqm9PUKf/QSC1f0AAICEo0MpO3CDPXt9QxG7igNmO5YDenuiA0777UNju/hDePvDA448DUOjfBeDuLwhQ448awOjvFYDsXxBQ788bQNNfJjDW3yEw2n8gACBAUTDafyxQzh8ngMG/MrDFbz4AuR8wACAwTgC5HzlgvM80wLCfQSC1f0'+
'MxYDAgziaQME4osDMxYBAgTiiwP04aoDMxYCF/ThqgPk4cMDz+HeA7rh8gOo4QMEkOETBHvhHwRx4SYEXeEoBD7hKQQn4SIEFeEYBA3hEgT54BME2eAPBLbgBwSc4AMEgOD3A2jg7gNU4OIDPeDSAy3gvwMb4LADMxYBEhvgsAPw37AD2d+3A8TfwAOo39EDkt/bA3/f7QNm3/0DRt8IBCnfFQQG3x4E5d4jBMDeKQSh3icEhN4hBGveGQRP3g8E'+
'J94ABAgzBAVH4d4CPeHdAibh3AIM4doC9eDTAggzAwP14NMC4uDOAs/gzAIIMwQDz+DMArbgxgKn4MkCCDMCA6fgyQKc4NICiuDeAggzAQKK4N4Ce+DmAggzBQJ74OYCcuDgAggzBgNy4OACZ+DZAljg0gIIMwQGWODSAkzgzQI64MYCK+DCAiLgwAIS4MICCDMGAxLgwgID4LoC/t+3AggzBAL+37cC79+5AggzAgbv37kC7N+9AuTfwALd38kC'+
'1t/VAsff2gIIMwQEx9/aArrf2wKz39gCrd/YAggzAgOt39gCp9/aAqHf4QIXMwARod/hAo3f9wJ93xEDcN8ZA1jfJANA3zIDL98+AyDfTwMG32AD695tA8jefgOm3o0Dj96YA3HergNU3sgDO97iAyfeAAQbCAARR+HeAkHh0wI84cYCPeG/AkLhvAJM4bYCUuGtAlzhpAJg4ZoCZuGQAm7higJ14YYCeeF6AnvhcAJ/4WQCg+FdAofhWQIzGwME'+
'R+HeAnHh7wKH4fwCpeEPAzMbAQKl4Q8Dt+EhAzMbAwO34SEDy+ErA93hMwMzGwED3eEzA/XhTAMM4mkDFhsAGAziaQMK4oYDCeKqAwri0AMV4vEDIuIJBDXiIQRK4jUEWuJVBHXicwSP4ogEqOKYBMjipwTo4rIE+eLGBBLj1wQl4/oEPeMaBV7jMQWE4zkFteM9BfDjQwUx5EYFSeRABRYbBAJJ5EAFZuQzBRYbBQJm5DMFduQkBRYbAwJ25CQF'+
'luQNBRYbBQmW5A0FtuTzBNHk3QTp5MIECuWgBCflfwRK5V0EZ+U5BHTlGgQbBwMHIOC8/j7guf5e4Lr+h+DN/qvg4P7U4Pj+8uAJ/xsHAQny4An/DuEc/yvhOf9F4XL/XOG1/3Xh6f+H4Q8ApeE7AMvhWgAbBwMDy+FaAPThbgAX4oAAGwcBAhfigAA34pcAGwcDAjfilwBR4qIAGwcBB1HiogBn4sEAieLkAJ/i+gDB4hcB3eIuAfbiSQEbBwMC'+
'9uJJAQ7jVgEbBwEFDuNWAR/jZAEr434BLuOOAUHjoQEbBwMDQeOhAVvjrwFv47kBGwcBBG/juQGE49oBk+PuAaHjAAIbBwMCoeMAAr3jDgIbBwEMveMOAszjKgLR40MC2ONdAujjcgLq44cC6+OcAtvjvwLZ49AC2uPcArzj9QK04wIDGwcDA7TjAgPH4w4D1+MWAxsHAQTX4xYD6eMrA/XjNAP+40IDGwcDA/7jQgMW5E0DL+RZAxsHAQMv5FkD'+
'PORiA0zkcQMbBwMDTORxA1/keAN15IUDGwcBB3XkhQOE5JIDoOSrA7XkvgPG5NQD2eTmA+7k9AMbBwMG7uT0A/7k/AMO5QYELeUWBD3lGgRN5R4EGwcFAk3lHgRj5RsEGwcDAmPlGwR05RoEFgcDB3TlGgSi5SME4eUrBAzmKgQ85ikEZ+YmBJDmJAQWBwUCkOYkBJzmHgQWBwMEnOYeBM3mFwTr5hwEDOcdBCoLAAJjMasARjFkACopAAJGMWQA'+
'YzGrACoLAAJGMWQANTETACopAAI1MRMARjFkAAkBBAJMRlLmALo55g0JAAJARlzxw7mh8QYJAAIxRrsTALq6Ey4EAwJFRuP5yrnu+QkuBAI7Rg76yrnu+Q==')
const atlas='data:image/webp;base64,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'
const img=new Image()
let pixels
img.onload=()=>{
 const c=document.createElement('canvas')
 c.width=img.width;c.height=img.height
 const g=c.getContext('2d')
 g.drawImage(img,0,0);pixels=g.getImageData(0,0,c.width,c.height).data
 active?.paint()
}
img.src=atlas
const rad=Math.PI/180,TAU=2*Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),wrap=x=>((x+540)%360+360)%360-180
const esc=x=>String(x).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const xyz=(lon,lat)=>[Math.sin(lon*rad)*Math.cos(lat*rad),Math.sin(lat*rad),Math.cos(lon*rad)*Math.cos(lat*rad)]
function distance(a,b){
 const r=Math.sin((a[1]-b[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin((a[0]-b[0])*rad/2)**2
 return 12742*Math.asin(Math.sqrt(Math.min(1,r)))
}
const codes=Object.keys(names),lines=[]
let cursor=0
const byte=()=>paths.charCodeAt(cursor++),coord=()=>((byte()|byte()<<8)<<16>>16)/100
while(cursor<paths.length){
 const a=codes[byte()],b=codes[byte()],type=byte(),n=byte(),points=[]
 for(let i=0;i<n;i++){const lon=coord(),lat=coord();points.push({lon,lat,v:xyz(lon,lat)})}
 lines.push({a,b,type,group:[0,1,1,2,2,3,3][type],points})
}
const colors=['#ff765a','#ffb454','#d798ff','#59e3df'],rock=['#a8dabe','#eb7743','#ffb529','#fff7b3']
const labels={PA:[-164,1],NA:[-104,52],SA:[-49,-16],EU:[69,51],AF:[13,17],AU:[134,-24],AN:[-13,-78],NZ:[-94,-24],IN:[74,12],SO:[52,-21],PS:[134,18],SU:[108,3],CO:[-96,9],CA:[-76,15],AR:[46,23],OK:[151,54],SC:[-47,-58],JF:[-128,46],MA:[145,17],BU:[95,14],AM:[122,48],TO:[-174,-19],KE:[-178,-31],YA:[110,29],AT:[34,39],AS:[25,37]}
const sites=[
 ['Ring of Fire','ក្រវាត់ភ្លើង',-177,14,1],
 ['Japan Trench','ជ្រោះសមុទ្រជប៉ុន',143.8,38,2.35,0],
 ['San Andreas Fault','បំណាក់សានអាន់ដ្រេអាស',-121.7,36.98,3.1,2],
 ['Sunda Trench','ជ្រោះសមុទ្រស៊ុនដា',96.5,1,2.7,0],
 ['Himalayas','ភ្នំហិមាល័យ',85,27.3,2.35,1],
 ['Mid-Atlantic Ridge','ខ្នងភ្នំកណ្ដាលអាត្លង់ទិក',-34.8,35.2,2.2,3],
 ['Andes','ភ្នំអង់ដេស',-71.3,-22,2.1,0],
 ['East African Rift','ជ្រលងបាក់បែកអាហ្វ្រិកខាងកើត',31.6,2.5,2.1,3],
 ['Cambodia','កម្ពុជា',104.93,12.55,2.45],
 ['Cascadia','កាស្កាឌៀ',-125.37,44,2.8,0],
 ['Aleutian Trench','ជ្រោះអាលូស្យែន',-169.38,51.63,2,0],
 ['Tonga Trench','ជ្រោះតុងហ្គា',-173,-20,2.25,0]
]
const volcanoes=[['Yellowstone','យែលឡូស្តូន',-110.67,44.43,2.4],['Mount Fuji','ភ្នំហ្វូជី',138.73,35.36,2.2],['Iceland','អ៊ីស្លង់',-19,64.9,2.35],['Kīlauea','គីឡាវេអា',-155.29,19.42,2.45],['Merapi','មេរ៉ាពី',110.45,-7.54,2.35]]
function closest(lon,lat,group){
 let best=Infinity,hit
 for(const l of lines)if(group==null||l.group===group){
  for(let i=1;i<l.points.length;i++){
   const p=l.points[i-1],q=l.points[i],c=Math.cos(lat*rad)
   const x=wrap(p.lon-lon)*c,y=p.lat-lat,dx=wrap(q.lon-p.lon)*c,dy=q.lat-p.lat
   const t=clamp(-(x*dx+y*dy)/(dx*dx+dy*dy||1),0,1)
   const d=(x+t*dx)**2+(y+t*dy)**2
   if(d<best){best=d;hit={line:l,pt:[wrap(p.lon+t*wrap(q.lon-p.lon)),p.lat+t*dy]}}
  }
 }
 return hit
}
const coords=([x,y])=>Math.abs(y).toFixed(2)+'°'+(y<0?'S':'N')+' · '+Math.abs(x).toFixed(2)+'°'+(x<0?'W':'E')
let active=null
function mount(host,km,level){
 const ui=host.attachShadow({mode:'open'}),$=s=>ui.querySelector(s)
 const t=(en,kh)=>km?kh:en,name=row=>row[km?1:0],plate=code=>km?'ផ្លាក '+names[code]:names[code]+' Plate'
 const modes=[t('Plate globe','ផ្លាកផែនដី'),t('Earthquakes','រញ្ជួយដី'),t('Inside Earth','ក្នុងផែនដី'),t('Volcanoes','ភ្នំភ្លើង')]
 const kinds=[t('Subduction','ការជ្រមុជ'),t('Convergence','ការបុកគ្នា'),t('Transform','ការរំកិលកាត់គ្នា'),t('Spreading','ការបែកចេញ')]
 const layers=[t('Crust','សំបកផែនដី'),t('Mantle','ម៉ង់តូ'),t('Outer core','ស្នូលក្រៅ'),t('Inner core','ស្នូលក្នុង')]
 let mode=0,site=0,vol=0,depth=35,continental=true,choice=null,selected=null,labelsOn=true,pointsOn=true
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let playing=!media.matches&&!document.documentElement.classList.contains('sccStill'),visible=true,dirty=true,dead=false,anim,last=0,phase=0
 let lon=-177,lat=14,zoom=1,drag=null,hitList=[],eventHits=[],labelHits=[],pinHits=[],W,H,R,X,Y
 let reports=[],generated=0,busy=false,failed=false,weekly=false,controller,stamp=0,filter=0
 const button=(action,title,on,extra='')=>'<button type="button" data-act="'+action+'" '+(on==null?'':'aria-pressed="'+on+'"')+' '+extra+'>'+title+'</button>'
 const external=(url,text)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(text)+' ↗</a>'
 const list=(options,i,id,label)=>'<label class="field">'+label+'<select id="'+id+'">'+options.map((s,n)=>'<option value="'+n+'" '+(i===n?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'
 const dot=(col,s)=>'<span class="key"><i style="--ink:'+col+'"></i>'+s+'</span>'
 const section=(s,txt)=>'<h3>'+s+'</h3><p>'+txt+'</p>'
 const chip=s=>'<div class="kicker">'+s+'</div>'
 const link=(hash,text)=>'<a href="#learn/earth/'+hash+'">'+text+' →</a>'
 const tab=()=>modes.map((s,i)=>button('mode'+i,s,i===mode)).join('')
 ui.innerHTML='<style>'+css+'</style><section lang="'+(km?'km':'en')+'" aria-label="'+t('Interactive Earth','ផែនដីអន្តរកម្ម')+'"><header><div class="tabs">'+tab()+'</div></header><div class="grid"><div class="sky"><div class="view"><canvas tabindex="0" role="img" aria-label="'+t('Rotating Earth. Drag or use arrow keys. Use the menus below to explore.','អូស ឬប្រើគ្រាប់ចុចព្រួញ ដើម្បីបង្វិលផែនដី។')+'"></canvas><span class="badge"></span></div><div class="commands"></div><div class="legend"></div></div><div class="notes"></div></div><div class="lower"></div><details class="credit"><summary>'+t('Map, evidence & sources','ផែនទី ភស្តុតាង និងប្រភព')+'</summary><p>'+t('Plate boundaries are generalized. A boundary can span many faults. The orange belt follows selected Pacific margins. It is a guide to the Ring of Fire, not a single fault.','ព្រំដែនផ្លាកបង្ហាញជាទូទៅ។ ព្រំដែនមួយអាចមានបំណាក់ជាច្រើន។ តំបន់ពណ៌ទឹកក្រូចបង្ហាញក្រវាត់ភ្លើងជាគំនូសសង្ខេប។')+'</p><p>PB2002 · Peter Bird (2003), '+external('https://doi.org/10.1029/2001GC000252','plate model')+' · '+external('https://github.com/fraxen/tectonicplates','Hugo Ahlenius / Nordpil & csterling')+' · '+external('https://opendatacommons.org/licenses/by/1-0/','ODC-By 1.0')+' · '+t('Joined segments rounded to 0.01°','បង្គត់ដល់ 0.01°')+'. '+external('https://github.com/vasturiano/three-globe/blob/fe672d0d5cd1c501966e64eeb8014c3e1374ed76/example/img/earth-blue-marble.jpg','NASA Blue Marble · three-globe')+'</p><p>'+[external('https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php','USGS GeoJSON'),external('https://pubs.usgs.gov/gip/earthq1/where.html','USGS · Earthquakes'),external('https://pubs.usgs.gov/gip/interior/','USGS · Interior'),external('https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma','USGS · Mantle'),external('https://www.whoi.edu/oceanus/feature/melt-extraction-from-the-mantle-beneath-mid-ocean-ridges/','WHOI · Magma'),external('https://web.ics.purdue.edu/~braile/edumod/earthint/earthint.htm','Purdue · Earth layers'),external('https://www.nps.gov/yell/learn/nature/volcano.htm','NPS · Yellowstone'),external('https://www.usgs.gov/programs/vhp/about-volcanoes','USGS · Volcanoes')].join(' · ')+'</p></details></section>'
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),notes=$('.notes'),lower=$('.lower')
 const paint=()=>{dirty=true}
 const focus=(a,b,z)=>{lon=a;lat=b;zoom=z;paint()}
 const base=document.createElement('canvas'),bg=base.getContext('2d')
 let cache=null,cut=null
 function resize(){
  const rect=canvas.getBoundingClientRect()
  W=Math.round(rect.width);H=Math.round(rect.height)
  if(!W||!H)return
  const dpr=Math.min(devicePixelRatio||1,2)
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  X=W/2;Y=H/2+6;cache=null;paint()
 }

 // Inverse orthographic ray / sphere intersection. Cache the source latitude,
 // illumination and longitude offset per pixel while the globe turns.
 function surface(){
  if(!pixels)return
  const w=Math.min(780,Math.round(W*1.35)),h=Math.round(w*H/W),r=R*w/W,cy=Y*w/W
  const key=[w,h,lat,zoom,r].join('/')
  if(cache?.key!==key){
   base.width=w;base.height=h
   const im=bg.createImageData(w,h),u=new Int32Array(w*h),v=new Int32Array(w*h),light=new Float32Array(w*h),rim=new Float32Array(w*h)
   const sa=Math.sin(lat*rad),ca=Math.cos(lat*rad)
   for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k++){
    const x=(i-w/2)/r,y=(cy-j)/r,r2=x*x+y*y
    if(r2>=1)continue
    const z=Math.sqrt(1-r2)
    u[k]=Math.floor((Math.atan2(x,z*ca-y*sa)/TAU+1.5)*img.width)
    v[k]=clamp(Math.floor((.5-Math.asin(clamp(y*ca+z*sa,-1,1))/Math.PI)*img.height),0,img.height-1)*img.width
    light[k]=.54+.82*Math.max(0,z*.91-x*.36+y*.35)
    rim[k]=Math.pow(1-z,3.5)
    im.data[k*4+3]=255
   }
   cache={key,im,u,v,light,rim}
  }
  const {im,u,v,light,rim}=cache,data=im.data,shift=Math.round(lon/360*img.width)
  if(cache.shift===shift){ctx.drawImage(base,0,0,W,H);return}
  cache.shift=shift
  for(let n=0,p=0;n<u.length;n++,p+=4){
   if(!data[p+3])continue
   const k=(v[n]+(u[n]+shift)%img.width)*4,l=light[n],f=rim[n]
   data[p]=pixels[k]*l+33*f
   data[p+1]=pixels[k+1]*l+6+161*f
   data[p+2]=pixels[k+2]*l+12+220*f
  }
  bg.putImageData(im,0,0)
  ctx.drawImage(base,0,0,W,H)
 }
 const ellipse=(x,y,r,b=r)=>{ctx.beginPath();ctx.ellipse(x,y,r,b,0,0,TAU)}
 function path(pts,color,width){
  ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 const lightbox=(x,y,s,color,sz=12,force=false)=>{
  ctx.font='bold '+sz+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  const w=ctx.measureText(s).width+14,h=km?25:21
  x=clamp(x,w/2+4,W-w/2-4);y=clamp(y,h/2+4,H-h/2-4)
  if(!force&&labelHits.some(b=>Math.abs(b.x-x)<(b.w+w)/2+4&&Math.abs(b.y-y)<h+2))return
  const box={x,y,w,h};labelHits.push(box)
  ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,7);ctx.fillStyle='#041927dd';ctx.fill()
  ctx.strokeStyle=color+'83';ctx.lineWidth=.85;ctx.stroke()
  ctx.fillStyle=color;ctx.fillText(s,x,y+.5)
  return box
 }
 function sphere(){
  const u=Math.sin(lon*rad),v=Math.cos(lon*rad),s=Math.sin(lat*rad),c=Math.cos(lat*rad)
  function project([a,b,d]){
   const z=a*u+d*v
   return [X+(a*v-d*u)*R,Y-(b*c-z*s)*R,b*s+z*c]
  }
  const at=(lon,lat)=>project(xyz(lon,lat))
  const shown=([x,y,z])=>z>.035&&x>-6&&x<W+6&&y>-6&&y<H+6
  const ring=mode===0&&site===0&&!choice
  const strokes=[new Path2D(),new Path2D(),new Path2D(),new Path2D()],accent=new Path2D(),rim=new Path2D()
  for(const line of lines){
   const {points,group}=line
   let p=project(points[0].v)
   for(let i=1;i<points.length;i++){
    const next=points[i],q=project(next.v)
    if(p[2]>=0&&q[2]>=0&&(shown(p)||shown(q))){
     const mark=g=>{g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])}
     mark(strokes[group])
     if(choice?.line===line)mark(accent)
     const x=next.lon,y=next.lat
     if(ring&&group===0&&((x>91&&y>-49)||(x< -67&&y>-49&&!(x> -85&&y>13))))mark(rim)
     hitList.push({p,q,line,i})
    }
    p=q
   }
  }
  ctx.lineJoin='round';ctx.lineCap='round'
  const draw=(curve,color,width)=>{ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke(curve)}
  if(ring){draw(rim,'#ff411e42',18);draw(rim,'#fa4b256b',9)}
  for(const stroke of strokes)draw(stroke,'#031122ba',3.6)
  strokes.forEach((g,i)=>draw(g,colors[i],i===0?2.3:1.55))
  draw(accent,'#fff9c8',4)
  if(mode===1||mode===0&&pointsOn){
   for(const e of filtered().slice().sort((a,b)=>a.mag-b.mag)){
    const pt=at(...e.pt)
    if(!shown(pt))continue
    const [x,y]=pt,r=clamp(1.6+(e.mag-2)*1.02,2,9)
    ctx.fillStyle=e.mag>=5?'#ffad3d':'#fff096'
    ellipse(x,y,r);ctx.fill();ctx.strokeStyle='#412717';ctx.lineWidth=1.2;ctx.stroke()
    if(e.mag>=4.5){ellipse(x,y,r+2+(phase*7)%6);ctx.strokeStyle='#ffda757f';ctx.stroke()}
    eventHits.push({x,y,r,e})
   }
  }
  if(mode===3){
   volcanoes.forEach((row,i)=>{
    const p=at(row[2],row[3])
    if(!shown(p))return
    const [x,y]=p
    path([[x-8,y+6],[x,y-9],[x+8,y+6],[x-8,y+6]],'#fffbe1',2);ctx.fillStyle='#ff592e';ctx.fill()
    if(labelsOn||i===vol){const b=lightbox(x,y+24,name(row),'#ffe4a4',12,true);b.vol=i}
    pinHits.push({x,y,vol:i})
   })
  }
  const marker=mode===1?selected?.pt:mode===3?null:choice?.pt
  if(marker){
   const [x,y,z]=at(...marker)
   if(z>0){
    ellipse(x,y,10+Math.sin(phase*3)*2);ctx.lineWidth=2.5;ctx.strokeStyle='#fff';ctx.stroke()
    ellipse(x,y,3);ctx.fillStyle='white';ctx.fill()
    const text=mode===1?'M '+selected.mag.toFixed(1):site>0?name(sites[site]):kinds[choice.line.group]
    if(shown([x,y,z]))lightbox(x,y-26,text,'#fff5c8',12,true)
   }
  }
  if(ring){
   const p=at(-164,44)
   if(shown(p))lightbox(p[0],p[1],name(sites[0]),'#ffc394',W>440?13:11)
  }
  if(labelsOn){
   for(const [key,pt] of Object.entries(labels)){
    const [x,y,z]=at(...pt)
    if(z<(zoom>1.3?.08:.34)||x<14||y<35||x>W-14||y>H-15)continue
    if(marker&&Math.hypot(x-X,y-Y)<46)continue
    if(key==='PA'&&ring&&W<400&&lat>30)continue
    lightbox(x,y,plate(key),'#e0faff',W<460?10:12)
   }
  }
 }
 // Oblique diametral slice. The crust is expanded so it can be picked on phones.
 const bounds=()=>[1,continental?.939:.97,.545,.192,0]
 const which=r=>r>=bounds()[1]?0:r>=.545?1:r>=.192?2:3
 const crust=()=>continental?35:7
 const zone=()=>depth<crust()?0:depth<2900?1:depth<5150?2:3
 const depthStops=()=>[0,crust(),2900,5150,6371]
 // Opposite circulation in adjacent cells keeps a shared rising or sinking limb.
 // Sample the curved tracks once by distance so tracers do not stall at turns.
 const motionOK=()=>!media.matches&&!document.documentElement.classList.contains('sccStill')
 let flowing=motionOK(),clock=0,rate=1,tracks,trackKey='',flowFrame=0,streams=[]
 const speeds=[.5,1,2],amber='#ffe779',ice='#68edff',melt='#ff7396'
 function makeTracks(){
  tracks=[]
  const bottom=.545,top=bounds()[1],mid=(top+bottom)/2,span=(top-bottom)/2
  for(let j=0;j<6;j++){
   const sign=j%2?-1:1,angle=-Math.PI/2+(j+.5)*TAU/6
   const pt=(a,r)=>[X+R*r*Math.cos(a),Y+.77*R*r*Math.sin(a)]
   const pts=[],dist=[0],line=new Path2D()
   for(let i=0;i<=160;i++){
    const q=TAU*i/160,s=Math.sin(q),c=Math.cos(q)
    const a=angle-sign*.454*(1.34*c-.34*c*c*c),r=mid+span*.74*(1.39*s-.39*s*s*s)
    const [x,y]=pt(a,r)
    if(i){
     line.lineTo(x,y)
     dist.push(dist[i-1]+Math.hypot(x-pts[i-1][0],y-pts[i-1][1]))
    }else line.moveTo(x,y)
    pts.push([x,y])
   }
   line.closePath()
   const gradient=ctx.createLinearGradient(...pts[0],...pts[80])
   gradient.addColorStop(0,amber);gradient.addColorStop(.34,'#ffb451')
   gradient.addColorStop(.54,'#ffa779');gradient.addColorStop(.71,'#8fd9ff');gradient.addColorStop(1,ice)
   const sample=f=>{
    const d=(f-Math.floor(f))*dist[160]
    let a=0,b=160
    while(b-a>1){const m=(a+b)>>1;if(d<dist[m])b=m;else a=m}
    const k=(d-dist[a])/(dist[b]-dist[a])
    return [pts[a][0]+(pts[b][0]-pts[a][0])*k,pts[a][1]+(pts[b][1]-pts[a][1])*k]
   }
   tracks.push({line,sample,gradient})
  }
 }
 function circulation(){
  const key=[W,H,continental].join('/')
  if(key!==trackKey){makeTracks();trackKey=key}
  const scale=clamp(R/205,.69,1.35)
  ctx.save()
  ctx.lineJoin='round';ctx.lineCap='round'
  ellipse(X,Y,R*bounds()[1],.77*R*bounds()[1]);ctx.clip()
  ellipse(X,Y,R*bounds()[1],.77*R*bounds()[1])
  ctx.ellipse(X,Y,.545*R,.545*.77*R,0,0,TAU,true)
  ctx.fillStyle='#440e1d4f';ctx.fill('evenodd')
  for(const [j,{line,sample,gradient}] of tracks.entries()){
   ctx.lineWidth=9*scale;ctx.strokeStyle='#39182765';ctx.stroke(line)
   ctx.lineWidth=5.5*scale;ctx.strokeStyle=gradient;ctx.globalAlpha=.40;ctx.stroke(line)
   ctx.lineWidth=1.65*scale;ctx.globalAlpha=.93;ctx.stroke(line)
   for(let i=0;i<7;i++){
    const f=clock/10+i/7+j*.079
    ctx.strokeStyle=gradient
    for(let k=3;k>0;k--){
     ctx.globalAlpha=1-k*.21;ctx.lineWidth=(5.6-k)*scale
     const a=sample(f-.014*k),b=sample(f-.014*(k-1))
     ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
    }
    ctx.globalAlpha=1
    ellipse(...sample(f),2.35*scale);ctx.fillStyle='#fffdeb';ctx.fill()
   }
   for(const side of [0,.5]){
    const f=side+.010*Math.sin(clock*1.6),[x,y]=sample(f),a=sample(f-.012),b=sample(f+.012)
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));ctx.scale(scale,scale)
    ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-5,-6);ctx.lineTo(-2,0);ctx.lineTo(-5,6);ctx.closePath()
    ctx.fillStyle=side?ice:amber;ctx.strokeStyle='#251726';ctx.lineWidth=2.4;ctx.stroke();ctx.fill()
    ctx.restore()
   }
  }
  ctx.restore()
  // Magnified local melt at the top, separate from the solid-rock circuits.
  const top=Y-.77*R*bounds()[1],h=.077*R
  ctx.save();ctx.lineCap='round'
  const vent=[[X,top+h],[X+2*scale,top+h*.55],[X-1.8*scale,top+h*.32],[X,top-1]]
  path(vent,'#461329',11*scale);path(vent,melt,7*scale)
  ctx.setLineDash([3*scale,6*scale]);ctx.lineDashOffset=-clock*18*scale
  path(vent,'#fff7ee',3*scale)
  ctx.restore()
  const tx=X-.36*R,ty=Y-.97*R
  path([[tx,ty],[X-.08*R,ty],[X,top-3]],'#ffc2ca',1.25)
  const badge=lightbox(tx,ty,t('Magma','ម៉ាក់ម៉ា'),'#ffb3c5',W<460?10:12,true)
  badge.layer=1
  for(const s of streams)s.style.strokeDashoffset=String(-clock*32)
 }
 const flowText=()=>flowing?t('Ⅱ  Pause flow','Ⅱ  ផ្អាកចរន្ត'):t('▶  Play flow','▶  ចាប់ផ្ដើមចរន្ត')
 function setFlow(on){
  flowing=on;flowFrame=0
  const b=$('[data-act=current]')
  if(b)b.textContent=flowText()
  const near=$('[data-act=ridgePlay]')
  if(near)near.textContent=flowText()
 }
 function flowLegend(){
  return '<div class="keys">'+dot(amber,t('Hot rock rises','ថ្មក្តៅឡើង'))+dot(ice,t('Cooler rock sinks','ថ្មត្រជាក់ចុះ'))+dot(melt,t('Magma rises','ម៉ាក់ម៉ាឡើង'))+'</div><div class="tempo">'+t('Mantle convection over millions of years · simplified paths','ចរន្តក្នុងម៉ង់តូរាប់លានឆ្នាំ · គន្លងសាមញ្ញ')+'</div>'
 }
 function ridge(){
  const title=t('How can cooling rock start to melt?','ហេតុអ្វីថ្មកំពុងចុះត្រជាក់អាចចាប់ផ្តើមរលាយ?')
  const story=t('Beneath a mid-ocean ridge, hot mantle rock rises as plates spread. Pressure falls and the rock cools slightly. Its melting temperature drops even faster, so part of the rock melts. This is decompression melting.','នៅក្រោមខ្នងភ្នំកណ្ដាលមហាសមុទ្រ ថ្មក្តៅក្នុងម៉ង់តូឡើងពេលផ្លាកបែកចេញពីគ្នា។ សម្ពាធថយ ហើយថ្មចុះត្រជាក់បន្តិច។ សីតុណ្ហភាពរលាយរបស់ថ្មធ្លាក់លឿនជាង ដូច្នេះថ្មខ្លះរលាយ។ នេះជាការរលាយដោយការថយសម្ពាធ។')
  const note=t('Follow the pink paths. Buoyant magma separates from the mostly solid rock and rises through cracks. In the cooler crust it may solidify or erupt onto the seafloor.','មើលគន្លងពណ៌ផ្កាឈូក។ ម៉ាក់ម៉ាស្រាលបែកពីថ្មរឹង ហើយឡើងតាមស្នាមប្រេះ។ នៅក្នុងសំបកត្រជាក់ជាង វាអាចកករឹង ឬផ្ទុះចេញដល់បាតសមុទ្រ។')
  const veins=['M143 120 Q150 107 164 102 L174 85 168 75 180 64 180 34','M213 124 L202 99 184 92 174 85','M173 87 L198 72 210 56','M180 65 L160 60 153 49']
  const svg='<svg viewBox="0 0 360 180" role="img" aria-label="'+t('Magma rising beneath an ocean ridge between separating plates','ម៉ាក់ម៉ាឡើងក្រោមខ្នងភ្នំរវាងផ្លាកដែលកំពុងបែកចេញពីគ្នា')+'">'+
   '<defs><linearGradient id="geotherm" x2="0" y2="1"><stop stop-color="#2f1d2b"/><stop offset=".55" stop-color="#853425"/><stop offset="1" stop-color="#e96b20"/></linearGradient></defs>'+
   '<rect width="360" height="180" fill="url(#geotherm)"/><path fill="#154962" d="M0 0H360V60L259 51 203 33 180 35 157 33 101 51 0 60Z"/>'+
   '<path fill="#46505b" stroke="#94acae" stroke-width="1.4" d="M0 60L101 51 157 33 180 35 203 33 259 51 360 60V89L258 78 197 54 180 56 163 54 102 78 0 89Z"/>'+
   '<path fill="#ff983946" d="M111 143L155 84 179 76 203 84 249 143Z"/>'+
   '<path fill="#f4fffe" d="M139 23H93V28L77 20 93 12V17H139Z M221 23H267V28L283 20 267 12V17H221Z"/>'+
   veins.map(d=>'<path d="'+d+'" stroke="#5c162b" stroke-width="8"/><path d="'+d+'" stroke="'+melt+'" stroke-width="5"/><path class="meltStream" d="'+d+'" stroke="#fff2c6" stroke-width="2.6" stroke-dasharray="5 11"/>').join('')+
   '<path fill="'+amber+'" d="M175 166V125H166L180 106 194 125H185V166Z"/>'+
   '<text x="12" y="104">'+t('Less pressure','សម្ពាធទាប')+'</text><text x="12" y="164">'+t('More pressure','សម្ពាធខ្ពស់')+'</text><text x="290" y="74" text-anchor="middle">'+t('Cooler crust','សំបកត្រជាក់ជាង')+'</text><text x="347" y="164" text-anchor="end">'+t('Hot mantle','ម៉ង់តូក្តៅ')+'</text><text x="230" y="113" style="fill:#ffbfda">'+t('Magma','ម៉ាក់ម៉ា')+'</text></svg>'
  return '<div class="ridge"><div><div class="kicker">'+t('Ocean ridge · enlarged view','ខ្នងភ្នំមហាសមុទ្រ · រូបពង្រីក')+'</div>'+svg+button('ridgePlay',flowText())+'</div><div><h3>'+title+'</h3><p>'+story+'</p><p>'+note+'</p></div></div>'
 }

 function cutaway(){
  if(!cut||cut.kind!==continental){
   const c=document.createElement('canvas');c.width=c.height=760;const d=c.getContext('2d'),data=d.createImageData(760,760),a=data.data
   for(let i=0;i<760*760;i++){
    const x=(i%760-380)/380,y=((i/760|0)-380)/380,r=Math.hypot(x,y)
    if(r>1)continue
    const id=which(r),theta=Math.atan2(y,x)
    const n=Math.sin(theta*9+12*r+Math.sin(5*theta-r*22)*1.6)+Math.sin(17*theta+r*37)+Math.sin(55*x+32*y+3*Math.sin(21*x-14*y))*.55+Math.random()*.52
    const f=n*10+(1-r)*12-(x+y)*14,heat=(1-r)*85
    const rgb=id===0?[110+f,115+f,94+f]:id===1?[144+heat*1.7+f*1.55,44+heat+f,23+f*.45]:id===2?[245+f,100+heat+f*1.9,14+f]:[255,233+f,120+f+85*(1-r/.192)]
    for(let k=0;k<3;k++)a[i*4+k]=rgb[k]
    a[i*4+3]=255
   }
   d.putImageData(data,0,0);cut={kind:continental,c}
  }
  const b=bounds(),e=.77
  ctx.drawImage(cut.c,X-R,Y-R*e,2*R,2*R*e)
  for(let i=0;i<4;i++){
   ellipse(X,Y,b[i]*R,b[i]*R*e)
   ctx.lineWidth=i===zone()?3:1.35;ctx.strokeStyle=i===zone()?'#fffde8':rock[i]+'c4';ctx.stroke()
  }
  circulation()
  const k=zone(),ds=depthStops(),r=b[k]+(b[k+1]-b[k])*(depth-ds[k])/(ds[k+1]-ds[k])
  path([[X,Y],[X-.9877*R,Y+.1564*R*e]],'#fff7d87f',1.35)
  ellipse(X-.9877*r*R,Y+.1564*r*R*e,5+Math.sin(phase*3)*1.1);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#30170c';ctx.lineWidth=1.7;ctx.stroke()
  for(let i=0;i<4;i++){
   const s=(b[i]+b[i+1])/2,a=[-1.05,-.29,.12,1.08][i],x=X+s*R*Math.cos(a),y=Y+s*R*e*Math.sin(a)
   const ty=Y+R*[-.78,-.22,.095,.74][i],tx=W-(W>480?79:56)
   path([[x,y],[tx-32,ty],[tx,ty]],'#231713',3);path([[x,y],[tx-32,ty],[tx,ty]],'#fff7ea',1)
   ellipse(x,y,3.4);ctx.fillStyle='#fff';ctx.fill()
   const box=lightbox(tx,ty,layers[i],k===i?'#ffde8b':'#f7ffff',W>480?13:11,true)
   box.layer=i
  }
 }
 function draw(){
  if(!W||!H)return
  const inside=mode===2
  X=inside?W*.416:W/2;Y=inside?H*.57:H*.51
  R=inside?Math.min(W*.389,H*.496):Math.min(W*.463,H*.45)*zoom
  ctx.clearRect(0,0,W,H)
  hitList=[];eventHits=[];pinHits=[];labelHits=[]
  for(let i=0;i<115;i++){ctx.fillStyle='rgba(210,240,255,'+(.12+(i*47%19)/46)+')';ctx.fillRect((i*i*253.57+23)%W,(i*i*71.39+27)%H,i%3===0?1.7:1,1)}
  ctx.save()
  if(inside){
   ctx.beginPath();ctx.arc(X,Y,R,Math.PI,TAU);ctx.ellipse(X,Y,R,.77*R,0,0,Math.PI);ctx.closePath()
  }else ellipse(X,Y,R)
  ctx.shadowColor='#5ac7ff';ctx.shadowBlur=23;ctx.fillStyle='#114c78';ctx.fill()
  ctx.shadowBlur=0;ctx.clip();surface()
  ctx.restore()
  if(inside)cutaway()
  else{
   ellipse(X,Y,R);ctx.strokeStyle='#a6e2ffb8';ctx.lineWidth=1.5;ctx.stroke()
   sphere()
  }
  dirty=false
 }
 function frame(now){
  if(dead||!visible||document.hidden)return
  if(playing&&!drag&&now-last>=40){
   const dt=Math.min(.09,(now-last)/1000);phase+=dt;last=now
   lon=wrap(lon+dt*(mode===2?6:2.25));dirty=true
  }
  if(mode===2&&flowing&&now-flowFrame>=33){
   clock+=flowFrame?Math.min(.09,(now-flowFrame)/1000)*speeds[rate]:0
   flowFrame=now;dirty=true
  }
  if(dirty)draw()
  anim=requestAnimationFrame(frame)
 }

 function filtered(){return reports.filter(e=>e.mag>=filter)}
 function time(n){return new Date(n).toISOString().slice(0,16).replace('T',' ')+' UTC'}
 function status(){
  const stale=generated&&(Date.now()-generated>600000||generated>Date.now()+300000)
  const state=!generated?(failed?t('Feed unavailable','គ្មានទិន្នន័យ'):t('Connecting','កំពុងភ្ជាប់')):failed||stale?t('Earlier report','ទិន្នន័យចាស់'):t('Updated','បានធ្វើបច្ចុប្បន្នភាព')
  return '<div class="feed '+(generated&&!failed&&!stale?'ok':'')+'"><b>USGS · '+state+'</b> '+(generated?time(generated):'')+'<br>'+(weekly?t('7 days · M4.5+','៧ ថ្ងៃ · M4.5+'):t('24 hours · M2.5+','២៤ ម៉ោង · M2.5+'))+(generated?' · '+reports.length+' '+t('earthquakes','រញ្ជួយដី'):'')+' '+button('refresh',busy?'…':t('Refresh','ផ្ទុកឡើងវិញ'),null,busy?'disabled':'')+'</div>'
 }
 let retryTimer
 async function update(retried=false,manual=false){
  if(busy||dead||(!manual&&(document.hidden||!visible))||mode===2||mode===3)return
  clearTimeout(retryTimer)
  stamp=Date.now()
  const c=controller=new AbortController()
  busy=true
  const timer=setTimeout(()=>c.abort(),13000)
  if($('.feed'))$('.feed').outerHTML=status()
  try{
   const r=await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/'+(weekly?'4.5_week':'2.5_day')+'.geojson',{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache'})
   if(!r.ok)throw Error()
   const j=await r.json()
   if(c!==controller||dead)return
   if(!Array.isArray(j.features)||!Number.isFinite(j.metadata?.generated)||j.metadata.generated<=0||j.metadata.generated>8640000000000000)throw Error()
   const next=[]
   for(const f of j.features){
    const p=f?.properties,pt=f?.geometry?.coordinates
    if(p?.type!=='earthquake'||!Array.isArray(pt)||![p.mag,p.time,pt[0],pt[1],pt[2]].every(Number.isFinite)||Math.abs(pt[0])>180||Math.abs(pt[1])>90||p.time<0||p.time>8640000000000000)continue
    next.push({pt,mag:p.mag,time:p.time,place:String(p.place||coords(pt)),id:String(f.id),url:/^https:\/\/earthquake\.usgs\.gov\/earthquakes\/eventpage\/[a-z0-9_-]+/i.test(p.url)?p.url:''})
   }
   reports=next.sort((a,b)=>b.time-a.time);generated=j.metadata.generated;failed=false
   if(selected)selected=reports.find(e=>e.id===selected.id)||null
  }catch{if(c===controller&&!dead)failed=true}
  finally{
   clearTimeout(timer)
   if(c===controller&&!dead){
    busy=false
    if(failed&&!retried)retryTimer=setTimeout(()=>{if(c===controller)update(true,manual)},1750)
    if(mode<2){livePanel();paint()}
   }
  }
 }
 const intervals=setInterval(()=>{if(Date.now()-stamp>=57000)update()},60000)
 function quakes(rows,short=false){
  if(!generated)return '<p>'+t('Waiting for USGS reports. The plate map works without the feed.','រង់ចាំទិន្នន័យ USGS។ ផែនទីផ្លាកនៅតែប្រើបាន។')+'</p>'
  if(!rows.length)return '<p>'+t('No matching reports in this window. A quiet day does not mean a fault is inactive.','គ្មានទិន្នន័យក្នុងពេលនេះ។ ថ្ងៃស្ងប់ស្ងាត់មិនបញ្ជាក់ថាបំណាក់អសកម្មទេ។')+'</p>'
  return '<div class="events">'+rows.map(e=>button('event'+reports.indexOf(e),'<b>M '+e.mag.toFixed(1)+'</b><span>'+esc(e.place)+'<small>'+time(e.time)+' · '+e.pt[2].toFixed(1)+' km'+(short?' · '+Math.round(distance(choice.pt,e.pt))+' km '+t('away','ពីចំណុច'):'')+'</small></span>',e===selected)).join('')+'</div>'
 }
 function eventInfo(){
  if(!selected)return ''
  const e=selected,near=closest(...e.pt.slice(0,2)),d=Math.round(distance(e.pt,near.pt))
  return '<div class="detail">'+chip('M '+e.mag.toFixed(1)+' · '+coords(e.pt))+'<h3>'+esc(e.place)+'</h3>'+time(e.time)+'<p>'+t('Depth','ជម្រៅ')+' <b>'+e.pt[2].toFixed(1)+' km</b> · '+t('Nearest mapped boundary','ព្រំដែនជិតបំផុត')+' ≈ '+d+' km · '+names[near.line.a]+' / '+names[near.line.b]+'. '+t('Distance alone cannot identify the fault.','ចម្ងាយមិនអាចកំណត់បំណាក់បានទេ។')+'</p>'+(e.url?external(e.url,t('USGS event','ព័ត៌មាន USGS')):'')+'</div>'
 }
 function livePanel(){
  if(!$('.live'))return
  const el=$('.live'),scroll=el.querySelector('.events')?.scrollTop||0
  const focused=ui.activeElement?.dataset.act,held=focused?.startsWith('event')?ui.activeElement.textContent:''
  let s=status()+'<small>'+t('Checks every minute while visible. Reports may be delayed or revised.','ពិនិត្យរាល់នាទីពេលកំពុងមើល។ របាយការណ៍អាចយឺត ឬកែប្រែ។')+'</small>'
  if(mode===0&&choice){
   const near=reports.filter(e=>distance(choice.pt,e.pt)<=600).sort((a,b)=>distance(choice.pt,a.pt)-distance(choice.pt,b.pt))
   s+='<h4>'+t('Within 600 km of this point','ក្នុងរង្វង់ ៦០០ គម ពីចំណុចនេះ')+'</h4>'+quakes(near,true)
  }else if(mode===1)s+=eventInfo()+'<h4>'+t('Latest first','ថ្មីបំផុតមុន')+' · '+filtered().length+'</h4>'+quakes(filtered())
  if(failed)s+='<p>'+t('The latest update failed. Check your connection or open USGS.','មិនអាចទាញទិន្នន័យថ្មីបានទេ។ សូមពិនិត្យអ៊ីនធឺណិត ឬបើក USGS។')+'</p>'+external('https://earthquake.usgs.gov/earthquakes/map/',t('USGS map','ផែនទី USGS'))
  el.innerHTML=s
  if(held)Array.from(el.querySelectorAll('button')).find(b=>b.textContent===held)?.focus({preventScroll:true})
  if(el.querySelector('.events'))el.querySelector('.events').scrollTop=scroll
 }
 const boundary=[
  t('One plate dives beneath another. Their contact can lock, then slip in a large earthquake. Deeper earthquakes trace the cold descending slab. Water released from the slab helps the mantle above it melt.','ផ្លាកមួយជ្រមុជក្រោមផ្លាកមួយទៀត។ ផ្ទៃប៉ះអាចជាប់គាំង រួចរអិលបង្ករញ្ជួយដីធំ។ រញ្ជួយដីជ្រៅបង្ហាញផ្លូវផ្លាកចុះក្រោម។ ទឹកដែលផ្លាកបញ្ចេញជួយឱ្យម៉ង់តូខាងលើរលាយ។'),
  t('Plates push together. Compression shortens and thickens rock as thrust faults slip. Where two continents collide, mountains can rise without a chain of arc volcanoes.','ផ្លាករុញចូលគ្នា។ សម្ពាធបង្ហាប់ធ្វើឱ្យថ្មក្រាស់ និងកើតបំណាក់។ ការបុកគ្នានៃទ្វីបអាចបង្កើតភ្នំដោយគ្មានជួរភ្នំភ្លើង។'),
  t('Two sides slide sideways past each other. Friction can hold them together for years. A sudden sideways slip causes a mostly shallow earthquake. Little melt forms here.','ផ្លាកពីររំកិលកាត់គ្នា។ កកិតអាចចាប់វាជាប់ច្រើនឆ្នាំ។ ពេលរអិលភ្លាមៗ វាបង្ករញ្ជួយដីរាក់។ ថ្មរលាយតិចនៅទីនេះ។'),
  t('Plates separate. Stretching breaks shallow rock along normal faults. Hot mantle rises, pressure drops and part of it melts. At ocean ridges, cooling basalt builds new crust.','ផ្លាកឃ្លាតពីគ្នា។ ការទាញធ្វើឱ្យថ្មរាក់បាក់។ ម៉ង់តូក្តៅឡើងលើ សម្ពាធថយ និងថ្មខ្លះរលាយ។ បាសាល់ត្រជាក់បង្កើតសំបកថ្មីក្រោមសមុទ្រ។')
 ]
 const quakeWhy=t('Plates move a few centimeters each year. Friction locks parts of a fault, bending the rock around it. When stress exceeds the fault’s strength, the rock slips and releases seismic waves.','ផ្លាករំកិលពីរបីសង់ទីម៉ែត្រក្នុងមួយឆ្នាំ។ កកិតធ្វើឱ្យបំណាក់ជាប់ និងថ្មក្បែរនោះរងការបត់។ ពេលកម្លាំងលើសភាពធន់ ថ្មរអិលបញ្ចេញរលករញ្ជួយដី។')
 const quiet=t('Plate interiors usually deform more slowly. Cambodia lies on the Sunda Plate, away from the main ocean trench. Old faults can still slip inside a plate, and distant earthquakes can still be felt.','ក្នុងផ្លាក ថ្មប្រែទ្រង់ទ្រាយយឺតជាង។ កម្ពុជានៅលើផ្លាកស៊ុនដា ឆ្ងាយពីជ្រោះសមុទ្រធំ។ បំណាក់ចាស់ក្នុងផ្លាកអាចរអិល ហើយយើងក៏អាចមានអារម្មណ៍រញ្ជួយពីឆ្ងាយបានដែរ។')
 function plateNote(){
  if(!choice)return chip(t('Pacific Ocean','មហាសមុទ្រប៉ាស៊ីហ្វិក'))+section(name(sites[0]),t('Follow the glowing arc from New Zealand past Japan and Alaska to the Andes. Many oceanic plates sink along this belt. Locked faults produce earthquakes, and melting above sinking slabs feeds volcanoes.','តាមខ្សែភ្លឺពីនូវែលសេឡង់ កាត់ជប៉ុន និងអាឡាស្កា ទៅភ្នំអង់ដេស។ ផ្លាកមហាសមុទ្រជាច្រើនជ្រមុជនៅទីនេះ បង្ករញ្ជួយដី និងផ្គត់ផ្គង់ម៉ាក់ម៉ាដល់ភ្នំភ្លើង។'))
  const {line,pt}=choice
  if(site===8)return chip(coords(pt))+section(name(sites[site])+' · '+plate('SU'),quiet)
  const title=site>0?name(sites[site]):kinds[line.group]
  return chip(coords(pt))+section(title,dot(colors[line.group],kinds[line.group])+' · '+names[line.a]+' / '+names[line.b])+'<p>'+boundary[line.group]+'</p>'
 }
 const materials=[
  [t('Solid rock','ថ្មរឹង'),'2.7–3.0','0–1',t('Oceanic crust is thin and basalt-rich. Continental crust is thicker and often granitic. Together with rigid upper mantle it forms the lithosphere, which is divided into plates.','សំបកមហាសមុទ្រស្តើង សម្បូរបាសាល់។ សំបកទ្វីបក្រាស់ជាង និងមានថ្មក្រានីត។ សំបកនិងម៉ង់តូរឹងខាងលើបង្កើតលីតូស្វ៊ែរ ដែលបែងចែកជាផ្លាក។')],
  [t('Mostly solid silicate rock','ថ្មស៊ីលីកាតភាគច្រើនរឹង'),'3.3–5.6','1–136',t('Over millions of years, mostly solid rock flows. Hotter, less dense rock rises toward lower pressure. Near the surface it loses heat. Cooler, denser rock sinks toward higher pressure and heats up. This circulation transfers heat by convection.','ក្នុងរយៈពេលរាប់លានឆ្នាំ ថ្មរឹងអាចហូរយឺតៗ។ ថ្មក្តៅដែលមានដង់ស៊ីតេទាបឡើងទៅកន្លែងមានសម្ពាធទាប ហើយបាត់បង់កម្ដៅនៅជិតផ្ទៃ។ ថ្មត្រជាក់ដែលមានដង់ស៊ីតេខ្ពស់ចុះទៅកន្លែងមានសម្ពាធខ្ពស់ ហើយឡើងកម្ដៅវិញ។ ចរន្តនេះផ្ទេរកម្ដៅ។')],
  [t('Liquid iron alloy','លោហៈដែករាវ'),'9.9–12.2','136–329',t('Iron with nickel and lighter elements flows here. Motion of this electrically conducting liquid, organized by Earth’s rotation, sustains the magnetic field. Shear waves cannot travel through this liquid.','ដែក នីកែល និងធាតុស្រាលហូរនៅទីនេះ។ ចលនាលោហៈរាវចម្លងអគ្គិសនី រួមនឹងការវិលរបស់ផែនដី រក្សាដែនម៉ាញេទិច។ រលក S មិនឆ្លងកាត់រាវនេះទេ។')],
  [t('Solid iron alloy','លោហៈដែករឹង'),'12.8–13.1','329–364',t('Iron and nickel remain solid because extreme pressure raises the melting temperature. A representative estimate is 5,500 °C (9,932 °F). This solid ball is about 1,220 km in radius.','ដែកនិងនីកែលនៅរឹង ព្រោះសម្ពាធខ្ពស់បង្កើនសីតុណ្ហភាពរលាយ។ សីតុណ្ហភាពប្រហែល ៥៥០០ °C (៩៩៣២ °F)។ កាំនៃស្នូលរឹងប្រហែល ១២២០ គម។')]
 ]
 function depthInfo(){
  const i=zone(),[type,density,pressure,txt]=materials[i],ds=depthStops()
  $('#depth').value=depth
  $('#probe').textContent=depth.toLocaleString('en-US')+' km · '+Math.round(depth*.621371).toLocaleString('en-US')+' mi'
  $('.strata').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
  $('#layer').innerHTML=chip(type)+section(layers[i],ds[i]+' – '+ds[i+1]+' km · '+t('below the surface','ក្រោមផ្ទៃដី'))+'<p>'+txt+'</p><div class="metrics"><div>'+t('Density','ដង់ស៊ីតេ')+'<b>'+density+' g/cm³</b></div><div>'+t('Pressure','សម្ពាធ')+'<b>≈ '+pressure+' GPa</b></div></div><small>'+t('Approximate ranges across a layer, using continental pressure values.','ជួរប៉ាន់ស្មាននៃស្រទាប់ ដោយប្រើសម្ពាធក្រោមទ្វីប។')+'</small>'
  paint()
 }
 function volcanoText(){
  return [
   t('Northwestern Wyoming, USA, in Yellowstone National Park. The North American Plate moves over a hotspot. About 631,000 years ago, a huge eruption emptied part of the magma reservoir and the roof collapsed into a broad caldera. Today much of the reservoir is crystalline rock with some melt.','នៅភាគពាយ័ព្យរដ្ឋវ៉ៃអូមីង សហរដ្ឋអាមេរិក ក្នុងឧទ្យានជាតិ Yellowstone។ ផ្លាកអាមេរិកខាងជើងរំកិលលើចំណុចក្តៅ។ ប្រហែល ៦៣១០០០ ឆ្នាំមុន ការផ្ទុះធំបញ្ចេញម៉ាក់ម៉ា ហើយដំបូលស្រុតកើតជារណ្ដៅធំ។ សព្វថ្ងៃភាគច្រើនជាគ្រីស្តាល់លាយថ្មរលាយ។'),
   t('Japan sits above descending oceanic plates. Water released at depth promotes melting. Repeated lava and ash eruptions built Fuji’s steep cone.','ជប៉ុននៅលើផ្លាកសមុទ្រដែលជ្រមុជ។ ទឹកនៅជម្រៅជួយឱ្យថ្មរលាយ។ កម្អែ និងផេះជាច្រើនលើកបង្កើតភ្នំហ្វូជី។'),
   t('In Iceland, a hotspot overlaps the Mid-Atlantic Ridge. As the plates part, hot rock rises and partly melts under lower pressure. Lava often emerges from long fissures.','នៅអ៊ីស្លង់ ចំណុចក្តៅស្ថិតលើខ្នងភ្នំកណ្ដាលអាត្លង់ទិក។ ផ្លាកឃ្លាត ថ្មក្តៅឡើង និងរលាយព្រោះសម្ពាធថយ។ កម្អែហូរតាមស្នាមប្រេះវែង។'),
   t('In Hawaiʻi the Pacific Plate crosses a hotspot. Fluid basalt spreads far before cooling. Many flows build a broad shield volcano.','នៅហាវ៉ៃ ផ្លាកប៉ាស៊ីហ្វិកឆ្លងលើចំណុចក្តៅ។ បាសាល់រាវហូរឆ្ងាយមុនត្រជាក់ និងបង្កើតភ្នំភ្លើងរាងខែលធំទូលាយ។'),
   t('South of Java, an oceanic plate sinks beneath the Sunda Plate. Fluids help mantle rock melt. Sticky magma can trap gas and erupt explosively.','នៅខាងត្បូងកោះជ្វា ផ្លាកមហាសមុទ្រជ្រមុជក្រោមផ្លាកស៊ុនដា។ សារធាតុរាវជួយឱ្យម៉ង់តូរលាយ។ ម៉ាក់ម៉ាខាប់អាចឃាំងឧស្ម័ន និងផ្ទុះខ្លាំង។')
  ][vol]
 }

 function diagram(){
  const arc=vol===1||vol===4,ridge=vol===2
  const tag=arc?t('Subduction','ការជ្រមុជ'):ridge?t('Rift + hotspot','ការបែក + កម្ដៅ'):t('Hotspot','ចំណុចក្តៅ')
  const ground=vol===0?'M0 57L55 52L86 30L109 45L167 45L194 30L236 52L320 57':ridge?'M0 48L110 37L132 51L147 40L207 35L320 48':vol===3?'M0 57Q95 49 129 24L145 24Q190 48 320 57':'M0 57L76 56L131 11L145 11L202 56L320 57'
  return '<svg class="section" viewBox="0 0 320 168" role="img" aria-label="'+tag+'"><defs><linearGradient id="hot" x2="0" y2="1"><stop stop-color="#572941"/><stop offset="1" stop-color="#f5672b"/></linearGradient></defs><rect width="320" height="168" fill="#0d3651"/><path fill="url(#hot)" d="M0 64H320V168H0Z"/><path fill="#685552" stroke="#e0af76" stroke-width="2" d="'+ground+'V79H0Z"/>'+(arc?'<path d="M0 60L58 63Q86 75 185 162" stroke="#75d2ee" stroke-width="14" fill="none"/><path class="flow" d="M0 58L57 61Q86 74 184 160" fill="none" stroke="#154565" stroke-width="4"/><path class="flow" d="M124 100L150 76M139 115L163 86" stroke="#b4ffff" stroke-width="3"/>':'<path fill="#ffb22b" d="M102 168Q148 123 110 102Q138 77 167 102Q132 122 178 168"/>')+'<ellipse cx="138" cy="80" rx="34" ry="14" fill="#ff6f20" stroke="#ffdf48" stroke-width="3"/><path d="M138 84L132 62L140 '+(vol===0?46:ridge?47:vol===3?22:9)+'" stroke="#ff7025" stroke-width="9" fill="none"/><path class="flow" d="M138 84L132 62L140 '+(vol===0?46:ridge?47:vol===3?22:9)+'" stroke="#ffec88" stroke-width="4" fill="none"/><g font-size="13" fill="white" stroke="#1b1e30" stroke-width="3" paint-order="stroke"><text x="180" y="84">'+t('Magma','ម៉ាក់ម៉ា')+'</text><text x="10" y="151">'+tag+'</text><text x="206" y="24">'+(vol===0?t('Caldera','រណ្ដៅភ្នំភ្លើង'):t('Lava','កម្អែ'))+'</text></g><path d="M202 20L147 '+(vol===0?42:ridge?45:vol===3?23:11)+'" stroke="white"/></svg>'
 }
 const explain=[
  [t('Where do plates meet?','តើផ្លាកជួបគ្នាត្រង់ណា?'),quakeWhy,t('Why are some regions quieter?','ហេតុអ្វីកន្លែងខ្លះស្ងប់ជាង?'),quiet],
  [t('From fault to epicenter','ពីបំណាក់ទៅអេពីសង់'),t('The hypocenter is where the rupture starts underground. A dot marks the epicenter directly above it. Magnitude measures the size of the event. Depth, distance and soil change how strongly people feel it.','ចំណុចចាប់ផ្តើមបាក់ស្ថិតក្រោមដី។ ចំណុចលើផែនទីស្ថិតចំពីលើវា។ ម៉ាញីទុតបញ្ជាក់ទំហំរញ្ជួយដី។ ជម្រៅ ចម្ងាយ និងប្រភេទដីប៉ះពាល់ដល់អារម្មណ៍ញ័រ។'),t('Reading a short record','អានទិន្នន័យរយៈពេលខ្លី'),t('Reports can arrive late and be revised. Small earthquakes are detected more completely near dense monitoring networks. An empty region on this map is not evidence of zero risk. This is a learning tool, not a warning system.','ទិន្នន័យអាចយឺត និងកែប្រែ។ បណ្ដាញស្ថានីយច្រើនអាចចាប់រញ្ជួយដីតូចបានច្រើន។ កន្លែងគ្មានចំណុចក៏អាចមានហានិភ័យ។ នេះជាឧបករណ៍សិក្សា មិនមែនប្រព័ន្ធព្រមានទេ។')],
  [t('How do we know?','តើយើងដឹងដោយរបៀបណា?'),t('People have drilled only into the crust. Scientists time seismic waves instead. P waves bend and change speed at boundaries. Direct S waves stop at the liquid outer core. Reflections and changes in P waves help reveal the solid center.','មនុស្សខួងបានត្រឹមសំបកផែនដី។ អ្នកវិទ្យាសាស្ត្រវាស់ពេលរលក។ រលក P ប្ដូរទិស និងល្បឿននៅព្រំដែន។ រលក S មិនឆ្លងកាត់ស្នូលក្រៅរាវ។ រលក P ជួយបង្ហាញស្នូលក្នុងរឹង។'),t('A changing planet','ការប្រែប្រួលក្នុងផែនដី'),t('Crust varies from about 5 to 70 km thick. Temperature, pressure and density generally increase toward the center. Estimates rise from hundreds of degrees near the top of the mantle to about 4,000 °C near its base. The exact temperature is uncertain.','សំបកក្រាស់ប្រហែល ៥ ដល់ ៧០ គម។ កម្ដៅ សម្ពាធ និងដង់ស៊ីតេជាទូទៅកើនទៅកណ្ដាល។ សីតុណ្ហភាពពីរាប់រយដឺក្រេលើម៉ង់តូ ដល់ប្រហែល ៤០០០ °C នៅបាត។ តម្លៃនេះជាការប៉ាន់ស្មាន។')],
  [t('How a volcano grows','កំណើតភ្នំភ្លើង'),t('Melting can start when water enters hot mantle rock or when rising rock loses pressure. Buoyant magma rises through cracks and may collect in the crust. As pressure falls, gas bubbles expand. Eruptions carry lava or ash to the surface and successive deposits build a volcano.','ទឹកក្នុងថ្មក្តៅ ឬការថយសម្ពាធធ្វើឱ្យថ្មរលាយ។ ម៉ាក់ម៉ាស្រាលឡើងតាមប្រេះ និងអាចប្រមូលក្នុងសំបក។ ពេលសម្ពាធថយ ពពុះឧស្ម័នរីក។ កម្អែ ឬផេះចេញមកកកជាស្រទាប់បង្កើតភ្នំភ្លើង។'),t('Why Yellowstone looks different','ហេតុអ្វី Yellowstone ខុសគេ?'),t('“Supervolcano” describes the scale of past eruptions. The caldera is a sunken basin rather than a tall cone. Heat from rock below turns circulating groundwater into hot springs and geysers. An earthquake swarm alone cannot predict an eruption.','ពាក្យ «មហាភ្នំភ្លើង» សម្គាល់ទំហំការផ្ទុះពីមុន។ រណ្តៅធំកើតដោយការស្រុត។ កម្ដៅថ្មក្រោមដីបង្កើតទឹកក្តៅ និងទឹកផុស។ រញ្ជួយដីជាបន្តបន្ទាប់តែមួយមុខមិនអាចទាយការផ្ទុះបានទេ។')]
 ]
 function controls(){
  $('.badge').textContent=mode===2?t('CUTAWAY','ផ្នែកកាត់'):t('3D EARTH','ផែនដី 3D')
  canvas.setAttribute('aria-label',mode===2?t('Cross section with circulating mantle rock and local magma ascent. Use arrow keys to explore layers.','ផ្នែកកាត់បង្ហាញចរន្តថ្ម និងម៉ាក់ម៉ាឡើង។ ចុចព្រួញដើម្បីស្វែងយល់ពីស្រទាប់។'):t('Rotating Earth. Drag or use arrow keys. Use the menus below to explore.','អូស ឬប្រើគ្រាប់ចុចព្រួញ ដើម្បីបង្វិលផែនដី។'))
  $('.commands').innerHTML=(mode===2?button('current',flowText())+button('speed',speeds[rate]+'×',null,'aria-label="'+t('Flow speed','ល្បឿនចរន្ត')+' '+speeds[rate]+'×" title="'+t('Change flow speed','ប្តូរល្បឿនចរន្ត')+'"'):'')+button('spin',playing?(mode===2?t('Stop rotation','ឈប់បង្វិល'):t('Ⅱ  Pause','Ⅱ  ផ្អាក')):t('▶  Rotate','▶  បង្វិល'))+(mode!==2?button('less','−',null,'aria-label="'+t('Zoom out','បង្រួម')+'"')+button('more','+',null,'aria-label="'+t('Zoom in','ពង្រីក')+'"')+button('names',t('Labels','ឈ្មោះ'),labelsOn):'')+button('reset',t('Reset','កំណត់ឡើងវិញ'))
  $('.view').classList.toggle('slice',mode===2)
  $('.legend').innerHTML=mode===2?flowLegend()+t('Tap a layer or slide the depth probe. Crust enlarged for visibility.','ចុចស្រទាប់ ឬរំកិលជម្រៅ។ សំបកត្រូវបានពង្រីកឱ្យឃើញច្បាស់។'):('<div class="keys">'+kinds.map((s,i)=>dot(colors[i],s)).join('')+(mode===3?dot('#fa592e',t('Volcano','ភ្នំភ្លើង')):mode===1||pointsOn?dot('#fff096',t('Earthquake','រញ្ជួយដី')):'')+'</div>'+t('Drag to rotate. Select a line or marker.','អូសដើម្បីបង្វិល។ ចុចខ្សែ ឬចំណុច។'))
  $('.grid').classList.toggle('paused',!playing)
 }
 function spin(on){playing=on;last=0;const b=$('[data-act=spin]');if(b)b.textContent=playing?(mode===2?t('Stop rotation','ឈប់បង្វិល'):t('Ⅱ  Pause','Ⅱ  ផ្អាក')):t('▶  Rotate','▶  បង្វិល');$('.grid').classList.toggle('paused',!playing)}
 function render(){
  ui.querySelectorAll('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  controls()
  if(mode===0){
   notes.innerHTML=list(sites.map(name).concat(t('Selected boundary','ព្រំដែនដែលបានជ្រើស')),site<0?sites.length:site,'sites',t('Explore a boundary','ស្វែងយល់ពីព្រំដែន'))+plateNote()+'<div class="pair">'+button('points',t('Quakes','រញ្ជួយដី'),pointsOn)+button('mode1',t('View reports →','របាយការណ៍ →'))+'</div><div class="live"></div>'
   $('#sites').lastElementChild.disabled=true
  }
  if(mode===1)notes.innerHTML='<div class="fields">'+list([t('24 h · M2.5+','២៤ ម៉ោង · M2.5+'),t('7 days · M4.5+','៧ ថ្ងៃ · M4.5+')],weekly?1:0,'period',t('USGS window','រយៈពេល'))+list([t('All in feed','ទាំងអស់'),'M5+','M6+'],filter?filter-4:0,'mag',t('Magnitude','ម៉ាញីទុត'))+'</div><div class="live"></div>'
  if(mode===2){
   notes.innerHTML='<div class="strata">'+layers.map((s,i)=>button('layer'+i,dot(rock[i],s),zone()===i)).join('')+'</div><label class="readout" for="depth">'+t('Depth','ជម្រៅ')+' <output id="probe"></output></label><input type="range" id="depth" min="0" max="6371" step="1"><div class="pair">'+button('continent',t('Continent','ទ្វីប'),continental)+button('ocean',t('Ocean','សមុទ្រ'),!continental)+'</div><div id="layer"></div>'
   depthInfo()
  }
  if(mode===3)notes.innerHTML=list(volcanoes.map(name),vol,'vol',t('Locate a volcano','ទីតាំងភ្នំភ្លើង'))+chip(coords(volcanoes[vol].slice(2)))+section(vol===0?t('Yellowstone caldera','រណ្ដៅយែលឡូស្តូន'):name(volcanoes[vol]),volcanoText())+diagram()+'<small>'+t('Conceptual cross section · not current activity','គំនូសកាត់សម្រាប់សិក្សា · មិនមែនសកម្មភាពបច្ចុប្បន្ន')+'</small>'
  livePanel()
  const [a,b,c,d]=explain[mode]
  const task=[
    [t('Predict','ទស្សន៍ទាយ'),t('Which is more likely to have deep earthquakes, the Japan Trench or the San Andreas Fault?','តើកន្លែងណាមានរញ្ជួយដីជ្រៅជាង ជ្រោះជប៉ុនឬបំណាក់សានអាន់ដ្រេអាស?'),t('Japan. A cold plate descends into the mantle. At San Andreas, the plates slide horizontally.','ជប៉ុន។ ផ្លាកត្រជាក់ជ្រមុជក្នុងម៉ង់តូ។ នៅសានអាន់ដ្រេអាស ផ្លាករំកិលផ្ដេក។')],
    [t('Compare','ប្រៀបធៀប'),t('At 20 km depth, which material surrounds the probe under ocean and continent?','ជម្រៅ ២០ គម នៅក្រោមសមុទ្រ និងទ្វីប ខុសគ្នាយ៉ាងណា?'),t('In this model the oceanic crust ends at 7 km and continental crust at 35 km. The same depth samples mantle and crust respectively.','គំរូនេះសំបកសមុទ្រចប់នៅ ៧ គម និងសំបកទ្វីបនៅ ៣៥ គម។ ដូច្នេះវាបង្ហាញម៉ង់តូ និងសំបករៀងគ្នា។')],
    [t('Interpret evidence','វិភាគភស្តុតាង'),t('How could a cross section of earthquake depths reveal the direction of subduction?','តើជម្រៅរញ្ជួយដីបង្ហាញទិសជ្រមុជផ្លាកដូចម្ដេច?'),t('Plot depth against distance perpendicular to a trench. A band of deeper events toward one side traces the dipping slab. A single day is usually insufficient.','គូសជម្រៅធៀបនឹងចម្ងាយកែងជ្រោះ។ ជួរចំណុចកាន់តែជ្រៅបង្ហាញទិសផ្លាក។ មួយថ្ងៃជាទូទៅមិនគ្រប់គ្រាន់ទេ។')],
    [t('Design a study','រៀបចំការសិក្សា'),t('How would you test whether epicenters cluster near plate boundaries?','តើធ្វើតេស្តយ៉ាងណាដើម្បីដឹងថាចំណុចរញ្ជួយប្រមូលជិតព្រំដែនផ្លាក?'),t('Use a long catalog with a consistent completeness threshold. Compare nearest-boundary distances with equal-area random points. Test sensitivity to aftershocks, location uncertainty and the plate model.','ប្រើទិន្នន័យរយៈពេលវែង និងកម្រិតរកឃើញដូចគ្នា។ ប្រៀបចម្ងាយនឹងចំណុចចៃដន្យតាមផ្ទៃស្មើគ្នា។ ពិនិត្យរញ្ជួយបន្ទាប់ កំហុសទីតាំង និងគំរូផ្លាក។')]
  ][level]
  lower.innerHTML=(mode===2?ridge():'')+'<div class="read"><div>'+section(a,b)+'</div><div>'+section(c,d)+'</div></div><details><summary>'+task[0]+' · '+task[1]+'</summary><p>'+task[2]+'</p></details><nav>'+link('seismology',t('Seismology','រញ្ជួយដីវិទ្យា'))+link('volcanology',t('Volcanology','ភ្នំភ្លើងវិទ្យា'))+'</nav>'
  streams=ui.querySelectorAll('.meltStream')
  paint()
 }
 function locate(n){
  mode=0;site=n;selected=null
  const [,,x,y,z,group]=sites[n]
  choice=n===0?null:n===8?{pt:[x,y]}:closest(x,y,group)
  focus(...(choice?.pt||[x,y]),z);spin(false);render()
 }
 function locateVol(n){mode=3;vol=n;focus(...volcanoes[n].slice(2));spin(false);render()}
 function openMode(n){
  if(n===0)locate(0)
  if(n===3)locateVol(0)
  if(n===2){mode=2;flowFrame=0;depth=continental?1200:1400;focus(107,18,1);spin(false);render()}
  if(n===1){mode=1;selected=null;focus(-174,12,1);spin(false);render()}
  if(n<2&&Date.now()-stamp>=60000)update(false,true)
 }
 function showEvent(e){
  if(!e)return
  const prev=mode;mode=1;selected=e;spin(false);focus(e.pt[0],e.pt[1],Math.max(1.45,Math.min(zoom,2.3)))
  if(prev!==1)render();else livePanel()
 }
 function pickLayer(i){
  depth=[continental?16:3,1450,4025,5760][i]
  depthInfo()
 }
 function zoomBy(k){
  if(mode===2)return
  zoom=clamp(zoom*k,1,4.2);spin(false);paint()
 }
 function pick(x,y){
  if(dirty)draw()
  const box=labelHits.findLast(b=>Math.abs(b.x-x)<=b.w/2&&Math.abs(b.y-y)<=b.h/2)
  if(mode===2){
   const r=Math.hypot(x-X,(y-Y)/.77)/R
   if(box?.layer!=null)pickLayer(box.layer)
   else if(r<=1.03)pickLayer(which(r))
   else if(Math.hypot(x-X,y-Y)<=R)pickLayer(0)
   return
  }
  if(mode===3){
   const pin=pinHits.find(p=>Math.hypot(p.x-x,p.y-y)<18)
   if(box?.vol!=null||pin)locateVol(box?.vol??pin.vol)
   return
  }
  const near=eventHits.map(p=>[Math.hypot(p.x-x,p.y-y),p]).sort((a,b)=>a[0]-b[0])[0]
  let best=mode===1?9:15,hit
  for(const {p,q,line,i} of hitList){
   const a=q[0]-p[0],b=q[1]-p[1],f=clamp(((x-p[0])*a+(y-p[1])*b)/(a*a+b*b||1),0,1)
   const d=Math.hypot(x-p[0]-a*f,y-p[1]-b*f)
   if(d<best){
    const l=line.points[i-1],r=line.points[i]
    best=d;hit={line,pt:[wrap(l.lon+f*wrap(r.lon-l.lon)),l.lat+f*(r.lat-l.lat)]}
   }
  }
  if(near&&near[0]<(mode===1?15:near[1].r+3)&&(!hit||mode===1||near[0]<best+1.5))return showEvent(near[1].e)
  if(hit){mode=0;site=-1;choice=hit;spin(false);focus(...hit.pt,Math.max(zoom,1.65));render()}
 }

 ui.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');if(!b)return
  const k=b.dataset.act,number=Number(k.replace(/[a-z]/gi,''))
  const fromList=b.closest('.events')
  if(k.startsWith('mode'))openMode(number)
  else if(k.startsWith('layer'))pickLayer(number)
  else if(k.startsWith('event'))showEvent(reports[number])
  else if(k==='current'||k==='ridgePlay')setFlow(!flowing)
  else if(k==='speed'){rate=(rate+1)%speeds.length;b.textContent=speeds[rate]+'×';b.setAttribute('aria-label',t('Flow speed','ល្បឿនចរន្ត')+' '+b.textContent)}
  else if(k==='spin')spin(!playing)
  else if(k==='more'||k==='less')zoomBy(k==='more'?1.36:1/1.36)
  else if(k==='names'){labelsOn=!labelsOn;controls();paint()}
  else if(k==='points'){pointsOn=!pointsOn;controls();b.setAttribute('aria-pressed',String(pointsOn));paint()}
  else if(k==='refresh')update(false,true)
  else if(k==='continent'||k==='ocean'){continental=k==='continent';render()}
  else if(k==='reset'){if(mode===2){clock=0;rate=1;setFlow(motionOK())}labelsOn=pointsOn=true;continental=true;filter=0;openMode(mode)}
  if(!b.isConnected&&e.detail===0)ui.querySelector('[data-act="'+k+'"]')?.focus({preventScroll:true})
  if((fromList||k.startsWith('mode'))&&$('.grid').getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})
 })
 ui.addEventListener('change',e=>{
  const i=Number(e.target.value)
  if(e.target.id==='sites')locate(i)
  if(e.target.id==='vol')locateVol(i)
  if(e.target.id==='period'){
   controller?.abort();controller=null;busy=false;stamp=0;generated=0;reports=[];weekly=!!i;failed=false;selected=null;livePanel();paint();update(false,true)
  }
  if(e.target.id==='mag'){filter=i?4+i:0;selected=null;livePanel();paint()}
  if(!e.target.isConnected)$('#'+e.target.id)?.focus({preventScroll:true})
 })
 ui.addEventListener('input',e=>{if(e.target.id==='depth'){depth=Number(e.target.value);depthInfo()}})
 canvas.onpointerdown=e=>{
  if(drag||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,lon,lat,id:e.pointerId,moved:false}
 }
 canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)<4&&!drag.moved)return
  spin(false);drag.moved=true;lon=wrap(drag.lon-dx*66/R);lat=clamp(drag.lat+dy*66/R,-89.9,89.9);paint()
 }
 canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const b=canvas.getBoundingClientRect()
  if(!drag.moved)pick(e.clientX-b.left,e.clientY-b.top)
  drag=null
 }
 canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null}
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home',' '].includes(e.key))return
  e.preventDefault()
  if(e.key===' ')return mode===2?setFlow(!flowing):spin(!playing)
  spin(false)
  if(e.key==='Home')return openMode(mode)
  if(e.key==='+'||e.key==='-')return zoomBy(e.key==='+'?1.36:1/1.36)
  if(mode===2){pickLayer(clamp(zone()+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1),0,3));return}
  lon=wrap(lon+({ArrowLeft:-10,ArrowRight:10}[e.key]||0))
  lat=clamp(lat+({ArrowUp:10,ArrowDown:-10}[e.key]||0),-89.9,89.9);paint()
 }
 function resume(){cancelAnimationFrame(anim);if(visible&&!document.hidden&&!dead){last=0;frame(performance.now());if(Date.now()-stamp>=60000)update()}}
 function reduce(){if(!motionOK()){spin(false);setFlow(false)}}
 const ro=new ResizeObserver(resize)
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()})
 const motion=new MutationObserver(reduce)
 motion.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 media.addEventListener('change',reduce)
 document.addEventListener('visibilitychange',resume)
 render();resize();ro.observe(canvas);io.observe(host);resume()
 return {host,km,level,paint,destroy(){
  dead=true;controller?.abort();clearInterval(intervals);clearTimeout(retryTimer);cancelAnimationFrame(anim)
  ro.disconnect();io.disconnect();motion.disconnect();media.removeEventListener('change',reduce)
  document.removeEventListener('visibilitychange',resume);host.remove()
 }}
}
let pending=false
function sync(){
 pending=false
 const area=document.querySelector('main .courses')
 const point=area?.querySelector('.cxNav')
 const valid=location.hash.split('?')[0]==='#learn/earth/geology'&&point&&area.querySelector('.exLesson .mxBoard')&&!area.querySelector('.cxPlay')
 const km=/[ក-៿]/.test(area?.querySelector('h1')?.textContent||'')
 const level=Math.max(0,Array.from(area?.querySelectorAll('.cxLevels button')||[]).findIndex(b=>b.getAttribute('aria-pressed')==='true'))
 if(active&&valid&&active.host.isConnected&&active.km===km&&active.level===level)return
 if(active){
  active.destroy();active=null
  document.querySelectorAll('.geoOpen').forEach(el=>{el.classList.remove('geoOpen');el.querySelector('.geoSub')?.remove()})
 }
 if(!valid)return
 const host=document.createElement('div');host.id='earth-lab';point.after(host)
 try{
  active=mount(host,km,level)
  area.classList.add('geoOpen')
  const heading=document.createElement('h2');heading.className='geoSub';heading.textContent=km?'ស្រទាប់ថ្ម និងពេលវេលា':'Rock layers and geologic time'
  area.querySelector('.lessonTools')?.before(heading)
  const pause=area.querySelector('.mxRun')
  if(pause?.querySelector('.lucide-pause')||/pause|ផ្អាក/i.test(pause?.textContent||''))pause.click()
 }catch(error){host.remove();console.warn('Earth lab could not start',error)}
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(sync)}}
new MutationObserver(schedule).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']})
addEventListener('hashchange',schedule);addEventListener('pageshow',schedule);sync()
})()
