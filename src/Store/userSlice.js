import { createSlice } from "@reduxjs/toolkit";

const initialState={
    userId:1,
    userName:"hemanth",
    emailId:"hemanth@gmail.com",
    isLoggedIn:false
}

const userSlice =createSlice({
    name:"user",
    initialState,
    reducers:{
        addUser:(state,action)=>{
            state.userId=action.payload.userId;
            state.emailId=action.payload.emailId;
            state.isLoggedIn=action.payload.isLoggedIn;
            state.userName=action.payload.userName;
        }    }
})

export const {addUser} = userSlice.actions

export default userSlice.reducer