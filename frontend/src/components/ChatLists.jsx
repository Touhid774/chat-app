import React from "react";
import { useChatStore } from "../store/useChatStore";
import { useEffect } from "react";
import UserLoadingSkeleton from "./UserLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";
import { useAuthStore } from "../store/useAuthStore";

const ChatLists = () => {
  const {
    getMyChatPartners,
    chats,
    isUsersLoading,
    setSelectedUser,
    messages,
  } = useChatStore();
  const { onlineUsers, authUser } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  const unseenCountsByChat = messages.reduce((acc, msg) => {
    if (msg.status === "seen" || msg.receiverId !== authUser?._id) return acc;
    const partnerId = msg.senderId;
    acc[partnerId] = (acc[partnerId] || 0) + 1;
    return acc;
  }, {});

  if (isUsersLoading) return <UserLoadingSkeleton />;
  if (chats.length === 0) return <NoChatsFound />;
  return (
    <>
      {chats.map((chat) => (
        <div
          key={chat._id}
          className=" bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
          onClick={() => setSelectedUser(chat)}
        >
          <div className=" flex items-center gap-4">
            <div
              className={`avatar ${onlineUsers.includes(chat._id) ? "online" : "offline"}`}
            >
              <div className=" size-12 rounded-full">
                <img
                  src={chat.profilePic || "avatar.png"}
                  alt={chat.fullName}
                />
              </div>
            </div>
            <h2 className=" text-slate-200 font-medium truncate">
              {chat.fullName}
            </h2>
            {unseenCountsByChat[chat._id] > 0 && (
              <div className="ml-auto bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                {unseenCountsByChat[chat._id]}
              </div>
            )}
          </div>
        </div>
      ))}
    </>
  );
};

export default ChatLists;
