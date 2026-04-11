import React, { useRef, useState } from "react";
import useKeyboardSound from "../hooks/useKeyboardHooks";
import { useChatStore } from "../store/useChatStore";
import toast from "react-hot-toast";
import { ImageIcon, SendIcon, XIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const MessageInput = () => {
  const { playRaandomKeyStrokeSound } = useKeyboardSound();
  const [text, setText] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const { isSoundEnabled, sendMessage } = useChatStore();

  const typingTimoutRef = useRef(null);

  const handleTypingMessage = (e) => {
    setText(e.target.value);

    if (isSoundEnabled) playRaandomKeyStrokeSound();

    const socket = useAuthStore.getState().socket;
    const selectedUser = useChatStore.getState().selectedUser;

    if (!socket || !selectedUser?._id) return;

    socket.emit("typing", { receiverId: selectedUser._id });

    if (typingTimoutRef.current) clearTimeout(typingTimoutRef.current);
    typingTimoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", { receiverId: selectedUser._id });
    }, 1000);
  };
  const handdleSendMessage = (e) => {
    e.preventDefault();
    if (!text.trim() && !selectedFile) return;
    if (isSoundEnabled) playRaandomKeyStrokeSound();

    const formData = new FormData();
    formData.append("text", text.trim());
    if (selectedFile) formData.append("chatImage", selectedFile);
    sendMessage(formData);
    setText("");
    setPreviewImage(null);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      return toast.error("Please select a valid image file");
    }
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    setSelectedFile(file);
  };
  const handleRemoveImage = () => {
    setPreviewImage(null);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  return (
    <div className=" p-4 border-t border-slate-700/20">
      {previewImage && (
        <div className=" max-w-3xl mx-auto flex items-center mb-3">
          <div className=" relative">
            <img
              src={previewImage}
              alt="Preview"
              className=" w-20 h-20 rounded-lg object-cover border border-slate-700"
            />

            <button
              className=" absolute -top-2 -right- w-6 h-6  rounded-full bg-slate-800 flex items-center justify-center text-slate-200 hover:bg-slate-400"
              onClick={handleRemoveImage}
              type="button"
            >
              <XIcon className=" w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handdleSendMessage}
        className=" max-w-3xl mx-auto flex space-x-4"
      >
        <input
          type="text"
          value={text}
          onChange={handleTypingMessage}
          className=" flex-1 bg-slate-800/50 border text-slate-200 border-slate-700/20  rounded-lg py-2 px-4 "
          placeholder=" Type Your Message..."
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={` bg-slate-800/50 text-slate-400 hover:text-slate-200 rounded-lg px-4 ${previewImage ? " text-cyan-400" : ""}`}
        >
          <ImageIcon className=" w-5 h-5" />
        </button>
        <button
          type="submit"
          disabled={!text.trim() && !selectedFile}
          className=" bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg text-white px-4 py-2 font-medium  hover:from-cyan-600 hover:to-cyan-700 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
