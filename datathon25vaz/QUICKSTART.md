# 🚀 Quick Start Guide - Urban Roads Model Integration

Your **EfficientNetB0 multi-label classification model** is ready for integration! Follow these steps:

## 📋 Prerequisites Complete ✅
- ✅ Model notebook: `urbanroads.ipynb` 
- ✅ Frontend: React + TypeScript
- ✅ Backend: Flask API with TensorFlow support
- ✅ Integration: Export notebook ready

## 🎯 **Step 1: Train & Export Your Model**

1. **Run your training notebook:**
   ```bash
   # Open urbanroads.ipynb in Jupyter/VS Code
   # Run all cells to train and save your model
   ```

2. **Export for backend integration:**
   ```bash
   # Open model_integration_template.ipynb
   # Run all cells to export files to backend/models/
   ```

## 🔧 **Step 2: Setup Development Environment**

**Option A - Automatic Setup (Recommended):**
```bash
# Run the setup script
setup.bat  # Windows
# or
./setup.sh  # Linux/Mac
```

**Option B - Manual Setup:**
```bash
# Frontend
npm install

# Backend
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
```

## 🚀 **Step 3: Start the Application**

**Terminal 1 - Frontend:**
```bash
npm run dev
# Frontend runs on: http://localhost:5173
```

**Terminal 2 - Backend:**
```bash
cd backend
venv\Scripts\activate  # Windows
python app.py
# Backend API runs on: http://localhost:8000
```

## 🧪 **Step 4: Test Your Model**

1. **Check backend health:**
   - Visit: `http://localhost:8000/api/health`
   - Should show: `{"status": "healthy", "models_loaded": true}`

2. **Test the frontend:**
   - Visit: `http://localhost:5173`
   - Upload a test image
   - Verify your model predictions appear

## 📁 **Expected File Structure After Setup**

```
datathon25vaz/
├── src/                               # Frontend React app
├── backend/
│   ├── app.py                        # ✅ Updated for your model
│   ├── models/
│   │   ├── urban_issue_classifier.h5  # 📥 Your exported model
│   │   ├── main_label_encoder.pkl     # 📥 Main categories encoder
│   │   ├── sub_label_encoder.pkl      # 📥 Subcategories encoder
│   │   └── model_config.json          # 📥 Model configuration
│   └── requirements.txt               # ✅ Includes TensorFlow
└── notebooks/
    ├── urbanroads.ipynb               # 📥 Your training notebook
    └── model_integration_template.ipynb # ✅ Export instructions
```

## 🎨 **Your Model Features**

✅ **Multi-Label Classification**: Detects multiple issues per image
✅ **Main Categories**: Road Issues, Public Cleanliness, Environmental Issues
✅ **Subcategories**: Potholes, Vandalism, Water Damage, etc.
✅ **EfficientNetB0**: State-of-the-art CNN architecture
✅ **Privacy Protection**: Automatic face/license plate blurring
✅ **Confidence Scores**: Threshold-based filtering (default: 50%)

## 🔍 **Troubleshooting**

**Common Issues:**

1. **"Model not found"**
   ```bash
   # Make sure you ran the export notebook:
   # notebooks/model_integration_template.ipynb
   ```

2. **"TensorFlow import error"**
   ```bash
   # Install TensorFlow in backend environment:
   pip install tensorflow==2.13.0
   ```

3. **"CORS errors"**
   ```bash
   # Ensure backend is running on port 8000
   # Check that frontend points to correct API URL
   ```

4. **"Prediction errors"**
   ```bash
   # Verify model files exist in backend/models/
   # Check model input shape matches preprocessing
   ```

## 🎯 **Next Steps**

1. **Fine-tune predictions**: Adjust confidence threshold in model_config.json
2. **Add more categories**: Extend your training data and retrain
3. **Improve anonymization**: Add custom face detection models
4. **Deploy**: Use gunicorn for production backend

## 📞 **Support**

If you encounter issues:
1. Check console logs in browser developer tools
2. Check backend terminal for error messages
3. Verify all model files are correctly exported
4. Test with simple images first

**🎉 Your urban issue classification system is ready to help citizens report problems efficiently!**
