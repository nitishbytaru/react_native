import { StyleSheet, View } from 'react-native';
import React from 'react';
import Header from './Post/Header';
import PostContent from './Post/PostContent';
import Interactions from './Post/Interactions';
import Description from './Post/Description';
import { PostProps } from '../../types';

export default function Post({
  id,
  avatarUri,
  contentUri,
  username,
  likes,
  caption,
  contentType,
  isVisible,
  setPdfScrolling,
}: PostProps) {
  return (
    <View style={styles.container}>
      <Header avatarUri={avatarUri} username={username} />

      {/* this is normal post */}
      <PostContent
        contentUri={contentUri}
        contentType={contentType}
        isVisible={isVisible}
        onPdfScroll={setPdfScrolling}
      />

      {/* this is post interactions */}
      <Interactions postId={id} />

      {/* this is post description */}
      <Description likes={likes} caption={caption} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginHorizontal: 10,
  },
});
