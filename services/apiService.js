import OpenAI from 'openai';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const ENCRYPTED_KEY = '@encrypted_api_key';
const MASTER_KEY = '@master_key';

async function getOrCreateMasterKey() {
  let key = await AsyncStorage.getItem(MASTER_KEY);
  if (!key) {
    const randomBytes = await Crypto.getRandomBytesAsync(32);
    key = Array.from(randomBytes).map(b => b.toString(16).padStart(2, '0')).join('');
    await AsyncStorage.setItem(MASTER_KEY, key);
  }
  return key;
}

function simpleEncrypt(text, key) {
  const textBytes = new TextEncoder().encode(text);
  const keyBytes = new TextEncoder().encode(key);
  const encrypted = Array.from(textBytes).map((byte, i) => 
    byte ^ keyBytes[i % keyBytes.length]
  );
  return btoa(String.fromCharCode(...encrypted));
}

function simpleDecrypt(encrypted, key) {
  try {
    const encryptedBytes = atob(encrypted).split('').map(c => c.charCodeAt(0));
    const keyBytes = new TextEncoder().encode(key);
    const decrypted = encryptedBytes.map((byte, i) => 
      byte ^ keyBytes[i % keyBytes.length]
    );
    return new TextDecoder().decode(new Uint8Array(decrypted));
  } catch (error) {
    return null;
  }
}

export async function saveApiKey(apiKey) {
  const masterKey = await getOrCreateMasterKey();
  const encrypted = simpleEncrypt(apiKey, masterKey);
  await AsyncStorage.setItem(ENCRYPTED_KEY, encrypted);
}

export async function getApiKey() {
  const encrypted = await AsyncStorage.getItem(ENCRYPTED_KEY);
  if (!encrypted) return null;
  const masterKey = await getOrCreateMasterKey();
  return simpleDecrypt(encrypted, masterKey);
}

export async function getCodeSuggestion(prompt) {
  try {
    let apiKey = process.env.OPENAI_API_KEY || await getApiKey();
    
    if (!apiKey) {
      throw new Error('API key not set. Please configure in settings.');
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
      success: false,
      error: error.message || 'Failed to get code suggestion'
    };
  }
}

export async function webSearch(query) {
  try {
    let apiKey = process.env.OPENAI_API_KEY || await getApiKey();
    
    if (!apiKey) {
      throw new Error('API key not set. Please configure in settings.');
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
      success: false,
      error: error.message || 'Failed to perform web search'
    };
  }
}
