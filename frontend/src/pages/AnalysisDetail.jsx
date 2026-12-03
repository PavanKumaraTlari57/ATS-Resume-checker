import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import api from "../api"
import Results from "../components/Results"

// The backend sends times in UTC without a "Z", so we add it ourselves
function formatDate(value) {
  if (!value) return ""
  return new Date(value + "Z").toLocaleString()
}

export default function AnalysisDetail() {
  const navigate = useNavigate()
  const { id } = useParams() // the analysis ID from the address bar

  const [analysis, setAnalysis] = useState(null) // null means "still loading"
  const [error, setError] = useState("")

  useEffect(() => {
    api
      .get(`/analyses/${id}`)
      .then((response) => setAnalysis(response.data))
      .catch((err) => {
        const status = err.response?.status

        // Not logged in: go to the login page
        if (status === 401) {
          navigate("/login")
          return
        }

        if (status === 404 || status === 422) {
          setError("This analysis was not found.")
          return
        }

        setError("Could not load this analysis. Please try again.")
      })
  }, [id, navigate])

  return (
    <div className="min-h-screen bg-slate-900 p-4">
      <div className="mx-auto max-w-2xl">
        <Link to="/analyses" className="text-sm text-blue-300 underline">
          Back to my analyses
        </Link>

        {error && (
          <p className="mb-4 mt-4 rounded bg-red-100 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {!analysis && !error && (
          <p className="mt-4 text-slate-300">Loading...</p>
        )}

        {analysis && (
          <>
            <h1 className="mb-1 mt-2 text-2xl font-bold text-white">
              {analysis.job_title}
            </h1>
            <p className="mb-6 text-sm text-slate-400">
              {analysis.resume_file_name} · {formatDate(analysis.created_at)}
            </p>

            {/* This endpoint calls the score "ats_score", but Results
                expects "match_score", so we pass both names along. */}
            <Results
              analysis={{ ...analysis, match_score: analysis.ats_score }}
            />
          </>
        )}
      </div>
    </div>
  )
}
