import { useCallback, useEffect, useState, useRef } from 'react';
import { useParams } from "react-router-dom";
import { EllipsisVertical } from 'lucide-react';
import ContentDropdown from './ContentDropdown';
import ContentList from './ContentList';
import ItineraryHeader from './ItineraryHeader';
import AddContent from './AddContent';
import EditContent from './EditContent';
import FilterDropDown from './FilterDropDown';
import { FilterTabs } from './FilterTabContent';
import AddButton from './ui/AddButton';
import PageLoader from './ui/PageLoader';
import Toast from './ui/Toast';
import { fetchContent } from '../utils/fetchContents';
import { fetchTrip } from '../utils/fetchTrip';
import type { tripInterface } from '../types/tripInterface';
import type { ContentTypeState, ContentItem } from '../types/ContentItem';
import { useModalStore, useToggleAddStore, useTypeofAlertStore } from '../store';
import { useDismiss } from '../lib/useDismiss';

const TripContent = () => {
    const { tripId } = useParams();
    const [trip, setTrip] = useState<tripInterface | null>(null);
    const [contentType, setContentType] = useState<ContentTypeState>("all");
    const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
    const [content, setContent] = useState<ContentItem[]>([])
    const {toggleAddContent, setToggleAddContent} = useToggleAddStore();
    const {isEditContentOpen, openEditContent} = useModalStore();

    const [selectedContentId, setSelectedContentId] = useState<number | null>(null);
    const {toggleAlert, setToggleAlert} = useTypeofAlertStore();
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const menuRef = useRef<HTMLDivElement>(null);
    const closeMenu = useCallback(() => setOpenDropdownId(null), []);
    useDismiss(menuRef, openDropdownId !== null, closeMenu);
    
    useEffect(() => {
        if (!tripId) return;

        const loadTrip = async () => setTrip(await fetchTrip(tripId));

    const loadContent = async () => {
        try {
            const response = await fetchContent(tripId);
            setContent(response);
            setIsLoading(false);
        } catch (error) {
            console.error('Error loading content:', error);
        }
    };      
            
        loadTrip();
        loadContent();
    }, [tripId]);

    useEffect(() => {
        const showAlert = setTimeout(() => setToggleAlert(false), 3000);
        return () => clearTimeout(showAlert);
    }, [toggleAlert, setToggleAlert])

    const selectType = useCallback((type: ContentTypeState) => {
        setContentType(type);
        setOpenDropdownId(null);
    }, []);

    const refreshContent = async () => {
        if (!tripId) return;
        const tripsContent = await fetchContent(tripId);
        setContent(tripsContent);
    }

    if (isLoading) return <PageLoader label="Loading your itinerary…" />;

    return (
        <div className="page">
            <ItineraryHeader
                trip={trip ?? { destination: "Your" }}
                back={{ to: "/trips", label: "Back to your trips" }}
                action={<FilterDropDown contentType={contentType} onSelect={selectType} />}
            />

            <FilterTabs contentType={contentType} onSelect={selectType} />

            <ContentList
                items={content}
                contentType={contentType}
                emptyMessage={
                    <>
                        <h2 className="text-xl font-semibold text-green-800">Nothing saved yet</h2>
                        <p className="mx-auto mt-1 mb-5 max-w-sm">Keep notes, links, photos and videos for this trip in one place.</p>
                        <button type="button" className="btn btn-primary" onClick={() => setToggleAddContent(true)}>Add Content</button>
                    </>
                }
                renderMenu={(item) => (
                    <div ref={openDropdownId === item._id ? menuRef : undefined} className="relative -mr-2 -mt-1.5">
                        <button type="button" className="icon-btn" aria-label={`Options for ${item.title || item.type}`}
                            aria-expanded={openDropdownId === item._id}
                            onClick={() => {
                                setSelectedContentId(item._id);
                                setOpenDropdownId(openDropdownId === item._id ? null : item._id);
                            }}>
                            <EllipsisVertical className="size-5" aria-hidden="true" />
                        </button>

                        {openDropdownId === item._id && (
                            <div className="absolute right-0 top-full z-30">
                                <ContentDropdown
                                    tripId={tripId}
                                    contentId={item._id}
                                    setOpenDropdownId={setOpenDropdownId}
                                    refreshContent={refreshContent}
                                />
                            </div>
                        )}
                    </div>
                )}
            />

            <AddButton label="Add Content" onClick={() => setToggleAddContent(!toggleAddContent)} />

            {toggleAddContent &&
                <AddContent
                    tripId={tripId}
                    refreshContent={refreshContent}
                    onClose={() => setToggleAddContent(false)}
                    toggleAddTrip={false}
                />
            }

            {isEditContentOpen &&
                <EditContent
                    tripId={tripId}
                    contentId={selectedContentId}
                    refreshContent={refreshContent}
                    onClose={() => openEditContent(false)}
                />
            }

            {toggleAlert && <Toast onClose={() => setToggleAlert(false)}>Content deleted</Toast>}
        </div>
    )
}

export default TripContent;
