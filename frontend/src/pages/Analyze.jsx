import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../api"
import Results from "../components/Results"

function getErrorMessage(error) {
  const detail = error.response?.data?.detail

  // Our own messages, like "Only PDF files are allowed"
  if (typeof detail === "string") return detail

  // Validation messages, like "String should have at least 20 characters"
  if (Array.isArray(detail) && detail.length > 0) {
    return detail[0].msg.replace("Value error, ", "")
  }

  return "Something went wrong. Please try again."
}

export default function Analyze() {
  const navigate = useNavigate()

  // Step 1: upload
  const [file, setFile] = useState(null)
  const [resume, setResume] = useState(null)
  const [uploadError, setUploadError] = useState("")
  const [uploading, setUploading] = useState(false)

  // Step 2: analyze
  const [jobDescription, setJobDescription] = useState("")
  const [analysis, setAnalysis] = useState(null)
  const [analyzeError, setAnalyzeError] = useState("")
  const [analyzing, setAnalyzing] = useState(false)

  async function handleUpload(event) {
    event.preventDefault()

    if (!file) {
      setUploadError("Please choose a PDF file first.")
      return
    }

    setUploadError("")
    setUploading(true)

    try {
      // Files are sent as "form data", and the field name must be "file"
      const formData = new FormData()
      formData.append("file", file)

      const response = await api.post("/resumes/upload", formData)
      setResume(response.data)
      setAnalysis(null)
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login")
        return
      }
      setUploadError(getErrorMessage(err))
    } finally {
      setUploading(false)
    }
  }

  async function handleAnalyze(event) {
    event.preventDefault()
    setAnalyzeError("")
    setAnalyzing(true)

    try {
      const response = await api.post(`/resumes/${resume.id}/analyze`, {
        job_description: jobDescription,
      })
      setAnalysis(response.data)
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login")
        return
      }
      setAnalyzeError(getErrorMessage(err))
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 p-4">
      <div className="mx-auto max-w-2xl">
        <Link to="/dashboard" className="text-sm text-blue-300 underline">
          Back to dashboard
        </Link>

        <h1 className="mb-6 mt-2 text-3xl font-bold text-white">
          Analyze your resume
        </h1>

        {/* Step 1: upload */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="mb-1 text-lg font-semibold">1. Upload your resume</h2>
          <p className="mb-4 text-sm text-slate-500">PDF only, up to 5 MB.</p>

          {uploadError && (
            <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
              {uploadError}
            </p>
          )}

          <form onSubmit={handleUpload}>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setFile(e.target.files[0] || null)}
              className="mb-4 block w-full text-sm"
            />

            <button
              type="submit"
              disabled={uploading}
              className="rounded bg-blue-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload resume"}
            </button>
          </form>

          {resume && (
            <p className="mt-4 rounded bg-green-100 p-3 text-sm text-green-700">
              Uploaded: {resume.file_name} (
              {Math.round(resume.file_size / 1024)} KB)
            </p>
          )}
        </div>

        {/* Step 2: job description (appears after a successful upload) */}
        {resume && (
          <div className="mb-6 rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="mb-1 text-lg font-semibold">
              2. Paste the job description
            </h2>
            <p className="mb-4 text-sm text-slate-500">
              At least 20 characters.
            </p>

            {analyzeError && (
              <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
                {analyzeError}
              </p>
            )}

            <form onSubmit={handleAnalyze}>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={8}
                maxLength={10000}
                required
                placeholder="Paste the job description here..."
                className="mb-4 w-full rounded border border-slate-300 p-2"
              />

              <button
                type="submit"
                disabled={analyzing}
                className="rounded bg-blue-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
              >
                {analyzing ? "Analyzing..." : "Analyze resume"}
              </button>

              {analyzing && (
                <p className="mt-3 text-sm text-slate-500">
                  The AI is reading your resume. This can take up to a minute.
                </p>
              )}
            </form>
          </div>
        )}

        {analysis && <Results analysis={analysis} />}
      </div>
    </div>
  )
}
