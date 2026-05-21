/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ["'Syne'", "sans-serif"],
        dm: ["'DM Sans'", "sans-serif"],
      },

      colors: {
        brand: {
          DEFAULT: "#006CB5", //"#F0A500", //F0A500
          dark: "#045287", //"#D48800",
          light: "#FFF7E3",
        },

        // LIGHT UI COLORS
        surface: {
          DEFAULT: "#F8FAFC", // main background
          card: "#FFFFFF", // cards
          hover: "#F1F5F9", // hover bg
          border: "#E2E8F0", // borders
          muted: "#CBD5E1", // muted elements
        },

        // TEXT COLORS
        ink: {
          primary: "#0F172A", // main text
          secondary: "#334155", // secondary text
          muted: "#64748B", // muted text
        },

        success: {
          DEFAULT: "#16A34A",
          light: "#DCFCE7",
          text: "#166534",
        },

        danger: {
          DEFAULT: "#DC2626",
          light: "#FEE2E2",
          text: "#991B1B",
        },
      },

      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-in": "slideIn 0.25s ease-out",
      },

      keyframes: {
        fadeIn: {
          "0%": {
            opacity: 0,
            transform: "translateY(6px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)",
          },
        },

        slideIn: {
          "0%": {
            opacity: 0,
            transform: "translateX(-12px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateX(0)",
          },
        },
      },
    },
  },

  plugins: [],
};

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         syne: ["'Syne'", "sans-serif"],
//         dm: ["'DM Sans'", "sans-serif"],
//       },
//       colors: {
//         brand: {
//           DEFAULT: "#F0A500",
//           dark: "#E09500",
//           light: "#FFF3D4",
//         },
//         surface: {
//           DEFAULT: "#0D1117",
//           card: "#161B22",
//           hover: "#1C2128",
//           border: "#21262D",
//           muted: "#30363D",
//         },
//         ink: {
//           primary: "#E6EDF3",
//           secondary: "#C9D1D9",
//           muted: "#8B949E",
//         },
//         success: { DEFAULT: "#238636", light: "#0D2D0D", text: "#3FB950" },
//         danger: { DEFAULT: "#DA3633", light: "#2D0000", text: "#F85149" },
//       },
//       animation: {
//         "fade-in": "fadeIn 0.2s ease-out",
//         "slide-in": "slideIn 0.25s ease-out",
//       },
//       keyframes: {
//         fadeIn: { "0%": { opacity: 0, transform: "translateY(6px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
//         slideIn: { "0%": { opacity: 0, transform: "translateX(-12px)" }, "100%": { opacity: 1, transform: "translateX(0)" } },
//       },
//     },
//   },
//   plugins: [],
// };
