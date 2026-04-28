import { useEffect, useLayoutEffect, useState } from "react";
import { CanceledError } from "axios";
import apiClient, { apiRoutes } from "../services/apiClient";
import { ShortScreenshot } from "./useGames";
import {
  BackgroundScope,
  getActiveBackgroundImage,
  getStoredBackgroundImages,
  pickRandomBackgroundImage,
  setActiveBackgroundImage,
  storeBackgroundImages,
} from "../utils/backgroundImage";

interface BackgroundGame {
  short_screenshots?: ShortScreenshot[];
}

const preloadImage = (url: string) =>
  new Promise<string>((resolve, reject) => {
    const image = new window.Image();
    image.src = url;
    image.onload = () => resolve(url);
    image.onerror = () => reject(new Error("Failed to preload image"));
  });

const useRandomGameBackground = (
  scope: BackgroundScope,
  refreshKey?: string,
) => {
  const [imageUrl, setImageUrl] = useState(() =>
    getActiveBackgroundImage(scope),
  );

  useLayoutEffect(() => {
    const currentImage = getActiveBackgroundImage(scope);
    const cachedImages = getStoredBackgroundImages();

    if (currentImage && currentImage !== imageUrl) {
      setImageUrl(currentImage);
      return;
    }

    if (!currentImage && cachedImages.length > 0) {
      const cachedUrl = pickRandomBackgroundImage(cachedImages);
      if (cachedUrl) {
        setActiveBackgroundImage(scope, cachedUrl);
        setImageUrl(cachedUrl);
      }
    }
  }, [scope, refreshKey, imageUrl]);

  useEffect(() => {
    const cachedImages = getStoredBackgroundImages();
    const activeImage = getActiveBackgroundImage(scope);

    if (activeImage) {
      setImageUrl(activeImage);
    } else if (cachedImages.length > 0) {
      const cachedUrl = pickRandomBackgroundImage(cachedImages);
      if (cachedUrl) {
        setActiveBackgroundImage(scope, cachedUrl);
        setImageUrl(cachedUrl);
      }
    }

    const controller = new AbortController();

    apiClient
      .get<BackgroundGame[]>(apiRoutes.stellar.games, {
        signal: controller.signal,
      })
      .then(async (res) => {
        const images = res.data.flatMap((game) =>
          (game.short_screenshots ?? []).map((screenshot) => screenshot.image),
        );

        if (images.length === 0) return;

        storeBackgroundImages(images);

        const currentImage = getActiveBackgroundImage(scope);
        if (currentImage && images.includes(currentImage)) {
          if (!imageUrl) setImageUrl(currentImage);
          return;
        }

        const selectedUrl = pickRandomBackgroundImage(images);
        if (!selectedUrl) return;

        try {
          await preloadImage(selectedUrl);
          setActiveBackgroundImage(scope, selectedUrl);
          setImageUrl(selectedUrl);
        } catch {
          setActiveBackgroundImage(scope, selectedUrl);
          setImageUrl(selectedUrl);
        }
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
      });

    return () => controller.abort();
  }, [scope, imageUrl]);

  return imageUrl;
};

export default useRandomGameBackground;
