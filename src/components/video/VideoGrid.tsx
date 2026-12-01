import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VideoCard, VideoProps } from "./VideoCard";
import { VideoCardSkeleton } from "./VideoCardSkeleton";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";
import { Button } from "@/components/ui/button";

interface VideoGridProps {
    videos: VideoProps[];
    title?: string;
    isLoading?: boolean;
}

export function VideoGrid({ videos, title, isLoading = false }: VideoGridProps) {
    const displayVideos = isLoading && videos.length === 0 ? [] : videos;
    const showSkeletons = isLoading && videos.length === 0;
    const { scrollRef, canScrollLeft, canScrollRight, scroll } = useHorizontalScroll(340);

    return (
        <div className="space-y-6 animate-fade-up">
            {title && (
                <div className="flex items-center justify-between border-b border-border pb-4 gap-4">
                    <h2 className="text-2xl font-black uppercase tracking-tight">{title}</h2>
                    {!showSkeletons && displayVideos.length > 0 && (
                        <div className="hidden sm:flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => scroll("left")}
                                disabled={!canScrollLeft}
                                aria-label="Défiler vers la gauche"
                                className="rounded-full w-9 h-9 transition-transform active:scale-95 disabled:opacity-35"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => scroll("right")}
                                disabled={!canScrollRight}
                                aria-label="Défiler vers la droite"
                                className="rounded-full w-9 h-9 transition-transform active:scale-95 disabled:opacity-35"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                        </div>
                    )}
                </div>
            )}
            <div
                ref={scrollRef}
                className="overflow-x-auto scrollbar-hide -mx-4 px-4 scroll-smooth snap-x snap-mandatory"
            >
                <div className="flex gap-4 pb-4 pt-1">
                    {showSkeletons ? (
                        Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="flex-none w-[180px] sm:w-[200px] md:w-[220px] snap-start">
                                <VideoCardSkeleton />
                            </div>
                        ))
                    ) : (
                        displayVideos.map((video) => (
                            <Link
                                key={video.id}
                                to={`/video/${video.id}`}
                                className="flex-none w-[180px] sm:w-[200px] md:w-[220px] block snap-start"
                            >
                                <VideoCard video={video} />
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
