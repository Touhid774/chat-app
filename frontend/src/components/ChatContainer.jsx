import React, { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import NoChatsHistoryFound from "./NoChatsHistoryFound";
import { useAuthStore } from "../store/useAuthStore";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";
import { Check, CheckCheck } from "lucide-react";

const ChatContainer = () => {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessageLoading,
    unSubscribeFromMessages,
    subscribeToMessages,
    seenMessage,
    isTyping,
  } = useChatStore();
  const { authUser } = useAuthStore();

  const messageEndRef = useRef(null);

  const seenMessageRef = useRef(new Set());

  useEffect(() => {
    if (!selectedUser?._id) return;
    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();

    // clean up
    return () => unSubscribeFromMessages();
  }, [selectedUser._id]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) return;
    const unseenMessages = messages.filter(
      (m) =>
        m.receiverId === authUser._id && // message was sent TO me
        m.status !== "seen" && // not already seen
        !m._id.toString().startsWith("temp-"), // not a temp message
    );
    if (unseenMessages.length === 0) return;
    unseenMessages.forEach((m) => {
      seenMessageRef.current.add(m._id);
      seenMessage(m._id); // your existing function
    });
  }, [messages, authUser._id, seenMessage]);

  useEffect(() => {
    return () => unSubscribeFromMessages();
  }, [unSubscribeFromMessages]);

  return (
    <>
      <ChatHeader />
      <div className="flex-1 px-6 overflow-y-auto  py-8 ">
        {messages.length > 0 && !isMessageLoading ? (
          <div className=" max-w-3xl mx-auto space-x-6">
            {messages.map((msg, index) => (
              <div
                key={msg._id || `temp-${index}`}
                className={` chat ${msg.senderId === authUser._id ? "chat-end" : " chat-start"}`}
              >
                <div
                  className={`chat-bubble relative ${msg.senderId === authUser._id ? " bg-cyan-600 text-white" : " bg-slate-800 text-slate-200"}`}
                >
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="shared"
                      className=" rounded-lg h-48 object-cover"
                    />
                  )}
                  {msg.text && <p className="mt-2">{msg.text}</p>}
                  <div className=" flex items-center gap-1">
                    <p className=" text-xs flex gap-1 items-center mt-1 opacity-75 ">
                      {new Date(msg.createdAt).toLocaleTimeString(undefined, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    {msg.senderId === authUser._id && (
                      <span className=" text-xs">
                        {msg.status === "sending" && "sending..."}
                        {msg.status === "sent" && (
                          <span className=" flex items-end gap-1">
                            sent{" "}
                            <span>
                              <Check className=" text-green-400 size-3" />
                            </span>
                          </span>
                        )}
                        {msg.status === "seen" && (
                          <span className=" flex items-end gap-1">
                            seen{" "}
                            <span>
                              <CheckCheck className=" text-green-400 size-3" />
                            </span>
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div ref={messageEndRef} />
            {isTyping && (
              <div className="flex items-end gap-2 px-4 py-2">
                <span className="text-sm text-gray-500">Typing</span>
                <div className="flex gap-1">
                  <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>
        ) : isMessageLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatsHistoryFound name={selectedUser.fullName} />
        )}
      </div>

      <MessageInput />
    </>
  );
};

export default ChatContainer;
