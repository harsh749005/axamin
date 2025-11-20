import React, { useRef, useEffect, useState, memo } from "react";
import { Send, Plus, X } from "lucide-react";

const ChatInput = ({ message, setMessage, handleSendMessage, disabled, onFilesAttached }) => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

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

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    
    files.forEach((file) => {
      // Validate file type (images and documents)
      const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
      
      if (!validTypes.includes(file.type)) {
        alert(`File type not supported: ${file.type}`);
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert(`File too large: ${file.name} exceeds 10MB`);
        return;
      }

      // Create preview for images
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setPreviews((prev) => [...prev, {
            id: Math.random(),
            src: event.target?.result,
            name: file.name,
            type: "image",
          }]);
        };
        reader.readAsDataURL(file);
      } else {
        // For documents, just show file name
        setPreviews((prev) => [...prev, {
          id: Math.random(),
          name: file.name,
          type: "document",
        }]);
      }

      setAttachedFiles((prev) => [...prev, file]);
    });

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (id) => {
    const index = previews.findIndex((p) => p.id === id);
    if (index > -1) {
      setPreviews((prev) => prev.filter((p) => p.id !== id));
      setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-4 flex-shrink-0 border-t border-gray-100">
      <div className="max-w-3xl mx-auto">
        {/* File Preview Section */}
        {previews.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-3">
              {previews.map((preview) => (
                <div key={preview.id} className="relative">
                  {preview.type === "image" ? (
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                      <img
                        src={preview.src}
                        alt={preview.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removeFile(preview.id)}
                        className="absolute top-1 right-1 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-1 transition-all"
                        title="Remove file"
                        aria-label={`Remove file ${preview.name}`}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="relative w-24 h-24 rounded-lg border border-gray-300 bg-gray-100 flex items-center justify-center p-2">
                      <div className="text-center text-xs text-gray-600 break-words">
                        <div className="font-semibold">📄</div>
                        <div className="truncate">{preview.name.slice(0, 15)}</div>
                      </div>
                      <button
                        onClick={() => removeFile(preview.id)}
                        className="absolute top-1 right-1 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-1 transition-all"
                        title="Remove file"
                        aria-label={`Remove file ${preview.name}`}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="relative bg-gray-50 rounded-xl border border-gray-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
          <div className="flex items-end gap-2 px-4 py-3">
            {/* File Upload Button */}
            <button
              onClick={triggerFileInput}
              disabled={disabled}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Attach file or image"
              aria-label="Attach file or image"
            >
              <Plus className="w-5 h-5" />
            </button>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
              disabled={disabled}
            />

            {/* Text Input */}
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
              aria-label="Type your message"
            />

            {/* Send Button */}
            <button
              onClick={() => {
                // Call parent handler with files attached
                if (onFilesAttached) {
                  onFilesAttached(attachedFiles);
                }
                handleSendMessage();
                // Clear attached files after sending
                setAttachedFiles([]);
                setPreviews([]);
              }}
              disabled={(!message.trim() && attachedFiles.length === 0) || disabled}
              className={`ml-2 p-2 rounded-lg transition-all flex-shrink-0 ${
                (message.trim() || attachedFiles.length > 0) && !disabled
                  ? "bg-blue-600 text-white rounded hover:bg-blue-700"
                  : "text-gray-400 cursor-not-allowed"
              }`}
              aria-label="Send message"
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
