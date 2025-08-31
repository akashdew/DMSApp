# DMSApp - Document Management System

A React Native mobile application built with Expo for managing personal and professional documents.

## Features

- **Authentication**: Mobile number and OTP-based login
- **Document Upload**: Upload images and PDFs with metadata (date, type, category, tags, remarks)
- **Document Search**: Filter documents by type, category, tags, and date range
- **Document Preview**: View uploaded documents with download/share functionality
- **Tag Management**: Add custom tags for better organization
- **Responsive Design**: Optimized for Android phones

## Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo Go app installed on your Android device
- Expo CLI (optional, for additional features)

## Getting Started

### 1. Clone and Setup

```bash
cd DMSApp
npm install
```

### 2. Start the Development Server

```bash
npm start
```

or

```bash
npx expo start
```

### 3. Run on Your Device

1. Open the Expo Go app on your Android device
2. Scan the QR code displayed in your terminal
3. The app will load on your device

## App Structure

```
DMSApp/
├── screens/          # Application screens
│   ├── LoginScreen.js       # Authentication screen
│   ├── UploadScreen.js      # Document upload screen
│   ├── SearchScreen.js      # Document search screen
│   └── PreviewScreen.js     # Document preview screen
├── components/       # Reusable UI components
│   ├── TagInput.js          # Tag input with chips
│   ├── CustomDropdown.js    # Custom dropdown component
│   └── DatePicker.js        # Date picker component
├── services/         # API and service layer
│   └── api.js              # Axios setup and mock API
├── context/          # Global state management
│   └── AppContext.js       # React Context API setup
├── App.js           # Main app with navigation
└── README.md        # This file
```

## Usage Guide

### Login
- Enter a 10-digit mobile number
- Click "Send OTP"
- Enter OTP: **1234** (demo OTP)
- Click "Login"

### Upload Documents
- Select document date using the date picker
- Choose document type: "Personal" or "Professional"
- Select category based on document type:
  - Personal: John, Tom, Emily
  - Professional: HR, IT, Finance
- Add tags for better organization
- Enter optional remarks
- Select file (take photo, choose from gallery, or pick document)
- Click "Upload Document"

### Search Documents
- Use filters to narrow down results:
  - Document type and category
  - Tags
  - Date range (from and to dates)
- Click "Search" to find matching documents
- Tap on any document to preview it

### Preview Documents
- View document details and metadata
- Preview images directly in the app
- Download or share documents
- Navigate back to upload or search

## Demo Data

The app includes mock data for testing:
- 3 sample documents (PDF and image files)
- Predefined tags: urgent, important, draft, final, review
- Mock authentication (OTP: 1234)

## Technology Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation v6
- **UI Components**: React Native Paper
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **File Handling**: Expo Document Picker, Image Picker, File System
- **HTTP Client**: Axios
- **Date Picker**: React Native Community DateTime Picker

## Development Notes

- All API calls are mocked for demo purposes
- File uploads are simulated (files are not actually uploaded to a server)
- Authentication uses local storage and mock tokens
- The app is optimized for Android devices

## Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run web` - Run in web browser

## Troubleshooting

### Common Issues

1. **QR Code not scanning**: Ensure both devices are on the same network
2. **App crashes on file upload**: Check device permissions for camera/storage
3. **Navigation issues**: Restart the Expo development server

### Device Permissions

The app requires the following permissions on Android:
- Camera (for taking photos)
- Storage/Media (for accessing gallery and documents)

## Contributing

1. Make sure all dependencies are installed
2. Follow the existing code structure and patterns
3. Test on physical Android devices when possible
4. Update this README if adding new features

## License

This project is for demonstration purposes.
