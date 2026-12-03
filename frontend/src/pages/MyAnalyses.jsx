import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../api"

// The backend sends times in UTC without a "Z", so we add it ourselves
function formatDate(value) {
  if (!value) return ""
  return new Date(value + "Z").toLocaleString()
}

export default function MyAnalyses() {
  const navigate = useNavigate()

  const [analyses, setAnalyses] = useState(null) // null means "still loading"
  const [error, setError] = useState("")

  useEffect(() => {
    api
      .get("/analyses")
      .then((response) => setAnalyses(response.data))
      .catch((err) => {
        // Not logged in: go to the login page
        if (err.response?.status === 401) {
          navigate("/login")
          return
        }
        setError("Could not load your analyses. Please try again.")
      })
  }, [navigate])

  return (
    <div className="min-h-screen bg-slate-900 p-4">
      <div className="mx-auto max-w-2xl">
        <Link to="/dashboard" className="text-sm text-blue-300 underline">
          Back to dashboard
        </Link>

        <h1 className="mb-6 mt-2 text-3xl font-bold text-white">
          My analyses
        </h1>

        {error && (
          <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {analyses === null && !error && (
          <p className="text-slate-300">Loading...</p>
        )}

        {analyses && analyses.length === 0 && (
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <p className="mb-3 text-slate-600">
              You have not analyzed any resume yet.
            </p>
            <Link to="/analyze" className="text-blue-600 underline">
              Analyze your first resume
            </Link>
          </div>
        )}

        {analyses &&
          analyses.map((item) => (
            <Link
              key={item.analysis_id}
              to={`/analyses/${item.analysis_id}`}
              className="mb-4 flex items-center justify-between rounded-2xl bg-white p-5 shadow-lg hover:bg-slate-50"
            >
              <div>
                <p className="font-semibold">{item.job_title}</p>
                <p className="text-sm text-slate-500">
                  {item.resume_file_name}
                </p>
                <p className="text-xs text-slate-400">
                  {formatDate(item.created_at)}
                </p>
              </div>

              <p className="text-3xl font-bold text-blue-600">
                {item.ats_score}%
              </p>
            </Link>
          ))}
      </div>
    </div>
  )
}
