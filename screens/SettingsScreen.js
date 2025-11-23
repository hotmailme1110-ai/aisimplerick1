import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';
import { saveApiKey, getApiKey } from '../services/apiService';

export default function SettingsScreen() {
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadApiKey();
  }, []);

  const loadApiKey = async () => {
    const savedKey = await getApiKey();
    if (savedKey) {
      setApiKey('');
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) {
      Alert.alert('Error', 'Please enter an API key');
      return;
    }

    setLoading(true);

    try {
      await saveApiKey(apiKey);
      Alert.alert('Success', 'API key saved successfully');
      setApiKey('');
    } catch (error) {
      Alert.alert('Error', 'Failed to save API key');
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              OpenAI API Configuration
            </Text>

            <Card style={styles.warningCard}>
              <Card.Content>
                <Text style={styles.warningText}>
                  <Text style={styles.warningBold}>Recommended:</Text> Set OPENAI_API_KEY environment variable for secure usage.
                </Text>
              </Card.Content>
            </Card>

            <Text variant="titleMedium" style={styles.label}>
              API Key (Convenience Storage):
            </Text>
            <TextInput
              mode="outlined"
              value={apiKey}
              onChangeText={setApiKey}
              placeholder="sk-..."
              secureTextEntry
              style={styles.input}
              theme={{ colors: { background: '#11111b' } }}
            />
            <Button
              mode="contained"
              onPress={handleSaveApiKey}
              loading={loading}
              disabled={loading}
              style={styles.button}
              buttonColor="#89b4fa"
              textColor="#11111b"
            >
              Save API Key
            </Button>

            <Text style={styles.note}>
              Keys are encrypted but stored locally. This is for development convenience only, not production security.
            </Text>

            <Card style={styles.infoCard}>
              <Card.Content>
                <Text variant="titleMedium" style={styles.infoTitle}>
                  About This App
                </Text>
                <Text style={styles.infoText}>
                  AI Mobile Assistant v1.0.0{'\n'}
                  {'\n'}
                  Features:{'\n'}
                  • AI-powered code suggestions{'\n'}
                  • Web search with AI answers{'\n'}
                  • Secure encrypted key storage{'\n'}
                  {'\n'}
                  Powered by OpenAI GPT-4
                </Text>
              </Card.Content>
            </Card>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2e',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    backgroundColor: '#181825',
  },
  title: {
    color: '#89b4fa',
    marginBottom: 16,
  },
  warningCard: {
    backgroundColor: '#313244',
    marginBottom: 16,
  },
  warningText: {
    color: '#f9e2af',
    fontSize: 13,
  },
  warningBold: {
    fontWeight: 'bold',
  },
  label: {
    color: '#cdd6f4',
    marginBottom: 8,
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#11111b',
    color: '#cdd6f4',
  },
  button: {
    marginTop: 8,
    marginBottom: 16,
  },
  note: {
    color: '#6c7086',
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#11111b',
    marginTop: 8,
  },
  infoTitle: {
    color: '#89b4fa',
    marginBottom: 8,
  },
  infoText: {
    color: '#a6adc8',
    fontSize: 13,
    lineHeight: 20,
  },
});
