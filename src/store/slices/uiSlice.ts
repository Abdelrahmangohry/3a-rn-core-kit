import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  variant: ToastVariant;
}

interface UiState {
  toast: ToastMessage | null;
  globalLoading: boolean;
}

const initialState: UiState = {
  toast: null,
  globalLoading: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showToast(
      state,
      action: PayloadAction<{
        title: string;
        message?: string;
        variant?: ToastVariant;
      }>,
    ) {
      state.toast = {
        id: String(Date.now()),
        title: action.payload.title,
        message: action.payload.message,
        variant: action.payload.variant ?? 'info',
      };
    },
    hideToast(state) {
      state.toast = null;
    },
    setGlobalLoading(state, action: PayloadAction<boolean>) {
      state.globalLoading = action.payload;
    },
  },
});

export const { showToast, hideToast, setGlobalLoading } = uiSlice.actions;
export default uiSlice.reducer;
