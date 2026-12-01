import { useQuery } from "@tanstack/react-query";
import videosCatalog from "@/data/videos.json";
import type { VideoProps } from "@/components/video/VideoCard";

interface RawVideoEntry {
  id: string;
  youtubeId: string;
  format: "youtube" | "short";
  category: string;
  themes?: string[];
  title: string;
  description: string;
  thumbnail: string;
  embedUrl: string;
  youtubeUrl: string;
  duration?: string;
  date: string;
}

function toVideoProps(entry: RawVideoEntry): VideoProps {
  return {
    id: entry.id,
    title: entry.title,
    thumbnail: entry.thumbnail,
    duration: entry.duration,
    category: entry.category,
    themes: entry.themes,
    date: entry.date,
    description: entry.description,
    format: entry.format,
    videoUrl: entry.embedUrl,
    youtubeUrl: entry.youtubeUrl,
  };
}

const ALL_VIDEOS: VideoProps[] = (videosCatalog.videos as RawVideoEntry[]).map(toVideoProps);
const YOUTUBE_VIDEOS: VideoProps[] = ALL_VIDEOS.filter((v) => v.format === "youtube");
const SHORTS_VIDEOS: VideoProps[] = ALL_VIDEOS.filter((v) => v.format === "short");

function normalizeCategory(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_\s]+/g, " ")
    .trim();
}

export function useVideos() {
  return useQuery({
    queryKey: ["videos"],
    queryFn: async () => ALL_VIDEOS,
    initialData: ALL_VIDEOS,
  });
}

export function useLatestVideos() {
  return useQuery({
    queryKey: ["videos", "latest"],
    queryFn: async () => YOUTUBE_VIDEOS,
    initialData: YOUTUBE_VIDEOS,
  });
}

export function useTrendingVideos() {
  return useQuery({
    queryKey: ["videos", "trending"],
    queryFn: async () => YOUTUBE_VIDEOS,
    initialData: YOUTUBE_VIDEOS,
  });
}

export function useShortsVideos() {
  return useQuery({
    queryKey: ["videos", "shorts"],
    queryFn: async () => SHORTS_VIDEOS,
    initialData: SHORTS_VIDEOS,
  });
}

export function useVideo(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ["videos", id],
    queryFn: async () => ALL_VIDEOS.find((video) => video.id === id) ?? ALL_VIDEOS[0],
    enabled: !!id && enabled,
    initialData: () => ALL_VIDEOS.find((video) => video.id === id),
  });
}

export function useVideosByCategory(category: string | undefined) {
  return useQuery({
    queryKey: ["videos", "category", category],
    queryFn: async () => {
      if (!category) return ALL_VIDEOS;
      const target = normalizeCategory(category);
      return ALL_VIDEOS.filter(
        (video) =>
          normalizeCategory(video.category) === target ||
          (video.themes?.some((theme) => normalizeCategory(theme) === target) ?? false)
      );
    },
    enabled: !!category,
  });
}

export function useSearchVideos(query: string) {
  return useQuery({
    queryKey: ["videos", "search", query],
    queryFn: async () => {
      if (!query.trim()) {
        return ALL_VIDEOS;
      }
      const lower = query.toLowerCase();
      return ALL_VIDEOS.filter(
        (video) =>
          video.title.toLowerCase().includes(lower) ||
          video.category.toLowerCase().includes(lower) ||
          (video.description?.toLowerCase().includes(lower) ?? false)
      );
    },
  });
}
