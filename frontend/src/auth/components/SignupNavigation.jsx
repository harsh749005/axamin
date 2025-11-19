/**
 * SignupNavigation Component
 * Handles back, continue, and submit button navigation
 */

import { ArrowLeft, ArrowRight } from "lucide-react";

const SignupNavigation = ({
  currentStep,
  totalSteps,
  isLoading,
  otpVerified,
  onBack,
  onNext,
  onSubmit,
}) => {
  const isLastStep = currentStep === totalSteps - 1;
  const isVerifyStep = currentStep === 1;

  return (
    <div className="flex gap-4 pt-4">
      {currentStep > 0 && (
        <button
          onClick={onBack}
          disabled={isLoading}
          className="flex items-center justify-center px-6 py-4 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
          aria-label="Go to previous step"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
      )}

      {!isLastStep ? (
        <button
          onClick={onNext}
          disabled={isLoading || (isVerifyStep && !otpVerified)}
          className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      ) : (
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          aria-busy={isLoading}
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
  );
};

export default SignupNavigation;
