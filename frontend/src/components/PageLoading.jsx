import React from "react";
import { LoaderIcon } from "lucide-react";

const PageLoading = () => {
  return (
    <div className=" flex items-center justify-center h-screen bg-black">
      <LoaderIcon className=" size-10 animate-spin" />
    </div>
  );
};

export default PageLoading;
