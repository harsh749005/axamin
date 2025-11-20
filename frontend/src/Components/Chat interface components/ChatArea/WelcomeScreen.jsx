import React, { memo } from "react";
import {
  Menu,
  Plus,
  Activity,
  FileText,
  Settings,
  MessageSquare,
  Folder,
  Box,
  Brain,
  Calendar,
} from "lucide-react";

const SuggestionCard = ({ icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white border-2 border-gray-200  hover:border-blue-300 hover:shadow-lg p-4 sm:p-6 text-left transition-all duration-200 group"
    style={{ borderRadius: "12px" }}
  >
    <div className="mb-3">{icon}</div>
    <p className="text-gray-800 text-sm font-medium leading-relaxed">{text}</p>
  </button>
);

const WelcomeScreen = ({ onSuggestionClick }) => (
  <div className="flex flex-col items-center justify-center h-full px-4 py-8">
    <div className="text-center mb-8 sm:mb-12 max-w-2xl">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-gray-800 mb-4">
        <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
          Hello, Doctor
        </span>
      </h1>
      <p className="text-gray-600 text-base sm:text-lg">
        Want to try out a few things?
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-6xl">
      <SuggestionCard
        icon={
          <Activity className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
        }
        text="Analyze patient symptoms and suggest possible diagnoses"
        onClick={() =>
          onSuggestionClick(
            "Analyze patient symptoms and suggest possible diagnoses"
          )
        }
      />
      <SuggestionCard
        icon={
          <FileText className="w-6 h-6 text-green-600 group-hover:scale-110 transition-transform" />
        }
        text="Interpret lab results and identify abnormalities"
        onClick={() =>
          onSuggestionClick("Interpret lab results and identify abnormalities")
        }
      />
      <SuggestionCard
        icon={
          <Brain className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform" />
        }
        text="Review imaging studies and provide insights"
        onClick={() =>
          onSuggestionClick("Review imaging studies and provide insights")
        }
      />
      <SuggestionCard
        icon={
          <Calendar className="w-6 h-6 text-orange-600 group-hover:scale-110 transition-transform" />
        }
        text="Develop treatment plans and recommendations"
        onClick={() =>
          onSuggestionClick("Develop treatment plans and recommendations")
        }
      />
    </div>
  </div>
);

export default memo(WelcomeScreen);
