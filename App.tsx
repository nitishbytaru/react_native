import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

import { Provider } from 'react-redux';
import { store } from './src/App/store';

import HomeStack from './src/navigation/HomeStack';
import CameraStack from './src/navigation/CameraStack';
import SearchScreen from './src/screens/SearchScreen';
import ReelsScreen from './src/screens/ReelsScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <SafeAreaView style={styles.safeArea}>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: '#000' },
              tabBarActiveTintColor: 'white',
              tabBarInactiveTintColor: 'gray',
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeStack}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Icon name="home" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Search"
              component={SearchScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Icon name="search" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="AddPost"
              component={CameraStack}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Icon name="plus-square" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Reels"
              component={ReelsScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Icon name="film" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Icon name="user" color={color} size={size} />
                ),
              }}
            />
          </Tab.Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
});
