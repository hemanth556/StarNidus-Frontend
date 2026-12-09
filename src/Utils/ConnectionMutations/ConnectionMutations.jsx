import Api from "../../api/api_instance";

export const getRequest=async(pageParams, signal)=>{
    const res = await Api.get("/connection/getRequests", { params: { page: pageParams, limit: 10 }, signal })
    return res.data
}

export const getConnections=async(pageParams, signal)=>{
    const res = await Api.get("/connection/getConnections", { params: { page: pageParams, limit: 10 }, signal }) 
    return res.data
}