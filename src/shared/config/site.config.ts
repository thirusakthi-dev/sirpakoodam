type OpenGraphType =
  | "article"
  | "book"
  | "music.song"
  | "music.album"
  | "music.playlist"
  | "music.radio_station"
  | "profile"
  | "website"
  | "video.movie"
  | "video.episode"
  | "video.tv_show"
  | "video.other";

type TwitterCard = "summary" | "summary_large_image" | "app" | "player";

export interface SiteConfig {
  name?: string;
  url?: string;
  description?: string;
  defaultTitle?: string;
  defaultDescription?: string;
  openGraph?: {
    type?: OpenGraphType;
  };
  twitter?: {
    card?: TwitterCard;
    creator?: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Sirpakoodam (சிற்பக்கூடம்)",
  url: "https://sirpakoodam.org",
  description: "Sirpakoodam — Tamil Temple Heritage",
  defaultTitle: "Sirpakoodam",
  defaultDescription: "Explore the heritage of Sirpakoodam, a traditional Tamil temple.",
  openGraph: {
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};
