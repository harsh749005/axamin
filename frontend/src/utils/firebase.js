// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration from environment variables
const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyC17_3utm_r-RP6--ijQdHcepaVoQRWhRI",

  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "axamineai-d1481.firebaseapp.com",

  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID ||
    "axamineai-d1481",

  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "axamineai-d1481.firebasestorage.app",

  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ||
    "1024232239974",

  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:1024232239974:web:bd42f23cc402cc21cacea7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export default app;
