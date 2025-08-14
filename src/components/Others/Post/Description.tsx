import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

type DescriptionProps = {
  likes: number;
  caption: string;
};

export default function Description({ likes, caption }: DescriptionProps) {
  return (
    <View style={styles.captionContainer}>
      <Text style={styles.likes}>Liked by {likes} people</Text>
      <Text style={styles.caption}>
        <Text>{caption}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  captionContainer: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  likes: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 14,
  },
  caption: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
});
