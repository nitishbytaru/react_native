import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './slices/postsSlice';
import storiesReducer from './slices/storiesSlice';
import cameraReducer from './slices/cameraSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    stories: storiesReducer,
    camera: cameraReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
