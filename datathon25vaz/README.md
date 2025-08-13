# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Urban Issue Reporter

A modern, AI-powered frontend application for reporting urban issues through image analysis. This application enables citizens to report problems like potholes, illegal parking, vandalism, and public cleanliness issues by simply uploading images.

## 🌟 Features

### Core Functionality
- **Image Upload**: Drag-and-drop or browse to upload images
- **Camera Integration**: Take photos directly from mobile devices
- **AI-Powered Analysis**: Automatically classify urban issues into categories and subcategories
- **Privacy Protection**: All images are automatically anonymized before processing
- **Multi-Issue Detection**: Detect multiple issues in a single image
- **Confidence Scoring**: Get confidence percentages for each detected issue

### Issue Categories
The system can detect and classify issues across multiple categories:

1. **Road Issues**
   - Pothole Issues
   - Damaged Road Issues
   - Illegal Parking Issues
   - Broken Road Sign Issues

2. **Public Cleanliness**
   - Littering/Garbage on Public Places
   - Overflowing Waste Bins
   - Unclean Public Toilets

3. **Environmental Issues**
   - Air Pollution
   - Water Pollution
   - Noise Pollution
   - Illegal Dumping

4. **Vandalism Issues**
   - Graffiti on Public Property
   - Damaged Public Facilities
   - Broken Street Lights
   - Vandalized Public Transport

5. **Infrastructure Issues**
   - Broken Sidewalks
   - Faulty Traffic Lights
   - Damaged Bridges
   - Poor Drainage

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Real-time Processing**: Live feedback during image analysis
- **Results Export**: Download analysis results as JSON
- **Report Submission**: Submit reports to relevant authorities
- **Location Integration**: Optional GPS location for context

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd datathon25vaz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Building for Production

```bash
npm run build
```

The built files will be available in the `dist` folder.

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── ImageUpload.tsx  # Image upload interface
│   └── AnalysisResults.tsx # Results display
├── services/            # API services
│   └── urbanIssueService.ts # Main service class
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types and interfaces
├── App.tsx             # Main application component
├── App.css             # Application styles
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000  # Backend API URL
```

### Backend Integration
The frontend is designed to work with a machine learning backend that provides:

1. **Image Anonymization Endpoint**
   - `POST /api/anonymize`
   - Accepts: multipart/form-data with image file
   - Returns: anonymized image and metadata

2. **Issue Classification Endpoint**
   - `POST /api/classify`
   - Accepts: multipart/form-data with anonymized image
   - Returns: detected issues with confidence scores

3. **Report Submission Endpoint**
   - `POST /api/reports`
   - Accepts: JSON with analysis results and location
   - Returns: report ID and confirmation

## 🧪 Demo Mode

The application includes a demo mode that simulates the AI analysis process:
- Generates realistic processing times (1-4 seconds)
- Returns randomized issue classifications
- Simulates confidence scores (70-100%)
- Provides mock report IDs

## 🎨 Design System

### Colors
- Primary: Blue (#3b82f6)
- Success: Green (#10b981)
- Error: Red (#ef4444)
- Warning: Yellow (#f59e0b)

### Typography
- Font Family: Inter
- Weights: 300, 400, 500, 600, 700

### Components
- Modern button styles with hover effects
- Card-based layouts
- Responsive grid system
- Smooth animations and transitions

## 📱 Mobile Optimization

- Responsive design for all screen sizes
- Touch-friendly interface elements
- Camera integration for mobile devices
- Optimized image handling for mobile networks

## 🔒 Privacy & Security

- **Image Anonymization**: All uploaded images are processed to remove identifying information
- **No Data Storage**: Images are processed in real-time without permanent storage
- **Location Privacy**: GPS location is optional and used only for report context
- **Secure Communication**: All API communications use HTTPS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Review the API documentation for backend integration

## 🚀 Future Enhancements

- [ ] Real-time image preview with issue highlighting
- [ ] Batch image processing
- [ ] Report tracking and status updates
- [ ] Integration with city management systems
- [ ] Offline mode for areas with poor connectivity
- [ ] Multi-language support
- [ ] Historical report analytics
- [ ] Community voting on issue priority

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
