import typography from "@tailwindcss/typography"; // Use import instead of require

/** @type {import('tailwindcss').Config} */
export default {
  // Use export default instead of module.exports
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    typography, // Add the imported plugin here
  ],
};
