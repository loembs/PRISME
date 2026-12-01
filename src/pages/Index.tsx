import { VideoGrid } from "@/components/video/VideoGrid";
import { TrendingCarousel } from "@/components/video/TrendingCarousel";
import { useTrendingVideos, useLatestVideos, useShortsVideos } from "@/hooks/useVideos";
import { Play, ExternalLink, Loader2, ListVideo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const { data: trendingVideos, isLoading: loadingTrending } = useTrendingVideos();
  const { data: latestVideos, isLoading: loadingLatest } = useLatestVideos();
  const { data: shortsVideos, isLoading: loadingShorts } = useShortsVideos();

  const heroVideo = trendingVideos?.[0];
  const jojVideos = latestVideos?.filter((v) => v.category === "PRISME JOJ") ?? [];
  const sousLePrismeVideos = latestVideos?.filter((v) => v.category === "SOUS LE PRISME") ?? [];
  const sportAndStoriesVideos =
    latestVideos?.filter((v) => v.category === "PRISME SPORT" || v.category === "PRISME STORIES") ?? [];
  const fallbackLatest = latestVideos ?? [];
  const fallbackTrending = trendingVideos ?? [];
  const fallbackShorts = shortsVideos ?? [];

  const rubriques = [
    { label: "SOUS LE PRISME", slug: "sous-le-prisme" },
    { label: "PRISME INFOS", slug: "prisme-infos" },
    { label: "PRISME STORIES", slug: "prisme-stories" },
    { label: "PRISME TENDANCES", slug: "prisme-tendances" },
    { label: "PRISME JOJ", slug: "prisme-joj" },
    { label: "PRISME SPORT", slug: "prisme-sport" },
  ].map((r) => {
    const videos = fallbackLatest.filter((v) => v.category === r.label);
    return {
      ...r,
      videos,
      thumbnail: videos[0]?.thumbnail || heroVideo?.thumbnail || "",
    };
  });

  if (loadingTrending && loadingLatest && loadingShorts) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-fade-up">
      {/* Hero Section */}
      {heroVideo ? (
        <div className="relative aspect-[4/5] md:aspect-[21/9] w-full overflow-hidden rounded-[2rem] md:rounded-lg group mx-auto shadow-lg">
          <img
            src={heroVideo.thumbnail}
            alt={heroVideo.title}
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src.includes("maxresdefault.jpg")) {
                img.src = img.src.replace("maxresdefault.jpg", "hqdefault.jpg");
              }
            }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 md:p-10 items-center text-center md:items-start md:text-left">
            <div className="max-w-3xl space-y-4">
              <div className="flex justify-center md:justify-start">
                <Badge className="bg-primary text-black hover:bg-primary/90 rounded-none text-xs font-bold uppercase tracking-wider">
                  {heroVideo.category}
                </Badge>
              </div>
              <Link to={`/video/${heroVideo.id}`} className="block">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-xl hover:text-primary transition-colors">
                  {heroVideo.title}
                </h1>
              </Link>
              <p className="text-gray-200 line-clamp-3 md:line-clamp-2 md:text-lg max-w-2xl drop-shadow-md">
                {heroVideo.description || "Découvrez cette vidéo d'actualité."}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto rounded-full font-bold text-base bg-white text-black hover:bg-gray-200 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Link to={`/video/${heroVideo.id}`}>
                    <Play className="w-5 h-5 mr-2 fill-black" />
                    Regarder sur le site
                  </Link>
                </Button>
                {heroVideo.youtubeUrl && (
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto rounded-full font-bold text-base bg-black/80 text-white hover:bg-black border border-white/30 backdrop-blur-sm transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <a
                      href={heroVideo.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Voir sur YouTube
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : loadingTrending ? (
        <div className="relative aspect-[4/5] md:aspect-[21/9] w-full overflow-hidden rounded-[2rem] md:rounded-lg bg-muted flex items-center justify-center mx-auto">
          <div className="max-w-3xl space-y-4 w-full p-6 md:p-10">
            <Skeleton className="h-6 w-20 mx-auto md:mx-0" />
            <Skeleton className="h-12 md:h-16 lg:h-20 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-12 w-32" />
              <Skeleton className="h-12 w-32" />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative aspect-[4/5] md:aspect-[21/9] w-full overflow-hidden rounded-[2rem] md:rounded-lg bg-muted flex items-center justify-center">
          <p className="text-muted-foreground">Aucune vidéo en vedette.</p>
        </div>
      )}

      {/* Trending Section */}
      <TrendingCarousel videos={fallbackTrending} isLoading={loadingTrending} />

      {/* Video Sections */}
      <VideoGrid title="Dernières Vidéos YouTube" videos={fallbackLatest} isLoading={loadingLatest} />
      {fallbackShorts.length > 0 && (
        <VideoGrid title="Shorts & Reels" videos={fallbackShorts} isLoading={loadingShorts} />
      )}
      {jojVideos.length > 0 && (
        <VideoGrid title="PRISME JOJ" videos={jojVideos} isLoading={loadingLatest} />
      )}
      {sousLePrismeVideos.length > 0 && (
        <VideoGrid title="SOUS LE PRISME" videos={sousLePrismeVideos} isLoading={loadingLatest} />
      )}
      {sportAndStoriesVideos.length > 0 && (
        <VideoGrid title="PRISME SPORT & STORIES" videos={sportAndStoriesVideos} isLoading={loadingLatest} />
      )}

      {/* Rubriques / Playlists Section */}
      <section className="space-y-6 pt-4 animate-fade-up">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="text-2xl font-black uppercase tracking-tight">Rubriques & Playlists</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {rubriques.map((rubrique) => (
            <Link
              key={rubrique.slug}
              to={`/category/${rubrique.slug}`}
              className="group block transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Effet pile de playlist YouTube */}
              <div className="mx-3 h-1.5 rounded-t-lg bg-foreground/20 transition-colors group-hover:bg-primary/50" />
              <div className="mx-1.5 h-1.5 rounded-t-lg bg-foreground/35 transition-colors group-hover:bg-primary/75" />
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted shadow-sm group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={rubrique.thumbnail}
                  alt={rubrique.label}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors" />
                <div className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded bg-black/80 px-2 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <ListVideo className="w-3.5 h-3.5" />
                  <span>
                    {rubrique.videos.length} {rubrique.videos.length > 1 ? "vidéos" : "vidéo"}
                  </span>
                </div>
              </div>
              <div className="mt-2.5 space-y-0.5">
                <h3 className="font-black text-sm uppercase tracking-tight group-hover:text-primary transition-colors">
                  {rubrique.label}
                </h3>
                <p className="text-xs text-muted-foreground">Playlist • Voir tout</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
