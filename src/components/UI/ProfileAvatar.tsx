import { StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { markViewed } from '../../App/slices/storiesSlice';
import { useDispatch } from 'react-redux';

type ProfileAvatarProp = {
  id: number;
  profileUrl: string;
  isStory: boolean;
  isViewed: boolean;
  size: string;
  onPress?: () => void;
};

export default function ProfileAvatar({
  id,
  profileUrl,
  isStory,
  isViewed,
  size,
  onPress,
}: ProfileAvatarProp) {
  const dispatch = useDispatch();

  const avatarSize = size === 'small' ? 40 : 100;
  const imageSize = avatarSize - 5;
  const borderColor = isStory && !isViewed ? 'red' : 'transparent';

  const handlePress = () => {
    if (isStory && !isViewed) {
      dispatch(markViewed(id));
    }
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.avatarContainer,
        {
          height: avatarSize,
          width: avatarSize,
          borderRadius: avatarSize / 2,
          backgroundColor: borderColor,
        },
      ]}
      activeOpacity={0.7}
    >
      <Image
        style={{
          height: imageSize,
          width: imageSize,
          borderRadius: imageSize / 2,
        }}
        source={{ uri: profileUrl }}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
  },
});
