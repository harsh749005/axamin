import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../../utils/firebase";
import Header from "../../Components/Header/Header";
import { User, Mail, Building, MapPin, Stethoscope, Camera, Save, X } from "lucide-react";

const ProfilePage = () => {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [photoLoadError, setPhotoLoadError] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    hospital: "",
    hospitalAddress: "",
    role: ""
  });
  const [successMessage, setSuccessMessage] = useState("");
  const fileInputRef = useRef(null);

  // Get user organization and role from props or localStorage
  const profileData = userProfile || JSON.parse(
    localStorage.getItem(`user_profile_${currentUser?.uid}`) || "{}"
  );

  // Initialize form data
  useEffect(() => {
    if (currentUser) {
      setFormData({
        fullName: profileData?.fullName || currentUser?.displayName || currentUser?.email?.split("@")[0] || "",
        email: currentUser?.email || "",
        hospital: profileData?.hospital || "",
        hospitalAddress: profileData?.hospitalAddress || "",
        role: profileData?.role || ""
      });
      
      // Set photo URL - prioritize Firebase photoURL (Google sign-in) over localStorage
      if (currentUser.photoURL) {
        setPreviewUrl(currentUser.photoURL);
      } else {
        const cachedPhoto = localStorage.getItem(`user_photo_${currentUser.uid}`);
        if (cachedPhoto) {
          setPreviewUrl(cachedPhoto);
        }
      }
    }
  }, [currentUser, profileData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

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
    setSuccessMessage("");

    try {
      // Create data URL for preview (works immediately without upload)
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result;
        if (dataUrl) {
          setPreviewUrl(dataUrl);

          // Update Firebase profile with new photo URL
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

              setSuccessMessage("Profile photo updated successfully");
            } catch (error) {
              setUploadError("Failed to update profile photo");
              console.error("Profile update error:", error);
            }
          }
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setUploadError("Failed to process image");
      console.error("File processing error:", error);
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

  const handleSave = async () => {
    try {
      // In a real app, you would send this data to your backend
      // For now, we'll just save to localStorage to simulate persistence
      const profileData = {
        fullName: formData.fullName,
        hospital: formData.hospital,
        hospitalAddress: formData.hospitalAddress,
        role: formData.role,
        uid: currentUser?.uid
      };
      
      localStorage.setItem(
        `user_profile_${currentUser?.uid}`,
        JSON.stringify(profileData)
      );
      
      setSuccessMessage("Profile updated successfully");
      setIsEditing(false);
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      setUploadError("Failed to update profile");
      console.error("Profile update error:", error);
    }
  };

  const handleCancel = () => {
    // Reset form to original values
    setFormData({
      fullName: profileData?.fullName || currentUser?.displayName || currentUser?.email?.split("@")[0] || "",
      email: currentUser?.email || "",
      hospital: profileData?.hospital || "",
      hospitalAddress: profileData?.hospitalAddress || "",
      role: profileData?.role || ""
    });
    setIsEditing(false);
    setUploadError("");
    setSuccessMessage("");
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please sign in to view your profile</p>
          <button
            onClick={() => navigate("/signin")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Header />
      
      <div className="pt-20 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 h-24 sm:h-32 relative">
              <div className="absolute -bottom-12 left-4 sm:left-8">
                <div className="relative">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-2xl sm:text-4xl shadow-lg">
                    {previewUrl && !photoLoadError ? (
                      <img
                        src={previewUrl}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={() => setPhotoLoadError(true)}
                      />
                    ) : (
                      <span>{formData?.fullName?.[0]?.toUpperCase() || currentUser?.email?.[0]?.toUpperCase() || "U"}</span>
                    )}
                  </div>
                  
                  {isEditing && (
                    <button
                      onClick={triggerFileInput}
                      disabled={isUploading}
                      className="absolute bottom-1 sm:bottom-2 right-1 sm:right-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-1.5 sm:p-2 shadow-lg disabled:opacity-50"
                      title="Change photo"
                    >
                      <Camera size={14} className="sm:block hidden" />
                      <Camera size={12} className="sm:hidden block" />
                    </button>
                  )}
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                    disabled={isUploading}
                  />
                </div>
              </div>
            </div>
            
            {/* Profile Content */}
            <div className="pt-16 sm:pt-20 px-4 sm:px-8 pb-6 sm:pb-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {formData.fullName || "User Profile"}
                  </h1>
                  <p className="text-gray-600 text-sm sm:text-base">{formData.email}</p>
                </div>
                
                <div className="flex gap-2">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <User size={14} className="sm:block hidden" />
                      <User size={12} className="sm:hidden block" />
                      <span className="hidden sm:block">Edit Profile</span>
                      <span className="sm:hidden">Edit</span>
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        <Save size={14} className="sm:block hidden" />
                        <Save size={12} className="sm:hidden block" />
                        <span className="hidden sm:block">Save</span>
                        <span className="sm:hidden">Save</span>
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                      >
                        <X size={14} className="sm:block hidden" />
                        <X size={12} className="sm:hidden block" />
                        <span className="hidden sm:block">Cancel</span>
                        <span className="sm:hidden">Cancel</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Success/Error Messages */}
              {successMessage && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-700">{successMessage}</p>
                </div>
              )}
              
              {uploadError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700">{uploadError}</p>
                </div>
              )}
              
              {isUploading && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-700">Updating photo...</p>
                </div>
              )}
              
              {/* Profile Information */}
              <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {/* Personal Information */}
                <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-900">{formData.fullName || "Not provided"}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <div className="flex items-center gap-2">
                        <Mail className="text-gray-500" size={16} />
                        <p className="text-gray-900 text-sm">{formData.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Professional Information */}
                <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Hospital/Clinic</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="hospital"
                          value={formData.hospital}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <div className="flex items-center gap-2">
                          <Building className="text-gray-500" size={16} />
                          <p className="text-gray-900 text-sm">{formData.hospital || "Not provided"}</p>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="role"
                          value={formData.role}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <div className="flex items-center gap-2">
                          <Stethoscope className="text-gray-500" size={16} />
                          <p className="text-gray-900 text-sm">{formData.role || "Not provided"}</p>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                      {isEditing ? (
                        <textarea
                          name="hospitalAddress"
                          value={formData.hospitalAddress}
                          onChange={handleInputChange}
                          rows="2"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <div className="flex items-start gap-2">
                          <MapPin className="text-gray-500 mt-0.5" size={16} />
                          <p className="text-gray-900 text-sm">{formData.hospitalAddress || "Not provided"}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;