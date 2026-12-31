import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "History & Stories",
  description:
    "Explore the rich history and sacred stories of Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/history",
  openGraph: {
    title: "History & Stories | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Explore the rich history and sacred stories of Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/history",
  },
  twitter: {
    card: "summary_large_image",
    title: "History & Stories | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Explore the rich history and sacred stories of Sirpakoodam temple.",
  },
});

export default function HistoryPage() {
  return null;
}
