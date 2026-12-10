import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
import HeroSection from '../Components/Common/HeroSection'
import { useSelector } from 'react-redux'
import Home from '../Pages/Home'
import Testing from '../Pages/Testing'
import MyProfile from '../Components/Profile/MyProfile'
import MyRequests from '../Components/Connections/MyRequests'
import MyConnections from '../Components/Connections/MyConnections'
import EditProfile from '../Components/Profile/EditProfile'
import Settings from '../Pages/Settings'
import UserCards from '../Components/Common/Usercard/FeedCards'
import { protectedBlogRoutes, publicBlogRoutes } from './BlogRoutes'
import { protectedCollaborationRoutes, publicCollaborationRoutes } from './CollaborationRoutes'
import { protectedJobRoutes, publicJobRoutes } from './JobRoutes'
import { protectedProjectRoutes, publicProjectRoutes } from './ProjectRoutes'
import { getJobApplicationIntent } from './jobApplicationIntent'
import { getProfileLoginState, getProfileOrigin } from './profileOrigin'

function LoginRoute({ isLoggedIn }) {
    const { state } = useLocation()
    const jobApplication = getJobApplicationIntent(state?.jobApplication)
    const profileLogin = getProfileLoginState(state)

    if (!isLoggedIn) return <Login jobApplication={jobApplication} profileLogin={profileLogin} />
    if (!jobApplication) {
        return <Navigate to={profileLogin?.profileAfterLogin ?? "/home"} replace state={getProfileOrigin(profileLogin?.profileOrigin)?.state} />
    }

    return (
        <Navigate
            to={`/jobs/${jobApplication.jobId}/apply`}
            replace
            state={{ jobsSearch: jobApplication.jobsSearch }}
        />
    )
}

function AppRouter() {
    const user = useSelector((state)=>state.user)
    const isLoggedIn=user!=null
    return (
        <Routes>
            <Route path='/' element={
                isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/welcome" />
            } />
            {/* public Routes */}
            <Route path='/login' element={<LoginRoute isLoggedIn={isLoggedIn} />} />
            <Route path='/signup' element={<SignUp/>}/>
            <Route path="/welcome" element={<HeroSection/>} />
            {publicJobRoutes}
            {publicBlogRoutes}
            {publicProjectRoutes}
            {publicCollaborationRoutes}


            {/* protectedRoutes */}
            <Route
                path='/'
                element={
                    isLoggedIn ? <MainPage /> : <Navigate to="/welcome" />
                }
            >
                <Route path='home' element={<Home/>}/>
                <Route path='profile' element={<MyProfile/>}/>
                <Route path='profile/:userId' element={<MyProfile/>}/>
                <Route path='edit-profile' element={<EditProfile/>}/>
                <Route path='settings' element={<Settings/>}/>
                <Route path='connections' element={<MyConnections/>}/>
                <Route path='requests' element={<MyRequests/>}/>
                {protectedJobRoutes}
                {protectedBlogRoutes}
                {protectedProjectRoutes}
                {protectedCollaborationRoutes}
                <Route path='testing' element={<Testing/>}/>
            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter
