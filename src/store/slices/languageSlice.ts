import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type LanguageCode = 'en' | 'ar';

interface LanguageState {
  code: LanguageCode;
  isRTL: boolean;
}

const initialState: LanguageState = {
  code: 'en',
  isRTL: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<LanguageCode>) {
      state.code = action.payload;
      state.isRTL = action.payload === 'ar';
    },
    toggleLanguage(state) {
      const next: LanguageCode = state.code === 'en' ? 'ar' : 'en';
      state.code = next;
      state.isRTL = next === 'ar';
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
