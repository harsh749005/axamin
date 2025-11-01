import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Shield,
  Clock,
  Star,
  Building,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Camera,
  Check,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import InputBox from "./InputBox";
import { useNavigate } from "react-router-dom";
import { signInWithGoogle } from "../utils/authHelpers";

const GoogleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height="24"
    width="24"
    viewBox="0 0 640 640"
  >
    <path d="M564 325.8C564 467.3 467.1 568 324 568C186.8 568 76 457.2 76 320C76 182.8 186.8 72 324 72C390.8 72 447 96.5 490.3 136.9L422.8 201.8C334.5 116.6 170.3 180.6 170.3 320C170.3 406.5 239.4 476.6 324 476.6C422.2 476.6 459 406.2 464.8 369.7L324 369.7L324 284.4L560.1 284.4C562.4 297.1 564 309.3 564 325.8z" />
  </svg>
);

const avatarOptions = [
  { id: 1, emoji: "👨‍⚕️", label: "Doctor 1" },
  { id: 2, emoji: "👩‍⚕️", label: "Doctor 2" },
  { id: 3, emoji: "🧑‍⚕️", label: "Doctor 3" },
  { id: 4, emoji: "👨‍🔬", label: "Scientist" },
  { id: 5, emoji: "👩‍🔬", label: "Researcher" },
  { id: 6, emoji: "🧑‍💼", label: "Professional" },
];

const roleOptions = [
  "General Practitioner",
  "Pediatrician",
  "Cardiologist",
  "Dermatologist",
  "Orthopedic Surgeon",
  "Neurologist",
  "Dentist",
  "Radiologist",
  "Psychiatrist",
  "Ophthalmologist",
  "Other",
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // Step 1: Basic credentials
    email: "",
    phone: "",
    password: "",

    // Step 2: OTP
    otp: "",

    // Step 3: Organization details
    hospital: "",
    hospitalAddress: "",
    role: "",

    // Step 4: Personal details
    fullName: "",
    age: "",
    avatar: avatarOptions[0].id,
  });

  const totalSteps = 4;

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex =
      /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
    return phoneRegex.test(phone);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        if (!formData.email) {
          setError("Email is required");
          return false;
        }
        if (!validateEmail(formData.email)) {
          setError("Please enter a valid email");
          return false;
        }
        if (!formData.phone) {
          setError("Phone number is required");
          return false;
        }
        if (!validatePhone(formData.phone)) {
          setError("Please enter a valid phone number");
          return false;
        }
        if (!formData.password) {
          setError("Password is required");
          return false;
        }
        if (formData.password.length < 8) {
          setError("Password must be at least 8 characters long");
          return false;
        }
        break;

      case 2:
        if (!otpVerified) {
          if (!formData.otp || formData.otp.length !== 6) {
            setError("Please enter a valid 6-digit OTP");
            return false;
          }
        }
        break;

      case 3:
        if (!formData.hospital) {
          setError("Hospital/Clinic name is required");
          return false;
        }
        if (!formData.role) {
          setError("Please select your role");
          return false;
        }
        break;

      case 4:
        if (!formData.fullName) {
          setError("Full name is required");
          return false;
        }
        if (!formData.age || formData.age < 18) {
          setError("You must be at least 18 years old");
          return false;
        }
        break;
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 1) {
        // Simulate sending OTP
        setOtpSent(true);
      }
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setError("");
  };

  const handleSendOTP = () => {
    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setOtpSent(true);
      setSuccess("OTP sent successfully!");
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyOTP = () => {
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      if (formData.otp === "123456") {
        // Demo OTP
        setOtpVerified(true);
        setSuccess("OTP verified successfully!");
        setTimeout(() => handleNext(), 500);
      } else {
        setError("Invalid OTP. Try 123456 for demo");
      }

      setIsLoading(false);
    }, 1000);
    setSuccess("");
    setError("");
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    // Simulate account creation
    setTimeout(() => {
      setSuccess("Account created successfully!");
      console.log("Signup complete!", formData);
      setIsLoading(false);
    }, 1500);
  };

  const handleGoogleSignUp = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");
    try {
      const result = await signInWithGoogle();

      // Check if this is a new user or existing user
      // const isNewUser =
      //   result._tokenResponse?.isNewUser ||
      //   result.additionalUserInfo?.isNewUser;
      const isNewUser = result.email;
      if (!isNewUser) {
        // User already exists - redirect to sign in or dashboard
        setError("This account already exists. Redirecting to sign in...");
        setTimeout(() => {
          navigate("/signin"); // or navigate("/dashboard")
        }, 2000);
        return;
      }

      // New user - pre-fill form and continue signup
      setFormData((prev) => ({
        ...prev,
        email: result.email ,
        fullName: result.displayName || "",
        phone: result.phoneNumber || "",
      }));

      setSuccess(
        `Welcome, ${result.displayName}! Let's complete your profile.`
      );
      setCurrentStep(3); // Skip to organization details
    } catch (error) {
      // Handle specific Firebase errors
      if (error.code === "auth/account-exists-with-different-credential") {
        setError(
          "An account already exists with this email using a different sign-in method."
        );
      } else if (error.code === "auth/popup-closed-by-user") {
        setError("Sign-up cancelled.");
      } else {
        setError(
          `Google signup failed: ${error.message || "Please try again"}`
        );
      }
      console.error("Google signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4 font-sans">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                  Step {currentStep + 1} of {totalSteps}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-blue-600">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-blue-200">
              <div
                style={{ width: `${progressPercentage}%` }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out"
              ></div>
            </div>

            {/* Step indicators */}
            <div className="flex justify-between mb-8">
              {[0, 1, 2, 3].map((step) => (
                <div key={step} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                      step < currentStep
                        ? "bg-green-500 text-white"
                        : step === currentStep
                        ? "bg-blue-600 text-white ring-4 ring-blue-200"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step < currentStep ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      step + 1
                    )}
                  </div>
                  <div
                    className={`text-xs mt-2 font-medium ${
                      step <= currentStep ? "text-gray-700" : "text-gray-400"
                    }`}
                  >
                    {step === 0 && "Credentials"}
                    {step === 1 && "Verify"}
                    {step === 2 && "Organization"}
                    {step === 3 && "Profile"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 lg:p-12 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {currentStep === 0 && "Create Your Account"}
              {currentStep === 1 && "Verify Your Identity"}
              {currentStep === 2 && "Organization Details"}
              {currentStep === 3 && "Complete Your Profile"}
            </h1>
            <p className="text-gray-600">
              {currentStep === 0 && "Enter your credentials to get started"}
              {currentStep === 1 && "We've sent an OTP to your email"}
              {currentStep === 2 && "Tell us about your practice"}
              {currentStep === 3 && "Just a few more details"}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <div className="text-red-700 text-sm font-medium">{error}</div>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
              <div className="text-green-700 text-sm font-medium">
                {success}
              </div>
            </div>
          )}

          <div className="space-y-6">
            {/* Step 1: Basic Credentials */}
            {currentStep === 0 && (
              <>
                <InputBox
                  inputName="Email Address"
                  name="email"
                  type="email"
                  placeholder="doctor@hospital.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  icon={
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <InputBox
                  inputName="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  icon={
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      name="password"
                      onChange={handleInputChange}
                      value={formData.password}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      required
                      className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Password must be at least 8 characters long
                  </div>
                </div>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-gray-300"></div>
                  <span className="flex-shrink mx-4 text-gray-500 text-sm">
                    OR
                  </span>
                  <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignUp}
                  className="w-full flex items-center justify-center bg-white text-gray-700 py-3 px-6 rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                >
                  <GoogleIcon />
                  <span className="ml-3">Sign Up with Google</span>
                </button>
              </>
            )}

            {/* Step 2: OTP Verification */}
            {currentStep === 1 && (
              <>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Mail className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    We've sent a 6-digit verification code to
                    <br />
                    <span className="font-semibold text-gray-900">
                      {formData.email}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500">Demo OTP: 123456</p>
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter OTP <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="otp"
                    type="text"
                    placeholder="000000"
                    value={formData.otp}
                    onChange={handleInputChange}
                    maxLength={6}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-2xl tracking-widest font-semibold"
                  />
                </div>

                <button
                  onClick={handleVerifyOTP}
                  disabled={isLoading || otpVerified}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading
                    ? "Verifying..."
                    : otpVerified
                    ? "Verified ✓"
                    : "Verify OTP"}
                </button>

                <div className="text-center">
                  <button
                    onClick={handleSendOTP}
                    disabled={isLoading}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Resend OTP
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Organization Details */}
            {currentStep === 2 && (
              <>
                <InputBox
                  inputName="Hospital/Clinic Name"
                  name="hospital"
                  type="text"
                  placeholder="City General Hospital"
                  value={formData.hospital}
                  onChange={handleInputChange}
                  required
                  icon={
                    <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <InputBox
                  inputName="Hospital Address (Optional)"
                  name="hospitalAddress"
                  type="text"
                  placeholder="123 Medical Center Dr, City, State"
                  value={formData.hospitalAddress}
                  onChange={handleInputChange}
                  icon={
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Role <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none z-10" />
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer text-gray-900"
                    >
                      <option value="">Select your specialization</option>
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* Step 4: Personal Details */}
            {currentStep === 3 && (
              <>
                <InputBox
                  inputName="Full Name"
                  name="fullName"
                  type="text"
                  placeholder="Dr. John Smith"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  icon={
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <InputBox
                  inputName="Age"
                  name="age"
                  type="number"
                  placeholder="35"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  icon={
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  }
                />

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Choose Your Avatar
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {avatarOptions.map((avatar) => (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            avatar: avatar.id,
                          }))
                        }
                        className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                          formData.avatar === avatar.id
                            ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="text-4xl mb-2">{avatar.emoji}</div>
                        <div className="text-xs text-gray-600">
                          {avatar.label}
                        </div>
                        {formData.avatar === avatar.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-start bg-blue-50 p-4 rounded-xl">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 mr-3"
                  />
                  <div className="text-sm text-gray-700">
                    I agree to the{" "}
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Terms of Service
                    </button>{" "}
                    and{" "}
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Privacy Policy
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-4">
              {currentStep > 0 && (
                <button
                  onClick={handleBack}
                  disabled={isLoading}
                  className="flex items-center justify-center px-6 py-4 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </button>
              )}

              {currentStep < totalSteps - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={isLoading || (currentStep === 1 && !otpVerified)}
                  className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                      Creating Account...
                    </div>
                  ) : (
                    "Create Account"
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="text-center pt-6 mt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <button
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                onClick={() => navigate("/signin")}
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
