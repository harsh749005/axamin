import React, { useRef, useEffect } from "react";
import { Send } from "lucide-react";

const ChatInput = ({ message, setMessage, handleSendMessage, disabled }) => {
  const textareaRef = useRef(null);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  return (
    <div className="p-4 flex-shrink-0 border-t border-gray-100">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-gray-50 rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
          <div className="flex items-end gap-2 px-4 py-3">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask Axamine..."
              disabled={disabled}
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 resize-none focus:outline-none text-sm leading-6 max-h-52"
              rows="1"
              style={{ resize: "none" }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || disabled}
              className={`ml-2 p-2 rounded-full transition-all flex-shrink-0 ${
                message.trim() && !disabled
                  ? "bg-blue-600 text-white rounded hover:bg-blue-700"
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
