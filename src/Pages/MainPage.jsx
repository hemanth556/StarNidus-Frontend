import React from 'react'
import NavBar from '../Components/Common/NavBar'
import { Outlet } from 'react-router-dom'
import Loader from '../Components/Common/Loader/Loader';

function MainPage() {

  const loading = false; // replace with your actual state

  return (
   <div className="min-h-screen bg-base-100">

  <NavBar />

  {/* FIXED CONTENT HEIGHT */}
  <div className="relative h-[calc(100vh-64px)] overflow-hidden">

    {loading && <Loader />}

    <div className="h-full overflow-y-auto">
      <Outlet />
    </div>

  </div>

</div>
  )
}

export default MainPage