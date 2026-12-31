import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Temple Management",
  description:
    "Learn about the management and administration of Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/management",
  openGraph: {
    title: "Temple Management | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Learn about the management and administration of Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/management",
  },
  twitter: {
    card: "summary_large_image",
    title: "Temple Management | Sirpakoodam (சிற்பக்கூடம்)",
    description:
      "Learn about the management and administration of Sirpakoodam temple.",
  },
});

export default function ManagementPage() {
  return null;
}
