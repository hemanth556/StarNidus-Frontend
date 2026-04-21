import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
import HeroSection from '../Components/Common/HeroSection'
import RippleLoader from '../Components/Common/Loader/Loader'
import Profile from '../Pages/profile'
import { useSelector } from 'react-redux'
import Testing from '../Pages/testing'
import MyProfile from '../Components/Profile/MyProfile'
import MyRequests from '../Components/Connections/MyRequests'
import MyConnections from '../Components/Connections/MyConnections'
import EditProfile from '../Components/Profile/EditProfile'
function AppRouter() {
    const user = useSelector((state)=>state.user)
    const isLoggedIn=user!=null
    return (
        <Routes>
            <Route path='/' element={
                isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/welcome" />
            } />
            {/* public Routes */}
            <Route path='/login' element={
                isLoggedIn ? <Navigate to="/home" /> : <Login/>
            } />
            <Route path='/signup' element={<SignUp/>}/>
            <Route path="/welcome" element={<HeroSection/>} />  


            {/* protectedRoutes */}
            <Route
                path='/'
                element={
                    isLoggedIn ? <MainPage /> : <Navigate to="/welcome" />
                }
            >
                <Route path='home' element={<EditProfile/>}/>
                <Route path='profile' element={<MyProfile/>}/>

            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter