import { FileText, Play, Image, Link as LinkIcon, Book } from 'lucide-react';
import type { ContentTypeState } from '../types/ContentItem';

export const filterOptions: { key: ContentTypeState; label: string; Icon: typeof Book }[] = [
    { key: "all", label: "All", Icon: Book },
    { key: "note", label: "Notes", Icon: FileText },
    { key: "link", label: "Links", Icon: LinkIcon },
    { key: "video", label: "Videos", Icon: Play },
    { key: "image", label: "Images", Icon: Image },
];
