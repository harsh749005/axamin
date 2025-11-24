import React, { memo } from "react";
import ReactMarkdown from "react-markdown";
import logo from "../../../assets/logo.png";
import { useAuth } from "../../../contexts/AuthContext";

const MessageBubble = ({ msg }) => {
  const { currentUser, userProfile } = useAuth();

  // Get user's photo URL from userProfile or Firebase
  const getUserPhotoUrl = () => {
    // First try to get photo from user profile (uploaded profile image)
    if (userProfile?.photoUrl) {
      return userProfile.photoUrl;
    }
    // Then try Firebase photoURL
    if (currentUser?.photoURL) {
      return currentUser.photoURL;
    }
    // Try to get cached photo from localStorage
    if (currentUser?.uid) {
      const cachedPhoto = localStorage.getItem(`user_photo_${currentUser.uid}`);
      if (cachedPhoto) {
        return cachedPhoto;
      }
    }
    return null;
  };

  // Get user's initials for fallback
  const getUserInitial = () => {
    if (currentUser?.displayName) {
      return currentUser.displayName.charAt(0).toUpperCase();
    }
    if (currentUser?.email) {
      return currentUser.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  const userPhotoUrl = getUserPhotoUrl();

  return (
    <div className="flex items-start space-x-3 sm:space-x-4 animate-fadeIn">
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-1 overflow-hidden ${
          msg.sender === "user"
            ? "border-2 border-blue-200"
            : "bg-transparent"
        }`}
      >
        {msg.sender === "user" ? (
          userPhotoUrl ? (
            <img
              src={userPhotoUrl}
              alt="User avatar"
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {getUserInitial()}
              </span>
            </div>
          )
        ) : (
          <img
            src={logo}
            alt="logo"
            className="w-full h-full rounded-full object-contain p-1"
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
          <>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {msg.text}
            </p>
            {msg.files && msg.files.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {msg.files.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full text-xs text-blue-700"
                  >
                    <span>📎 {file.name}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default memo(MessageBubble);
