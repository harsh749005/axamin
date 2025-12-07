import React, { useState, useEffect, memo } from "react";
import Sidebar from "../../Components/Chat interface components/SideBar/SideBar";
import ChatHeader from "../../Components/Chat interface components/ChatHeader/ChatHeader";
import ChatArea from "../../Components/Chat interface components/ChatArea/ChatArea";
import ChatInput from "../../Components/Chat interface components/ChatInput/ChatInput";
import main from "../../js/gemini.js";
import PatientForm from "../../Components/Patient Form/PatientForm.jsx";
import axios from "axios";
const AxamineChatInterface = () => {
  const [message, setMessage] = useState("");
  
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const [patientFormData, setPatientFormData] = useState(null);
  
  // Logic for Modal Visibility
  const [showForm, setShowForm] = useState(true); 

  // --- NEW: State to pass form data to ChatInput ---
  const [pendingFormAttachment, setPendingFormAttachment] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle 'Escape' key to close form
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowForm(false);
      }
    };
    if (showForm) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showForm]);


  // --- UPDATED: Handle Form Submission ---
  const handleFormSubmit = (formData) => {
    setShowForm(false);
    console.log("Patient data received:", formData);
    setPatientFormData(formData);

    // Instead of adding a message immediately, we create an attachment object
    // and pass it to ChatInput so the user can see it before sending.
    const newFormAttachment = {
        id: Date.now(),
        type: 'form',
        name: 'Patient Data', // or formData.name or similar
        data: formData
    };
    
    setPendingFormAttachment(newFormAttachment);
  };

  const handleOpenFormRequest = () => {
    setShowForm(true);
  };

  const handleClearPendingForm = () => {
    setPendingFormAttachment(null);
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

  // Used if you need to track files in parent state (optional depending on ChatInput)
  const [attachedFiles, setAttachedFiles] = useState([]);
  const handleFilesAttached = (files) => {
    setAttachedFiles(files);
  };

  const handleSendMessage = async (filesParam = null) => {
    const filesToUse = filesParam ?? attachedFiles;
  
    if ((!message.trim() && (!filesToUse || filesToUse.length === 0)) || isTyping) return;
  
    const newMessage = {
      text: message,
      sender: "user",
      timestamp: new Date(),
      files: filesToUse && filesToUse.length > 0 ? filesToUse : undefined,
    };
    console.log("newMessage", newMessage);
  
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setAttachedFiles([]);
  
    setIsTyping(true);
    try {
      const authToken = localStorage.getItem("token");
      const messageToSend = message?.trim() || `[Sent ${filesToUse?.length ?? 0} file(s)]`;
      
      // Encode the message properly for URL
      const encodedMessage = encodeURIComponent(messageToSend);
      
      console.log("messageToSend", messageToSend);
  
      let response;
      
      // Handle image analysis with files
      if (filesToUse && filesToUse.length > 0) {
        // Create FormData and append files
        const formData = new FormData();
        
        filesToUse.forEach((file) => {
          formData.append('images', file); // Append each file with 'images' key
        });
        
        // Optionally append text query in FormData too
        formData.append('text_query', messageToSend);
        
        console.log("FormData prepared with", filesToUse.length, "files");
  
        const imageURL = `https://gate-server-new.salmonsmoke-2ff84997.centralindia.azurecontainerapps.io/chat/image-analysis?text_query=${encodedMessage}`;
        
        response = await fetch(imageURL, {
          method: "POST",
          headers: {
            // DON'T include Content-Type for FormData - browser sets it automatically
            Authorization: `Bearer ${authToken}`,
          },
          body: formData, // Send FormData directly
        });
      } else {
        // Handle text-only chat
        const chatURL = `https://gate-server-new.salmonsmoke-2ff84997.centralindia.azurecontainerapps.io/chat/?message=${encodedMessage}`;
        
        response = await fetch(chatURL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({ message: messageToSend }),
        });
      }
  
      console.log("Response status:", response.status);
  
      // Check if response is ok
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }
  
      // Get the response text first
      const responseText = await response.text();
      console.log("Raw response:", responseText);
  
      // Check if response is empty
      if (!responseText) {
        throw new Error("Empty response from server");
      }
  
      // Try to parse JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        console.error("Response text:", responseText);
        throw new Error("Invalid JSON response from server");
      }
  
      console.log("Parsed data:", data);
  
      // Add AI response to messages
      if (data.response) {
        setMessages((prev) => [
          ...prev,
          {
            text: data.response,
            sender: "ai",
            timestamp: new Date(),
            files: [],
          },
        ]);
      }
  
    } catch (error) {
      console.error("Error getting AI response:", error);
      setMessages((prev) => [
        ...prev,
        {
          text: `Sorry, I encountered an error: ${error.message}. Please try again.`,
          sender: "ai",
          timestamp: new Date(),
          files: [],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRemoveAttachment = (messageIndex, fileIndex) => {
    setMessages((prevMessages) => {
      const newMessages = [...prevMessages];
      const messageToUpdate = { ...newMessages[messageIndex] };
      const updatedFiles = [...messageToUpdate.files];
      updatedFiles.splice(fileIndex, 1);
      messageToUpdate.files = updatedFiles;
      newMessages[messageIndex] = messageToUpdate;
      return newMessages;
    });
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
            onRemoveAttachment={handleRemoveAttachment}
          />
          
          {/* --- Pass Props to ChatInput --- */}
          <ChatInput
            message={message}
            setMessage={setMessage}
            handleSendMessage={handleSendMessage}
            disabled={isTyping}
            onFilesAttached={handleFilesAttached}
            
            // New Form Props
            onOpenForm={handleOpenFormRequest}
            formAttachment={pendingFormAttachment}
            onFormConsumed={handleClearPendingForm}
          />
        </div>
      </div>
      
      {showForm && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[5px]">
          <div className="w-full max-w-md sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <PatientForm
              onFormSubmit={handleFormSubmit}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default memo(AxamineChatInterface);
