import React from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";

// Import custom hook
import useSignupForm from "../auth/hooks/useSignupForm";

// Import shared components
import ProgressBar from "./components/shared/ProgressBar";
import Alert from "./components/shared/Alert";
import SignupNavigation from "./components/SignupNavigation";

// Import step components
import CredentialsStep from "./components/SignupSteps/CredentialsStep";
import VerifyStep from "./components/SignupSteps/VerifyStep";
import OrganizationStep from "./components/SignupSteps/OrganizationStep";
import ProfileStep from "./components/SignupSteps/ProfileStep";

// Import constants
import { STEP_TITLES, STEP_DESCRIPTIONS } from "./constants/signup-constants";

/**
 * SignupPage Component
 * Main component for the multi-step signup form
 * Orchestrates all subcomponents and form state
 */
export default function SignupPage() {
  const {
    currentStep,
    error,
    success,
    isLoading,
    otpVerified,
    formData,
    fieldErrors,
    totalSteps,
    stepLabels,
    handleInputChange,
    handleAvatarSelect,
    handleNext,
    handleBack,
    handleVerifyOTP,
    handleSubmit,
    handleGoogleSignUp,
  } = useSignupForm();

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
                {STEP_TITLES[currentStep]}
              </h1>
              <p className="text-gray-600">
                {STEP_DESCRIPTIONS[currentStep]}
              </p>
            </div>

            {error && <Alert type="error" message={error} />}
            {success && <Alert type="success" message={success} />}

            <div className="space-y-6">
              {/* Step 0: Credentials */}
              {currentStep === 0 && (
                <CredentialsStep
                  formData={formData}
                  fieldErrors={fieldErrors}
                  onInputChange={handleInputChange}
                  onGoogleSignUp={handleGoogleSignUp}
                  isLoading={isLoading}
                />
              )}

              {/* Step 1: OTP Verification */}
              {currentStep === 1 && (
                <VerifyStep
                  formData={formData}
                  fieldErrors={fieldErrors}
                  onInputChange={handleInputChange}
                  onVerifyOTP={handleVerifyOTP}
                  isLoading={isLoading}
                  otpVerified={otpVerified}
                />
              )}

              {/* Step 2: Organization */}
              {currentStep === 2 && (
                <OrganizationStep
                  formData={formData}
                  fieldErrors={fieldErrors}
                  onInputChange={handleInputChange}
                />
              )}

              {/* Step 3: Profile */}
              {currentStep === 3 && (
                <ProfileStep
                  formData={formData}
                  fieldErrors={fieldErrors}
                  onInputChange={handleInputChange}
                  onAvatarSelect={handleAvatarSelect}
                />
              )}

              {/* Navigation */}
              <SignupNavigation
                currentStep={currentStep}
                totalSteps={totalSteps}
                isLoading={isLoading}
                otpVerified={otpVerified}
                onBack={handleBack}
                onNext={handleNext}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="text-center pt-6 mt-6 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
