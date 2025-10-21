const withMT = require("@material-tailwind/react/utils/withMT");
 
module.exports = withMT({
  content: ["./src/**/*.{js,jsx,ts,tsx}",
  "path-to-your-node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
  "path-to-your-node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
],

  theme: {
    extend: {
      fontFamily:{
        'popins':["Poppins", "sans-serif"],
         'sans': ['ui-sans-serif', 'system-ui'],
      }
    },

  },
  plugins: [],

  
});