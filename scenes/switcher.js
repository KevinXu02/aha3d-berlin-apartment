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
const icon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
const cross = icon('M6 6l12 12M6 18 18 6')
const arrow = icon('M4 12h16m-7-7 7 7-7 7')
dialog.innerHTML = `
  <div class="scenePhotos" aria-hidden="true"></div>
  <div class="sceneLayout">
    <button class="spaceClose" aria-label="Close scenes">${cross}</button>
    <div class="sceneNav">
      <div class="spaceLabel">AHA-3D · REAL-TIME INTERACTIVE SPACES</div>
      <h1 id="sceneHeading"></h1>
      <div role="status">Loading scenes…</div>
      <div class="sceneList" role="group" aria-label="Apartments"></div>
      <div class="sceneHints"><kbd>↑</kbd> <kbd>↓</kbd> Select · <kbd>Enter</kbd> Launch<span> · <kbd>ESC</kbd> Resume</span></div>
    </div>
    <section hidden>
      <div aria-live="polite">
        <div class="spaceLabel"></div>
        <h2></h2>
        <div class="sceneTags"></div>
        <p></p>
      </div>
      <div class="sceneActions">
        <button id="enterScene" class="spacePrimary"><span></span>${arrow}</button>
        <button id="peekGuide">Controls &amp; Guide</button>
      </div>
    </section>
  </div>`
document.body.append(dialog)
const heading = dialog.querySelector('#sceneHeading')
const list = dialog.querySelector('.sceneList')
const photos = dialog.querySelector('.scenePhotos')
const status = dialog.querySelector('[role=status]')
const enter = dialog.querySelector('#enterScene')
const close = dialog.querySelector('.spaceClose')
let scenes, current, selected, loading, appStarted = false, landing = false

function bootDeferredApp() {
  if (!deferredApp || appStarted) return
  appStarted = true
  if (loader) loader.hidden = false
  watchEntry()
  import(deferredApp)
}

function preview(index) {
  const scene = scenes[index]
  if (selected !== undefined && selected !== index) {
    list.children[selected].setAttribute('aria-pressed', 'false')
    photos.children[selected].classList.remove('visible')
  }
  selected = index
  list.children[index].setAttribute('aria-pressed', 'true')
  photos.children[index].classList.add('visible')
  dialog.querySelector('section .spaceLabel').textContent = scene.location
  dialog.querySelector('h2').textContent = scene.title
  dialog.querySelector('p').textContent = scene.highlights
  const tags = [scene.rooms + ' Connected Rooms', ...scene.tags]
  dialog.querySelector('.sceneTags').replaceChildren(...tags.map(text => {
    const pill = document.createElement('span')
    pill.textContent = text
    return pill
  }))
  enter.firstElementChild.textContent = !landing && index === current ? 'Resume Scene' : 'Enter ' + scene.title
}

function activate() {
  if (landing) {
    if (selected === current) {
      landing = false
      dialog.classList.remove('landing')
      document.body.classList.remove('choosing')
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
    row.innerHTML = '<b></b><div><strong></strong><small></small></div><span></span>'
    row.firstChild.textContent = String(i + 1).padStart(2, '0')
    row.querySelector('strong').textContent = scene.title
    row.querySelector('small').textContent = scene.location
    row.lastChild.textContent = scene.rooms + ' Rooms'
    if (i === current) row.querySelector('strong').insertAdjacentHTML('afterend', '<em>Current</em>')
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
  dialog.querySelector('section').hidden = false
}

async function openPicker(isLanding) {
  landing = isLanding
  dialog.classList.toggle('landing', landing)
  document.body.classList.toggle('choosing', landing)
  heading.textContent = landing ? 'Choose Your Space' : 'Switch Space'
  if (!landing) {
    if (document.getElementById('settings')?.open) document.getElementById('menu')?.click()
    pauseRoom()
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
  dialog.scrollTop = 0
}

trigger.onclick = () => openPicker(false)
close.onclick = () => { if (!landing) dialog.close() }
dialog.oncancel = event => { if (landing) event.preventDefault() }
dialog.onclose = () => {
  trigger?.setAttribute('aria-expanded', 'false')
  if (!landing) room?.focus({preventScroll:true})
}
enter.onclick = activate
// The browser may retain a whole document in its back/forward cache.
window.addEventListener('pagehide', () => {
  const gl = room?.getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload()
})

const guideKey = 'aha3d_guide_seen_v1'
const guideButton = document.createElement('button')
guideButton.id = 'guideBtn'
guideButton.textContent = '?'
guideButton.title = 'Controls & Guide (?)'
guideButton.setAttribute('aria-label', 'Controls and guide')
guideButton.setAttribute('aria-haspopup', 'dialog')
guideButton.setAttribute('aria-controls', 'guideDialog')
trigger.after(guideButton)

const guide = document.createElement('dialog')
guide.id = 'guideDialog'
guide.setAttribute('aria-labelledby', 'guideHeading')
const tile = (path, title, desktop, touch) => `
  <section>
    <h3>${icon(path)}${title}</h3>
    <p class="desktopHelp">${desktop}</p>
    <p class="touchHelp">${touch}</p>
  </section>`
const timeBar = '<b>top-right Daylight ↔ Sunset ↔ Night bar</b> to shift the sun and lamps'
const interact = 'to open doors, cabinets, drawers &amp; wardrobes, sit on furniture, flip switches, play mini-games or piano, or <b>pick up props to inspect in 360°</b>.'
const playlist = 'the <b>top-left Now Playing bar</b> for the full playlist &amp; collectible tapes.'
guide.innerHTML = `
  <header>
    <div><div class="spaceLabel"></div><h2 id="guideHeading">How to Explore</h2></div>
    <button class="spaceClose" aria-label="Close guide">${cross}</button>
  </header>
  <div class="guideGrid">
    ${tile('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z', 'Move &amp; Look',
      '<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> to walk · <b>Click room &amp; move mouse</b> to look around · <kbd>ESC</kbd> to free cursor',
      '<b>Left thumb</b> on the floating joystick to walk · <b>Right thumb</b> drag to look · <b>Tap</b> to interact')}
    ${tile('M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5', 'Time of Day &amp; Light',
      '<kbd>Q</kbd> <kbd>E</kbd> or drag the ' + timeBar + ' · <kbd>R</kbd> Flashlight',
      'Drag the ' + timeBar + '. Tap the flashlight button for extra light.')}
    ${tile('M9 13V5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v3-2a1.5 1.5 0 0 1 3 0v3-1a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-12 5l-6-7q1-3 4 0l2 2Z', 'Interact &amp; 360° Inspect',
      '<b>Click</b> or <kbd>F</kbd> ' + interact, '<b>Tap</b> ' + interact)}
    ${tile('M9 17V6l11-3v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm11-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z', 'Music, Tapes &amp; Audio',
      '<kbd>J</kbd> <kbd>K</kbd> Previous / next track · Click ' + playlist + ' <kbd>M</kbd> Mute',
      'Tap ' + playlist + ' Tap the speaker to mute.')}
  </div>
  <section class="guideEggs">
    <h3>${icon('M10 3q0 9 8 10-8 1-8 9-1-8-8-9 7-1 8-10ZM19 2v6m-3-3h6')}Hidden Easter Eggs</h3>
    <p>Look closely as you explore — cabinets, drawers, desks, shelves, and windowsills hide collectible music tapes, graphics classics, playable mini-games, and a secret way to change what's outside the windows.</p>
  </section>
  <div class="guideHint">
    ${icon('M12 3v17m-7-7 7 7 7-7')}
    <span class="desktopHelp">Live key hints stay right below at the bottom of your screen while you explore. Press <kbd>?</kbd> anytime to reopen this guide.</span>
    <span class="touchHelp">Tap the <kbd>?</kbd> button in the top-right bar anytime to reopen this guide.</span>
  </div>
  <footer>
    <label><input type="checkbox"> Don't show automatically next time</label>
    <button class="spacePrimary" autofocus>Start Exploring</button>
  </footer>`
document.body.append(guide)
const optOut = guide.querySelector('input')
try { optOut.checked = localStorage.getItem(guideKey) === '1' } catch {}
optOut.onchange = () => {
  try {
    if (optOut.checked) localStorage.setItem(guideKey, '1')
    else localStorage.removeItem(guideKey)
  } catch {} // Storage can be disabled.
}

function pauseRoom() {
  if (document.pointerLockElement) document.exitPointerLock()
  window.dispatchEvent(new Event('blur'))
}

function busy() {
  // Berlin mounts an Exit control only while Tetris is active.
  return document.querySelector('#settings[open], #inspect:not([hidden]), #keysPad:not([hidden]), body:is(.examining,.screenFocus,.piano), body.nohud button[aria-label="exit"]')
}

function ready() {
  if (!loader?.isConnected || loader.hidden) return true
  const style = getComputedStyle(loader)
  return style.display === 'none' || style.visibility === 'hidden'
}

function watchEntry() {
  if (params.has('qa') || window.__captureBerlin || optOut.checked) return
  const observer = new MutationObserver(check)
  function check() {
    if (landing || !ready()) return
    observer.disconnect()
    if (!dialog.open && !optOut.checked && !window.__captureBerlin) openGuide()
  }
  observer.observe(document.body, {childList:true})
  if (loader) observer.observe(loader, {attributes:true, attributeFilter:['hidden','style']})
  check()
}

function openGuide() {
  if (guide.open || (!dialog.open && (busy() || !ready()))) return
  const touch = document.body.classList.contains('touch') || matchMedia('(pointer: coarse)').matches
  const title = dialog.open ? scenes[selected].title : room.getAttribute('aria-label')
  guide.querySelector('.spaceLabel').textContent = 'Welcome to ' + title
  guide.classList.toggle('touchGuide', touch)
  if (!dialog.open) {
    pauseRoom()
    if (!touch && document.getElementById('keys')) document.body.classList.add('guide-open')
  }
  guideButton.setAttribute('aria-expanded', 'true')
  guide.showModal()
  guide.scrollTop = 0
}

const peek = dialog.querySelector('#peekGuide')
peek.onclick = guideButton.onclick = openGuide
guide.querySelectorAll('button').forEach(button => button.onclick = () => guide.close())
guide.onclose = () => {
  document.body.classList.remove('guide-open')
  guideButton.setAttribute('aria-expanded', 'false')
  const target = dialog.open ? peek : room
  target.focus({preventScroll:true})
}

window.addEventListener('keydown', event => {
  const key = event.key
  if (!dialog.open && !guide.open) {
    if (key === '?' && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.defaultPrevented && !busy() && ready()) {
      event.preventDefault()
      event.stopImmediatePropagation()
      openGuide()
    }
    return
  }
  event.stopImmediatePropagation()
  if (guide.open) {
    if (key === 'Escape' || key === 'Enter') {
      event.preventDefault()
      if (!event.repeat) guide.close()
    }
  } else if (key === 'Escape') {
    event.preventDefault()
    if (!landing) dialog.close()
  } else if (scenes && ['ArrowDown','ArrowUp'].includes(key)) {
    event.preventDefault()
    const delta = key === 'ArrowDown' ? 1 : -1
    preview((selected + delta + scenes.length) % scenes.length)
    list.children[selected].focus()
  } else if (scenes && key === 'Enter' && event.target !== close && event.target !== peek) {
    event.preventDefault()
    if (!event.repeat) activate()
  }
}, true)

if (!deferredApp) watchEntry()
else if (skipLanding) bootDeferredApp()
else openPicker(true)
