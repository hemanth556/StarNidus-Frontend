import { createSlice } from "@reduxjs/toolkit";



const userSlice =createSlice({
    name:"user",
    initialState:null,
    reducers:{
        addUser:(state,action)=>{
          return action.payload
        },

        dismissCelebration: (state, action) => {
          if (state?.celebration?.id === action.payload) {
            state.celebration = null
          }
        },

        removeUser:(state,action)=>{
            return null;
        }
    
       }
})

export const {addUser,dismissCelebration,removeUser} = userSlice.actions

export default userSlice.reducer
