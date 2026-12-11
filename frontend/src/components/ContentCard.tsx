import type { ReactNode } from 'react';
import { FileText, Play, Image, Link as LinkIcon } from 'lucide-react';
import type { ContentItem } from '../types/ContentItem';
import Note from './Note';

const types = {
    note: { Icon: FileText, label: "Note" },
    image: { Icon: Image, label: "Image" },
    video: { Icon: Play, label: "Video" },
    link: { Icon: LinkIcon, label: "Link" },
    all: { Icon: FileText, label: "Note" },
};

const getYouTubeId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
    return url.match(regex)?.[1] ?? null;
};

const linkClass = "text-blue-600 underline underline-offset-2 hover:text-blue-800 [overflow-wrap:anywhere]";

const Video = ({ url, title }: { url: string; title: string }) => {
    const videoId = getYouTubeId(url);
    if (!videoId) {
        return <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>Watch video</a>;
    }
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${title} on YouTube`}
            className="group relative block overflow-hidden rounded-lg">
            <img src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360}
                className="aspect-video w-full bg-green-100 object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
                <span className="rounded-full bg-green-800 p-3 text-white shadow-lg transition-colors duration-200 group-hover:bg-green-700">
                    <Play className="size-6" aria-hidden="true" />
                </span>
            </span>
        </a>
    );
};

type ContentCardProps = {
    item: ContentItem;
    menu?: ReactNode;
    showFullNote?: boolean;
};

const ContentCard = ({ item, menu, showFullNote = false }: ContentCardProps) => {
    const { Icon, label } = types[item.type] ?? types.note;
    const title = item.title || label;
    const value = item.value ?? "";

    return (
        <article className="mb-5 break-inside-avoid rounded-xl border-2 border-green-200 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-lg">
            <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex min-w-0 gap-2.5 text-green-800">
                    <Icon className="mt-1 size-5 shrink-0" aria-hidden="true" />
                    <h2 className="min-w-0 text-lg font-semibold [overflow-wrap:anywhere]">{title}</h2>
                </div>
                {menu}
            </div>

            {item.type === "note" && (showFullNote
                ? <p className="whitespace-pre-wrap break-words leading-relaxed text-stone-800">{value}</p>
                : <Note value={value} />)}
            {item.type === "link" && (
                <a href={value} target="_blank" rel="noopener noreferrer" className={linkClass}>{value}</a>
            )}
            {item.type === "video" && <Video url={value} title={title} />}
            {item.type === "image" && (
                <img src={value} alt={title} loading="lazy" className="w-full rounded-lg bg-green-100" />
            )}
        </article>
    );
};

export default ContentCard;
