import React, { useState } from "react";
import { X, ClipboardList, FileText } from "lucide-react";
import AttachmentModal from "./AttachmentModal";

const AttachmentPreview = ({ attachments, onRemove }) => {
  const [selectedAttachment, setSelectedAttachment] = useState(null);

  if (!attachments || attachments.length === 0) return null;

  const handlePreviewClick = (attachment) => {
    // FIX: Remove the 'if' check. Allow ALL types to open the modal.
    setSelectedAttachment(attachment); 
  };

  const handleCloseModal = () => {
    setSelectedAttachment(null);
  };

  const CloseButton=(index)=>{

    return(
      <>
         <button
          onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
          }}
          className="absolute top-1 right-1 bg-red-700 bg-opacity-20 hover:bg-opacity-40 text-white rounded-full p-1 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
          >
            <X size={16} />
          </button>
      </>
    )
  }

  return (
    <>
      <div className="mb-3">
        <div className="flex flex-wrap gap-3">
          {attachments.map((attachment, index) => (
            <div
              key={`${attachment.name}-${index}`}
              className="relative group cursor-pointer"
              // This triggers the modal
              onClick={() => handlePreviewClick(attachment)}
            >
              {/* --- 1. IMAGE THUMBNAIL --- */}
              {attachment.type && attachment.type.startsWith("image/") ? (
                <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center">
                  <img
                    src={URL.createObjectURL(attachment)}
                    alt={attachment.name}
                    className="w-full h-full object-cover"
                  />
                  {onRemove && (
                    <CloseButton index={index} />
                  )}
                </div>

              /* --- 2. FORM THUMBNAIL (Blue Card) --- */
              ) : attachment.type === 'form' ? (
                <div className="relative w-24 h-24 rounded-lg border border-blue-200 bg-blue-50 flex items-center justify-center p-2 hover:bg-blue-100 transition-colors">
                  <div className="text-center text-xs text-blue-700 break-words w-full">
                    <div className="flex justify-center mb-1">
                      <ClipboardList size={24} />
                    </div>
                    <div className="font-semibold truncate px-1 w-full">
                      {attachment.name}
                    </div>
                    <div className="text-[10px] opacity-75">Click to view</div>
                  </div>
                  {onRemove && (
                    <CloseButton index={index} />
                  )}
                </div>

              /* --- 3. GENERIC FILE THUMBNAIL --- */
              ) : (
                <div className="relative w-24 h-24 rounded-lg border border-gray-300 bg-gray-100 flex items-center justify-center p-2">
                  <div className="text-center text-xs text-gray-600 break-words">
                    <div className="font-semibold">📄</div>
                    <div className="truncate">
                      {attachment.name.split(".")[0].slice(0, 10)}
                    </div>
                    <div className="text-[10px] mt-1">
                      {attachment.name.includes('.') ? attachment.name.split(".").pop() : 'FILE'}
                    </div>
                  </div>
                  {onRemove && (
                    <CloseButton index={index} />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RENDER MODAL IF SELECTED ATTACHMENT EXISTS */}
      {selectedAttachment && (
        <AttachmentModal
          attachment={selectedAttachment}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default AttachmentPreview;