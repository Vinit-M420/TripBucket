import type { ReactNode } from 'react';
import BackLink from './ui/BackLink';
import TripPhoto from './ui/TripPhoto';
import { formatTripDates } from '../utils/formatTripDates';
import type { tripInterface } from '../types/tripInterface';

type ItineraryHeaderProps = {
    trip: Pick<tripInterface, 'destination' | 'bannerURL' | 'from_date' | 'to_date'>;
    back: { to: string; label: string };
    action?: ReactNode;
};

const ItineraryHeader = ({ trip, back, action }: ItineraryHeaderProps) => (
    <header className="relative mb-6 flex min-h-64 flex-col justify-between gap-12 p-5 md:min-h-80 md:p-8">
        <TripPhoto src={trip.bannerURL} className="rounded-2xl" />
        <div className="relative z-10 flex items-center justify-between">
            <BackLink {...back} light />
            {action}
        </div>
        <div className="relative">
            <h1 className="text-4xl font-bold tracking-tight text-white [overflow-wrap:anywhere] md:text-6xl">
                {trip.destination} Itinerary
            </h1>
            <p className="mt-2 text-lg font-medium text-green-100">{formatTripDates(trip.from_date, trip.to_date)}</p>
        </div>
    </header>
);

export default ItineraryHeader;
