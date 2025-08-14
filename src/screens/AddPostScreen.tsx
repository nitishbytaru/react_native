import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { Camera } from 'react-native-vision-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../App/store';
import { addNewPost } from '../App/slices/postsSlice';
import {
  clearCapturedPhoto,
  setCapturedPhoto,
} from '../App/slices/cameraSlice';
import { launchImageLibrary } from 'react-native-image-picker';

export default function AddPostScreen() {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<RootStackParamList, 'AddPostScreen'>
    >();
  const dispatch = useDispatch();

  const photoData = useSelector((state: RootState) => state.camera.photo);

  const [username, setUsername] = useState('');
  const [caption, setCaption] = useState('');
  const [contentType, setContentType] = useState<'image' | 'video' | 'pdf'>(
    'image',
  );

  const handleGalleryPick = async () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
        selectionLimit: 1,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('Image Picker Error: ', response.errorMessage);
          Alert.alert('Error', 'Could not open image gallery');
        } else if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];
          if (asset.uri && asset.fileName && asset.type) {
            dispatch(
              setCapturedPhoto({
                path:
                  Platform.OS === 'android'
                    ? asset.uri.replace('file://', '')
                    : asset.uri,
                fileName: asset.fileName,
                type: asset.type,
              }),
            );
            setContentType('image');
          }
        }
      },
    );
  };

  async function requestPermissions() {
    const cameraPermission = await Camera.requestCameraPermission();
    if (cameraPermission !== 'granted') {
      Alert.alert('Permissions not granted');
    }
  }

  useEffect(() => {
    requestPermissions();
  }, []);

  const handlePost = () => {
    if (!username || !caption || !photoData || !contentType) {
      Alert.alert('Error', 'Please fill all fields and select media');
      return;
    }

    const postData = {
      id: Date.now().toString(),
      username,
      caption,
      contentUri: 'file://' + photoData.path,
      contentType,
      avatarUri: `https://picsum.photos/40?random=1`,
      likes: 0,
      liked: false,
      saved: false,
    };

    dispatch(addNewPost(postData));
    dispatch(clearCapturedPhoto());

    setUsername('');
    setCaption('');

    Alert.alert('Success', 'Post created!');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add Post</Text>
      <Text style={styles.subtitle}>
        This is where you can create a new post.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Caption"
        placeholderTextColor="#888"
        multiline
        value={caption}
        onChangeText={setCaption}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={handleGalleryPick}>
          <Text style={styles.buttonText}>Choose from Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('CameraScreen')}
        >
          <Text style={styles.buttonText}>Take Photo/Video</Text>
        </TouchableOpacity>
      </View>

      {photoData && (
        <Image
          source={{ uri: 'file://' + photoData.path }}
          style={styles.preview}
        />
      )}

      <TouchableOpacity style={styles.postButton} onPress={handlePost}>
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginVertical: 12,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginVertical: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  postButton: {
    backgroundColor: '#4caf50',
    marginTop: 24,
    padding: 14,
    borderRadius: 8,
    width: '100%',
  },
  postButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  preview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginTop: 16,
  },
});
