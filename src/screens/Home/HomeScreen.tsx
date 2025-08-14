import React, { useEffect, useCallback, useRef, useState } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../App/store';
import axios from 'axios';
import {
  setPosts,
  setLoading,
  setError,
  resetPosts,
} from '../../App/slices/postsSlice';

import TopHeader from '../../components/Home/TopHeader';
import ScrollingStories from '../../components/Home/ScrollingStories';
import Post from '../../components/Others/Post';

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const hasFetchedOnce = useRef(false);

  const [visiblePostIds, setVisiblePostIds] = useState<string[]>([]);
  const [pdfScrolling, setPdfScrolling] = useState<boolean>(false);

  const { posts, loading, page, hasMore } = useSelector(
    (state: RootState) => state.posts,
  );

  const fetchPaginatedPosts = useCallback(async () => {
    if (loading || !hasMore) return;

    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const res = await axios.get(`http://192.168.0.203:3000/api/posts`, {
        params: {
          page,
          limit: 3,
        },
      });
      const data = res.data;

      dispatch(setPosts(data));
    } catch (err: any) {
      dispatch(setError(err.message || 'Something went wrong'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, page, loading, hasMore]);

  useEffect(() => {
    if (!hasFetchedOnce.current) {
      hasFetchedOnce.current = true;
      dispatch(resetPosts());
      fetchPaginatedPosts();
    }
  }, [fetchPaginatedPosts, dispatch]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ item: { id: string } }> }) => {
      const ids = viewableItems.map(v => v.item.id);
      setVisiblePostIds(ids);
    },
  ).current;

  const renderItem = ({ item }: { item: (typeof posts)[0] }) => (
    <Post
      id={item.id}
      avatarUri={item.avatarUri}
      contentUri={item.contentUri}
      username={item.username}
      likes={item.likes}
      caption={item.caption}
      liked={item.liked}
      saved={item.saved}
      contentType={item.contentType}
      isVisible={visiblePostIds.includes(item.id)}
      setPdfScrolling={setPdfScrolling}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={posts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        onEndReached={fetchPaginatedPosts}
        onEndReachedThreshold={0.5}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        scrollEnabled={!pdfScrolling}
        ListHeaderComponent={
          <>
            <TopHeader />
            <ScrollingStories />
          </>
        }
        ListFooterComponent={
          loading ? (
            <ActivityIndicator color="#fff" style={styles.loader} />
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loader: {
    marginVertical: 16,
  },
});
