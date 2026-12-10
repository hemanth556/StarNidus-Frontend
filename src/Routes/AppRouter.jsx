import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import MainPage from '../Pages/MainPage'
import Login from '../Components/AuthComponents/Login'
import SignUp from '../Components/AuthComponents/SignUp'
import PageNotFound from '../Components/Common/PageNotFound'
import HeroSection from '../Components/Common/HeroSection'
import { useSelector } from 'react-redux'
import Home from '../Pages/Home'
import Testing from '../Pages/Testing'
import MyProfile from '../Components/Profile/MyProfile'
import MyConnections from '../Components/Connections/MyConnections'
import EditProfile from '../Components/Profile/EditProfile'
import Settings from '../Pages/Settings'
import { protectedBlogRoutes, publicBlogRoutes } from './BlogRoutes'
import { protectedCollaborationRoutes, publicCollaborationRoutes } from './CollaborationRoutes'
import { jobRoutes } from './JobRoutes'
import { protectedProjectRoutes, publicProjectRoutes } from './ProjectRoutes'
import { getJobApplicationIntent } from './jobApplicationIntent'
import { getProfileLoginState, getProfileOrigin } from './profileOrigin'
import RequireUser from './RequireUser'
import { requestRoutes } from './RequestRoutes'
import Loader from '../Components/Common/Loader/Loader'

const Chat = lazy(() => import('../Pages/Chat'))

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
            <Route element={<MainPage />}>
                {jobRoutes}
                {publicBlogRoutes}
                {publicProjectRoutes}
                {publicCollaborationRoutes}
                <Route element={<RequireUser />}>
                    <Route path='home' element={<Home/>}/>
                    <Route path='profile' element={<MyProfile/>}/>
                    <Route path='profile/:userId' element={<MyProfile/>}/>
                    <Route path='edit-profile' element={<EditProfile/>}/>
                    <Route path='settings' element={<Settings/>}/>
                    <Route path='connections' element={<MyConnections/>}/>
                    <Route path='messages/:conversationId?' element={<Suspense fallback={<Loader />}><Chat /></Suspense>}/>
                    {requestRoutes}
                    {protectedBlogRoutes}
                    {protectedProjectRoutes}
                    {protectedCollaborationRoutes}
                    <Route path='testing' element={<Testing/>}/>
                </Route>
            </Route>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
    )
}

export default AppRouter
