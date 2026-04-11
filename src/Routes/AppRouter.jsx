import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
import HeroSection from '../Components/Common/HeroSection'
import RippleLoader from '../Components/Common/Loader/Loader'
import Profile from '../Pages/profile'

function AppRouter() {
    const [isLoggedIn, setIsLoggedIn] = useState(true)
    return (
        <Routes>
            <Route path='/' element={
                isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/welcome" />
            } />
            {/* public Routes */}
            <Route path='/login' element={<Login/>} />
            <Route path='/signup' element={<SignUp/>}/>
            <Route path="/welcome" element={<HeroSection/>} />  


            {/* protectedRoutes */}
            <Route
                path='/'
                element={
                    isLoggedIn ? <MainPage /> : <Navigate to="/welcome" />
                }
            >
                <Route path='home' element={<RippleLoader/>}/>
                <Route path='profile' element={<Profile/>}/>

            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter