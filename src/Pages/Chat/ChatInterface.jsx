import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  Plus,
  Send,
  Mic,
  Stethoscope,
  Settings,
  FileText,
  Activity,
  Brain,
  Calendar,
  Maximize2,
  MoreVertical,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ChatInterface() {
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const messageEndRef = useRef(null);
  const textareaRef = useRef(null);

  const recentChats = [
    "Patient Diagnosis Review - Case #1234",
    "X-Ray Analysis - Chest Scan",
  ];

  // Effect for handling window resize and mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Effect for auto-scrolling to the latest message
  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Effect for auto-resizing the textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  // -------------------------------------------------------------------
  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      text: message,
      sender: "user",
      timestamp: new Date(),
    };

    // const currentMessage = message;

    // Add user message AND an empty placeholder for the AI's streaming response
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    return "backend not connected yet...";
  };
  // -------------------------------------------------------------------

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`${isSidebarOpen ? "w-72" : "w-0"} ${
          isMobile ? "absolute inset-y-0 left-0 z-50" : "relative"
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col overflow-hidden`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900">Axamine</span>
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <button
            onClick={() => {
              setMessages([]);
              setMessage("");
            }}
            className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 p-3 transition-colors group"
          >
            <div className="p-2 bg-gray-100 group-hover:bg-gray-200 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
            </div>
            <span className="font-medium">New consultation</span>
            <Maximize2 className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Medical Tools Section */}
        <div className="px-4 pb-4">
          <div className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Medical Tools
          </div>
          <div className="space-y-1">
            <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors text-sm">
              <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                <Activity className="w-3 h-3 text-blue-600" />
              </div>
              <span>Symptom Analysis</span>
            </button>
            <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors text-sm">
              <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                <FileText className="w-3 h-3 text-green-600" />
              </div>
              <span>Lab Results</span>
            </button>
          </div>
        </div>

        {/* Recent Chats */}
        <div className="flex-1 overflow-y-auto px-4">
          <div className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Recent
          </div>
          <div className="space-y-1">
            {recentChats.map((chat, index) => (
              <button
                key={index}
                className="w-full text-left p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm group"
              >
                <div className="flex items-center justify-between">
                  <span className="truncate pr-2">{chat}</span>
                  <MoreVertical className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-100">
          <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors text-sm">
            <Settings className="w-4 h-4" />
            <span>Settings and help</span>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobile && isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {!isSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Menu className="w-5 h-5 text-gray-600" />
                </button>
              )}
              <div className="flex items-center space-x-2">
                <span className="text-xl font-normal text-gray-900">
                  Axamine
                </span>
                <div className="hidden sm:flex items-center space-x-1 text-sm text-gray-500">
                  <span>•</span>
                  <span>Medical AI Assistant</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">D</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto bg-white">
          {messages.length === 0 ? (
            // Welcome Screen
            <div className="flex flex-col items-center justify-center min-h-full px-4 py-8">
              <div className="text-center mb-12 max-w-2xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-gray-800 mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                    Hello, Doctor
                  </span>
                </h1>
                <p className="text-gray-600 text-lg sm:text-xl">
                  Want to try out a few things?
                </p>
              </div>

              {/* Suggestion Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl px-4">
                <button className="bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg rounded-2xl p-6 text-left transition-all duration-200 group">
                  <Activity className="w-6 h-6 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    Analyze patient symptoms and suggest possible diagnoses
                  </p>
                </button>
                <button className="bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg rounded-2xl p-6 text-left transition-all duration-200 group">
                  <FileText className="w-6 h-6 text-green-600 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    Interpret lab results and identify abnormalities
                  </p>
                </button>
                <button className="bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg rounded-2xl p-6 text-left transition-all duration-200 group">
                  <Brain className="w-6 h-6 text-purple-600 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    Review imaging studies and provide insights
                  </p>
                </button>
                <button className="bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg rounded-2xl p-6 text-left transition-all duration-200 group">
                  <Calendar className="w-6 h-6 text-orange-600 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    Develop treatment plans and recommendations
                  </p>
                </button>
              </div>
            </div>
          ) : (
            // Messages Area
            <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
              {messages.map((msg, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700"
                        : "bg-gray-100"
                    }`}
                  >
                    {msg.sender === "user" ? (
                      <span className="text-white text-sm font-medium">D</span>
                    ) : (
                      <Stethoscope className="w-4 h-4 text-gray-700" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 prose prose-sm max-w-none">
                    {/* Render message text using ReactMarkdown */}
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gray-50 rounded-3xl border border-gray-200 focus-within:border-blue-500 focus-within:shadow-sm transition-all">
              <div className="flex items-end space-x-3 p-4 gap-3">
                <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                  <Plus className="w-5 h-5" />
                </button>
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask Axamine..."
                  className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 resize-none focus:outline-none min-h-[24px] max-h-32 text-sm leading-6"
                  rows="1"
                />
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Mic className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    className={`p-2 rounded-lg transition-colors ${
                      message.trim()
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
