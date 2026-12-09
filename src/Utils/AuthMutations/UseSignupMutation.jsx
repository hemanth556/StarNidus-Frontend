import useAxiosMutation from "../../api/useAxiosMutation"
import {signUpmutation} from "./AuthMutations"
import { logoutMutation } from "./AuthMutations";


export const useSignupMutation = () => {
  return useAxiosMutation({
    mutationFn: signUpmutation,
  });
};

export const uselogoutMutation = () => {
  return useAxiosMutation({
    mutationFn: logoutMutation,
  });
};
