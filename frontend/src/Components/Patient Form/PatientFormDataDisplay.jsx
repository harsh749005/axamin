import React from "react";
import { User, Activity, FileText, Calendar, Weight, Info, Paperclip } from "lucide-react";
// 1. Import the preview component
import AttachmentPreview from "../Chat interface components/ChatArea/AttachmentPreview"; 

const PatientFormDataDisplay = ({ data }) => {
  if (!data) return <div className="text-gray-500 italic">No data available</div>;

  return (
    <div className="bg-white rounded-lg">
      {/* ... (Header and Vitals sections remain unchanged) ... */}
       <div className="bg-blue-50 p-6 rounded-t-lg border-b border-blue-100">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Patient Profile
            </h3>
            <h2 className="text-2xl font-bold text-gray-900">
              {data.name || "Unknown Name"}
            </h2>
          </div>
        </div>

        {/* Vitals Grid */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
              <Calendar size={12} /> Age
            </div>
            <div className="font-semibold text-gray-800">
              {data.age ? `${data.age} Yrs` : "N/A"}
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
              <User size={12} /> Gender
            </div>
            <div className="font-semibold text-gray-800 capitalize">
              {data.gender || "N/A"}
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
              <Weight size={12} /> Weight
            </div>
            <div className="font-semibold text-gray-800">
              {data.weight ? `${data.weight} kg` : "N/A"}
            </div>
          </div>
        </div>
      </div>

      {/* Clinical Information */}
      <div className="p-6 space-y-6">
        {/* Symptoms */}
        <div>
          <div className="flex items-center gap-2 text-gray-900 font-semibold mb-2">
            <Activity className="text-red-500" size={18} />
            <h3>Reported Symptoms</h3>
          </div>
          <div className="bg-red-50 text-red-900 p-4 rounded-lg border border-red-100 text-sm leading-relaxed">
            {data.symptoms || "No symptoms listed."}
          </div>
        </div>

        {/* History & Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 text-gray-700 font-medium mb-2">
              <FileText size={16} /> Medical History
            </div>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100 min-h-[80px]">
              {data.history || "No medical history provided."}
            </p>
          </div>
          
          <div>
            <div className="flex items-center gap-2 text-gray-700 font-medium mb-2">
              <Info size={16} /> Other Notes
            </div>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100 min-h-[80px]">
              {data.notes || "No notes provided."}
            </p>
          </div>
        </div>

        {/* Additional Info */}
        {data.additional && (
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Additional Information
            </div>
            <p className="text-sm text-gray-600 italic">
              "{data.additional}"
            </p>
          </div>
        )}

        {/* Attached Reports List */}
        {data.reports && data.reports.length > 0 && (
          <div className="border-t border-gray-100 pt-4 mt-4">
            <div className="flex items-center gap-2 text-gray-700 font-medium mb-3">
              <Paperclip size={16} /> Attached Reports ({data.reports.length})
            </div>
            
            {/* 2. REPLACED Manual Map with Component */}
            {/* We do NOT pass onRemove, making it read-only */}
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
               <AttachmentPreview attachments={data.reports} />
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default PatientFormDataDisplay;