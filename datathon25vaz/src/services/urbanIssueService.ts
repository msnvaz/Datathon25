import type { AnalysisResult } from '../types'
import { ISSUE_CATEGORIES } from '../types'

class UrbanIssueAnalysisService {

  /**
   * Analyzes an uploaded image for urban issues
   * @param file The image file to analyze
   * @returns Promise with analysis results
   */
  async analyzeImage(file: File): Promise<AnalysisResult> {
    // Use simulation for demo purposes (no backend required)
    return this.simulateAnalysis(file)
  }

  /**
   * Simulates the image analysis process for demo purposes
   * In production, this would be replaced with actual API calls
   */
  private async simulateAnalysis(file: File): Promise<AnalysisResult> {
    // Simulate processing time
    const processingTime = Math.random() * 3000 + 1000 // 1-4 seconds
    await new Promise(resolve => setTimeout(resolve, processingTime))

    // Generate random issues based on predefined categories
    const numIssues = Math.floor(Math.random() * 3) + 1 // 1-3 issues
    const issues = []

    for (let i = 0; i < numIssues; i++) {
      const randomCategory = ISSUE_CATEGORIES[Math.floor(Math.random() * ISSUE_CATEGORIES.length)]
      const randomSubCategory = randomCategory.subCategories[
        Math.floor(Math.random() * randomCategory.subCategories.length)
      ]
      
      issues.push({
        mainCategory: randomCategory.name,
        subCategory: randomSubCategory,
        confidence: Math.random() * 0.3 + 0.7 // 70-100% confidence
      })
    }

    // Create a mock anonymized image URL (in reality, this would come from the server)
    const originalImageUrl = URL.createObjectURL(file)

    return {
      issues,
      anonymizedImageUrl: originalImageUrl, // In reality, this would be the anonymized version
      processingTime: Math.round(processingTime)
    }
  }

  /**
   * Submits the analysis report to authorities
   * @param _result The analysis result to submit (unused in demo mode)
   * @param _location Optional location data (unused in demo mode)
   */
  async submitReport(_result: AnalysisResult, _location?: GeolocationPosition): Promise<{ reportId: string }> {
    // Demo mode: Simulate report submission (no backend required)
    console.log('Demo mode: Simulating report submission')
    return { reportId: `REPORT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` }
  }

  /**
   * Downloads the analysis results as a JSON file
   * @param result The analysis result to download
   * @param originalFileName The original file name
   */
  downloadResults(result: AnalysisResult, originalFileName: string): void {
    const downloadData = {
      analysisResults: result,
      metadata: {
        originalFileName,
        analysisDate: new Date().toISOString(),
        version: '1.0.0'
      }
    }

    const blob = new Blob([JSON.stringify(downloadData, null, 2)], {
      type: 'application/json'
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `urban-issue-analysis-${Date.now()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  /**
   * Gets the current location for context in reporting
   */
  async getCurrentLocation(): Promise<GeolocationPosition | null> {
    if (!navigator.geolocation) {
      console.log('Geolocation is not supported by this browser.')
      return null
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          console.log('Error getting location:', error)
          resolve(null) // Don't reject, just return null
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      )
    })
  }
}

export const urbanIssueService = new UrbanIssueAnalysisService()
