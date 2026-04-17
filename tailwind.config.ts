import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        danger: "hsl(var(--danger))",
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(24, 28, 36, 0.12)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 18px 40px rgba(17, 24, 39, 0.18)",
      },
      fontFamily: {
        display: [
          "Space Grotesk",
          "Avenir Next",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
        body: [
          "Manrope",
          "Avenir Next",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      keyframes: {
        "float-in": {
          "0%": { opacity: "0", transform: "translateY(20px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.45", transform: "scaleX(0.98)" },
          "50%": { opacity: "1", transform: "scaleX(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "float-in": "float-in 700ms ease-out forwards",
        pulseLine: "pulseLine 1.8s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

