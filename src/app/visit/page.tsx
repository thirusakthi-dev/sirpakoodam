import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Visit the Temple",
  description:
    "Plan your visit to Sirpakoodam temple with visitor information and facilities.",
  canonical: "https://sirpakoodam.org/visit",
  openGraph: {
    title: "Visit the Temple | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Plan your visit to Sirpakoodam temple with visitor information and facilities.",
    type: "website",
    url: "https://sirpakoodam.org/visit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visit the Temple | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Plan your visit to Sirpakoodam temple with visitor information and facilities.",
  },
});

export default function VisitPage() {
  return null;
}
