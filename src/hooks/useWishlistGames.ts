import { useEffect, useState } from "react";
import { useAuth } from "../services/AuthContext";
import {
  getWishlistGames,
  WISHLIST_CHANGED_EVENT,
} from "../utils/wishlist";
import { RecentlyViewedGame } from "../utils/recentlyViewed";

const useWishlistGames = () => {
  const { user } = useAuth();
  const [wishlistGames, setWishlistGames] = useState<RecentlyViewedGame[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const syncWishlist = () => {
      if (!user) {
        setWishlistGames([]);
        setError("");
        return;
      }

      setIsLoading(true);
      setError("");
      getWishlistGames(true)
        .then((games) => {
          if (isMounted) setWishlistGames(games);
        })
        .catch((err) => {
          if (!isMounted) return;
          setWishlistGames([]);
          setError(err.message || "Could not load wishlist.");
        })
        .finally(() => {
          if (isMounted) setIsLoading(false);
        });
    };

    syncWishlist();

    window.addEventListener(WISHLIST_CHANGED_EVENT, syncWishlist);

    return () => {
      isMounted = false;
      window.removeEventListener(WISHLIST_CHANGED_EVENT, syncWishlist);
    };
  }, [user]);

  return { wishlistGames, isLoading, error };
};

export default useWishlistGames;
