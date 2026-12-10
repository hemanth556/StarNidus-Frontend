import {configureStore} from "@reduxjs/toolkit"
import userReducer from "./userSlice"
import connectionRequests from "./connectionRequestSlice"

const store = configureStore({
    reducer:{
       user: userReducer,
       connectionRequests,
    }
    
})

export default store
