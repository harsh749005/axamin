// src/contexts/AuthContextOnly.jsx
import React, { createContext, useContext } from "react";

// Create the context
const AuthContext = createContext();

// Export hook for using auth context
export const useAuth = () => useContext(AuthContext);

export { AuthContext };