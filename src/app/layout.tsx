import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/sora";
import "./globals.css";
import { homeMetadata, organizationJsonLd } from "@/lib/seo";
import SmoothScroll from "@/components/providers/SmoothScroll";

export const metadata: Metadata = {
  ...homeMetadata,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#eff8ff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-mist antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-5 focus:py-3 focus:text-ocean-deep">Skip to main content</a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
