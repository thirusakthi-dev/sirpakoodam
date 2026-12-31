import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Home",
  description:
    "Discover the heritage of Sirpakoodam, a traditional Tamil temple dedicated to craftsmanship and spiritual devotion.",
  canonical: "https://sirpakoodam.org/",
  openGraph: {
    title: "Home | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Discover the heritage of Sirpakoodam, a traditional Tamil temple dedicated to craftsmanship and spiritual devotion.",
    type: "website",
    url: "https://sirpakoodam.org/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Discover the heritage of Sirpakoodam, a traditional Tamil temple dedicated to craftsmanship and spiritual devotion.",
  },
});

export default function Page() {
  return null;
}
