import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

const notificationSound = new Audio("/sounds/notification.mp3");

export const useChatStore = create((set, get) => ({
  allContacts: [],
  sendingMessage: false,
  isTyping: false,
  chats: [],
  messages: [],
  activeTab: "chats",
  selectedUser: null,
  isUsersLoading: false,
  isMessageLoading: false,
  isSoundEnabled: JSON.parse(localStorage.getItem("isSoundEnabled")) === true,

  toggleSound: () => {
    localStorage.setItem("isSoundEnabled", !get().isSoundEnabled);
    set({ isSoundEnabled: !get().isSoundEnabled });
  },
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),
  setIsTyping: (val) => set({ isTyping: val }),

  getAllContact: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/contacts");
      const allContacts = Array.isArray(res.data)
        ? res.data
        : res.data.allContacts || res.data.data || [];
      set({ allContacts });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },
  getMyChatPartners: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/chats");
      const chats = Array.isArray(res.data)
        ? res.data
        : res.data.chats || res.data.data || [];
      set({ chats });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },
  getMessagesByUserId: async (userId) => {
    set({ isMessageLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      const messages = Array.isArray(res.data)
        ? res.data
        : res.data.messages || res.data.data || [];
      set({ messages });
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ isMessageLoading: false });
    }
  },
  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    const { authUser } = useAuthStore.getState();
    const text = (messageData.get("text") || "").toString().trim();
    const image = messageData.get("chatImage");

    const tempId = `temp-${Date.now()}`;
    const optimisticMessage = {
      _id: tempId,
      senderId: authUser._id,
      receiverId: selectedUser._id,
      text,
      image: image ? URL.createObjectURL(image) : null,
      status: "sending",
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ messages: [...state.messages, optimisticMessage] }));
    set({ sendingMessage: true });

    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      set((state) => ({
        messages: state.messages.map((m) => (m._id === tempId ? res.data : m)),
      }));
    } catch (error) {
      set((state) => ({
        messages: state.messages.filter((m) => m._id !== tempId),
      }));
      console.log("Error in send Message", error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ sendingMessage: false });
    }
  },
  subscribeToMessages: () => {
    const { selectedUser, isSoundEnabled } = get();
    if (!selectedUser) return;
    const socket = useAuthStore.getState().socket;

    socket.on("typing", ({ senderId }) => {
      const { selectedUser } = get();
      if (selectedUser?._id.toString() === senderId?.toString()) {
        set({ isTyping: true });
      }
    });
    socket.on("stopTyping", ({ senderId }) => {
      const { selectedUser } = get();
      if (selectedUser?._id.toString() === senderId?.toString()) {
        set({ isTyping: false });
      }
    });
    socket.on("newMessage", (message) => {
      const isMessageSentFromSelectedUser =
        message.senderId.toString() === selectedUser._id.toString();
      if (!isMessageSentFromSelectedUser) return;
      set((state) => ({ messages: [...state.messages, message] }));

      if (isSoundEnabled) {
        notificationSound.currentTime = 0;
        notificationSound
          .play()
          .catch((error) =>
            console.log("notification sound play filed", error),
          );
      }
    });

    socket.on("messageStatusUpdated", ({ messageId, status }) => {
      set((state) => ({
        messages: state.messages.map((m) =>
          m._id === messageId ? { ...m, status } : m,
        ),
      }));
    });
  },

  unSubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;
    socket.off("newMessage");
  },
  seenMessage: (messageId) => {
    if (!messageId) return;
    const socket = useAuthStore.getState().socket;
    if (!socket) return;
    socket.emit("seenMessage", { messageId });
    set((state) => ({
      messages: state.messages.map((m) =>
        m._id === messageId ? { ...m, status: "seen" } : m,
      ),
    }));
  },
}));
