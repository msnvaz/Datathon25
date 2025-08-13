# Model Integration Guide

This guide explains how to integrate your trained urban issue classification model with the frontend application.

## 📁 Directory Structure

```
datathon25vaz/
├── src/                          # Frontend React application
├── backend/                      # Python backend API
│   ├── app.py                   # Main Flask application
│   ├── models/                  # Your trained models go here
│   ├── utils/                   # Utility functions
│   └── requirements.txt         # Python dependencies
├── notebooks/                   # Jupyter notebooks
│   └── model_integration_template.ipynb
└── setup.bat / setup.sh        # Setup scripts
```

## 🎯 Step-by-Step Integration

### Step 1: Prepare Your Trained Model

1. **Copy your training notebook** to `notebooks/` directory:
   ```
   notebooks/your_training_notebook.ipynb
   ```

2. **Export your trained model** from your notebook:
   ```python
   import joblib
   import json
   
   # For scikit-learn models
   joblib.dump(your_model, '../backend/models/classification_model.pkl')
   
   # For TensorFlow/Keras models
   your_model.save('../backend/models/classification_model.h5')
   
   # For PyTorch models
   torch.save(your_model.state_dict(), '../backend/models/classification_model.pth')
   ```

3. **Export preprocessing pipeline** (if you have one):
   ```python
   joblib.dump(your_preprocessor, '../backend/models/preprocessor.pkl')
   ```

### Step 2: Configure Model Settings

Create a configuration file that describes your model:

```python
# In your notebook
model_config = {
    "model_type": "CNN",              # or "RandomForest", "SVM", etc.
    "framework": "tensorflow",        # or "sklearn", "pytorch"
    "input_shape": [224, 224, 3],     # Input image dimensions
    "classes": [                      # Your model's output classes
        "Road Issues",
        "Public Cleanliness", 
        "Environmental Issues",
        "Vandalism Issues",
        "Infrastructure Issues"
    ],
    "confidence_threshold": 0.5,      # Minimum confidence to report
    "preprocessing": {
        "resize": [224, 224],
        "normalize": True,
        "mean": [0.485, 0.456, 0.406],
        "std": [0.229, 0.224, 0.225]
    }
}

with open('../backend/models/model_config.json', 'w') as f:
    json.dump(model_config, f, indent=2)
```

### Step 3: Update Backend Model Loading

Modify `backend/app.py` to load your specific model:

```python
# Replace the model loading section based on your framework

# For TensorFlow/Keras:
from tensorflow.keras.models import load_model
classification_model = load_model('models/classification_model.h5')

# For PyTorch:
import torch
classification_model = torch.load('models/classification_model.pth')
classification_model.eval()

# For scikit-learn (already implemented):
classification_model = joblib.load('models/classification_model.pkl')
```

### Step 4: Update Prediction Function

Modify the `classify_issues()` function in `backend/app.py`:

```python
def classify_issues(image_array):
    """Your custom classification logic"""
    
    # Preprocess image according to your model's requirements
    processed_image = preprocess_for_your_model(image_array)
    
    # Make prediction
    predictions = classification_model.predict(processed_image)
    
    # Convert predictions to the expected format
    issues = []
    for i, class_name in enumerate(model_config['classes']):
        confidence = predictions[0][i]  # Adjust based on your model output
        
        if confidence > model_config['confidence_threshold']:
            issues.append({
                "mainCategory": class_name,
                "subCategory": get_subcategory(class_name),  # Implement this
                "confidence": float(confidence)
            })
    
    return issues
```

## 🔧 Backend Customization

### Custom Preprocessing

If your model requires specific preprocessing, update `utils/image_processing.py`:

```python
def preprocess_image_for_classification(image, target_size=(224, 224)):
    """Customize this for your model's preprocessing needs"""
    
    # Resize
    image_resized = cv2.resize(image, target_size)
    
    # Your custom preprocessing steps here
    # Example: specific normalization, augmentation, etc.
    
    return processed_image
```

### Custom Anonymization

If you have a trained anonymization model, update `utils/anonymization.py`:

```python
def anonymize_with_custom_model(image):
    """Use your trained anonymization model"""
    # Load your anonymization model
    # Apply anonymization
    # Return anonymized image
    pass
```

## 🚀 Running the Application

### Option 1: Automatic Setup (Recommended)

Run the setup script:
```bash
# On Windows
setup.bat

# On Linux/Mac
./setup.sh
```

### Option 2: Manual Setup

1. **Setup Frontend**:
   ```bash
   npm install
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Linux/Mac  
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

3. **Start Development Servers**:
   
   Terminal 1 (Frontend):
   ```bash
   npm run dev
   ```
   
   Terminal 2 (Backend):
   ```bash
   cd backend
   # Activate venv first
   python app.py
   ```

## 🧪 Testing Your Integration

1. **Check Backend Health**:
   ```bash
   curl http://localhost:8000/api/health
   ```

2. **Test Image Analysis**:
   - Upload an image through the frontend
   - Check browser developer tools for API calls
   - Verify backend logs for any errors

3. **Debug Common Issues**:
   - Model loading errors: Check file paths and dependencies
   - Preprocessing errors: Verify image format and dimensions
   - Prediction errors: Check model input/output shapes

## 📋 Model Requirements Checklist

- [ ] Model file exported to `backend/models/`
- [ ] Model config JSON created
- [ ] Preprocessing pipeline exported (if applicable)
- [ ] Backend updated for your model type
- [ ] Custom prediction function implemented
- [ ] Tested with sample images
- [ ] Frontend and backend communication verified

## 🔍 Troubleshooting

### Common Issues:

1. **"Model not found"**: Check file paths in `backend/models/`
2. **"Import errors"**: Verify all dependencies in `requirements.txt`
3. **"Prediction shape mismatch"**: Check image preprocessing dimensions
4. **"CORS errors"**: Ensure backend is running on port 8000

### Debug Mode:

Set `DEBUG=True` in `backend/app.py` for detailed error messages.

## 🎯 Production Deployment

For production deployment:

1. Update `CORS_ORIGINS` in config
2. Set proper environment variables
3. Use a production WSGI server (gunicorn)
4. Add authentication and rate limiting
5. Set up proper logging and monitoring

## 📞 Support

If you encounter issues:
1. Check the browser console for frontend errors
2. Check backend terminal for API errors  
3. Verify model files are correctly placed
4. Test with the provided sample notebook
