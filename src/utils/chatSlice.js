import { createSlice } from "@reduxjs/toolkit";
import {Live_chat_Offset} from "./constants"
const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      // This logic pushes a new message into the array
      // To prevent memory leaks in a live chat, you'd typically 
      // use .splice() here to limit the array size (e.g., state.messages.splice(10, 1))
      state.messages.splice(Live_chat_Offset, 1);
      state.messages.unshift(action.payload);
    },
  },
});

export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;