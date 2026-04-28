import { extendTheme, ThemeConfig } from "@chakra-ui/react";
import { fonts } from "./config/fonts";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: fonts.heading,
    body: fonts.body,
    mono: fonts.mono,
  },
  colors: {
    stellar: {
      bg: "#0d1320",
      bgElev: "#141c2e",
      bgCard: "#1a2338",
      border: "#2a3550",
      text: "#e8ecf4",
      textDim: "#9aa5bd",
      textFaint: "#6b7693",
      accent: "#f4a261",
      accentDim: "#b87a47",
      success: "#7dd3a8",
      danger: "#e07a7a",
    },
    // Remap gray scale so existing gray.* references pick up the new palette
    gray: {
      50: "#e8ecf4",
      100: "#d5dbe8",
      200: "#9aa5bd",
      300: "#9aa5bd",
      400: "#9aa5bd",
      500: "#6b7693",
      600: "#2a3550",
      700: "#1a2338",
      800: "#141c2e",
      900: "#0d1320",
    },
    // Nudge blue toward the warm accent so hover borders match
    blue: {
      300: "#f4a261",
      400: "#f4a261",
      500: "#b87a47",
    },
    orange: {
      300: "#f4a261",
      400: "#f4a261",
      500: "#b87a47",
    },
  },
  semanticTokens: {
    colors: {
      "chakra-body-bg": { _light: "#0d1320", _dark: "#0d1320" },
      "chakra-body-text": { _light: "#e8ecf4", _dark: "#e8ecf4" },
      "chakra-border-color": { _light: "#2a3550", _dark: "#2a3550" },
      "chakra-subtle-bg": { _light: "#141c2e", _dark: "#141c2e" },
    },
  },
  styles: {
    global: {
      "html, body": {
        bg: "#0d1320",
        color: "#e8ecf4",
        minHeight: "100vh",
      },
      body: {
        backgroundImage:
          "radial-gradient(ellipse at top right, rgba(244, 162, 97, 0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(125, 211, 168, 0.04), transparent 50%)",
        backgroundAttachment: "fixed",
        fontFamily: fonts.body,
        lineHeight: 1.6,
      },
      a: {
        color: "#f4a261",
        transition: "color 0.2s",
        _hover: { color: "#fff", textDecoration: "none" },
      },
      "h1, h2, h3, h4, h5, h6": {
        fontFamily: fonts.heading,
        letterSpacing: "-0.01em",
        fontWeight: 500,
      },
    },
  },
  components: {
    Heading: {
      baseStyle: {
        fontFamily: fonts.heading,
        fontWeight: 500,
        letterSpacing: "-0.01em",
      },
    },
    Link: {
      baseStyle: {
        color: "#f4a261",
        _hover: { color: "#fff", textDecoration: "none" },
      },
    },
    Button: {
      baseStyle: {
        fontFamily: fonts.body,
        fontWeight: 500,
      },
    },
  },
});

export default theme;
