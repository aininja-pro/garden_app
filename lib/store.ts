"use client";

import { create } from "zustand";

// ---- Types ----

export type SunExposure = "full" | "partial" | "shade";
export type SoilType = "clay" | "loam" | "sandy" | "rocky";
export type Moisture = "wet" | "average" | "dry";
export type YardGoal =
  | "pollinators"
  | "songbirds"
  | "butterflies"
  | "beneficial-insects"
  | "hummingbirds"
  | "small-mammals"
  | "amphibians";

export interface LocationData {
  address: string;
  lat: number;
  lng: number;
  zone: string;
  zoneRange: string;
}

export interface WeatherSnapshot {
  currentTemp: number;
  frostRisk: boolean;
  frostDate: string | null;
  season: "spring" | "summer" | "fall" | "winter";
  summary: string;
}

export interface YardConditions {
  width: number;
  height: number;
  unit: "ft" | "m";
  sunExposure: SunExposure;
  soilType: SoilType;
  moisture: Moisture;
}

export interface PlanResult {
  plants: Array<{
    id: string;
    commonName: string;
    reason: string;
    priority: number;
  }>;
  layout: {
    zones: Array<{ name: string; description: string }>;
    suggested_placements: Array<{ plantId: string; zone: string; notes: string }>;
  };
  ecosystem_story: string;
  wildlife_connections: Array<{
    animal: string;
    plants: string[];
    missing: string[];
  }>;
  seasonal_tasks: Array<{
    month: number;
    task: string;
    category: "plant" | "prune" | "leave" | "watch";
  }>;
}

export interface PlannerState {
  // Wizard navigation
  step: 1 | 2 | 3 | 4 | 5;
  setStep: (step: 1 | 2 | 3 | 4 | 5) => void;
  nextStep: () => void;
  prevStep: () => void;

  // Step 1 — Location
  location: LocationData | null;
  weather: WeatherSnapshot | null;
  setLocation: (data: LocationData) => void;
  setWeather: (data: WeatherSnapshot) => void;

  // Step 2 — Yard conditions
  conditions: YardConditions;
  setConditions: (data: Partial<YardConditions>) => void;

  // Step 3 — Goals
  goals: YardGoal[];
  toggleGoal: (goal: YardGoal) => void;

  // Step 4 — Existing plants
  existingPlants: string[];
  setExistingPlants: (plants: string[]) => void;

  // Step 5 — AI results
  planResult: PlanResult | null;
  planStreaming: boolean;
  planRaw: string;
  setPlanStreaming: (v: boolean) => void;
  appendPlanRaw: (chunk: string) => void;
  setPlanResult: (result: PlanResult) => void;

  // Reset
  reset: () => void;
}

const defaultConditions: YardConditions = {
  width: 40,
  height: 30,
  unit: "ft",
  sunExposure: "full",
  soilType: "loam",
  moisture: "average",
};

export const usePlannerStore = create<PlannerState>((set, get) => ({
  step: 1,
  setStep: (step) => set({ step }),
  nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 5) as 1 | 2 | 3 | 4 | 5 })),
  prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) as 1 | 2 | 3 | 4 | 5 })),

  location: null,
  weather: null,
  setLocation: (data) => set({ location: data }),
  setWeather: (data) => set({ weather: data }),

  conditions: defaultConditions,
  setConditions: (data) =>
    set((s) => ({ conditions: { ...s.conditions, ...data } })),

  goals: [],
  toggleGoal: (goal) =>
    set((s) => ({
      goals: s.goals.includes(goal)
        ? s.goals.filter((g) => g !== goal)
        : [...s.goals, goal],
    })),

  existingPlants: [],
  setExistingPlants: (plants) => set({ existingPlants: plants }),

  planResult: null,
  planStreaming: false,
  planRaw: "",
  setPlanStreaming: (v) => set({ planStreaming: v }),
  appendPlanRaw: (chunk) => set((s) => ({ planRaw: s.planRaw + chunk })),
  setPlanResult: (result) => set({ planResult: result, planStreaming: false }),

  reset: () =>
    set({
      step: 1,
      location: null,
      weather: null,
      conditions: defaultConditions,
      goals: [],
      existingPlants: [],
      planResult: null,
      planStreaming: false,
      planRaw: "",
    }),
}));
