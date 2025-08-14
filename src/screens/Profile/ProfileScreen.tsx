import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import React from 'react';

import { RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'https://picsum.photos/100' }}
        style={styles.avatar}
      />
      <Text style={styles.username}>@your_username</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <TouchableOpacity style={styles.option}>
          <Text
            style={styles.optionText}
            onPress={() => navigation.navigate('Settings')}
          >
            Settings
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text
            style={styles.optionText}
            onPress={() => navigation.navigate('Privacy')}
          >
            Privacy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text
            style={styles.optionText}
            onPress={() => navigation.navigate('Notifications')}
          >
            Notifications
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => navigation.navigate('Help')}
        >
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text
            style={styles.optionText}
            onPress={() => navigation.navigate('About')}
          >
            About
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.button, { backgroundColor: '#e53935' }]}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 20,
  },
  username: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginVertical: 12,
  },
  button: {
    backgroundColor: '#1e88e5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  section: {
    width: '100%',
    marginTop: 20,
  },
  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingHorizontal: 10,
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
  },
});
