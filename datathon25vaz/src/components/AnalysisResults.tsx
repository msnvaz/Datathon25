import { useState } from 'react'
import { CheckCircle, Eye, EyeOff } from 'lucide-react'

interface UrbanIssue {
  mainCategory: string
  subCategory: string
  confidence: number
}

interface AnalysisResult {
  issues: UrbanIssue[]
  anonymizedImageUrl: string
  processingTime: number
}

interface AnalysisResultsProps {
  result: AnalysisResult
  imagePreview: string
  onReset: () => void
  onSubmitReport: () => void
  onDownloadResults: () => void
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({
  result,
  imagePreview,
  onReset,
  onSubmitReport,
  onDownloadResults
}) => {
  const [showAnonymized, setShowAnonymized] = useState(false)

  return (
    <div className="results-section">
      <div className="results-header">
        <h2>Analysis Results</h2>
        <button className="btn btn-secondary" onClick={onReset}>
          Analyze New Image
        </button>
      </div>

      <div className="results-content">
        <div className="image-comparison">
          <div className="image-container">
            <h3>Original Image</h3>
            <img src={imagePreview} alt="Original" />
          </div>
          
          <div className="image-container">
            <div className="anonymized-header">
              <h3>Anonymized Image</h3>
              <button 
                className="btn btn-small"
                onClick={() => setShowAnonymized(!showAnonymized)}
              >
                {showAnonymized ? <EyeOff size={16} /> : <Eye size={16} />}
                {showAnonymized ? 'Hide' : 'Show'}
              </button>
            </div>
            {showAnonymized ? (
              <img src={result.anonymizedImageUrl} alt="Anonymized" />
            ) : (
              <div className="privacy-placeholder">
                <EyeOff size={48} />
                <p>Privacy Protected</p>
                <small>Click show to view anonymized version</small>
              </div>
            )}
          </div>
        </div>

        <div className="analysis-details">
          <div className="processing-info">
            <p><strong>Processing Time:</strong> {result.processingTime}ms</p>
            <p><strong>Issues Detected:</strong> {result.issues.length}</p>
          </div>

          <div className="issues-list">
            <h3>Detected Issues</h3>
            {result.issues.map((issue, index) => (
              <div key={index} className="issue-card">
                <div className="issue-header">
                  <CheckCircle className="issue-icon" size={20} />
                  <div className="issue-info">
                    <h4>{issue.mainCategory}</h4>
                    <p>{issue.subCategory}</p>
                  </div>
                  <div className="confidence-badge">
                    {Math.round(issue.confidence * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="action-buttons">
            <button className="btn btn-primary" onClick={onSubmitReport}>
              Submit Report
            </button>
            <button className="btn btn-secondary" onClick={onDownloadResults}>
              Download Results
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
