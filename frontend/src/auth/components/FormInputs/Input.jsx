/**
 * Input Component
 * Generic input field with label, icon, and error handling
 */

const Input = ({ label, icon, error, required, ...props }) => {
  const inputId = props.id || props.name;
  
  return (
    <div className="relative">
      {label && (
        <label
          className="block text-sm font-semibold text-gray-700 mb-2"
          htmlFor={inputId}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" aria-hidden="true">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={`w-full ${icon ? "pl-12" : "pl-4"} pr-4 py-4 bg-gray-50 border ${
            error ? "border-red-300" : "border-gray-200"
          } rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
      </div>
      {error && (
        <p 
          id={`${inputId}-error`} 
          className="mt-1 text-xs text-red-600"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
