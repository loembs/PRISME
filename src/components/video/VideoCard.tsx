
import { Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface VideoProps {
    id: string;
    title: string;
    thumbnail: string;
    duration?: string;
    category: string;
    themes?: string[];
    date: string;
    views?: string;
    description?: string;
    format?: "youtube" | "short";
    /** URL de lecture (embed YouTube ou AWS) */
    videoUrl?: string;
    /** Lien direct vers YouTube */
    youtubeUrl?: string;
}

export function VideoCard({ video }: { video: VideoProps }) {
    return (
        <div className="group cursor-pointer flex flex-col gap-3 transition-transform duration-300 ease-out hover:-translate-y-1.5">
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-muted shadow-sm group-hover:shadow-xl transition-shadow duration-300">
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 rounded-2xl"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-primary/95 p-3.5 rounded-full scale-75 group-hover:scale-100 transition-transform duration-300 ease-out shadow-lg">
                        <Play className="w-6 h-6 text-black fill-black" />
                    </div>
                </div>
                {video.duration && (
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-xs font-bold text-white rounded">
                        {video.duration}
                    </div>
                )}
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className="rounded-none border-primary text-primary text-[10px] px-1 py-0 font-bold uppercase tracking-wider">
                        {video.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">• {video.date}</span>
                </div>
                {video.format !== "short" && (
                    <h3 className="font-extrabold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                        {video.title}
                    </h3>
                )}
            </div>
        </div>
    );
}
