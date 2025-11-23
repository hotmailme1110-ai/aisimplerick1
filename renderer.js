const { ipcRenderer } = require('electron');

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const statusText = document.getElementById('status-text');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabName = btn.getAttribute('data-tab');
    
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    btn.classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
  });
});

document.getElementById('minimize-btn').addEventListener('click', () => {
  ipcRenderer.invoke('minimize-window');
});

document.getElementById('close-btn').addEventListener('click', () => {
  ipcRenderer.invoke('close-window');
});

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? '#f38ba8' : '#a6e3a1';
  setTimeout(() => {
    statusText.textContent = 'Ready';
    statusText.style.color = '#6c7086';
  }, 3000);
}

document.getElementById('get-suggestion-btn').addEventListener('click', async () => {
  const input = document.getElementById('code-input').value.trim();
  const outputBox = document.getElementById('code-output');
  const copyBtn = document.getElementById('copy-code-btn');
  const btn = document.getElementById('get-suggestion-btn');
  
  if (!input) {
    setStatus('Please enter a prompt', true);
    return;
  }
  
  btn.disabled = true;
  btn.textContent = 'Getting suggestion...';
  outputBox.textContent = 'Loading...';
  copyBtn.style.display = 'none';
  
  try {
    const result = await ipcRenderer.invoke('get-code-suggestion', input);
    
    if (result.error) {
      outputBox.textContent = `Error: ${result.error}`;
      setStatus('Failed to get suggestion', true);
    } else {
      outputBox.textContent = result.suggestion;
      copyBtn.style.display = 'block';
      setStatus('Suggestion generated successfully');
    }
  } catch (error) {
    outputBox.textContent = `Error: ${error.message}`;
    setStatus('Failed to get suggestion', true);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Get Suggestion';
  }
});

document.getElementById('search-btn').addEventListener('click', async () => {
  const input = document.getElementById('search-input').value.trim();
  const outputBox = document.getElementById('search-output');
  const copyBtn = document.getElementById('copy-search-btn');
  const btn = document.getElementById('search-btn');
  
  if (!input) {
    setStatus('Please enter a search query', true);
    return;
  }
  
  btn.disabled = true;
  btn.textContent = 'Searching...';
  outputBox.textContent = 'Loading...';
  copyBtn.style.display = 'none';
  
  try {
    const result = await ipcRenderer.invoke('web-search', input);
    
    if (result.error) {
      outputBox.textContent = `Error: ${result.error}`;
      setStatus('Search failed', true);
    } else {
      outputBox.textContent = result.results;
      copyBtn.style.display = 'block';
      setStatus('Search completed successfully');
    }
  } catch (error) {
    outputBox.textContent = `Error: ${error.message}`;
    setStatus('Search failed', true);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Search';
  }
});

document.getElementById('search-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('search-btn').click();
  }
});

document.getElementById('copy-code-btn').addEventListener('click', () => {
  const text = document.getElementById('code-output').textContent;
  navigator.clipboard.writeText(text);
  setStatus('Copied to clipboard');
});

document.getElementById('copy-search-btn').addEventListener('click', () => {
  const text = document.getElementById('search-output').textContent;
  navigator.clipboard.writeText(text);
  setStatus('Copied to clipboard');
});

document.getElementById('save-api-key-btn').addEventListener('click', async () => {
  const apiKey = document.getElementById('api-key-input').value.trim();
  const btn = document.getElementById('save-api-key-btn');
  
  if (!apiKey) {
    setStatus('Please enter an API key', true);
    return;
  }
  
  btn.disabled = true;
  btn.textContent = 'Saving...';
  
  try {
    await ipcRenderer.invoke('set-api-key', apiKey);
    setStatus('API key saved successfully');
    document.getElementById('api-key-input').value = '';
  } catch (error) {
    setStatus('Failed to save API key', true);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Save API Key';
  }
});

(async () => {
  const savedKey = await ipcRenderer.invoke('get-api-key');
  if (savedKey) {
    document.getElementById('api-key-input').placeholder = '••••••••••••••••';
  }
})();
