# ContraSafe - Contraceptive Recommendation App

## 📱 Overview

ContraSafe is a comprehensive contraceptive recommendation mobile application built with Expo and React Native. The app provides evidence-based contraceptive recommendations tailored to individual preferences and lifestyle factors.

## ✨ Features

### 🎯 Personalized Recommendations

- **Personalization engine** based on individual preferences
- Pregnancy planning considerations
- Period management preferences
- Frequency and convenience factors
- BMI-based recommendations

### 📊 Comprehensive Method Coverage

- **11 contraceptive methods** supported:
  - Combined Oral Contraceptive (COC)
  - Progestogen-Only Pills (POP)
  - Injectable (DMPA)
  - Implant
  - Copper IUD
  - LNG IUD
  - Patch
  - Vaginal Ring
  - Barrier Methods
  - Sterilization
  - Emergency Contraception

### 🎨 User Interface

- Modern, intuitive design with React Native Paper
- Drawer navigation
- Progress tracking and validation
- Responsive design for all screen sizes

## 🛠 Technology Stack

- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **UI Library**: React Native Paper
- **State Management**: Redux Toolkit
- **Navigation**: Expo Router
- **Styling**: React Native StyleSheet

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ContraSafe
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app

## 🚀 Usage Guide

### 1. Personalize Your Choice

1. Navigate to **"Choose Your Contraceptive"** from the drawer menu
2. Answer preference questions about:
   - Pregnancy planning timeline
   - Period management preferences
   - Usage frequency preferences
3. Receive personalized recommendations

### 2. Explore Methods

- **"Know Your Contraceptive"**: Detailed method information
- **"Choose Your Contraceptive"**: Browse all available methods
- **"Compare Methods"**: Side-by-side comparison

## 🖥 Windows Installer

The `desktop/` folder wraps the web build in Electron so ContraSafe can be installed on 64-bit Windows PCs and used offline.

```bash
npm run build:windows
```

The installer is written to `desktop/release/ContraSafe-Setup-<version>.exe`. The version comes from `app.json`, so raise it there before each release.

- **Silent install for IT teams:** `ContraSafe-Setup-<version>.exe /S /allusers` (as administrator)
- **Patient answers** from the questionnaire are cleared each time the app opens and closes. Language and role are kept.
- **Updates** are not automatic: install a newer version over the old one.
- **Signing:** the installer is unsigned, so Windows SmartScreen warns about an unknown publisher.

## 🤖 Android APK

Raise the version in `app.json`, then build a signed APK on your own computer:

```bash
npm run build:apk
```

The APK is written to `desktop/release/ContraSafe-<version>.apk`. The build number goes up by itself.

- **You need:** `eas login` (the signing key is kept in the Expo account), JDK 17 and the Android SDK
- **Always use this key:** phones only accept an update signed with the same key as the installed app

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm start

# Start with specific platform
npm run android
npm run ios

# Build for production
npm run build

# Type checking
npm run type-check

# Linting
npm run lint
```

### Key Components

#### Personalization Engine (`src/services/personalizationEngine.ts`)

- Filters methods based on user preferences
- Considers lifestyle factors
- Provides tailored recommendations

#### Redux Store (`src/store/`)

- Manages personalization state
- Handles navigation state

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write comprehensive tests
- Update documentation
- Follow existing code style

## 📋 Roadmap

- [ ] Offline mode support
- [ ] Multi-language support
- [ ] Healthcare provider portal
- [ ] Data export functionality
- [ ] Push notifications for reminders
- [ ] Integration with health tracking apps

## 🔒 Privacy & Security

- No personal health data is stored remotely
- All assessments are processed locally
- Follows healthcare data protection standards
- Option to export data for healthcare providers

## 📚 Medical Disclaimer

**Important**: This app is for educational and informational purposes only. It should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers before making contraceptive decisions.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Expo team** for the excellent development platform
- **React Native Paper** for the beautiful UI components
- **Redux Toolkit** team for simplified state management

## 📞 Support

For questions, issues, or suggestions:

- Create an issue on GitHub
- Contact the development team
- Review the FAQ section in the app

## 🔗 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper](https://reactnativepaper.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

**ContraSafe** - Empowering informed contraceptive choices through evidence-based technology 🌟
