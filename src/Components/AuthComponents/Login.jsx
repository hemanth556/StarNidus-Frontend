import React, { useState } from "react";
import logo from "./../../assets/logo.png";
import { Link } from "react-router-dom";
import Api from "../../api/api_instance";
import { useDispatch } from "react-redux";
import { addUser } from "../../Store/userSlice";
import { useNavigate } from "react-router-dom";
import Button from "../Common/Button";
import { useLoader } from "../../ContextApi/LoaderProvider";

function Login() {
  const [state, setState] = useState({
    passwordLabel: "Password",
    title: "Sign in to your account",
    isLoggin: true,
  });
   const[isLoading,setIsLoading]=useState(false)//for signin button loader
   const [email,setEmail]=useState("")
   const [password,setPassword]=useState("")
   const [logingIn,setLogingIn]=useState(true)
   const dispatch = useDispatch()
   const navigate = useNavigate()
   const {setLoad,removeLoad}=useLoader()//global page loader

  const handleForgetPassword = (e) => {
    e.preventDefault(); // 🔥 prevent form submit
    
    setState((prev) => ({
      ...prev,
      passwordLabel: "New Password",
      title: "Update your password",
      isLoggin: false,
    }));
    setLogingIn(false)
  };

  const handleSubmit=async(e)=>{
    try {
      e.preventDefault()
      setIsLoading(true)
      setLoad()
      if(!email || !password){
        alert("all fields are required")
        setIsLoading(false)
        removeLoad()
        return
      }

      const payLoad={
        emailId:email,
        password:password

      }
      let res;
      if(logingIn){
      res = await Api.post("/auth/login",payLoad)
      }else{
        res = await Api.patch("/auth/forgotpassword",payLoad)
      }
      if(res.status===200){
        dispatch(addUser(res.data))
        navigate("/home")
      }
      
    } catch (error) {
      console.error(error)
    }finally{
      setIsLoading(false)
      removeLoad()
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img src={logo} alt="DevTinder" className="mx-auto h-20 w-auto" />

        {/* ✅ dynamic title */}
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
            <div className="mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-100">
                {state.passwordLabel}
              </label>

              {state.isLoggin && (
                <button
                  onClick={handleForgetPassword}
                  type="button"
                  className="text-sm font-semibold text-indigo-400 hover:text-indigo-300"
                >
                  Forgot password?
                </button>
              )}
              {!state.isLoggin && (
                <div className="text-sm mt-2 text-right">
                  <button
                    type="button"
                    onClick={() =>
                     {
                       setState({
                        passwordLabel: "Password",
                        title: "Sign in to your account",
                        isLoggin: true,
                      })
                      setLogingIn(true)

                     }
                    }
                    className="text-indigo-400 hover:text-indigo-300"
                  >
                    Back to login
                  </button>
                </div>
              )}
            </div>

            <div className="mt-2">
              <input
                type="password"
                required
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-white outline outline-1 outline-white/10 focus:outline-indigo-500"
              />
            </div>
          </div>


          {/* BUTTON */}
          <div>
            <Button
              variant="primary"
             
              type="submit"
              loading={isLoading}
             
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
            >
              {state.isLoggin ? "Sign in" : "Update Password"}
            </Button>
          </div>
        </form>

        {/* SIGNUP LINK */}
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