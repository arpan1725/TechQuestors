# TechQuestors - Smart Community Health Monitoring App

A comprehensive React Native mobile application for health monitoring and early warning systems in rural Northeast India.

> **Project by Team TechQuestors** - Building technology solutions for healthcare challenges in Northeast India.

## Features

### 🏥 Health Monitoring
- **Real-time Health Dashboard** with disease outbreak predictions
- **Community Health Reporting** for ASHA workers and volunteers
- **Symptom Tracking** with image upload capabilities
- **Medical Case Management** with detailed reporting

### 💧 Water Quality Monitoring
- **IoT Sensor Integration** for real-time water quality data
- **Manual Testing Interface** for field workers
- **Contamination Alerts** and quality scoring
- **Historical Data Visualization**

### 🚨 Alert System
- **Disease Outbreak Alerts** with severity levels
- **Water Contamination Warnings**
- **Emergency Notification System**
- **Multilingual Alert Broadcasting**

### 📚 Educational Resources
- **Multilingual Content** (English, Assamese, Bengali, Hindi, Manipuri)
- **Disease Prevention Guidelines**
- **Hygiene Best Practices**
- **Emergency Response Procedures**

### 📱 Mobile-First Design
- **Offline Functionality** for remote areas
- **Professional UI/UX** with smooth animations
- **Responsive Design** for various screen sizes
- **Image Gallery** with comprehensive photo management

## Tech Stack

- **React Native** with Expo
- **React Navigation** for seamless navigation
- **React Native Paper** for Material Design components
- **React Native Chart Kit** for data visualization
- **Expo Camera & Image Picker** for photo capture
- **Expo Location** for GPS functionality
- **Animated API** for smooth user interactions

## Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start the Development Server:**
   ```bash
   npm start
   ```

3. **Run on Device:**
   - Install Expo Go app on your mobile device
   - Scan the QR code displayed in terminal/browser
   - Or run on emulator:
     ```bash
     npm run android  # For Android
     npm run ios      # For iOS
     ```

## Project Structure

```
src/
├── screens/           # Main application screens
│   ├── DashboardScreen.js
│   ├── HealthReportScreen.js
│   ├── WaterQualityScreen.js
│   ├── AlertsScreen.js
│   ├── EducationScreen.js
│   ├── ProfileScreen.js
│   ├── ImageGalleryScreen.js
│   └── ReportDetailsScreen.js
├── theme/             # App theming and styling
│   └── theme.js
└── components/        # Reusable components
```

## Key Features Implementation

### Dashboard Analytics
- Real-time health metrics display
- Interactive charts for disease trends
- Water quality indicators
- Quick action buttons

### Health Reporting
- Comprehensive symptom tracking
- Multi-image upload support
- Reporter role management (ASHA, Volunteers, Officials)
- GPS location capture

### Water Quality Monitoring
- Real-time IoT sensor data visualization
- Manual testing data entry
- Quality scoring algorithm
- Contamination threshold alerts

### Alert Management
- Severity-based alert categorization
- Real-time notification system
- Multi-language alert broadcasting
- Emergency contact integration

### Educational Content
- Language-specific health resources
- Interactive learning modules
- Video and article content
- Offline content access

## Color Scheme

- **Primary**: #2E8B57 (Sea Green) - Health & Nature
- **Secondary**: #4169E1 (Royal Blue) - Water & Trust
- **Accent**: #FF6B35 (Orange Red) - Alerts & Warnings
- **Success**: #27AE60 (Green) - Success States
- **Warning**: #F39C12 (Orange) - Warnings
- **Error**: #E74C3C (Red) - Errors & High Priority

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact:
- Email: support@healthmonitor.gov.in
- Phone: +91 1800-XXX-XXXX

---

**Built for the communities of Northeast India with ❤️ by Team TechQuestors**
