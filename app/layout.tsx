import type { Metadata, Viewport } from "next";

import PageLoader from "./components/PageLoader";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#070912" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yogi Sepdu Dehiya | Web Developer & IT Professional",
    template: "%s | Yogi Sepdu Dehiya",
  },
  description:
    "Portfolio of Yogi Sepdu Dehiya — web developer and IT professional working across web applications, IT support, administration, document control, and occupational safety.",
  applicationName: "Yogi Sepdu Dehiya Portfolio",
  keywords: [
    "Yogi Sepdu Dehiya",
    "Web Developer Indonesia",
    "Laravel Developer",
    "Next.js Developer",
    "React Developer",
    "IT Support",
    "Portfolio",
    "E-TimeSheet",
    "TunasBimbel",
  ],
  authors: [{ name: "Yogi Sepdu Dehiya" }],
  creator: "Yogi Sepdu Dehiya",
  publisher: "Yogi Sepdu Dehiya",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yogi Sepdu Dehiya Portfolio",
    title: "Yogi Sepdu Dehiya | Web Developer & IT Professional",
    description:
      "Explore selected web applications, professional experience, technical skills, and services by Yogi Sepdu Dehiya.",
    locale: "en_US",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Yogi Sepdu Dehiya — Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogi Sepdu Dehiya | Web Developer & IT Professional",
    description:
      "Explore selected web applications, professional experience, technical skills, and services by Yogi Sepdu Dehiya.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
};

const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem("portfolio-theme");
      var dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", dark);
    } catch (_) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>

      <body>
        <PageLoader />

        {children}
      </body>
    </html>
  );
}
