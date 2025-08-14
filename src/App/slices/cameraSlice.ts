import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type CapturedPhoto = {
  path: string;
  width?: number;
  height?: number;
  [key: string]: any;
};

type CameraState = {
  photo: CapturedPhoto | null;
};

const initialState: CameraState = {
  photo: null,
};

const cameraSlice = createSlice({
  name: 'camera',
  initialState,
  reducers: {
    setCapturedPhoto(state, action: PayloadAction<CapturedPhoto>) {
      state.photo = action.payload;
    },
    clearCapturedPhoto(state) {
      state.photo = null;
    },
  },
});

export const { setCapturedPhoto, clearCapturedPhoto } = cameraSlice.actions;
export default cameraSlice.reducer;
