import { AnimatedList } from "./ui/animated-list"
import { cn } from "../lib/utils"
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import PlaneRoute from "./ui/PlaneRoute";
import * as scenes from "./CityScenes";
import type { CityItem } from "../types/cityitem";

const CityArray: CityItem[] = [
  { city: "Barcelona", country: "Spain", Scene: scenes.Barcelona },
  { city: "Tokyo", country: "Japan", Scene: scenes.Tokyo },
  { city: "Singapore", country: "Singapore", Scene: scenes.Singapore },
  { city: "Rio De Janeiro", country: "Brazil", Scene: scenes.Rio },
  { city: "Venice", country: "Italy", Scene: scenes.Venice },
  { city: "San Francisco", country: "USA", Scene: scenes.SanFrancisco },
  { city: "Copenhagen", country: "Denmark", Scene: scenes.Copenhagen },
  { city: "St. Petersburg", country: "Russia", Scene: scenes.StPetersburg },
  { city: "Kuala Lumpur", country: "Malaysia", Scene: scenes.KualaLumpur },
]

// Function to shuffle an array (Fisher-Yates algorithm)
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}



const City = ({ city, country, Scene }: CityItem) => {
  return (
    <figure className="mx-auto flex w-full max-w-[440px] items-center gap-4 rounded-xl border border-green-800/15 bg-white p-3 shadow-sm
                       transition duration-200 ease-in-out hover:scale-[103%] hover:shadow-md">
      {/* White edge and soft shadow, like a postage stamp */}
      <div className="size-16 shrink-0 overflow-hidden rounded-lg border-3 border-white shadow-md ring-1 ring-stone-200">
        <Scene />
      </div>
      <figcaption className="min-w-0">
        <span className="block truncate text-lg font-medium text-stone-900">{city}</span>
        <span className="block text-sm text-stone-600">{country}</span>
      </figcaption>
    </figure>
  )
}

export default function Cities({ className }: { className?: string }) {
  // Shuffle once, so the order doesn't change when the page re-renders
  const [cities] = useState(() => shuffleArray(CityArray));

  // Start the list once, when a third of the section has been scrolled into view
  const sectionRef = useRef<HTMLElement>(null);
  const hasBeenSeen = useInView(sectionRef, { once: true, amount: 0.33 });

  return (
    <section ref={sectionRef} className={cn("dotted-green overflow-hidden", className)}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pt-0">
        <div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-left lg:text-6xl lg:leading-[1.05]">
            Where Will Your Next Adventure Take You?
          </h2>
          <PlaneRoute className="mt-10 hidden w-96 text-green-300 lg:block" />
        </div>

        {/* Fades out at the bottom, and on wide screens at the top too */}
        <div className="h-[440px] overflow-hidden px-3 pt-3 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]
                        lg:h-[600px] lg:pt-16 lg:[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_65%,transparent)]">
          {hasBeenSeen && (
            <AnimatedList>
              {cities.map((item) => (
                <City key={item.city} {...item} />
              ))}
            </AnimatedList>
          )}
        </div>
      </div>
    </section>
  );
}
