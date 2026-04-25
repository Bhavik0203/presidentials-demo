import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Presidential Park - Luxury Living",
  description: "Experience luxury living amidst nature's finest landscapes at Presidential Park",
  metadataBase: new URL('https://presidentialpark.com'),
  alternates: {
    canonical: '/',
  },
   icons: {
    icon: "/images/presidentialfavicon.png", // or /favicon.png
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Force scroll to top on page load
              if (typeof window !== 'undefined') {
                window.history.scrollRestoration = 'manual';
                window.addEventListener('load', function() {
                  window.scrollTo(0, 0);
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                });
                // Also try immediately
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
              }
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
        {children}
      </body>
    </html>
  );
}
