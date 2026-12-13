/** Design tokens from the Figma style panel. Items marked verify: confirm in Dev Mode. */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#131313",
        cream: "#F6E8B9",
        tan: "#BEAE82",
        bronze: "#6C5830",
        brown: "#463208",
        /* verify */ rose: "#B34360",
        "rose-light": "#E8809A",
        gray1: "#CFD5DA",
        gray2: "#D4DCDE",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: [
          "clamp(2.75rem, 10vw, 5.625rem)",
          { lineHeight: "1.05" },
        ] /* 90px */,
        hero: [
          "clamp(2.5rem, 10vw, 9.6rem)",
          { lineHeight: "1.05" },
        ] /* ~154px, measured from the Figma PNG */,
        h2: [
          "clamp(2.25rem, 6vw, 3.75rem)",
          { lineHeight: "1.2" },
        ] /* 60px, as in the Figma style panel */,
        h3: ["1.875rem", { lineHeight: "1.25" }] /* 30px */,
        h4: ["1.5rem", { lineHeight: "1.3" }] /* 24px */,
        h5: ["1.25rem", { lineHeight: "1.3" }] /* 20px */,
        p: ["1.125rem", { lineHeight: "1.35" }] /* 18px */,
        small: ["1rem", { lineHeight: "1.4" }] /* 16px */,
      },
      backgroundImage: {
        gold: "linear-gradient(90deg,#463208 0%,#F6E8B9 35%,#BEAE82 65%,#463208 100%)",
        "gold-deep":
          "linear-gradient(90deg,#BEAE82 0%,#F6E8B9 2%,#6C5830 7%,#7D6A38 50%,#6C5830 93%,#F6E8B9 98%,#BEAE82 100%)" /* bright ends like Figma; text sits on the dark middle (white text >= 5:1) */,
        "gold-strip":
          "linear-gradient(90deg,#BEAE82 0%,#F6E8B9 5%,#6C5830 20%,#7D6A38 50%,#6C5830 80%,#F6E8B9 95%,#BEAE82 100%)",
        "gold-text":
          "linear-gradient(90deg,#6C5830 0%,#BEAE82 45%,#F6E8B9 75%,#F6E8B9 100%)",
      },
    },
  },
};
