import typography from "@tailwindcss/typography"; // Use import instead of require

/** @type {import('tailwindcss').Config} */
export default {
  // Use export default instead of module.exports
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "axamine-blue": "#155dfc",
      },
    },
  },
  plugins: [
    typography, // Add the imported plugin here
  ],
};
