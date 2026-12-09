import { head, header } from "framer-motion/m"
import Api from "../../api/api_instance"

export const updateProfile = async (payLoad) => {
  if (!payLoad) {
    throw new Error("invalid payload");
  }

  const res = await Api.patch("/profile/edit", payLoad, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};