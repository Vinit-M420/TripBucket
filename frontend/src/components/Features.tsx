import { Share2, CirclePlus, CalendarDays, NotebookPen, type LucideIcon } from 'lucide-react';
import { useRef, type ComponentType } from 'react';
import { BucketListScene, TimelineScene, ShareScene, ItineraryScene } from './FeatureScenes';
import clsx from 'clsx';
import { useReveal } from '../lib/useReveal';


interface Feature {
    Icon: LucideIcon,
    Scene: ComponentType,
    title: string,
    description: string,
    colSpan: 1 | 2 
}

const FeatureItems: Feature[] = [
    {
        Icon: CirclePlus,
        Scene: BucketListScene,
        title: "Create Bucket List",
        description: "Add destinations to your travel bucket list and make your dream destinations tangible.",
        colSpan: 2
    },
    {
        Icon: CalendarDays,
        Scene: TimelineScene,
        title: "Add Timeline",
        description: "Set tentative dates as pseudo-deadlines for your destinations—time flies, so don't wait too long!",
        colSpan: 1
    },
    {
        Icon: Share2,
        Scene: ShareScene,
        title: "Share Your Itinerary",
        description: "Created something amazing? Share your detailed itinerary with fellow travelers and inspire others.",
        colSpan: 1
    },
    {
        Icon: NotebookPen,
        Scene: ItineraryScene,
        title: "Build Trip Itinerary",
        description: "Organize every detail about your destination to craft an unforgettable travel experience.",
        colSpan: 2
    }
]

// With a mouse or keyboard, the description opens on hover or focus, and the picture makes room for it.
// Touch screens have no hover, so there the description is always open.
const FeatureCard = ({ feature: { Icon, Scene, title, description, colSpan } }: { feature: Feature }) => (
    <li tabIndex={0} className={clsx(
        "group flex flex-col overflow-hidden rounded-2xl border-2 border-green-800 bg-white",
        "[@media(hover:hover)]:h-84",
        colSpan === 2 && "lg:col-span-2"
    )}>
        <div aria-hidden="true"
            className="flex min-h-40 grow items-center justify-center overflow-hidden border-b border-stone-200 bg-stone-100 px-5 py-4">
            <Scene />
        </div>

        <div className="p-5">
            <div className="flex items-center gap-3 text-green-800">
                <Icon aria-hidden="true"
                    className="size-7 shrink-0 transition-transform duration-500 ease-in-out group-hover:scale-85 group-focus-visible:scale-85" />
                <h3 className="text-2xl font-semibold">{title}</h3>
            </div>
            <div className="grid transition-[grid-template-rows,opacity] duration-500 ease-in-out
                            [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0
                            [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100
                            [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
                <p className="max-w-prose overflow-hidden text-stone-700 text-pretty">
                    <span className="block pt-1.5">{description}</span>
                </p>
            </div>
        </div>
    </li>
);

const Features = () => {
    const featureRef = useRef<HTMLUListElement | null>(null);
    useReveal(featureRef, true);

    return (
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-24 md:py-32">
            <div className="text-center">
                <h2 className="section-title">Features</h2>
                <p className="mt-2 text-lg text-green-700">Turn your travel dreams into reality</p>
            </div>
            <ul ref={featureRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {FeatureItems.map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
            </ul>
        </section>
    );
};

export default Features;
