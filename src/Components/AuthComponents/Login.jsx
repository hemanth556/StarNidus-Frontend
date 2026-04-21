// import { motion, useAnimation } from "framer-motion";
// import { useEffect, useState } from "react";

// const SWIPE_THRESHOLD = 120;

// export default function UserCards({ user, onSwipe }) {
//   const controls = useAnimation();
//   const [exitX, setExitX] = useState(0);

//   const handleSwipe = async (direction) => {
//     const x =
//       direction === "right" ? window.innerWidth : -window.innerWidth;

//     setExitX(x);

//     await controls.start({
//       x,
//       opacity: 0,
//       rotate: direction === "right" ? 20 : -20,
//       transition: { duration: 0.35 },
//     });

//     onSwipe(direction, user);
//   };

//   const handleDragEnd = (event, info) => {
//     if (info.offset.x > SWIPE_THRESHOLD) {
//       handleSwipe("right");
//     } else if (info.offset.x < -SWIPE_THRESHOLD) {
//       handleSwipe("left");
//     } else {
//       controls.start({ x: 0, rotate: 0 });
//     }
//   };

//   // ✅ Keyboard Support
//   useEffect(() => {
//     const handleKey = (e) => {
//       if (e.key === "ArrowRight") handleSwipe("right");
//       if (e.key === "ArrowLeft") handleSwipe("left");
//     };

//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, []);

//   return (
//     <div className="h-screen w-full flex items-center justify-center overflow-hidden relative bg-black">
      
//       {/* 🔥 Blurred Background */}
//       <div className="absolute inset-0 -z-10">
//         <img
//           src={user.photo}
//           alt=""
//           className="w-full h-full object-cover blur-3xl scale-110 opacity-30"
//           onError={(e) => {
//             e.target.src =
//               "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&h=800&fit=crop";
//           }}
//         />
//       </div>

//       {/* 🔥 Dark Gradient Overlay */}
//       <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/60 to-black/90" />

//       {/* 💳 CARD */}
//       <motion.div
//         drag="x"
//         dragConstraints={{ left: 0, right: 0 }}
//         onDragEnd={handleDragEnd}
//         animate={controls}
//         whileTap={{ scale: 1.05 }}
//         style={{ rotate: exitX / 20 }}
//         className="relative w-[320px] md:w-[380px] h-[480px]
//         rounded-3xl overflow-hidden
//         bg-white/10 backdrop-blur-lg
//         shadow-[0_20px_60px_rgba(0,0,0,0.6)]
//         border border-white/10
//         cursor-grab active:cursor-grabbing"
//       >
//         {/* IMAGE */}
//         <motion.img
//           src={user.photo}
//           alt={user.name}
//           className="w-full h-full object-cover"
//           whileHover={{ scale: 1.08 }}
//           transition={{ duration: 0.4 }}
//           onError={(e) => {
//             e.target.src =
//               "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop";
//           }}
//         />

//         {/* OVERLAY TEXT */}
//         <div className="absolute bottom-0 w-full p-5 
//         bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          
//           <h2 className="text-white text-2xl font-bold tracking-wide">
//             {user.name}, {user.age}
//           </h2>

//           <p className="text-gray-300 text-sm mt-1 opacity-80">
//             {user.bio}
//           </p>
//         </div>

//         {/* SWIPE INDICATORS */}
//         <motion.div
//           className="absolute top-6 left-6 text-red-500 text-3xl font-extrabold drop-shadow-lg"
//           animate={{ opacity: exitX < 0 ? 1 : 0 }}
//         >
//           NOPE
//         </motion.div>

//         <motion.div
//           className="absolute top-6 right-6 text-green-400 text-3xl font-extrabold drop-shadow-lg"
//           animate={{ opacity: exitX > 0 ? 1 : 0 }}
//         >
//           LIKE
//         </motion.div>
//       </motion.div>

//       {/* ACTION BUTTONS */}
//       <div className="flex gap-8 absolute bottom-8 left-1/2 -translate-x-1/2">
        
//         <button
//           onClick={() => handleSwipe("left")}
//           className="w-14 h-14 flex items-center justify-center 
//           rounded-full bg-white/10 backdrop-blur-md
//           text-red-500 text-xl
//           hover:scale-110 hover:bg-red-500/20 transition"
//         >
//           ❌
//         </button>

//         <button
//           onClick={() => handleSwipe("right")}
//           className="w-14 h-14 flex items-center justify-center 
//           rounded-full bg-white/10 backdrop-blur-md
//           text-green-400 text-xl
//           hover:scale-110 hover:bg-green-500/20 transition"
//         >
//           ❤️
//         </button>

//       </div>
//     </div>
//   );
// }





import React, { useState } from "react";
import logo from "./../../assets/logo.png";
import { Link } from "react-router-dom";
import Button from "../Common/Button";
import { useToast } from "../../ContextApi/Toastprovider";
import useAuthMutation from "../../Utils/AuthMutations/useAuthMutation";

function Login() {
  const [state, setState] = useState({
    passwordLabel: "Password",
    title: "Sign in to your account",
    isLoggin: true,
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logingIn, setLogingIn] = useState(true);

  const { addToast } = useToast();

  // ✅ Custom hook
  const loginUser = useAuthMutation(logingIn);

  // 🔁 Forgot password
  const handleForgetPassword = (e) => {
    e.preventDefault();
    setState({
      passwordLabel: "New Password",
      title: "Update your password",
      isLoggin: false,
    });
    setLogingIn(false);
  };

  // 🔁 Back
  const handleBackToLogin = () => {
    setState({
      passwordLabel: "Password",
      title: "Sign in to your account",
      isLoggin: true,
    });
    setLogingIn(true);
  };

  // 🚀 Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      addToast({
        type: "error",
        message: "All fields are required",
      });
      return;
    }

    loginUser.mutate({
      logingIn,
      payload: {
        emailId: email,
        password: password,
      },
    });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img src={logo} alt="DevTinder" className="mx-auto h-20 w-auto" />

        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
          {state.title}
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-100">
                {state.passwordLabel}
              </label>

              {state.isLoggin ? (
                <button
                  type="button"
                  onClick={handleForgetPassword}
                  className="text-sm font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Forgot password?
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="text-sm font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Back to login
                </button>
              )}
            </div>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
            />
          </div>

          {/* BUTTON */}
          <div>
            <Button
              type="submit"
              loading={loginUser.isPending}
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
            >
              {state.isLoggin ? "Sign in" : "Update Password"}
            </Button>
          </div>
        </form>

        {/* SIGNUP */}
        {state.isLoggin && (
          <p className="mt-10 text-center text-sm text-gray-400">
            Not a member?{" "}
            <Link
              to="/signup"
              className="font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Sign up
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;

