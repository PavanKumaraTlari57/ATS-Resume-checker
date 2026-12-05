import { Link } from "react-router-dom"
import HeroDemo from "../components/HeroDemo"

const features = [
  {
    icon: "📊",
    title: "Resume Match",
    text: "See how well your resume fits a job description, with a clear score from 0 to 100.",
  },
  {
    icon: "🏷️",
    title: "Skill Match",
    text: "Find out which required skills you already have and which ones are missing.",
  },
  {
    icon: "🤖",
    title: "AI Insights",
    text: "Get a summary, strengths, weaknesses, and practical tips to improve your resume.",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Top bar */}
      <header className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold">
          ResuMetrX
        </Link>

        <nav className="flex items-center gap-3">
          <Link to="/login" className="px-3 py-2 text-sm hover:underline">
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500"
          >
            Register
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 py-12 text-center">
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
          Resume <span className="text-blue-400">→</span> AI Analysis{" "}
          <span className="text-blue-400">→</span> Career Insights
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300">
          Upload your resume, paste a job description, and see your match
          score, skill gaps, and AI feedback in seconds.
        </p>

        <div className="mb-10">
          <HeroDemo />
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="rounded bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
          >
            Get started
          </Link>
          <Link
            to="/login"
            className="rounded border border-slate-500 px-6 py-3 font-semibold hover:bg-slate-800"
          >
            I already have an account
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-16 sm:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl bg-slate-800 p-6 shadow-lg"
          >
            <p className="mb-3 text-3xl">{feature.icon}</p>
            <h2 className="mb-2 text-lg font-semibold">{feature.title}</h2>
            <p className="text-sm text-slate-300">{feature.text}</p>
          </div>
        ))}
      </section>

      <footer className="pb-8 text-center text-sm text-slate-500">
        ResuMetrX
      </footer>
    </div>
  )
}
