import type { Metadata } from "next";

import PageLoader from "./components/PageLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Yogi Sepdu Dehiya — Web Developer, IT Support & K3",
    template: "%s — Yogi Sepdu Dehiya",
  },

  description:
    "Portfolio of Yogi Sepdu Dehiya, an Informatics Engineering graduate experienced in web development, IT support, administration, document control, and occupational safety.",

  keywords: [
    "Yogi Sepdu Dehiya",
    "Web Developer",
    "Laravel Developer",
    "Next.js Developer",
    "IT Support",
    "Document Control",
    "Ahli K3 Umum",
    "Portfolio",
  ],

  authors: [
    {
      name: "Yogi Sepdu Dehiya",
    },
  ],

  creator: "Yogi Sepdu Dehiya",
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
