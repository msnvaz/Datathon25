# Urban Issue Classification Backend

This backend service integrates your trained machine learning model with the frontend application.

## Directory Structure

```
backend/
├── app.py                 # Main Flask/FastAPI application
├── models/               # Directory for your trained models
│   ├── anonymization_model.pkl
│   ├── classification_model.pkl
│   └── model_config.json
├── utils/                # Utility functions
│   ├── image_processing.py
│   ├── anonymization.py
│   └── classification.py
├── requirements.txt      # Python dependencies
└── config.py            # Configuration settings

notebooks/               # Your Jupyter notebooks
├── training.ipynb       # Your main training notebook
├── data_preprocessing.ipynb
└── model_evaluation.ipynb
```

## Integration Steps

### 1. Place Your Notebook
Put your trained model `.ipynb` file in the `notebooks/` directory:
- `notebooks/urban_issue_classification.ipynb`

### 2. Export Your Model
From your Jupyter notebook, export the trained model using:

```python
import joblib
import pickle

# Save your trained model
joblib.dump(your_model, 'backend/models/classification_model.pkl')

# Save any preprocessing pipelines
joblib.dump(your_preprocessor, 'backend/models/preprocessor.pkl')

# Save model configuration
import json
config = {
    "model_type": "your_model_type",
    "input_shape": [224, 224, 3],
    "classes": ["Road Issues", "Public Cleanliness", "Environmental Issues", "Vandalism Issues"],
    "confidence_threshold": 0.5
}
with open('backend/models/model_config.json', 'w') as f:
    json.dump(config, f)
```

### 3. Create Backend API
The backend will expose REST endpoints that the frontend can call.

### 4. Update Frontend Service
Modify the `urbanIssueService.ts` to call your actual backend instead of using mock data.
