import React from "react";
import {
  Menu,
  Plus,
  Activity,
  FileText,
  Settings,
  MessageSquare,
  Folder,
  Box,
} from "lucide-react";

const Sidebar = ({ isOpen, onToggle, onNewChat }) => {
  const recentChats = [
    // "Symptom Analysis for Patient A",
    // "Lab Results Review - Mr. Smith",
    // "Treatment Plan - Ms. Jones",
    // "Cardiac Assessment - Patient D",
    // "Diagnostic Review - Ms. Wilson",
    // "Follow-up Consultation - Patient B",
    // "Emergency Assessment - Mr. Brown",
    // "Medication Review - Ms. Davis",
    // "Annual Checkup - Patient F",
    // "Radiology Report - Mr. Clark",
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-[5px bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white transition-all duration-300 ease-in-out flex flex-col h-screen border-r rounded-br-2xl rounded-tr-2xl border-gray-200 ${
          isOpen ? "w-80" : "w-0 lg:w-16"
        } ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Sidebar Header */}
          <div
            className={`flex-shrink-0 ${
              isOpen ? "px-4 py-4" : "lg:px-2 lg:py-4"
            }`}
          >
            <div
              className={`flex items-center ${
                isOpen ? "space-x-3" : "lg:justify-center"
              }`}
            >
              <button
                onClick={onToggle}
                className={`${
                  isOpen ? "p-1.5" : "p-2"
                } hover:bg-gray-100 rounded-md transition-all`}
                aria-label="Toggle sidebar"
              >
                <Menu className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* New Chat Button */}
          <div
            className={`flex-shrink-0 ${
              isOpen ? "px-4 pb-3 pt-2" : "lg:px-2 lg:pb-3 lg:pt-2"
            }`}
          >
            {isOpen ? (
              <div className="space-y-1 gap-1">
                <button
                  onClick={onNewChat}
                  className="w-full flex items-center space-x-3 rounded-2xl bg-blue-500 hover:bg-blue-600 px-3 py-2.5 transition-all duration-200 shadow-sm hover:shadow"
                >
                  <Plus className="w-5 h-5 text-white flex-shrink-0" />
                  <span className="font-medium text-sm text-white">
                    New consultation
                  </span>
                </button>
                <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-200 px-3 py-2.5 hover:rounded-2xl transition-all duration-200">
                  <Activity className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm font-medium">Symptom Analysis</span>
                </button>
                <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-200 px-3 py-2.5 hover:rounded-2xl transition-all duration-200">
                  <FileText className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm font-medium">Lab Results</span>
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex flex-col space-y-1">
                <button
                  onClick={onNewChat}
                  className="hidden lg:flex w-full items-center rounded-2xl bg-blue-500 hover:bg-blue-600 justify-center p-2.5  transition-all duration-200 shadow-sm hover:shadow"
                  title="New consultation"
                  aria-label="New consultation"
                >
                  <Plus className="w-5 h-5 text-white" />
                </button>
                <button
                  className="w-full flex items-center justify-center hover:bg-gray-200 p-2.5 hover:rounded-2xl transition-all duration-200"
                  title="Symptom Analysis"
                  aria-label="Symptom Analysis"
                >
                  <Activity className="w-5 h-5 text-blue-600" />
                </button>
                <button
                  className="w-full flex items-center justify-center hover:bg-gray-200 p-2.5 hover:rounded-2xl transition-all duration-200"
                  title="Lab Results"
                  aria-label="Lab Results"
                >
                  <FileText className="w-5 h-5 text-green-600" />
                </button>
              </div>
            )}
          </div>

          {/* Recents Section */}
          {isOpen && (
            <>
              <div className="flex-shrink-0 px-4 pt-4 pb-2">
                <h4 className="font-semibold text-gray-500 uppercase tracking-wider">
                  Recents
                </h4>
              </div>

              {/* Recent Chats - Scrollable */}
              <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
                <div className="space-y-0.5 pb-4">
                  {recentChats.map((chat, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-3 py-2.5 text-gray-700 hover:bg-gray-200 hover:rounded-2xl transition-all duration-200 group"
                    >
                      <span className="text-sm truncate block">{chat}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Spacer for collapsed state */}
          {!isOpen && <div className="flex-1 hidden lg:block" />}

          {/* Bottom Tools Section */}
          <div
            className={`flex-shrink-0 border-t border-gray-200 ${
              isOpen ? "px-4 py-3" : "lg:px-2 lg:py-3"
            }`}
          >
            {isOpen ? (
              <div className="space-y-1">
                <button className="w-full flex items-center space-x-3 text-gray-700 hover:bg-gray-100 px-3 py-2.5 rounded-lg transition-all duration-200">
                  <Settings className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex flex-col space-y-1">
                <button
                  className="w-full flex items-center justify-center hover:bg-gray-100 p-2.5 rounded-lg transition-all duration-200"
                  title="Settings"
                  aria-label="Settings"
                >
                  <Settings className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
