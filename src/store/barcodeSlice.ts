import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BarcodeState {
  barcodeMode: boolean;
}

const initialState: BarcodeState = {
  barcodeMode: true,  // default mode
};

const barcodeSlice = createSlice({
  name: 'barcode',
  initialState,
  reducers: {
    setBarcodeMode(state, action: PayloadAction<boolean>) {
      state.barcodeMode = action.payload;
    },
  },
});

export const { setBarcodeMode } = barcodeSlice.actions;
export default barcodeSlice.reducer;
