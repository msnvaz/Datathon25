# Urban Issue Reporter - Frontend Demo

A modern frontend application for reporting urban issues through simulated AI image analysis. This application demonstrates how citizens could report problems like potholes, illegal parking, vandalism, and public cleanliness issues by uploading images.

## 🌟 Features

### Core Functionality
- **Image Upload**: Drag-and-drop or browse to upload images
- **Camera Integration**: Take photos directly from mobile devices
- **Simulated AI Analysis**: Demo classification of urban issues into categories and subcategories
- **Multi-Issue Detection**: Simulates detection of multiple issues in a single image
- **Confidence Scoring**: Displays realistic confidence percentages for each detected issue
- **Demo Mode**: Fully functional frontend without requiring backend services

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
- **Real-time Processing**: Live feedback during simulated image analysis
- **Results Export**: Download analysis results as JSON
- **Mock Report Submission**: Simulates submitting reports to authorities
- **Location Integration**: Optional GPS location for context (demo purposes)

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
├── services/            # Service layer
│   └── urbanIssueService.ts # Demo simulation service
├── types/               # TypeScript type definitions
│   └── index.ts         # Shared types and interfaces
├── App.tsx             # Main application component
├── App.css             # Application styles
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🎯 Demo Mode

This is a **frontend-only demo application** that simulates AI-powered urban issue detection:

- **Simulated Processing**: Realistic processing times (1-4 seconds)
- **Random Classifications**: Generates believable issue categories and subcategories
- **Confidence Scores**: Shows realistic confidence percentages (70-100%)
- **Mock Reports**: Provides simulated report IDs
- **No Backend Required**: Fully functional without server dependencies

### Simulated Features
- Image anonymization (uses original image for demo)
- AI classification of urban issues
- Report submission to authorities
- Processing time simulation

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
- Check the documentation for frontend setup

## 🚀 Future Enhancements

- [ ] Integration with real AI/ML backend services
- [ ] Real-time image preview with issue highlighting
- [ ] Batch image processing
- [ ] Integration with city management systems
- [ ] Offline mode for areas with poor connectivity
- [ ] Multi-language support
- [ ] Historical report analytics
- [ ] Community voting on issue priority

## ⚛️ React + TypeScript + Vite

This project is built with:
- **React 18** for UI components
- **TypeScript** for type safety
- **Vite** for fast development and building
- **ESLint** for code quality

### Development Tools

You can also install additional React-specific ESLint plugins:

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
