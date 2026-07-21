import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DesktopShell } from "@/components/desktop/DesktopShell";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://product-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Ujjwal Kumar · Product Portfolio",
    template: "%s · Ujjwal Kumar",
  },
  description:
    "The Y2K desktop portfolio of Ujjwal Kumar — product manager. Product case studies, side projects, and a retro guestbook.",
  openGraph: {
    type: "website",
    title: "Ujjwal Kumar · Product Portfolio",
    description:
      "A Y2K desktop OS portfolio — boot it up to explore product case studies, side projects, and a retro guestbook.",
    siteName: "UjjwalOS 2000",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ujjwal Kumar · Product Portfolio",
    description: "A Y2K desktop OS portfolio — product case studies, side projects, and a retro guestbook.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5dcfed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DesktopShell>{children}</DesktopShell>
      </body>
    </html>
  );
}
