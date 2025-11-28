import React, { Suspense } from "react"; // Import Suspense
import { X, FileText } from "lucide-react";

// 1. CHANGE THIS IMPORT TO LAZY
// import PatientFormDataDisplay from "./PatientFormDataDisplay"; 
const PatientFormDataDisplay = React.lazy(() => import("../../Patient Form/PatientFormDataDisplay"))

const AttachmentModal = ({ attachment, onClose }) => {
  if (!attachment) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className={`relative bg-white rounded-xl shadow-2xl w-full ${
          attachment.type === "form" ? "max-w-2xl bg-white" : "max-w-4xl p-1"
        } max-h-[90vh] overflow-y-auto custom-scrollbar`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full p-2 transition-colors z-20"
          aria-label="Close preview"
        >
          <X size={20} />
        </button>

        {attachment.type === "form" ? (
           // 2. WRAP IN SUSPENSE
           <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading form data...</div>}>
             <div className="p-2">
               <PatientFormDataDisplay data={attachment.data} />
             </div>
           </Suspense>
        ) : attachment.type && attachment.type.startsWith("image/") ? (
          <div className="flex justify-center bg-gray-50 rounded-lg overflow-hidden">
            <img
              src={attachment instanceof File ? URL.createObjectURL(attachment) : (attachment.preview || attachment.url)}
              alt={attachment.name}
              className="max-w-full max-h-[80vh] object-contain"
            />
          </div>
        ) : (
          <div className="w-full h-96 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg">
            <div className="bg-white p-4 rounded-full shadow-sm mb-4">
              <FileText size={48} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">{attachment.name}</h2>
            <p className="text-gray-500 mb-6 max-w-sm">
              Preview not available for this file type.
            </p>
            <div className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full uppercase">
              {attachment.type || "Unknown File"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttachmentModal;