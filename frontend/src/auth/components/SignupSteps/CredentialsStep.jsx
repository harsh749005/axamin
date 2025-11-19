/**
 * CredentialsStep Component
 * Step 0: Email, Phone, Password input with Google signup option
 */

import { Mail, Phone } from "lucide-react";
import Input from "../FormInputs/Input";
import PasswordInput from "../FormInputs/PasswordInput";
import GoogleIcon from "../shared/GoogleIcon";

const CredentialsStep = ({
  formData,
  fieldErrors,
  onInputChange,
  onGoogleSignUp,
  isLoading,
}) => {
  return (
    <>
      <Input
        label="Email Address"
        name="email"
        type="email"
        placeholder="doctor@hospital.com"
        value={formData.email}
        onChange={onInputChange}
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
        onChange={onInputChange}
        error={fieldErrors.phone}
        required
        icon={<Phone className="w-5 h-5" />}
      />

      <PasswordInput
        label="Password"
        name="password"
        value={formData.password}
        onChange={onInputChange}
        error={fieldErrors.password}
        required
      />

      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      <button
        type="button"
        onClick={onGoogleSignUp}
        disabled={isLoading}
        className="w-full flex items-center justify-center bg-white text-gray-700 py-3 px-6 rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50"
      >
        <GoogleIcon />
        <span className="ml-3">Sign Up with Google</span>
      </button>
    </>
  );
};

export default CredentialsStep;
