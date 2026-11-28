import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://mildfriend3-blip.github.io"),
  title: `${site.name} — ${site.role}`,
  description: `${site.role}. ${site.tagline} ${site.education}.`,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: `${site.role}. ${site.tagline}`,
    images: [`https://mildfriend3-blip.github.io${site.avatar}`],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
