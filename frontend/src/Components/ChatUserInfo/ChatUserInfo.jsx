/**
 * ChatUserInfo Component
 * Display current logged-in user info in chat interface
 */

import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Camera, Edit2 } from "lucide-react";
import { updateProfile } from "firebase/auth";

const ChatUserInfo = () => {
  const { currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentUser?.photoURL);
  const [isUploading, setIsUploading] = useState(false);

  // Get user profile from localStorage
  const userProfile = JSON.parse(
    localStorage.getItem(`user_profile_${currentUser?.uid}`) || "{}"
  );

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result;
        if (dataUrl && currentUser) {
          await updateProfile(currentUser, { photoURL: dataUrl });
          setPreviewUrl(dataUrl);
          localStorage.setItem(`user_photo_${currentUser.uid}`, dataUrl);
          setIsEditing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error updating photo:", error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
      <div className="flex items-start gap-4">
        {/* User Photo */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={currentUser.displayName || "User"}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{currentUser.email?.[0]?.toUpperCase()}</span>
            )}
          </div>
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 cursor-pointer shadow-lg">
              <Camera size={14} />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                disabled={isUploading}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-gray-900">
                {userProfile?.fullName || currentUser.displayName || "Doctor"}
              </h3>
              <p className="text-sm text-gray-600 truncate">
                {currentUser.email}
              </p>
              {userProfile?.role && (
                <p className="text-xs text-blue-600 font-semibold mt-1">
                  {userProfile.role}
                </p>
              )}
              {userProfile?.hospital && (
                <p className="text-xs text-gray-600 mt-1">
                  {userProfile.hospital}
                </p>
              )}
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors"
              title={isEditing ? "Cancel" : "Edit photo"}
            >
              <Edit2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatUserInfo;
