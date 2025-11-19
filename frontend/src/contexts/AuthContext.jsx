// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";

// Create the context
const AuthContext = createContext();

// Export hook for using auth context
export const useAuth = () => useContext(AuthContext);

// Export provider component
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Observe auth state changes and fetch user profile data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      // If user is logged in, try to fetch their profile data from backend
      if (user) {
        try {
          // Fetch user's doctor profile data from backend
          const baseUrl = import.meta.env.VITE_API_BASE_URL || 
            (import.meta.env.MODE === 'development' ? 'http://localhost:3001' : '');
          const endpoint = baseUrl.endsWith("/api") 
            ? `${baseUrl}/doctor/${user.uid}` 
            : `${baseUrl}/api/doctor/${user.uid}`;
          
          const token = await user.getIdToken();
          const response = await fetch(endpoint, {
            headers: { Authorization: `Bearer ${token}` },
          });
          
          if (response.ok) {
            const data = await response.json();
            setUserProfile(data);
            // Store profile in localStorage for quick access
            localStorage.setItem(
              `user_profile_${user.uid}`,
              JSON.stringify(data)
            );
          }
        } catch (error) {
          if (import.meta.env.MODE !== "production") {
            console.log("Could not fetch user profile (may not exist yet):", error);
          }
          // Profile might not exist yet; use localStorage if available
          const cached = localStorage.getItem(`user_profile_${user.uid}`);
          if (cached) {
            setUserProfile(JSON.parse(cached));
          }
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, userProfile, setUserProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

