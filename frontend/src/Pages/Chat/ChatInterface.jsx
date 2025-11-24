import React, { useState, useEffect, memo } from "react";
import Sidebar from "../../Components/Chat interface components/SideBar/SideBar";
import ChatHeader from "../../Components/Chat interface components/ChatHeader/ChatHeader";
import ChatArea from "../../Components/Chat interface components/ChatArea/ChatArea";
import ChatInput from "../../Components/Chat interface components/ChatInput/ChatInput";
import main from "../../js/gemini.js";
import PatientForm from "../../Components/Patient Form/PatientForm.jsx";

const AxamineChatInterface = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const [showForm, setShowForm] = useState(true);
  const [patientData, setPatientData] = useState(null);
  const [attachedFiles, setAttachedFiles] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- NEW: useEffect to handle the 'Escape' key press ---
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowForm(false); // Close the form
      }
    };

    // Add event listener only when the form is visible
    if (showForm) {
      document.addEventListener("keydown", handleKeyDown);
    }

    // Cleanup: Remove event listener when the form is hidden or component unmounts
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showForm]); // Rerun this effect only when showForm changes

  const handleFormSubmit = (formData) => {
    setPatientData(formData);
    setShowForm(false);
    console.log("Patient data received:", formData);
    // setMessages([
    //   {
    //     text: "Thank you. Based on the information provided, how can I help you today?",
    //     sender: "ai",
    //     timestamp: new Date(),
    //   },
    // ]);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleNewChat = () => {
    setMessages([]);
    setMessage("");
    setShowForm(true);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const handleSuggestionClick = (suggestionText) => {
    setMessage(suggestionText);
  };

  const handleFilesAttached = (files) => {
    setAttachedFiles(files);
  };

  const handleSendMessage = async () => {
    if ((!message.trim() && attachedFiles.length === 0) || isTyping) return;
    const userMessage = {
      text: message,
      sender: "user",
      timestamp: new Date(),
      files: attachedFiles.length > 0 ? attachedFiles.map(f => ({
        name: f.name,
        type: f.type,
        size: f.size,
      })) : [],
    };
    const userMessageText = message || `[Sent ${attachedFiles.length} file(s)]`;
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setAttachedFiles([]);
    setIsTyping(true);
    try {
      const aiResponseText = await main(userMessageText);
      const aiResponse = {
        text: aiResponseText,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error getting AI response:", error);
      const errorResponse = {
        text: "Sorry, I encountered an error. Please try again.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="relative flex h-screen bg-white font-sans overflow-hidden">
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
            onFilesAttached={handleFilesAttached}
          />
        </div>
      </div>
      {showForm && (
        <div
          // style={{
          //   backgroundColor: "rgba(0, 0, 0, 0.6)", // Semi-transparent black
          //   backdropFilter: "blur(5px)", // Blurs the content behind it
          //   WebkitBackdropFilter: "blur(5px)", // For Safari support
          // }}
          className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[5px]"
        >
          <PatientForm
            onFormSubmit={handleFormSubmit}
            onClose={handleCloseForm}
          />
        </div>
      )}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .prose { color: inherit; }
        .prose h1, .prose h2, .prose h3 { margin-top: 0.5rem; margin-bottom: 0.5rem; font-weight: 600; }
        .prose h1 { font-size: 1.25rem; }
        .prose h2 { font-size: 1.125rem; }
        .prose h3 { font-size: 1rem; }
        .prose blockquote { border-left: 3px solid #3b82f6; padding-left: 1rem; margin: 0.5rem 0; font-style: italic; }
      `}</style>
    </div>
  );
};

export default memo(AxamineChatInterface);
