import plantsData from "@/data/plants.json";

export interface Plant {
  id: string;
  commonName: string;
  scientificName: string;
  type: "tree" | "shrub" | "perennial" | "annual" | "grass" | "groundcover" | "vine";
  nativeRegions: string[];
  zones: string[];
  sunNeeds: ("full" | "partial" | "shade")[];
  waterNeeds: "low" | "medium" | "high";
  soilTypes: string[];
  bloomMonths: number[];
  height: { min: number; max: number; unit: "ft" };
  spread: { min: number; max: number; unit: "ft" };
  wildlife: {
    pollinators: string[];
    birds: string[];
    beneficialInsects: string[];
    mammals: string[];
  };
  ecologicalRole: string;
  companionPlants: string[];
  avoidPlanting: string[];
  invasive: boolean;
  careNotes: string;
}

export interface PlantFilters {
  zone?: string;
  sun?: "full" | "partial" | "shade";
  waterNeeds?: "low" | "medium" | "high";
  type?: Plant["type"];
  wildlife?: string;       // matches any wildlife array entry
  bloomMonth?: number;
  search?: string;         // matches commonName or scientificName
}

const plants = plantsData as Plant[];

export function getPlants(filters: PlantFilters = {}): Plant[] {
  return plants.filter((p) => {
    if (p.invasive) return false;
    if (filters.zone && !p.zones.includes(filters.zone)) return false;
    if (filters.sun && !p.sunNeeds.includes(filters.sun)) return false;
    if (filters.waterNeeds && p.waterNeeds !== filters.waterNeeds) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.bloomMonth && !p.bloomMonths.includes(filters.bloomMonth)) return false;
    if (filters.wildlife) {
      const all = [
        ...p.wildlife.pollinators,
        ...p.wildlife.birds,
        ...p.wildlife.beneficialInsects,
        ...p.wildlife.mammals,
      ];
      if (!all.some((w) => w.toLowerCase().includes(filters.wildlife!.toLowerCase()))) return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!p.commonName.toLowerCase().includes(q) && !p.scientificName.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

export function getPlantById(id: string): Plant | undefined {
  return plants.find((p) => p.id === id);
}

export function getPlantsByIds(ids: string[]): Plant[] {
  return ids.map((id) => plants.find((p) => p.id === id)).filter(Boolean) as Plant[];
}
