import React from "react";
import { ChevronDown } from "lucide-react";

const ChatHeader = () => {
  return (
    <div className="bg-white px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0 border-b border-gray-100">
      <div className="grid grid-cols-1 items-center min-w-0">
        <div className="">
          <h3 className="text-lg mb-0 sm:text-xl font-normal text-gray-700">
            Axamine
          </h3>
          <p className="text-sm">AI Based Medical Assistant</p>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
