const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');
const Store = require('electron-store');
const OpenAI = require('openai');
const axios = require('axios');
const crypto = require('crypto');
const os = require('os');

const store = new Store();
const encryptionKeyStore = new Store({ name: 'encryption-key' });

const algorithm = 'aes-256-cbc';

function getOrCreateEncryptionKey() {
  let key = encryptionKeyStore.get('master-key');
  if (!key) {
    key = crypto.randomBytes(32).toString('hex');
    encryptionKeyStore.set('master-key', key);
  }
  return Buffer.from(key, 'hex');
}

const secretKey = getOrCreateEncryptionKey();

function encrypt(text) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, secretKey, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text) {
  if (!text) return '';
  const parts = text.split(':');
  if (parts.length !== 2) return '';
  try {
    const iv = Buffer.from(parts[0], 'hex');
    const encryptedText = Buffer.from(parts[1], 'hex');
    const decipher = crypto.createDecipheriv(algorithm, secretKey, iv);
    const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);
    return decrypted.toString();
  } catch (error) {
    return '';
  }
}

function migrateOldApiKey() {
  const oldKey = store.get('openai-api-key');
  if (oldKey) {
    try {
      const encrypted = encrypt(oldKey);
      store.set('openai-api-key-encrypted', encrypted);
      store.delete('openai-api-key');
    } catch (error) {
      console.error('Failed to migrate old API key:', error);
    }
  }
}

app.commandLine.appendSwitch('no-sandbox');
app.commandLine.appendSwitch('disable-gpu-sandbox');

migrateOldApiKey();

let mainWindow;

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;
  
  const windowWidth = Math.floor(screenWidth * 0.3);
  const windowHeight = Math.floor(screenHeight * 0.3);
  
  mainWindow = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    minWidth: 300,
    minHeight: 400,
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
  const encryptedKey = store.get('openai-api-key-encrypted', '');
  if (!encryptedKey) return '';
  try {
    return decrypt(encryptedKey);
  } catch (error) {
    return '';
  }
});

ipcMain.handle('set-api-key', async (event, apiKey) => {
  try {
    const encrypted = encrypt(apiKey);
    store.set('openai-api-key-encrypted', encrypted);
    store.delete('openai-api-key');
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-code-suggestion', async (event, prompt) => {
  try {
    let apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      const encryptedKey = store.get('openai-api-key-encrypted', '');
      if (!encryptedKey) {
        return { error: 'API key not set. Please configure in settings or set OPENAI_API_KEY environment variable.' };
      }
      apiKey = decrypt(encryptedKey);
      if (!apiKey) {
        return { error: 'Failed to decrypt API key. Please re-enter in settings.' };
      }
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
    let apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      const encryptedKey = store.get('openai-api-key-encrypted', '');
      if (!encryptedKey) {
        return { error: 'API key not set. Please configure in settings or set OPENAI_API_KEY environment variable.' };
      }
      apiKey = decrypt(encryptedKey);
      if (!apiKey) {
        return { error: 'Failed to decrypt API key. Please re-enter in settings.' };
      }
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
