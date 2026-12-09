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
import CreateJob from "../Pages/Jobs/CreateJob";
import EmployerJobs from "../Pages/Jobs/EmployerJobs";
import EmployerApplications from "../Pages/Jobs/EmployerApplications";
import CompanyVerification from "../Pages/Jobs/CompanyVerification";
import AdminCompanyReviews from "../Pages/Jobs/AdminCompanyReviews";
import MyProfile from '../Components/Profile/MyProfile'
import MyRequests from '../Components/Connections/MyRequests'
import MyConnections from '../Components/Connections/MyConnections'
import EditProfile from '../Components/Profile/EditProfile'
import Settings from '../Pages/Settings'
import UserCards from '../Components/Common/Usercard/FeedCards'
import Jobs from '../Pages/Jobs/Jobs'
import JobDetails from '../Pages/Jobs/JobDetails'
import JobApplication from '../Pages/Jobs/JobApplication'
import MyApplications from '../Pages/Jobs/MyApplications'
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
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:jobId" element={<JobDetails />} />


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
                <Route path='jobs/:jobId/apply' element={<JobApplication/>}/>
                <Route path="applications" element={<MyApplications />} />
                <Route path="employer/jobs" element={<EmployerJobs />} />
                <Route path="employer/verification" element={<CompanyVerification />} />
                <Route path="admin/companies" element={<AdminCompanyReviews />} />
                <Route path="employer/jobs/new" element={<CreateJob />} />
                <Route path="employer/companies/:companyId/jobs/:jobId/applications" element={<EmployerApplications />} />
                <Route path='testing' element={<Testing/>}/>
                

            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter
