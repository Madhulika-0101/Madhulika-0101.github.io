import { useEffect, useRef, useState } from 'react'

const SPRITE_SIZE = 104
const TOP_CLIMB_LIMIT = 86

// Sprite sequences mapped directly to public/cat-atlas.webp (6 cols x 8 rows)
// Row 0: WALK LEFT       | Row 1: WALK RIGHT
// Row 2: CLIMB SIDE EDGE | Row 3: SIT & IDLE
// Row 4: STRETCH & YAWN  | Row 5: SLEEP & NAP
// Row 6: PLAY WITH YARN  | Row 7: PEEK & JUMP
const ANIMATIONS = {
  walkLeft: { frames: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], fps: 8 },
  walkRight: { frames: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]], fps: 8 },
  climbMove: { frames: [[2, 0], [2, 1]], fps: 5 },
  climbPeek: { frames: [[2, 2], [2, 3], [2, 5], [7, 5]], fps: 1.4 },
  hangTop: { frames: [[2, 4]], fps: 1 },
  sitIdle: { frames: [[3, 0], [3, 1], [3, 2], [3, 2], [3, 3], [3, 4], [3, 5]], fps: 2.2 },
  purrHappy: { frames: [[3, 4], [3, 3], [3, 4], [4, 5]], fps: 3 },
  stretchYawn: { frames: [[4, 0], [4, 1], [4, 2], [4, 2], [4, 3], [4, 4], [4, 5]], fps: 2.2 },
  sleepNap: { frames: [[5, 0], [5, 1], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5]], fps: 1.1 },
  playYarn: { frames: [[6, 0], [6, 1], [6, 4], [6, 2], [6, 3], [6, 5]], fps: 3.4 },
  peekBottom: { frames: [[7, 0], [7, 1], [7, 0], [7, 1]], fps: 2 },
  jumpArc: { frames: [[7, 2], [7, 3], [7, 3], [7, 4]], fps: 5.5 },
}

const GROUND_IDLE_POOL = ['sitIdle', 'playYarn', 'stretchYawn', 'sleepNap', 'peekBottom', 'sitIdle']

const CLICK_REACTIONS = [
  { anim: 'purrHappy', bubble: 'purr() ♥', duration: 3600 },
  { anim: 'playYarn', bubble: 'yarn time!', duration: 4800 },
  { anim: 'stretchYawn', bubble: 'biiig stretch~', duration: 3800 },
  { anim: 'jumpArc', bubble: 'boing!', duration: 900 },
  { anim: 'peekBottom', bubble: 'peekaboo!', duration: 3200 },
  { anim: 'sleepNap', bubble: 'gpu idle... zZz', duration: 5500 },
]

export default function TinyCat() {
  const [minimized, setMinimized] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [petCount, setPetCount] = useState(0)
  const [bubble, setBubble] = useState('')
  const [view, setView] = useState(() => ({
    x: typeof window !== 'undefined' ? Math.max(24, window.innerWidth - SPRITE_SIZE - 64) : 300,
    y: typeof window !== 'undefined' ? window.innerHeight - SPRITE_SIZE : 500,
    row: 0,
    col: 0,
    flipX: false,
    edge: 'bottom',
    anim: 'walkLeft',
  }))

  const stateRef = useRef({
    edge: 'bottom', // 'bottom' | 'left' | 'right' | 'top'
    x: typeof window !== 'undefined' ? Math.max(24, window.innerWidth - SPRITE_SIZE - 64) : 300,
    y: typeof window !== 'undefined' ? window.innerHeight - SPRITE_SIZE : 500,
    dir: -1, // -1 left / up, +1 right / down
    anim: 'walkLeft',
    frameIdx: 0,
    frameAcc: 0,
    nextSwitchAt: 0,
    bubbleUntil: 0,
    jumpStart: 0,
    jumpDuration: 760,
    jumpFromX: 0,
    jumpToX: 0,
    clickCounter: 0,
  })

  const hoveredRef = useRef(false)
  useEffect(() => {
    hoveredRef.current = hovered
  }, [hovered])

  useEffect(() => {
    stateRef.current.nextSwitchAt = performance.now() + 5000
  }, [])

  useEffect(() => {
    if (minimized) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const s = stateRef.current
      const vw = window.innerWidth
      const vh = window.innerHeight
      const groundY = vh - SPRITE_SIZE
      const maxX = Math.max(0, vw - SPRITE_SIZE)

      // Hide temporary speech bubble after timeout
      if (s.bubbleUntil && now > s.bubbleUntil) {
        s.bubbleUntil = 0
        setBubble('')
      }

      // Clamp gracefully on viewport resize
      if (s.edge === 'bottom') {
        s.y = groundY
        s.x = Math.max(0, Math.min(maxX, s.x))
      } else if (s.edge === 'right') {
        s.x = maxX
        s.y = Math.max(TOP_CLIMB_LIMIT, Math.min(groundY, s.y))
      } else if (s.edge === 'left') {
        s.x = 0
        s.y = Math.max(TOP_CLIMB_LIMIT, Math.min(groundY, s.y))
      } else if (s.edge === 'top') {
        s.y = 64
        s.x = Math.max(24, Math.min(maxX - 24, s.x))
      }

      // Handle jump arc physics when jumping along the bottom edge
      if (s.anim === 'jumpArc') {
        const elapsed = now - s.jumpStart
        const t = Math.min(1, elapsed / s.jumpDuration)
        s.x = s.jumpFromX + (s.jumpToX - s.jumpFromX) * t
        s.y = groundY - Math.sin(Math.PI * t) * 44
        if (t >= 1) {
          s.y = groundY
          s.anim = s.dir < 0 ? 'walkLeft' : 'walkRight'
          s.frameIdx = 0
          s.frameAcc = 0
          s.nextSwitchAt = now + 3800 + Math.random() * 3200
        }
      } else if (!prefersReduced && !hoveredRef.current) {
        // Movement per edge
        if (s.edge === 'bottom' && (s.anim === 'walkLeft' || s.anim === 'walkRight')) {
          const speed = 56
          s.x += s.dir * speed * dt

          // Hit left edge -> climb left wall or turn around
          if (s.x <= 0) {
            s.x = 0
            if (Math.random() < 0.65) {
              s.edge = 'left'
              s.dir = -1 // climb up
              s.anim = 'climbMove'
              s.frameIdx = 0
              s.frameAcc = 0
              s.nextSwitchAt = now + 2600 + Math.random() * 2400
            } else {
              s.dir = 1
              s.anim = 'walkRight'
            }
          } else if (s.x >= maxX) {
            s.x = maxX
            if (Math.random() < 0.65) {
              s.edge = 'right'
              s.dir = -1 // climb up
              s.anim = 'climbMove'
              s.frameIdx = 0
              s.frameAcc = 0
              s.nextSwitchAt = now + 2600 + Math.random() * 2400
            } else {
              s.dir = -1
              s.anim = 'walkLeft'
            }
          }
        } else if ((s.edge === 'left' || s.edge === 'right') && s.anim === 'climbMove') {
          const climbSpeed = 42
          s.y += s.dir * climbSpeed * dt

          // Reached upper side limit -> peek from edge or hang from top navbar
          if (s.y <= TOP_CLIMB_LIMIT) {
            s.y = TOP_CLIMB_LIMIT
            if (Math.random() < 0.35) {
              // Playfully hang under the top navbar near the corner
              s.edge = 'top'
              s.x = s.x === 0 ? 52 : Math.max(52, maxX - 52)
              s.y = 64
              s.anim = 'hangTop'
              s.frameIdx = 0
              s.nextSwitchAt = now + 3400
              setBubble('hang in there!')
              s.bubbleUntil = now + 2600
            } else {
              s.dir = 1 // head back down after peeking
              s.anim = 'climbPeek'
              s.frameIdx = 0
              s.nextSwitchAt = now + 3200
            }
          } else if (s.y >= groundY) {
            // Reached the floor -> hop back onto bottom edge
            s.y = groundY
            const cameFromLeft = s.edge === 'left'
            s.edge = 'bottom'
            s.dir = cameFromLeft ? 1 : -1
            s.anim = cameFromLeft ? 'walkRight' : 'walkLeft'
            s.frameIdx = 0
            s.nextSwitchAt = now + 4500 + Math.random() * 3500
          }
        }

        // Autonomous state switches
        if (now >= s.nextSwitchAt) {
          if (s.edge === 'top') {
            // Drop back onto nearest side edge and climb down
            const onLeft = s.x < vw / 2
            s.edge = onLeft ? 'left' : 'right'
            s.x = onLeft ? 0 : maxX
            s.y = TOP_CLIMB_LIMIT
            s.dir = 1
            s.anim = 'climbMove'
            s.frameIdx = 0
            s.nextSwitchAt = now + 4000
          } else if (s.edge === 'left' || s.edge === 'right') {
            if (s.anim === 'climbMove') {
              s.anim = 'climbPeek'
              s.frameIdx = 0
              s.nextSwitchAt = now + 2800 + Math.random() * 2200
            } else {
              s.anim = 'climbMove'
              s.frameIdx = 0
              // Bias toward returning down if high up
              s.dir = s.y < vh * 0.45 ? 1 : Math.random() < 0.55 ? 1 : -1
              s.nextSwitchAt = now + 3000 + Math.random() * 2500
            }
          } else {
            // Bottom edge transitions
            if (s.anim === 'walkLeft' || s.anim === 'walkRight') {
              if (Math.random() < 0.18 && s.x > 110 && s.x < maxX - 110) {
                // Spontaneous playful pounce/jump
                s.anim = 'jumpArc'
                s.jumpStart = now
                s.jumpFromX = s.x
                s.jumpToX = Math.max(16, Math.min(maxX - 16, s.x + s.dir * 95))
                s.frameIdx = 0
                s.frameAcc = 0
              } else {
                const nextIdle =
                  GROUND_IDLE_POOL[Math.floor(Math.random() * GROUND_IDLE_POOL.length)]
                s.anim = nextIdle
                s.frameIdx = 0
                s.frameAcc = 0
                s.nextSwitchAt = now + 3600 + Math.random() * 3000
              }
            } else {
              // Resume strolling along the bottom edge
              if (Math.random() < 0.4) s.dir *= -1
              s.anim = s.dir < 0 ? 'walkLeft' : 'walkRight'
              s.frameIdx = 0
              s.frameAcc = 0
              s.nextSwitchAt = now + 4800 + Math.random() * 4200
            }
          }
        }
      }

      // Advance sprite frame according to animation FPS
      const def = ANIMATIONS[s.anim] || ANIMATIONS.sitIdle
      const fps = hoveredRef.current && (s.anim === 'walkLeft' || s.anim === 'walkRight' || s.anim === 'climbMove')
        ? 0
        : def.fps

      if (fps > 0 && def.frames.length > 1) {
        s.frameAcc += dt * fps
        if (s.frameAcc >= 1) {
          const advance = Math.floor(s.frameAcc)
          s.frameAcc -= advance
          s.frameIdx = (s.frameIdx + advance) % def.frames.length
        }
      } else if (s.frameIdx >= def.frames.length) {
        s.frameIdx = 0
      }

      const [row, col] = def.frames[s.frameIdx % def.frames.length]
      // Mirror side-climb frames on the left wall and jump frames when jumping left
      const flipX =
        s.edge === 'left' || (s.anim === 'jumpArc' && s.dir < 0)

      setView({
        x: s.x,
        y: s.y,
        row,
        col,
        flipX,
        edge: s.edge,
        anim: s.anim,
      })

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [minimized])

  const handleInteract = () => {
    const s = stateRef.current
    const now = performance.now()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const maxX = Math.max(0, vw - SPRITE_SIZE)
    const groundY = vh - SPRITE_SIZE

    setPetCount((c) => c + 1)

    // If on a side wall or top bar, playfully peek or hop down
    if (s.edge === 'left' || s.edge === 'right') {
      s.anim = s.anim === 'climbPeek' ? 'climbMove' : 'climbPeek'
      s.frameIdx = 0
      s.frameAcc = 0
      s.nextSwitchAt = now + 3400
      setBubble(s.anim === 'climbPeek' ? 'peeking! ♥' : 'climbing~')
      s.bubbleUntil = now + 2400
      return
    }

    if (s.edge === 'top') {
      const onLeft = s.x < vw / 2
      s.edge = onLeft ? 'left' : 'right'
      s.x = onLeft ? 0 : maxX
      s.y = TOP_CLIMB_LIMIT
      s.dir = 1
      s.anim = 'climbMove'
      s.frameIdx = 0
      s.nextSwitchAt = now + 3500
      setBubble('coming down!')
      s.bubbleUntil = now + 2200
      return
    }

    // Bottom edge: cycle rich interactive reactions
    const reaction = CLICK_REACTIONS[s.clickCounter % CLICK_REACTIONS.length]
    s.clickCounter += 1
    s.frameIdx = 0
    s.frameAcc = 0

    if (reaction.anim === 'jumpArc') {
      s.anim = 'jumpArc'
      s.jumpStart = now
      s.jumpFromX = s.x
      const jumpDir = s.x < vw / 2 ? 1 : -1
      s.dir = jumpDir
      s.jumpToX = Math.max(16, Math.min(maxX - 16, s.x + jumpDir * 110))
      s.y = groundY
    } else {
      s.anim = reaction.anim
      s.nextSwitchAt = now + reaction.duration
    }

    setBubble(reaction.bubble)
    s.bubbleUntil = now + 2600
  }

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-30">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          title="Call cat back"
          aria-label="Summon cat companion"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#11141A]/95 px-3 py-1.5 font-mono text-[11px] text-[#9CA3AF] shadow-lg backdrop-blur-md transition-colors hover:border-[#2DD4BF]/45 hover:text-[#5EEAD4] cursor-pointer"
        >
          <span>🐾</span>
          <span>call cat</span>
        </button>
      </div>
    )
  }

  const bubblePosClass =
    view.edge === 'left'
      ? 'left-[92px] top-1/2 -translate-y-1/2'
      : view.edge === 'right'
        ? 'right-[92px] top-1/2 -translate-y-1/2'
        : view.edge === 'top'
          ? 'top-[96px] left-1/2 -translate-x-1/2'
          : '-top-7 left-1/2 -translate-x-1/2'

  const activeBubble = bubble || (hovered ? 'pet or play ~' : '')

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      aria-live="off"
    >
      <div
        style={{
          transform: `translate3d(${Math.round(view.x)}px, ${Math.round(view.y)}px, 0)`,
          width: `${SPRITE_SIZE}px`,
          height: `${SPRITE_SIZE}px`,
        }}
        className="pointer-events-auto absolute left-0 top-0 will-change-transform"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Subtle floating hearts when purring */}
        {view.anim === 'purrHappy' && (
          <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 flex gap-3">
            <span className="cat-float-1 font-mono text-xs text-[#5EEAD4]">♥</span>
            <span className="cat-float-2 font-mono text-[10px] text-[#2DD4BF]">♥</span>
          </div>
        )}

        {/* Subtle floating zZz when napping (bright on dark theme) */}
        {view.anim === 'sleepNap' && (
          <div className="pointer-events-none absolute top-1 right-4 flex gap-1">
            <span className="cat-float-1 font-mono text-[10px] text-[#5EEAD4]">z</span>
            <span className="cat-float-2 font-mono text-xs text-[#9CA3AF]">Z</span>
          </div>
        )}

        {/* Always-upright interactive speech bubble */}
        {activeBubble && (
          <div
            className={`absolute z-10 flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#11141A]/95 px-2.5 py-1 font-mono text-[11px] text-[#E5E7EB] shadow-lg backdrop-blur-md ${bubblePosClass}`}
          >
            <span className="text-[#5EEAD4]">{activeBubble}</span>
            {petCount > 0 && (
              <span className="text-[10px] text-[#6B7280] tabular-nums">×{petCount}</span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setMinimized(true)
              }}
              aria-label="Hide cat companion"
              title="Tuck cat away"
              className="ml-0.5 text-[#6B7280] hover:text-white cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Crisp sprite frame renderer */}
        <button
          type="button"
          onClick={handleInteract}
          aria-label="Interactive roaming tabby cat — click to pet or play"
          className="block h-full w-full focus:outline-none cursor-pointer"
          style={{
            transform: view.flipX ? 'scaleX(-1)' : 'none',
            filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.55))',
          }}
        >
          <div
            className="h-full w-full bg-no-repeat"
            style={{
              backgroundImage: "url('/cat-atlas.webp')",
              backgroundSize: '600% 800%',
              backgroundPosition: `${(view.col / 5) * 100}% ${(view.row / 7) * 100}%`,
            }}
          />
        </button>
      </div>
    </div>
  )
}
