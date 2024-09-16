/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        heading:'#FFAB00'
      },
      boxShadow: {
        'custom1': '0px 5px 15px rgba(0, 0, 0, 0.35)',
        "custom2": '0px 5px 15px rgba(255, 171, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
