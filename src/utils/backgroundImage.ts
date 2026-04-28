export type BackgroundScope = "auth" | "app";

const IMAGE_LIST_STORAGE_KEY = "background-images";

const getActiveImageStorageKey = (scope: BackgroundScope) =>
  `background-active-image:${scope}`;

export const getStoredBackgroundImages = () => {
  if (typeof window === "undefined") return [];

  const stored = window.localStorage.getItem(IMAGE_LIST_STORAGE_KEY);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
};

export const storeBackgroundImages = (images: string[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(IMAGE_LIST_STORAGE_KEY, JSON.stringify(images));
};

export const getActiveBackgroundImage = (scope: BackgroundScope) => {
  if (typeof window === "undefined") return "";
  return (
    window.sessionStorage.getItem(getActiveImageStorageKey(scope)) ?? ""
  );
};

export const setActiveBackgroundImage = (
  scope: BackgroundScope,
  url: string,
) => {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(getActiveImageStorageKey(scope), url);
};

export const pickRandomBackgroundImage = (
  images: string[],
  exclude?: string,
) => {
  if (images.length === 0) return "";
  if (images.length === 1) return images[0];

  const filtered = exclude ? images.filter((image) => image !== exclude) : images;
  const pool = filtered.length > 0 ? filtered : images;

  return pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
};

export const rotateStoredBackgroundImage = (scope: BackgroundScope) => {
  const images = getStoredBackgroundImages();
  const currentImage = getActiveBackgroundImage(scope);
  const nextImage = pickRandomBackgroundImage(images, currentImage);

  if (nextImage) setActiveBackgroundImage(scope, nextImage);

  return nextImage;
};
