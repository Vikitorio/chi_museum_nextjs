"use client";
import { createSlice } from "@reduxjs/toolkit";

interface AuthorizationState {
  authorizated: boolean;
  userId: number | null;
}

const initialState: AuthorizationState = {
  authorizated: false,
  userId: null,
};

export const authorizationSlice = createSlice({
  name: "authorization",
  initialState,
  reducers: {
    setAuthorization: (state) => {
      state.authorizated = true;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    logOut: (state) => {
      state.userId = null;
      state.authorizated = false;
    },
  },
});
export const { setAuthorization, setUserId, logOut } =
  authorizationSlice.actions;

export default authorizationSlice.reducer;
