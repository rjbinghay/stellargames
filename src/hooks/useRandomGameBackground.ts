import { useEffect, useState } from "react";
import { CanceledError } from "axios";
import apiClient from "../services/api-client";

interface GamesResponse {
  results: { background_image: string }[];
}

const useRandomGameBackground = () => {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .get<GamesResponse>("/games", {
        signal: controller.signal,
        params: { page_size: 20, ordering: "-rating" },
      })
      .then((res) => {
        const images = res.data.results
          .map((g) => g.background_image)
          .filter(Boolean);
        if (images.length === 0) return;
        const url = images[Math.floor(Math.random() * images.length)];
        const img = new window.Image();
        img.src = url;
        img.onload = () => setImageUrl(url);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
      });
    return () => controller.abort();
  }, []);

  return imageUrl;
};

export default useRandomGameBackground;
