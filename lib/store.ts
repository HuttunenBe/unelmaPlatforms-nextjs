import { configureStore } from '@reduxjs/toolkit';
import userReducer from './features/user/userSlice'; 
import contentReducer from './features/content/contentSlice';
import cartReducer from "./features/cart/cartSlice"

export const makeStore = () => {
  return configureStore({
    reducer: {
      user: userReducer, 
      content: contentReducer,
      cart: cartReducer
    },
  });
};


export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore['getState']>;

export type AppDispatch = AppStore['dispatch'];