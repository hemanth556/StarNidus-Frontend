// hooks/useLoginMutation.js
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../../Store/userSlice";
import {loginMutation} from "./AuthMutations"



const useAuthMutation = (logingIn) => {
  const { addToast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useAxiosMutation({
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
       console.log(err)
      addToast({
        type: "error",
        message:err?.response?.data?.message ||
      err?.message ||
      "Something went wrong",
      });
     
    },
  });
};

export default useAuthMutation;
