import { useRef } from 'react'
import { Upload, Camera, AlertCircle } from 'lucide-react'

interface ImageUploadProps {
  onFileSelect: (file: File) => void
  imagePreview: string | null
  error: string | null
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onFileSelect,
  imagePreview,
  error
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      onFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <div className="upload-section">
      <div 
        className={`drop-zone ${imagePreview ? 'has-file' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
      >
        {imagePreview ? (
          <div className="image-preview">
            <img src={imagePreview} alt="Selected" />
            <div className="image-overlay">
              <p>Click to change image</p>
            </div>
          </div>
        ) : (
          <div className="upload-placeholder">
            <Upload size={48} />
            <h3>Drop your image here or click to browse</h3>
            <p>Supports JPG, PNG, GIF up to 10MB</p>
          </div>
        )}
      </div>

      <div className="upload-actions">
        <button 
          className="btn btn-secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={16} />
          Browse Files
        </button>
        
        <button 
          className="btn btn-secondary"
          onClick={() => cameraInputRef.current?.click()}
        >
          <Camera size={16} />
          Take Photo
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files?.[0] && onFileSelect(e.target.files[0])}
        style={{ display: 'none' }}
      />
      
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => e.target.files?.[0] && onFileSelect(e.target.files[0])}
        style={{ display: 'none' }}
      />

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          {error}
        </div>
      )}
    </div>
  )
}
