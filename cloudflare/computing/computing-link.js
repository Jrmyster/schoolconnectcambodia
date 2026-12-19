// Loaded by both static entry points. Retain SCC's course grid and its binary-register link.
(() => {
  if (document.querySelector('[data-scc-computing-link]')) return
  const link = document.createElement('a')
  link.dataset.sccComputingLink = '1'
  link.style.cssText = 'display:flex;align-items:center;gap:16px;padding:12px 16px;margin:15px 0;background:#08353b;color:white;border:1px solid #6ecdb5;border-radius:16px;text-decoration:none;line-height:1.6;text-align:left;font-size:16px;'
  const image = new Image()
  image.src = '/scc-study/computing.webp'
  image.alt = ''
  image.style.cssText = 'width:min(24%,132px);aspect-ratio:1.52;border-radius:10px;object-fit:cover'
  const copy = document.createElement('span')
  const title = document.createElement('strong')
  const detail = document.createElement('span')
  detail.style.cssText = 'color:#b3f2d8;display:block;font-size:14px'
  copy.append(title, detail)
  link.append(image,copy)
  function sync(){
    const route=location.hash.split('?')[0].replace(/\/$/,'')
    const anchor = route==='#learn/computing' ? document.querySelector('main .exCatalog h1') :
      route==='#subjects' ? document.querySelector('main a[href="#learn/computing"]')?.parentElement : null
    if(!anchor){if(link.isConnected)link.remove();return}
    const km=/^(km|kh)/i.test(document.documentElement.lang)||/[ក-៿]/.test(document.querySelector('main h1')?.textContent||'')
    if(link.dataset.language!==String(km)){
      link.dataset.language=String(km)
      title.textContent=km?'វិទ្យាសាស្ត្រនិងវិស្វកម្មកុំព្យូទ័រ':'Computer Science & Engineering'
      detail.textContent=km?'២២ មេរៀន · កុំព្យូទ័រ 3D · ពិសោធន៍ត្រង់ស៊ីស្ទ័រ':'22 lessons · 3D computer lab · Transistor simulator'
      link.href='/scc-study/computing?lang='+(km?'km':'en')
    }
    if(anchor.nextElementSibling!==link)anchor.after(link)
  }
  let queued=false
  function schedule(){
    if(!queued){queued=true;queueMicrotask(()=>{queued=false;sync()})}
  }
  addEventListener('hashchange',schedule)
  new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['lang']})
  sync()
})()
