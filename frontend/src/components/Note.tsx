import { useState } from "react";

const Note = ({ value }: { value?: string  }) => {
    const [isExpanded, setIsExpanded] = useState<boolean>(false);

    if (!value) return null; 

    const words = value.split(" ");
    const isLong = words.length > 40;
    const preview = words.slice(0, 40).join(" ") + (isLong ? "…" : "");

    return (
        <div>
            <p className="whitespace-pre-wrap break-words leading-relaxed text-stone-800">
                { isExpanded || !isLong ? value : preview }
            </p>

            {isLong && (
                <button type="button" onClick={() => setIsExpanded(!isExpanded)} aria-expanded={isExpanded}
                    className="mt-1 -ml-2 min-h-10 rounded-lg px-2 font-medium text-green-700 hover:text-green-900 hover:underline">
                    { isExpanded ? "Read Less" : "Read More" }
                </button>
            )}
        </div>

    )

}

export default Note;
