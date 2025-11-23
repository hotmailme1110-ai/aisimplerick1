# AI Floating Assistant

## Overview
A desktop application that floats over all other applications, providing AI-powered code suggestions and web search capabilities powered by OpenAI.

## Features
- **Always-on-top floating window**: Stays visible over all applications
- **Code Suggestions**: AI-powered code suggestions and code review
- **Web Search**: Integrated web search with AI-powered answers
- **Secure API Key Storage**: API keys stored securely using electron-store
- **Modern UI**: Clean, dark-themed interface with tabbed navigation

## Project Structure
- `main.js` - Electron main process with IPC handlers
- `index.html` - UI interface with tabs
- `renderer.js` - Frontend logic and event handlers
- `styles.css` - Application styling
- `package.json` - Dependencies and scripts

## Setup
1. Install dependencies: `npm install`
2. Run the app: `npm start`
3. Configure your OpenAI API key in the Settings tab

## Architecture
- Built with Electron for cross-platform desktop support
- Uses OpenAI API for AI capabilities
- electron-store for secure local data persistence
- Custom window controls with always-on-top functionality

## Recent Changes
- Initial project setup (November 23, 2025)
- Implemented floating window with custom titlebar
- Added code suggestion and web search features
- Integrated OpenAI API with secure key storage
