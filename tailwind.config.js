/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
   
      keyframes: {
        gradientMove: {
          '0%': {
            backgroundPosition: '0% 0%',
            backgroundColor: 'rgba(99, 102, 241, 0.5)', // Adjust colors if needed
          },
          '50%': {
            backgroundPosition: '100% 100%',
            backgroundColor: 'rgba(59, 130, 246, 0.5)', // Adjust colors if needed
          },
          '100%': {
            backgroundPosition: '0% 0%',
            backgroundColor: 'rgba(99, 102, 241, 0.5)', // Adjust colors if needed
          },
        },
      },
      animation: {
        gradientMove: 'gradientMove 10s ease infinite', // Adjust duration as needed
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        heading:'#FFAB00',
         blacktext:'#0C0E16'
      },
      boxShadow: {
        'custom1': '0px 5px 15px rgba(0, 0, 0, 0.35)',
        "custom2": '0px 5px 15px rgba(255, 171, 0, 0.35)',
      },
    },
   
  },
  plugins: [],
};
