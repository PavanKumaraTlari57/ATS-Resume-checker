import { useEffect, useRef, useState } from "react"
import resumeCard from "../assets/resume-card.webp"
import DashboardPreview from "./DashboardPreview"

const SCAN_MS = 4000 // must match the animation time in index.css (4s)
const TRANSFORM_DELAY_MS = 300 // how long the highlights stay before the swap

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

const hints = {
  idle: "Move your cursor over the resume to scan it",
  scanning: "Scanning your resume...",
  scanned:
    "Scan complete: education, skills, projects, experience, and certifications found",
  analyzed: "This is what ResuMetrX shows you. Move away to replay.",
}

export default function HeroDemo() {
  // "idle" -> "scanning" -> "scanned" -> "analyzed"
  const [status, setStatus] = useState("idle")
  const [highlight, setHighlight] = useState({})
  const timers = useRef([])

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

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div
        className="relative cursor-pointer shadow-2xl"
        style={{
          aspectRatio: "1155 / 966",
          borderRadius: CORNERS,
          containerType: "inline-size",
        }}
        onMouseEnter={startScan}
        onMouseLeave={resetScan}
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

            {status === "scanning" && <div className="scan-line" />}
          </div>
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

      <p className="mt-3 text-center text-sm text-slate-400">{hints[status]}</p>
    </div>
  )
}
