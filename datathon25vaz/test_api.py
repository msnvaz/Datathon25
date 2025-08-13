#!/usr/bin/env python3
"""
Simple API test script for Urban Roads Classification
"""
import requests
import json
from PIL import Image, ImageDraw
import io
import sys

# Configuration
BACKEND_URL = "http://localhost:8000"

def create_test_image():
    """Create a simple test image"""
    # Create a 400x300 image simulating a road scene
    img = Image.new('RGB', (400, 300), color='lightgray')
    draw = ImageDraw.Draw(img)
    
    # Draw a road
    draw.rectangle([0, 200, 400, 300], fill='darkgray')
    
    # Draw some "potholes" (dark circles)
    draw.ellipse([150, 220, 180, 250], fill='black')
    draw.ellipse([250, 240, 270, 260], fill='black')
    
    # Draw road lines
    for x in range(50, 400, 100):
        draw.rectangle([x, 248, x+20, 252], fill='white')
    
    return img

def test_health():
    """Test health endpoint"""
    print("🧪 Testing Health Endpoint...")
    try:
        response = requests.get(f"{BACKEND_URL}/api/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print("✅ Health check passed!")
            print(f"   Status: {data.get('status')}")
            print(f"   Models loaded: {data.get('models_loaded')}")
            print(f"   TensorFlow: {data.get('tensorflow_available')}")
            print(f"   OpenCV: {data.get('opencv_available')}")
            print(f"   Mode: {data.get('mode')}")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend!")
        print("💡 Make sure backend is running: python backend/app.py")
        return False
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False

def test_image_analysis():
    """Test image analysis endpoint"""
    print("\n🧪 Testing Image Analysis...")
    try:
        # Create test image
        test_img = create_test_image()
        print("📸 Created test image (simulated road with potholes)")
        
        # Convert to bytes
        img_buffer = io.BytesIO()
        test_img.save(img_buffer, format='JPEG', quality=85)
        img_buffer.seek(0)
        
        # Send to API
        files = {'image': ('test_road.jpg', img_buffer, 'image/jpeg')}
        print("🚀 Sending image to API...")
        
        response = requests.post(f"{BACKEND_URL}/api/analyze", files=files, timeout=30)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Image analysis successful!")
            
            # Display results
            print(f"\n📊 Analysis Results:")
            print(f"   Processing time: {result.get('processing_time', 'N/A')}ms")
            print(f"   Image processed: {result.get('image_processed', 'N/A')}")
            print(f"   Issues detected: {len(result.get('issues', []))}")
            
            # Show detected issues
            issues = result.get('issues', [])
            if issues:
                print(f"\n🔍 Detected Issues:")
                for i, issue in enumerate(issues, 1):
                    main_cat = issue.get('mainCategory', 'Unknown')
                    sub_cat = issue.get('subCategory', 'Unknown')
                    confidence = issue.get('confidence', 0)
                    print(f"   {i}. {main_cat} → {sub_cat}")
                    print(f"      Confidence: {confidence:.2%}")
            else:
                print("   ℹ️ No issues detected")
            
            return True
        else:
            print(f"❌ Image analysis failed: {response.status_code}")
            try:
                error_data = response.json()
                print(f"   Error: {error_data.get('error', 'Unknown error')}")
            except:
                print(f"   Response: {response.text[:200]}...")
            return False
            
    except Exception as e:
        print(f"❌ Image analysis error: {e}")
        return False

def main():
    """Main test function"""
    print("🚀 Urban Roads API Testing")
    print("=" * 50)
    
    # Test health endpoint
    if not test_health():
        print("\n❌ Health check failed - stopping tests")
        sys.exit(1)
    
    # Test image analysis
    if test_image_analysis():
        print("\n🎉 All tests passed!")
        print("\n💡 Next steps:")
        print("   1. Test the frontend: http://localhost:5173")
        print("   2. Upload real images to test classifications")
        print("   3. Check the model integration if needed")
    else:
        print("\n❌ Image analysis failed")
        sys.exit(1)

if __name__ == "__main__":
    main()
