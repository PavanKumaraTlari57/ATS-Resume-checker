import { Link } from "react-router-dom"
import Logo from "./Logo"

const linkClass = "text-sm text-slate-400 transition-colors hover:text-white"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            AI-powered resume analysis. See how well your resume matches a job
            and what to improve.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">Explore</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/features" className={linkClass}>
                Features
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkClass}>
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-white">
            Legal and contact
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/terms" className={linkClass}>
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              {/* Placeholder: replace with your real contact email */}
              <a href="mailto:hello@example.com" className={linkClass}>
                hello@example.com
              </a>
            </li>
            <li className="flex gap-4 pt-1">
              {/* Placeholders: replace "#" with your real links */}
              <a href="#" className={linkClass}>
                GitHub
              </a>
              <a href="#" className={linkClass}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ResuMetrX. All rights reserved.
      </div>
    </footer>
  )
}
