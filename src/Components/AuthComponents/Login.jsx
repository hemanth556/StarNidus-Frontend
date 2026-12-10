import { useState } from "react";
import star from "./../../assets/star.png"
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import Button from "../Common/Button";
import { useToast } from "../../ContextApi/Toastprovider";
import { signIn } from "../../api/auth";
import { addUser } from "../../Store/userSlice";

function Login({ jobApplication, profileLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isSigningIn, setIsSigningIn] = useState(false);
  const { addToast } = useToast();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSigningIn) return;

    if (!email || !password) {
      addToast({
        type: "error",
        message: "All fields are required",
      });
      return;
    }

    setIsSigningIn(true);
    try {
      const response = await signIn({ emailId: email, password });
      dispatch(addUser(response.data));
      addToast({ type: "success", message: "Sign in successful" });
    } catch (error) {
      addToast({
        type: "error",
        message: error?.response?.data?.message || error?.message || "Something went wrong",
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-4 sm:px-6">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full bg-purple-500/10 blur-3xl" />

      {/* Center wrapper */}
      <div className="flex h-full items-center justify-center">
        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-8">
          {/* Logo */}
          <img src={star} alt="DevTinder" className="mx-auto h-18 w-auto sm:h-25" />

          {/* Title */}
          <h2 className="mt-5 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back
          </h2>

          <p className="mt-2 text-center text-sm text-gray-400">
            {jobApplication ? "Sign in to continue your job application" : "Sign in to continue building connections"}
          </p>

          {/* Form */}
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="min-w-0">
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full min-w-0 rounded-xl bg-white/5 px-4 py-3 text-white outline outline-1 outline-white/10 transition placeholder:text-gray-500 focus:outline-indigo-500"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <label className="text-sm text-gray-300">Password</label>

                <Link
                  to="/forgot-password"
                  className="shrink-0 text-xs font-medium text-indigo-400 hover:text-indigo-300"
                >
                  Forgot?
                </Link>
              </div>

              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-w-0 rounded-xl bg-white/5 px-4 py-3 pr-12 text-white outline outline-1 outline-white/10 transition placeholder:text-gray-500 focus:outline-indigo-500"
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                </button>
              </div>
            </div>

            {/* Button */}
            <Button
              type="submit"
              loading={isSigningIn}
              className="w-full justify-center"
            >
              Sign in
            </Button>
          </form>

          {/* Signup */}
          <p className="mt-7 text-center text-sm text-gray-400">
            New here?{" "}
            <Link
              to="/signup"
              state={jobApplication ? { jobApplication } : profileLogin}
              className="font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
