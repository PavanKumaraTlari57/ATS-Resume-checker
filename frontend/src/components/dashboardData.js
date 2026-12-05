// Demo data shared by the desktop and the phone dashboards.
// The job needs 10 skills and the sample resume has 7 of them = 70%.

export const REQUIRED = 10

export const matched = [
  "JavaScript",
  "HTML",
  "CSS",
  "SQL",
  "Git & GitHub",
  "Python",
  "Data Structures",
]

export const missing = ["React", "REST APIs", "Docker"]

export const score = Math.round((matched.length / REQUIRED) * 100)

// Skills analysis: how many required skills you have in each group
export const groups = [
  { name: "Programming", have: 2, need: 2 },
  { name: "Web development", have: 2, need: 4 },
  { name: "Databases and tools", have: 2, need: 3 },
  { name: "CS fundamentals", have: 1, need: 1 },
]

export const suggestions = [
  "Add React to your skills and build one small project with it.",
  "Learn REST API basics and mention an API you built.",
  "Learn Docker basics and add it to your skills.",
]

// Used to draw the circular gauge
export const RADIUS = 42
export const CIRCUMFERENCE = 2 * Math.PI * RADIUS
