import { createMetadata } from "@/src/shared/seo/metadata";

export const metadata = createMetadata({
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  canonical: "https://sirpakoodam.org/404",
  openGraph: {
    title: "Page Not Found | Sirpakoodam (சிற்பக்கூடம்)",
    description: "The page you are looking for does not exist.",
    type: "website",
    url: "https://sirpakoodam.org/404",
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found | Sirpakoodam (சிற்பக்கூடம்)",
    description: "The page you are looking for does not exist.",
  },
});

export default function NotFound() {
  return null;
}
