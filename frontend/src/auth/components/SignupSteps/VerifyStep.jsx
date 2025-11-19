/**
 * VerifyStep Component
 * Step 1: OTP verification with email display and verification button
 */

import { Mail } from "lucide-react";
import Input from "../FormInputs/Input";
import { DEMO_OTP } from "../../constants/signup-constants";

const VerifyStep = ({
  formData,
  fieldErrors,
  onInputChange,
  onVerifyOTP,
  isLoading,
  otpVerified,
}) => {
  return (
    <>
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Mail className="w-8 h-8 text-blue-600" />
        </div>
        <p className="text-sm text-gray-600 mb-4">
          We've sent a 6-digit verification code to
          <br />
          <span className="font-semibold text-gray-900">{formData.email}</span>
        </p>
        <p className="text-xs text-gray-500">Demo OTP: {DEMO_OTP}</p>
      </div>

      <Input
        label="Enter OTP"
        name="otp"
        type="text"
        placeholder="000000"
        value={formData.otp}
        onChange={onInputChange}
        maxLength={6}
        error={fieldErrors.otp}
        required
      />

      <button
        onClick={onVerifyOTP}
        disabled={isLoading || otpVerified}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Verifying..." : otpVerified ? "Verified ✓" : "Verify OTP"}
      </button>
    </>
  );
};

export default VerifyStep;
