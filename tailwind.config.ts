/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed": "#2b1611",
        "on-surface-variant": "#41493e",
        "on-background": "#1b1c1c",
        "surface-container-low": "#f6f3f2",
        "on-tertiary-fixed-variant": "#42493e",
        "secondary": "#755750",
        "primary-fixed": "#acf4a4",
        "inverse-surface": "#303030",
        "outline": "#717a6d",
        "surface": "#fcf9f8",
        "tertiary": "#363d33",
        "surface-container-highest": "#e5e2e1",
        "primary": "#00450d",
        "surface-variant": "#e5e2e1",
        "on-primary-fixed-variant": "#0c5216",
        "error-container": "#ffdad6",
        "surface-container": "#f0eded",
        "secondary-container": "#ffd7ce",
        "on-tertiary-fixed": "#171d14",
        "surface-container-high": "#eae7e7",
        "on-error-container": "#93000a",
        "on-secondary-container": "#7a5b54",
        "tertiary-container": "#4d5449",
        "primary-fixed-dim": "#91d78a",
        "secondary-fixed": "#ffdad2",
        "on-secondary": "#ffffff",
        "surface-dim": "#dcd9d9",
        "on-primary-container": "#90d689",
        "surface-container-lowest": "#ffffff",
        "on-tertiary": "#ffffff",
        "on-surface": "#1b1c1c",
        "inverse-primary": "#91d78a",
        "background": "#fcf9f8",
        "tertiary-fixed-dim": "#c2c9bb",
        "outline-variant": "#c0c9bb",
        "on-primary-fixed": "#002203",
        "on-primary": "#ffffff",
        "primary-container": "#1b5e20",
        "inverse-on-surface": "#f3f0ef",
        "error": "#ba1a1a",
        "surface-bright": "#fcf9f8",
        "on-error": "#ffffff",
        "surface-tint": "#2a6b2c",
        "secondary-fixed-dim": "#e5beb5",
        "tertiary-fixed": "#dee5d6",
        "on-tertiary-container": "#c1c8ba",
        "on-secondary-fixed-variant": "#5c403a"
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem"
      },
      spacing: {
        "margin-safe": "32px",
        base: "8px",
        "section-padding-mobile": "64px",
        gutter: "24px",
        "section-padding-desktop": "120px",
        "max-width": "1280px"
      },
      fontFamily: {
        "headline-md": ["Manrope"],
        "display-lg": ["Manrope"],
        "body-lg": ["Manrope"],
        "headline-lg": ["Manrope"],
        "display-lg-mobile": ["Manrope"],
        "body-md": ["Manrope"],
        "label-md": ["Manrope"]
      },
      fontSize: {
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "display-lg-mobile": ["36px", { lineHeight: "44px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }]
      }
    }
  }
}
