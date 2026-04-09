import React from 'react'
import NavBar from '../Components/Common/NavBar'
import { Outlet } from 'react-router-dom'

function MainPage() {
  return (
    <div>
        <NavBar/>
        <Outlet/>
    </div>
  )
}

export default MainPage