import { configureStore } from "@reduxjs/toolkit";

import { authApi } from "./ReduxQuery/auth";
import { productApi } from "./ReduxQuery/API/Productapi"; // correct
import { cartApi } from "./ReduxQuery/API/Cartapi";       // correct

import cartReducer from "./ReduxQuery/Slices/CartSlices";
import userReducer from "./ReduxQuery/Slices/UserSlices";
import { orderApi } from "./ReduxQuery/API/Orderapi";
import { feedbackApi } from "./ReduxQuery/API/Feedbackapi";
import { analyticsApi } from "./ReduxQuery/API/Analyticsapi";

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,

    [productApi.reducerPath]: productApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [feedbackApi.reducerPath]: feedbackApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
  },

  middleware: (gDM) =>
    gDM().concat(
      productApi.middleware,
      cartApi.middleware,
      authApi.middleware,
      orderApi.middleware,
      feedbackApi.middleware,
      analyticsApi.middleware
    ),
});
