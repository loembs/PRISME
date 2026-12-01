import { Link } from "react-router-dom";
import { TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import { TrendingVideoCard } from "./TrendingVideoCard";
import { TrendingVideoCardSkeleton } from "./TrendingVideoCardSkeleton";
import { VideoProps } from "./VideoCard";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";
import { Button } from "@/components/ui/button";

interface TrendingCarouselProps {
    videos: VideoProps[];
    isLoading?: boolean;
}

export function TrendingCarousel({ videos, isLoading = false }: TrendingCarouselProps) {
    const displayVideos = isLoading && videos.length === 0 ? [] : videos.slice(0, 5);
    const showSkeletons = isLoading && videos.length === 0;
    const { scrollRef, canScrollLeft, canScrollRight, scroll } = useHorizontalScroll(380);

    return (
        <div className="space-y-6 pt-4 pb-8 animate-fade-up">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="text-primary">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter">
                        EN CE MOMENT
                    </h2>
                </div>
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

            <div
                ref={scrollRef}
                className="overflow-x-auto scrollbar-hide -mx-4 px-4 scroll-smooth snap-x snap-mandatory"
            >
                <div className="flex gap-5 pb-6">
                    {showSkeletons ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="flex-none w-[280px] sm:w-[320px] md:w-[360px] snap-start">
                                <TrendingVideoCardSkeleton />
                            </div>
                        ))
                    ) : (
                        displayVideos.map((video, index) => (
                            <Link
                                key={video.id}
                                to={`/video/${video.id}`}
                                className="flex-none w-[280px] sm:w-[320px] md:w-[360px] block snap-start"
                            >
                                <TrendingVideoCard video={video} rank={index + 1} />
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
