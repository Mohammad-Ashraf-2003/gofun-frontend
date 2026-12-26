"use client";

import DestinationGrid from "../DestinationGrid/DestinationGrid";
import DestinationMap from "../DestinationMap/DestinationMap";
import DestinationFilters from "../DestinationFilters/DestinationFilters";
import DestinationHero from "../DestinationHero/DestinationHero";

import { useMemo, useState } from "react";
import AiPlanner from "../AiPlanner/AiPlanner";
import Testimonials from "../Testimonials/Testimonials";
import SafetyBanner from "../SafetyBanner/SafetyBanner";
import styles from "./DestinationExplorer.module.scss";

import { MAP_PINS, DESTINATIONS } from "../../destinationData";
import type { CategoryId, RegionId } from "../../destinationData";

const DestinationExplorer = () => {
  const [selectedGovernorate, setSelectedGovernorate] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("all");
  const [selectedSeason, setSelectedSeason] = useState("spring");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [activePinId, setActivePinId] = useState("rum");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showAllHint, setShowAllHint] = useState(false);

  const activePin =
    MAP_PINS.find((pin) => pin.id === activePinId) ?? MAP_PINS[3];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((item) => {
      if (selectedCategory !== "all") {
        if (!item.categories.includes(selectedCategory)) return false;
      }
      if (selectedRegion !== "all" && item.region !== selectedRegion) {
        return false;
      }
      if (
        selectedGovernorate !== "all" &&
        item.id !== selectedGovernorate &&
        !item.governorate.includes(selectedGovernorate)
      ) {
        return false;
      }
      if (selectedBudget === "low" && item.price >= 30) return false;
      if (selectedBudget === "mid" && (item.price < 30 || item.price > 50))
        return false;
      if (selectedBudget === "high" && item.price <= 50) return false;
      if (!item.seasons.includes(selectedSeason as "spring" | "summer" | "autumn")) return false;
      return true;
    });
  }, [
    selectedCategory,
    selectedRegion,
    selectedGovernorate,
    selectedBudget,
    selectedSeason,
  ]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetFilters = () => {
    setSelectedGovernorate("all");
    setSelectedCategory("all");
    setSelectedRegion("all");
    setSelectedBudget("all");
    setSelectedSeason("spring");
  };

  return (
      <div className={styles.pageShell}>
        <DestinationHero selectedGovernorate={selectedGovernorate} setSelectedGovernorate={setSelectedGovernorate} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} selectedSeason={selectedSeason} setSelectedSeason={setSelectedSeason} selectedBudget={selectedBudget} setSelectedBudget={setSelectedBudget} setSelectedRegion={setSelectedRegion} />

        <DestinationFilters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />

        <DestinationMap activePin={activePin} setActivePinId={setActivePinId} />

        <DestinationGrid selectedCategory={selectedCategory} selectedRegion={selectedRegion} selectedGovernorate={selectedGovernorate} selectedBudget={selectedBudget} filteredDestinations={filteredDestinations} savedIds={savedIds} toggleSaved={toggleSaved} resetFilters={resetFilters} showAllHint={showAllHint} setShowAllHint={setShowAllHint} />

        <AiPlanner />

        <Testimonials />

        <SafetyBanner />

      </div>
  );
};

export default DestinationExplorer;
