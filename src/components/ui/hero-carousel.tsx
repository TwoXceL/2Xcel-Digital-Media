"use client"

// A full-bleed editorial hero driven by a filmstrip.
//
// Every card shares one top edge. The focused card unfurls to full height while
// its neighbours stay clipped to half, so the strip reads as a row of cropped
// heads with one complete portrait standing in the middle of it. Changing the
// focus re-grades the whole background to that image.
//
// Geometry is measured, never hard-coded: one ResizeObserver reads the stage and
// every size below is a ratio of it, so the same component is pixel-identical in
// a 600px preview box and on a 4K display.
import * as React from "react"
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion"

import { cn } from "@/lib/utils"

export interface HeroCarouselItem {
  /** Stable key; falls back to the index. @default undefined */
  id?: string | number
  /** Headline for the active slide. Newlines become separate reveal lines. */
  title: string
  /** Image URL, used both in the card and as the graded background. */
  image: string
  /** Byline printed beside the headline, e.g. "BY AURELIA STUDIO." @default undefined */
  credit?: string
  /** Right-aligned facts, e.g. ["SAT NOV 15", "5-10 PM", "MIAMI"]. @default undefined */
  meta?: string[]
  /**
   * CSS colour the background is graded to. The photo keeps its luminance and
   * takes this hue, which is what makes the backdrop swing on every change.
   * @default "#8a8a8a"
   */
  accent?: string
}

export interface HeroCarouselProps {
  /** Slides, in strip order. */
  items: HeroCarouselItem[]
  /** Focused slide when controlled. Leave unset for internal state. @default undefined */
  index?: number
  /** Focused slide on mount when uncontrolled. @default 0 */
  defaultIndex?: number
  /** Fires on every focus change, from any input. @default undefined */
  onIndexChange?: (index: number) => void
  /** Wordmark in the middle of the top bar. @default undefined */
  brand?: React.ReactNode
  /** Renders the "Back" control when provided. @default undefined */
  onBack?: () => void
  /** Renders the "Menu" control when provided. @default undefined */
  onMenu?: () => void
  /** Advance on a timer. Pauses on hover, drag and focus. @default false */
  autoplay?: boolean
  /** Milliseconds between autoplay steps. @default 4000 */
  autoplayDelay?: number
  /** Extra classes for the stage. @default undefined */
  className?: string
}

/* Ratios lifted from the reference layout, all relative to the stage box. */
const CARD_H = 0.264 // active card height ÷ stage height
const CARD_AR = 0.75 // active card is 3:4
const GAP = 0.038 // gap ÷ card width
const STRIP_TOP = 0.5 // strip's shared top edge, down the stage
const TITLE = 0.067 // headline cap size ÷ stage height
const LABEL = 0.0103 // small mono label ÷ stage height
const PAD = 0.017 // page gutter ÷ stage width
const RAIL = 0.2 // progress rail width ÷ stage width

/** Wheel distance that commits to a step, and the lockout after one. */
const WHEEL_THRESHOLD = 60
const WHEEL_COOLDOWN = 420

/* Film grain, as a self-contained SVG so the component carries no assets. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n))

export function HeroCarousel({
  items,
  index: controlled,
  defaultIndex = 0,
  onIndexChange,
  brand,
  onBack,
  onMenu,
  autoplay = false,
  autoplayDelay = 4000,
  className,
}: HeroCarouselProps) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [box, setBox] = React.useState({ w: 0, h: 0 })
  const [uncontrolled, setUncontrolled] = React.useState(defaultIndex)
  const [dragging, setDragging] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()

  const last = items.length - 1
  const index = clamp(controlled ?? uncontrolled, 0, Math.max(0, last))

  const go = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, Math.max(0, last))
      if (controlled === undefined) setUncontrolled(clamped)
      if (clamped !== index) onIndexChange?.(clamped)
    },
    [controlled, index, last, onIndexChange]
  )

  // One observer feeds every measurement below.
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const read = () =>
      setBox({ w: stage.clientWidth, h: stage.clientHeight })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  const fullH = clamp(box.h * CARD_H, 96, 360)
  const halfH = fullH / 2
  const cardW = fullH * CARD_AR
  const gap = Math.max(4, Math.round(cardW * GAP))
  const step = cardW + gap
  const pad = Math.max(16, Math.round(box.w * PAD))
  const label = Math.max(9, Math.round(box.h * LABEL))

  // Centre the focused card: the track slides, the card never moves itself.
  const xFor = React.useCallback(
    (i: number) => box.w / 2 - (i * step + cardW / 2),
    [box.w, step, cardW]
  )
  const x = useMotionValue(0)
  const target = xFor(index)

  const swing = reduced
    ? { duration: 0 }
    : { duration: 0.7, ease: "easeOut" as const }
  const spring = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 260, damping: 34, mass: 0.9 }

  // The track is driven by a motion value rather than an `animate` prop so a
  // drag that starts mid-spring reads the real position, not where the spring
  // was headed - otherwise the release snaps a card off.
  React.useEffect(() => {
    if (dragging) return
    const run = animate(x, target, spring)
    return () => run.stop()
    // `spring` is a literal, so `reduced` (all it derives from) stands in for it.
  }, [target, dragging, reduced, x]) // eslint-disable-line react-hooks/exhaustive-deps

  // Wheel and trackpad. Both axes step the strip.
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let acc = 0
    let until = 0

    const onWheel = (e: WheelEvent) => {
      // Trackpads report the dominant axis; take whichever is stronger.
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      // Scroll chaining: once the strip is against an end, hand the gesture
      // back to the page. Without this a full-height carousel is a scroll trap
      // with no way past it.
      const stuck = (delta > 0 && index === last) || (delta < 0 && index === 0)
      if (stuck) {
        acc = 0
        return
      }
      e.preventDefault()
      const now = e.timeStamp
      if (now < until) return
      acc += delta
      if (Math.abs(acc) < WHEEL_THRESHOLD) return
      go(index + Math.sign(acc))
      acc = 0
      until = now + WHEEL_COOLDOWN
    }

    stage.addEventListener("wheel", onWheel, { passive: false })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [go, index, last])

  // Keyboard navigation when focused anywhere inside the stage.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1)
    if (e.key === "ArrowRight") go(index + 1)
    if (e.key === "Home") go(0)
    if (e.key === "End") go(last)
  }

  // Autoplay
  React.useEffect(() => {
    if (!autoplay || paused || dragging) return
    const id = setInterval(() => go(index >= last ? 0 : index + 1), autoplayDelay)
    return () => clearInterval(id)
  }, [autoplay, autoplayDelay, dragging, go, index, last, paused])

  const active = items[index] ?? items[0]
  const accent = active?.accent ?? "#8a8a8a"
  const titleSize = Math.max(28, Math.round(box.h * TITLE))
  const lines = active?.title.split("\n") ?? []

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "relative w-full h-[600px] sm:h-[700px] lg:h-[800px] overflow-hidden bg-black text-white select-none focus:outline-none font-sans rounded-2xl border border-white/10 shadow-2xl",
        className
      )}
    >
      {/* Graded backdrop image */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={active?.id ?? index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={swing}
          className="absolute inset-0 z-0 bg-cover bg-center filter grayscale brightness-50 contrast-125"
          style={{
            backgroundImage: `url(${active?.image})`,
            backgroundColor: accent,
            backgroundBlendMode: "overlay",
          }}
        />
      </AnimatePresence>

      {/* Vignette & Grain */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/40 to-black/60" />
      <div
        className="absolute inset-0 z-[2] opacity-20 pointer-events-none"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Top Navigation / Brand bar */}
      <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between p-6 text-xs uppercase tracking-widest text-white/80 border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>←</span> BACK
            </button>
          )}
        </div>
        <div className="font-bold tracking-[0.2em] text-white">
          {brand ?? "EXECUTIVE SYSTEM"}
        </div>
        <div>
          {onMenu && (
            <button
              onClick={onMenu}
              className="hover:text-white transition-colors"
            >
              MENU
            </button>
          )}
        </div>
      </header>

      {/* Headline & Meta overlay */}
      <div className="absolute inset-x-0 top-[18%] sm:top-[20%] z-10 px-6 sm:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active?.id ?? index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <h2
                className="font-black tracking-tight uppercase leading-[0.95] text-white drop-shadow-md"
                style={{ fontSize: `${titleSize}px` }}
              >
                {lines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right meta specs */}
        {active?.meta && active.meta.length > 0 && (
          <div className="flex md:flex-col gap-4 text-xs font-mono tracking-widest text-white/70 border-l border-white/20 pl-4 py-1">
            {active.meta.map((m, i) => (
              <div key={i} className="whitespace-nowrap uppercase">
                {m}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filmstrip stage area */}
      <div
        className="absolute inset-x-0 bottom-[12%] sm:bottom-[10%] z-10 overflow-hidden"
        style={{ height: `${fullH + 20}px` }}
      >
        <motion.div
          className="flex items-start cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{
            left: xFor(last),
            right: xFor(0),
          }}
          dragElastic={0.1}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_, info) => {
            setDragging(false)
            const offset = info.offset.x
            const velocity = info.velocity.x
            if (Math.abs(offset) > step / 3 || Math.abs(velocity) > 300) {
              const dir = offset > 0 ? -1 : 1
              go(index + dir)
            }
          }}
        >
          {items.map((item, i) => {
            const isFocused = i === index
            return (
              <motion.div
                key={item.id ?? i}
                onClick={() => go(i)}
                className={cn(
                  "relative shrink-0 rounded-lg overflow-hidden border transition-all duration-300",
                  isFocused
                    ? "border-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.4)] z-20"
                    : "border-white/20 opacity-60 hover:opacity-90 z-10"
                )}
                style={{
                  width: `${cardW}px`,
                  height: isFocused ? `${fullH}px` : `${halfH}px`,
                  marginRight: `${gap}px`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-[10px] font-mono tracking-wider truncate text-white/90">
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}. {item.title.split("\n")[0]}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Bottom Progress Bar & Counter */}
      <footer className="absolute bottom-0 inset-x-0 z-10 px-6 py-4 flex items-center justify-between text-xs font-mono text-white/60 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div>
          {index + 1 < 10 ? `0${index + 1}` : index + 1} / {last + 1 < 10 ? `0${last + 1}` : last + 1}
        </div>
        <div className="w-1/3 max-w-[200px] h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#FE5000]"
            animate={{ width: `${((index + 1) / items.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            ← PREV
          </button>
          <button
            onClick={() => go(index + 1)}
            disabled={index === last}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            NEXT →
          </button>
        </div>
      </footer>
    </div>
  )
}
