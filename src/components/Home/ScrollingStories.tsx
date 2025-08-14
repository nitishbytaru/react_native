import { StyleSheet, View, FlatList, ActivityIndicator } from 'react-native';
import React, { useCallback, useEffect } from 'react';
import ProfileAvatar from '../UI/ProfileAvatar';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../App/store';
import axios from 'axios';
import {
  setStories,
  setLoading,
  setError,
  resetStories,
} from '../../App/slices/storiesSlice';

export default function Scrolling() {
  const dispatch = useDispatch<AppDispatch>();

  const { stories, loading, page, hasMore } = useSelector(
    (state: RootState) => state.stories,
  );

  const sortedStories = stories?.length
    ? [...stories].sort((a, b) => {
        if (a.isViewed === b.isViewed) return 0;
        return a.isViewed ? 1 : -1;
      })
    : [];

  const fetchStories = useCallback(async () => {
    if (loading || !hasMore) return;

    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const res = await axios.get(`http://192.168.0.203:3000/api/stories`, {
        params: { page, limit: 4 },
      });

      const data = res?.data;

      dispatch(setStories(data));
    } catch (err: any) {
      dispatch(setError(err.message || 'Something went wrong'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, page, loading, hasMore]);

  useEffect(() => {
    if (!stories.length) {
      dispatch(resetStories());
      fetchStories();
    }
  }, [dispatch, stories.length, fetchStories]);

  const loadMore = useCallback(() => {
    fetchStories();
  }, [fetchStories]);

  if (loading && !stories.length) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={sortedStories}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ProfileAvatar
            id={item.id}
            profileUrl={item.uri}
            isStory={item.isStory}
            isViewed={item.isViewed}
            size={item.size}
          />
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          loading ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator size="small" color="#fff" />
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
