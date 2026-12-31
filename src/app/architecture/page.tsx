import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Temple Architecture",
  description:
    "Learn about the traditional architectural features of Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/architecture",
  openGraph: {
    title: "Temple Architecture | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Learn about the traditional architectural features of Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/architecture",
  },
  twitter: {
    card: "summary_large_image",
    title: "Temple Architecture | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Learn about the traditional architectural features of Sirpakoodam temple.",
  },
});

export default function ArchitecturePage() {
  return null;
}
