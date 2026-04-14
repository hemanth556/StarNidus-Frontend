import React, { useState } from "react";
import logo2 from "./../../assets/logo.png";
import logo from "./../../assets/logo2.png";
import { LoginOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

function HeroSection() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="bg-gray-900 min-h-screen">

            {/* HEADER */}
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="flex items-center justify-between p-6 lg:px-8">

                    {/* LOGO */}
                    <div className="flex lg:flex-1">
                        <span  className="flex items-center ">

                              <div className="flex items-center text-lg font-bold">
                                <span className="text-white">Dev</span>
                                <span className="text-indigo-400 ml-1">Tinder</span>
                            </div>
                        </span>
                    </div>

                    {/* MOBILE BUTTON */}
                    <div className="flex lg:hidden">
                        <button
                            onClick={() => setMenuOpen(true)}
                            className="p-2 text-gray-200 text-xl"
                        >
                            ☰
                        </button>
                    </div>

                    {/* DESKTOP MENU */}
                    {/* <div className="hidden lg:flex gap-x-12">
                        <Link to="#" className="text-sm font-semibold text-white hover:text-indigo-400">Product</Link>
                        <Link to="#" className="text-sm font-semibold text-white hover:text-indigo-400">Features</Link>
                        <Link to="#" className="text-sm font-semibold text-white hover:text-indigo-400">Marketplace</Link>
                        <Link to="#" className="text-sm font-semibold text-white hover:text-indigo-400">Company</Link>
                    </div> */}

                    {/* LOGIN */}
                    <div className="hidden lg:flex lg:flex-1 justify-end">
                        <Link
                            to="/login"
                            className="text-sm font-semibold text-white hover:text-indigo-400 flex gap-2"
                        >
                            
                            Log in
                            <LoginOutlined />
                        </Link>
                    </div>
                </nav>

                {/* MOBILE MENU */}
                {menuOpen && (
                    <div className="fixed inset-0 z-50 bg-gray-900 p-6 lg:hidden">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center text-ld font-bold">
                                <span className="text-white">DevTinder</span>
                               
                            </div>
                            <button
                                onClick={() => setMenuOpen(false)}
                                className="text-white text-xl"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="mt-8 space-y-6">
                            {/* <Link to="#" className="block text-white text-lg">Product</Link>
                            <Link to="#" className="block text-white text-lg">Features</Link>
                            <Link to="#" className="block text-white text-lg">Marketplace</Link>
                            <Link to="#" className="block text-white text-lg">Company</Link> */}
                            <Link to="/login" className="block text-white text-lg font-bold">Login</Link>
                        </div>
                    </div>
                )}
            </header>

            {/* HERO CONTENT */}
            <div className="relative isolate px-6 pt-4 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 text-center">

                    {/* LOGO IN HERO */}
                    <div className="flex justify-center mb-4">
                        <img
                            src={logo2}
                            alt="DevTinder Logo"
                            className="h-30 w-auto sm:h-45"
                        />
                    </div>

                    {/* HEADLINE */}
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                        Find Developers.
                        <span className="block text-indigo-400">
                            Build Connections.
                        </span>
                    </h1>

                    {/* SUBTEXT */}
                    <p className="mt-6 text-lg text-gray-400">
                        Swipe. Match. Collaborate.
                        Your developer network starts here.
                    </p>

                    {/* CTA */}
                    <div className="mt-10 flex justify-center gap-x-6">
                        <Link
                            to="/signup"
                            className="rounded-md bg-indigo-500 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-400 transition"
                        >
                            Get Started
                        </Link>


                    </div>

                </div>
            </div>
        </div>
    );
}

export default HeroSection;