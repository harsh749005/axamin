import React from "react";
import logo from "../../../assets/logo.png";
// import { img } from "motion/react-client";
// Simple Markdown Parser Component
const SimpleMarkdown = ({ text }) => {
  const parseMarkdown = (text) => {
    const lines = text.split("\n");
    const elements = [];
    let key = 0;

    lines.forEach((line, index) => {
      // Bold text with **
      if (line.includes("**")) {
        const parts = line.split("**");
        const formatted = parts.map((part, i) =>
          i % 2 === 1 ? <strong key={`bold-${key++}`}>{part}</strong> : part
        );
        elements.push(
          <p key={`line-${index}`} className="mb-2">
            {formatted}
          </p>
        );
      }
      // Bullet points with •
      else if (line.trim().startsWith("•")) {
        elements.push(
          <li key={`li-${index}`} className="ml-4 mb-1">
            {line.trim().substring(1).trim()}
          </li>
        );
      }
      // Numbered lists
      else if (/^\d+\./.test(line.trim())) {
        const text = line.trim().replace(/^\d+\.\s*/, "");
        elements.push(
          <li key={`num-${index}`} className="ml-4 mb-1">
            {text}
          </li>
        );
      }
      // Empty lines
      else if (line.trim() === "") {
        elements.push(<br key={`br-${index}`} />);
      }
      // Regular text
      else {
        elements.push(
          <p key={`p-${index}`} className="mb-2">
            {line}
          </p>
        );
      }
    });

    return elements;
  };

  return <div className="text-sm leading-relaxed">{parseMarkdown(text)}</div>;
};

const MessageBubble = ({ msg }) => (
  <div className="flex items-start space-x-3 sm:space-x-4 animate-fadeIn">
    <div
      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        msg.sender === "user"
          ? "bg-gradient-to-r from-blue-600 to-blue-700"
          : "bg-transparent"
      }`}
    >
      {msg.sender === "user" ? (
        <span className="text-white text-sm font-medium">D</span>
      ) : (
        // <span className="text-gray-700 font-bold text-sm">A</span>
        <img src={logo} alt="logo" />
      )}
    </div>
    <div
      className={`flex-1 min-w-0 p-3 sm:p-4 rounded-2xl ${
        msg.sender === "user"
          ? "bg-blue-50 text-gray-900"
          : "bg-gray-50 text-gray-800"
      }`}
    >
      {msg.sender === "ai" ? (
        <SimpleMarkdown text={msg.text} />
      ) : (
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {msg.text}
        </p>
      )}
    </div>
  </div>
);

export default MessageBubble;
