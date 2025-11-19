/**
 * ProfileStep Component
 * Step 3: User profile information including name, age, avatar, and terms agreement
 */

import { User, Calendar } from "lucide-react";
import Input from "../FormInputs/Input";
import AvatarSelector from "../shared/AvatarSelector";
// import { AVATAR_OPTIONS } from "../../constants/signup-constants";

const ProfileStep = ({
  formData,
  fieldErrors,
  onInputChange,
//   onAvatarSelect,
}) => {
  return (
    <>
      <Input
        label="Full Name"
        name="fullName"
        type="text"
        placeholder="Dr. John Smith"
        value={formData.fullName}
        onChange={onInputChange}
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
        onChange={onInputChange}
        error={fieldErrors.age}
        required
        icon={<Calendar className="w-5 h-5" />}
      />

      {/* <AvatarSelector
        selected={formData.avatar}
        onSelect={onAvatarSelect}
        options={AVATAR_OPTIONS}
      /> */}

      <div className="flex items-start bg-blue-50 p-4 rounded-xl">
        <input
          type="checkbox"
          id="termsCheckbox"
          name="termsAccepted"
          checked={!!formData.termsAccepted}
          onChange={onInputChange}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 mr-3"
        />
        <label
          htmlFor="termsCheckbox"
          className="text-sm text-gray-700 cursor-pointer"
        >
          I agree to the {" "}
          <a
            href="#"
            className="text-blue-600 hover:text-blue-700 font-medium"
            onClick={(e) => e.preventDefault()}
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="text-blue-600 hover:text-blue-700 font-medium"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
        </label>
      </div>
      {fieldErrors.termsAccepted && (
        <p className="text-sm text-red-600 mt-2">{fieldErrors.termsAccepted}</p>
      )}
    </>
  );
};

export default ProfileStep;
