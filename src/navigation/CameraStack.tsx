import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddPostScreen from '../screens/AddPostScreen';
import CameraScreen from '../screens/CameraScreen';
import { RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AddPostScreen" component={AddPostScreen} />
      <Stack.Screen name="CameraScreen" component={CameraScreen} />
    </Stack.Navigator>
  );
}
