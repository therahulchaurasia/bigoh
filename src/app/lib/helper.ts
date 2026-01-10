const getComplexityDetails = (complexity: string) => {
  // Normalize string just in case
  const c = complexity.trim()

  switch (c) {
    case "O(1)":
      return {
        label: "Constant Time (Excellent)",
        color: "text-green-600",
        bg: "bg-green-50",
      }
    case "O(log N)":
      return {
        label: "Logarithmic Time (Great)",
        color: "text-blue-600",
        bg: "bg-blue-50",
      }
    case "O(N)":
      return {
        label: "Linear Time (Good)",
        color: "text-yellow-600",
        bg: "bg-yellow-50",
      }
    case "O(N log N)":
      return {
        label: "Linearithmic Time (Fair)",
        color: "text-orange-600",
        bg: "bg-orange-50",
      }
    case "O(N^2)":
      return {
        label: "Quadratic Time (Poor)",
        color: "text-red-600",
        bg: "bg-red-50",
      }
    default:
      // Handle O(N^3) or unknown
      if (c.startsWith("O(N^")) {
        return {
          label: "Polynomial Time (Very Slow)",
          color: "text-red-800",
          bg: "bg-red-100",
        }
      }
      return {
        label: "Complexity Analyzed",
        color: "text-gray-600",
        bg: "bg-gray-50",
      }
  }
}

export { getComplexityDetails }
