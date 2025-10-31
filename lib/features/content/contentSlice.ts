
import { createSlice } from '@reduxjs/toolkit';

export interface ContentState {
  companyName: string;
  phone: string;
  socialLinks: { platform: string, url: string }[];
  loading: boolean;
}

const initialState: ContentState = {
  companyName: 'UNELMA Corp',
  phone: 'N/A',
  socialLinks: [],
  loading: false,
};

const contentSlice = createSlice({
  name: 'content', // Used as the key in the store (e.g., state.content)
  initialState,
  reducers: {
    // We'll add reducers to populate this data from Strapi later
  },
});

export default contentSlice.reducer;