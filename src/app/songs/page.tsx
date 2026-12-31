import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Songs & Lyrics",
  description:
    "Explore traditional songs and lyrics from Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/songs",
  openGraph: {
    title: "Songs & Lyrics | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Explore traditional songs and lyrics from Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/songs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Songs & Lyrics | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Explore traditional songs and lyrics from Sirpakoodam temple.",
  },
});

export default function SongsPage() {
  return null;
}
