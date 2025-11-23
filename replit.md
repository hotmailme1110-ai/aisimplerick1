# AI Mobile Assistant (Android)

## Overview
A React Native mobile application for Android providing AI-powered code suggestions and web search capabilities powered by OpenAI.

## Features
- **Mobile-first design**: Native Android app built with React Native and Expo
- **Code Suggestions**: AI-powered code suggestions and code review
- **Web Search**: Integrated web search with AI-powered answers
- **Encrypted API Key Storage**: Secure encrypted storage using AsyncStorage
- **Modern UI**: Clean, dark-themed Material Design interface
- **Bottom Navigation**: Easy access to all features with intuitive navigation

## Project Structure
- `App.js` - Main application with navigation setup
- `screens/` - Screen components (CodeSuggest, WebSearch, Settings)
- `services/apiService.js` - OpenAI API integration and encryption
- `app.json` - Expo configuration
- `package.json` - Dependencies and scripts

## Setup
1. Install dependencies: `npm install`
2. Start Expo: `npm start`
3. Scan QR code with Expo Go app on your Android device
4. Configure your OpenAI API key in the Settings tab

## Architecture
- Built with React Native and Expo for Android
- React Navigation for bottom tab navigation
- React Native Paper for Material Design components
- OpenAI API for AI capabilities
- XOR-based encryption for API key protection
- AsyncStorage for local data persistence

## Security

### API Key Management

**Recommended Secure Method (Production):**
Set the `OPENAI_API_KEY` environment variable. The app checks for this variable first and will use it preferentially.

**Convenience Storage (Development Only):**
The app offers encrypted local storage for convenience during development:
- API keys are encrypted using XOR cipher before storage
- Random master key generated on first use
- Stored in AsyncStorage on device

**Critical Security Limitation:**
The encryption provides **obfuscation, not cryptographic security**. Users with device access or root privileges can potentially decrypt stored keys. This storage method is intended to:
- Prevent accidental exposure in app data backups
- Provide convenience during personal development
- Avoid storing keys in plaintext

**NOT suitable for:**
- Production apps distributed to end users
- Shared devices
- Apps handling sensitive data

**For production use, always use environment variables or secure backend API proxies.**

## Recent Changes
- Converted from Electron desktop app to React Native mobile app (November 23, 2025)
- Built Android-first mobile interface with bottom navigation
- Implemented code suggestion and web search features for mobile
- Integrated OpenAI API with encrypted key storage
- Added Material Design UI with React Native Paper
- Configured Expo for easy mobile development and testing
