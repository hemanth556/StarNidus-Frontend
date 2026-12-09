import useAxiosMutation from "../../api/useAxiosMutation"
import { deleteAccount, updatePassword } from "./SettingMutation"

export const UseUpdatePasswordMutation=()=>{


    return useAxiosMutation({
        mutationFn:updatePassword
    })
}

export const useDeleteAccMutation=()=>{
    return useAxiosMutation({
        mutationFn:deleteAccount
    })
}