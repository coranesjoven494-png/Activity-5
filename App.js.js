// Activity 5: Fetching External Data
// Joven V. Coranes | BSIT 3rd Year

import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch runs once on mount
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch(
          'https://dragonball-api.com/api/characters?limit=10',
          { method: 'GET' }
        );

        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }

        const json = await response.json();
        setCharacters(json.items);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dragon Ball Characters</Text>
      <Text style={styles.subtitle}>By Joven V. Coranes</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {characters.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detail}>Race: {item.race}</Text>
              <Text style={styles.detail}>Ki: {item.ki}</Text>
              <Text style={styles.detail}>Affiliation: {item.affiliation}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D2B52',
    paddingTop: 50,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D2B52',
  },
  loadingText: { fontSize: 20, color: '#FF8A00' },
  errorText: { fontSize: 16, color: '#FF6B6B', padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF8A00',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  list: { padding: 12 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  image: { width: 70, height: 100 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#0D2B52' },
  detail: { fontSize: 14, color: '#333333' },
});
