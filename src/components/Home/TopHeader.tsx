import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function TopHeader() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={{
          uri: 'https://img.icons8.com/m_outlined/512/FFFFFF/instagram-new--v2.png',
        }}
      />
      <View style={styles.iconRow}>
        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() => navigation.navigate('Likes')}
        >
          <Icon name="heart-o" size={24} color="white" />
          <Text style={styles.text}>like</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() => navigation.navigate('Messages')}
        >
          <Icon name="comment-o" size={24} color="white" />
          <Text style={styles.text}>messages</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    width: '100%',
  },
  logo: {
    height: 50,
    width: 50,
    marginLeft: 10,
    resizeMode: 'contain',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  text: {
    color: 'white',
    fontSize: 12,
    marginTop: 2,
  },
});
