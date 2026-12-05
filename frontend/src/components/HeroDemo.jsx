import { useEffect, useRef, useState } from "react"
import resumeCard from "../assets/resume-card.webp"
import DashboardPreview from "./DashboardPreview"
import DashboardMobile from "./DashboardMobile"

const SCAN_MS = 4000 // must match the animation time in index.css (4s)
const TRANSFORM_DELAY_MS = 900 // how long the highlights stay before the swap

// Same corner shape as the resume picture
const CORNERS = "3.8% / 4.55%"

// The boxes drawn over the resume picture.
// top / height are percentages of the picture, so they stay in the right
// place at any screen size. "at" is when (in milliseconds after the scan
// starts) the box lights up. Change it if it feels off.
const SECTIONS = [
  { name: "education", top: 17.9, height: 20.5, at: 800 },
  { name: "skills", top: 39.2, height: 15.0, at: 1650 },
  { name: "projects", top: 55.4, height: 16.8, at: 2300 },
  { name: "experience", top: 73.2, height: 11.8, at: 3000 },
  { name: "certifications", top: 85.7, height: 11.9, at: 3500 },
]
const BOX_LEFT = 33.9
const BOX_WIDTH = 64.6

// Watches a screen condition, for example "is the screen narrower than 768px?"
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)

    media.addEventListener("change", update)
    update()

    return () => media.removeEventListener("change", update)
  }, [query])

  return matches
}

function getHint(status, touchMode) {
  if (status === "idle") {
    return touchMode
      ? "Tap the resume to scan it"
      : "Move your cursor over the resume to scan it"
  }
  if (status === "scanning") return "Scanning your resume..."
  if (status === "scanned") {
    return "Scan complete: education, skills, projects, experience, and certifications found"
  }
  return touchMode
    ? "This is what ResuMetrX shows you. Tap to replay."
    : "This is what ResuMetrX shows you. Move away to replay."
}

// The resume picture with the boxes and the scan line on top of it
function ResumeScan({ highlight, scanning }) {
  return (
    <>
      <img
        src={resumeCard}
        alt="Sample resume of a software engineer"
        draggable={false}
        className="block h-full w-full select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ borderRadius: CORNERS }}
      >
        {SECTIONS.map(({ name, top, height }) => (
          <div
            key={name}
            className={`absolute rounded-xl bg-violet-500/15 ring-2 ring-violet-500 transition-opacity duration-500 ${
              highlight[name] ? "opacity-100" : "opacity-0"
            }`}
            style={{
              top: `${top}%`,
              height: `${height}%`,
              left: `${BOX_LEFT}%`,
              width: `${BOX_WIDTH}%`,
            }}
          />
        ))}

        {scanning && <div className="scan-line" />}
      </div>
    </>
  )
}

export default function HeroDemo() {
  // "idle" -> "scanning" -> "scanned" -> "analyzed"
  const [status, setStatus] = useState("idle")
  const [highlight, setHighlight] = useState({})
  const timers = useRef([])

  // compact = a narrow screen (phone): we use the tall dashboard
  const compact = useMediaQuery("(max-width: 767px)")
  // touchMode = the device cannot hover (phone or tablet): we use taps
  const touchMode = useMediaQuery("(hover: none)")

  const showDashboard = status === "analyzed"

  function clearTimers() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // Stop any running timers if the page is closed
  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  function startScan() {
    if (status !== "idle") return

    setStatus("scanning")
    setHighlight({})

    // Light up each section at its time
    SECTIONS.forEach(({ name, at }) => {
      const id = setTimeout(() => {
        setHighlight((previous) => ({ ...previous, [name]: true }))
      }, at)
      timers.current.push(id)
    })

    // Scan finished
    timers.current.push(setTimeout(() => setStatus("scanned"), SCAN_MS))

    // Then the resume turns into the dashboard
    timers.current.push(
      setTimeout(() => setStatus("analyzed"), SCAN_MS + TRANSFORM_DELAY_MS)
    )
  }

  function resetScan() {
    clearTimers()
    setStatus("idle")
    setHighlight({})
  }

  // Mouse: hover starts the scan and moving away resets it.
  // Touch: a tap starts the scan, and a tap on the dashboard replays it.
  const handlers = {
    onMouseEnter: () => {
      if (!touchMode) startScan()
    },
    onMouseLeave: () => {
      if (!touchMode) resetScan()
    },
    onClick: () => {
      if (!touchMode) return
      if (status === "idle") startScan()
      else if (status === "analyzed") resetScan()
    },
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      {compact ? (
        /* Phone layout: the box changes from the resume to a taller dashboard */
        <div className="cursor-pointer" {...handlers}>
          {showDashboard ? (
            <DashboardMobile />
          ) : (
            <div
              className="relative shadow-2xl"
              style={{ aspectRatio: "1155 / 966", borderRadius: CORNERS }}
            >
              <ResumeScan
                highlight={highlight}
                scanning={status === "scanning"}
              />
            </div>
          )}
        </div>
      ) : (
        /* Laptop and desktop layout: two layers of exactly the same size */
        <div
          className="relative cursor-pointer shadow-2xl"
          style={{
            aspectRatio: "1155 / 966",
            borderRadius: CORNERS,
            containerType: "inline-size",
          }}
          {...handlers}
        >
          {/* Layer 1: the resume picture, with the boxes and the scan line */}
          <div
            aria-hidden={showDashboard}
            className={`absolute inset-0 transition-all duration-700 ${
              showDashboard
                ? "pointer-events-none scale-[0.97] opacity-0 blur-sm"
                : "scale-100 opacity-100"
            }`}
          >
            <ResumeScan
              highlight={highlight}
              scanning={status === "scanning"}
            />
          </div>

          {/* Layer 2: the dashboard, exactly the same size as the resume */}
          <div
            aria-hidden={!showDashboard}
            className={`absolute inset-0 overflow-hidden ring-1 ring-violet-400/30 transition-all duration-700 ${
              showDashboard
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-[0.98] opacity-0"
            }`}
            style={{ borderRadius: CORNERS }}
          >
            <DashboardPreview active={showDashboard} />
          </div>
        </div>
      )}

      <p className="mt-3 text-center text-sm text-slate-400">
        {getHint(status, touchMode)}
      </p>

      {compact && (
        <p className="mt-2 text-center text-xs text-violet-300">
          💻 Open on a laptop for a better view
        </p>
      )}
    </div>
  )
}
