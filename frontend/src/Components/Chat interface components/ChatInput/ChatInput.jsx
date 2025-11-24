import React, { useRef, useEffect, useState, memo } from "react";
import { Send, Plus, FileText } from "lucide-react";
// import AttachmentPreview from "./AttachmentPreview";
import AttachmentPreview from "../../Chat interface components/ChatArea/AttachmentPreview"; // Adjust the import path as needed

const ChatInput = ({
  message,
  setMessage,
  handleSendMessage,
  disabled,
  onFilesAttached,
  onOpenForm,        // <--- Function to open modal in parent
  formAttachment,    // <--- The submitted form data from parent
  onFormConsumed     // <--- Function to clear the data in parent
}) => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const [attachedFiles, setAttachedFiles] = useState([]);

  // Adjust textarea height
  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  // --- NEW: Watch for incoming form data from Parent ---
  useEffect(() => {
    if (formAttachment) {
      // Add the form to our local list of attachments
      setAttachedFiles((prev) => [...prev, formAttachment]);
      
      // Notify parent we have "consumed" the form so it doesn't loop
      if (onFormConsumed) {
        onFormConsumed();
      }
    }
  }, [formAttachment, onFormConsumed]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    const newFiles = [];

    files.forEach((file) => {
      const validTypes = [
        "image/jpeg", "image/png", "image/gif", "image/webp",
        "application/pdf", "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!validTypes.includes(file.type)) {
        alert(`File type not supported: ${file.type}`);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert(`File too large: ${file.name} exceeds 10MB`);
        return;
      }
      newFiles.push(file);
    });

    setAttachedFiles((prev) => [...prev, ...newFiles]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (indexToRemove) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSend = () => {
    // Notify parent about files if needed separately (optional depending on your logic)
    if (attachedFiles.length > 0 && onFilesAttached) {
      onFilesAttached(attachedFiles);
    }
    
    // Send everything
    handleSendMessage(attachedFiles);

    // Cleanup
    setAttachedFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    
    // Clear parent state if it tracks files
    if (onFilesAttached) {
      onFilesAttached([]);
    }
  };

  return (
    <div className="p-4 flex-shrink-0 border-t border-gray-100">
      <div className="max-w-3xl mx-auto">
        
        {/* Render Previews (Images, Files, and Forms) */}
        <AttachmentPreview 
            attachments={attachedFiles} 
            onRemove={removeFile} 
        />

        <div className="relative bg-gray-50 rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
          <div className="flex items-end gap-2 px-4 py-3">
            
            {/* File Upload Button */}
            <button
              onClick={triggerFileInput}
              disabled={disabled}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Attach file or image"
            >
              <Plus className="w-5 h-5" />
            </button>

            {/* --- NEW: Form Button --- */}
            <button
              onClick={onOpenForm}
              disabled={disabled}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Fill Patient Form"
            >
              <FileText className="w-5 h-5" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
              disabled={disabled}
            />
            
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask Axamine..."
              disabled={disabled}
              className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 resize-none focus:outline-none text-sm leading-6 max-h-52"
              rows="1"
              style={{ resize: "none" }}
            />
            
            <button
              onClick={handleSend}
              disabled={
                (!message.trim() && attachedFiles.length === 0) || disabled
              }
              className={`ml-2 p-2 rounded-lg transition-all flex-shrink-0 ${
                (message.trim() || attachedFiles.length > 0) && !disabled
                  ? "bg-blue-600 text-white rounded hover:bg-blue-700"
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ChatInput);