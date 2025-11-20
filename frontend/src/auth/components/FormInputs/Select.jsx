/**
 * Select Component
 * Dropdown select field with label, icon, and error handling
 */

const Select = ({ label, icon, options, error, required, ...props }) => {
  const selectId = props.id || props.name;
  
  return (
    <div className="relative">
      <label
        className="block text-sm font-semibold text-gray-700 mb-2"
        htmlFor={selectId}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none z-10" aria-hidden="true">
            {icon}
          </div>
        )}
        <select
          id={selectId}
          className={`w-full ${icon ? "pl-12" : "pl-4"} pr-4 py-4 bg-gray-50 border ${
            error ? "border-red-300" : "border-gray-200"
          } rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer text-gray-900`}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : undefined}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p 
          id={`${selectId}-error`} 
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

export default Select;
