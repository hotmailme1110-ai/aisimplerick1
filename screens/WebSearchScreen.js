import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';
import { webSearch } from '../services/apiService';
import * as Clipboard from 'expo-clipboard';

export default function WebSearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState('Search results will appear here...');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      Alert.alert('Error', 'Please enter a search query');
      return;
    }

    setLoading(true);
    setResults('Searching...');

    const result = await webSearch(query);

    if (result.success) {
      setResults(result.results);
    } else {
      setResults(`Error: ${result.error}`);
      Alert.alert('Error', result.error);
    }

    setLoading(false);
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(results);
    Alert.alert('Success', 'Copied to clipboard');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.label}>
              Search Query:
            </Text>
            <TextInput
              mode="outlined"
              value={query}
              onChangeText={setQuery}
              placeholder="Enter your search query..."
              style={styles.input}
              theme={{ colors: { background: '#11111b' } }}
              onSubmitEditing={handleSearch}
            />
            <Button
              mode="contained"
              onPress={handleSearch}
              loading={loading}
              disabled={loading}
              style={styles.button}
              buttonColor="#89b4fa"
              textColor="#11111b"
            >
              Search
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.outputHeader}>
              <Text variant="titleMedium" style={styles.label}>
                Results:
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
              <Text style={styles.outputText}>{results}</Text>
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
    maxHeight: 400,
    backgroundColor: '#11111b',
    borderRadius: 8,
    padding: 12,
  },
  outputText: {
    color: '#cdd6f4',
    fontSize: 14,
    lineHeight: 20,
  },
});
