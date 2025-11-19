/**
 * Form Validation Utilities
 * Contains all validation logic for signup form steps
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX =
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
const PASSWORD_MIN_LENGTH = 8;
const MIN_AGE = 18;
const OTP_LENGTH = 6;

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateEmail = (email) => {
  if (!email) return "Email is required";
  if (!EMAIL_REGEX.test(email)) return "Invalid email format";
  return "";
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {string} Error message or empty string if valid
 */
export const validatePhone = (phone) => {
  if (!phone) return "Phone number is required";
  if (!PHONE_REGEX.test(phone)) return "Invalid phone number";
  return "";
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {string} Error message or empty string if valid
 */
export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < PASSWORD_MIN_LENGTH)
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters`;
  return "";
};

/**
 * Validate OTP
 * @param {string} otp - OTP to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateOTP = (otp, isVerified) => {
  if (isVerified) return "";
  if (!otp) return "OTP is required";
  if (otp.length !== OTP_LENGTH) return `OTP must be ${OTP_LENGTH} digits`;
  return "";
};

/**
 * Validate hospital name
 * @param {string} hospital - Hospital name to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateHospital = (hospital) => {
  if (!hospital) return "Hospital/Clinic name is required";
  return "";
};

/**
 * Validate role selection
 * @param {string} role - Role to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateRole = (role) => {
  if (!role) return "Please select your role";
  return "";
};

/**
 * Validate full name
 * @param {string} fullName - Full name to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateFullName = (fullName) => {
  if (!fullName) return "Full name is required";
  return "";
};

/**
 * Validate age
 * @param {string|number} age - Age to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateAge = (age) => {
  if (!age) return "Age is required";
  if (parseInt(age) < MIN_AGE) return `You must be at least ${MIN_AGE} years old`;
  return "";
};

/**
 * Validate terms acceptance
 * @param {boolean} accepted
 * @returns {string}
 */
export const validateTerms = (accepted) => {
  if (!accepted) return "You must accept the Terms of Service and Privacy Policy";
  return "";
};

/**
 * Validate entire step based on step number
 * @param {number} step - Current step number
 * @param {object} formData - Form data object
 * @param {boolean} otpVerified - Whether OTP has been verified
 * @returns {object} Object with field names as keys and error messages as values
 */
export const validateStep = (step, formData, otpVerified = false) => {
  const errors = {};

  switch (step) {
    case 0: { // Credentials step
      const emailError = validateEmail(formData.email);
      if (emailError) errors.email = emailError;

      const phoneError = validatePhone(formData.phone);
      if (phoneError) errors.phone = phoneError;

      const passwordError = validatePassword(formData.password);
      if (passwordError) errors.password = passwordError;
      break;
    }

    case 1: { // OTP verification step
      const otpError = validateOTP(formData.otp, otpVerified);
      if (otpError) errors.otp = otpError;
      break;
    }

    case 2: { // Organization step
      const hospitalError = validateHospital(formData.hospital);
      if (hospitalError) errors.hospital = hospitalError;

      const roleError = validateRole(formData.role);
      if (roleError) errors.role = roleError;
      break;
    }

    case 3: { // Profile step
      const nameError = validateFullName(formData.fullName);
      if (nameError) errors.fullName = nameError;

      const ageError = validateAge(formData.age);
      if (ageError) errors.age = ageError;
      const termsError = validateTerms(formData.termsAccepted);
      if (termsError) errors.termsAccepted = termsError;
      break;
    }

    default:
      break;
  }

  return errors;
};

/**
 * Check if there are any validation errors
 * @param {object} errors - Errors object
 * @returns {boolean} True if there are errors
 */
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};
