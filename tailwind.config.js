export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        bg: "#0B0E14",
        "bg-elevated": "#10141C",
        surface: "#141925",
        "surface-hover": "#1A2130",

        border: {
          DEFAULT: "#232A3A",
          hover: "#303952",
        },

        ink: {
          DEFAULT: "#EDEFF4",
          muted: "#97A1B5",
          dim: "#5B6478",
        },

        signal: {
          DEFAULT: "#4F8CFF",
          dim: "#2E4A80",
          soft: "#8FB3FF",
        },

        gold: {
          DEFAULT: "#C9A876",
          soft: "#DEC79A",
        },
      },

      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, rgba(151,161,181,0.14) 1px, transparent 1px)",
      },

      backgroundSize: {
        grid: "28px 28px",
      },

      keyframes: {
        "pulse-ring": {
          "0%": {
            transform: "scale(0.9)",
            opacity: "0.7",
          },
          "70%": {
            transform: "scale(1.6)",
            opacity: "0",
          },
          "100%": {
            transform: "scale(1.6)",
            opacity: "0",
          },
        },

        blink: {
          "0%, 49%": {
            opacity: "1",
          },
          "50%, 100%": {
            opacity: "0",
          },
        },

        "float-slow": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
      },

      animation: {
        "pulse-ring":
          "pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        blink: "blink 1.1s step-end infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
    },
  },

  plugins: [],
};