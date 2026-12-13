import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/index.css";

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%231e1b4b'/%3E%3Ctext x='32' y='42' text-anchor='middle' font-family='sans-serif' font-weight='700' font-size='24' fill='%23ffffff'%3EAB%3C/text%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: "Portfolio · Software Development Engineer",
  description:
    "Adish Bhat — Software Development Engineer building full-stack web applications with React.js, Next.js, and Node.js. Based in Jammu, J&K.",
  authors: [{ name: "Adish Bhat" }],
  icons: {
    icon: FAVICON_DATA_URI,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">{children}</body>
    </html>
  );
}
