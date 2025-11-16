import PageLoader from "./components/PageLoader";
import "./globals.css";

export const metadata = {
  title: "Portofolio Yogi",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <PageLoader />
        {children}
        <div className="glitter-container"></div>
      </body>
    </html>
  );
}
