const manifest = new URL('./manifest.json', import.meta.url)
const trigger = document.getElementById('scenesBtn')
const room = document.getElementById('room')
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
const list = dialog.querySelector('.sceneList')
const photos = dialog.querySelector('.scenePhotos')
const status = dialog.querySelector('[role=status]')
const enter = dialog.querySelector('#enterScene')
const close = dialog.querySelector('header button')
let scenes, current, selected, loading

function preview(index) {
  const scene = scenes[index]
  if (selected === index) return
  if (selected !== undefined) {
    list.children[selected].setAttribute('aria-pressed', 'false')
    photos.children[selected].classList.remove('visible')
  }
  selected = index
  list.children[index].setAttribute('aria-pressed', 'true')
  photos.children[index].classList.add('visible')
  dialog.querySelector('h2').textContent = scene.title
  dialog.querySelector('p').textContent = scene.rooms + ' connected rooms · ' + scene.highlights
  enter.textContent = index === current ? 'Resume Scene' : 'Enter Scene'
}

function activate() {
  if (selected === current) dialog.close()
  else location.assign(new URL(scenes[selected].path, manifest))
}

async function populate() {
  const response = await fetch(manifest)
  if (!response.ok) throw Error(response.statusText)
  const entries = await response.json()
  current = entries.findIndex(scene => new URL(scene.path, manifest).href === new URL('.', location.href).href)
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

trigger.onclick = async () => {
  if (document.getElementById('settings').open) document.getElementById('menu').click()
  if (document.pointerLockElement) document.exitPointerLock()
  // Clear held movement keys and ongoing drags before the canvas becomes inert.
  window.dispatchEvent(new Event('blur'))
  trigger.setAttribute('aria-expanded', 'true')
  dialog.showModal()
  if (!scenes) {
    status.textContent = 'Loading scenes…'
    try {
      await (loading ??= populate())
    } catch {
      loading = null
      status.textContent = 'Could not load scenes. Close and reopen to retry.'
      return
    }
  }
  preview(Math.max(0, current))
  list.scrollTop = 0
}
close.onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) dialog.close()
}
dialog.onclose = () => {
  trigger.setAttribute('aria-expanded', 'false')
  room.focus({preventScroll:true})
}
enter.onclick = activate
window.addEventListener('keydown', event => {
  if (!dialog.open) return
  event.stopImmediatePropagation()
  if (event.key === 'Escape') {
    event.preventDefault()
    dialog.close()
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
  const gl = room.getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload()
})
