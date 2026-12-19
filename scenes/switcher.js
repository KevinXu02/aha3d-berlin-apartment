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
const cap = (letter, x, y, size = 24) => `
  <g transform="translate(${x} ${y})">
    <rect y="4" width="${size}" height="${size}" rx="6" opacity=".45"/>
    <rect width="${size}" height="${size}" rx="6" fill="#333335"/>
    <text x="${size/2}" y="${size/2+5}">${letter}</text>
  </g>`

const steps = [
  {
    title: 'Move & Look',
    copy: 'Walk freely with WASD, click anywhere to look around, and press ESC to release the cursor.',
    touchCopy: 'Use your left thumb to walk, drag on the right to look around, and tap objects to interact.',
    art: `
      <g transform="translate(15 7) skewX(-7)">
        ${cap('W',78,24,38)}${cap('A',32,69,38)}${cap('S',78,69,38)}${cap('D',124,69,38)}
      </g>
      <rect x="239" y="34" width="54" height="92" rx="27" fill="#ffffff" fill-opacity=".06"/>
      <path d="M266 34v37m-27 0h54M201 80h26m-18-8-8 8 8 8m96-8h26m-8-8 8 8-8 8"/>
      <rect x="263" y="48" width="6" height="13" rx="3" fill="currentColor"/>`,
    touchArt: `
      <rect x="43" y="14" width="274" height="132" rx="15"/>
      <path d="M180 25v110" stroke-dasharray="3 6" opacity=".4"/>
      <circle cx="110" cy="87" r="37" fill="white" fill-opacity=".07"/>
      <circle cx="110" cy="87" r="26" opacity=".35"/>
      <circle cx="122" cy="75" r="13" fill="currentColor"/>
      <path d="M210 106Q216 48 284 55l-10-10m10 10-12 9"/>
      <circle cx="210" cy="106" r="10" fill="currentColor"/>`
  },
  {
    title: 'Time of Day & Lighting',
    spotlight: 'guide-step-time',
    copy: 'Drag the top-right time bar or press Q / E to watch sunlight and indoor lamps shift from afternoon to night. Press R for a flashlight.',
    art: `
      <path d="M98 50Q123 32 151 31M209 31Q237 32 262 50" opacity=".55" stroke-dasharray="2 5"/>
      <circle cx="70" cy="63" r="12" fill="white" fill-opacity=".18"/>
      <path d="M70 40v5m0 36v5M47 63h5m36 0h5M54 47l4 4m24 24 4 4M54 79l4-4m24-24 4-4"/>
      <path d="M158 41h44m-36 6h28m-29-6a15 15 0 0 1 30 0M180 13v5m-20 3 4 4m32 0 4-4"/>
      <path d="M286 44a20 20 0 1 0 22 25 17 17 0 0 1-22-25Z" fill="white" fill-opacity=".16"/>
      ${cap('Q',39,101)}${cap('E',297,101)}
      <rect x="77" y="105" width="206" height="18" rx="9" opacity=".4"/>
      <path d="M87 114h93"/><circle cx="180" cy="114" r="6" fill="currentColor"/>
      ${cap('R',149,65,22)}<path d="M181 74h13l6-4v14l-6-4h-13zM205 74l14-5m-14 11 14 5m-14-8h10"/>`
  },
  {
    title: 'Interact, Music & Live Hints',
    spotlight: 'guide-step-hud',
    copy: 'Click or press F on doors, furniture, switches, and props to interact or inspect in 360°. Use J / K or the top-left player to switch tracks & tapes.',
    art: `
      <path d="M70 44l27-15 27 15v31L97 90 70 75Z" fill="white" fill-opacity=".08"/>
      <path d="M70 44l27 15 27-15-27-15Z" fill="white" fill-opacity=".18"/>
      <path d="M97 59v31M61 60C-19 95 146 116 157 79q1-10-23-19l5 10m-5-10 12-2"/>
      <circle cx="97" cy="59" r="10"/><path d="M97 45v7m0 14v7M83 59h7m14 0h7"/>
      ${cap('F',52,115)}<text x="110" y="132">/ Click</text>
      <circle cx="248" cy="61" r="39"/><circle cx="248" cy="61" r="31" opacity=".35"/>
      <circle cx="248" cy="61" r="25" opacity=".35"/><circle cx="248" cy="61" r="13" fill="white" fill-opacity=".2"/>
      <circle cx="248" cy="61" r="3" fill="currentColor"/>
      <path d="M298 55v12m6-20v28m6-35v42m6-30v18m6-24v30m6-20v10"/>
      ${cap('J',227,115)}${cap('K',277,115)}<path d="M218 128h-15l6-6m-6 6 6 6m101-6h15l-6-6m6 6-6 6"/>`
  },
  {
    title: 'Hidden Easter Eggs',
    spotlight: 'guide-step-help',
    copy: 'Look closely inside cabinets, drawers, desks, and windowsills — we hid collectible music tapes, graphics classics, playable mini-games, and a secret way to transform the view outside.',
    art: `
      <defs>
        <linearGradient id="guideLight" x2="1" y2=".6"><stop stop-color="white" stop-opacity=".6"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
        <radialGradient id="guideGlow"><stop stop-color="white" stop-opacity=".36"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      </defs>
      <path d="M94 31h40v84l102 38H101L68 122Z" stroke="none" fill="url(#guideLight)"/>
      <path d="M47 117V24h95v94H47m47-94v94m8-85h32v77h-32m0-39h32M84 66v10"/>
      <path d="M95 25 65 43v92l30-17Z" fill="#262628"/><path d="M73 80v9"/>
      <g transform="translate(149 103) rotate(-9)">
        <rect width="75" height="45" rx="5" fill="#242426"/>
        <rect x="8" y="7" width="59" height="22" rx="4" fill="white" fill-opacity=".12"/>
        <circle cx="21" cy="18" r="6"/><circle cx="54" cy="18" r="6"/>
        <path d="M31 18h13M14 45l5-10h37l5 10"/>
      </g>
      <circle cx="270" cy="78" r="77" fill="url(#guideGlow)" stroke="none"/>
      <circle cx="270" cy="78" r="35"/>
      <path d="M240 61l15-5 12 5-6 9-10 3 1 9 13 4 4 7-12 14-5-18-10-8Zm40-15-4 10 8 5-9 12 4 9 10 1 3 18 8-17-6-14 8-5" fill="white" fill-opacity=".35" stroke="none"/>
      <path d="M190 21a15 15 0 1 0 16 20 14 14 0 0 1-16-20ZM222 21v10m-5-5h10m86 80v8m-4-4h8M169 66v6m-3-3h6"/>
      <path d="M21 54h.1M244 126h.1M306 27h.1M214 64h.1M331 71h.1" stroke-width="3"/>`
  }
]

guide.innerHTML = `
  <div class="guideTop"><span></span><button>Skip</button></div>
  <div class="guidePage" aria-live="polite" aria-atomic="true"></div>
  <label hidden><input type="checkbox"> Don't show again</label>
  <div class="guideNav">
    <div class="guideDots">${steps.map(step => `<button aria-label="${step.title}"></button>`).join('')}</div>
    <button class="guideBack">Back</button>
    <button class="spacePrimary" autofocus></button>
  </div>`
document.body.append(guide)
const optOut = guide.querySelector('input')
try { optOut.checked = localStorage.getItem(guideKey) === '1' } catch {}
function savePreference() {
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

const dots = guide.querySelectorAll('.guideDots button')
const back = guide.querySelector('.guideBack')
const next = guide.querySelector('.spacePrimary')
const spotlights = steps.slice(1).map(step => step.spotlight)
let current = 0
let suspended = []
const timeBar = document.getElementById('time')

function showStep(index) {
  current = index
  const step = steps[index]
  const touch = guide.classList.contains('touchGuide')
  const last = index === steps.length - 1
  document.body.classList.remove(...spotlights)
  if (!dialog.open) {
    if (step.spotlight) document.body.classList.add(step.spotlight)
    timeBar.inert = step.spotlight !== 'guide-step-time'
  }
  guide.querySelector('.guideTop span').textContent = `0${index + 1} / 04`
  guide.querySelector('.guidePage').innerHTML = `
    <div class="guideContent">
      <svg viewBox="0 0 360 160" aria-hidden="true">${touch && step.touchArt || step.art}</svg>
      <h2 id="guideHeading">${step.title}</h2>
      <p>${touch && step.touchCopy || step.copy}</p>
      ${index === 2 && !touch ? '<div class="guideHint">↓ Live key hints always stay at the bottom of your screen while exploring.</div>' : ''}
    </div>`
  dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'step' : 'false'))
  guide.querySelector('label').hidden = !last
  back.hidden = index === 0
  next.textContent = last ? 'Start Exploring' : 'Next →'
  if (!guide.contains(document.activeElement) || document.activeElement.closest('[hidden]')) next.focus({preventScroll:true})
  guide.scrollTop = 0
}

function openGuide() {
  if (guide.open || (!dialog.open && (busy() || !ready()))) return
  guide.classList.toggle('touchGuide', document.body.classList.contains('touch') || matchMedia('(pointer: coarse)').matches)
  if (!dialog.open) pauseRoom()
  document.body.classList.add('guide-open')
  guideButton.setAttribute('aria-expanded', 'true')
  showStep(0)
  if (dialog.open) guide.showModal()
  else {
    // A native modal would make the real time slider inert.
    suspended = [...document.querySelectorAll('body > :not(#guideDialog, #quick, script, [inert]), #quick > :not(#time, [inert])')]
    suspended.forEach(el => el.inert = true)
    guide.show()
  }
}

const peek = dialog.querySelector('#peekGuide')
peek.onclick = guideButton.onclick = openGuide
guide.querySelector('.guideTop button').onclick = () => guide.close()
dots.forEach((dot, i) => dot.onclick = () => showStep(i))
back.onclick = () => showStep(Math.max(0, current - 1))
next.onclick = () => current === steps.length - 1 ? guide.close() : showStep(current + 1)
guide.onclose = () => {
  document.body.classList.remove('guide-open', ...spotlights)
  if (!dialog.open) timeBar.inert = false
  suspended.forEach(el => el.inert = false)
  suspended = []
  savePreference()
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
    if (['Escape', 'Enter', 'ArrowRight', 'ArrowLeft'].includes(key)) {
      event.preventDefault()
      if (event.repeat) return
      if (key === 'Escape') guide.close()
      else if (key === 'ArrowLeft') back.click()
      else next.click()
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
