// chatHeader.jsx

import React, { useState, useRef, useEffect } from "react";
import { Menu, LogOut } from "lucide-react"; // Import the Menu icon
import { useAuth } from "../../../contexts/AuthContext";
import { logout } from "../../../utils/authHelpers";
import { useNavigate } from "react-router-dom";
import UserProfileDropdown from "../../UserProfileDropdown/UserProfileDropdown";

const ChatHeader = ({ onToggle }) => {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userPhotoUrl, setUserPhotoUrl] = useState(null);
  const [photoLoadError, setPhotoLoadError] = useState(false);
  const profileRef = useRef(null);

  // Update photo URL and sync with localStorage
  useEffect(() => {
    if (!currentUser) {
      setUserPhotoUrl(null);
      setPhotoLoadError(false);
      return;
    }

    if (currentUser.photoURL) {
      const cachedPhoto = localStorage.getItem(`user_photo_${currentUser.uid}`);
      if (cachedPhoto && cachedPhoto === currentUser.photoURL) {
        setUserPhotoUrl(cachedPhoto);
        setPhotoLoadError(false);
      } else if (currentUser.photoURL) {
        setUserPhotoUrl(currentUser.photoURL);
        setPhotoLoadError(false);
        localStorage.setItem(`user_photo_${currentUser.uid}`, currentUser.photoURL);
      }
    } else {
      setUserPhotoUrl(null);
    }
  }, [currentUser]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      setIsProfileOpen(false);
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handlePhotoUpdate = () => {
    // Photo will be updated by AuthContext hook
    setIsProfileOpen(false);
  };

  const getUserInitial = () => {
    if (currentUser?.displayName) {
      return currentUser.displayName.charAt(0).toUpperCase();
    }
    if (currentUser?.email) {
      return currentUser.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <div className="bg-white px-4 sm:px-6 py-3 flex items-center justify-between gap-4 flex-shrink-0 border-b border-gray-200 z-10">
      {/* Left Section - Hamburger and Title */}
      <div className="flex items-center gap-4 min-w-0">
        {/* Hamburger Menu - Visible only on mobile screens */}
        <button
          onClick={onToggle}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Header Title */}
        <div className="grid grid-cols-1 items-center min-w-0">
          <h3 className="text-lg mb-0 sm:text-xl font-semibold text-gray-800 truncate">
            Axamine
          </h3>
          <p className="text-sm text-gray-500">AI Based Medical Assistant</p>
        </div>
      </div>

      {/* Right Section - User Profile */}
      {currentUser && (
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="User profile"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 overflow-hidden">
              {userPhotoUrl && !photoLoadError ? (
                <img
                  src={userPhotoUrl}
                  alt="User avatar"
                  className="w-full h-full object-cover"
                  onError={() => setPhotoLoadError(true)}
                />
              ) : (
                <span className="text-white text-sm font-medium">
                  {getUserInitial()}
                </span>
              )}
            </div>
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <UserProfileDropdown
              currentUser={currentUser}
              userPhotoUrl={userPhotoUrl}
              photoLoadError={photoLoadError}
              onLogout={handleLogout}
              onPhotoUpdate={handlePhotoUpdate}
              userProfile={userProfile}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ChatHeader;
