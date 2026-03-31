export interface ZoneResult {
  zone: string;       // e.g. "6b"
  tempRange: string;  // e.g. "-5°F to 0°F"
}

// USDA Plant Hardiness Zone API via phzmapi.org (ZIP-code based)
// Docs: https://phzmapi.org/
export async function getZone(zip: string): Promise<ZoneResult> {
  const url = `https://phzmapi.org/${zip}.json`;
  const res = await fetch(url, { next: { revalidate: 86400 } }); // cache 24 hours
  if (!res.ok) throw new Error(`Zone lookup failed: ${res.status}`);
  const data = await res.json();
  return {
    zone: data.zone,
    tempRange: data.temperature_range,
  };
}

// Zone compatibility check — returns true if a plant's zone list includes the user's zone
export function isZoneCompatible(plantZones: string[], userZone: string): boolean {
  return plantZones.includes(userZone);
}

// Parse a zone string into a numeric sort key (e.g. "6b" → 6.5, "10a" → 10.0)
export function zoneToNumber(zone: string): number {
  const match = zone.match(/^(\d+)([ab])?$/);
  if (!match) return 0;
  const base = parseInt(match[1], 10);
  const sub = match[2] === "b" ? 0.5 : 0;
  return base + sub;
}
