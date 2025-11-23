import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
  id: number;
  name: string;
  price: number;
  qty: number;
  subcategoryId?: number;
};

type CartState = {
  items: Record<number, CartItem>;
  addons: Record<number, CartItem>;
};

const initialState: CartState = {items: {},addons: {}};

const increase = (store: Record<number, CartItem>, item: CartItem) => {
  if (!store[item.id]) store[item.id] = { ...item, qty: 1 };
  else store[item.id].qty += 1;
};

const decrease = (store: Record<number, CartItem>, id: number) => {
  if (!store[id]) return;
  if (store[id].qty === 1) delete store[id];
  else store[id].qty -= 1;
};


const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<{ item: CartItem }>) {
      increase(state.items, action.payload.item);
    },

    removeItem(state, action: PayloadAction<{ id: number }>) {
      decrease(state.items, action.payload.id);
    },

    addAddon(state, action: PayloadAction<{ item: CartItem }>) {
      increase(state.addons, action.payload.item);
    },

    removeAddon(state, action: PayloadAction<{ id: number }>) {
      decrease(state.addons, action.payload.id);
    },

    clearCart(state) {
      state.items = {};
      state.addons = {};
    }
  }
});

export const { addItem, removeItem, addAddon, removeAddon, clearCart } =cartSlice.actions;
export default cartSlice.reducer;
