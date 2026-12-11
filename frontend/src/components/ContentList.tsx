import type { ReactNode } from 'react';
import type { ContentItem, ContentTypeState } from '../types/ContentItem';
import { filterOptions } from './filterOptions';
import ContentCard from './ContentCard';

type ContentListProps = {
    items: ContentItem[];
    contentType: ContentTypeState;
    emptyMessage: ReactNode;
    renderMenu?: (item: ContentItem) => ReactNode;
    showFullNotes?: boolean;
};

const ContentList = ({ items, contentType, emptyMessage, renderMenu, showFullNotes }: ContentListProps) => {
    const visible = contentType === "all" ? items : items.filter((c) => c.type === contentType);

    if (visible.length === 0) {
        const typeName = filterOptions.find((o) => o.key === contentType)?.label.toLowerCase();
        return (
            <div className="rounded-xl border-2 border-dashed border-green-300 px-5 py-16 text-center text-green-900">
                {items.length === 0 ? emptyMessage : `No ${typeName} in this itinerary yet.`}
            </div>
        );
    }

    return (
        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
            {visible.map((item) => (
                <ContentCard key={item._id} item={item} menu={renderMenu?.(item)} showFullNote={showFullNotes} />
            ))}
        </div>
    );
};

export default ContentList;
