import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import AddTrip from './AddTrip';
import EditTrip from './EditTrip';
import DeleteTrip from './DeleteTrip';
import type { tripInterface } from '../types/tripInterface';
import { MemoizedCheck } from '../assets/checkcircle';
import { MemoizedEdit } from '../assets/edit';
import { MemoizedLock } from '../assets/lock';
import { MemoizedTrash } from '../assets/trash';
import { ExternalLink } from 'lucide-react';
import PlaneRoute from './ui/PlaneRoute';
import TicketCard from './ui/TicketCard';
import AddButton from './ui/AddButton';
import PageLoader from './ui/PageLoader';
import Toast from './ui/Toast';
import { formatTripDates } from '../utils/formatTripDates';
import { describeNextTrip } from '../utils/nextTrip';
import { fetchTrips } from '../utils/fetchtrips';
import { useModalStore, useToggleAddStore, useTypeofAlertStore } from "../store";


const YourTrips = () => {
    const [trips, setTrips] = useState<tripInterface[]>([]);
    const {toggleAddTrip, setToggleAddTrip} = useToggleAddStore();
    const {isEditTripOpen, isDeleteTripOpen, openEditTrip, openDeleteTrip} = useModalStore();
    const {typeOfAlert, toggleAlert, setTypeOfAlert, setToggleAlert} = useTypeofAlertStore(); 
    const [isLoading, setIsLoading] = useState<boolean>(true);


    useEffect(() => {
    const loadTrips = async () => {
        const tripsData = await fetchTrips();
        setTrips(tripsData);
        setIsLoading(false);
    };
    loadTrips();
    }, []);

    useEffect(() => {
        const showAlert = setTimeout(() => setToggleAlert(false), 3000);
        return () => clearTimeout(showAlert)
    }, [toggleAlert, setToggleAlert]);

    const refreshTrips = async () => {
        const tripsData = await fetchTrips();
        setTrips(tripsData);
    }

    if (isLoading) return <PageLoader label="Loading your planned trips…" />;

    const nextTrip = describeNextTrip(trips);

    return (
        <div className="page">
            <header className="dotted-green relative mb-8 flex items-center justify-between gap-8 overflow-hidden rounded-2xl px-6 py-10 md:px-10 md:py-14">
                <div className="relative">
                    <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
                        {trips.length > 0 ? "Your Trips" : "You have no trips yet"}
                    </h1>
                    <p className="mt-3 text-lg text-green-100">
                        {trips.length > 0
                            ? <>{trips.length} {trips.length === 1 ? "place" : "places"} on your bucket list. {nextTrip}</>
                            : "Add a place you’d love to visit. You can set the dates later."}
                    </p>
                    {trips.length === 0 && (
                        <button type="button" className="btn btn-light mt-6" onClick={() => setToggleAddTrip(true)}>
                            Add Your First Trip
                        </button>
                    )}
                </div>
                <PlaneRoute className="hidden w-80 shrink-0 text-green-300 lg:block" />
            </header>

            {trips.length > 0 && (
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {trips.map((trip) => (
                        <TicketCard key={trip._id} image={trip.bannerURL}
                            title={
                                // The ::after covers the card, so clicking anywhere on it opens the trip
                                <Link to={`/trip/${trip._id}`} className="card-link focus-visible:outline-none">
                                    {trip.destination}
                                </Link>
                            }
                            subtitle={formatTripDates(trip.from_date, trip.to_date)}>
                            {/* Above the card-wide link, so these stay clickable */}
                            <div className="relative z-10 flex items-center gap-1 pointer-events-none *:pointer-events-auto">
                                <span className="mr-auto flex items-center gap-1 whitespace-nowrap text-sm font-medium text-green-700">
                                    Bucket List <MemoizedCheck />
                                </span>
                            <button type="button" className="btn btn-primary px-4" aria-label={`Edit ${trip.destination}`}
                                onClick={() => {
                                    setToggleAlert(false);
                                    openEditTrip(true, trip._id);
                                    setTypeOfAlert("edit");
                                }}>
                                <MemoizedEdit />
                                Edit
                            </button>
                            {trip.isPublic ? (
                                <button type="button" className="icon-btn" title="Copy share link"
                                    aria-label={`Copy share link for ${trip.destination}`}
                                    onClick={() => {
                                        navigator.clipboard.writeText(`${window.location.origin}/public/${trip.shareId}`);
                                        setTypeOfAlert('shareurl');
                                        setToggleAlert(true);
                                    }}>
                                    <ExternalLink className="size-5" aria-hidden="true" />
                                </button>
                            ) : (
                                <span className="inline-flex size-10 items-center justify-center text-green-900" role="img"
                                    aria-label="Private trip" title="Private trip">
                                    <MemoizedLock />
                                </span>
                            )}
                            <button type="button" className="icon-btn" title="Delete trip"
                                aria-label={`Delete ${trip.destination}`}
                                onClick={() => {
                                    setToggleAlert(false);
                                    openDeleteTrip(true, trip._id);
                                    setTypeOfAlert("delete");
                                }}>
                                <MemoizedTrash />
                            </button>
                            </div>
                        </TicketCard>
                    ))}

                    <li className="flex">
                        <button type="button" onClick={() => setToggleAddTrip(true)}
                            className="group flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed
                                       border-green-700/50 p-6 text-green-800 transition-colors duration-200 hover:border-green-800 hover:bg-green-100">
                            <PlaneRoute className="w-36 text-green-700/70 transition-transform duration-500 group-hover:translate-x-2" />
                            <span>
                                <span className="block text-xl font-semibold">Where to next?</span>
                                <span className="block text-green-700">Add a trip</span>
                            </span>
                        </button>
                    </li>
                </ul>
            )}

            <AddButton label="Add Trip" onClick={() => setToggleAddTrip(!toggleAddTrip)} />

            {toggleAddTrip === true && 
                <AddTrip 
                    refreshTrips={refreshTrips}
                    onClose={() => setToggleAddTrip(false)} />
            }

            {isEditTripOpen && 
                <EditTrip
                    onClose={(shouldRefresh = false) => {
                        openEditTrip(false, null);
                        if (shouldRefresh) {
                        refreshTrips();
                        }
                    }}
                />
            }

            {isDeleteTripOpen && 
                <DeleteTrip
                    onClose={(shouldRefresh = false) => {
                    openDeleteTrip(false, null);
                    if (shouldRefresh) {
                        refreshTrips();
                    }
                    }}
                />
            }

            {toggleAlert && (
                <Toast onClose={() => setToggleAlert(false)}>
                    {typeOfAlert === "delete" && "Trip deleted"}
                    {typeOfAlert === "edit" && "Trip updated"}
                    {typeOfAlert === "shareurl" && "Share link copied"}
                </Toast>
            )}
        </div>
    )
}

export default YourTrips;
