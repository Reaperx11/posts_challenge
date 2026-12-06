
import { configureStore } from "@reduxjs/toolkit";
import { postsApi } from "./api/posts/postsApi";
import postsSlice from "./slices/posts/postsSlice";

export const store = configureStore({
  reducer: {
    posts: postsSlice,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});