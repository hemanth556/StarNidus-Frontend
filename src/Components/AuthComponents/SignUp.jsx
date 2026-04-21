import React, { useState } from "react";
import logo from "./../../assets/logo.png"
import { Link } from "react-router-dom";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import { useSignupMutation } from "../../Utils/AuthMutations/UseSignupMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import { useNavigate } from "react-router-dom";
import Button from "../Common/Button";

function SignUp() {
  const [show, setShow] = useState(false)
  const [confirmShow, setConfirmSetShow] = useState(false)
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: ""
  })
  const [confirmPassword, setConfirmPassword] = useState("")
  const { addToast } = useToast()
  const navigate = useNavigate()
  const signUp = useSignupMutation()

  const handleSubmit = async () => {
    try {
      if (data.password && !confirmPassword) {
        throw new Error("Please confirm Password")

      }
      if (data.password && data.password !== confirmPassword) {
        throw new Error("Mismatching in confirm password");

      }
      const payload = data
      console.log(payload)
      await signUp.mutateAsync(payload)
      addToast({
        type: "success",
        message: "Signed up successfully"
      })
      navigate("/login")

    } catch (error) {
      addToast({
        type: "error",
        message: error.message
      })
    }
  }




  return (
    <div className="flex h-[100vh]  flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img src={logo} alt="Your Company" className="mx-auto h-25 w-auto" />
        <h2 className="mt-5 text-center text-2xl font-bold tracking-tight text-white">
          Create your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}>

          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              First Name
            </label>
            <div className="mt-2">
              <input
                type="text"
                required
                value={data.firstName}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    firstName: e.target.value,
                  }))
                }
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              Last Name
            </label>
            <div className="mt-2">
              <input
                type="text"
                required
                value={data.lastName}
                onChange={(e) => setData((prev) => ({ ...prev, lastName: e.target.value }))}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              Email address
            </label>
            <div className="mt-2">
              <input
                type="email"
                required
                value={data.emailId}
                onChange={(e) => setData((prev) => ({ ...prev, emailId: e.target.value }))}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline outline-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              Password
            </label>
            <div className="mt-2">
              <div className="relative w-full">
                <input
                  type={show ? "text" : "password"}
                  value={data.password}
                  onChange={(e) => setData(prev => ({ ...prev, password: e.target.value }))}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 pr-10 text-white"
                />

                {show ? (
                  <EyeInvisibleFilled
                    onClick={() => setShow(false)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  />
                ) : (
                  <EyeFilled
                    onClick={() => setShow(true)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-100">
              Confirm Password
            </label>
            <div className="relative w-full mt-2">
              <input
                type={confirmShow ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 pr-10 text-white"
              />

              {confirmShow ? (
                <EyeInvisibleFilled
                  onClick={() => setConfirmSetShow(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                />
              ) : (
                <EyeFilled
                  onClick={() => setConfirmSetShow(true)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                />
              )}
            </div>
          </div>

          {/* Button */}
          <div>
            <Button
              type="submit"
              loading={signUp.isPending}
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
              
            >
              Sign up
            </Button>
          </div>
        </form>

        {/* Switch to Login */}
        <p className="mt-5 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;