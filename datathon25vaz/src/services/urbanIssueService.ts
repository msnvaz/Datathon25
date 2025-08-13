import type { AnalysisResult } from '../types'
import { ISSUE_CATEGORIES } from '../types'

class UrbanIssueAnalysisService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  /**
   * Analyzes an uploaded image for urban issues
   * @param file The image file to analyze
   * @returns Promise with analysis results
   */
  async analyzeImage(file: File): Promise<AnalysisResult> {
    const startTime = Date.now()

    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('image', file)

      // Call the backend API
      const response = await fetch(`${this.baseUrl}/api/analyze`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      // Transform backend response to frontend format
      return {
        issues: data.issues,
        anonymizedImageUrl: data.anonymized_image,
        processingTime: Date.now() - startTime
      }
    } catch (error) {
      console.error('Error calling backend API:', error)
      // Fallback to simulation for demo purposes
      return this.simulateAnalysis(file)
    }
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
   * @param result The analysis result to submit
   * @param location Optional location data
   */
  async submitReport(result: AnalysisResult, location?: GeolocationPosition): Promise<{ reportId: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          issues: result.issues,
          location: location ? {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy
          } : null,
          timestamp: new Date().toISOString(),
          processingTime: result.processingTime
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit report')
      }

      const data = await response.json()
      return { reportId: data.reportId }
    } catch (error) {
      // For demo purposes, return a mock report ID
      console.log('Demo mode: Simulating report submission')
      return { reportId: `REPORT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` }
    }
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
