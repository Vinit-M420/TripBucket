import { memo } from 'react';
import type { ContentTypeState } from '../types/ContentItem';
import { filterOptions } from './filterOptions';

interface FilterTabInt {
    contentType: ContentTypeState;
    onSelect: (type: ContentTypeState) => void;
}

export const FilterTabs = memo(function FilterTabs({ contentType, onSelect }: FilterTabInt) {
    return (
        <div role="group" aria-label="Filter by type"
            className="mb-6 hidden justify-center gap-2 rounded-2xl bg-green-100 p-1.5 md:flex">
            {filterOptions.map(({ key, label, Icon }) => (
                <button
                    key={key}
                    type="button"
                    aria-pressed={contentType === key}
                    className={`flex min-h-10 items-center gap-2 rounded-xl px-5 font-medium transition-colors duration-200
                        ${contentType === key
                            ? "bg-green-800 text-stone-50"
                            : "text-green-800 hover:bg-green-200"}`}
                    onClick={() => onSelect(key)}>
                    <Icon className="size-5" aria-hidden="true" />
                    {label}
                </button>
            ))}
        </div>
    );
});
