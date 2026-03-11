import { useState } from "react";

interface MapPin {
  id: string;
  x: number;
  y: number;
  color: "blue" | "red" | "yellow";
  name: string;
  city: string;
  foodType: string;
  safety: "safe" | "warning";
}

const VENDORS: MapPin[] = [
  { id: "v1", x: 170, y: 180, color: "blue", name: "Sharma Chaat Corner", city: "Delhi", foodType: "Chaat", safety: "safe" },
  { id: "v2", x: 200, y: 290, color: "red", name: "Raju Ki Pav Bhaji", city: "Mumbai", foodType: "Pav Bhaji", safety: "warning" },
  { id: "v3", x: 250, y: 350, color: "blue", name: "Amma Idli Stall", city: "Bangalore", foodType: "Idli", safety: "safe" },
  { id: "v4", x: 290, y: 300, color: "blue", name: "Hyderabadi Biryani Cart", city: "Hyderabad", foodType: "Biryani", safety: "safe" },
  { id: "v5", x: 300, y: 200, color: "red", name: "Kolkata Rolls", city: "Kolkata", foodType: "Kathi Roll", safety: "warning" },
  { id: "v6", x: 130, y: 230, color: "blue", name: "Gujarati Thali Wala", city: "Ahmedabad", foodType: "Thali", safety: "safe" },
  { id: "v7", x: 170, y: 140, color: "blue", name: "Amritsari Kulcha", city: "Amritsar", foodType: "Kulcha", safety: "safe" },
  { id: "v8", x: 280, y: 370, color: "red", name: "Chennai Dosa King", city: "Chennai", foodType: "Dosa", safety: "warning" },
  { id: "v9", x: 190, y: 250, color: "blue", name: "Pune Misal Hub", city: "Pune", foodType: "Misal", safety: "safe" },
  { id: "v10", x: 230, y: 160, color: "blue", name: "Lucknow Kebab Wala", city: "Lucknow", foodType: "Kebab", safety: "safe" },
];

interface IndiaMapProps {
  onPinClick?: (vendor: MapPin) => void;
  interactive?: boolean;
  vendors?: MapPin[];
}

const IndiaMap = ({ onPinClick, interactive = false, vendors = VENDORS }: IndiaMapProps) => {
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  return (
    <svg viewBox="0 0 400 500" className="w-full h-full" style={{ maxHeight: 420 }}>
      {/* Simplified India outline */}
      <path
        d="M170 60 L200 50 L230 55 L260 50 L290 60 L310 80 L320 100 L330 130 L320 160 L310 180 L320 200 L310 230 L300 260 L310 290 L300 320 L290 340 L280 360 L270 380 L260 390 L250 400 L240 395 L230 380 L220 370 L210 360 L200 340 L190 320 L180 300 L170 280 L160 260 L150 240 L140 220 L130 200 L130 180 L140 160 L150 140 L150 120 L155 100 L160 80 Z"
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeWidth="1.5"
        opacity="0.3"
      />
      {/* Kashmir region */}
      <path
        d="M150 60 L170 60 L160 80 L155 100 L145 90 L140 75 Z"
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeWidth="1"
        opacity="0.2"
      />
      {/* Grid lines */}
      {[100, 150, 200, 250, 300, 350, 400].map(y => (
        <line key={`h${y}`} x1="100" y1={y} x2="350" y2={y} stroke="hsl(var(--foreground))" strokeWidth="0.3" opacity="0.1" />
      ))}
      {[130, 170, 210, 250, 290, 330].map(x => (
        <line key={`v${x}`} x1={x} y1="40" x2={x} y2="410" stroke="hsl(var(--foreground))" strokeWidth="0.3" opacity="0.1" />
      ))}

      {/* Data pins */}
      {vendors.map((pin) => (
        <g
          key={pin.id}
          onClick={() => interactive && onPinClick?.(pin)}
          onMouseEnter={() => setHoveredPin(pin.id)}
          onMouseLeave={() => setHoveredPin(null)}
          className={interactive ? "cursor-pointer" : ""}
        >
          {/* Pulse ring */}
          <circle
            cx={pin.x}
            cy={pin.y}
            r="8"
            fill={
              pin.color === "blue"
                ? "hsl(var(--forensic-blue))"
                : pin.color === "yellow"
                  ? "hsl(var(--forensic-yellow))"
                  : "hsl(var(--forensic-red))"
            }
            opacity="0.2"
            className="animate-pulse-dot"
            style={{ animationDelay: `${Math.random() * 2}s` }}
          />
          {/* Pin dot */}
          <circle
            cx={pin.x}
            cy={pin.y}
            r="4"
            fill={
              hoveredPin === pin.id
                ? "hsl(var(--forensic-yellow))"
                : pin.color === "blue"
                  ? "hsl(var(--forensic-blue))"
                  : pin.color === "yellow"
                    ? "hsl(var(--forensic-yellow))"
                    : "hsl(var(--forensic-red))"
            }
            stroke="hsl(var(--foreground))"
            strokeWidth="1"
          />
          {/* Tooltip */}
          {hoveredPin === pin.id && (
            <g>
              <rect x={pin.x + 10} y={pin.y - 25} width={120} height={22} fill="hsl(var(--foreground))" />
              <text x={pin.x + 15} y={pin.y - 10} fill="hsl(var(--card))" fontSize="10" fontFamily="Inter">
                {pin.name}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
};

export { VENDORS };
export type { MapPin };
export default IndiaMap;
