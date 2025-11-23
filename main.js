const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const Store = require('electron-store');
const OpenAI = require('openai');
const axios = require('axios');

const store = new Store();

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    alwaysOnTop: true,
    frame: false,
    transparent: false,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  mainWindow.loadFile('index.html');

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', function () {
  if (mainWindow === null) {
    createWindow();
  }
});

ipcMain.handle('get-api-key', async () => {
  return store.get('openai-api-key', '');
});

ipcMain.handle('set-api-key', async (event, apiKey) => {
  store.set('openai-api-key', apiKey);
  return { success: true };
});

ipcMain.handle('get-code-suggestion', async (event, prompt) => {
  try {
    const apiKey = store.get('openai-api-key');
    if (!apiKey) {
      return { error: 'API key not set. Please configure in settings.' };
    }

    const openai = new OpenAI({ apiKey });
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful coding assistant. Provide concise, well-formatted code suggestions and explanations.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    return {
      success: true,
      suggestion: response.choices[0].message.content
    };
  } catch (error) {
    return {
      error: error.message || 'Failed to get code suggestion'
    };
  }
});

ipcMain.handle('web-search', async (event, query) => {
  try {
    const apiKey = store.get('openai-api-key');
    if (!apiKey) {
      return { error: 'API key not set. Please configure in settings.' };
    }

    const openai = new OpenAI({ apiKey });
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful web search assistant. Provide comprehensive, well-structured answers to user queries with relevant information.'
        },
        {
          role: 'user',
          content: `Search for: ${query}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return {
      success: true,
      results: response.choices[0].message.content
    };
  } catch (error) {
    return {
      error: error.message || 'Failed to perform web search'
    };
  }
});

ipcMain.handle('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.handle('close-window', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});
