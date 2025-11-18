import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {},
  },

  reducers: {
    setCartItems: (state, action) => {
      state.items = action.payload;
    },

    addToCart: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id] += 1;
      else state.items[id] = 1;
    },

    updateCartQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (quantity === 0) delete state.items[id];
      else state.items[id] = quantity;
    },
  },
});

export const { setCartItems, addToCart, updateCartQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;
