"use client"

import Editor from "@monaco-editor/react"
import { useState } from "react"
import ComplexityCard from "./ComplexityCard"
import EditorHeader from "./EditorHeader"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

const CodeEditor = () => {
  // --- STATE ---
  const [language, setLanguage] = useState("javascript")
  const [code, setCode] = useState("// Write your code here...")

  // Results State
  const [timeComplexity, setTimeComplexity] = useState<string | null>(null)
  const [timeReason, setTimeReason] = useState<string | null>(null) // Prepared for when you add it
  const [spaceComplexity, setSpaceComplexity] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // --- HANDLERS ---
  const handleEditorChange = (value: string | undefined) => {
    setCode(value || "")
  }

  const handleAnalyze = async () => {
    console.log("Analyzing code:", code)
    setLoading(true)

    // Reset
    setTimeComplexity(null)
    setTimeReason(null)
    setSpaceComplexity(null)

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code }),
      })

      if (!response.ok) throw new Error("Failed to connect")

      const data = await response.json()

      // Update State
      setTimeComplexity(data.time_complexity || data.complexity)
      setTimeReason(data.time_reason) // If backend sends it

      // Keeping Space simple for now as requested
      setSpaceComplexity("O(1)")
    } catch (error) {
      console.error(error)
      alert("Error analyzing code. Is the backend running?")
    } finally {
      setLoading(false)
    }
  }

  // --- RENDER ---
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* 1. Header Component */}
      <EditorHeader
        language={language}
        setLanguage={setLanguage}
        onAnalyze={handleAnalyze}
        loading={loading}
      />

      {/* 2. Editor Area */}
      <div className="h-100 border border-gray-300 rounded-lg overflow-hidden shadow-sm">
        <Editor
          height="100%"
          language={language}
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

      {/* 3. Results Component (Reused!) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ComplexityCard
          title="Time Complexity"
          complexity={timeComplexity}
          loading={loading}
          reason={timeReason}
        />

        <ComplexityCard
          title="Space Complexity"
          complexity={spaceComplexity}
          loading={loading}
          // reason={spaceReason} // You can uncomment this when you add Space Logic later
        />
      </div>
    </div>
  )
}

export default CodeEditor
