import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HomeOutlined, ArrowLeftOutlined } from "@ant-design/icons";

function PageNotFound() {
  return (
    <main className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-6 py-24 text-white sm:py-32 lg:px-8">
      {/* background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-[15%] top-[65%] h-[260px] w-[260px] rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[10%] top-[20%] h-[240px] w-[240px] rounded-full bg-sky-500/10 blur-3xl" />

      {/* subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="relative z-10 grid min-h-[calc(100vh-12rem)] place-items-center">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-2xl rounded-[32px] border border-white/10 bg-white/5 px-8 py-12 text-center shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:px-12"
        >
          {/* badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(99,102,241,0.8)]" />
            Error 404
          </motion.div>

          {/* 404 */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mt-8 text-7xl font-extrabold tracking-tight sm:text-8xl lg:text-9xl"
          >
            <span className="bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              404
            </span>
          </motion.h1>

          {/* title */}
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            Page not found
          </motion.h2>

          {/* subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base"
          >
            Sorry, we couldn’t find the page you were looking for. It may have
            been moved, removed, or the link might be incorrect.
          </motion.p>

          {/* actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/home"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              <HomeOutlined />
              Go back home
            </Link>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10"
            >
              <ArrowLeftOutlined />
              Go back
            </button>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}

export default PageNotFound;