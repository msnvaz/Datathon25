"""
Image processing utilities for the Urban Issue Classification system
"""
import cv2
import numpy as np
from PIL import Image
import io

def preprocess_image_for_classification(image, target_size=(224, 224)):
    """
    Preprocess image for classification model
    
    Args:
        image: PIL Image or numpy array
        target_size: tuple of (width, height) for resizing
        
    Returns:
        Preprocessed image array
    """
    if isinstance(image, Image.Image):
        image = np.array(image)
    
    # Resize image
    image_resized = cv2.resize(image, target_size)
    
    # Normalize pixel values
    image_normalized = image_resized.astype(np.float32) / 255.0
    
    # Add batch dimension if needed
    if len(image_normalized.shape) == 3:
        image_normalized = np.expand_dims(image_normalized, axis=0)
    
    return image_normalized

def convert_to_rgb(image):
    """Convert image to RGB format"""
    if isinstance(image, Image.Image):
        return image.convert('RGB')
    elif isinstance(image, np.ndarray):
        if len(image.shape) == 3 and image.shape[2] == 4:
            # RGBA to RGB
            return cv2.cvtColor(image, cv2.COLOR_RGBA2RGB)
        elif len(image.shape) == 3 and image.shape[2] == 3:
            # BGR to RGB (OpenCV default)
            return cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        else:
            return image
    return image

def validate_image(image_data):
    """
    Validate uploaded image
    
    Args:
        image_data: Raw image data
        
    Returns:
        bool: True if valid, False otherwise
    """
    try:
        image = Image.open(io.BytesIO(image_data))
        
        # Check format
        if image.format not in ['JPEG', 'PNG', 'GIF', 'BMP']:
            return False
            
        # Check dimensions
        if image.width < 50 or image.height < 50:
            return False
            
        if image.width > 4000 or image.height > 4000:
            return False
            
        return True
    except Exception:
        return False

def extract_image_features(image):
    """
    Extract basic features from image for analysis
    
    Args:
        image: numpy array
        
    Returns:
        dict: Dictionary of extracted features
    """
    # Convert to grayscale for some calculations
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
    
    features = {
        'width': image.shape[1],
        'height': image.shape[0],
        'channels': image.shape[2] if len(image.shape) > 2 else 1,
        'mean_brightness': np.mean(gray),
        'std_brightness': np.std(gray),
        'min_brightness': np.min(gray),
        'max_brightness': np.max(gray),
    }
    
    # Calculate histogram
    hist = cv2.calcHist([gray], [0], None, [256], [0, 256])
    features['histogram'] = hist.flatten().tolist()
    
    return features
