const InputBox = ({
  inputName,
  name,
  type,
  placeholder,
  value,
  onChange,
  icon,
  required = false,
}) => (
  <div className="relative">
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      {inputName} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {icon}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
      />
    </div>
  </div>
);

export default InputBox;
