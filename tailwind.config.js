/** @type {import('tailwindcss').Config} */
const constanst = require("./services/constant");
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: constanst.PRIMARY_COLOR,
        secondary: constanst.SECONDARY_COLOR,
        background: constanst.BACKGROUND_COLOR,
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
