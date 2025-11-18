import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { productsDummyData } from "../../assets/assets"; // your mock data

let products = [...productsDummyData]; // local mutable copy

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: () => {
        return { data: products };
      },
      providesTags: ["Products"],
    }),
    addProduct: builder.mutation({
      queryFn: (newProduct) => {
        const id = Date.now().toString();
        const productWithId = { ...newProduct, _id: id };
        products.push(productWithId);
        return { data: productWithId };
      },
      invalidatesTags: ["Products"],
    }),
  }),
});

export const { useGetProductsQuery, useAddProductMutation } = productApi;
