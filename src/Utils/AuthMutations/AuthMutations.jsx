import Api from "../../api/api_instance";

const loginMutation = async ({ logingIn, payload }) => {
  if (logingIn) {
    return Api.post("/auth/login", payload);
  } else {
    return Api.patch("/auth/forgotpassword", payload);
  }
};

export default loginMutation;