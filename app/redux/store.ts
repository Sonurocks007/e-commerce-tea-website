import { configureStore } from '@reduxjs/toolkit';
import authReducer from "./slices/authSlice"
import productsReducer from "./slices/productSlice"
import collectionsReducer from "./slices/collectionSlice"
export const store = configureStore({
  reducer: {
     auth: authReducer,
     products: productsReducer,
     collections:collectionsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
