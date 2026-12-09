import Api from "../../api/api_instance";

export const updateConnection=async({status,id})=>{
    if(!status||!id){
        throw new Error("Invalid Request")
    }

    const res = await Api.post(`/request/received/${status}/${id}`)

    return res.data
}