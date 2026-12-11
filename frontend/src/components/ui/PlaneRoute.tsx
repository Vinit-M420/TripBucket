import { Plane } from "lucide-react";

// Dashed flight path ending in a plane. Purely decorative; size and colour come from className.
const PlaneRoute = ({ className = "" }: { className?: string }) => (
  <div aria-hidden="true" className={`relative aspect-[3/1] ${className}`}>
    <svg viewBox="0 0 300 100" className="size-full overflow-visible" fill="none" stroke="currentColor">
      <path d="M6 92 C 70 10, 170 0, 262 38" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 9" />
      <circle cx="6" cy="92" r="5" fill="currentColor" stroke="none" />
    </svg>
    <Plane className="absolute left-[87%] top-[26%] w-[12%] h-auto rotate-[70deg] fill-current" strokeWidth={1} />
  </div>
);

export default PlaneRoute;
