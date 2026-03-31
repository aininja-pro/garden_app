"use client";

import { useState } from "react";
import { Button, Input, Badge } from "@/components/ui";
import { usePlannerStore } from "@/lib/store";

export function Step4ExistingPlants() {
  const { existingPlants, setExistingPlants, nextStep, prevStep, location } = usePlannerStore();
  const [input, setInput] = useState("");

  function addPlant() {
    const name = input.trim();
    if (!name || existingPlants.includes(name)) return;
    setExistingPlants([...existingPlants, name]);
    setInput("");
  }

  function removeOne(name: string) {
    setExistingPlants(existingPlants.filter((p) => p !== name));
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      addPlant();
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)] mb-2">
        Any plants already in your yard?
      </h2>
      <p className="text-[var(--color-text-muted)] mb-8">
        Optional — but if you tell us what's already there, we'll build around it instead of starting from scratch. Common names are fine.
      </p>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="e.g. Rose bush, oak tree, ornamental grass..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          aria-label="Add existing plant"
          className="flex-1"
        />
        <Button
          variant="secondary"
          onClick={addPlant}
          disabled={!input.trim()}
          aria-label="Add plant to list"
        >
          Add
        </Button>
      </div>

      {existingPlants.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {existingPlants.map((name) => (
            <span key={name} className="inline-flex items-center gap-1">
              <Badge variant="default">{name}</Badge>
              <button
                onClick={() => removeOne(name)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                aria-label={`Remove ${name}`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path d="M2 2l8 8M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </span>
          ))}
        </div>
      )}

      {existingPlants.length === 0 && (
        <p className="text-sm text-[var(--color-text-muted)] mb-6 italic">
          No existing plants added — we'll design from a blank slate.
        </p>
      )}

      {location && (
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-4 mb-6 text-sm">
          <div className="font-medium text-[var(--color-text)] mb-1">
            Zone {location.zone} · {location.zoneRange}
          </div>
          <div className="text-[var(--color-text-muted)] text-xs truncate">{location.address}</div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="secondary" onClick={prevStep}>
          Back
        </Button>
        <Button onClick={nextStep}>
          Generate my plan
        </Button>
      </div>
    </div>
  );
}
