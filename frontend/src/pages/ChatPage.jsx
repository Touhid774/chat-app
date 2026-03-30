import React from "react";
import AnimatedBorder from "../components/AnimatedBorder";
import { useChatStore } from "../store/useChatStore";
import ProfileHeader from "../components/ProfileHeader";
import ActiveSwitchTab from "../components/ActiveSwitchTab";
import ChatLists from "../components/ChatLists";
import ContactLists from "../components/ContactLists";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

const ChatPage = () => {
  const { activeTab, selectedUser } = useChatStore();
  return (
    <div className=" relative w-full max-w-6xl h-[800px]">
      <AnimatedBorder>
        {/* left side */}
        <div className=" w-80 bg-slate-800/50 = backdrop-blur-sm flex flex-col">
          <ProfileHeader />
          <ActiveSwitchTab />
          <div className=" flex-1 overflow-y-auto p-4 space-y-2">
            {activeTab === "chats" ? <ChatLists /> : <ContactLists />}
          </div>
        </div>
        {/* Right Side  */}
        <div className=" flex-1 flex flex-col bg-slate-900/50 backdrop-blur-sm">
          {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
        </div>
      </AnimatedBorder>
    </div>
  );
};

export default ChatPage;
