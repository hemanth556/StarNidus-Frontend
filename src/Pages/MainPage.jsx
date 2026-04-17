
import React from "react";
import NavBar from "../Components/Common/NavBar";
import { Outlet } from "react-router-dom";
import Loader from "../Components/Common/Loader/Loader";
import { useLoader } from "../ContextApi/LoaderProvider";

function MainPage() {
  // ✅ get real loading state
  const { loading } = useLoader();

  return (
    <div className="min-h-screen bg-base-100">
      <NavBar />

      {/* CONTENT AREA */}
      <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
        
       
        {loading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <Loader />
          </div>
        )}

      
        <div className="h-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainPage;

