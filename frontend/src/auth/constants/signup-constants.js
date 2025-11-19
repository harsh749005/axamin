/**
 * Signup Constants
 * Contains all static data used in the signup flow
 */

export const AVATAR_OPTIONS = [
  { id: 1, emoji: "👨‍⚕️", label: "Doctor 1" },
  { id: 2, emoji: "👩‍⚕️", label: "Doctor 2" },
  { id: 3, emoji: "🧑‍⚕️", label: "Doctor 3" },
  { id: 4, emoji: "👨‍🔬", label: "Scientist" },
  { id: 5, emoji: "👩‍🔬", label: "Researcher" },
  { id: 6, emoji: "🧑‍💼", label: "Professional" },
];

export const ROLE_OPTIONS = [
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

export const STEP_LABELS = ["Credentials", "Verify", "Organization", "Profile"];

export const DEMO_OTP = "123456";

export const INITIAL_FORM_DATA = {
  firebase_uid: "",
  email: "",
  phone: "",
  password: "",
  otp: "",
  hospital: "",
  hospitalAddress: "",
  role: "",
  fullName: "",
  age: "",
//   avatar: 1,
  termsAccepted: false,
};

export const STEP_TITLES = {
  0: "Create Your Account",
  1: "Verify Your Identity",
  2: "Organization Details",
  3: "Complete Your Profile",
};

export const STEP_DESCRIPTIONS = {
  0: "Enter your credentials to get started",
  1: "We've sent an OTP to your email",
  2: "Tell us about your practice",
  3: "Just a few more details",
};
