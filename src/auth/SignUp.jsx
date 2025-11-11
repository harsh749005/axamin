import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Check,
  ArrowRight,
  ArrowLeft,
  Building,
  Menu,
  X,
} from "lucide-react";
import Header from "../Components/Header/Header";

// Input Component
const Input = ({ label, icon, error, required, ...props }) => {
  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          className={`w-full ${
            icon ? "pl-12" : "pl-4"
          } pr-4 py-4 bg-gray-50 border ${
            error ? "border-red-300" : "border-gray-200"
          } rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

// Password Input Component
const PasswordInput = ({ label, value, onChange, error, required, name }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          name={name}
          value={value}
          onChange={onChange}
          type={showPassword ? "text" : "password"}
          placeholder="Create a strong password"
          className={`w-full pl-12 pr-12 py-4 bg-gray-50 border ${
            error ? "border-red-300" : "border-gray-200"
          } rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500`}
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
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

// Select Component
const Select = ({ label, icon, options, error, required, ...props }) => {
  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none z-10">
            {icon}
          </div>
        )}
        <select
          className={`w-full ${
            icon ? "pl-12" : "pl-4"
          } pr-4 py-4 bg-gray-50 border ${
            error ? "border-red-300" : "border-gray-200"
          } rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer text-gray-900`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

// Progress Bar Component
const ProgressBar = ({ currentStep, totalSteps, stepLabels }) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-8">
      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-xs font-semibold inline-block text-blue-600">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-blue-200">
          <div
            style={{ width: `${progressPercentage}%` }}
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out"
          ></div>
        </div>

        <div className="flex justify-between mb-8">
          {stepLabels.map((label, step) => (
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
                {step < currentStep ? <Check className="w-5 h-5" /> : step + 1}
              </div>
              <div
                className={`text-xs mt-2 font-medium ${
                  step <= currentStep ? "text-gray-700" : "text-gray-400"
                }`}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Alert Component
const Alert = ({ type = "error", message }) => {
  const styles = {
    error: "bg-red-50 border-red-500 text-red-700",
    success: "bg-green-50 border-green-500 text-green-700",
  };

  return (
    <div className={`mb-6 p-4 ${styles[type]} border-l-4 rounded-lg`}>
      <div className="text-sm font-medium">{message}</div>
    </div>
  );
};

// Avatar Selector Component
const AvatarSelector = ({ selected, onSelect, options }) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Choose Your Avatar
      </label>
      <div className="grid grid-cols-3 gap-4">
        {options.map((avatar) => (
          <button
            key={avatar.id}
            type="button"
            onClick={() => onSelect(avatar.id)}
            className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
              selected === avatar.id
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div className="text-4xl mb-2">{avatar.emoji}</div>
            <div className="text-xs text-gray-600">{avatar.label}</div>
            {selected === avatar.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// Google Icon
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

// Main Signup Component
export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    password: "",
    otp: "",
    hospital: "",
    hospitalAddress: "",
    role: "",
    fullName: "",
    age: "",
    avatar: 1,
  });

  const [fieldErrors, setFieldErrors] = useState({});

  const avatarOptions = [
    { id: 1, emoji: "👨‍⚕️", label: "Doctor 1" },
    { id: 2, emoji: "👩‍⚕️", label: "Doctor 2" },
    { id: 3, emoji: "🧑‍⚕️", label: "Doctor 3" },
    { id: 4, emoji: "👨‍🔬", label: "Scientist" },
    { id: 5, emoji: "👩‍🔬", label: "Researcher" },
    { id: 6, emoji: "🧑‍💼", label: "Professional" },
  ];

  const roleOptions = [
    { value: "", label: "Select your specialization" },
    { value: "General Practitioner", label: "General Practitioner" },
    { value: "Pediatrician", label: "Pediatrician" },
    { value: "Cardiologist", label: "Cardiologist" },
    { value: "Dermatologist", label: "Dermatologist" },
    { value: "Orthopedic Surgeon", label: "Orthopedic Surgeon" },
    { value: "Neurologist", label: "Neurologist" },
    { value: "Dentist", label: "Dentist" },
    { value: "Radiologist", label: "Radiologist" },
    { value: "Psychiatrist", label: "Psychiatrist" },
    { value: "Ophthalmologist", label: "Ophthalmologist" },
    { value: "Other", label: "Other" },
  ];

  const stepLabels = ["Credentials", "Verify", "Organization", "Profile"];
  const totalSteps = 4;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    setError("");
  };

  const validateStep = (step) => {
    const errors = {};

    if (step === 0) {
      if (!formData.email) errors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        errors.email = "Invalid email format";

      if (!formData.phone) errors.phone = "Phone number is required";
      else if (
        !/^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
          formData.phone
        )
      )
        errors.phone = "Invalid phone number";

      if (!formData.password) errors.password = "Password is required";
      else if (formData.password.length < 8)
        errors.password = "Password must be at least 8 characters";
    } else if (step === 1) {
      if (!otpVerified && (!formData.otp || formData.otp.length !== 6))
        errors.otp = "Please enter a valid 6-digit OTP";
    } else if (step === 2) {
      if (!formData.hospital)
        errors.hospital = "Hospital/Clinic name is required";
      if (!formData.role) errors.role = "Please select your role";
    } else if (step === 3) {
      if (!formData.fullName) errors.fullName = "Full name is required";
      if (!formData.age || formData.age < 18)
        errors.age = "You must be at least 18 years old";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Please fill in all required fields correctly");
      return false;
    }

    setError("");
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    setError("");
  };

  const handleVerifyOTP = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (formData.otp === "123456") {
        setOtpVerified(true);
        setSuccess("OTP verified successfully!");
        setTimeout(() => handleNext(), 500);
      } else {
        setError("Invalid OTP. Try 123456 for demo");
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleSubmit = () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    setTimeout(() => {
      setSuccess("Account created successfully!");
      console.log("Signup complete!", formData);
      setIsLoading(false);
    }, 1500);
  };

  const handleGoogleSignUp = () => {
    setIsLoading(true);
<<<<<<< HEAD
    setTimeout(() => {
      setFormData((prev) => ({
        ...prev,
        email: "user@gmail.com",
        fullName: "John Doe",
      }));
      setSuccess("Welcome! Let's complete your profile.");
      setCurrentStep(2);
=======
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
>>>>>>> 0de096b3b06731678f36db76a64a6b377ceb5dfa
      setIsLoading(false);
    }, 1000);
  };

  return (
    <>
      <Header variant="logoOnly" />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4 font-sans pt-24">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative w-full max-w-2xl mx-auto">
          <ProgressBar
            currentStep={currentStep}
            totalSteps={totalSteps}
            stepLabels={stepLabels}
          />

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

            {error && <Alert type="error" message={error} />}
            {success && <Alert type="success" message={success} />}

            <div className="space-y-6">
              {/* Step 0: Credentials */}
              {currentStep === 0 && (
                <>
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="doctor@hospital.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    error={fieldErrors.email}
                    required
                    icon={<Mail className="w-5 h-5" />}
                  />

                  <Input
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={fieldErrors.phone}
                    required
                    icon={<Phone className="w-5 h-5" />}
                  />

                  <PasswordInput
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    error={fieldErrors.password}
                    required
                  />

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
                    disabled={isLoading}
                    className="w-full flex items-center justify-center bg-white text-gray-700 py-3 px-6 rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50"
                  >
                    <GoogleIcon />
                    <span className="ml-3">Sign Up with Google</span>
                  </button>
                </>
              )}

              {/* Step 1: OTP Verification */}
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

                  <Input
                    label="Enter OTP"
                    name="otp"
                    type="text"
                    placeholder="000000"
                    value={formData.otp}
                    onChange={handleInputChange}
                    maxLength={6}
                    error={fieldErrors.otp}
                    required
                  />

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
                </>
              )}

              {/* Step 2: Organization */}
              {currentStep === 2 && (
                <>
                  <Input
                    label="Hospital/Clinic Name"
                    name="hospital"
                    type="text"
                    placeholder="City General Hospital"
                    value={formData.hospital}
                    onChange={handleInputChange}
                    error={fieldErrors.hospital}
                    required
                    icon={<Building className="w-5 h-5" />}
                  />

                  <Input
                    label="Hospital Address (Optional)"
                    name="hospitalAddress"
                    type="text"
                    placeholder="123 Medical Center Dr, City, State"
                    value={formData.hospitalAddress}
                    onChange={handleInputChange}
                    icon={<MapPin className="w-5 h-5" />}
                  />

                  <Select
                    label="Your Role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    options={roleOptions}
                    error={fieldErrors.role}
                    required
                    icon={<Briefcase className="w-5 h-5" />}
                  />
                </>
              )}

              {/* Step 3: Profile */}
              {currentStep === 3 && (
                <>
                  <Input
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="Dr. John Smith"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    error={fieldErrors.fullName}
                    required
                    icon={<User className="w-5 h-5" />}
                  />

                  <Input
                    label="Age"
                    name="age"
                    type="number"
                    placeholder="35"
                    value={formData.age}
                    onChange={handleInputChange}
                    error={fieldErrors.age}
                    required
                    icon={<Calendar className="w-5 h-5" />}
                  />

                  <AvatarSelector
                    selected={formData.avatar}
                    onSelect={(id) =>
                      setFormData((prev) => ({ ...prev, avatar: id }))
                    }
                    options={avatarOptions}
                  />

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

              {/* Navigation */}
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
                <a
                  href="/signin"
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  Sign in here
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
