import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    prepareHeaders: async (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    updateCart: builder.mutation({
      query: (cartData) => ({
        url: "/cart/update",
        method: "POST",
        body: { cartData },
      }),
    }),
  }),
});

export const { useUpdateCartMutation } = cartApi;
