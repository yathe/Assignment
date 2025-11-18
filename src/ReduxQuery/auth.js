import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      async queryFn({ email, password,role }) {
        try {
          // Fetch JSON from public folder
          const res = await fetch('/User.json');
          const users = await res.json();

          const user = users.find(
            (u) => u.email === email && u.password === password && u.role===role
          );

          if (!user) {
            return {
              error: { status: 401, message: "Invalid email or password" }
            };
          }
          const token = "token-" + Math.random().toString(36).substring(2);

          return { data: { message: "Login successful", user,token } };
        } catch (err) {
          return { error: { status: 500, message: err.message } };
        }
      },
    }),
  }),
});

export const { useLoginUserMutation } = authApi;
