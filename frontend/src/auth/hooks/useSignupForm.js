/**
 * useSignupForm Hook
 * Custom hook for managing signup form state and operations
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  INITIAL_FORM_DATA,
  STEP_LABELS,
  DEMO_OTP,
} from "../constants/signup-constants";
import { validateStep, hasErrors } from "../utils/validation";
import { authenticateWithGoogle, signup } from "../../utils/authHelpers";
import { getAccessToken } from "../../utils/getAccessToken";

const useSignupForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState({});
  const [idToken, setIdToken] = useState("");
  const verifyTimerRef = useRef(null);

  const totalSteps = STEP_LABELS.length;

  /**
   * Handle form input changes
   */
  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: newValue }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    setError("");
  }, []);

  /**
   * Handle avatar selection
   */
  const handleAvatarSelect = useCallback((avatarId) => {
    setFormData((prev) => ({ ...prev, avatar: avatarId }));
  }, []);

  /**
   * Validate current step
   */
  const validateCurrentStep = useCallback(() => {
    const errors = validateStep(currentStep, formData, otpVerified);
    setFieldErrors(errors);

    if (hasErrors(errors)) {
      setError("Please fill in all required fields correctly");
      return false;
    }

    setError("");
    return true;
  }, [currentStep, formData, otpVerified]);

  /**
   * Move to next step
   */
  const handleNext = useCallback(() => {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
    }
  }, [validateCurrentStep, totalSteps]);

  /**
   * Move to previous step
   */
  const handleBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    setError("");
  }, []);

  /**
   * Verify OTP
   */
  const handleVerifyOTP = useCallback(() => {
    setIsLoading(true);
    // Simulate async verification but keep reference to timer for cleanup
    verifyTimerRef.current = setTimeout(() => {
      if (formData.otp === DEMO_OTP) {
        setOtpVerified(true);
        setSuccess("OTP verified successfully!");
        // small delay before moving on
        verifyTimerRef.current = setTimeout(() => handleNext(), 500);
      } else {
        setError(`Invalid OTP. Try ${DEMO_OTP} for demo`);
      }
      setIsLoading(false);
    }, 1000);
  }, [formData.otp, handleNext]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (verifyTimerRef.current) clearTimeout(verifyTimerRef.current);
    };
  }, []);

  /**
   * Submit form and create account
   */
  const handleSubmit = useCallback(async () => {
    if (!validateCurrentStep()) return;

    setIsLoading(true);

    try {
      // Ensure Firebase user exists for email/password signups
      let tokenToUse = idToken;
      let uid = formData.firebase_uid || "";

      // If we don't have a UID but user provided email/password, create the Firebase user now
      if (!uid && formData.email && formData.password) {
        try {
          const cred = await signup(formData.email, formData.password);
          uid = cred.user.uid;
          tokenToUse = await cred.user.getIdToken();
          const token =  await getAccessToken(tokenToUse);
          // console.log("i got token",token)
          localStorage.setItem("token", token);
          setIdToken(tokenToUse);
          // store uid locally in formData for consistency
          setFormData((prev) => ({ ...prev, firebase_uid: uid }));

          // Create basic user record on backend (name may be available at this point)
          const rawBaseForCreate = import.meta.env.MODE === 'development' ? 'http://localhost:3001' : import.meta.env.VITE_BACKEND_URL;
          const baseForCreate = rawBaseForCreate.replace(/\/$/, "");
          const createUserEndpoint = baseForCreate.endsWith("/api") ? `${baseForCreate}/create-user` : `${baseForCreate}/api/create-user`;
          const nameForUser = formData.fullName || formData.email;
          await axios.post(createUserEndpoint, {
            name: nameForUser,
            email: formData.email,
            firebase_uid: uid,
          });
        } catch (authErr) {
          setError(authErr?.message || "Failed to create account");
          setIsLoading(false);
          return;
        }
      }

      const submitData = { ...formData, firebase_uid: uid };

      const headers = {};
      if (tokenToUse) headers.Authorization = `Bearer ${tokenToUse}`;

      // Build API endpoint robustly: handle whether VITE_API_BASE_URL includes '/api'
      const rawBase =  import.meta.env.MODE === 'development' 
      ? 'http://localhost:3001'
      : import.meta.env.VITE_BACKEND_URL;

      const base = rawBase.replace(/\/$/, "");
      const hasApi = base.endsWith("/api");
      const endpoint = hasApi ? `${base}/doctor` : `${base}/api/doctor`;

      const response = await axios.post(endpoint, submitData, { headers });

      if (import.meta.env.MODE !== "production") {
        console.log("Signup response:", response);
      }

      setSuccess("Account created successfully! Redirecting to Home Page...");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || "Unable to save doctor profile";
      setError(errorMessage);
      if (import.meta.env.MODE !== "production") {
        console.error("Signup error:", err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [formData, idToken, navigate, validateCurrentStep]);

  /**
   * Handle Google signup
   */
  const handleGoogleSignUp = useCallback(async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await authenticateWithGoogle();
      const firebaseToken = await result.user.getIdToken();
      const token =  getAccessToken(firebaseToken);
      // console.log("i got token",token)
      setIdToken(token);

      const createUserPayload = {
        email: result.user.email,
        name: result.user.displayName,
        firebase_uid: result.user.uid,
        phone: result.user.phoneNumber || null,
        // don't send password; firebase user doesn't expose a password
      };
      const rawBase =  import.meta.env.MODE === 'development' 
      ? 'http://localhost:3001'
      : import.meta.env.VITE_BACKEND_URL;

      const isNewUser = await axios.post(`${rawBase}/api/create-user`, createUserPayload);
        // console.log("i got isNewUser",isNewUser)
      // Use Firebase additionalUserInfo to detect new users
      // const isNewUser = !!result?.additionalUserInfo?.isNewUser;
      if (isNewUser.data.exists) {
        setSuccess("This account already exists. Redirecting to sign in...");
        setTimeout(() => {
          navigate("/signin");
        }, 2000);
        return;
      }else{
        setFormData((prev) => ({
          ...prev,
          firebase_uid: result.user.uid,
          email: result.user.email,
          fullName: result.user.displayName || "",
          phone: result.user.phoneNumber || "",
        }));
        setSuccess(
          `Welcome, ${result.user.displayName}! Let's complete your profile.`
        );
        setCurrentStep(2); // Skip to organization details
      }
    } catch (error) {
      // Handle specific Firebase errors
      if (error?.code === "auth/account-exists-with-different-credential") {
        setError(
          "An account already exists with this email using a different sign-in method."
        );
      } else if (error?.code === "auth/popup-closed-by-user") {
        setError("Sign-up cancelled.");
      } else {
        setError(
          `Google signup failed: ${error?.message || "Please try again"}`
        );
      }
      if (import.meta.env.MODE !== "production") {
        console.error("Google signup error:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  /**
   * Reset form
   */
  const resetForm = () => {
    setCurrentStep(0);
    setError("");
    setSuccess("");
    setFormData(INITIAL_FORM_DATA);
    setFieldErrors({});
    setOtpVerified(false);
  };

  return {
    // State
    currentStep,
    error,
    success,
    isLoading,
    otpVerified,
    formData,
    fieldErrors,
    totalSteps,
    stepLabels: STEP_LABELS,

    // Handlers
    handleInputChange,
    handleAvatarSelect,
    handleNext,
    handleBack,
    handleVerifyOTP,
    handleSubmit,
    handleGoogleSignUp,
    resetForm,
  };
};

export default useSignupForm;
