import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Header from "../../Components/Header/Header";
import { Bell, Shield, Palette, Globe, Lock, Mail, Save } from "lucide-react";

const SettingsPage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("account");
  const [formData, setFormData] = useState({
    // Account settings
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    emailNotifications: true,
    smsNotifications: false,
    // Preferences
    theme: "light",
    language: "en",
    // Privacy
    profileVisibility: "private",
    dataSharing: false
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Initialize form data from localStorage if available
  useEffect(() => {
    if (currentUser) {
      const savedSettings = localStorage.getItem(`user_settings_${currentUser.uid}`);
      if (savedSettings) {
        setFormData(prev => ({
          ...prev,
          ...JSON.parse(savedSettings)
        }));
      }
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSave = async () => {
    try {
      // In a real app, you would send this data to your backend
      // For now, we'll just save to localStorage to simulate persistence
      if (currentUser) {
        localStorage.setItem(
          `user_settings_${currentUser.uid}`,
          JSON.stringify(formData)
        );
      }
      
      setSuccessMessage("Settings saved successfully");
      setErrorMessage("");
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      setErrorMessage("Failed to save settings");
      setSuccessMessage("");
      console.error("Settings save error:", error);
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmNewPassword) {
      setErrorMessage("Please fill in all password fields");
      return;
    }
    
    if (formData.newPassword !== formData.confirmNewPassword) {
      setErrorMessage("New passwords do not match");
      return;
    }
    
    if (formData.newPassword.length < 8) {
      setErrorMessage("Password must be at least 8 characters long");
      return;
    }
    
    // In a real app, you would call your backend API to change the password
    setSuccessMessage("Password changed successfully");
    setErrorMessage("");
    
    // Clear password fields
    setFormData(prev => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: ""
    }));
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please sign in to access settings</p>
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
      
      <div className="pt-20 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 mt-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 sm:p-6">
              <h1 className="text-xl sm:text-2xl font-bold text-white">Settings</h1>
              <p className="text-blue-100 text-sm sm:text-base">Manage your account preferences and settings</p>
            </div>
            
            <div className="flex flex-col lg:flex-row">
              {/* Sidebar Navigation */}
              <div className="lg:w-1/4 border-r border-gray-200">
                <nav className="p-4">
                  <ul className="space-y-1">
                    <li>
                      <button
                        onClick={() => setActiveTab("account")}
                        className={`w-full flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-left transition-colors ${
                          activeTab === "account" 
                            ? "bg-blue-50 text-blue-600 font-medium" 
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Lock size={16} className="sm:block hidden" />
                        <Lock size={14} className="sm:hidden block" />
                        <span className="text-sm sm:text-base">Account</span>
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab("notifications")}
                        className={`w-full flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-left transition-colors ${
                          activeTab === "notifications" 
                            ? "bg-blue-50 text-blue-600 font-medium" 
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Bell size={16} className="sm:block hidden" />
                        <Bell size={14} className="sm:hidden block" />
                        <span className="text-sm sm:text-base">Notifications</span>
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab("preferences")}
                        className={`w-full flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-left transition-colors ${
                          activeTab === "preferences" 
                            ? "bg-blue-50 text-blue-600 font-medium" 
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Palette size={16} className="sm:block hidden" />
                        <Palette size={14} className="sm:hidden block" />
                        <span className="text-sm sm:text-base">Preferences</span>
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setActiveTab("privacy")}
                        className={`w-full flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-left transition-colors ${
                          activeTab === "privacy" 
                            ? "bg-blue-50 text-blue-600 font-medium" 
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Shield size={16} className="sm:block hidden" />
                        <Shield size={14} className="sm:hidden block" />
                        <span className="text-sm sm:text-base">Privacy</span>
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
              
              {/* Main Content */}
              <div className="lg:w-3/4 p-4 sm:p-6">
                {/* Success/Error Messages */}
                {successMessage && (
                  <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-700 text-sm sm:text-base">{successMessage}</p>
                  </div>
                )}
                
                {errorMessage && (
                  <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-700 text-sm sm:text-base">{errorMessage}</p>
                  </div>
                )}
                
                {/* Account Settings */}
                {activeTab === "account" && (
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Account Settings</h2>
                    
                    <div className="space-y-4 sm:space-y-6">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Change Password</h3>
                        
                        <form onSubmit={handlePasswordChange} className="space-y-3 sm:space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Current Password
                            </label>
                            <input
                              type="password"
                              name="currentPassword"
                              value={formData.currentPassword}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              New Password
                            </label>
                            <input
                              type="password"
                              name="newPassword"
                              value={formData.newPassword}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Confirm New Password
                            </label>
                            <input
                              type="password"
                              name="confirmNewPassword"
                              value={formData.confirmNewPassword}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                            />
                          </div>
                          
                          <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
                          >
                            Change Password
                          </button>
                        </form>
                      </div>
                      
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Email Address</h3>
                        <div className="flex items-center gap-2">
                          <Mail className="text-gray-500" size={16} />
                          <p className="text-gray-900 text-sm sm:text-base">{currentUser.email}</p>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 mt-2">
                          To change your email address, please contact support.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Notifications Settings */}
                {activeTab === "notifications" && (
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Notifications</h2>
                    
                    <div className="space-y-4 sm:space-y-6">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Email Notifications</h3>
                        
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 text-sm sm:text-base">Diagnostic Results</p>
                              <p className="text-xs sm:text-sm text-gray-500">Get notified when new diagnostic results are available</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name="emailNotifications"
                                checked={formData.emailNotifications}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 text-sm sm:text-base">System Updates</p>
                              <p className="text-xs sm:text-sm text-gray-500">Get notified about important system updates</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name="smsNotifications"
                                checked={formData.smsNotifications}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Preferences Settings */}
                {activeTab === "preferences" && (
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Preferences</h2>
                    
                    <div className="space-y-4 sm:space-y-6">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Appearance</h3>
                        
                        <div className="space-y-3 sm:space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Theme
                            </label>
                            <select
                              name="theme"
                              value={formData.theme}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm sm:text-base"
                            >
                              <option value="light">Light</option>
                              <option value="dark">Dark</option>
                              <option value="auto">Auto</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Language</h3>
                        
                        <div className="space-y-3 sm:space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Language
                            </label>
                            <select
                              name="language"
                              value={formData.language}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm sm:text-base"
                            >
                              <option value="en">English</option>
                              <option value="es">Spanish</option>
                              <option value="fr">French</option>
                              <option value="de">German</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Privacy Settings */}
                {activeTab === "privacy" && (
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Privacy Settings</h2>
                    
                    <div className="space-y-4 sm:space-y-6">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Profile Visibility</h3>
                        
                        <div className="space-y-3 sm:space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Who can see your profile?
                            </label>
                            <select
                              name="profileVisibility"
                              value={formData.profileVisibility}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm sm:text-base"
                            >
                              <option value="private">Private (only you)</option>
                              <option value="contacts">Contacts only</option>
                              <option value="public">Public</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Data Sharing</h3>
                        
                        <div className="space-y-3 sm:space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 text-sm sm:text-base">Share anonymized data</p>
                              <p className="text-xs sm:text-sm text-gray-500">Help improve our AI by sharing anonymized diagnostic data</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name="dataSharing"
                                checked={formData.dataSharing}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Save Button */}
                {activeTab !== "account" && (
                  <div className="mt-6 sm:mt-8">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
                    >
                      <Save size={16} className="sm:block hidden" />
                      <Save size={14} className="sm:hidden block" />
                      Save Settings
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;