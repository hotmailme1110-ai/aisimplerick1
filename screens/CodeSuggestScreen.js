import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';
import { getCodeSuggestion } from '../services/apiService';
import * as Clipboard from 'expo-clipboard';

export default function CodeSuggestScreen() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('Results will appear here...');
  const [loading, setLoading] = useState(false);

  const handleGetSuggestion = async () => {
    if (!input.trim()) {
      Alert.alert('Error', 'Please enter a prompt');
      return;
    }

    setLoading(true);
    setOutput('Loading...');

    const result = await getCodeSuggestion(input);

    if (result.success) {
      setOutput(result.suggestion);
    } else {
      setOutput(`Error: ${result.error}`);
      Alert.alert('Error', result.error);
    }

    setLoading(false);
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(output);
    Alert.alert('Success', 'Copied to clipboard');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.label}>
              Describe your code need or paste code for review:
            </Text>
            <TextInput
              mode="outlined"
              multiline
              numberOfLines={6}
              value={input}
              onChangeText={setInput}
              placeholder="Describe what code you need..."
              style={styles.input}
              theme={{ colors: { background: '#11111b' } }}
            />
            <Button
              mode="contained"
              onPress={handleGetSuggestion}
              loading={loading}
              disabled={loading}
              style={styles.button}
              buttonColor="#89b4fa"
              textColor="#11111b"
            >
              Get Suggestion
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.outputHeader}>
              <Text variant="titleMedium" style={styles.label}>
                Suggestion:
              </Text>
              <Button
                mode="text"
                onPress={handleCopy}
                textColor="#89b4fa"
                compact
              >
                Copy
              </Button>
            </View>
            <ScrollView style={styles.outputBox}>
              <Text style={styles.outputText}>{output}</Text>
            </ScrollView>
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
  },
  outputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  outputBox: {
    maxHeight: 300,
    backgroundColor: '#11111b',
    borderRadius: 8,
    padding: 12,
  },
  outputText: {
    color: '#cdd6f4',
    fontFamily: 'monospace',
    fontSize: 13,
  },
});
