/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0B0F",
        "bg-secondary": "#111116",
        card: "#17171F",
        accent: "#A78BFA",
        "accent-2": "#60A5FA",
        text: "#F5F5F7",
        "text-muted": "#A1A1AA",
        border: "rgba(255,255,255,0.09)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
