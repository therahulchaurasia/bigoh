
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
        className={`px-6 py-2 rounded-md font-semibold text-white transition-colors ${
          loading
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Analyzing..." : "Analyze Complexity"}
      </button>
    </div>
  )
}

export default EditorHeader
