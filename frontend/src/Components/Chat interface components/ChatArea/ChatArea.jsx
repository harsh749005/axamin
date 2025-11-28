import React, { useRef, useEffect, memo } from "react";
import WelcomeScreen from "./WelcomeScreen";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypeIndicator";
import AttachmentPreview from "./AttachmentPreview";

const ChatArea = ({ messages, isTyping, onSuggestionClick, onRemoveAttachment }) => {
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto" aria-live="polite" aria-atomic="true">
      {messages.length === 0 ? (
        <WelcomeScreen onSuggestionClick={onSuggestionClick} />
      ) : (
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          {messages.map((msg, index) => (
            <div key={index}>
              {msg.sender === "user" && msg.files && msg.files.length > 0 && (
                <div className="flex mb-3">
                  <div className="ml-13">
                    <AttachmentPreview
                      attachments={msg.files}
                      // onRemove={(fileIndex) => onRemoveAttachment(index, fileIndex)}
                    />
                  </div>
                </div>
              )}
              <MessageBubble msg={msg} />
            </div>
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messageEndRef} />
        </div>
      )}
    </div>
  );
};

export default memo(ChatArea);
