import { useEffect, useState } from 'react';
import { Link, useParams } from "react-router-dom";
import ItineraryHeader from './ItineraryHeader';
import ContentList from './ContentList';
import FilterDropDown from './FilterDropDown';
import { FilterTabs } from './FilterTabContent';
import PageLoader from './ui/PageLoader';
import Toast from './ui/Toast';
import type { ContentTypeState, ContentItem } from '../types/ContentItem';
import type { tripInterface } from '../types/tripInterface';
import { useTypeofAlertStore } from '../store';
const API_BASE = import.meta.env.VITE_API_URL; 


const PublicContent = () => {
    // const { setNavbarState } = useNavbarStore();
    const { shareId } = useParams<{ shareId: string }>();
    const [trip, setTrip] = useState<tripInterface | null>(null);
    const [contents, setContents] = useState<ContentItem[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [contentType, setContentType] = useState<ContentTypeState>("all");
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const {toggleAlert, setToggleAlert} = useTypeofAlertStore();


    useEffect(() => {
        window.scrollTo(0, 0);

        // Show the "backend warming up" alert only if loading takes more than 3s
        let hideAlertTimer: ReturnType<typeof setTimeout> | undefined;
        const alertTimer = setTimeout(() => {
            setToggleAlert(true);
            hideAlertTimer = setTimeout(() => setToggleAlert(false), 10000);
        }, 3000);

        const clearAlert = () => {
            clearTimeout(alertTimer);
            clearTimeout(hideAlertTimer);
            setToggleAlert(false);
        };

        const fetchPublicTrip = async () => {
            try {
                // console.time("Fetch Public Trip"); 
                // await new Promise(resolve => setTimeout(resolve, 30000));
                const res = await fetch(`${API_BASE}/api/v1/trip/public/${shareId}`);
            
                if (!res.ok) throw new Error("This trip doesn’t exist, or its owner hasn’t made it public. Check the link and try again.");
                const data = await res.json();

                // Set trip data
                setTrip(data.trip);
                setContents(data.contents);
                
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                // console.timeEnd("Fetch Public Trip"); 
                setIsLoading(false);
                clearAlert(); // loading is done, so the warm-up alert is no longer needed
            }
        };

        fetchPublicTrip();

        // On unmount (or shareId change), cancel both timers and hide the alert
        return clearAlert;
    }, [shareId, setToggleAlert]);

    const toast = toggleAlert && (
        <Toast onClose={() => setToggleAlert(false)}>
            Hang tight! Your adventure is loading in about 50 seconds as our backend warms up.
        </Toast>
    );

    if (isLoading) return <><PageLoader label="Loading public itinerary…" />{toast}</>;

    if (error) {
        return (
            <div className="page flex flex-col items-center gap-5 text-center">
                <h1 className="page-title mt-16">We couldn’t open this trip</h1>
                <p className="max-w-md text-stone-700">{error}</p>
                <Link to="/" className="btn btn-primary">Go to TripBucket</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <ItineraryHeader
                trip={trip ?? { destination: "Public" }}
                back={{ to: "/", label: "Back to home" }}
                action={<FilterDropDown contentType={contentType} onSelect={setContentType} />}
            />

            <FilterTabs contentType={contentType} onSelect={setContentType} />

            <ContentList items={contents} contentType={contentType} showFullNotes
                emptyMessage="Nothing has been added to this itinerary yet." />
        </div>
    )
}

export default PublicContent;
