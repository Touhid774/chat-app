import React, { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import {
  Edit2Icon,
  LogOutIcon,
  Volume2Icon,
  VolumeOffIcon,
} from "lucide-react";
import clickSound from "/sounds/mouse-click.mp3";
import toast from "react-hot-toast";

const ProfileHeader = () => {
  const { logout, authUser, updateProfile, isUpdatingProfile } = useAuthStore();
  const { toggleSound, isSoundEnabled } = useChatStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const fileInputRef = useRef(null);
  const mouseClickSound = new Audio(clickSound);

  const handleUploadImg = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setSelectedImg(previewUrl);

    const formData = new FormData();
    formData.append("profilePic", file);
    await updateProfile(formData);
  };
  const toastId = "update-profile";

  useEffect(() => {
    return () => {
      if (selectedImg) URL.revokeObjectURL(selectedImg);
    };
  }, [selectedImg]);
  useEffect(() => {
    if (isUpdatingProfile) {
      toast.loading("Profile Updating...", { id: toastId });
    } else {
      toast.dismiss(toastId);
    }
  }, [toastId, isUpdatingProfile]);

  return (
    <div className=" p-6 border-b border-slate-700/50">
      <div className=" flex items-center justify-between">
        <div className=" flex items-center gap-3">
          {/* Avater  */}
          <div className="avatar online">
            <button
              className=" size-14 overflow-hidden rounded-full  relative group"
              onClick={() => fileInputRef.current.click()}
            >
              <img
                src={selectedImg || authUser.profilePic || "/avatar.png"}
                alt="User Image"
                className=" size-full object-cover"
              />
              <div className=" absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100  flex items-center justify-center transition-opacity">
                <span className=" text-white text-xs">Change</span>
              </div>
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleUploadImg}
              className=" hidden"
            />
          </div>
          <div>
            <h3 className=" text-slate-200 font-medium text-base max-w-[180px] truncate">
              {authUser.fullName}
            </h3>
            <span className="text-slate-400 text-xs">Online</span>
          </div>
        </div>
        {/* Buttons  */}
        <div className="flex gap-4 items-center">
          {/* LOGOUT BTN  */}
          <button
            className=" text-slate-400 hover:text-slate-200 transition-colors"
            onClick={logout}
          >
            <LogOutIcon className=" size-5" />
          </button>
          {/* SOUND TOGGLE BTN  */}
          <button
            className=" text-slate-400 hover:text-slate-200 transition-colors"
            onClick={() => {
              mouseClickSound.currentTime === 0;
              mouseClickSound
                .play()
                .catch((error) => console.log("Audio play filed", error));
              toggleSound();
            }}
          >
            {isSoundEnabled ? (
              <Volume2Icon className=" size-5" />
            ) : (
              <VolumeOffIcon className=" size-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
