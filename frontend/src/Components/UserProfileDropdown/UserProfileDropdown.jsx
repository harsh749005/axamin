/**
 * UserProfileDropdown Component
 * Displays detailed user profile with photo, email, organization details
 * Allows editing profile picture
 */

import React, { useState, useRef } from "react";
import { User, LogOut, Edit2, Camera, X } from "lucide-react";
import { updateProfile } from "firebase/auth";

const UserProfileDropdown = ({
  currentUser,
  userPhotoUrl,
  photoLoadError,
  onLogout,
  onPhotoUpdate,
  userProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(userPhotoUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);

  // Get user organization and role from props or localStorage
  const profileData = userProfile || JSON.parse(
    localStorage.getItem(`user_profile_${currentUser?.uid}`) || "{}"
  );

  // Get user photo URL - prioritize Firebase photoURL (Google sign-in) over localStorage
  const getUserPhotoUrl = () => {
    // First try Firebase photoURL (for Google sign-in)
    if (currentUser?.photoURL) {
      return currentUser.photoURL;
    }
    // Then try localStorage cached photo
    if (currentUser?.uid) {
      const cachedPhoto = localStorage.getItem(`user_photo_${currentUser.uid}`);
      if (cachedPhoto) {
        return cachedPhoto;
      }
    }
    return previewUrl;
  };

  const displayPhotoUrl = getUserPhotoUrl();

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("File size must be less than 5MB");
      return;
    }

    setIsUploading(true);
    setUploadError("");

    try {
      // Create data URL for preview (works immediately without upload)
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result;
        if (dataUrl) {
          setPreviewUrl(dataUrl);

          // Update Firebase profile with new photo URL
          // Note: This is a local update. For production, upload to Firebase Storage first
          if (currentUser) {
            try {
              await updateProfile(currentUser, {
                photoURL: dataUrl,
              });

              // Cache the new photo URL
              localStorage.setItem(
                `user_photo_${currentUser.uid}`,
                dataUrl
              );

              // Notify parent component
              if (onPhotoUpdate) {
                onPhotoUpdate(dataUrl);
              }

              setIsEditing(false);
              if (import.meta.env.MODE !== "production") {
                console.log("Profile photo updated successfully");
              }
            } catch (error) {
              setUploadError("Failed to update profile photo");
              if (import.meta.env.MODE !== "production") {
                console.error("Profile update error:", error);
              }
            }
          }
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setUploadError("Failed to process image");
      if (import.meta.env.MODE !== "production") {
        console.error("File processing error:", error);
      }
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="absolute right-0 mt-2 w-80 origin-top-right bg-white rounded-xl shadow-2xl z-20 overflow-hidden">
      {/* Profile Header Background */}
      <div className="h-20 bg-gradient-to-r from-blue-400 to-blue-600" />

      {/* Profile Content */}
      <div className="px-4 py-6 relative">
        {/* Profile Photo Section */}
        <div className="flex flex-col items-center -mt-16 mb-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              {displayPhotoUrl && !photoLoadError ? (
                <img
                  src={displayPhotoUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={() => {
                    if (onPhotoUpdate) {
                      onPhotoUpdate(null);
                    }
                  }}
                />
              ) : (
                <span>{currentUser?.email?.[0]?.toUpperCase() || "U"}</span>
              )}
            </div>

            {/* Edit Photo Button */}
            {isEditing && (
              <button
                onClick={triggerFileInput}
                disabled={isUploading}
                className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 shadow-lg disabled:opacity-50"
                title="Change photo"
              >
                <Camera size={16} />
              </button>
            )}

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
              disabled={isUploading}
            />
          </div>

          {/* Edit Mode Toggle */}
          <div className="mt-2 flex gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit2 size={14} /> Edit Photo
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsEditing(false);
                  setPreviewUrl(userPhotoUrl);
                  setUploadError("");
                }}
                className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={14} /> Cancel
              </button>
            )}
          </div>

          {/* Upload Error */}
          {uploadError && (
            <div className="mt-2 text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg text-center">
              {uploadError}
            </div>
          )}

          {/* Uploading Indicator */}
          {isUploading && (
            <div className="mt-2 text-xs text-blue-600">
              Updating photo...
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="text-center mb-4">
          <div className="text-lg font-bold text-gray-900">
            {profileData?.fullName || currentUser?.displayName || currentUser?.email?.split("@")[0] || "User"}
          </div>
          <div className="text-sm text-gray-600">{currentUser?.email}</div>
        </div>

        {/* Organization & Role Info */}
        {(profileData?.hospital || profileData?.role) && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg space-y-2">
            {profileData?.hospital && (
              <div>
                <div className="text-xs text-gray-500 font-semibold">
                  ORGANIZATION
                </div>
                <div className="text-sm text-gray-900">
                  {profileData.hospital}
                </div>
              </div>
            )}
            {profileData?.role && (
              <div>
                <div className="text-xs text-gray-500 font-semibold">
                  SPECIALIZATION
                </div>
                <div className="text-sm text-gray-900">{profileData.role}</div>
              </div>
            )}
            {profileData?.hospitalAddress && (
              <div>
                <div className="text-xs text-gray-500 font-semibold">
                  ADDRESS
                </div>
                <div className="text-sm text-gray-900">
                  {profileData.hospitalAddress}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Profile Links */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <a
            href="/profile"
            className="text-center px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            View Profile
          </a>
          <a
            href="/settings"
            className="text-center px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            Settings
          </a>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default UserProfileDropdown;
