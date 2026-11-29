import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import doorsImg from '../assets/doors.jpg'
import './gates.css'

/* =====================================================
   1) DATA: one object per door (this replaces the 7 <a> lines)
      l, t, w, h : position and size in % of the picture
      kx, ky     : (optional) keyhole position inside the door
      double     : two-leaf door (opens from the middle)
      hinge      : 'right' if the hinge is on the right side
      to         : the city page route. null = test mode (scene resets)
   ===================================================== */
const DOORS = [
  { id: 1, l: 2.7,  t: 30, w: 10.8, h: 56, to: null },
  { id: 2, l: 16.7, t: 30, w: 10.8, h: 56, to: null },
  { id: 3, l: 28.5, t: 30, w: 10.8, h: 56, to: null },
  { id: 4, l: 40.3, t: 30, w: 19.4, h: 56, to: null, double: true },
  { id: 5, l: 59.7, t: 30, w: 10.8, h: 56, to: null },
  { id: 6, l: 72.6, t: 30, w: 10.8, h: 56, to: null },
  { id: 7, l: 86.6, t: 30, w: 10.8, h: 56, to: null, hinge: 'right' },
]

/* =====================================================
   2) HELPERS: plain functions, they live outside the component
   ===================================================== */
const REST = -35 // resting angle of the key (tip up-right, bow down-left)

const lerp   = (a, b, t) => a + (b - a) * t
const clamp  = (v, a, b) => Math.min(b, Math.max(a, v))
const ease   = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const smooth = (t) => t * t * (3 - 2 * t)
const norm   = (a) => ((a + 540) % 360) - 180 // angle difference in -180..180
const wait   = (ms) => new Promise((r) => setTimeout(r, ms))

// runs fn(t) every frame, t goes from 0 to 1 during `ms` milliseconds
const tween = (ms, fn) =>
  new Promise((resolve) => {
    const t0 = performance.now()
    const step = (now) => {
      const t = clamp((now - t0) / ms, 0, 1)
      fn(t)
      if (t < 1) requestAnimationFrame(step)
      else resolve()
    }
    step(t0)
  })

// where the key tip must go: the round part of the keyhole
function keyholePoint(doorEl) {
  const r = doorEl.querySelector('.gate-keyhole').getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height * 0.33 }
}

function KeyholeIcon() {
  return (
    <svg className="gate-keyhole" viewBox="0 0 20 30" aria-hidden="true">
      <path
        d="M10 2a7 7 0 0 0-3.2 13.2L4 28h12l-2.8-12.8A7 7 0 0 0 10 2z"
        fill="#140d07"
        stroke="#C9993F"
        strokeWidth="1.6"
      />
    </svg>
  )
}

/* =====================================================
   3) THE COMPONENT
   ===================================================== */
export default function GatesScene() {
  const navigate = useNavigate()

  // refs = direct access to DOM elements
  const stageRef = useRef(null)
  const imgRef = useRef(null)
  const keyRef = useRef(null)

  // STATE: things that change what React draws (classes on the screen)
  const [openId, setOpenId] = useState(null)      // which door is opening
  const [entering, setEntering] = useState(false) // camera going through the door
  const debug = window.location.search.includes('debug')

  // REF used as a "box" for values that change ~60 times per second
  // (key position, angle...). If these were state, React would redraw
  // the page 60 times a second. A ref changes without redrawing.
  const s = useRef({
    mouse: { x: -999, y: -999 },
    pos: { x: -999, y: -999 },
    angle: REST,
    lastDir: REST,
    push: 1,
    ks: 1,
    active: null, // the door element under the pointer
    visible: false,
    busy: false,
    alive: true,
  })

  /* ---------- image ratio -> stage width ---------- */
  const setRatio = () => {
    const img = imgRef.current
    if (img && img.naturalWidth) {
      stageRef.current.style.setProperty('--ratio', img.naturalWidth / img.naturalHeight)
    }
  }
  useEffect(setRatio, [])

  /* ---------- the animation loop (runs once when the component appears) ---------- */
  useEffect(() => {
    const st = s.current
    st.alive = true
    let raf

    const frame = () => {
      const stage = stageRef.current
      const key = keyRef.current

      if (stage && key) {
        st.ks = clamp(stage.offsetWidth / 1400, 0.7, 1.3) // key size follows the stage

        if (!st.busy && st.visible) {
          let tx = st.mouse.x
          let ty = st.mouse.y
          const tilt = clamp((st.mouse.x - st.pos.x) * 0.4, -18, 18) // leans when you move fast
          let ta = REST + tilt
          let near = false

          if (st.active) {
            const k = keyholePoint(st.active)
            const dx = k.x - st.mouse.x
            const dy = k.y - st.mouse.y
            const d = Math.hypot(dx, dy)
            const snap = 110 * st.ks

            if (d < snap) {
              const pull = smooth(1 - d / snap) // 0 far ... 1 on the keyhole
              tx += dx * pull
              ty += dy * pull
              if (d > 12) st.lastDir = (Math.atan2(dy, dx) * 180) / Math.PI // toward the keyhole
              ta = REST + norm(st.lastDir - REST) * pull // key turns to aim at it
              near = d < 30 * st.ks
            }
          }
          key.classList.toggle('is-near', near)

          st.pos.x += (tx - st.pos.x) * 0.22
          st.pos.y += (ty - st.pos.y) * 0.22
          st.angle += norm(ta - st.angle) * 0.16
        }

        // the tip of the key is (92, 18) inside the svg, so we shift the key by that amount
        key.style.transform = `translate(${st.pos.x}px, ${st.pos.y}px) rotate(${st.angle}deg) scale(${
          st.ks * st.push
        }) translate(-92px, -18px)`
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // cleanup: runs when the component disappears
    return () => {
      st.alive = false
      cancelAnimationFrame(raf)
    }
  }, [])

  /* ---------- pointer events ---------- */
  const onStageMove = (e) => {
    const st = s.current
    if (e.pointerType !== 'mouse' || st.busy) return
    st.mouse.x = e.clientX
    st.mouse.y = e.clientY
    if (!st.visible) {
      st.visible = true
      st.pos = { ...st.mouse }
      keyRef.current.style.opacity = 1
    }
  }

  const onStageLeave = () => {
    const st = s.current
    if (st.busy) return
    st.visible = false
    keyRef.current.style.opacity = 0
  }

  // keyboard: Tab puts the key next to the keyhole, Enter opens
  const onDoorFocus = (e) => {
    const st = s.current
    if (!e.currentTarget.matches(':focus-visible') || st.busy) return
    st.active = e.currentTarget
    const k = keyholePoint(e.currentTarget)
    st.mouse = { x: k.x - 40 * st.ks, y: k.y + 28 * st.ks }
    st.visible = true
    keyRef.current.style.opacity = 1
  }

  const onDoorBlur = (e) => {
    const st = s.current
    if (st.busy) return
    if (st.active === e.currentTarget) st.active = null
    if (!stageRef.current.matches(':hover')) {
      st.visible = false
      keyRef.current.style.opacity = 0
    }
  }

  /* ---------- the sequence: glide -> push -> turn -> swing -> enter ---------- */
  async function openDoor(e, door) {
    const st = s.current
    if (st.busy) {
      e.preventDefault()
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return // normal link
    e.preventDefault()
    st.busy = true

    const key = keyRef.current
    const doorEl = e.currentTarget // save it now: React clears it after this function pauses
    const k = keyholePoint(doorEl)

    // touch screens: the key was not on screen, so it enters from below-left
    if (!st.visible) {
      st.pos = { x: k.x - 140 * st.ks, y: k.y + 90 * st.ks }
      st.angle = REST
      key.style.opacity = 1
    }

    // a) glide to the keyhole, aiming at it
    const from = { x: st.pos.x, y: st.pos.y, a: st.angle }
    const aim = (Math.atan2(k.y - from.y, k.x - from.x) * 180) / Math.PI
    key.classList.add('is-near')
    await tween(380, (t) => {
      const p = ease(t)
      st.pos.x = lerp(from.x, k.x, p)
      st.pos.y = lerp(from.y, k.y, p)
      st.angle = from.a + norm(aim - from.a) * p
    })

    // b) push in (the key gets a little smaller = goes deeper)
    await tween(200, (t) => {
      st.push = 1 - 0.12 * ease(t)
    })

    // c) turn a quarter turn around the tip
    const a0 = st.angle
    await tween(520, (t) => {
      st.angle = a0 + 90 * ease(t)
    })
    // TODO sound: play the "click" here

    // d) the door swings open, the key is gone
    key.style.opacity = 0
    setOpenId(door.id) // React adds the class "is-opening" to this door
    // TODO sound: play the door creak here
    await wait(1000)
    if (!st.alive) return

    // e) camera goes through the door, then the city page
    stageRef.current.style.transformOrigin = `${door.l + door.w / 2}% ${door.t + door.h * 0.6}%`
    setEntering(true)
    await wait(1000)
    if (!st.alive) return

    if (door.to) {
      navigate(door.to)
    } else {
      // no route yet: reset the scene so you can test again
      await wait(500)
      if (!st.alive) return
      setEntering(false)
      setOpenId(null)
      st.push = 1
      st.angle = REST
      st.busy = false
      key.style.opacity = st.visible ? 1 : 0
    }
  }

  /* ---------- what React draws ---------- */
  return (
    <main
      className={`gate-scene ${entering ? 'is-entering' : ''} ${debug ? 'is-debug' : ''}`}
      style={{ '--img': `url(${doorsImg})` }}
    >
      <div ref={stageRef} className="gate-stage" onPointerMove={onStageMove} onPointerLeave={onStageLeave}>
        <img
          ref={imgRef}
          src={doorsImg}
          alt="Seven doors of Palestinian cities"
          draggable="false"
          onLoad={setRatio}
        />

        <div className="gate-title absolute top-[3%] md:top-[5%] left-1/2 -translate-x-1/2 z-20">
          <div className="flex items-center justify-center gap-3.5">
            <span className="text-[#C9993F] text-3xl">✥</span>
            <h1 className="font-serif tracking-[0.25em] text-2xl md:text-4xl font-medium uppercase text-thara-dark">
              THARA
            </h1>
          </div>
          <p className="font-serif italic text-xl md:text-2xl mb-2.5 font-normal text-thara-dark">
            Seven doors one story
          </p>
        </div>

        {DOORS.map((door) => (
          <Link
            key={door.id}
            to={door.to ?? '#'}
            className={`gate-door ${openId === door.id ? 'is-opening' : ''}`}
            aria-label={`Open door ${door.id}`}
            style={{
              '--l': door.l,
              '--t': door.t,
              '--w': door.w,
              '--h': door.h,
              '--kx': door.kx,
              '--ky': door.ky,
            }}
            onPointerEnter={(e) => {
              s.current.active = e.currentTarget
            }}
            onPointerLeave={(e) => {
              if (s.current.active === e.currentTarget) s.current.active = null
            }}
            onFocus={onDoorFocus}
            onBlur={onDoorBlur}
            onClick={(e) => openDoor(e, door)}
          >
            <span className="gate-behind" />
            {door.double ? (
              <>
                <span className="gate-leaf is-half leaf-left" />
                <span className="gate-leaf is-half leaf-right" />
              </>
            ) : (
              <span className={`gate-leaf leaf-${door.hinge ?? 'left'}`} />
            )}
            <span className="gate-glow" />
            <KeyholeIcon />
          </Link>
        ))}
      </div>

      {/* the key: bow on the left, tip on the right */}
      <div ref={keyRef} className="gate-key" aria-hidden="true">
        <svg viewBox="0 0 96 36" width="96" height="36">
          <defs>
            <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F7E2A1" />
              <stop offset=".5" stopColor="#C9993F" />
              <stop offset="1" stopColor="#7A5A1F" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="18" r="12.5" fill="none" stroke="url(#brass)" strokeWidth="5" />
          <circle cx="16" cy="18" r="4" fill="url(#brass)" />
          <g fill="url(#brass)" stroke="#5A3F12" strokeWidth=".6">
            <rect x="29" y="15.5" width="63" height="5" rx="2" />
            <rect x="31" y="12.5" width="4" height="11" rx="1.5" />
            <rect x="40" y="13.5" width="3" height="9" rx="1.5" />
            <path d="M74 20.5h6v9h-6z M83 20.5h5v6h-5z" />
          </g>
          <rect x="29" y="16.3" width="63" height="1.1" fill="#fff" opacity=".35" />
        </svg>
      </div>

      <div className="gate-flash" />
    </main>
  )
}
