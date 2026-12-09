import useAxiosMutation from "../../api/useAxiosMutation";
import { updateConnection } from "./UpdateConnectionMutation";
import { useToast } from "../../ContextApi/Toastprovider";

const useUpdateConnection = () => {
  const {addToast} = useToast()

  return useAxiosMutation({
    mutationFn: updateConnection,
    onSuccess: (data) => {
      addToast({
        type:"Success",
        message:data.message
    
      })
    },

    onError:(err)=>{
     addToast({
        type:"error",
        message:err.message||"failed to update the request"
     })
    }
  });
};

export default useUpdateConnection;