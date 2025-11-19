/**
 * Alert Component
 * Displays success or error messages with styling
 */

const Alert = ({ type = "error", message }) => {
  const styles = {
    error: "bg-red-50 border-red-500 text-red-700",
    success: "bg-green-50 border-green-500 text-green-700",
  };

  return (
    <div
      className={`mb-6 p-4 ${styles[type]} border-l-4 rounded-lg`}
      role="alert"
    >
      <div className="text-sm font-medium">{message}</div>
    </div>
  );
};

export default Alert;
