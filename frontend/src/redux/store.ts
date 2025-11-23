import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartslice";
import uiReducer from "./slices/uislice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer
  }
});

export default store;
