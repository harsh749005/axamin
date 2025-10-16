"use client";
import { useState, useRef } from "react";

const PatientForm = ({ onFormSubmit, onClose }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const docFileInputRef = useRef(null);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMedicalForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleFiles = (e) => {
    const newFiles = Array.from(e.target.files);

    if (newFiles.length > 5 || selectedFiles.length + newFiles.length > 5) {
      alert("You can only upload a maximum of 5 files.");
      return;
    }

    setSelectedFiles((prevFiles) => {
      const allFiles = [...prevFiles, ...newFiles];
      const uniqueFiles = Array.from(
        new Set(allFiles.map((file) => file.name))
      ).map((name) => allFiles.find((f) => f.name === name));

      setMedicalForm((prevForm) => ({ ...prevForm, reports: uniqueFiles }));
      return uniqueFiles;
    });
  };

  const removeFile = (indexToRemove) => {
    const updatedFiles = selectedFiles.filter(
      (_, index) => index !== indexToRemove
    );
    setSelectedFiles(updatedFiles);
    setMedicalForm((prevForm) => ({ ...prevForm, reports: updatedFiles }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFormSubmit(medicalForm);
  };

  return (
    // Modal card with relative positioning for the close button
    <div className="relative bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fadeIn">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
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
          className="h-7 w-7"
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
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 gap-y-4">
          {/* Left Column */}
          <div className="flex flex-col space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Age
              </label>
              <input
                type="number"
                name="age"
                required
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Gender
              </label>
              <select
                name="gender"
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                name="weight"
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
                required
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Medical Reports (max 5)
              </label>
              <input
                type="file"
                id="fileUpload"
                name="reports"
                ref={docFileInputRef}
                onChange={handleFiles}
                multiple
                accept=".pdf,.jpg,.png,.docx"
                className="hidden"
              />
              <label
                htmlFor="fileUpload"
                className="w-full text-center inline-block bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md cursor-pointer hover:bg-gray-300 transition-colors"
              >
                Choose Files
              </label>
              <ul className="mt-3 space-y-2">
                {selectedFiles.length === 0 ? (
                  <li className="text-sm text-gray-500">No file chosen</li>
                ) : (
                  selectedFiles.map((file, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center bg-gray-100 p-2 rounded-md text-sm text-gray-800"
                    >
                      <span className="truncate pr-2">{file.name}</span>
                      <button
                        type="button"
                        className="flex-shrink-0 ml-2 bg-red-600 text-white font-bold w-5 h-5 rounded-full flex items-center justify-center hover:bg-red-900 text-xs transition-colors"
                        onClick={() => removeFile(index)}
                      >
                        x
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Medical History
              </label>
              <textarea
                name="history"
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
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-2xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientForm;
