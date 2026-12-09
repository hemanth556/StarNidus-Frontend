import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
import HeroSection from '../Components/Common/HeroSection'
import RippleLoader from '../Components/Common/Loader/Loader'
import { useSelector } from 'react-redux'
import Home from '../Pages/Home'
import Testing from '../Pages/Testing'
import MyProfile from '../Components/Profile/MyProfile'
import MyRequests from '../Components/Connections/MyRequests'
import MyConnections from '../Components/Connections/MyConnections'
import EditProfile from '../Components/Profile/EditProfile'
import Settings from '../Pages/Settings'
import UserCards from '../Components/Common/Usercard/FeedCards'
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
                <Route path='home' element={<Home/>}/>
                <Route path='profile' element={<MyProfile/>}/>
                <Route path='edit-profile' element={<EditProfile/>}/>
                <Route path='settings' element={<Settings/>}/>
                <Route path='connections' element={<MyConnections/>}/>
                <Route path='requests' element={<MyRequests/>}/>
                <Route path='testing' element={<Testing/>}/>
                

            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter