import { Genre } from "./hooks/useGenres";
import { Platform } from "./hooks/usePlatformsList";
import { SortOrder } from "./components/SortSelector";

export interface GameTag {
  id: number;
  name: string;
  slug: string;
}

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: SortOrder | null;
  searchText: string | null;
  tag: GameTag | null;
}
