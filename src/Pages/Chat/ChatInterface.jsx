import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Chat interface components/SideBar/SideBar";
import ChatHeader from "../../Components/Chat interface components/ChatHeader/ChatHeader";
import ChatArea from "../../Components/Chat interface components/ChatArea/ChatArea";
import ChatInput from "../../Components/Chat interface components/ChatInput/ChatInput";

const AxamineChatInterface = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNewChat = () => {
    setMessages([]);
    setMessage("");
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const handleSuggestionClick = (suggestionText) => {
    setMessage(suggestionText);
  };

  const handleSendMessage = async () => {
    if (!message.trim() || isTyping) return;

    const userMessage = {
      text: message,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        "Based on the symptoms you've described, here are my initial observations:\n\n• **Symptom Assessment**: The presentation suggests we should conduct further evaluation\n• **Recommended Tests**: Consider ordering relevant laboratory studies\n• **Next Steps**: Monitor the patient closely and reassess\n\nWould you like me to elaborate on any specific aspect?",
        "I've analyzed the information provided. Here are key considerations:\n\n1. **Primary Concern**: The symptoms warrant immediate attention\n2. **Differential Diagnosis**: Multiple conditions should be considered\n3. **Treatment Approach**: A comprehensive care plan is recommended\n\nWhat additional details can I help you with?",
        "Thank you for that information. Let me provide some insights:\n\n• This presentation is consistent with several possible conditions\n• Further diagnostic workup would be beneficial\n• Patient monitoring and follow-up are essential\n\nShall we discuss specific treatment options?",
      ];

      const aiResponse = {
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onNewChat={handleNewChat}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <ChatHeader isSidebarOpen={isSidebarOpen} />

        {/* Chat Container */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden">
          <ChatArea
            messages={messages}
            isTyping={isTyping}
            onSuggestionClick={handleSuggestionClick}
          />
          <ChatInput
            message={message}
            setMessage={setMessage}
            handleSendMessage={handleSendMessage}
            disabled={isTyping}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thumb-gray-300::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 3px;
        }

        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default AxamineChatInterface;
