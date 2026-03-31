import { NextRequest, NextResponse } from "next/server";
import { getPlants } from "@/lib/plants";
import type { PlantFilters } from "@/lib/plants";

export const dynamic = "force-static"; // no request-time APIs needed

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const filters: PlantFilters = {};
  if (searchParams.get("zone")) filters.zone = searchParams.get("zone")!;
  if (searchParams.get("sun"))
    filters.sun = searchParams.get("sun") as PlantFilters["sun"];
  if (searchParams.get("waterNeeds"))
    filters.waterNeeds = searchParams.get("waterNeeds") as PlantFilters["waterNeeds"];
  if (searchParams.get("type"))
    filters.type = searchParams.get("type") as PlantFilters["type"];
  if (searchParams.get("wildlife")) filters.wildlife = searchParams.get("wildlife")!;
  if (searchParams.get("bloomMonth"))
    filters.bloomMonth = parseInt(searchParams.get("bloomMonth")!, 10);
  if (searchParams.get("search")) filters.search = searchParams.get("search")!;

  const plants = getPlants(filters);
  return NextResponse.json(plants);
}
