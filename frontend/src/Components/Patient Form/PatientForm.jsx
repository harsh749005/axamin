"use client";
import { useState } from "react";
import ImageUpload from "../ImageUpload/ImageUpload";

const PatientForm = ({ onFormSubmit, onClose }) => {
  const [medicalForm, setMedicalForm] = useState({
    name: "",
    age: "",
    gender: "",
    weight: "",
    symptoms: "",
    reports: [],
    history: "",
    notes: "",
    additional: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFilesSelected = (files) => {
    setMedicalForm((prevForm) => ({ ...prevForm, reports: files }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!medicalForm.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!medicalForm.age) {
      newErrors.age = "Age is required";
    } else if (medicalForm.age <= 0 || medicalForm.age > 150) {
      newErrors.age = "Please enter a valid age";
    }
    
    if (!medicalForm.gender) {
      newErrors.gender = "Gender is required";
    }
    
    if (!medicalForm.symptoms.trim()) {
      newErrors.symptoms = "Symptoms are required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMedicalForm((prevForm) => ({ ...prevForm, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      onFormSubmit(medicalForm);
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to submit form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Modal card with relative positioning for the close button
    <div className="relative bg-white p-4 sm:p-6 rounded-xl shadow-lg w-full max-h-[90vh] overflow-y-auto animate-fadeIn">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 text-center">
        Patient Medical Form
      </h2>
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors z-10"
        aria-label="Close form"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-y-4">
          {/* Left Column */}
          <div className="flex flex-col space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={medicalForm.name}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-red-600">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={medicalForm.age}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.age ? "border-red-500" : "border-gray-300"
                }`}
                aria-invalid={!!errors.age}
                aria-describedby={errors.age ? "age-error" : undefined}
              />
              {errors.age && (
                <p id="age-error" className="mt-1 text-sm text-red-600">
                  {errors.age}
                </p>
              )}
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Gender
              </label>
              <select
                name="gender"
                value={medicalForm.gender}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
                  errors.gender ? "border-red-500" : "border-gray-300"
                }`}
                aria-invalid={!!errors.gender}
                aria-describedby={errors.gender ? "gender-error" : undefined}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && (
                <p id="gender-error" className="mt-1 text-sm text-red-600">
                  {errors.gender}
                </p>
              )}
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                name="weight"
                value={medicalForm.weight}
                step="0.1"
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Symptoms
              </label>
              <input
                type="text"
                name="symptoms"
                value={medicalForm.symptoms}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.symptoms ? "border-red-500" : "border-gray-300"
                }`}
                aria-invalid={!!errors.symptoms}
                aria-describedby={errors.symptoms ? "symptoms-error" : undefined}
              />
              {errors.symptoms && (
                <p id="symptoms-error" className="mt-1 text-sm text-red-600">
                  {errors.symptoms}
                </p>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Medical Reports (max 5)
              </label>
              <ImageUpload
                onFilesSelected={handleFilesSelected}
                maxFiles={5}
                maxSize={10 * 1024 * 1024} // 10MB
                allowedTypes={["image/jpeg", "image/png", "application/pdf"]}
                allowedExtensions={[".jpg", ".jpeg", ".png", ".pdf"]}
              />
              <p className="mt-2 text-xs text-gray-500">
                Supported formats: JPG, PNG, PDF (Max 10MB each, 5 files max)
              </p>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Medical History
              </label>
              <textarea
                name="history"
                value={medicalForm.history}
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Other Notes
              </label>
              <textarea
                name="notes"
                value={medicalForm.notes}
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Additional Information for Doctor
              </label>
              <textarea
                name="additional"
                value={medicalForm.additional}
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-2xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientForm;
