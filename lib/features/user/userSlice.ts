
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


export interface UserState {
  isLoggedIn: boolean;
  name: string | null;
  token: string | null;
  loading: boolean;
}

const initialState: UserState = {
  isLoggedIn: false,
  name: null,
  token: null,
  loading: false,
};

const userSlice = createSlice({
  name: 'user', 
  initialState,
  reducers: {
    
    userLoggedIn: (state, action: PayloadAction<{ name: string, token: string }>) => {
      state.isLoggedIn = true;
      state.name = action.payload.name;
      state.token = action.payload.token;
      state.loading = false;
    },
    userLoggedOut: (state) => {
      
      state.isLoggedIn = false;
      state.name = null;
      state.token = null;
    },
  },
});

export const { userLoggedIn, userLoggedOut } = userSlice.actions;
export default userSlice.reducer;