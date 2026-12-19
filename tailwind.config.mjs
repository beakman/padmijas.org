/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  // Touch screens fire false hovers on tap
  future: { hoverOnlyWhenSupported: true },
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    fontFamily: {
      'sans': ['Figtree', '"Figtree Fallback"', '"Figtree Fallback Roboto"', 'system-ui', 'sans-serif'],
      'serif': ['serif'],
      'mono': ['ui-monospace'],
      'heading': ['Figtree', '"Figtree Fallback"', '"Figtree Fallback Roboto"', 'system-ui', 'sans-serif'],
      'body': ['Figtree', '"Figtree Fallback"', '"Figtree Fallback Roboto"', 'system-ui', 'sans-serif'],
    },
    extend: {
      animation: {
        marquee: "marquee 120s linear infinite",
      },
      keyframes: {
        marquee: {
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionTimingFunction: {
        "strong-out": "var(--ease-out)",
      },
      colors: {
        // The palette of the redesign: ink for text, purple-700 for actions
        // Test: green in place of purple, #134E44 as the 700 step
        purple: {
          50: "#EEF6F4",
          100: "#DCECE7",
          200: "#B6D8CE",
          300: "#86BBAC",
          400: "#559A89",
          500: "#2E7C6B",
          600: "#1D6457",
          700: "#134E44",
          800: "#0E3D35",
          900: "#0A2E28",
          950: "#061C18",
        },
        ink: "#1B1736",
        mute: "#55516B",
        line: "#EEEAF5",
        field: "#F6F4FA",
        cream: "#FBF6EC",
        "pad-soft": "#FEFAC3",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        pad: "hsl(var(--pad))",
        primary: {
          DEFAULT: "hsl(var(--pad))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        xl: `calc(var(--radius) + 4px)`,
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
