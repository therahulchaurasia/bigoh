import React from "react"
import { getComplexityDetails } from "../lib/helper"

interface ComplexityCardProps {
  title: string
  complexity: string | null
  loading?: boolean
  reason?: string | null
}

const ComplexityCard = ({ title, complexity, loading, reason }: ComplexityCardProps) => {
  const details = complexity ? getComplexityDetails(complexity) : null

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center min-h-[180px] transition-all duration-300">
      <h3 className="text-gray-500 font-medium uppercase tracking-wider text-sm mb-4">
        {title}
      </h3>

      {loading ? (
        // --- SKELETON LOADER STATE ---
        <div className="w-full flex flex-col items-center animate-pulse space-y-4">
          {/* Big Text Placeholder */}
          <div className="h-10 w-32 bg-gray-200 rounded-md"></div>
          
          {/* Pill/Badge Placeholder */}
          <div className="h-6 w-48 bg-gray-100 rounded-full"></div>
          
          {/* Reason Text Placeholder (Optional, adds realism) */}
          <div className="h-3 w-4/5 bg-gray-50 rounded mt-2"></div>
        </div>
      ) : (
        // --- DATA LOADED STATE ---
        <>
          <div className={`text-4xl font-bold ${details ? details.color : "text-gray-800"}`}>
            {complexity || <span className="text-gray-300 text-2xl">-</span>}
          </div>

          {/* Dynamic Label */}
          {details && (
            <div className={`mt-3 px-3 py-1 rounded-full text-xs font-semibold ${details.bg} ${details.color}`}>
              {details.label}
            </div>
          )}

          {/* The "Why" Explanation */}
          {reason && (
            <p className="mt-4 text-sm text-gray-500 text-center italic max-w-[90%] leading-relaxed">
              "{reason}"
            </p>
          )}
        </>
      )}
    </div>
  )
}

export default React.memo(ComplexityCard)