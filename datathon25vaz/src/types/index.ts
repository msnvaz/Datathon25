export interface UrbanIssue {
  mainCategory: string
  subCategory: string
  confidence: number
}

export interface AnalysisResult {
  issues: UrbanIssue[]
  anonymizedImageUrl: string
  processingTime: number
}

export interface CategoryDefinition {
  name: string
  subCategories: string[]
  color: string
  icon: string
}

export const ISSUE_CATEGORIES: CategoryDefinition[] = [
  {
    name: "Road Issues",
    subCategories: [
      "Pothole Issues",
      "Damaged Road Issues",
      "Illegal Parking Issues",
      "Broken Road Sign Issues"
    ],
    color: "#ef4444",
    icon: "🛣️"
  },
  {
    name: "Public Cleanliness",
    subCategories: [
      "Littering/Garbage on Public Places",
      "Overflowing Waste Bins",
      "Unclean Public Toilets"
    ],
    color: "#10b981",
    icon: "🧹"
  },
  {
    name: "Environmental Issues",
    subCategories: [
      "Air Pollution",
      "Water Pollution",
      "Noise Pollution",
      "Illegal Dumping"
    ],
    color: "#3b82f6",
    icon: "🌿"
  },
  {
    name: "Vandalism Issues",
    subCategories: [
      "Graffiti on Public Property",
      "Damaged Public Facilities",
      "Broken Street Lights",
      "Vandalized Public Transport"
    ],
    color: "#f59e0b",
    icon: "⚠️"
  },
  {
    name: "Infrastructure Issues",
    subCategories: [
      "Broken Sidewalks",
      "Faulty Traffic Lights",
      "Damaged Bridges",
      "Poor Drainage"
    ],
    color: "#8b5cf6",
    icon: "🏗️"
  }
]
