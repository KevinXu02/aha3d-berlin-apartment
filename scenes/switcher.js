const manifest = new URL('./manifest.json', import.meta.url)
const rootPath = new URL('../', manifest).pathname
const scriptEl = document.querySelector('script[src*="switcher.js"]')
const deferredApp = scriptEl?.dataset.app ? new URL(scriptEl.dataset.app, location.href).href : null
const params = new URLSearchParams(location.search)
const skipLanding = !deferredApp || params.has('enter') || params.has('qa') || Boolean(window.__captureBerlin)

const trigger = document.getElementById('scenesBtn')
const room = document.getElementById('room')
const loader = document.getElementById('loader')
const dialog = document.createElement('dialog')
dialog.autofocus = true
dialog.id = 'sceneSwitcher'
dialog.setAttribute('aria-labelledby', 'sceneHeading')
dialog.innerHTML = `
  <header>
    <h1 id="sceneHeading">Scenes</h1>
    <button aria-label="Close scenes">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
    </button>
  </header>
  <div role="status">Loading scenes…</div>
  <div class="sceneContent" hidden>
    <div class="sceneList" role="group" aria-label="Apartments"></div>
    <section aria-live="polite">
      <div class="scenePhotos"></div>
      <h2></h2>
      <p></p>
      <button id="enterScene"></button>
    </section>
  </div>`
document.body.append(dialog)
const heading = dialog.querySelector('#sceneHeading')
const list = dialog.querySelector('.sceneList')
const photos = dialog.querySelector('.scenePhotos')
const status = dialog.querySelector('[role=status]')
const enter = dialog.querySelector('#enterScene')
const close = dialog.querySelector('header button')
let scenes, current, selected, loading, appStarted = false, landing = false

function bootDeferredApp() {
  if (!deferredApp || appStarted) return
  appStarted = true
  if (loader) loader.hidden = false
  import(deferredApp)
}

function preview(index) {
  const scene = scenes[index]
  if (selected === index) {
    enter.textContent = !landing && index === current ? 'Resume Scene' : 'Enter Scene'
    return
  }
  if (selected !== undefined) {
    list.children[selected].setAttribute('aria-pressed', 'false')
    photos.children[selected].classList.remove('visible')
  }
  selected = index
  list.children[index].setAttribute('aria-pressed', 'true')
  photos.children[index].classList.add('visible')
  dialog.querySelector('h2').textContent = scene.title
  dialog.querySelector('p').textContent = scene.rooms + ' connected rooms · ' + scene.highlights
  enter.textContent = !landing && index === current ? 'Resume Scene' : 'Enter Scene'
}

function activate() {
  if (landing) {
    if (selected === current) {
      landing = false
      dialog.classList.remove('landing')
      document.body.classList.remove('choosing')
      heading.textContent = 'Scenes'
      const next = new URL(location.href)
      next.searchParams.set('enter', '1')
      history.replaceState(null, '', next)
      dialog.close()
      bootDeferredApp()
    } else {
      location.assign(new URL(scenes[selected].path, manifest))
    }
    return
  }
  if (selected === current) dialog.close()
  else {
    const dest = new URL(scenes[selected].path, manifest)
    if (dest.pathname === rootPath) dest.searchParams.set('enter', '1')
    location.assign(dest)
  }
}

async function populate() {
  const response = await fetch(manifest)
  if (!response.ok) throw Error(response.statusText)
  const entries = await response.json()
  const here = new URL('.', location.href).pathname
  current = entries.findIndex(scene => new URL(scene.path, manifest).pathname === here)
  entries.forEach((scene, i) => {
    const row = document.createElement('button')
    row.innerHTML = '<strong></strong><small></small>'
    row.firstChild.textContent = scene.title
    row.lastChild.textContent = scene.rooms + ' Rooms'
    if (i === current) row.insertAdjacentHTML('beforeend', '<span>Current</span>')
    row.setAttribute('aria-pressed', 'false')
    row.onpointerenter = event => {
      if (event.pointerType === 'mouse') preview(i)
    }
    row.onfocus = row.onclick = () => preview(i)
    row.ondblclick = activate
    list.append(row)
    const image = new Image()
    image.src = new URL(scene.preview, manifest)
    image.alt = scene.title + ' interior'
    photos.append(image)
  })
  scenes = entries
  status.hidden = true
  dialog.querySelector('.sceneContent').hidden = false
}

async function openPicker(isLanding) {
  landing = isLanding
  dialog.classList.toggle('landing', landing)
  document.body.classList.toggle('choosing', landing)
  heading.textContent = landing ? 'Select a Scene' : 'Scenes'
  if (!landing) {
    if (document.getElementById('settings')?.open) document.getElementById('menu')?.click()
    if (document.pointerLockElement) document.exitPointerLock()
    // Clear held movement keys and ongoing drags before the canvas becomes inert.
    window.dispatchEvent(new Event('blur'))
    trigger?.setAttribute('aria-expanded', 'true')
  }
  if (!dialog.open) dialog.showModal()
  if (!scenes) {
    status.textContent = 'Loading scenes…'
    try {
      await (loading ??= populate())
    } catch {
      loading = null
      status.textContent = 'Could not load scenes. Refresh to retry.'
      return
    }
  }
  preview(Math.max(0, current))
  list.scrollTop = 0
}

trigger.onclick = () => openPicker(false)
close.onclick = () => { if (!landing) dialog.close() }
dialog.oncancel = event => { if (landing) event.preventDefault() }
dialog.onclick = event => {
  if (landing || event.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) dialog.close()
}
dialog.onclose = () => {
  trigger?.setAttribute('aria-expanded', 'false')
  if (!landing) room?.focus({preventScroll:true})
}
enter.onclick = activate
window.addEventListener('keydown', event => {
  if (!dialog.open) return
  event.stopImmediatePropagation()
  if (event.key === 'Escape') {
    event.preventDefault()
    if (!landing) dialog.close()
  } else if (scenes && ['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault()
    const delta = event.key === 'ArrowDown' ? 1 : -1
    preview((selected + delta + scenes.length) % scenes.length)
    list.children[selected].focus()
  } else if (scenes && event.key === 'Enter' && event.target !== close) {
    event.preventDefault()
    if (!event.repeat) activate()
  }
}, true)

// The browser may retain a whole document in its back/forward cache.
window.addEventListener('pagehide', () => {
  const gl = room?.getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload()
})

if (skipLanding) bootDeferredApp()
else openPicker(true)
