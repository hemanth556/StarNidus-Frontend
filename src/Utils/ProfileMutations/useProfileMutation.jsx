import useAxiosMutation from "../../api/useAxiosMutation";
import { updateProfile } from "./ProfileMutations";

export const useProfileUpdateMutation =()=>{
    

    return useAxiosMutation({
        mutationFn:updateProfile

    })

}