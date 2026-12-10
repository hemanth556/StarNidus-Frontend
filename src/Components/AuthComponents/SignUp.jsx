import { useState } from "react";
import star from "./../../assets/star.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import { signUp } from "../../api/auth";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";
import { getJobApplicationIntent } from "../../Routes/jobApplicationIntent";
import { getProfileLoginState } from "../../Routes/profileOrigin";

function SignUp() {
  const [show, setShow] = useState(false);
  const [confirmShow, setConfirmSetShow] = useState(false);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const { addToast } = useToast();
  const { state } = useLocation();
  const navigate = useNavigate();
  const jobApplication = getJobApplicationIntent(state?.jobApplication);
  const loginState = jobApplication ? { jobApplication } : getProfileLoginState(state);
  const [isSigningUp, setIsSigningUp] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSigningUp) return;

    try {
      if (!data.password || !confirmPassword) {
        throw new Error("All fields are required");
      }

      if (data.password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      setIsSigningUp(true);
      await signUp(data);

      addToast({
        type: "success",
        message: "Signed up successfully",
      });

      navigate("/login", { state: loginState, replace: Boolean(loginState) });
    } catch (error) {
      addToast({
        type: "error",
        message: error.message,
      });
    } finally {
      setIsSigningUp(false);
    }
  };

  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-4">

      {/* 🔥 Background glow */}
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[300px] h-[300px] bg-indigo-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-[200px] h-[200px] bg-purple-500/10 blur-3xl rounded-full" />

      {/* 🔥 Center */}
      <div className="flex h-full items-center justify-center">

        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

          {/* Logo */}
          <img src={star} alt="DevTinder" className="mx-auto h-25" />

          {/* Title */}
          <h2 className="mt-5 text-center text-2xl font-bold text-white">
            Create your account
          </h2>

          <form
            className="mt-6 space-y-5"
            onSubmit={handleSubmit}
          >
            {/* First + Last Name */}
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="First name"
                value={data.firstName}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, firstName: e.target.value }))
                }
                className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />

              <input
                type="text"
                placeholder="Last name"
                value={data.lastName}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, lastName: e.target.value }))
                }
                className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />
            </div>

            {/* Email */}
            <input
              type="email"
              placeholder="Email address"
              value={data.emailId}
              onChange={(e) =>
                setData((prev) => ({ ...prev, emailId: e.target.value }))
              }
              className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                value={data.password}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, password: e.target.value }))
                }
                className="w-full rounded-xl bg-white/5 px-4 py-2.5 pr-10 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />

              <button
                type="button"
                onClick={() => setShow((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {show ? <EyeInvisibleFilled /> : <EyeFilled />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={confirmShow ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl bg-white/5 px-4 py-2.5 pr-10 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />

              <button
                type="button"
                onClick={() => setConfirmSetShow((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {confirmShow ? <EyeInvisibleFilled /> : <EyeFilled />}
              </button>
            </div>

            {/* Button */}
            <Button
              type="submit"
              loading={isSigningUp}
              className="w-full justify-center"
            >
              Sign up
            </Button>
          </form>

          {/* Login */}
          <p className="mt-5 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              state={loginState}
              className="text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;
