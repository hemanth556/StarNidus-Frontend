import React from "react";
import "./Loader.css";

const Shimmer = () => (
  <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
);

const Loader = ({ type = "page", text = "Loading..." }) => {
  // 🔹 1. FULL PAGE LOADER
  if (type === "page") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-black ">
        <div className="absolute h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-[200px] w-[200px] rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative flex flex-col items-center gap-6">
          <h1 className="relative text-3xl font-bold tracking-widest text-white">
            <span>Star</span>
            <span className="ml-1 text-indigo-400">Nidus</span>

            <span className="absolute -bottom-2 left-0 h-[2px] w-full animate-pulse bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400" />
          </h1>

          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.6)]" />
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-400 delay-150 shadow-[0_0_10px_rgba(168,85,247,0.6)]" />
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-sky-400 delay-300 shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
          </div>
        </div>
      </div>
    );
  }

  if(type==="loadMore"){
    return(
       <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.6)]" />
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-400 delay-150 shadow-[0_0_10px_rgba(168,85,247,0.6)]" />
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-sky-400 delay-300 shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
          </div>
    )
  }

 
  if (type === "skeleton") {
    return (
      <div className="w-full max-w-sm mx-auto m-6 p-4">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-3 shadow-xl shadow-black/20 backdrop-blur-sm">
          <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] bg-white/[0.06]">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/20" />
            <Shimmer />
          </div>

          <div className="px-1 pt-5">
            <div className="relative h-6 w-48 overflow-hidden rounded-full bg-white/[0.08]">
              <Shimmer />
            </div>

            <div className="mt-3 relative h-4 w-64 overflow-hidden rounded-full bg-white/[0.055]">
              <Shimmer />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <div className="h-8 w-20 rounded-full bg-white/[0.07]" />
              <div className="h-8 w-24 rounded-full bg-white/[0.07]" />
              <div className="h-8 w-16 rounded-full bg-white/[0.07]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 🔹 3. BUTTON LOADER
  if (type === "button") {
    return (
      <span className="flex items-center gap-2">
        <span className="loading loading-spinner loading-sm" />
        {text}
      </span>
    );
  }

  if (type === "connections") {
  return (
    <div className="min-h-[calc(100vh-64px)] px-4 py-10 text-white">
      <div className="mx-auto w-full max-w-4xl space-y-4">

        {/* Repeat skeleton cards */}
        {[1,2,3].map((_, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-5"
             
          >
            {/* shimmer */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              {/* Left side (avatar + text) */}
              <div className="flex items-center gap-4">
                
                {/* Avatar */}
                <div className="h-14 w-14 rounded-full bg-white/10 sm:h-16 sm:w-16"></div>

                {/* Text */}
                <div className="space-y-2">
                  <div className="h-5 w-40 rounded bg-white/10"></div>
                  <div className="h-4 w-28 rounded bg-white/5"></div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <div className="h-10 w-[100px] rounded-full bg-white/10"></div>
                <div className="h-10 w-[100px] rounded-full bg-white/10"></div>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

  return null;
};

export default Loader;