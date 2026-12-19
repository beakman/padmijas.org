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
        // Test: the corporate colours, yellow, white and black, in place of purple
        purple: {
          50: "#F7F7F7",
          100: "#EEEEEE",
          200: "#DDDDDD",
          300: "#BDBDBD",
          400: "#9A9A9A",
          500: "#6F6F6F",
          600: "#3D3D3D",
          700: "#2B2A27",
          800: "#1E1D1B",
          900: "#1E1D1B",
          950: "#1E1D1B",
        },
        ink: "#2B2A27",
        mute: "#5C5C5C",
        line: "#ECECEC",
        field: "#F5F5F5",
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
