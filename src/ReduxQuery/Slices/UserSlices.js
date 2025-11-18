import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    token: null,
    
  },
  reducers: {
    setUserToken: (state, action) => {
      state.token = action.payload;
    },
    setUserData: (state, action) => {
      state.data = action.payload;
     
    },
     logout: (state) => {
      state.token = null;
      state.data = null;
    },
  },
});

export const { setUserToken, setUserData,logout } = userSlice.actions;
export default userSlice.reducer;
