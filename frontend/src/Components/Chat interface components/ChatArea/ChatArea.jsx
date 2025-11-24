import React, { useRef, useEffect, memo } from "react";
import WelcomeScreen from "./WelcomeScreen";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypeIndicator";
const ChatArea = ({ messages, isTyping, onSuggestionClick }) => {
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
            <MessageBubble key={index} msg={msg} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messageEndRef} />
        </div>
      )}
    </div>
  );
};

export default memo(ChatArea);
