import Api from "../../api/api_instance"


export const getExploreFeed = async (payload, signal) => {
  if (!payload) {
    throw new Error("Invalid request");
  }

  const { page, limit } = payload;

  if (!page || !limit) {
    throw new Error("Page and limit are required");
  }

//   const res = await Api.get(
//     `/connection/getFeed?page=${page}&limit=${limit}`
//   );

  const res = await Api.get("/connection/getFeed", {
    params: { page, limit },
    signal,
  });

  return res.data;
};

export const sendIntrest = async(payLoad)=>{
    if(!payLoad){
        throw new Error("Invalid request")
    }
    const {status,id}=payLoad
    if(!status||!id){
        throw new Error("Invalid request")
    }

    await Api.post(`/request/send/${status}/${id}`)
}