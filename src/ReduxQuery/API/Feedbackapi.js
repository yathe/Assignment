import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const feedbackApi = createApi({
  reducerPath: "feedbackApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getFeedback: builder.query({
      query: () => "/feedback1",
    }),
  }),
});

export const { useGetFeedbackQuery } = feedbackApi;
