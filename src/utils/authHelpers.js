// src/utils/authHelpers.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  sendEmailVerification,
} from "firebase/auth";
import { auth } from "../utils/firebase";

// Email/password signup
export const signup = async (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password).then((cred) => {
    // optional email verification
    sendEmailVerification(cred.user).catch(() => {});
    return cred;
  });
};

//Create a new user
export async function signUpWithEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

// Login
export function login(email, password) {
  
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout
export function logout() {
  console.log("user logged out..");
  return signOut(auth);
}

// Google Sign-in
export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    console.log("Google sign-in successfull: ", result.user);
    return result.user;
  } catch (error) {
    console.error("Error while signing through google-signin: ", error);
  }
}

// Password reset
export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}
