import { useRef } from "react";
import { Link } from "react-router-dom";
import WorldMap from "./ui/world-map";
import { useReveal } from "../lib/useReveal";

interface HeroProps {
  scrollToPublic: () => void;
}

const Hero = ({ scrollToPublic }: HeroProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  useReveal(textRef);

  return (
    <section className="relative w-full min-h-[calc(100dvh-80px)] flex items-center justify-center overflow-hidden px-5 py-16
                        bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,var(--color-green-100),transparent)]">
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {/* Wider than the screen on phones, so the map still fills the space */}
        <div className="w-[220%] shrink-0 sm:w-[150%] lg:w-full">
          <WorldMap />
        </div>
      </div>

      <div ref={textRef} className="relative z-10 flex flex-col items-center gap-6 text-center">
        <h1 className="text-5xl md:text-6xl 2xl:text-7xl max-w-4xl font-bold tracking-tight text-green-800">
          Build your Travel Era
        </h1>
        <p className="max-w-xl text-base md:text-lg text-green-900 text-pretty">
          Organize ideas, photos, videos, and notes for your future destination. Create detailed itineraries that others can follow.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:w-auto sm:max-w-none">
          <Link to="/signup" className="btn btn-primary transition duration-200 hover:scale-105 hover:-translate-y-0.5">Create Your Bucket List</Link>
          <button type="button" className="btn btn-secondary transition duration-200 hover:scale-105 hover:-translate-y-0.5" onClick={scrollToPublic}>
            Browse Public Trips
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
