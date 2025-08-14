import React, { useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { setCapturedPhoto } from '../App/slices/cameraSlice';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { CallbackStore } from '../types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CameraScreen'>;
  route: RouteProp<RootStackParamList, 'CameraScreen'>;
};

export default function CameraScreen({ navigation, route }: Props) {
  const camera = useRef<Camera>(null);
  const dispatch = useDispatch();

  const devices = useCameraDevices();
  const device = devices[0];

  const takePhoto = async () => {
    if (camera.current == null) return;

    const photo = await camera.current.takePhoto({
      flash: 'off',
    });

    dispatch(setCapturedPhoto(photo));

    navigation.goBack();

    CallbackStore.onPhotoTaken?.(photo);
    CallbackStore.onPhotoTaken = undefined;
  };

  if (device == null) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />
      <TouchableOpacity onPress={takePhoto} style={styles.captureButton}>
        <Text style={styles.buttonText}>Snap</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  captureButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 50,
  },
  buttonText: {
    fontWeight: 'bold',
  },
});
