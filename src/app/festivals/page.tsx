import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Festivals & Worship",
  description:
    "Discover the festivals and worship practices at Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/festivals",
  openGraph: {
    title: "Festivals & Worship | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Discover the festivals and worship practices at Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/festivals",
  },
  twitter: {
    card: "summary_large_image",
    title: "Festivals & Worship | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Discover the festivals and worship practices at Sirpakoodam temple.",
  },
});

export default function FestivalsPage() {
  return null;
}
