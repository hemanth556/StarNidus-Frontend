import { createSlice } from "@reduxjs/toolkit";
import { removeUser } from "./userSlice";

const connectionRequestSlice = createSlice({
  name: "connectionRequests",
  initialState: {},
  reducers: {
    recordConnectionStatus(state, { payload: { viewerId, personId, status } }) {
      state[viewerId] ??= {};
      state[viewerId][personId] = status;
    },
  },
  extraReducers: (builder) => builder.addCase(removeUser, () => ({})),
});

export const { recordConnectionStatus } = connectionRequestSlice.actions;
export default connectionRequestSlice.reducer;
