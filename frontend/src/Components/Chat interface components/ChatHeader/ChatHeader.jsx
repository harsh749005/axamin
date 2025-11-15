// chatHeader.jsx

import React from "react";
import { Menu } from "lucide-react"; // Import the Menu icon

const ChatHeader = ({ onToggle }) => {
  return (
    <div className="bg-white px-4 sm:px-6 py-3 flex items-center gap-4 flex-shrink-0 border-b border-gray-200 z-10">
      {/* Hamburger Menu - Visible only on mobile screens */}
      <button
        onClick={onToggle}
        className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Header Title */}
      <div className="grid grid-cols-1 items-center min-w-0">
        <h3 className="text-lg mb-0 sm:text-xl font-semibold text-gray-800 truncate">
          Axamine
        </h3>
        <p className="text-sm text-gray-500">AI Based Medical Assistant</p>
      </div>
    </div>
  );
};

export default ChatHeader;
