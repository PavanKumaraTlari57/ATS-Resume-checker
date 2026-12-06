import { Link } from "react-router-dom"

// A simple placeholder logo: a purple icon with a document and a scan line.
// You can replace it later with your own logo.
export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      </span>
      ResuMetrX
    </Link>
  )
}
