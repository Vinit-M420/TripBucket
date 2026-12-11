import { useRef } from "react";
import { Link } from "react-router-dom";
import TicketCard from "./ui/TicketCard";
import { useReveal } from "../lib/useReveal";

const IMAGE_PARAMS = "?q=80&w=900&auto=format&fit=crop&ixlib=rb-4.1.0";

const publicTrips = [
    {
        destination: "Iceland",
        shareId: "icelandbaby",
        image: "https://images.unsplash.com/photo-1500043357865-c6b8827edf10",
        description: "Land of Fire & Ice—where glaciers and volcanoes meet. Explore hot springs, black beaches, waterfalls, and northern lights.",
    },
    {
        destination: "Japan",
        shareId: "ZU0U7AhV94",
        image: "https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14",
        description: "A stunning fusion of ancient temples and neon-lit cities. Cherry blossoms, traditions, and world-famous cuisine await.",
    },
    {
        destination: "Vietnam",
        shareId: "1ur7NZN6Xf",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592",
        description: "From emerald mountains to golden beaches and street food. A vibrant blend of culture, nature, and adventure in Southeast Asia.",
    },
];

const Top3 = () => {
    const top3Ref = useRef<HTMLUListElement | null>(null);
    useReveal(top3Ref, true);

    return (
        <section className="mx-auto w-full max-w-6xl px-5 pb-24 md:pb-32 pt-10">
            <h2 className="section-title">Public Trips</h2>

            <ul ref={top3Ref} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {publicTrips.map((trip) => (
                    <TicketCard key={trip.shareId} lazy image={trip.image + IMAGE_PARAMS} title={trip.destination}>
                        <p className="mb-5 text-stone-700 text-pretty">{trip.description}</p>
                        <Link to={`/public/${trip.shareId}`} aria-label={`View ${trip.destination} trip`}
                            className="card-link btn btn-primary mt-auto self-start focus-visible:outline-none">
                            View Trip
                        </Link>
                    </TicketCard>
                ))}
            </ul>
        </section>
    );
};

export default Top3;
