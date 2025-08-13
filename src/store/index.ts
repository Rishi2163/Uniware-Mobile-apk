import { configureStore } from '@reduxjs/toolkit';
import barcodeReducer from './barcodeSlice';

export const store = configureStore({
  reducer: {
    barcode: barcodeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
