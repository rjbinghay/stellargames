import { Genre } from "./hooks/useGenres";
import { Platform } from "./hooks/usePlatformsList";
import { SortOrder } from "./components/SortSelector";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: SortOrder | null;
  searchText: string | null;
}
