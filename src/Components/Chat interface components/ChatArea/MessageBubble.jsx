import React from "react";
import ReactMarkdown from "react-markdown";
import logo from "../../../assets/logo.png";

const MessageBubble = ({ msg }) => (
  <div className="flex items-start space-x-3 sm:space-x-4 animate-fadeIn">
    <div
      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
        msg.sender === "user"
          ? "bg-gradient-to-r from-blue-600 to-blue-700"
          : "bg-transparent"
      }`}
    >
      {msg.sender === "user" ? (
        <span className="text-white text-sm font-medium">D</span>
      ) : (
        <img
          src={logo}
          alt="logo"
          className="w-8 h-8 rounded-full object-contain"
        />
      )}
    </div>
    <div
      className={`flex-1 min-w-0 p-3 sm:p-4 rounded-2xl ${
        msg.sender === "user"
          ? "bg-blue-50 text-gray-900"
          : "bg-transparent text-gray-800 pt-0"
      }`}
    >
      {msg.sender === "ai" ? (
        <div className="prose prose-sm max-w-none">
          <ReactMarkdown
            components={{
              p: ({ children }) => (
                <p className="mb-2 leading-relaxed">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc ml-4 mb-2">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal ml-4 mb-2">{children}</ol>
              ),
              li: ({ children }) => <li className="mb-1">{children}</li>,
              strong: ({ children }) => (
                <strong className="font-semibold">{children}</strong>
              ),
              code: ({ children }) => (
                <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre className="bg-gray-100 p-2 rounded overflow-x-auto mb-2">
                  {children}
                </pre>
              ),
            }}
          >
            {msg.text}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {msg.text}
        </p>
      )}
    </div>
  </div>
);

export default MessageBubble;
