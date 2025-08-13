import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Base configuration"""
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    UPLOAD_FOLDER = 'uploads'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    
    # Model paths
    MODEL_PATH = os.environ.get('MODEL_PATH') or 'models'
    CLASSIFICATION_MODEL = os.path.join(MODEL_PATH, 'classification_model.pkl')
    ANONYMIZATION_MODEL = os.path.join(MODEL_PATH, 'anonymization_model.pkl')
    PREPROCESSOR_MODEL = os.path.join(MODEL_PATH, 'preprocessor.pkl')
    MODEL_CONFIG = os.path.join(MODEL_PATH, 'model_config.json')
    
    # API Configuration
    API_VERSION = 'v1'
    CORS_ORIGINS = os.environ.get('CORS_ORIGINS', '*').split(',')
    
    # Database (if you decide to add one later)
    DATABASE_URL = os.environ.get('DATABASE_URL') or 'sqlite:///urban_issues.db'

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    TESTING = False

class TestingConfig(Config):
    """Testing configuration"""
    DEBUG = True
    TESTING = True

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
