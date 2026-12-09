import Api from "../../api/api_instance"

export const updatePassword =async(payLoad)=>{
     if (!payLoad) {
    throw new Error("invalid payload");
  }
    const res =  await Api.patch("/profile/updatePassword",payLoad)
    return res.data

}

export const deleteAccount=async(PayLoad)=>{
  if(!PayLoad){
    throw new Error("invalid Request")
  }
    const res = await Api.delete("/profile/delete",{data:PayLoad})
    return res.data
}