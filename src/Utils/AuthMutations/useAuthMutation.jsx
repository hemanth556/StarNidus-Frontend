// hooks/useLoginMutation.js
import { useMutation } from "@tanstack/react-query";
import { useToast } from "../../ContextApi/Toastprovider";
import { useLoader } from "../../ContextApi/LoaderProvider";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../../Store/userSlice";
import {loginMutation} from "./AuthMutations"



const useAuthMutation = (logingIn) => {
  const { addToast } = useToast();
  const { setLoad, removeLoad } = useLoader();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: loginMutation,

   

    onSuccess: (res) => {
      dispatch(addUser(res.data));

      addToast({
        type: "success",
        message: logingIn
          ? "Sign in  successful"
          : "Password updated successfully",
      });

      navigate("/home");
    },

    onError: (err) => {
      addToast({
        type: "error",
        message: logingIn
          ? "Failed to login try again later"
          : "Failed to update password",
      });
    },
  });
};

export default useAuthMutation;