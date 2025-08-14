import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StoryProps } from '../../types';

type StoriesState = {
  stories: StoryProps[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
};

const initialState: StoriesState = {
  stories: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
};

const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    setStories(state, action: PayloadAction<StoryProps[]>) {
      if (action.payload.length === 0) {
        state.hasMore = false;
      } else {
        state.stories = [...state.stories, ...action.payload];
        state.page += 1;
        state.hasMore = true;
      }
    },
    markViewed(state, action: PayloadAction<number>) {
      const story = state.stories?.find(s => s.id === action.payload);
      if (story) {
        story.isViewed = true;
      }
    },
    resetStories(state) {
      state.stories = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setStories, markViewed, resetStories, setLoading, setError } =
  storiesSlice.actions;

export default storiesSlice.reducer;
