# AI Floating Assistant

## Overview
A desktop application that floats over all other applications, providing AI-powered code suggestions and web search capabilities powered by OpenAI.

## Features
- **Always-on-top floating window**: Compact overlay at 30% screen size, stays visible over all applications
- **Code Suggestions**: AI-powered code suggestions and code review
- **Web Search**: Integrated web search with AI-powered answers
- **Encrypted API Key Storage**: API keys encrypted with AES-256-CBC before storage
- **Modern UI**: Clean, dark-themed interface with tabbed navigation
- **Responsive sizing**: Automatically adjusts to 30% of your screen dimensions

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
- AES-256-CBC encryption for API key protection
- electron-store for local data persistence
- Custom window controls with always-on-top functionality

## Security

### API Key Management

**Recommended Secure Method (Production):**
Set the `OPENAI_API_KEY` environment variable. The app checks for this variable first and will use it preferentially.

**Convenience Storage (Development Only):**
The app offers encrypted local storage for convenience during development:
- API keys are encrypted with AES-256-CBC before storage
- Random 256-bit master key generated on first use
- Unique initialization vector (IV) for each encryption

**Critical Security Limitation:**
The encryption master key is stored locally and provides **obfuscation, not cryptographic security**. Any user with file system access can decrypt stored keys. This storage method is intended to:
- Prevent accidental exposure in shared config files
- Provide convenience during personal development
- Avoid storing keys in plaintext

**NOT suitable for:**
- Production deployments
- Shared development environments
- Any scenario where the API key must be protected from local users

**For production use, always use environment variables or OS-managed credential stores.**

## Recent Changes
- Initial project setup (November 23, 2025)
- Implemented floating window with custom titlebar
- Added code suggestion and web search features
- Integrated OpenAI API with AES-256 encrypted key storage
- Configured for Replit environment (disabled sandboxing, added required system dependencies)
