/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        app: {
          bg: "var(--bg)",
          surface: "var(--surface)",
          surfaceHover: "var(--surface-hover)",
          border: "var(--border)",
          textMain: "var(--text-main)",
          textMuted: "var(--text-muted)",
          primary: "#10B981", // Emerald/Teal primary
          primaryHover: "#059669",
          danger: "#EF4444", 
          dangerHover: "#DC2828",
          warning: "#F59E0B",
          chart1: "#3B82F6", // Blue
          chart2: "#8B5CF6", // Purple
          chart3: "#F97316", // Orange
          chart4: "#14B8A6", // Teal
          chart5: "#EAB308", // Yellow
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
};