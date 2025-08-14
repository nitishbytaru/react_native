export type RootStackParamList = {
  Home: undefined;
  Search: undefined;
  AddPost: undefined;
  Reels: undefined;
  Profile: undefined;
  Likes: undefined;
  Messages: undefined;
  Settings: undefined;
  Privacy: undefined;
  Notifications: undefined;
  Help: undefined;
  About: undefined;
  AddPostScreen: undefined;
  CameraScreen: undefined;
};

export type PostProps = {
  id: string;
  contentUri: string;
  avatarUri: string;
  username: string;
  caption: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  contentType: 'image' | 'video' | 'pdf';
  // isVisible: boolean;
  setPdfScrolling?: (scrolling: boolean) => void;
};

export type StoryProps = {
  id: number;
  uri: string;
  isViewed: boolean;
  isStory: boolean;
  size: string;
};

type CallbackStoreType = {
  onPhotoTaken?: (photo: any) => void;
};

export const CallbackStore: CallbackStoreType = {};
