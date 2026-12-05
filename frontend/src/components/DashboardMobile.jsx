import { useEffect, useState } from "react"
import {
  CIRCUMFERENCE,
  RADIUS,
  REQUIRED,
  groups,
  matched,
  missing,
  score,
  suggestions,
} from "./dashboardData"

// The dashboard for phones: tall and stacked, with normal readable text.

function Label({ children }) {
  return (
    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
      {children}
    </h4>
  )
}

function Badges({ items, className }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={`rounded-full px-3 py-1 text-xs font-medium ${className}`}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export default function DashboardMobile() {
  // Starts hidden, then fades in. The gauge and bars fill up at the same time.
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div
      className={`rounded-2xl bg-slate-800 p-5 text-left text-white shadow-2xl ring-1 ring-violet-400/30 transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Header */}
      <h3 className="text-lg font-bold">AI Resume Analysis</h3>
      <span className="mt-2 inline-block rounded-full bg-violet-500/20 px-3 py-1 text-xs text-violet-200">
        Target role: Full Stack Developer
      </span>

      {/* Gauge */}
      <div className="my-6 flex flex-col items-center">
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="9"
              className="stroke-slate-700"
            />
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              stroke="#a78bfa"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={
                visible ? CIRCUMFERENCE * (1 - score / 100) : CIRCUMFERENCE
              }
              style={{ transition: "stroke-dashoffset 1.4s ease-out" }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold leading-none">{score}%</span>
            <span className="mt-1 text-xs text-slate-400">ATS score</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-300">
          {matched.length} of {REQUIRED} required skills matched
        </p>
      </div>

      {/* Skills */}
      <div className="mb-5">
        <Label>Matched skills</Label>
        <Badges items={matched} className="bg-green-500/20 text-green-300" />
      </div>

      <div className="mb-5">
        <Label>Missing skills</Label>
        <Badges items={missing} className="bg-red-500/20 text-red-300" />
      </div>

      <div className="mb-5">
        <Label>Skills analysis</Label>
        <div className="space-y-3">
          {groups.map((group) => (
            <div key={group.name}>
              <div className="mb-1 flex justify-between text-xs text-slate-300">
                <span>{group.name}</span>
                <span>
                  {group.have} of {group.need}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-violet-400"
                  style={{
                    width: visible
                      ? `${(group.have / group.need) * 100}%`
                      : "0%",
                    transition: "width 1.2s ease-out",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <Label>Improvement suggestions</Label>
        <div className="space-y-2">
          {suggestions.map((tip) => (
            <p
              key={tip}
              className="rounded-lg bg-slate-700/60 p-3 text-sm leading-snug text-slate-200"
            >
              {tip}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
