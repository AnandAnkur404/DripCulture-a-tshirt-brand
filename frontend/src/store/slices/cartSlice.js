import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try { return JSON.parse(localStorage.getItem("drip_cart") || "[]"); }
  catch { return []; }
};
const persist = (items) => localStorage.setItem("drip_cart", JSON.stringify(items));

// Items are keyed by product_id + size + color (each variant is its own line)
const makeKey = (item) => `${item.product_id}__${item.size}__${item.color}`;

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: loadCart() },
  reducers: {
    addToCart: (state, action) => {
      const { product, size, color, image } = action.payload;
      const newItem = {
        product_id: product.id,
        name: product.name,
        price: product.price,
        size,
        color,
        image: image || product.image,
        quantity: 1,
      };
      const key = makeKey(newItem);
      const existing = state.items.find((i) => makeKey(i) === key);
      if (existing) existing.quantity += 1;
      else state.items.push(newItem);
      persist(state.items);
    },
    removeFromCart: (state, action) => {
      // payload is key string
      state.items = state.items.filter((i) => makeKey(i) !== action.payload);
      persist(state.items);
    },
    updateQuantity: (state, action) => {
      const { key, quantity } = action.payload;
      const item = state.items.find((i) => makeKey(i) === key);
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
export const cartItemKey = makeKey;
export default cartSlice.reducer;
