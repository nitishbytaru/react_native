import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../App/store';
import { toggleLike, toggleSave } from '../../../App/slices/postsSlice';

type InteractionsProps = {
  postId: string;
};

export default function Interactions({ postId }: InteractionsProps) {
  const dispatch = useDispatch();
  const post = useSelector((state: RootState) =>
    state.posts.posts.find(p => p.id === postId),
  );

  if (!post) return null;

  const handleToggleLike = () => {
    dispatch(toggleLike(postId));
  };

  const handleToggleSave = () => {
    dispatch(toggleSave(postId));
  };

  return (
    <View style={styles.interactions}>
      <View style={styles.leftInteractions}>
        <TouchableOpacity onPress={handleToggleLike}>
          {post.liked ? (
            <Icon
              name="heart"
              size={24}
              color="#f00"
              style={styles.iconMargin}
            />
          ) : (
            <Icon
              name="heart-o"
              size={24}
              color="#fff"
              style={styles.iconMargin}
            />
          )}
        </TouchableOpacity>

        <Icon
          name="comment-o"
          size={24}
          color="#fff"
          style={styles.iconMargin}
        />
        <Icon name="share" size={24} color="#fff" />
      </View>
      <View>
        <TouchableOpacity onPress={handleToggleSave}>
          {post.saved ? (
            <Icon name="bookmark" size={24} color="#fff" />
          ) : (
            <Icon name="bookmark-o" size={24} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  interactions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  leftInteractions: {
    flexDirection: 'row',
  },
  iconMargin: {
    marginRight: 20,
  },
});
