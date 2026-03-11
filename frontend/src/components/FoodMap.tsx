import { useMemo, useState } from "react";
import IndiaMap, { type MapPin } from "./IndiaMap";
import FoodAutopsyModal from "./FoodAutopsyModal";
import { useVendorMapData } from "../hooks/useVendors";
import type { GeoJSONCollection } from "../types";

const CITIES = ["All Cities", "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Kolkata", "Ahmedabad", "Chennai", "Pune", "Lucknow", "Amritsar"];
const FOOD_TYPES = ["All Types", "Chaat", "Pav Bhaji", "Idli", "Biryani", "Kathi Roll", "Thali", "Kulcha", "Dosa", "Misal", "Kebab"];

const FoodMap = () => {
  const [selectedVendor, setSelectedVendor] = useState<MapPin | null>(null);
  const [cityFilter, setCityFilter] = useState("All Cities");
  const [foodFilter, setFoodFilter] = useState("All Types");
  const [showModal, setShowModal] = useState(false);

  const { data: geo, isLoading, isError } = useVendorMapData();

  const apiPins = useMemo((): MapPin[] | null => {
    const collection = geo as GeoJSONCollection | undefined;
    if (!collection?.features?.length) return null;

    const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

    // Rough projection of India lat/lng into the SVG coordinate space used by `IndiaMap`.
    // Keeps the existing "forensic India outline" UI, but makes pins data-driven.
    const project = (lat: number, lng: number) => {
      const minLng = 68;
      const maxLng = 97;
      const minLat = 6;
      const maxLat = 37;

      const xMin = 130;
      const xMax = 330;
      const yMin = 80;
      const yMax = 400;

      const xT = (clamp(lng, minLng, maxLng) - minLng) / (maxLng - minLng);
      const yT = (clamp(lat, minLat, maxLat) - minLat) / (maxLat - minLat);

      return {
        x: xMin + xT * (xMax - xMin),
        y: yMax - yT * (yMax - yMin), // invert so north is up
      };
    };

    return collection.features.map((f) => {
      const [lng, lat] = f.geometry.coordinates;
      const { x, y } = project(lat, lng);
      const color =
        f.properties.markerColor === "red"
          ? "red"
          : f.properties.markerColor === "yellow"
            ? "yellow"
            : "blue";
      return {
        id: f.properties.id,
        x,
        y,
        color,
        name: f.properties.name,
        city: f.properties.city,
        foodType: f.properties.foodType,
        safety: color === "red" ? "warning" : "safe",
      };
    });
  }, [geo]);

  if (isLoading) {
    return (
      <section className="forensic-section bg-card">
        <div className="forensic-container">
          <h2 className="section-title">FOOD MAP</h2>
          <div className="section-rule" />
          <div className="forensic-module p-10 text-center">
            <div className="text-amber-400 font-mono text-xs tracking-[0.3em] uppercase">
              LOADING...
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError || !apiPins?.length) {
    return (
      <section className="forensic-section bg-card">
        <div className="forensic-container">
          <h2 className="section-title">FOOD MAP</h2>
          <div className="section-rule" />
          <div className="forensic-module p-10 text-center">
            <div className="text-[10px] tracking-[0.3em] text-destructive uppercase font-bold mb-2">
              Failed to load map vendors
            </div>
            <div className="text-sm text-muted-foreground">
              Please ensure the backend is running and try again.
            </div>
          </div>
        </div>
      </section>
    );
  }

  const filteredVendors = apiPins.filter((v) => {
    if (cityFilter !== "All Cities" && v.city !== cityFilter) return false;
    if (foodFilter !== "All Types" && v.foodType !== foodFilter) return false;
    return true;
  });

  const handlePinClick = (vendor: MapPin) => {
    setSelectedVendor(vendor);
    setShowModal(true);
  };

  return (
    <section className="forensic-section bg-card">
      <div className="forensic-container">
        <h2 className="section-title">FOOD MAP</h2>
        <div className="section-rule" />

        <div className="forensic-module">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Map */}
            <div className="lg:col-span-2 p-4 border-b-2 lg:border-b-0 lg:border-r-2 border-foreground">
              <IndiaMap onPinClick={handlePinClick} interactive vendors={filteredVendors} />
            </div>

            {/* Side panel */}
            <div className="p-4 flex flex-col bg-zinc-900 border-r border-zinc-800 rounded-none">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-foreground">
                <span className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground">
                  VENDOR DIRECTORY
                </span>
              </div>

              {/* Filters */}
              <div className="space-y-2 mb-4">
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full forensic-module bg-background px-3 py-2 font-body text-sm text-foreground"
                >
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <select
                  value={foodFilter}
                  onChange={(e) => setFoodFilter(e.target.value)}
                  className="w-full forensic-module bg-background px-3 py-2 font-body text-sm text-foreground"
                >
                  {FOOD_TYPES.map((f) => <option key={f}>{f}</option>)}
                </select>
              </div>

              {/* Vendor list */}
              <div className="flex-1 overflow-y-auto max-h-[300px]">
                {filteredVendors.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handlePinClick(v)}
                    className="w-full flex items-center justify-between border-b border-zinc-800 px-3 py-2 text-xs hover:bg-zinc-800/40"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <div
                          className={`w-2 h-2 ${
                            v.safety === "safe" ? "bg-forensic-blue" : "bg-destructive"
                          }`}
                        />
                        <span className="font-display font-bold uppercase text-[11px]">
                          {v.name}
                        </span>
                      </div>
                      <span className="font-body text-[11px] text-zinc-500">
                        {v.city} · {v.foodType}
                      </span>
                    </div>
                    <div className="font-mono text-amber-400 text-sm">
                      {Math.round(v.safety === "safe" ? 70 : 40)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && selectedVendor && (
        <FoodAutopsyModal vendor={selectedVendor} onClose={() => setShowModal(false)} />
      )}
    </section>
  );
};

export default FoodMap;
