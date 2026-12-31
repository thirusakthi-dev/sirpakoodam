import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Deities",
  description: "Meet the deities worshipped at Sirpakoodam temple.",
  canonical: "https://sirpakoodam.org/deities",
  openGraph: {
    title: "Deities | Sirpakoodam (சிற்பக்கூடம்)",
    description: "Meet the deities worshipped at Sirpakoodam temple.",
    type: "website",
    url: "https://sirpakoodam.org/deities",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deities | Sirpakoodam (சிற்பக்கூடம்)",
    description: "Meet the deities worshipped at Sirpakoodam temple.",
  },
});

export default function DeitiesPage() {
  return null;
}
