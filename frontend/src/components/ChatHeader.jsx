import React, { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { XIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser, isTyping } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedUser(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setSelectedUser]);

  return (
    <div
      className=" flex items-center justify-between bg-slate-800/50 border-b
  border-slate-700/50 max-h-[84px]  px-6 flex-1"
    >
      <div className=" flex items-center space-x-3">
        <div className={`avatar  ${isOnline ? "online" : "offline"}`}>
          <div className=" w-12 rounded-full">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
            />
          </div>
        </div>
        <div>
          <h2 className=" text-slate-200 font-semibold">
            {selectedUser.fullName}
          </h2>
          <div>
            {isTyping ? (
              <div className="flex items-end justify-center gap-2">
                <span className="text-sm text-slate-400">is Typing</span>
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            ) : (
              <span className=" text-sm text-slate-400">
                {isOnline ? "Online" : "Offline"}
              </span>
            )}
          </div>
        </div>
      </div>
      <button onClick={() => setSelectedUser(null)}>
        <XIcon className=" w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer" />
      </button>
    </div>
  );
};

export default ChatHeader;
