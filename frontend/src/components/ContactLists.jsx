import React, { useEffect } from "react";
import UserLoadingSkeleton from "./UserLoadingSkeleton";
import { useChatStore } from "../store/useChatStore";

const ContactLists = () => {
  const { getAllContact, allContacts, isUsersLoading, setSelectedUser } =
    useChatStore();

  useEffect(() => {
    getAllContact();
  }, [getAllContact]);

  if (isUsersLoading) return <UserLoadingSkeleton />;

  return (
    <>
      {allContacts.map((contact) => (
        <div
          key={contact._id}
          className=" bg-cyan-500/10 p-4 rounded-lg cursor-pointer hover:bg-cyan-500/20 transition-colors"
          onClick={() => setSelectedUser(contact)}
        >
          <div className=" flex items-center gap-4">
            <div className=" avatar online">
              <div className=" size-12 rounded-full">
                <img
                  src={contact.profilePic || "avatar.png"}
                  alt={contact.fullName}
                />
              </div>
            </div>
            <h2 className=" text-slate-200 font-medium truncate">
              {contact.fullName}
            </h2>
          </div>
        </div>
      ))}
    </>
  );
};

export default ContactLists;
