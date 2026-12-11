import { useCallback, useRef, useState } from 'react';
import { Check, ListFilter } from 'lucide-react';
import type { ContentTypeState } from '../types/ContentItem';
import { useDismiss } from '../lib/useDismiss';
import { filterOptions } from './filterOptions';

type FilterDropDownProps = {
    contentType: ContentTypeState;
    onSelect: (type: ContentTypeState) => void;
};

// Small-screen version of FilterTabs
const FilterDropDown = ({ contentType, onSelect }: FilterDropDownProps) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const close = useCallback(() => setOpen(false), []);
    useDismiss(ref, open, close);

    return (
        <div ref={ref} className="relative md:hidden">
            <button type="button" aria-label="Filter by type" aria-expanded={open}
                className={`icon-btn size-11 ${contentType !== "all" ? "bg-green-200" : "bg-stone-50"}`}
                onClick={() => setOpen(!open)}>
                <ListFilter className="size-6" aria-hidden="true" />
            </button>

            {open && (
                <div className="menu absolute right-0 top-full z-30 mt-1">
                    {filterOptions.map(({ key, label, Icon }) => (
                        <button key={key} type="button" className="menu-item" aria-pressed={contentType === key}
                            onClick={() => { onSelect(key); close(); }}>
                            <Icon className="size-5 text-green-800" aria-hidden="true" />
                            {label}
                            {contentType === key && <Check className="ml-auto size-4 text-green-800" aria-hidden="true" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default FilterDropDown;
