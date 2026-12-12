import type { Dispatch, SetStateAction } from "react";
import type { CategoryId, DestinationItem, RegionId } from "./destinationData";
import { MAP_PINS } from "./destinationData";

export interface ExplorerProps {
  selectedGovernorate: string;
  setSelectedGovernorate: Dispatch<SetStateAction<string>>;
  selectedCategory: CategoryId;
  setSelectedCategory: Dispatch<SetStateAction<CategoryId>>;
  selectedRegion: RegionId;
  setSelectedRegion: Dispatch<SetStateAction<RegionId>>;
  selectedSeason: string;
  setSelectedSeason: Dispatch<SetStateAction<string>>;
  selectedBudget: string;
  setSelectedBudget: Dispatch<SetStateAction<string>>;
  activePin: (typeof MAP_PINS)[number];
  setActivePinId: Dispatch<SetStateAction<string>>;
  filteredDestinations: DestinationItem[];
  savedIds: string[];
  toggleSaved: (id: string) => void;
  resetFilters: () => void;
  showAllHint: boolean;
  setShowAllHint: Dispatch<SetStateAction<boolean>>;
}
