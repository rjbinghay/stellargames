import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import App from "./App";
import theme from "./theme";
import "./index.css";
import { AuthProvider } from "./services/AuthContext";
import { googleFontsHref } from "./config/fonts";

if (googleFontsHref) {
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = googleFontsHref;
  document.head.appendChild(fontLink);
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initalColorMode} />
      <AuthProvider>
        <App />
      </AuthProvider>
    </ChakraProvider>
  </React.StrictMode>,
);
