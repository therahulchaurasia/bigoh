"use client"

import React, { useState } from "react"
import Editor from "@monaco-editor/react"

// The languages we want to support in the dropdown
const LANGUAGES = [
  { label: "Python", value: "python" },
  { label: "JavaScript", value: "javascript" },
  { label: "Java", value: "java" },
  { label: "C++", value: "cpp" },
]

const CodeEditor = () => {
  // State for the editor
  const [language, setLanguage] = useState("python")
  const [code, setCode] = useState("// Write your code here...")

  // State for the results
  const [timeComplexity, setTimeComplexity] = useState<string | null>(null)
  const [spaceComplexity, setSpaceComplexity] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleEditorChange = (value: string | undefined) => {
    setCode(value || "")
  }

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value)
    // Optional: Reset code template when language changes?
    // For now, we leave the code as is so they don't lose work.
  }

  const handleAnalyze = async () => {
    setLoading(true)
    // Simulating an API call for now to show the UI state
    setTimeout(() => {
      setTimeComplexity("O(N)")
      setSpaceComplexity("O(1)")
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* 1. Header: Language & Action */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium ">Language:</label>
          <select
            value={language}
            onChange={handleLanguageChange}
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
          onClick={handleAnalyze}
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

      {/* 2. The Editor */}
      <div className="h-[400px] border border-gray-300 rounded-lg overflow-hidden shadow-sm">
        <Editor
          height="100%"
          language={language} // <--- This dynamically updates syntax highlighting
          value={code}
          theme="light"
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      {/* 3. Results Section (The Two Boxes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Time Complexity Box */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center min-h-[150px]">
          <h3 className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-2">
            Time Complexity
          </h3>
          <div className="text-4xl font-bold text-gray-800">
            {timeComplexity || (
              <span className="text-gray-300 text-2xl">-</span>
            )}
          </div>
          {timeComplexity && (
            <p className="text-xs text-green-600 mt-2 font-medium">
              Linear Time
            </p>
          )}
        </div>

        {/* Space Complexity Box */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center min-h-[150px]">
          <h3 className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-2">
            Space Complexity
          </h3>
          <div className="text-4xl font-bold text-gray-800">
            {spaceComplexity || (
              <span className="text-gray-300 text-2xl">-</span>
            )}
          </div>
          {spaceComplexity && (
            <p className="text-xs text-blue-600 mt-2 font-medium">
              Constant Space
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CodeEditor
