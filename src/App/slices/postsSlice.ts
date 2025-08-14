import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PostProps } from '../../types';

type PostsState = {
  posts: PostProps[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
};

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addNewPost(state, action: PayloadAction<PostProps>) {
      state.posts = [action.payload, ...state.posts];
    },
    setPosts(state, action: PayloadAction<PostProps[]>) {
      state.posts = [...state.posts, ...action.payload];
      state.page += 1;
      state.hasMore = action.payload.length > 0;
    },
    resetPosts(state) {
      state.posts = [];
      state.page = 1;
      state.hasMore = true;
    },
    toggleLike(state, action: PayloadAction<string>) {
      const post = state.posts?.find(p => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
      }
    },
    toggleSave(state, action: PayloadAction<string>) {
      const post = state.posts?.find(p => p.id === action.payload);
      if (post) {
        post.saved = !post.saved;
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const {
  setPosts,
  resetPosts,
  toggleLike,
  toggleSave,
  setLoading,
  setError,
  addNewPost,
} = postsSlice.actions;

export default postsSlice.reducer;
