// Centralized language list
const LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  // { label: "Python", value: "python" },
  // { label: "Java", value: "java" },
  // { label: "C++", value: "cpp" },
]

interface EditorHeaderProps {
  language: string
  setLanguage: (lang: string) => void
  onAnalyze: () => void
  loading: boolean
}

const EditorHeader = ({
  language,
  setLanguage,
  onAnalyze,
  loading,
}: EditorHeaderProps) => {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-4">
        <label className="text-sm font-medium">Language:</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="block w-40 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border bg-gray-50"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={onAnalyze}
        disabled={loading}
        className={`px-6 py-2 rounded-md font-semibold text-white transition-all flex items-center space-x-2 ${
          loading
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading && (
          // Simple SVG Spinner
          <svg
            className="animate-spin h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        <span>{loading ? "Analyzing..." : "Analyze Complexity"}</span>
      </button>
    </div>
  )
}

export default EditorHeader
