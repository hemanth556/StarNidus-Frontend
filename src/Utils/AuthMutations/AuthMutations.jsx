import Api from "../../api/api_instance";

export const loginMutation = async ({ logingIn, payload }) => {
  if (logingIn) {
    return Api.post("/auth/login", payload);
  } else {
    return Api.patch("/auth/forgotpassword", payload);
  }
};


export const signUpmutation =async(payLoad)=>{
  if(!payLoad){
    return
  }
  const {firstName,lastName,emailId,password} = payLoad;
  if(!firstName||!lastName||!emailId||!password){
    throw new Error("Please enter all the feilds")
  }
  

  const data =await Api.post("/auth/signup",payLoad)
  return data.data;
}

export const logoutMutation=async()=>{
  await Api.post("/auth/logout")
}

