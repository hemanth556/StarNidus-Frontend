import React, { useState } from "react";
import { LoginOutlined, CloseOutlined, MenuOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import logo2 from "./../../assets/logo.png";
import star from "./../../assets/star.png"

function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-[18%] h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-[15%] top-[55%] h-[260px] w-[260px] rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[10%] top-[25%] h-[240px] w-[240px] rounded-full bg-sky-500/10 blur-3xl" />

      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]" />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl sm:px-6">
          <Link to="/" className="flex items-center">
            <div className="flex items-center text-lg font-bold tracking-wide">
              <span className="text-white">Star</span>
              <span className="ml-1 text-indigo-400">Nidus</span>
            </div>
          </Link>

          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-5">
            <Link to="/blogs" className="text-sm font-medium text-gray-300 transition hover:text-white">
              Blogs
            </Link>
            <Link to="/projects" className="text-sm font-medium text-gray-300 transition hover:text-white">Projects</Link>
            <Link to="/collaborations" className="text-sm font-medium text-gray-300 transition hover:text-white">Collaborations</Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
            >
              Log in
              <LoginOutlined />
            </Link>
          </div>

          <div className="flex lg:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-gray-200 transition hover:bg-white/10"
              aria-label="Open menu"
            >
              <MenuOutlined />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md lg:hidden"
            >
              <motion.div
                initial={{ y: -20, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -20, opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="m-4 rounded-3xl border border-white/10 bg-gray-950/95 p-5 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-lg font-bold tracking-wide">
                    <span className="text-white">Dev</span>
                    <span className="ml-1 text-indigo-400">Tinder</span>
                  </div>

                  <button
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-white transition hover:bg-white/10"
                    aria-label="Close menu"
                  >
                    <CloseOutlined />
                  </button>
                </div>

                <div className="mt-8 space-y-4">
                  <Link
                    to="/blogs"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-medium text-white transition hover:bg-white/10"
                  >
                    Blogs
                  </Link>
                  <Link to="/projects" onClick={() => setMenuOpen(false)} className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-medium text-white transition hover:bg-white/10">Projects</Link>
                  <Link to="/collaborations" onClick={() => setMenuOpen(false)} className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-medium text-white transition hover:bg-white/10">Collaborations</Link>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-medium text-white transition hover:bg-white/10"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl bg-indigo-500 px-4 py-3 text-base font-semibold text-white transition hover:bg-indigo-400"
                  >
                    Get Started
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero content */}
      <div className="relative isolate px-6 pt-24 lg:px-8">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center">
          <div className="mx-auto grid w-full items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            {/* Left */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 backdrop-blur-xl"
              >
                <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(99,102,241,0.8)]" />
                Swipe. Match. Collaborate.
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45 }}
                className="mt-8"
              >
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  Find Developers.
                  <span className="mt-2 block bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">
                    Build Real Connections.
                  </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0">
                  Discover talented developers, match with like-minded builders,
                  and turn conversations into collaborations. Your next project,
                  teammate, or opportunity starts here.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
              >
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
                >
                  Get Started
                  <ArrowRightOutlined />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10"
                >
                  Log in
                </Link>
              </motion.div>
            </div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.12, duration: 0.5 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-indigo-500/20 via-purple-500/10 to-sky-400/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-300">
                    Developer Match
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-indigo-300">
                    Live
                  </div>
                </div>

                <div className="mt-6 flex justify-center">
                  <img
                    src={star}
                    alt="DevTinder Logo"
                    className="h-24 w-auto sm:h-28"
                  />
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500/40 to-sky-400/30" />
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-white">Frontend Developer</h3>
                      <p className="text-sm text-gray-400">
                        React • Tailwind • Node.js
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {["UI/UX", "APIs", "Full Stack", "DSA"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl text-red-400 transition hover:scale-105 hover:bg-red-500/20">
                      ✕
                    </button>
                    <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl text-green-400 transition hover:scale-105 hover:bg-green-500/20">
                      ♥
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
