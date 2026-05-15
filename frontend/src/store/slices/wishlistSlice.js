import { createSlice } from "@reduxjs/toolkit";

const load = () => {
  try { return JSON.parse(localStorage.getItem("verdant_wishlist") || "[]"); }
  catch { return []; }
};
const persist = (ids) => localStorage.setItem("verdant_wishlist", JSON.stringify(ids));

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { ids: load() },
  reducers: {
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((x) => x !== id);
      } else {
        state.ids.push(id);
      }
      persist(state.ids);
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
