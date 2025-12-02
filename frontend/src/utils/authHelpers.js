// src/utils/authHelpers.js
import {
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "../utils/firebase";
// Email/password signup
export const signup = async (email, password) => {
  try {
    // Try creating a new account
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    return cred;

  } catch (err) {
    // Log raw error for developers
    if (import.meta.env.MODE !== "production") {
      console.error("🔥 Firebase signup error:", err);
    }

    // Email already exists → try logging in
    if (err.code === "auth/email-already-in-use") {
      try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        return cred;
      } catch (loginErr) {

        // Log raw error for dev debugging
        if (import.meta.env.MODE !== "production") {
          console.error("🔥 Firebase login error:", loginErr);
        }

        if (loginErr.code === "auth/wrong-password") {
          throw new Error("Incorrect password. Please try again.");
        }

        // Generic fallback
        throw new Error("Unable to login to your account. Please try again.");
      }
    }

    // Common errors
    if (err.code === "auth/weak-password") {
      throw new Error("Your password is too weak. Try using a stronger password.");
    }

    if (err.code === "auth/invalid-email") {
      throw new Error("Please enter a valid email address.");
    }

    if (err.code === "auth/operation-not-allowed") {
      throw new Error("Email signup is disabled. Please contact support.");
    }

    // Generic fallback
    throw new Error("Something went wrong. Please try again.");
  }
};

// Logout
export function logout() {
  console.log("user logged out..");
  return signOut(auth);
}

// Google Sign-in
export async function authenticateWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    console.log("Google sign-in successful: ", result);
    
    // If user has a photoURL from Google, cache it
    if (result.user?.photoURL) {
      localStorage.setItem(`user_photo_${result.user.uid}`, result.user.photoURL);
    }
    
    return result;
  } catch (error) {
    console.error("Error while signing through google-signin: ", error);
    throw error; // Re-throw the error so it can be handled by the caller
  }
}

// Password reset
export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}
