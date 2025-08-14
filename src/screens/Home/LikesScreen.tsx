import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function LikesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Likes</Text>
      <Text style={styles.subtitle}>See who liked your posts here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginTop: 8,
    textAlign: 'center',
  },
});
