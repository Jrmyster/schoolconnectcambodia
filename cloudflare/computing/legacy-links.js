;(() => {
  // Only the original React lessons. Portal fragments select entire screens.
  if (!document.querySelector('script[src^="/assets/shell-"]')) return
  const english = '/english-writing'
  const aliases = new Map([
    ['/english', english],
    ['/english/family-vocabulary', english + '#family-vocabulary-heading']
  ])
  function destination(path) {
    const page = aliases.get(path.replace(/\/$/, ''))
    if (!page) return
    const url = new URL(page, location.origin)
    url.search = location.search
    if (!url.hash) url.hash = location.hash
    return url.href
  }
  let current, pending, frame, deadline
  function cancel() {
    pending = null
    cancelAnimationFrame(frame)
    clearTimeout(deadline)
  }
  function align() {
    if (!pending || current !== location.href) return
    const target = document.getElementById(pending)
    if (!target?.getClientRects().length) return
    const top = target.getBoundingClientRect().top
    const inset = Math.max(96, parseFloat(getComputedStyle(target).scrollMarginTop) || 0)
    const limit = document.documentElement.scrollHeight - innerHeight
    const y = Math.max(0, Math.min(limit, scrollY + top - inset))
    if (Math.abs(scrollY - y) > 2) window.scrollTo({top:y, behavior:'instant'})
  }
  function sync() {
    if (current !== location.href) {
      cancel()
      current = location.href
      const replacement = destination(location.pathname)
      if (replacement) return location.replace(replacement)
      try { pending = decodeURIComponent(location.hash.slice(1)) } catch { pending = null }
      if (pending) {
        deadline = setTimeout(cancel, 12000)
        // The router can reset scroll after mounting a lazy lesson.
        for (const ms of [100, 400, 1000, 2000]) setTimeout(align, ms)
        document.fonts?.ready.then(align)
      }
    }
    if (location.pathname === '/biology' && !document.getElementById('genetics')) {
      const card = document.querySelector('[data-testid="card-genetics-explorer"]')
      if (card && !card.id) card.id = 'genetics'
    }
    if (location.pathname.startsWith('/english/')) {
      for (const a of document.querySelectorAll('a[href="/english"]')) a.href = english
    }
    if (pending) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(align)
    }
  }
  // React links can retain their original route even after the href changes.
  document.addEventListener('click', event => {
    const a = event.target.closest?.('a[href]')
    if (!a || !location.pathname.startsWith('/english/')) return
    if (a.origin === location.origin && a.pathname === english) event.stopPropagation()
  }, true)
  for (const event of ['wheel','pointerdown','touchstart','keydown']) {
    window.addEventListener(event, cancel, {capture:true, passive:true})
  }
  for (const event of ['hashchange','popstate','pushState','replaceState']) window.addEventListener(event, sync)
  new MutationObserver(sync).observe(document.getElementById('root') || document.body, {childList:true,subtree:true})
  sync()
})()
