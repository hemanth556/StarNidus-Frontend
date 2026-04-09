import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
function AppRouter() {
    const [isLoggedIn, setIsLoggedIn] = useState(true)
    return (
        <Routes>
            <Route path='/' element={
                isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />
            } />
            {/* public Routes */}
            <Route path='/login' element={<Login/>} />
            <Route path='/signup' element={<SignUp/>}/>

            {/* protectedRoutes */}
            <Route
                path='/'
                element={
                    isLoggedIn ? <MainPage /> : <Navigate to="/login" />
                }
            >
                <Route path='home' element={<div>Home</div>} />

            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter