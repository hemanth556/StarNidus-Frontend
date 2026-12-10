import { ArrowLeftOutlined, MessageOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { changeChatGroup, createChatGroup, getConversation, startConversation } from "../api/chat";
import ChatContactDialog from "../Components/Chat/ChatContactDialog";
import ChatGroupDialog from "../Components/Chat/ChatGroupDialog";
import ChatInbox from "../Components/Chat/ChatInbox";
import ChatThread from "../Components/Chat/ChatThread";
import { useChatRealtime } from "../ContextApi/chatRealtime";
import useChatInbox from "../hooks/useChatInbox";

export default function Chat() {
  const { conversationId } = useParams();
  const viewerId = useSelector((state) => state.user?._id);
  const { socket, connected } = useChatRealtime();
  const navigate = useNavigate();
  const inbox = useChatInbox(socket, conversationId);
  const chat = inbox.items.find((item) => item.id === conversationId);
  const [dialog, setDialog] = useState(null);
  const showDialog = (type) => setDialog({ type, conversationId });
  const mode = dialog?.conversationId === conversationId ? dialog?.type : null;
  const closeDialog = () => setDialog(null);

  async function openConversation(data) {
    let conversation;
    if (mode === "invite") {
      await changeChatGroup(chat.id, { action: "invite", memberIds: data.memberIds });
      conversation = await getConversation(chat.id);
    } else {
      conversation = mode === "group" ? await createChatGroup(data) : await startConversation(data.memberIds[0]);
    }
    inbox.upsert(conversation);
    closeDialog();
    navigate(`/messages/${conversation.id}`);
  }

  function reloadSelected() {
    return getConversation(chat.id).then(inbox.upsert);
  }

  return (
    <main className="flex h-[calc(100dvh-var(--app-header-height,4rem))] min-h-0 flex-col bg-gradient-to-br from-gray-900 via-gray-950 to-black md:p-4 xl:p-6">
      <div className="mx-auto grid min-h-0 w-full max-w-[86rem] flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden border-white/10 md:grid-cols-[minmax(15rem,19rem)_minmax(0,1fr)] md:rounded-3xl md:border">
        <ChatInbox inbox={inbox} viewerId={viewerId} connected={connected} selected={Boolean(conversationId)} onStart={() => showDialog("direct")} onGroup={() => showDialog("group")} />
        {chat ? <ChatThread key={`${chat.id}-${chat.joinedSequence}`} chat={chat} socket={socket} connected={connected} viewerId={viewerId} onManage={() => showDialog("manage")} onChanged={() => reloadSelected().catch(() => {})} />
          : (
            <div className={`${conversationId ? "grid" : "hidden md:grid"} min-h-0 place-items-center px-5 text-center text-slate-400`}>
              <div className="space-y-3">
                <MessageOutlined aria-hidden="true" className="text-3xl text-indigo-300" />
                <h2 className="text-lg font-semibold text-white">{!conversationId ? "Open a conversation" : inbox.missingId === conversationId ? "Conversation unavailable" : inbox.error || "Loading conversation…"}</h2>
                {conversationId && <Link to="/messages" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-indigo-200"><ArrowLeftOutlined /> Back to conversations</Link>}
              </div>
            </div>
          )}
      </div>
      {mode && mode !== "manage" && (mode !== "invite" || chat) && (
        <ChatContactDialog key={mode} mode={mode} excluded={mode === "invite" ? chat.members.map((person) => person.userId) : undefined}
          maxSelected={mode === "invite" ? 32 - chat.members.length : undefined} onClose={closeDialog} onSubmit={openConversation} />
      )}
      {mode === "manage" && chat && <ChatGroupDialog chat={chat} viewerId={viewerId} connected={connected}
        onClose={closeDialog} onInvite={() => showDialog("invite")} onChanged={reloadSelected} onLeave={() => {
          inbox.remove(chat.id);
          closeDialog();
          navigate("/messages", { replace: true });
        }} />}
    </main>
  );
}
