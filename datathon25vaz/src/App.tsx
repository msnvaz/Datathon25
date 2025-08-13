import { useState } from 'react'
import { Send, AlertCircle } from 'lucide-react'
import './App.css'
import { ImageUpload } from './components/ImageUpload'
import { AnalysisResults } from './components/AnalysisResults'
import { urbanIssueService } from './services/urbanIssueService'
import type { AnalysisResult } from './types'

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      setError(null)
      setAnalysisResult(null)
      
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setError('Please select a valid image file')
    }
  }

  const handleSubmit = async () => {
    if (!selectedFile) {
      setError('Please select an image first')
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      const result = await urbanIssueService.analyzeImage(selectedFile)
      setAnalysisResult(result)
    } catch (err) {
      setError('Failed to analyze the image. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmitReport = async () => {
    if (!analysisResult) return

    try {
      const location = await urbanIssueService.getCurrentLocation()
      const { reportId } = await urbanIssueService.submitReport(analysisResult, location || undefined)
      alert(`Report submitted successfully! Report ID: ${reportId}`)
    } catch (err) {
      alert('Failed to submit report. Please try again.')
    }
  }

  const handleDownloadResults = () => {
    if (!analysisResult || !selectedFile) return
    urbanIssueService.downloadResults(analysisResult, selectedFile.name)
  }

  const resetForm = () => {
    setSelectedFile(null)
    setImagePreview(null)
    setAnalysisResult(null)
    setError(null)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Urban Issue Reporter</h1>
        <p>Report urban issues by uploading images for AI-powered analysis and classification</p>
      </header>

      <main className="main">
        {!analysisResult ? (
          <div>
            <ImageUpload 
              onFileSelect={handleFileSelect}
              imagePreview={imagePreview}
              error={error}
            />

            {selectedFile && (
              <div className="submit-section">
                <button 
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="spinner"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Analyze Image
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        ) : (
          <AnalysisResults 
            result={analysisResult}
            imagePreview={imagePreview!}
            onReset={resetForm}
            onSubmitReport={handleSubmitReport}
            onDownloadResults={handleDownloadResults}
          />
        )}
      </main>

      <footer className="footer">
        <div className="privacy-notice">
          <AlertCircle size={16} />
          <p>All uploaded images are automatically anonymized to protect privacy before processing.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
