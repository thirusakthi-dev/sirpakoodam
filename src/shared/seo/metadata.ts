import type { Metadata } from "next";
import { siteConfig } from "../config/site.config";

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

export interface MetadataOptions {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    type?: OpenGraphType;
    url?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
  twitter?: {
    card?: TwitterCard;
    title?: string;
    description?: string;
    creator?: string;
    images?: string[];
  };
}

function buildTitle(title?: string): string | undefined {
  if (title) {
    return siteConfig.name ? `${title} | ${siteConfig.name}` : title;
  }
  return siteConfig.defaultTitle;
}

export function createMetadata(options: MetadataOptions = {}): Metadata {
  const { title, description, canonical, openGraph } = options;
  const twitterOpts = options.twitter;

  const fullTitle = buildTitle(title);
  const fullDescription = description ?? siteConfig.description ?? siteConfig.defaultDescription;

  const metadata: Metadata = {
    title: fullTitle,
    description: fullDescription,
    ...(canonical ? { alternates: { canonical } } : {}),
  };

  if (openGraph) {
    metadata.openGraph = {
      title: openGraph.title ?? fullTitle,
      description: openGraph.description ?? fullDescription,
      type: openGraph.type ?? siteConfig.openGraph?.type,
      url: openGraph.url ?? canonical ?? siteConfig.url,
      images: openGraph.images,
    };
  }

  if (twitterOpts) {
    metadata.twitter = {
      card: twitterOpts.card ?? siteConfig.twitter?.card,
      title: twitterOpts.title ?? fullTitle,
      description: twitterOpts.description ?? fullDescription,
      creator: twitterOpts.creator ?? siteConfig.twitter?.creator,
      images: twitterOpts.images,
    };
  }

  return metadata;
}
