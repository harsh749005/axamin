import React from "react";
import { Menu, Plus, Activity, FileText, Settings, Edit3 } from "lucide-react";

const Sidebar = ({ isOpen, onToggle, onNewChat }) => {
  const recentChats = [
    "Symptom Analysis for Patient A",
    "Lab Results Review - Mr. Smith",
    "Treatment Plan - Ms. Jones",
    "Cardiac Assessment - Patient D",
    "Diagnostic Review - Ms. Wilson",
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white transition-all duration-300 ease-in-out flex flex-col h-screen ${
          isOpen ? "w-64" : "w-0 lg:w-16"
        } ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div
          className={`flex flex-col h-full ${
            isOpen ? "px-3 py-4" : "lg:px-2 lg:py-4"
          } overflow-hidden`}
        >
          {/* Sidebar Header */}
          <div
            className={`flex items-center mb-6 ${
              isOpen ? "justify-between px-1" : "lg:justify-center"
            }`}
          >
            <button
              onClick={onToggle}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* New Chat Button */}
          {isOpen ? (
            <button
              onClick={onNewChat}
              className="w-full flex items-center justify-start space-x-3 bg-blue-500 hover:bg-blue-600 px-4 py-3 rounded-full transition-colors mb-6"
            >
              <Plus className="w-5 h-5 text-white" />
              <span className="font-medium text-sm text-white">
                New consultation
              </span>
            </button>
          ) : (
            <button
              onClick={onNewChat}
              className="hidden lg:flex w-full items-center bg-blue-500 hover:bg-blue-600 justify-center p-3 rounded-full transition-colors mb-6"
              title="New consultation"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          )}

          {/* Recent Chats - Scrollable */}
          {isOpen && (
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <div className="space-y-1">
                {recentChats.map((chat, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors group"
                  >
                    <span className="text-sm truncate block">{chat}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Medical Tools Section - Collapsed */}
          {isOpen ? (
            <div className="mt-auto pt-4 border-t border-gray-200">
              <div className="space-y-1 mb-3">
                <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg transition-colors">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="text-sm">Symptom Analysis</span>
                </button>
                <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg transition-colors">
                  <FileText className="w-5 h-5 text-green-600" />
                  <span className="text-sm">Lab Results</span>
                </button>
              </div>

              {/* Settings */}
              <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 px-4 py-3 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
                <span className="text-sm">Settings</span>
              </button>
            </div>
          ) : (
            <div className="hidden lg:flex flex-col mt-auto pt-4 space-y-2">
              <button
                className="w-full flex items-center justify-center hover:bg-gray-100 p-3 rounded-lg transition-colors"
                title="Symptom Analysis"
              >
                <Activity className="w-5 h-5 text-blue-600" />
              </button>
              <button
                className="w-full flex items-center justify-center hover:bg-gray-100 p-3 rounded-lg transition-colors"
                title="Lab Results"
              >
                <FileText className="w-5 h-5 text-green-600" />
              </button>
              <button
                className="w-full flex items-center justify-center hover:bg-gray-100 p-3 rounded-lg transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
