# 📱 DMSApp - Document Management System

A modern, user-friendly React Native mobile application built with Expo for efficient document management. Upload, organize, search, and preview your personal and professional documents on the go.

## 🌟 Features

### 📋 Core Functionality
- **🔐 Secure Authentication** - OTP-based mobile number verification
- **📤 Smart Upload** - Support for images and PDFs with rich metadata
- **🔍 Advanced Search** - Filter by type, category, tags, and date ranges
- **👁️ Document Preview** - In-app viewing with download/share options
- **🏷️ Tag Management** - Custom tagging system for better organization
- **📱 Mobile-First Design** - Optimized for Android devices

### 🎯 Document Organization
- **Personal Documents** - Categories: John, Tom, Emily
- **Professional Documents** - Categories: HR, IT, Finance
- **Custom Tags** - Add unlimited tags for precise categorization
- **Date-based Filing** - Organize documents by upload or document date
- **Remarks System** - Add detailed notes to each document

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React Native with Expo SDK 53 |
| **Language** | JavaScript (React 19.0.0) |
| **Navigation** | React Navigation v7 |
| **UI Library** | React Native Paper v5.14.5 |
| **State Management** | React Context API |
| **Storage** | AsyncStorage |
| **HTTP Client** | Axios v1.11.0 |
| **File Handling** | Expo Document Picker, Image Picker, File System |
| **Date Picker** | React Native Community DateTime Picker |
| **Sharing** | Expo Sharing |

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v16 or later ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Expo Go** app on your Android device ([Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))
- **Git** for version control ([Download](https://git-scm.com/))

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/akashdew/DMSApp.git
cd DMSApp/DMSApp
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm start
```
or
```bash
npx expo start
```

### 4. Run on Your Device
1. Open the **Expo Go** app on your Android device
2. Scan the QR code displayed in your terminal/browser
3. Wait for the app to build and load on your device

## 📁 Project Structure

```
DMSApp/
├── 📱 screens/                 # Application screens
│   ├── LoginScreen.js         # OTP-based authentication
│   ├── UploadScreen.js        # Document upload with metadata
│   ├── SearchScreen.js        # Advanced document search
│   └── PreviewScreen.js       # Document viewing and sharing
├── 🧩 components/             # Reusable UI components
│   ├── TagInput.js           # Interactive tag input with chips
│   ├── CustomDropdown.js     # Styled dropdown selector
│   └── DatePicker.js         # Date selection component
├── 🌐 services/              # API and service layer
│   └── api.js                # Axios configuration and mock API
├── 🔄 context/               # Global state management
│   └── AppContext.js         # React Context for app state
├── 📱 android/               # Android-specific configuration
├── 🎨 assets/                # Images and icons
├── App.js                    # Main application entry point
├── package.json              # Project dependencies and scripts
└── README.md                 # This file
```

## 📖 User Guide

### 🔐 Authentication
1. Enter a valid 10-digit mobile number
2. Tap **"Send OTP"**
3. Enter the demo OTP: **1234**
4. Tap **"Login"** to access the app

### 📤 Uploading Documents
1. **Select Date**: Choose document date using the calendar picker
2. **Document Type**: Select "Personal" or "Professional"
3. **Category**: Choose from available categories:
   - **Personal**: John, Tom, Emily
   - **Professional**: HR, IT, Finance
4. **Add Tags**: Enter relevant tags for organization
5. **Remarks**: Add optional notes or descriptions
6. **Select File**: 
   - 📷 Take a photo
   - 🖼️ Choose from gallery
   - 📄 Pick document from files
7. **Upload**: Tap "Upload Document" to save

### 🔍 Searching Documents
- **Filter Options**:
  - Document type (Personal/Professional)
  - Category selection
  - Tag-based filtering
  - Date range (From/To dates)
- **Results**: View matching documents in a organized list
- **Preview**: Tap any document to view details

### 👁️ Document Preview
- **View Details**: See all document metadata
- **Preview Content**: View images directly in-app
- **Actions**: Download, share, or navigate back
- **Navigation**: Easy access to upload or search screens

## 🎮 Demo Features

### Sample Data
- **3 Pre-loaded Documents** (Mix of PDF and image files)
- **Predefined Tags**: urgent, important, draft, final, review
- **Mock Authentication** (OTP: 1234 for all numbers)
- **Demo Categories** for both personal and professional documents

### API Simulation
- All API calls are mocked for demonstration
- File uploads are simulated (no actual server upload)
- Local storage simulates backend data persistence

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android emulator/device |
| `npm run ios` | Run on iOS simulator (macOS only) |
| `npm run web` | Run in web browser |

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 📱 QR Code Not Scanning
- **Solution**: Ensure both devices are on the same WiFi network
- **Alternative**: Use tunnel connection in Expo Dev Tools

#### 📸 App Crashes on File Upload
- **Check Permissions**: Camera and storage permissions on Android
- **Restart**: Close and reopen the Expo Go app

#### 🧭 Navigation Issues
- **Solution**: Restart the Expo development server
- **Clear Cache**: Use `npx expo start --clear` command

#### 🔄 Build Errors
- **Clean Install**: Delete `node_modules` and run `npm install`
- **Check Node Version**: Ensure Node.js v16+ is installed

### 📱 Required Permissions (Android)

The app requires the following permissions:
- **📷 Camera** - For taking document photos
- **💾 Storage/Media** - For accessing gallery and documents
- **📶 Internet** - For API calls (even mocked ones)

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Follow** existing code patterns and structure
4. **Test** on physical Android devices when possible
5. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
6. **Push** to the branch (`git push origin feature/AmazingFeature`)
7. **Open** a Pull Request

### 📝 Code Standards
- Use consistent indentation (2 spaces)
- Follow React Native and JavaScript best practices
- Comment complex logic
- Update documentation for new features

## 📄 License

This project is developed for demonstration and educational purposes. Feel free to use and modify as needed.

## 📞 Support

If you encounter any issues or have questions:

1. **Check** the troubleshooting section above
2. **Review** existing GitHub issues
3. **Create** a new issue with detailed information
4. **Include** device information and error logs

## 🔄 Version History

- **v1.0.0** - Initial release with core DMS functionality
- Full document upload, search, and preview capabilities
- OTP-based authentication system
- Android-optimized mobile experience

---

**Built with ❤️ using React Native and Expo**

*For the latest updates and releases, visit the [GitHub repository](https://github.com/akashdew/DMSApp)*
