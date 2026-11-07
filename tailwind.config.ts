import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ink-900": "#0F1A2B",
        "ink-800": "#172640",
        "gold-500": "#C8A24A",
        "gold-700": "#8A6A1A",
        "ivory-50": "#FAF6EC",
        "ivory-100": "#F3ECDA",
        line: "#E6DCC3",
        text: "#1B2433",
        muted: "#5B6475",
        whatsapp: "#25D366",
        error: "#B42318",
        success: "#1E7B4F",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "sans-serif"],
        arabic: ["var(--font-amiri)", "Traditional Arabic", "serif"],
      },
      fontSize: {
        body: ["1rem", { lineHeight: "1.7" }], // 16px
        lead: ["1.1875rem", { lineHeight: "1.6" }], // 19px (18-20px range)
        small: ["0.875rem", { lineHeight: "1.5" }], // 14px
        // H3: 20px to 24px (1.3)
        h3: ["clamp(1.25rem, 2vw, 1.5rem)", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        // H2: 28px to 40px (1.2)
        h2: ["clamp(1.75rem, 3.5vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        // H1: fluid 36px to 56px (1.1, -0.02em)
        h1: ["clamp(2.25rem, 5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        btn: "8px",
        card: "12px",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        subtle: "0 2px 8px rgba(15, 26, 43, 0.04)",
        nav: "0 4px 16px rgba(15, 26, 43, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
