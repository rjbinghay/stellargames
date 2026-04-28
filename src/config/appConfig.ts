export const AUTH_BACKGROUND_OPACITY = 0.02;
export const APP_BACKGROUND_OPACITY = 0.02;
export const GAME_DETAIL_BACKGROUND_OPACITY = 0.02;
export const LAYOUT_WIDTH = "1440px";

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");
const normalizeBasePath = (value: string) => {
  if (!value || value === "/") return "/";

  const withoutTrailingSlash = trimTrailingSlash(value);
  return withoutTrailingSlash.startsWith("/")
    ? withoutTrailingSlash
    : `/${withoutTrailingSlash}`;
};

export const appConfig = {
  appBasePath: normalizeBasePath(import.meta.env.VITE_APP_BASE_PATH || "/"),
  apiBaseUrl: trimTrailingSlash(
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  ),
};

export default appConfig;
