import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UIState = {
  popupId: number | null;
};

const initialState: UIState = {
  popupId: null
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openPopup(state: UIState, action: PayloadAction<number>) {
      state.popupId = action.payload;
    },
    closePopup(state: UIState) {
      state.popupId = null;
    }
  }
});

export const { openPopup, closePopup } = uiSlice.actions;
export default uiSlice.reducer;
