import type { Metadata } from "next";
import "./globals.css";

// A one-page home assignment. Not for search engines: only people with the link should
// find it (robots below + X-Robots-Tag in next.config).
export const metadata: Metadata = {
  title: "Dana Dushkin",
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
