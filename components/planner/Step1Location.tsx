"use client";

import { useState } from "react";
import { Button, Input } from "@/components/ui";
import { usePlannerStore } from "@/lib/store";

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
  address: {
    postcode?: string;
    [key: string]: string | undefined;
  };
}

// Geocode using the free Nominatim API (OpenStreetMap) with address details
async function geocode(
  address: string
): Promise<{ lat: number; lng: number; display: string; zip: string } | null> {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    address
  )}&format=json&limit=1&addressdetails=1&countrycodes=us`;
  const res = await fetch(url, { headers: { "Accept-Language": "en" } });
  const data: NominatimResult[] = await res.json();
  if (!data[0]) return null;
  const item = data[0];
  let zip = item.address?.postcode ?? "";

  // Fallback: if no ZIP from forward geocode, reverse geocode the coordinates
  if (!zip) {
    const revUrl = `https://nominatim.openstreetmap.org/reverse?lat=${item.lat}&lon=${item.lon}&format=json&addressdetails=1&zoom=18`;
    const revRes = await fetch(revUrl, { headers: { "Accept-Language": "en" } });
    if (revRes.ok) {
      const revData = await revRes.json();
      zip = revData.address?.postcode ?? "";
    }
  }

  return {
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
    display: item.display_name,
    zip,
  };
}

export function Step1Location() {
  const { setLocation, setWeather, nextStep } = usePlannerStore();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!address.trim()) return;
    setError("");
    setLoading(true);

    try {
      // 1. Geocode the address
      const geo = await geocode(address);
      if (!geo) throw new Error("Address not found. Try a more specific address or ZIP code.");
      if (!geo.zip) throw new Error("Could not determine ZIP code for this address. Try including the ZIP code.");

      // 2. Fetch zone + weather in parallel
      const [zoneRes, weatherRes] = await Promise.all([
        fetch(`/api/zone?zip=${encodeURIComponent(geo.zip)}`),
        fetch(`/api/weather?lat=${geo.lat}&lng=${geo.lng}`),
      ]);

      if (!zoneRes.ok) throw new Error("Could not determine hardiness zone for this location.");
      if (!weatherRes.ok) throw new Error("Could not fetch weather data.");

      const zone = await zoneRes.json();
      const weather = await weatherRes.json();

      setLocation({
        address: geo.display,
        lat: geo.lat,
        lng: geo.lng,
        zone: zone.zone,
        zoneRange: zone.tempRange,
      });
      setWeather(weather);
      nextStep();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)] mb-2">
        Where is your yard?
      </h2>
      <p className="text-[var(--color-text-muted)] mb-8">
        We'll use your location to find your USDA hardiness zone and current weather — so every recommendation fits your actual growing conditions.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Address or ZIP code"
          placeholder="e.g. 42 Oak Lane, Portland OR, or 97201"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          hint="Your address stays in your browser — we never store it."
          error={error}
          disabled={loading}
          autoComplete="street-address"
        />
        <Button type="submit" loading={loading} className="self-start" size="lg">
          Find my zone
        </Button>
      </form>
    </div>
  );
}
