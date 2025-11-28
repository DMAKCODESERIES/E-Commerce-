import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    cart: {},
    cartTotalAmount: 0,
    totalCartItem: 0,
  },
  reducers: {
    setProducts: (state, action) => {
      state.list = action.payload;
    },
    addProductToList: (state, action) => {
      state.list.push(action.payload);
    },
    addToCart: (state, action) => {
      const id = Number(action.payload);
      if (!state.cart[id]) state.cart[id] = 0;
      state.cart[id] += 1;

      const product = state.list.find((p) => p.id === id);

      state.cartTotalAmount += product ? Number(product.new_price) : 0;
      state.totalCartItem += 1;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const product = state.list.find((p) => p.id === id);
      if (!product || !state.cart[id]) return;

      // decrease quantity
      state.cart[id] -= 1;

      state.totalCartItem = Math.max(state.totalCartItem - 1, 0);
      state.cartTotalAmount = Math.max(
        state.cartTotalAmount - product.new_price,
        0
      );

      // remove product from cart if quantity is 0
      if (state.cart[id] <= 0) {
        delete state.cart[id];
        state.totalCartItem = 0;
      }
    },
  },
});

export const { addToCart, removeFromCart, setProducts, addProductToList } =
  productsSlice.actions;
export default productsSlice.reducer;
