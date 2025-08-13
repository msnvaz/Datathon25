"""
Anonymization utilities for protecting privacy in uploaded images
"""
import cv2
import numpy as np
from PIL import Image

class ImageAnonymizer:
    def __init__(self):
        # Load pre-trained cascade classifiers
        self.face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )
        self.eye_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_eye.xml'
        )
        
    def anonymize_faces(self, image, blur_factor=30):
        """
        Detect and blur faces in the image
        
        Args:
            image: numpy array of image
            blur_factor: intensity of blur (higher = more blur)
            
        Returns:
            Anonymized image with blurred faces
        """
        # Convert to grayscale for detection
        gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        
        # Detect faces
        faces = self.face_cascade.detectMultiScale(
            gray, 
            scaleFactor=1.1, 
            minNeighbors=5, 
            minSize=(30, 30)
        )
        
        # Create a copy to modify
        anonymized = image.copy()
        
        # Blur each detected face
        for (x, y, w, h) in faces:
            # Extract face region with some padding
            padding = 10
            y1 = max(0, y - padding)
            y2 = min(image.shape[0], y + h + padding)
            x1 = max(0, x - padding)
            x2 = min(image.shape[1], x + w + padding)
            
            face_region = anonymized[y1:y2, x1:x2]
            
            # Apply Gaussian blur
            blurred_face = cv2.GaussianBlur(face_region, (99, 99), blur_factor)
            
            # Replace face region with blurred version
            anonymized[y1:y2, x1:x2] = blurred_face
            
        return anonymized
    
    def anonymize_license_plates(self, image):
        """
        Detect and anonymize license plates (basic implementation)
        For production, consider using specialized license plate detection models
        
        Args:
            image: numpy array of image
            
        Returns:
            Image with license plates blurred
        """
        # Convert to grayscale
        gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        
        # Apply edge detection
        edges = cv2.Canny(gray, 50, 150, apertureSize=3)
        
        # Find contours
        contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        anonymized = image.copy()
        
        for contour in contours:
            # Get bounding rectangle
            x, y, w, h = cv2.boundingRect(contour)
            
            # Filter based on aspect ratio (typical license plate proportions)
            aspect_ratio = w / h
            area = w * h
            
            if (2.0 <= aspect_ratio <= 5.0) and (1000 <= area <= 10000):
                # Blur potential license plate region
                plate_region = anonymized[y:y+h, x:x+w]
                blurred_plate = cv2.GaussianBlur(plate_region, (25, 25), 10)
                anonymized[y:y+h, x:x+w] = blurred_plate
                
        return anonymized
    
    def pixelate_region(self, image, x, y, w, h, pixel_size=10):
        """
        Apply pixelation to a specific region
        
        Args:
            image: numpy array
            x, y, w, h: region coordinates and dimensions
            pixel_size: size of pixels for pixelation effect
            
        Returns:
            Image with pixelated region
        """
        # Extract region
        region = image[y:y+h, x:x+w]
        
        # Resize down and up to create pixelation effect
        temp_height = max(1, h // pixel_size)
        temp_width = max(1, w // pixel_size)
        
        temp_image = cv2.resize(region, (temp_width, temp_height), interpolation=cv2.INTER_LINEAR)
        pixelated = cv2.resize(temp_image, (w, h), interpolation=cv2.INTER_NEAREST)
        
        # Replace region with pixelated version
        result = image.copy()
        result[y:y+h, x:x+w] = pixelated
        
        return result
    
    def full_anonymization(self, image):
        """
        Apply comprehensive anonymization to the image
        
        Args:
            image: numpy array of image
            
        Returns:
            Fully anonymized image
        """
        # Step 1: Anonymize faces
        anonymized = self.anonymize_faces(image)
        
        # Step 2: Anonymize license plates
        anonymized = self.anonymize_license_plates(anonymized)
        
        # Add any additional anonymization steps here
        
        return anonymized

def create_anonymization_mask(image_shape, regions_to_anonymize):
    """
    Create a mask for regions that need anonymization
    
    Args:
        image_shape: tuple of (height, width, channels)
        regions_to_anonymize: list of (x, y, w, h) tuples
        
    Returns:
        Binary mask array
    """
    mask = np.zeros(image_shape[:2], dtype=np.uint8)
    
    for (x, y, w, h) in regions_to_anonymize:
        mask[y:y+h, x:x+w] = 255
    
    return mask
