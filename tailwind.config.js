/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#0B1120", // Very dark navy
          surface: "#1E293B", // Lighter slate for cards
          surfaceHover: "#334155",
          primary: "#10B981", // Emerald Green
          primaryHover: "#059669",
          danger: "#EF4444",
          textMain: "#F8FAFC", // Bright white/gray for high visibility!
          textMuted: "#94A3B8", // Lighter gray for secondary text
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
};