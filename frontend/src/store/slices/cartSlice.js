import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try {
    const c = localStorage.getItem("verdant_cart");
    return c ? JSON.parse(c) : [];
  } catch { return []; }
};

const persist = (items) => localStorage.setItem("verdant_cart", JSON.stringify(items));

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: loadCart() },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((i) => i.product_id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          product_id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
      persist(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.product_id !== action.payload);
      persist(state.items);
    },
    updateQuantity: (state, action) => {
      const { product_id, quantity } = action.payload;
      const item = state.items.find((i) => i.product_id === product_id);
      if (item) {
        item.quantity = Math.max(1, quantity);
        persist(state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      persist(state.items);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
