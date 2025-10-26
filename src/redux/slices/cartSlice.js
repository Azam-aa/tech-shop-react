import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  cartCount: 0,
  originalPriceTotal: 0,
  finalPriceTotal: 0,
  discountTotal: 0,
};

const calculateTotals = (state) => {
  let original = 0;
  let final = 0;
  state.cartItems.forEach(item => {
    original += item.originalPrice * item.quantity;
    final += item.finalPrice * item.quantity;
  });
  state.originalPriceTotal = original;
  state.finalPriceTotal = final;
  state.discountTotal = original - final;
  state.cartCount = state.cartItems.reduce((s, i) => s + i.quantity, 0);
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const payload = action.payload;
      const existing = state.cartItems.find(item => item.id === payload.id);
      if (existing) {
        existing.quantity += payload.quantity ?? 1;
      } else {
        state.cartItems.push({
          ...payload,
          quantity: payload.quantity ?? 1,
        });
      }
      calculateTotals(state);
    },
    incrementQuantity(state, action) {
      const id = action.payload;
      const item = state.cartItems.find(i => i.id === id);
      if (item) item.quantity += 1;
      calculateTotals(state);
    },
    decrementQuantity(state, action) {
      const id = action.payload;
      const item = state.cartItems.find(i => i.id === id);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.cartItems = state.cartItems.filter(i => i.id !== id);
        }
      }
      calculateTotals(state);
    },
    deleteItem(state, action) {
      const id = action.payload;
      state.cartItems = state.cartItems.filter(i => i.id !== id);
      calculateTotals(state);
    },
    clearCart(state) {
      state.cartItems = [];
      calculateTotals(state);
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  deleteItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
