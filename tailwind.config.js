/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--text-family)", "system-ui", "sans-serif"],
        display: ["var(--display-family)", "system-ui", "sans-serif"],
        poppins: ["var(--display-family)", "system-ui", "sans-serif"],
        lato: ["var(--text-family)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
