const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const appConfig = {
  apiBaseUrl: trimTrailingSlash(
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  ),
  rawgApiBaseUrl: trimTrailingSlash(
    import.meta.env.VITE_RAWG_API_BASE_URL || "https://api.rawg.io/api",
  ),
  rawgApiKey: import.meta.env.VITE_RAWG_API_KEY || "",
};

export default appConfig;
