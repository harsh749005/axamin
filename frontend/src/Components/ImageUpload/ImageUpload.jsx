import React, { useState, useCallback } from "react";
import { Upload, X, FileText, Image as ImageIcon } from "lucide-react";

const ImageUpload = ({
  onFilesSelected,
  maxFiles = 5,
  maxSize = 5 * 1024 * 1024, // 5MB default
  allowedTypes = ["image/jpeg", "image/png", "image/jpg", "application/pdf"],
  allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf"],
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState("");

  // Validate file type and size
  const validateFile = useCallback((file) => {
    // Check file type
    if (!allowedTypes.includes(file.type)) {
      return `File type not supported. Supported types: ${allowedExtensions.join(", ")}`;
    }

    // Check file size
    if (file.size > maxSize) {
      return `File size exceeds ${maxSize / (1024 * 1024)}MB limit`;
    }

    return null;
  }, [allowedExtensions, allowedTypes, maxSize]);

  // Handle file selection
  const handleFiles = useCallback((files) => {
    setError("");
    
    // Convert FileList to array
    const fileArray = Array.from(files);
    
    // Check if we exceed max files
    if (previews.length + fileArray.length > maxFiles) {
      setError(`You can only upload a maximum of ${maxFiles} files`);
      return;
    }
    
    // Validate each file
    const validFiles = [];
    const newPreviews = [];
    
    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const validationError = validateFile(file);
      
      if (validationError) {
        setError(validationError);
        continue;
      }
      
      validFiles.push(file);
      
      // Create preview
      const preview = {
        id: Date.now() + i,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
      };
      
      newPreviews.push(preview);
    }
    
    if (validFiles.length > 0) {
      const updatedPreviews = [...previews, ...newPreviews];
      setPreviews(updatedPreviews);
      onFilesSelected(updatedPreviews.map(p => p.file));
    }
  }, [maxFiles, onFilesSelected, previews, validateFile]);

  // Handle drag events
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  // Handle file drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  // Remove file
  const removeFile = (id) => {
    const previewToRemove = previews.find(p => p.id === id);
    if (previewToRemove && previewToRemove.url) {
      URL.revokeObjectURL(previewToRemove.url);
    }
    
    const updatedPreviews = previews.filter(p => p.id !== id);
    setPreviews(updatedPreviews);
    onFilesSelected(updatedPreviews.map(p => p.file));
    
    // Clear error if it was related to max files
    if (previews.length === maxFiles) {
      setError("");
    }
  };

  // Trigger file input
  const triggerFileInput = () => {
    document.getElementById("image-upload-input")?.click();
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Clean up object URLs on unmount
  React.useEffect(() => {
    return () => {
      previews.forEach(preview => {
        if (preview.url) {
          URL.revokeObjectURL(preview.url);
        }
      });
    };
  }, [previews]);

  return (
    <div className="w-full">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 ${
          dragActive 
            ? "border-blue-500 bg-blue-50" 
            : error 
              ? "border-red-300 bg-red-50" 
              : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        role="button"
        tabIndex={0}
        aria-label="Upload files"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            triggerFileInput();
          }
        }}
      >
        <input
          id="image-upload-input"
          type="file"
          multiple
          accept={allowedExtensions.join(",")}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          aria-hidden="true"
        />
        
        <div className="flex flex-col items-center justify-center gap-3">
          <Upload className="w-8 h-8 text-gray-400" />
          <div className="text-center">
            <p className="font-medium text-gray-700">
              <span className="text-blue-600 hover:underline">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {allowedExtensions.join(", ").toUpperCase()} (Max {maxSize / (1024 * 1024)}MB each)
            </p>
          </div>
        </div>
        
        {dragActive && (
          <div className="absolute inset-0 bg-blue-100 bg-opacity-50 rounded-lg flex items-center justify-center">
            <p className="text-blue-600 font-medium">Drop files here</p>
          </div>
        )}
      </div>
      
      {/* Error Message */}
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      
      {/* File Previews */}
      {previews.length > 0 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {previews.map((preview) => (
            <div 
              key={preview.id} 
              className="relative group border border-gray-200 rounded-lg p-3 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              {preview.type.startsWith("image/") ? (
                // Image preview
                <div className="aspect-square rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                  {preview.url ? (
                    <img
                      src={preview.url}
                      alt={preview.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  )}
                </div>
              ) : (
                // Document preview
                <div className="aspect-square rounded-md bg-blue-50 flex flex-col items-center justify-center">
                  <FileText className="w-8 h-8 text-blue-500 mb-2" />
                  <span className="text-xs text-gray-500 text-center px-1 truncate w-full">
                    {preview.name.split(".").pop().toUpperCase()}
                  </span>
                </div>
              )}
              
              <div className="mt-2 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate" title={preview.name}>
                  {preview.name}
                </p>
                <p className="text-xs text-gray-500">
                  {formatFileSize(preview.size)}
                </p>
              </div>
              
              <button
                type="button"
                onClick={() => removeFile(preview.id)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                aria-label={`Remove ${preview.name}`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
      
      {/* File Count */}
      {previews.length > 0 && (
        <p className="mt-2 text-sm text-gray-500">
          {previews.length} file{previews.length !== 1 ? "s" : ""} selected
        </p>
      )}
    </div>
  );
};

export default ImageUpload;