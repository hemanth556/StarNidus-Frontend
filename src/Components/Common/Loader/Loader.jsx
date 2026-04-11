import React from "react";
import "./Loader.css"

const Loader = ({ type = "page", text = "Loading..." }) => {
  
  // 🔹 1. FULL PAGE LOADER
  if (type === "page") {
    return (
     <div className="absolute inset-0 flex items-center justify-center bg-base-100">
  <div className="flex flex-col items-center gap-6">
    
    <h1 className="text-3xl font-bold tracking-widest text-white relative">
      DevTinder
      <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 animate-pulse"></span>
    </h1>

    <div className="flex space-x-2">
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
    </div>

  </div>
</div>
    );
  }

  // 🔹 2. SKELETON LOADER (for feed/cards)
  if (type === "skeleton") {
    return (
      <div className="p-4 space-y-4 animate-pulse">
        
        <div className="h-40 bg-gray-700 rounded-xl"></div>
        
        <div className="space-y-2">
          <div className="h-4 bg-gray-700 rounded w-3/4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        </div>

      </div>
    );
  }

  // 🔹 3. BUTTON LOADER
  if (type === "button") {
    return (
      <span className="flex items-center gap-2">
        <span className="loading loading-spinner loading-sm"></span>
        {text}
      </span>
    );
  }

  return null;
};

export default Loader;