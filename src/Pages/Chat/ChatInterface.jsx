import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Chat interface components/SideBar/SideBar";
import ChatHeader from "../../Components/Chat interface components/ChatHeader/ChatHeader";
import ChatArea from "../../Components/Chat interface components/ChatArea/ChatArea";
import ChatInput from "../../Components/Chat interface components/ChatInput/ChatInput";

const AxamineChatInterface = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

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
      // Sample responses with markdown formatting
      const responses = [
        `# Medical Analysis Response

This is a **test response** for the medical chat interface.

## Key Points:
- Point one with important information
- Point two with **bold emphasis**
- Point three with additional details

### Recommendations:
1. First recommendation
2. Second recommendation
3. Third recommendation

*Note: This is generated for testing purposes only.*`,

        `## Symptom Analysis

Based on your query, here are some considerations:

**Primary Symptoms:**
- Symptom A
- Symptom B
- Symptom C

**Possible Diagnoses:**
1. Diagnosis option 1
2. Diagnosis option 2
3. Diagnosis option 3

> **Important:** This is for testing purposes only. Always consult with a healthcare professional.`,

        `### Lab Results Interpretation

Your query has been received. Here's a sample formatted response:

**Test Parameters:**
- Parameter 1: Normal range
- Parameter 2: Slightly elevated
- Parameter 3: Within limits

**Analysis:**
The results show some interesting patterns that would require further investigation.

*This chat is generated for testing purposes only.*`,
      ];

      const aiResponse = {
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        onNewChat={handleNewChat}
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <ChatHeader onToggle={toggleSidebar} />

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

        /* Markdown styling */
        .prose {
          color: inherit;
        }

        .prose h1, .prose h2, .prose h3 {
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .prose h1 {
          font-size: 1.25rem;
        }

        .prose h2 {
          font-size: 1.125rem;
        }

        .prose h3 {
          font-size: 1rem;
        }

        .prose blockquote {
          border-left: 3px solid #3b82f6;
          padding-left: 1rem;
          margin: 0.5rem 0;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default AxamineChatInterface;
