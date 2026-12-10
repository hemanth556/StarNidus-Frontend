import { MessageOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { startConversation } from "../../api/chat";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

export default function StartChatButton({ personId }) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { mutate, isPending } = useAxiosMutation({
    mutationFn: startConversation,
    onSuccess: ({ id }) => navigate(`/messages/${id}`),
    onError: (error) => addToast({ type: "error", message: error.response?.data?.message || "Could not start a chat." }),
  });

  return <Button variant="primary" loading={isPending} onClick={() => mutate(personId)}><MessageOutlined aria-hidden="true" /> Message</Button>;
}
