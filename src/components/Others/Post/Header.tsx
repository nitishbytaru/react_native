import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import ProfileAvatar from '../../UI/ProfileAvatar';

type HeaderProps = {
  avatarUri: string;
  username: string;
};

export default function Header({ avatarUri, username }: HeaderProps) {
  return (
    <View style={styles.userDetails}>
      <ProfileAvatar
        id={-1}
        profileUrl={avatarUri}
        isStory={false}
        isViewed={true}
        size={'small'}
      />
      <Text style={styles.username}>{username}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  userDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  username: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
