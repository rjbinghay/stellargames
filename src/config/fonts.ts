// Central font config. Change `body` here and it propagates to heading,
// display, and the rest of the UI — everything aliases to body.
//
// `googleFamilies` is the list of `family=...` payloads for the Google
// Fonts URL. Only list fonts you actually want to load. If `body` is the
// system stack, this can be empty.

// Chakra UI's default body/heading font stack — clean, system-native.
const chakraDefaultStack =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';

export const fonts = {
  body: chakraDefaultStack,
  // Everything below aliases to body. Override individually if you want
  // a distinct face for headings or the wordmark.
  heading: chakraDefaultStack,
  display: chakraDefaultStack,
  // Mono is its own semantic concern (code, labels, meta). Keep separate.
  mono: "'JetBrains Mono', monospace",
};

export const googleFamilies = [
  "JetBrains+Mono:wght@400;500;600",
];

export const googleFontsHref =
  googleFamilies.length === 0
    ? ""
    : `https://fonts.googleapis.com/css2?${googleFamilies
        .map((f) => `family=${f}`)
        .join("&")}&display=swap`;
