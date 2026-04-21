import { useMutation } from "@tanstack/react-query"
import {signUpmutation} from "./AuthMutations"
import { logoutMutation } from "./AuthMutations";


export const useSignupMutation = () => {
  return useMutation({
    mutationFn: signUpmutation,
  });
};

export const uselogoutMutation = () => {
  return useMutation({
    mutationFn: logoutMutation,
  });
};
