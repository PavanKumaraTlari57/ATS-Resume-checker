// A demo analysis dashboard shown in the hero section.
// It has the same shape as the resume picture, and all sizes use "cqw"
// (a percentage of the box width), so it scales with the resume.
// Demo data: the job needs 10 skills and the resume has 7 of them = 70%.

const REQUIRED = 10

const matched = [
  "JavaScript",
  "HTML",
  "CSS",
  "SQL",
  "Git & GitHub",
  "Python",
  "Data Structures",
]
const missing = ["React", "REST APIs", "Docker"]

const score = Math.round((matched.length / REQUIRED) * 100)

// Skills analysis: how many required skills you have in each group
const groups = [
  { name: "Programming", have: 2, need: 2 },
  { name: "Web development", have: 2, need: 4 },
  { name: "Databases and tools", have: 2, need: 3 },
  { name: "CS fundamentals", have: 1, need: 1 },
]

const suggestions = [
  "Add React to your skills and build one small project with it.",
  "Learn REST API basics and mention an API you built.",
  "Learn Docker basics and add it to your skills.",
]

const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function Label({ children }) {
  return (
    <h4 className="mb-[0.8cqw] text-[1.15cqw] font-semibold uppercase tracking-wide text-slate-400">
      {children}
    </h4>
  )
}

function Badges({ items, className }) {
  return (
    <div className="flex flex-wrap gap-[0.8cqw]">
      {items.map((item) => (
        <span
          key={item}
          className={`rounded-full px-[1.2cqw] py-[0.5cqw] text-[1.35cqw] font-medium ${className}`}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export default function DashboardPreview({ active = false }) {
  return (
    <div className="flex h-full w-full flex-col gap-[2cqw] bg-slate-800 p-[3cqw] text-left text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-[2.6cqw] font-bold">AI Resume Analysis</h3>
        <span className="rounded-full bg-violet-500/20 px-[1.5cqw] py-[0.6cqw] text-[1.3cqw] text-violet-200">
          Target role: Full Stack Developer
        </span>
      </div>

      {/* Main area */}
      <div className="grid min-h-0 flex-1 grid-cols-[26cqw_1fr] gap-[3cqw]">
        {/* Left: the gauge */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative h-[22cqw] w-[22cqw]">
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
                  active ? CIRCUMFERENCE * (1 - score / 100) : CIRCUMFERENCE
                }
                style={{ transition: "stroke-dashoffset 1.4s ease-out" }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[5.5cqw] font-bold leading-none">
                {score}%
              </span>
              <span className="mt-[0.5cqw] text-[1.2cqw] text-slate-400">
                ATS score
              </span>
            </div>
          </div>

          <p className="mt-[1.5cqw] text-center text-[1.3cqw] text-slate-300">
            {matched.length} of {REQUIRED} required skills matched
          </p>
        </div>

        {/* Right: skills */}
        <div className="flex min-w-0 flex-col justify-center gap-[2.2cqw]">
          <div>
            <Label>Matched skills</Label>
            <Badges items={matched} className="bg-green-500/20 text-green-300" />
          </div>

          <div>
            <Label>Missing skills</Label>
            <Badges items={missing} className="bg-red-500/20 text-red-300" />
          </div>

          <div>
            <Label>Skills analysis</Label>
            <div className="grid grid-cols-2 gap-x-[3cqw] gap-y-[1.2cqw]">
              {groups.map((group) => (
                <div key={group.name}>
                  <div className="mb-[0.4cqw] flex justify-between text-[1.25cqw] text-slate-300">
                    <span>{group.name}</span>
                    <span>
                      {group.have} of {group.need}
                    </span>
                  </div>
                  <div className="h-[0.8cqw] w-full rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full bg-violet-400"
                      style={{
                        width: active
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
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <Label>Improvement suggestions</Label>
        <div className="grid grid-cols-3 gap-[1.5cqw]">
          {suggestions.map((tip) => (
            <p
              key={tip}
              className="rounded-[1cqw] bg-slate-700/60 p-[1.3cqw] text-[1.3cqw] leading-snug text-slate-200"
            >
              {tip}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}