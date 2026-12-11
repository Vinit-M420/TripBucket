import { Check } from 'lucide-react';
import { Rio, Tokyo, Venice } from './CityScenes';

// Small pictures of each feature, shown at the top of the feature cards.
// They are decorative and react to hover or focus on the card (the parent with the "group" class).
const paper = "rounded-lg border border-stone-300 bg-white shadow-sm";
const move = "transition duration-500 ease-out";

const stamp = "absolute size-14 overflow-hidden rounded-md border-2 border-white shadow-md ring-1 ring-stone-300";

// The bucket from the logo. Two places wait beside it and drop in.
export const BucketListScene = () => (
    <div className="relative h-32 w-64 shrink-0">
        <svg viewBox="0 0 128 128" className="absolute left-16 top-0 size-32" fill="none">
            <path d="M12 54a52 50 0 0 1 104 0" stroke="var(--color-green-900)" strokeWidth="4" />
        </svg>

        <div className={`${stamp} left-25 top-2 -rotate-3`}><Tokyo /></div>
        <div className={`${stamp} left-0 top-0 -rotate-12 ${move} group-hover:translate-x-18 group-hover:translate-y-4 group-focus-visible:translate-x-18 group-focus-visible:translate-y-4`}>
            <Rio />
        </div>
        <div className={`${stamp} right-0 top-0 rotate-12 delay-100 ${move} group-hover:-translate-x-18 group-hover:translate-y-4 group-focus-visible:-translate-x-18 group-focus-visible:translate-y-4`}>
            <Venice />
        </div>

        {/* Front of the bucket, over the stamps so they sit inside it */}
        <svg viewBox="0 0 128 128" className="absolute left-16 top-0 size-32">
            <path d="M9 54h110l-12 67a8 8 0 0 1-7.9 6.5H28.9a8 8 0 0 1-7.9-6.5z" fill="var(--color-green-800)" />
            <path d="M13.5 79h101l-1.8 10H15.3zM18.2 105h91.6l-1.3 7H19.5z" fill="var(--color-green-900)" />
            <rect x="3" y="48" width="122" height="13" rx="5" fill="var(--color-green-900)" />
            <circle cx="12" cy="54.5" r="3" fill="var(--color-stone-100)" />
            <circle cx="116" cy="54.5" r="3" fill="var(--color-stone-100)" />
        </svg>
    </div>
);

// A calendar where the chosen dates fill in one after another
const FIRST_DAY = 9;
const LAST_DAY = 12;
export const TimelineScene = () => (
    <div className={`${paper} p-3`}>
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs tabular-nums text-stone-600">
            {Array.from({ length: 21 }, (_, i) => i + 1).map((day) => {
                const chosen = day >= FIRST_DAY && day <= LAST_DAY;
                return (
                    <span key={day} className="relative flex h-7 w-8 items-center justify-center">
                        {chosen && (
                            <span style={{ transitionDelay: `${(day - FIRST_DAY) * 80}ms` }}
                                className={`absolute inset-0 origin-left bg-green-800 transition-transform duration-200
                                    ${day === FIRST_DAY ? "rounded-l-full" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"}
                                    ${day === LAST_DAY ? "rounded-r-full" : ""}`} />
                        )}
                        <span style={chosen ? { transitionDelay: `${(day - FIRST_DAY) * 80}ms` } : undefined}
                            className={`relative transition-colors duration-200 ${!chosen ? "" : day === FIRST_DAY
                                ? "font-semibold text-white"
                                : "font-semibold text-green-800 group-hover:text-white group-focus-visible:text-white"}`}>
                            {day}
                        </span>
                    </span>
                );
            })}
        </div>
    </div>
);

// A share link being copied
export const ShareScene = () => (
    <div className={`${paper} flex w-64 max-w-full items-center gap-2 p-1.5 pl-3.5 text-sm`}>
        <span className="min-w-0 grow truncate text-stone-600">/public/iceland</span>
        <span className="relative h-8 w-20 shrink-0 overflow-hidden rounded-md bg-green-800 font-medium text-white">
            <span className={`absolute inset-0 flex items-center justify-center ${move} group-hover:-translate-y-full group-focus-visible:-translate-y-full`}>
                Copy
            </span>
            <span className={`absolute inset-0 flex translate-y-full items-center justify-center gap-1 ${move} group-hover:translate-y-0 group-focus-visible:translate-y-0`}>
                <Check className="size-3.5" strokeWidth={3} /> Copied
            </span>
        </span>
    </div>
);

// A note, a photo and a plan that spread out from a pile
export const ItineraryScene = () => (
    <div className="flex items-center justify-center text-left text-xs max-lg:scale-85 max-sm:scale-75 text-stone-700">
        <div className={`${paper} h-28 w-32 -rotate-6 p-3 ${move} group-hover:-translate-x-3 group-hover:-rotate-3 group-focus-visible:-translate-x-3 group-focus-visible:-rotate-3`}>
            <span className="block font-semibold text-stone-900">Packing</span>
            <span className="mt-1.5 block leading-relaxed">Rain jacket<br />Thermals<br />Swimsuit</span>
        </div>
        <div className={`${paper} relative z-10 -mx-5 h-30 w-36 p-1.5 ${move} group-hover:-translate-y-1 group-focus-visible:-translate-y-1`}>
            <svg viewBox="0 0 120 92" preserveAspectRatio="xMidYMid slice" className="size-full rounded">
                <rect width="120" height="92" fill="var(--color-stone-200)" />
                <circle cx="88" cy="24" r="9" fill="var(--color-amber-400)" />
                <path d="M0 92V66l30-32 24 26 14-14 52 46z" fill="var(--color-green-800)" />
                <path d="M0 92V80l44-18 76 30z" fill="var(--color-green-950)" />
            </svg>
        </div>
        <div className={`${paper} h-28 w-34 rotate-6 p-3 pl-7 ${move} group-hover:translate-x-3 group-hover:rotate-3 group-focus-visible:translate-x-3 group-focus-visible:rotate-3`}>
            <span className="block font-semibold text-stone-900">Day 1</span>
            <span className="mt-1.5 block leading-relaxed">Land at 9:40<br />Blue Lagoon<br />Old harbour</span>
        </div>
    </div>
);
